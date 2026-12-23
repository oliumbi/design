/* ==========================================================================
   design.oliumbi — static verification (zero dependencies)
   Run: npm run check:static  (part of npm run check)
   Covers: JS syntax, links/images/refs, docs registry & version/count/open
   questions, token sync (base.json <-> tokens.css, light == print), CSS var
   references, computed contrast matrix + documentation/showcase sync, raw-value and
   encoding lint, breakpoints, measure, labels wording hints.
   ========================================================================== */

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { readTokens, resolveColor, contrastOf, hexOf, contrastOn } from "./lib/tokens.mjs";
import { CONTRAST_PAIRS, TEXT_THRESHOLD, UI_THRESHOLD, AAA_THRESHOLD } from "./lib/contrast-matrix.mjs";
import { ROOTS, VERSION, DOCUMENT_COUNT } from "../site/js/design-tokens.js";
import { DOCS, DOC_BY_ID, DOC_BY_FILE, DOC_NUMBER } from "../site/js/docs-registry.js";
import { DOC_LOAD_ERROR_MESSAGE } from "../site/js/docs.js";
import { hexToRgb, composite, contrastRatio } from "../site/js/color.js";
import { classifyTextLevel, classifyUiLevel } from "../site/js/color.js";
import { NOTATION_PRESETS } from "../site/js/notation.js";
import {
  EXPORT_FORMATS,
  MARK_STATUSES,
  loadMarks,
  renderSvg,
} from "./marks.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];
const notes = [];
let checksRun = 0;

function check(condition, message) {
  checksRun += 1;
  if (!condition) failures.push(message);
}
function read(rel) {
  return fs.readFileSync(path.join(repoRoot, rel), "utf8");
}
function exists(rel) {
  return fs.existsSync(path.join(repoRoot, rel));
}
function section(title) {
  notes.push(`\n— ${title}`);
}
function okLine(text) {
  notes.push(`  ok  ${text}`);
}

function walk(dir, predicate, out = []) {
  if (!exists(dir)) return out;
  const abs = path.join(repoRoot, dir);
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    if ([".git", "node_modules", ".idea", "dist"].includes(entry.name)) continue;
    const rel = path.join(dir, entry.name).split(path.sep).join("/");
    if (entry.isDirectory()) walk(rel, predicate, out);
    else if (predicate(rel)) out.push(rel);
  }
  return out;
}

/* ---------- 0. JS syntax (node --check) ---------------------------------- */
section("JavaScript syntax");
const jsFiles = [
  ...walk("site/js", (rel) => rel.endsWith(".js")),
  ...walk("scripts", (rel) => rel.endsWith(".mjs") || rel.endsWith(".js")),
  ...walk("tests", (rel) => rel.endsWith(".mjs") || rel.endsWith(".js")),
];
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ["--check", path.join(repoRoot, file)], { encoding: "utf8" });
  check(result.status === 0, `JS syntax error in ${file}: ${(result.stderr || "").trim().split("\n").slice(0, 3).join(" | ")}`);
}
okLine(`${jsFiles.length} JS module files parse`);

/* ---------- 1. Links, images & local HTML refs --------------------------- */
section("Relative links, images and local references");
// Keep all Markdown files except vendored notes that use external credits only.
const allMarkdown = walk(".", (rel) => rel.endsWith(".md") && !rel.startsWith("site/vendor/"));
const brokenLinks = [];
function checkLocalTarget(fromFile, rawTarget) {
  const target = String(rawTarget || "").trim();
  if (!target || target.startsWith("#")) return;
  if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(target)) return;
  const clean = target.split("#")[0].split("?")[0];
  if (!clean) return;
  let decoded;
  try {
    decoded = decodeURIComponent(clean);
  } catch {
    brokenLinks.push(`${fromFile}: malformed URL encoding in "${target}"`);
    return;
  }
  const base = fromFile === "site/index.html" ? path.posix.dirname(fromFile) : path.posix.dirname(fromFile);
  const resolved = path.posix.normalize(path.posix.join(base, decoded));
  if (!exists(resolved)) brokenLinks.push(`${fromFile}: "${target}" -> missing ${resolved}`);
}
for (const file of allMarkdown) {
  const text = read(file);
  const withoutCode = text.replace(/```[\s\S]*?```/g, " ");
  for (const m of withoutCode.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    // Inline code containing brackets can look like a link; only check targets with a path/file look.
    checkLocalTarget(file, m[1]);
  }
  for (const m of withoutCode.matchAll(/<(?:img|a)\b[^>]*\b(?:src|href)="([^"]+)"/gi)) {
    checkLocalTarget(file, m[1]);
  }
}
// Local references from the site HTML (stylesheets, scripts, favicon, assets).
const siteHtml = read("site/index.html");
for (const m of siteHtml.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
  const target = m[1];
  if (target.startsWith("#")) continue;
  checkLocalTarget("site/index.html", target);
}
check(brokenLinks.length === 0, `Broken local links:\n    ${brokenLinks.join("\n    ")}`);
okLine(`${allMarkdown.length} Markdown files + site/index.html local references checked`);

/* ---------- 2. Docs registry, version, document count -------------------- */
section("Documentation registry, version & document count");
const registeredFiles = new Set(DOCS.map((d) => d.file));
const expectedDocFiles = new Set([
  "README.md",
  "AGENTS.md",
  // The documentation index and work registers are repository navigation/process
  // files, not part of the rendered design-language document set.
  ...walk(
    "documentation",
    (rel) => rel.endsWith(".md") && rel !== "documentation/README.md" && !rel.startsWith("documentation/work/"),
  ),
]);
for (const file of expectedDocFiles) check(registeredFiles.has(file), `Document ${file} is not registered in site/js/docs-registry.js`);
for (const file of registeredFiles) check(expectedDocFiles.has(file), `Registered doc file does not exist: ${file}`);
check(new Set(DOCS.map((d) => d.id)).size === DOCS.length, "Documentation registry ids are not unique");
check(DOCS.length === DOCUMENT_COUNT, `DOCUMENT_COUNT ${DOCUMENT_COUNT} does not match registry length ${DOCS.length}`);
check(/^v\d+\.\d+$/.test(VERSION), `VERSION has unexpected format: ${VERSION}`);
check(DOCS.every((doc) => doc.title && doc.group && doc.file && doc.description), "Every registry entry needs id/title/group/file/description");
const groups = DOCS.map((d) => d.group).filter((g, i, arr) => i === 0 || arr[i - 1] !== g);
check(new Set(groups).size === groups.length, `Registry groups must be contiguous; got ${groups.join(" / ")}`);
const readme = read("README.md");
const agents = read("AGENTS.md");
const adrLatest = read("documentation/decisions/0019-overlay-surface-anchored-popups-and-dense-pickers.md");
const indexHtml = read("site/index.html");
check(readme.includes(`> ${VERSION} ·`), `README version marker must be "> ${VERSION} ·"`);
check(agents.includes(`Current version: **${VERSION}**`), `AGENTS must state Current version: **${VERSION}**`);
check(indexHtml.includes(`<title>design.oliumbi — Design Language · ${VERSION}</title>`), "site/index.html title version mismatch");
check(indexHtml.includes(`<span class="brand-version">${VERSION}</span>`), "site/index.html brand version mismatch");
check(indexHtml.includes(`${VERSION} · Living spec`), "site/index.html hero/footer version mismatch");
check(indexHtml.includes(`This is ${VERSION}`), "site/index.html draft section version mismatch");
check(readme.includes(`${DOCS.length} documents`), `README must state ${DOCS.length} documents`);
check(adrLatest.includes(`**${DOCS.length} documents**`), `Latest ADR must state **${DOCS.length} documents**`);
check(!/v0\.10/.test(readme) && !/v0\.10/.test(agents) && !/v0\.10/.test(indexHtml), "Stale v0.10 reference in README/AGENTS/site index");
check(!/29 documents/.test(readme) && !/29 documents/.test(adrLatest), "Stale 29 documents count");
okLine(`registry covers ${DOCS.length} documents, version ${VERSION}, count ${DOCS.length}`);

