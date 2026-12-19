/* ==========================================================================
   design.oliumbi — token stylesheet reader (Node only)
   Reads tokens/tokens.css, evaluates its OKLCH relative color formulas in
   dark, light and print modes, and exposes the non-color scales so the
   check script and tests can verify base.json, contrast and documentation.
   ========================================================================== */

import fs from "node:fs";
import path from "node:path";
import { hexToOklch, hexToRgb, oklchToRgb, toHex, composite, contrastOn } from "../../site/js/color.js";

const COLOR_FN = /^(#|rgba?\(|hsla?\(|oklch\(|color\()/;

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function parseDeclarations(body) {
  const declarations = new Map();
  for (const part of body.split(";")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const colon = trimmed.indexOf(":");
    if (colon === -1) continue;
    const name = trimmed.slice(0, colon).trim();
    const value = trimmed.slice(colon + 1).replace(/\s+/g, " ").trim();
    if (!name.startsWith("--")) continue;
    declarations.set(name.slice(2), value);
  }
  return declarations;
}

function findBlockEnd(css, openIndex) {
  let depth = 0;
  for (let i = openIndex; i < css.length; i += 1) {
    if (css[i] === "{") depth += 1;
    else if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  throw new Error("Unbalanced braces in tokens.css");
}

function parseBlocks(css, context = "top") {
  const blocks = [];
  let cursor = 0;
  while (cursor < css.length) {
    const open = css.indexOf("{", cursor);
    if (open === -1) break;
    const selector = css.slice(cursor, open).trim().replace(/\s+/g, " ");
    const close = findBlockEnd(css, open);
    const body = css.slice(open + 1, close);
    if (selector.startsWith("@media print")) {
      blocks.push(...parseBlocks(body, "print").map((block) => ({ ...block, selector: `print ${block.selector}` })));
    } else if (context === "print") {
      blocks.push({ selector, declarations: parseDeclarations(body) });
    } else {
      blocks.push({ selector, declarations: parseDeclarations(body) });
    }
    cursor = close + 1;
  }
  return blocks;
}

function normalizeExpr(expr) {
  return expr.replace(/\s+/g, " ").trim();
}

export function readTokens(repoRoot) {
  const css = stripComments(fs.readFileSync(path.join(repoRoot, "tokens/tokens.css"), "utf8"));
  const blocks = parseBlocks(css);

  const shared = new Map();
  const dark = new Map();
  const light = new Map();
  const print = new Map();
  const roots = new Map();

  for (const block of blocks) {
    const selector = block.selector;
    if (selector.startsWith("print ")) {
      for (const [k, v] of block.declarations) print.set(k, v);
    } else if (selector === ":root") {
      for (const [k, v] of block.declarations) {
        shared.set(k, v);
        if (["ink", "paper", "signal"].includes(k) && COLOR_FN.test(v)) roots.set(k, v);
      }
    } else if (selector.includes('[data-theme="dark"]')) {
      for (const [k, v] of block.declarations) dark.set(k, v);
    } else if (selector === '[data-theme="light"]') {
      for (const [k, v] of block.declarations) light.set(k, v);
    }
  }

  return { shared, dark, light, print, roots, blocks };
}

function evalCalc(expr, variables) {
  const cleaned = expr.replace(/calc\(/g, "(").replace(/\b(l|c|h)\b/g, (name) => `(${variables[name]})`);
  if (!/^[\d\s+\-*/().]+$/.test(cleaned)) {
    throw new Error(`Unsupported color formula expression: ${expr}`);
  }
  return Function(`"use strict"; return (${cleaned});`)();
}

function evalRelativeOklch(value, tokens, mode, seen) {
  const match = value.match(/^oklch\(\s*from\s+var\(--([\w-]+)\)\s+([\s\S]+)\)$/);
  if (!match) throw new Error(`Unsupported oklch value: ${value}`);
  const baseName = match[1];
  const rest = normalizeExpr(match[2]);
  const baseValue = tokens.shared.get(baseName);
  if (!baseValue || !COLOR_FN.test(baseValue)) {
    throw new Error(`Relative color base --${baseName} is not a root color literal`);
  }
  const base = hexToOklch(baseValue);
  const [colorPart, alphaPart] = rest.split("/").map((part) => part.trim());
  const parts = [];
  let depth = 0;
  let current = "";
  for (const ch of colorPart) {
    if (ch === "(") depth += 1;
    if (ch === ")") depth -= 1;
    if (/\s/.test(ch) && depth === 0) {
      if (current) parts.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  if (current) parts.push(current);
  if (parts.length !== 3) throw new Error(`Unsupported oklch channels: ${value}`);
  const variables = { l: base.L, c: base.C, h: base.H };
  const L = evalCalc(parts[0], variables);
  const C = evalCalc(parts[1], variables);
  const H = evalCalc(parts[2], variables);
  let a = 1;
  if (alphaPart) {
    if (/^[\d.]+$/.test(alphaPart)) a = parseFloat(alphaPart);
    else a = evalCalc(alphaPart, variables);
  }
  const [r, g, b] = oklchToRgb(L, C, H);
  const color = { r, g, b, a };
  return { value, r, g, b, a, L, C, H };
}

function modeMap(tokens, mode) {
  if (mode === "dark") return [tokens.shared, tokens.dark];
  if (mode === "light") return [tokens.shared, tokens.light];
  if (mode === "print") return [tokens.shared, tokens.print];
  throw new Error(`Unknown mode: ${mode}`);
}

function rawValue(tokens, mode, name) {
  for (const map of modeMap(tokens, mode)) {
    if (map.has(name)) return map.get(name);
  }
  return undefined;
}

export function resolveColor(tokens, mode, name, seen = new Set()) {
  name = String(name).replace(/^--/, "");
  if (seen.has(name)) throw new Error(`Circular token reference: --${name}`);
  const value = rawValue(tokens, mode, name);
  if (value === undefined) throw new Error(`Unknown token --${name} in ${mode}`);
  seen.add(name);
  if (COLOR_FN.test(value) && !value.startsWith("oklch(from")) {
    if (value.startsWith("#")) {
      const rgb = hexToRgb(value);
      return { ...rgb, value, hex: value };
    }
    throw new Error(`Unsupported root literal ${value}`);
  }
  const varMatch = value.match(/^var\(--([\w-]+)\)$/);
  if (varMatch) {
    const resolved = resolveColor(tokens, mode, varMatch[1], new Set(seen));
    return { ...resolved, value, hex: toHex(resolved) };
  }
  if (value.startsWith("oklch(from")) {
    const resolved = evalRelativeOklch(value, tokens, mode, seen);
    return { ...resolved, hex: toHex(resolved) };
  }
  throw new Error(`--${name} is not a color token: ${value}`);
}

export function contrastOf(tokens, mode, fgName, bgName) {
  const fg = resolveColor(tokens, mode, fgName);
  const bg = resolveColor(tokens, mode, bgName);
  return contrastOn(fg, bg);
}

export function ratioPair(tokens, fgName, bgName) {
  return { dark: contrastOf(tokens, "dark", fgName, bgName), light: contrastOf(tokens, "light", fgName, bgName) };
}

export function formatRatio(value) {
  return value.toFixed(2);
}

export function hexOf(tokens, mode, name) {
  return toHex(resolveColor(tokens, mode, name));
}

export { composite, contrastOn, hexToOklch, oklchToRgb, toHex };
