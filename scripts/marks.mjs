#!/usr/bin/env node
/* ==========================================================================
   design.oliumbi — marks catalogue & exporter (zero dependencies)
   Reads identity/marks.json (the single source of truth for every family
   mark) and exports it as a standalone SVG, adaptive inline markup, a typed
   React component or plain notation. Pending identities refuse to export.
   ========================================================================== */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ROOTS } from "../site/js/design-tokens.js";
import { parseNotation, standaloneSvg } from "../site/js/notation.js";

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const MARKS_FILE = path.join(REPO_ROOT, "identity", "marks.json");
export const EXPORT_FORMATS = Object.freeze(["svg", "inline", "react", "notation"]);
export const MARK_STATUSES = Object.freeze(["final", "draft", "pending"]);

export function loadMarks(file = MARKS_FILE) {
  const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!manifest || !Array.isArray(manifest.marks)) {
    throw new Error(`${path.relative(REPO_ROOT, file)} must contain a "marks" array`);
  }
  return manifest;
}

export function findMark(manifest, key) {
  const wanted = String(key ?? "").trim().toLowerCase();
  const mark = manifest.marks.find(
    (entry) => entry.id.toLowerCase() === wanted || entry.name.toLowerCase() === wanted,
  );
  if (!mark) {
    const available = manifest.marks.map((entry) => entry.id).join(", ");
    throw new Error(`Unknown mark "${key}". Available marks: ${available}`);
  }
  return mark;
}

export function requireExportable(mark) {
  if (mark.status === "pending" || !mark.notation) {
    throw new Error(
      `Mark "${mark.name}" is ${mark.status}: no notation is chosen yet. Add its notation and status to identity/marks.json first.`,
    );
  }
  const parsed = parseNotation(mark.notation);
  if (parsed.errors.length) {
    const first = parsed.errors[0];
    throw new Error(`Mark "${mark.name}" has invalid notation on line ${first.line}: ${first.message}`);
  }
  return parsed;
}

function toComponentName(value) {
  return (
    String(value)
      .split(/[^a-zA-Z0-9]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join("") + "Mark"
  );
}

export function renderNotation(mark) {
  requireExportable(mark);
  return `${mark.notation}\n`;
}

export function renderSvg(mark, { size = 32 } = {}) {
  const parsed = requireExportable(mark);
  return standaloneSvg(parsed, ROOTS, { size, label: mark.name });
}

export function renderInline(mark, { size = 24 } = {}) {
  const parsed = requireExportable(mark);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true" focusable="false" style="color: var(--fg)">
  <rect width="32" height="32" rx="4" fill="currentColor"/>
  <path d="${parsed.d}" fill="var(--bg)"/>
  <rect x="17" y="17" width="11" height="11" fill="var(--accent)"/>
</svg>
`;
}

export function renderReact(mark, { component = toComponentName(mark.id), defaultSize = 24 } = {}) {
  const parsed = requireExportable(mark);
  return `import type { SVGProps } from "react";

export function ${component}({ size = ${defaultSize}, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" focusable="false" {...props}>
      <rect width="32" height="32" rx="4" fill="currentColor" />
      <path d="${parsed.d}" fill="var(--bg)" />
      <rect x="17" y="17" width="11" height="11" fill="var(--accent)" />
    </svg>
  );
}
`;
}

export function renderMark(mark, format = "svg", options = {}) {
  if (!EXPORT_FORMATS.includes(format)) {
    throw new Error(`Unknown format "${format}". Use one of: ${EXPORT_FORMATS.join(", ")}.`);
  }
  if (format === "svg") return renderSvg(mark, options);
  if (format === "inline") return renderInline(mark, options);
  if (format === "react") return renderReact(mark, options);
  return renderNotation(mark);
}

function printList(manifest, asJson = false) {
  if (asJson) {
    process.stdout.write(`${JSON.stringify(manifest, null, 2)}\n`);
    return;
  }
  const rows = manifest.marks.map((mark) => [
    mark.status.padEnd(7),
    mark.id.padEnd(8),
    mark.name.padEnd(16),
    mark.svg ?? "—",
  ]);
  process.stdout.write(`STATUS  ID      NAME            SVG\n${rows.map((row) => row.join("  ")).join("\n")}\n`);
}

function usage() {
  return `Usage:
  node scripts/marks.mjs list [--json]
  node scripts/marks.mjs export <mark> [--format svg|inline|react|notation] [--out <file>]
                                [--size <px>] [--component <Name>]

Examples:
  node scripts/marks.mjs export design --format svg --out /tmp/design.svg
  node scripts/marks.mjs export fhnw --format react --component FhnwMark --out src/marks/fhnw.tsx
  node scripts/marks.mjs export apps --format inline
  node scripts/marks.mjs export studio --format svg   # refused while pending
`;
}

function readFlag(args, name) {
  const index = args.indexOf(name);
  if (index === -1) return null;
  const value = args[index + 1];
  if (value === undefined || value.startsWith("--")) {
    throw new Error(`${name} needs a value.`);
  }
  return value;
}

export function runCli(argv = process.argv.slice(2), { cwd = process.cwd() } = {}) {
  const [command, ...rest] = argv;
  if (!command || command === "--help" || command === "-h") {
    process.stdout.write(usage());
    return 0;
  }
  const manifest = loadMarks();
  if (command === "list") {
    printList(manifest, rest.includes("--json"));
    return 0;
  }
  if (command === "export") {
    const key = rest[0];
    if (!key || key.startsWith("--")) throw new Error("export needs a mark id or name.");
    const mark = findMark(manifest, key);
    const format = readFlag(rest, "--format") ?? "svg";
    const out = readFlag(rest, "--out");
    const size = readFlag(rest, "--size");
    const component = readFlag(rest, "--component");
    if (size !== null && (!/^\d+$/.test(size) || Number(size) <= 0)) {
      throw new Error(`--size must be a positive integer, got "${size}".`);
    }
    let content;
    if (format === "react") {
      content = renderReact(mark, {
        ...(component ? { component } : {}),
        ...(size ? { defaultSize: Number(size) } : {}),
      });
    } else {
      content = renderMark(mark, format, size ? { size: Number(size) } : {});
    }
    if (out) {
      const target = path.resolve(cwd, out);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content, "utf8");
      process.stdout.write(`Wrote ${path.relative(cwd, target) || path.basename(target)}\n`);
    } else {
      process.stdout.write(content);
    }
    return 0;
  }
  throw new Error(`Unknown command "${command}". Use list or export.`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  try {
    process.exitCode = runCli();
  } catch (error) {
    console.error(error.message ?? String(error));
    process.exitCode = 1;
  }
}