/* ---------- 3. Open questions canonical list ----------------------------- */
section("Canonical open questions (README, Showcase, ADR 0019)");
const EXPECTED_OPEN_QUESTIONS = [
  "Apps adapter",
  "Atmosphere in real screens",
  "Notation tooling",
  "Automated layout-shift guard",
];
function extractSection(text, heading) {
  const start = text.indexOf(heading);
  if (start === -1) return "";
  const rest = text.slice(start + heading.length);
  const next = rest.search(/\n## /);
  return next === -1 ? rest : rest.slice(0, next);
}
const adrOpen = extractSection(adrLatest, "## Open questions");
const readmeOpen = extractSection(readme, "## Open questions");
const adrTitles = [...adrOpen.matchAll(/^- \*\*([^*]+)\*\*/gm)].map((m) => m[1].trim());
const readmeTitles = [...readmeOpen.matchAll(/^- \*\*([^*]+)\*\*/gm)].map((m) => m[1].trim());
const showcaseQuestions = [...indexHtml.matchAll(/<span class="open-q">([\s\S]*?)<\/span>/g)].map((m) =>
  m[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim()
);
check(JSON.stringify(adrTitles) === JSON.stringify(EXPECTED_OPEN_QUESTIONS), `ADR 0019 open questions mismatch: ${JSON.stringify(adrTitles)}`);
check(JSON.stringify(readmeTitles) === JSON.stringify(EXPECTED_OPEN_QUESTIONS), `README open questions mismatch: ${JSON.stringify(readmeTitles)}`);
check(JSON.stringify(showcaseQuestions) === JSON.stringify(EXPECTED_OPEN_QUESTIONS), `Showcase open questions mismatch: ${JSON.stringify(showcaseQuestions)}`);
okLine(`${EXPECTED_OPEN_QUESTIONS.length} open questions match across README, Showcase and ADR 0019`);

/* ---------- 3b. Marks catalogue, exports & sync -------------------------- */
section("Marks catalogue, exports & sync");
const marksManifest = loadMarks();
const markEntries = marksManifest.marks;
check(markEntries.length >= 5, "marks.json must collect every family identity, including draft and pending ones");
check(new Set(markEntries.map((mark) => mark.id)).size === markEntries.length, "marks.json ids must be unique");
check(new Set(markEntries.map((mark) => mark.name)).size === markEntries.length, "marks.json names must be unique");
const requiredMarkNames = ["design.oliumbi", "apps.oliumbi", "fhnw.oliumbi", "studio.oliumbi", "oliumbi"];
for (const name of requiredMarkNames) {
  check(markEntries.some((mark) => mark.name === name), `marks.json is missing family identity ${name}`);
}
const markName = (name) => markEntries.find((mark) => mark.name === name);
for (const name of ["studio.oliumbi", "oliumbi"]) {
  check(markName(name)?.status === "draft", `${name} must be a draft mark adopted by apps`);
}
check(markName("studio.oliumbi")?.pairing === "sans-mono", "studio.oliumbi pairing must be sans-mono");
check(markName("oliumbi")?.pairing === "serif-mono", "oliumbi root pairing must be serif-mono");
for (const name of ["design.oliumbi", "apps.oliumbi", "fhnw.oliumbi"]) {
  check(markName(name)?.status === "final", `${name} must be a final mark`);
}
const pairings = new Set(["sans-serif", "sans-mono", "serif-sans", "serif-mono", "mono-sans", "mono-serif"]);
for (const mark of markEntries) {
  check(typeof mark.id === "string" && /^[a-z0-9]+$/.test(mark.id), `mark ${mark.name}: id must be lowercase alphanumeric`);
  check(typeof mark.name === "string" && mark.name.length > 0, `mark ${mark.id}: name missing`);
  check(MARK_STATUSES.includes(mark.status), `mark ${mark.name}: unknown status ${mark.status}`);
  check(typeof mark.role === "string" && mark.role.length > 10, `mark ${mark.name}: role missing`);
  if (mark.status === "pending") {
    check(mark.notation === null && mark.svg === null, `pending mark ${mark.name} must not carry notation or SVG`);
    check(typeof mark.note === "string" && mark.note.length > 10, `pending mark ${mark.name} needs a note explaining what is outstanding`);
    let refused = false;
    try {
      renderSvg(mark);
    } catch {
      refused = true;
    }
    check(refused, `pending mark ${mark.name} must refuse export`);
  } else {
    check(pairings.has(mark.pairing), `mark ${mark.name}: pairing must be one of the six documented pairings`);
    check(typeof mark.notation === "string" && mark.notation.trim().length > 0, `mark ${mark.name}: notation missing`);
    check(typeof mark.svg === "string" && mark.svg.startsWith("identity/marks/") && exists(mark.svg), `mark ${mark.name}: exported SVG missing (${mark.svg})`);
    if (typeof mark.svg === "string" && exists(mark.svg)) {
      const rendered = renderSvg(mark);
      check(read(mark.svg) === rendered, `mark ${mark.name}: SVG must equal the generated export from notation (run node scripts/marks.mjs export ${mark.id} --format svg --out ${mark.svg})`);
    }
  }
}
const readyMarks = markEntries.filter((mark) => mark.status !== "pending");
check(Object.keys(NOTATION_PRESETS).length === readyMarks.length, `NOTATION_PRESETS must expose every ready mark (${Object.keys(NOTATION_PRESETS).length}/${readyMarks.length})`);
for (const mark of readyMarks) {
  check(NOTATION_PRESETS[mark.id] === mark.notation, `NOTATION_PRESETS.${mark.id} must match identity/marks.json`);
}
for (const id of Object.keys(NOTATION_PRESETS)) {
  check(readyMarks.some((mark) => mark.id === id), `NOTATION_PRESETS.${id} is not a ready mark in identity/marks.json`);
}
const showcaseMarks = read("site/index.html");
for (const mark of markEntries) {
  for (const file of ["identity/README.md", "documentation/foundations/identity.md"]) {
    check(read(file).includes(mark.name), `${file}: mark ${mark.name} missing from the collection`);
  }
  const product = mark.name.split(".")[0];
  const inShowcase =
    showcaseMarks.includes(mark.name) ||
    (mark.status !== "pending" &&
      showcaseMarks.includes(`data-pairing="${mark.pairing}"`) &&
      showcaseMarks.includes(`<span class="wordmark-product">${product}</span>`));
  check(inShowcase, `site/index.html: mark ${mark.name} missing from the collection`);
}
for (const file of ["identity/README.md", "documentation/foundations/identity.md", "AGENTS.md"]) {
  check(read(file).includes("scripts/marks.mjs"), `${file}: mark export instructions missing`);
}
for (const format of EXPORT_FORMATS) {
  check(read("documentation/foundations/identity.md").includes(`\`${format}\``), `documentation/foundations/identity.md: export format ${format} not documented`);
}
okLine(`${markEntries.length} family identities catalogued (${readyMarks.filter((m) => m.status === "final").length} final, ${readyMarks.filter((m) => m.status === "draft").length} draft, ${markEntries.length - readyMarks.length} pending); SVGs equal notation exports; presets & docs synced`);

/* ---------- 4. Token sync: base.json <-> tokens.css ---------------------- */
section("Token sync (base.json manifest ↔ tokens.css)");
const tokens = readTokens(repoRoot);
const base = JSON.parse(read("tokens/base.json"));
check(base.$description && /internal token manifest/i.test(base.$description) && /NOT a DTCG/i.test(base.$description), "base.json must describe itself as an internal manifest, not DTCG");
for (const rootName of ["ink", "paper", "signal"]) {
  check(tokens.roots.get(rootName) === base.color[rootName].$value, `Root --${rootName} mismatch between tokens.css and base.json`);
  check(ROOTS[rootName] === base.color[rootName].$value, `site/js/design-tokens.js ROOTS.${rootName} mismatch with base.json`);
  check(tokens.roots.get(rootName) === ROOTS[rootName], `tokens.css --${rootName} mismatch with ROOTS`);
}
// Derived manifest entries must match tokens.css shared/dark/light formulas.
const derived = base.derived || {};
for (const name of ["line-control", "focus"]) {
  check(derived[name]?.$value === tokens.shared.get(name), `base.json derived.${name} does not match tokens.css --${name}`);
}
for (const mode of ["dark", "light"]) {
  const entry = derived["focus-inverse"]?.$value?.[mode];
  check(Boolean(entry), `base.json derived.focus-inverse.${mode} missing`);
  check(entry === tokens[mode].get("focus-inverse"), `base.json derived.focus-inverse.${mode} does not match tokens.css`);
  const overlay = derived["surface-overlay"]?.$value?.[mode];
  check(Boolean(overlay), `base.json derived.surface-overlay.${mode} missing`);
  check(overlay === tokens[mode].get("surface-overlay"), `base.json derived.surface-overlay.${mode} does not match tokens.css`);
}

function normCss(value) {
  return String(value).replace(/\s+/g, " ").trim();
}
const MANIFESTED = new Set();
function compareToken(cssName, manifestValue, label) {
  MANIFESTED.add(cssName);
  const value = tokens.shared.get(cssName);
  check(value !== undefined, `manifest token --${cssName} missing from tokens.css (${label})`);
  if (value !== undefined) check(normCss(value) === normCss(manifestValue), `--${cssName} mismatch: css "${value}" vs base.json "${manifestValue}" (${label})`);
}
// Fonts
for (const [key, cssName] of [["sans", "font-sans"], ["mono", "font-mono"], ["serif", "font-serif"]]) {
  MANIFESTED.add(cssName);
  const css = tokens.shared.get(cssName) || "";
  const names = base.typography.family[key].$value;
  const normalizedCss = css.replace(/"/g, "").replace(/\s*,\s*/g, ", ").trim();
  check(normalizedCss === names.join(", "), `--${cssName} stack mismatch: css "${css}" vs base ${JSON.stringify(names)}`);
}
for (const [key, entry] of Object.entries(base.typography.size)) if (key !== "$type") compareToken(`text-${key}`, entry.$value, `typography.size.${key}`);
for (const [key, entry] of Object.entries(base.typography.leading)) if (key !== "$type") compareToken(`leading-${key}`, entry.$value, `typography.leading.${key}`);
for (const [key, entry] of Object.entries(base.typography.tracking)) if (key !== "$type") compareToken(`tracking-${key}`, entry.$value, `typography.tracking.${key}`);
const weightMap = { regular: "regular", medium: "medium", semibold: "semibold", bold: "bold", serifDisplay: "serif-display", serifText: "serif-text" };
for (const [key, cssKey] of Object.entries(weightMap)) compareToken(`weight-${cssKey}`, String(base.typography.weight[key].$value), `typography.weight.${key}`);
for (const [key, entry] of Object.entries(base.space)) if (key !== "$type" && key !== "$description") compareToken(`space-${key}`, entry.$value, `space.${key}`);
const layoutMap = { max: "layout-max", prose: "layout-prose", measure: "layout-measure", gridColumns: "grid-columns", gridGutter: "grid-gutter", gridMargin: "grid-margin", controlHeight: "control-height" };
for (const [key, cssName] of Object.entries(layoutMap)) compareToken(cssName, String(base.layout[key].$value), `layout.${key}`);
for (const [key, entry] of Object.entries(base.shape.stroke)) if (key !== "$type") compareToken(`stroke-${key}`, entry.$value, `shape.stroke.${key}`);
for (const [key, entry] of Object.entries(base.shape.radius)) if (key !== "$type") compareToken(`radius-${key}`, entry.$value, `shape.radius.${key}`);
for (const [key, entry] of Object.entries(base.motion.duration)) if (key !== "$type") compareToken(`duration-${key}`, entry.$value, `motion.duration.${key}`);
const easingMap = { out: "out", inOut: "in-out", in: "in", linear: "linear" };
for (const [key, cssKey] of Object.entries(easingMap)) {
  const arr = base.motion.easing[key].$value;
  const expected = key === "linear" ? "linear" : `cubic-bezier(${arr.join(", ")})`;
  compareToken(`ease-${cssKey}`, expected, `motion.easing.${key}`);
}
compareToken("atmosphere-blur", base.atmosphere.blur.$value, "atmosphere.blur");
compareToken("atmosphere-grain-opacity", String(base.atmosphere.grainOpacity.$value), "atmosphere.grainOpacity");
compareToken("atmosphere-grid-alpha", String(base.atmosphere.gridAlpha.$value), "atmosphere.gridAlpha");
compareToken("opacity-disabled", String(base.opacity.disabled.$value), "opacity.disabled");
compareToken("opacity-active", String(base.opacity.active.$value), "opacity.active");
for (const [key, entry] of Object.entries(base.z)) {
  if (key === "$type") continue;
  const cssKey = key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
  compareToken(`z-${cssKey}`, String(entry.$value), `z.${key}`);
}
const UNMANIFESTED_SHARED = new Set([
  "ink", "paper", "signal",
  "accent", "accent-fg", "focus", "line-control",
  "atmosphere-base", "atmosphere-core", "atmosphere-deep", "atmosphere-bright", "atmosphere-soft",
]);
for (const key of tokens.shared.keys()) {
  check(MANIFESTED.has(key) || UNMANIFESTED_SHARED.has(key), `Token --${key} in tokens.css is not mirrored in base.json (or the documented shared-role list)`);
}
// Light and @media print blocks must be identical.
check(tokens.light.size === tokens.print.size, `Light (${tokens.light.size}) and print (${tokens.print.size}) token counts differ`);
for (const [key, value] of tokens.light) {
  check(tokens.print.get(key) === value, `Print block differs from light for --${key}: "${tokens.print.get(key)}" vs "${value}"`);
}
for (const key of tokens.print.keys()) check(tokens.light.has(key), `Print-only token --${key}`);
okLine(`${MANIFESTED.size} manifest tokens synced; light/print formulas identical (${tokens.light.size} tokens)`);

/* ---------- 5. Every CSS var() reference is defined ---------------------- */
section("CSS custom property references");
const cssTexts = ["tokens/tokens.css", "tokens/atmosphere.css", "tokens/fonts.css", "site/site.css"].map((f) => ({ file: f, text: read(f) }));
const htmlText = read("site/index.html");
const jsSources = walk("site/js", (rel) => rel.endsWith(".js")).map((file) => ({ file, text: read(file) }));
const definedVars = new Set();
for (const { text } of cssTexts) for (const m of text.matchAll(/--([a-zA-Z0-9-]+)\s*:/g)) definedVars.add(m[1]);
for (const { text } of [{ text: htmlText }, ...jsSources]) for (const m of text.matchAll(/--([a-zA-Z0-9-]+)\s*:/g)) definedVars.add(m[1]);
const missingVars = [];
for (const { file, text } of [...cssTexts, { file: "site/index.html", text: htmlText }, ...jsSources]) {
  for (const m of text.matchAll(/var\(\s*--([a-zA-Z0-9-]+)/g)) {
    // The typography specimen displays the literal text "var(--token)" as content, not CSS.
    if (file === "site/index.html" && m[1] === "token") continue;
    if (!definedVars.has(m[1])) missingVars.push(`${file}: var(--${m[1]})`);
  }
}
check(missingVars.length === 0, `Undefined CSS variables:\n    ${[...new Set(missingVars)].join("\n    ")}`);
okLine(`${definedVars.size} custom properties defined; all var() references resolve`);

/* ---------- 6. Contrast matrix (computed) -------------------------------- */
section("Contrast matrix (computed in dark and light)");
for (const pair of CONTRAST_PAIRS) {
  const threshold = pair.kind === "ui" ? UI_THRESHOLD : TEXT_THRESHOLD;
  for (const mode of ["dark", "light"]) {
    const ratio = contrastOf(tokens, mode, pair.fg, pair.bg);
    check(Number.isFinite(ratio) && ratio >= threshold, `${mode}: ${pair.fg} on ${pair.bg} = ${ratio.toFixed(2)} < ${threshold} (${pair.kind})`);
  }
}
// Assert light and print modes resolve identically for the matrix.
for (const pair of CONTRAST_PAIRS) {
  const ratioPrint = contrastOn(resolveColor(tokens, "print", pair.fg), resolveColor(tokens, "print", pair.bg));
  const ratioLight = contrastOf(tokens, "light", pair.fg, pair.bg);
  check(Math.abs(ratioPrint - ratioLight) < 1e-9, `Print contrast differs from light for ${pair.fg} on ${pair.bg}`);
}
// Classification sanity: normal text pairs never report "AA Large".
check(classifyTextLevel(4.4) === "Fail" && classifyTextLevel(4.5) === "AA" && classifyTextLevel(7) === "AAA", "Text level classification must be 4.5 AA / 7 AAA / Fail");
check(classifyUiLevel(2.99) === "Fail" && classifyUiLevel(3) === "UI pass", "UI level classification must be 3:1 pass/fail");
check(!/AA Large/.test(read("site/js/live-values.js")) && !/AA Large/.test(read("site/js/color.js")), "No loose 'AA Large' label for normal text");
okLine(`${CONTRAST_PAIRS.length} pairs pass in dark, light and print (text ≥ 4.5, UI ≥ 3)`);

// Atmosphere display text (short, large, paper on field) must keep ≥ 3:1 against the strongest pool composite.
const atmosphereBase = resolveColor(tokens, "dark", "atmosphere-base");
const paperColor = hexToRgb(base.color.paper.$value);
for (const [pool, alpha] of [["atmosphere-core", 0.92], ["atmosphere-deep", 0.92], ["atmosphere-bright", 0.72], ["atmosphere-soft", 0.55]]) {
  check((tokens.shared.get(pool) || "").startsWith("oklch(from var(--signal)"), `${pool} must be an OKLCH formula on --signal`);
  const poolColor = { ...resolveColor(tokens, "dark", pool), a: alpha };
  const ratio = contrastOn(paperColor, composite(poolColor, atmosphereBase));
  check(ratio >= 3, `Atmosphere display text on ${pool} at ${alpha} = ${ratio.toFixed(2)} < 3`);
}
okLine("atmosphere pools derive from --signal; paper display text ≥ 3:1 on the strongest pool composites");

/* ---------- 7. color.md & Showcase contrast table sync -------------------- */
section("Contrast documentation & Showcase table sync");
const colorMd = read("documentation/foundations/color.md");
const colorPairs = new Map();
for (const m of colorMd.matchAll(/^\|\s*`(--[\w-]+)` on `(--[\w-]+)`\s*\|\s*([\d.]+)\s*\|\s*([\d.]+)\s*\|/gm)) {
  const key = `${m[1]}|${m[2]}`;
  check(!colorPairs.has(key), `color.md duplicates contrast row ${key}`);
  colorPairs.set(key, { dark: m[3], light: m[4] });
}
for (const pair of CONTRAST_PAIRS) {
  const key = `${pair.fg}|${pair.bg}`;
  const row = colorPairs.get(key);
  check(Boolean(row), `color.md is missing contrast row ${pair.fg} on ${pair.bg}`);
  if (row) {
    for (const mode of ["dark", "light"]) {
      const expected = contrastOf(tokens, mode, pair.fg, pair.bg).toFixed(1);
      check(row[mode] === expected, `color.md ${mode} ratio for ${pair.fg} on ${pair.bg} is ${row[mode]}, computed ${expected}`);
    }
  }
}
check(colorPairs.size === CONTRAST_PAIRS.length, `color.md has ${colorPairs.size} contrast rows, matrix has ${CONTRAST_PAIRS.length}`);
// Showcase table rows
const contrastTableMatch = indexHtml.match(/<table class="data-table" id="contrast-table"[\s\S]*?<\/table>/);
check(Boolean(contrastTableMatch), "Showcase contrast table not found");
if (contrastTableMatch) {
  const table = contrastTableMatch[0];
  check(!/\brole=/.test(table), "Native contrast table must not carry redundant ARIA roles");
  const showcasePairs = new Set();
  for (const m of table.matchAll(/<tr data-fg="(--[\w-]+)" data-bg="(--[\w-]+)"( data-kind="ui")?>/g)) {
    showcasePairs.add(`${m[1]}|${m[2]}|${m[3] ? "ui" : "text"}`);
  }
  const matrixKeys = new Set(CONTRAST_PAIRS.map((p) => `${p.fg}|${p.bg}|${p.kind}`));
  for (const key of matrixKeys) check(showcasePairs.has(key), `Showcase contrast table missing row ${key}`);
  check(showcasePairs.size === matrixKeys.size, `Showcase contrast table has ${showcasePairs.size} unique rows, matrix has ${matrixKeys.size}`);
}
check(!/AA Large/.test(indexHtml), "Showcase must not use 'AA Large'");
// Derived token documentation presence
for (const token of ["--line-control", "--focus-inverse", "--layout-measure", "--layout-prose"]) {
  check(colorMd.includes(token) || read("documentation/foundations/typography.md").includes(token) || read("documentation/foundations/grid-and-space.md").includes(token), `Docs missing ${token}`);
}
okLine(`color.md (${colorPairs.size} rows) and Showcase table (${CONTRAST_PAIRS.length} rows) match computed matrix`);

/* ---------- 8. CSS parsing for lint -------------------------------------- */
section("Site CSS raw-value, scoping & responsive lint");
function parseCssRules(css) {
  const rules = [];
  let text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  function scan(source, media) {
    let cursor = 0;
    while (cursor < source.length) {
      const open = source.indexOf("{", cursor);
      if (open === -1) break;
      const selectorRaw = source.slice(cursor, open).trim();
      let depth = 0;
      let close = -1;
      for (let i = open; i < source.length; i += 1) {
        if (source[i] === "{") depth += 1;
        else if (source[i] === "}") {
          depth -= 1;
          if (depth === 0) {
            close = i;
            break;
          }
        }
      }
      if (close === -1) break;
      const body = source.slice(open + 1, close);
      const selector = selectorRaw.replace(/\s+/g, " ");
      if (selector.startsWith("@media") || selector.startsWith("@supports")) {
        scan(body, media ? `${media} ${selector}` : selector);
      } else if (selector.startsWith("@keyframes")) {
        rules.push({ selector, media, keyframes: true, declarations: [] });
      } else {
        const declarations = [];
        for (const part of body.split(";")) {
          const trimmed = part.trim();
          if (!trimmed) continue;
          const colon = trimmed.indexOf(":");
          if (colon === -1) continue;
          declarations.push({ property: trimmed.slice(0, colon).trim(), value: trimmed.slice(colon + 1).replace(/\s+/g, " ").trim() });
        }
        rules.push({ selector, media, keyframes: false, declarations });
      }
      cursor = close + 1;
    }
  }
  scan(text, "");
  return rules;
}
const siteCss = read("site/site.css");
const siteRules = parseCssRules(siteCss);
const siteCssNoComments = siteCss.replace(/\/\*[\s\S]*?\*\//g, "");

// 8a. Colors: no absolute colors in site CSS/HTML/JS outside documented allowlist.
const colorViolationPattern = /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\((?!\s*from\s+var\()/g;
const colorViolations = [];
for (const { file, text } of cssTexts.filter((c) => c.file === "site/site.css")) {
  for (const m of text.matchAll(colorViolationPattern)) colorViolations.push(`${file}: ${m[0]}`);
}
// design-tokens.js is the single root-constant module; its three hex literals are allowlisted.
const designTokensJs = read("site/js/design-tokens.js");
for (const m of designTokensJs.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
  check(Object.values(ROOTS).includes(m[0]), `Unexpected hex literal in design-tokens.js: ${m[0]}`);
}
for (const { file, text } of jsSources.filter((s) => s.file !== "site/js/design-tokens.js" && s.file !== "site/js/color.js")) {
  // color.js is the pure color-math module: it parses/serializes generic rgb/rgba/oklch strings and holds no fixed colors.
  const stripped = text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
  for (const m of stripped.matchAll(colorViolationPattern)) colorViolations.push(`${file}: ${m[0]}`);
}
// index.html: root hex literals are allowed only as specimen/root values; any other color syntax is not.
const allowedRootLiterals = new Set(Object.values(ROOTS));
for (const m of indexHtml.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
  const literal = m[0].toLowerCase();
  if (!allowedRootLiterals.has(literal)) colorViolations.push(`site/index.html: ${m[0]}`);
}
if (/rgba?\(|hsla?\(|oklch\((?!\s*from\s+var\()/.test(indexHtml)) colorViolations.push("site/index.html: raw color function");
check(colorViolations.length === 0, `Raw color literals outside allowlist:\n    ${[...new Set(colorViolations)].join("\n    ")}`);

// 8b. Radii, z-index, durations, easings, shadows.
const rawValueViolations = [];
const reduceMotionStart = siteCssNoComments.indexOf("@media (prefers-reduced-motion: reduce)");
for (const rule of siteRules) {
  const inReducedMotion = /prefers-reduced-motion/.test(rule.media || "");
  for (const { property, value } of rule.declarations) {
    if (property === "z-index") {
      check(/^var\(--z-[a-z-]+\)$/.test(value), `z-index must use var(--z-*): ${rule.selector} { z-index: ${value} }`);
    }
    if (property === "border-radius" || property.endsWith("-radius")) {
      const tokensOnly = value.split(/\s+/).every((part) => /^var\(--radius-[a-z]+\)$/.test(part));
      const usesRadiusToken = value.includes("var(--radius-");
      if (usesRadiusToken) {
        // e.g. calc(var(--radius-sm) - var(--stroke-hairline)) is token-derived; reject raw lengths mixed with tokens.
        if (/\b\d*\.?\d+(px|rem|em|%)/.test(value.replace(/var\([^)]+\)/g, ""))) rawValueViolations.push(`raw radius length: ${rule.selector} { ${property}: ${value} }`);
      } else if (!tokensOnly) {
        rawValueViolations.push(`radius: ${rule.selector} { ${property}: ${value} }`);
      }
    }
    if (property === "letter-spacing") {
      check(/^var\(--tracking-[a-z]+\)$/.test(value), `letter-spacing must use a tracking token: ${rule.selector} { letter-spacing: ${value} }`);
    }
    if (property === "box-shadow") rawValueViolations.push(`box-shadow forbidden: ${rule.selector}`);
    if (property === "animation" || property === "animation-duration" || property === "animation-delay" || property === "transition" || property === "transition-duration" || property === "transition-delay") {
      if (value === "none") continue;
      if (/\b\d*\.?\d+m?s\b/.test(value)) {
        if (!(inReducedMotion && /^(0\.01ms|0ms)( !important)?$/.test(value))) {
          rawValueViolations.push(`raw duration: ${rule.selector} { ${property}: ${value} }`);
        }
      }
      if (/\bcubic-bezier\(|\blinear\b|\bease-in\b|\bease-out\b|\bease-in-out\b|\bease\b/.test(value.replace(/var\(--ease-[a-z-]+\)/g, ""))) {
        rawValueViolations.push(`raw easing: ${rule.selector} { ${property}: ${value} }`);
      }
    }
    if (property === "animation" && !inReducedMotion) {
      // animation shorthand must have a duration token
      if (!/var\(--duration-[a-z]+\)/.test(value)) rawValueViolations.push(`animation without duration token: ${rule.selector} { animation: ${value} }`);
    }
    if (property === "transition" && value !== "none" && !/var\(--duration-[a-z]+\)/.test(value)) {
      rawValueViolations.push(`transition without duration token: ${rule.selector} { transition: ${value} }`);
    }
    if (property.startsWith("transition") && value !== "none" && !/^transition-(duration|delay|timing-function)$/.test(property)) {
      // Only compositor/paint-safe properties may transition.
      const allowedTransitionProps = new Set(["transform", "opacity", "clip-path", "color", "background-color", "border-color"]);
      const pieces = value.split(",").map((part) => part.trim().split(/\s+/)[0]).filter(Boolean);
      for (const piece of pieces) {
        if (piece.startsWith("var(") || piece === "none") continue;
        check(allowedTransitionProps.has(piece), `Transition animates disallowed property "${piece}" in ${rule.selector} { ${property}: ${value} }`);
      }
    }
  }
}
check(rawValueViolations.length === 0, `Raw CSS value violations:\n    ${rawValueViolations.join("\n    ")}`);

// 8c. Breakpoints: only documented literals from base.json (+ 0.001rem max-width companions).
const documentedBreakpoints = new Set(Object.values(base.layout.breakpoints).filter((v) => v && typeof v === "object" && v.$value).map((v) => String(v.$value)));
for (const m of siteCss.matchAll(/@media[^{]*?(min-width|max-width)\s*:\s*([\d.]+rem)/g)) {
  const literal = m[2];
  const isCompanion = /\.999rem$/.test(literal) && documentedBreakpoints.has(`${parseFloat(literal) + 0.001}rem`);
  check(documentedBreakpoints.has(literal) || isCompanion, `Undocumented breakpoint literal ${literal} in @media ${m[1]}`);
}
const gridDoc = read("documentation/foundations/grid-and-space.md");
for (const bpName of Object.keys(base.layout.breakpoints)) {
  const entry = base.layout.breakpoints[bpName];
  if (!entry || !entry.$value) continue;
  check(gridDoc.includes(entry.$value) && gridDoc.includes(bpName), `Breakpoint ${bpName} (${entry.$value}) missing from documentation/foundations/grid-and-space.md`);
}
okLine(`z-index/radii/durations/easings clean; breakpoints match ${documentedBreakpoints.size} documented values`);

// 8d. font-size & spacing allowlist.
// Documented exceptions (irreducible display/optical proportions):
// - fluid display specimens (hero, glyphs, specimens, timeline/document masthead numerals) may clamp raw rem/vw values
//   instead of snapping to the fixed type scale;
// - relative em ratios are allowed only for inline code, the hero serif accent, list markers and wordmark pairings
//   (the wordmark changes two families' optical sizes per pairing);
// - spacing raw lengths are allowed only as relative em optical offsets and the -1px visually-hidden offset.
const FONT_SIZE_DISPLAY_ALLOWLIST = new Set([
  ".hero-title",
  ".root-glyph",
  ".signal-glyph",
  ".atmo-display",
  ".specimen-sans",
  ".specimen-serif",
  ".t-display",
  ".doc-mast-num",
  ".principle-num",
]);
const fontSizeViolations = [];
for (const rule of siteRules) {
  if (rule.keyframes) continue;
  for (const { property, value } of rule.declarations) {
    if (property !== "font-size") continue;
    if (value.includes("var(--text-")) continue;
    if (value === "inherit") continue;
    if (rule.selector === ".doc-body :is(h1, h2, h3) code" && /^\d*\.?\d+em$/.test(value)) continue;
    const selectors = rule.selector.split(",").map((s) => s.trim());
    if (selectors.every((sel) => FONT_SIZE_DISPLAY_ALLOWLIST.has(sel))) continue;
    if (selectors.every((sel) => /(^|\s)(code|em)$|::marker$|\.wordmark-(ns|product)$/.test(sel))) {
      // Relative em ratios only: inline code, hero serif em, list markers, wordmark pairing proportions.
      if (/^\d*\.?\d+em$/.test(value)) continue;
    }
    if (rule.selector.includes(".wordmark[data-pairing=") && /^\d*\.?\d+em$/.test(value)) continue;
    if (selectors.every((sel) => sel === ".doc-body ol > li::marker" || sel === ".hero-title em")) continue;
    fontSizeViolations.push(`${rule.selector} { font-size: ${value} }`);
  }
}
check(fontSizeViolations.length === 0, `Raw font-size outside documented allowlist:\n    ${fontSizeViolations.join("\n    ")}`);
// Spacing: raw lengths allowed only when relative (em) or the visually-hidden -1px rule.
const spacingViolations = [];
const spacingProps = new Set(["margin", "margin-top", "margin-right", "margin-bottom", "margin-left", "margin-block", "margin-inline", "padding", "padding-top", "padding-right", "padding-bottom", "padding-left", "padding-block", "padding-inline", "gap", "row-gap", "column-gap"]);
for (const rule of siteRules) {
  if (rule.keyframes) continue;
  for (const { property, value } of rule.declarations) {
    if (!spacingProps.has(property)) continue;
    if (value.includes("var(") || value === "0" || value === "auto" || /^(calc|clamp)\(/.test(value)) continue;
    if (value.split(/\s+/).every((part) => /^0$|^-?\d*\.?\d+em$/.test(part) || /^-?\d*\.?\d+%$/.test(part))) continue;
    if (rule.selector === ".visually-hidden" && /^-?\d*\.?\d+px$/.test(value)) continue;
    spacingViolations.push(`${rule.selector} { ${property}: ${value} }`);
  }
}
check(spacingViolations.length === 0, `Raw spacing outside documented allowlist:\n    ${spacingViolations.join("\n    ")}`);
okLine("font-size and spacing raw-value allowlist enforced");

// 8e. No per-pane scrollbar overrides (global scrollbars only).
const scrollbarBlocks = [...siteCssNoComments.matchAll(/([^{}]+)\{([^{}]*scrollbar[^{}]*)\}/g)];
for (const m of scrollbarBlocks) {
  const selector = m[1].trim().split(/[};]/).pop().trim();
  const body = m[2];
  const isGlobalFallback = selector === "html" && /scrollbar-width|scrollbar-color/.test(body);
  const isGlobalWebkit = selector.startsWith("::-webkit-scrollbar");
  check(isGlobalFallback || isGlobalWebkit, `Per-pane scrollbar override at "${selector.slice(0, 60)}"`);
  if (selector === "html") check(!/scrollbar-width:\s*none/.test(body), "Global scrollbar-width must not be none");
  if (isGlobalWebkit) check(!/display\s*:\s*none/.test(body), "Global webkit scrollbar must not be display:none");
}
check(!/\.docs-mobile-nav[^{]*\{[^}]*scrollbar/.test(siteCssNoComments), "docs-mobile-nav must not override scrollbars");

// 8f. Reading measure rules.
const remMeasure = tokens.shared.get("layout-measure");
const remProse = tokens.shared.get("layout-prose");
check(/^\d+(\.\d+)?rem$/.test(remMeasure), `--layout-measure must be a rem value, got ${remMeasure}`);
check(/^\d+(\.\d+)?rem$/.test(remProse), `--layout-prose must be a rem value, got ${remProse}`);
check(base.layout.measure.$value === remMeasure && base.layout.prose.$value === remProse, "base.json measure/prose must match tokens.css");
const measurePx = parseFloat(remMeasure) * 16;
check(measurePx >= 560 && measurePx <= 660, `Measure ${measurePx}px is outside the widened 74–88 average-character window heuristic`);
const readingSelectors = [".prose", ".hero-lede", ".section-intro", ".principle-text", ".note-line", ".note-text", ".doc-body p", ".doc-lead", ".docs-cover-lead", ".designer-intro", ".editor-hint", ".corner-key-copy p", ".mark-role", ".doc-body p,"];
for (const sel of readingSelectors.slice(0, -1)) {
  const rules = siteRules.filter((r) => r.selector.split(",").map((s) => s.trim()).includes(sel));
  check(rules.length > 0, `Reading selector ${sel} not found in site.css`);
  for (const rule of rules) {
    const decl = rule.declarations.find((d) => d.property === "max-width");
    if (decl && decl.value !== "none") {
      check(decl.value.includes("var(--layout-measure)") || decl.value.includes("var(--layout-prose)"), `${sel} max-width must use the measure token, got ${decl.value}`);
      check(!/\dch\b/.test(decl.value), `${sel} still uses ch measure: ${decl.value}`);
    }
  }
}
// Any ch-based max-width is limited to headings/display caps, not body text.
const chRules = siteRules.filter((r) => r.declarations.some((d) => d.property === "max-width" && /\dch\b/.test(d.value)));
for (const rule of chRules) {
  check(/\.(section-title|interlude-quote|doc-title|docs-cover-title)$/.test(rule.selector) || rule.selector.includes(".doc-body h1"), `ch max-width used outside display cap: ${rule.selector}`);
}
okLine(`measure ${remMeasure} (${measurePx}px) enforced; no ch body measure`);

// 8g. Motion specifics: no load-delay hero animation; ticks don't animate width/height; section head Rule draw uses base duration.
check(!siteCss.includes(".hero-line-inner") && !/hero-line-delay/.test(siteCss), "Hero load reveal classes must be gone");
const sectionHeadRule = siteRules.find((r) => r.selector === ".section-head::before");
check(Boolean(sectionHeadRule) && sectionHeadRule.declarations.some((d) => d.property === "transition" && d.value.includes("var(--duration-base)")), "Section-head Rule draw must use --duration-base");
for (const rule of siteRules.filter((r) => r.selector.startsWith(".timeline-ticks"))) {
  for (const { property, value } of rule.declarations) {
    if (property === "transition" || property === "transition-property") {
      check(!/(^|[\s,])(width|height|top|left)([\s,]|$)/.test(value), `Timeline tick transition animates layout property: ${rule.selector} { ${property}: ${value} }`);
    }
  }
}
check(!/\.editor-cell[^{]*\{[^}]*transition:[^}]*\b(width|height)\b/.test(siteCssNoComments), "Editor cells must not transition width/height");
// Timeline tick base state must not transition height/width in the span rule.
const tickSpanRule = siteRules.find((r) => r.selector === ".timeline-ticks span");
check(Boolean(tickSpanRule) && !tickSpanRule.declarations.some((d) => d.property === "transition" && /(width|height)/.test(d.value)), "Timeline tick span rule must not transition width/height");
okLine("motion CSS constraints hold (no hero load animation, base Rule draw, transform-only ticks)");

// 8h. Copy control, docs table focus styles, boundary tokens in site CSS.
for (const selector of [".copy-control", ".copy-control:hover", ".copy-control:active", ".copy-control:disabled", ".copy-control.is-copied", ".copy-control.is-failed", ".doc-table-wrap:focus-visible"]) {
  check(siteRules.some((r) => r.selector === selector), `Missing CSS rule ${selector}`);
}
check(siteRules.some((r) => r.selector === ".copy-control" && /print/.test(r.media || "") && r.declarations.some((d) => d.property === "display" && /none/.test(d.value))), "Copy controls must be omitted in print");
for (const selector of [".btn-default", ".input", ".control", ".segmented", ".demo-replay", ".copy-control"]) {
  const rule = siteRules.find((r) => r.selector === selector);
  if (rule) {
    const border = rule.declarations.find((d) => (d.property === "border" || d.property === "border-color") && d.value.includes("--line-control"));
    check(Boolean(border), `${selector} must use --line-control boundary`);
  }
}
const btnSignalDisabled = siteRules.find((r) => r.selector === ".btn-signal:disabled");
check(Boolean(btnSignalDisabled) && btnSignalDisabled.declarations.some((d) => d.property === "opacity" && d.value === "1") && btnSignalDisabled.declarations.some((d) => d.property === "color" && d.value === "var(--fg-muted)"), "Disabled Signal must demote to neutral full-opacity fg-muted state");
for (const selector of [".doc-timeline", ".interlude", ".editor-cells"]) {
  const rule = siteRules.find((r) => r.selector === selector);
  check(Boolean(rule) && rule.declarations.some((d) => d.property === "--focus" && d.value === "var(--focus-inverse)"), `${selector} must set --focus: var(--focus-inverse)`);
}
okLine("control boundaries, disabled Signal, inverse focus, copy & table focus styles present");

/* ---------- 9. Encoding & mojibake scan ---------------------------------- */
section("Encoding (UTF-8 without BOM, no mojibake)");
const textFiles = walk(".", (rel) => /\.(md|html|css|js|mjs|json|svg|txt)$/.test(rel) && !rel.startsWith("site/vendor/") && !rel.endsWith("fonts/README.md") ? true : rel === "fonts/README.md");
const mojibakePattern = /\u00e2\u20ac|\u00c2\u00b7|\u00c3[\u0080-\u00ff]|\u00e2\u20ac\u2122|\u00e2\u20ac\u0153|\u00e2\u20ac\u009d/;
const encodingViolations = [];
for (const file of textFiles) {
  const buf = fs.readFileSync(path.join(repoRoot, file));
  if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) encodingViolations.push(`${file}: UTF-8 BOM present`);
  let text;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(buf);
  } catch {
    encodingViolations.push(`${file}: not valid UTF-8`);
    continue;
  }
  if (mojibakePattern.test(text)) encodingViolations.push(`${file}: mojibake characters found`);
}
check(encodingViolations.length === 0, `Encoding violations:\n    ${encodingViolations.join("\n    ")}`);
check(!/\r\n/.test(read("site/site.css")), "site/site.css should use LF line endings");
okLine(`${textFiles.length} text files clean UTF-8, no BOM/mojibake`);

/* ---------- 10. Misc structural checks ----------------------------------- */
section("Structural checks");
check(/<html lang="en" data-theme="dark">/.test(indexHtml), "site/index.html must declare <html lang=\"en\" data-theme=\"dark\">");
for (const view of ["showcase", "designer", "docs"]) {
  check(new RegExp(`data-view-panel="${view}"[^>]*tabindex="-1"`).test(indexHtml), `View panel ${view} must have tabindex="-1"`);
}
check(/<main class="main" id="main" tabindex="-1">/.test(indexHtml), "main must have tabindex=\"-1\" for skip link");
const docArticleMatch = indexHtml.match(/<article class="doc" id="doc-article"[^>]*>/);
check(Boolean(docArticleMatch) && !/aria-live/.test(docArticleMatch[0]), "#doc-article must not be an aria-live region");
check(/id="doc-status"[^>]*role="status"[^>]*aria-live="polite"/.test(indexHtml), "Small doc status region missing");
check(!/kit-preview|kit-code|kit-generate|kit-copy|kit-option|KIT_INITIAL/.test(indexHtml + siteCss + jsSources.map((s) => s.text).join("\n")), "Legacy kit-* identifiers must be removed from site HTML/CSS/JS");
check(!/site\.js/.test(indexHtml), "index.html must load native ES modules, not site/site.js");
check(exists("site/js/app.js") && !exists("site/site.js"), "site/js/app.js must exist and old site/site.js must be gone");
check(/<script type="module" src="js\/app\.js"><\/script>/.test(indexHtml), "index.html must load js/app.js as module");
// Brand link accessible name must include its visible text (label-content-name-mismatch).
const brandMatch = indexHtml.match(/<a class="brand"[^>]*aria-label="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
check(Boolean(brandMatch), "Brand link with aria-label not found");
if (brandMatch) {
  const visible = brandMatch[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const label = brandMatch[1].replace(/\s+/g, " ").trim();
  check(visible.length > 0 && label.toLowerCase().includes(visible.replace(/\s+/g, " ").toLowerCase()), `Brand aria-label "${label}" must include visible text "${visible}"`);
}
// Docs error copy must not leak developer instructions.
check(!/npx serve/i.test(indexHtml), "npx serve must not appear in site HTML");
const appSources = jsSources.map((s) => s.text).join("\n");
check(!/npx serve/.test(appSources), "npx serve must not appear in site JS");
check(/Could not load the document\. Make sure the repository is served over HTTP and try again\./.test(DOC_LOAD_ERROR_MESSAGE), "Docs load error copy must be user-facing");
// Greedy hover demo must not be a button; replay only on click.
check(!/<button[^>]*data-invert/.test(indexHtml), "Inversion specimen must not be a fake button");
check(/<span class="demo-target" data-invert aria-hidden="true">/.test(indexHtml), "Inversion specimen must be a non-interactive target");
const showcaseJs = read("site/js/showcase.js");
check(!/mouseenter/.test(showcaseJs), "Showcase demos must not auto-play on mouseenter");
// Framework-free, zero-dependency package.
const pkg = JSON.parse(read("package.json"));
check(pkg.private === true, "package.json must be private");
check(!pkg.dependencies || Object.keys(pkg.dependencies).length === 0, "package.json must have zero runtime dependencies");
check(!pkg.devDependencies || Object.keys(pkg.devDependencies).length === 0, "package.json must have zero dev dependencies");
check(pkg.scripts?.check && pkg.scripts?.test, "package.json must define check and test scripts");
check(pkg.type === "module", "package.json must declare type module for Node imports");
// Base anchors / targets in Showcase.
for (const id of ["principles", "color", "typography", "grid", "motion", "interaction", "identity", "voice", "draft"]) {
  check(new RegExp(`id="${id}"`).test(indexHtml), `Showcase section #${id} missing`);
}
// Every color token referenced in documentation/foundations/color.md contrast tables exists.
for (const pair of CONTRAST_PAIRS) {
  check(Boolean(tokens.shared.get(pair.fg.slice(2)) || tokens.dark.get(pair.fg.slice(2)) || tokens.light.get(pair.fg.slice(2))), `Unknown fg token ${pair.fg}`);
  check(Boolean(tokens.shared.get(pair.bg.slice(2)) || tokens.dark.get(pair.bg.slice(2)) || tokens.light.get(pair.bg.slice(2))), `Unknown bg token ${pair.bg}`);
}
// Gallery labels in static HTML: <= 3 alphanumeric words, ignoring separators.
let staticLabelCount = 0;
for (const m of indexHtml.matchAll(/<([a-z0-9]+)([^>]*class="[^"]*\blabel\b[^"]*"[^>]*)>([\s\S]*?)<\/\1>/gi)) {
  const text = m[3].replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  if (!text) continue;
  staticLabelCount += 1;
  const words = text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w));
  check(words.length <= 3, `Label exceeds 3 words (${words.length}): "${text}"`);
}
okLine(`${staticLabelCount} static .label texts ≤ 3 words; structure checks passed`);

/* ---------- Report -------------------------------------------------------- */
console.log(`design.oliumbi static check — ${checksRun} assertions`);
for (const line of notes) console.log(line);
if (failures.length) {
  console.error(`\nFAILED (${failures.length})`);
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  process.exit(1);
}
console.log("\nAll static checks passed.");
