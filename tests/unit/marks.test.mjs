import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  EXPORT_FORMATS,
  REPO_ROOT,
  findMark,
  loadMarks,
  renderInline,
  renderMark,
  renderNotation,
  renderReact,
  renderSvg,
  requireExportable,
} from "../../scripts/marks.mjs";
import { NOTATION_PRESETS } from "../../site/js/notation.js";

const script = path.join(REPO_ROOT, "scripts", "marks.mjs");

test("marks catalogue collects final and draft family identities", () => {
  const manifest = loadMarks();
  const byName = new Map(manifest.marks.map((mark) => [mark.name, mark]));
  for (const name of ["design.oliumbi", "apps.oliumbi", "fhnw.oliumbi"]) {
    const mark = byName.get(name);
    assert.ok(mark, `missing ${name}`);
    assert.equal(mark.status, "final");
    assert.ok(mark.notation);
    assert.ok(mark.svg);
    assert.ok(fs.existsSync(path.join(REPO_ROOT, mark.svg)));
  }
  for (const name of ["studio.oliumbi", "oliumbi"]) {
    const mark = byName.get(name);
    assert.ok(mark, `missing ${name}`);
    assert.equal(mark.status, "draft");
    assert.ok(mark.notation);
    assert.ok(mark.svg);
    assert.ok(fs.existsSync(path.join(REPO_ROOT, mark.svg)));
  }
  assert.equal(byName.get("studio.oliumbi").pairing, "sans-mono");
  assert.equal(byName.get("oliumbi").pairing, "serif-mono");
  const ready = manifest.marks.filter((mark) => mark.status !== "pending");
  assert.equal(ready.length, 5);
  assert.deepEqual(Object.keys(NOTATION_PRESETS).sort(), ready.map((mark) => mark.id).sort());
  for (const mark of ready) {
    assert.equal(NOTATION_PRESETS[mark.id], mark.notation);
    assert.equal(fs.readFileSync(path.join(REPO_ROOT, mark.svg), "utf8"), renderSvg(mark));
  }
});

test("mark lookup accepts id or name and rejects unknown marks", () => {
  const manifest = loadMarks();
  assert.equal(findMark(manifest, "fhnw").name, "fhnw.oliumbi");
  assert.equal(findMark(manifest, "Design.Oliumbi").id, "design");
  assert.equal(findMark(manifest, "studio").status, "draft");
  assert.equal(findMark(manifest, "oliumbi").name, "oliumbi");
  assert.throws(() => findMark(manifest, "nope"), /Unknown mark/);
});

test("every export format renders a marked, token-adaptive or standalone mark", () => {
  const manifest = loadMarks();
  const design = findMark(manifest, "design");
  const parsed = requireExportable(design);
  assert.ok(parsed.d.length > 0);

  const svg = renderSvg(design);
  assert.match(svg, /viewBox="0 0 32 32" width="32" height="32"/);
  assert.match(svg, /role="img" aria-label="design\.oliumbi"/);
  assert.match(svg, /fill="#0c0b0a"/);
  assert.match(svg, /fill="#f6f4f1"/);
  assert.match(svg, /fill="#f75800"/);
  assert.match(renderSvg(design, { size: 48 }), /width="48" height="48"/);

  const inline = renderInline(design);
  assert.match(inline, /style="color: var\(--fg\)"/);
  assert.match(inline, /fill="currentColor"/);
  assert.match(inline, /fill="var\(--bg\)"/);
  assert.match(inline, /fill="var\(--accent\)"/);
  assert.match(inline, /width="24" height="24"/);

  const react = renderReact(design);
  assert.match(react, /import type \{ SVGProps \} from "react";/);
  assert.match(react, /export function DesignMark\(\{ size = 24, \.\.\.props \}: SVGProps<SVGSVGElement> & \{ size\?: number \}\)/);
  assert.match(react, /fill="currentColor" \/>/);
  assert.match(react, /fill="var\(--bg\)" \/>/);
  assert.match(react, /fill="var\(--accent\)" \/>/);
  assert.match(renderReact(design, { component: "CustomMark", defaultSize: 16 }), /export function CustomMark\(\{ size = 16/);

  assert.equal(renderNotation(design), `${design.notation}\n`);
  assert.equal(renderMark(design, "notation"), `${design.notation}\n`);
  assert.deepEqual(EXPORT_FORMATS, ["svg", "inline", "react", "notation"]);
  assert.throws(() => renderMark(design, "png"), /Unknown format/);
});

test("pending identities refuse every export format", () => {
  const mark = {
    id: "future",
    name: "future.oliumbi",
    status: "pending",
    pairing: null,
    role: "Reserved identity without a notation yet.",
    notation: null,
    svg: null,
    note: "Identity not final; no notation mark is chosen yet.",
  };
  for (const format of EXPORT_FORMATS) {
    assert.throws(() => renderMark(mark, format), /is pending: no notation is chosen yet/);
  }
});

test("marks CLI lists identities and exports files for ready marks", () => {
  const listed = spawnSync(process.execPath, [script, "list"], { cwd: REPO_ROOT, encoding: "utf8" });
  assert.equal(listed.status, 0, listed.stderr);
  assert.match(listed.stdout, /final\s+design\s+design\.oliumbi/);
  assert.match(listed.stdout, /draft\s+studio\s+studio\.oliumbi/);
  assert.match(listed.stdout, /draft\s+oliumbi\s+oliumbi/);

  const exported = spawnSync(process.execPath, [script, "export", "fhnw", "--format", "react", "--component", "FhnwMark"], {
    cwd: REPO_ROOT,
    encoding: "utf8",
  });
  assert.equal(exported.status, 0, exported.stderr);
  assert.match(exported.stdout, /export function FhnwMark\(/);

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "marks-export-"));
  try {
    const written = spawnSync(
      process.execPath,
      [script, "export", "apps", "--format", "svg", "--out", "nested/apps.svg"],
      { cwd: dir, encoding: "utf8" },
    );
    assert.equal(written.status, 0, written.stderr);
    const file = path.join(dir, "nested", "apps.svg");
    assert.ok(fs.existsSync(file));
    assert.equal(fs.readFileSync(file, "utf8"), renderSvg(findMark(loadMarks(), "apps")));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }

  const studio = spawnSync(process.execPath, [script, "export", "studio", "--format", "inline"], {
    cwd: REPO_ROOT,
    encoding: "utf8",
  });
  assert.equal(studio.status, 0, studio.stderr);
  assert.match(studio.stdout, /fill="currentColor"/);

  const unknown = spawnSync(process.execPath, [script, "export", "nope", "--format", "svg"], {
    cwd: REPO_ROOT,
    encoding: "utf8",
  });
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /Unknown mark/);
});
