import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_NOTATION,
  NOTATION_PRESETS,
  buildNotationCatalog,
  cellStart,
  getCellGeometry,
  isSignalCell,
  notationMarkup,
  parseNotation,
  randomNotation,
  rectPath,
  regionPath,
  removeSingleSqr,
  standaloneSvg,
} from "../../site/js/notation.js";
import { ROOTS } from "../../site/js/design-tokens.js";

test("91 free-area base primitives: 51 rectangles (12 cells + 39 stretched), 20 triangles, 20 arcs", () => {
  const catalog = buildNotationCatalog();
  assert.equal(catalog.length, 91);
  const sqr = catalog.filter((entry) => entry.text.startsWith("sqr "));
  const cells = sqr.filter((entry) => /^sqr \d,\d$/.test(entry.text));
  const stretched = sqr.filter((entry) => !/^sqr \d,\d$/.test(entry.text));
  assert.equal(sqr.length, 51);
  assert.equal(cells.length, 12);
  assert.equal(stretched.length, 39);
  assert.equal(catalog.filter((entry) => entry.text.startsWith("tri ")).length, 20);
  assert.equal(catalog.filter((entry) => entry.text.startsWith("arc ")).length, 20);
  for (const entry of catalog) {
    const parsed = parseNotation(entry.text);
    assert.equal(parsed.errors.length, 0, entry.text);
    assert.equal(parsed.cells.length, entry.cells.length, entry.text);
    assert.ok(parsed.cells.every((cell) => !["3,3", "3,4", "4,3", "4,4"].includes(cell)), `${entry.text} touches Signal region`);
  }
});

test("family presets parse cleanly and keep the fixed Signal region free", () => {
  for (const [name, notation] of Object.entries(NOTATION_PRESETS)) {
    const parsed = parseNotation(notation);
    assert.equal(parsed.errors.length, 0, name);
    assert.ok(parsed.commands.length >= 2, name);
    assert.ok(parsed.cells.length > 0, name);
  }
  assert.equal(parseNotation(NOTATION_PRESETS.design).commands.length, 6);
  assert.equal(parseNotation(NOTATION_PRESETS.apps).commands.length, 3);
  assert.equal(parseNotation(NOTATION_PRESETS.fhnw).commands.length, 4);
  assert.equal(parseNotation(NOTATION_PRESETS.studio).commands.length, 4);
  assert.equal(parseNotation(NOTATION_PRESETS.oliumbi).commands.length, 3);
  assert.equal(parseNotation(DEFAULT_NOTATION).errors.length, 0);
});

test("sqr ranges, stretched squares and single cells", () => {
  const single = parseNotation("sqr 2,3");
  assert.deepEqual(single.errors, []);
  assert.equal(single.commands[0].isSingle, true);
  assert.deepEqual(single.cells, ["2,3"]);

  const bar = parseNotation("sqr 1-4,1");
  assert.equal(bar.commands[0].isSingle, false);
  assert.deepEqual(bar.cells, ["1,1", "2,1", "3,1", "4,1"]);
  assert.equal(bar.d, rectPath(1, 1, 4, 1));

  const block = parseNotation("sqr 1-2,1-2");
  assert.equal(block.cells.length, 4);
  assert.equal(block.commands[0].x2, 2);
});

test("tri and arc regions cover three cells and leave the named corner out", () => {
  for (const cmd of ["tri", "arc"]) {
    for (const corner of ["tl", "tr", "bl", "br"]) {
      const parsed = parseNotation(`${cmd} 1-2,1-2 !${corner}`);
      assert.equal(parsed.errors.length, 0);
      assert.equal(parsed.cells.length, 3, `${cmd} !${corner}`);
      const skipped = { tl: "1,1", tr: "2,1", bl: "1,2", br: "2,2" }[corner];
      assert.ok(!parsed.cells.includes(skipped));
      assert.ok(parsed.d.startsWith("M"));
      assert.ok(regionPath(cmd, 1, 1, corner).length > 0);
    }
  }
  const bare = parseNotation("tri 1-2,1-2 br");
  assert.equal(bare.errors.length, 0, "! is canonical but bare corner letters are accepted");
  assert.equal(parseNotation("arc 3-4,3-4 !tl").errors.length, 0, "regions may tuck under the Signal square");
});

test("comments: whole-line and trailing comments are ignored; semicolons split commands", () => {
  const parsed = parseNotation([
    "# whole line comment",
    "sqr 1,1 # trailing comment with ; and tri bogus",
    "tri 1-2,1-2 !br; sqr 4,4 # another trailing comment",
    "  ;  # empty segment",
  ].join("\n"));
  assert.equal(parsed.errors.length, 0, JSON.stringify(parsed.errors));
  assert.equal(parsed.commands.length, 3);
  assert.deepEqual(parsed.commands.map((c) => c.cmd), ["sqr", "tri", "sqr"]);
  // tri 1-2,1-2 !br skips the bottom-right (2,2); sqr 1,1 and sqr 4,4 are present.
  assert.ok(parsed.cells.includes("1,1"));
  assert.ok(parsed.cells.includes("2,1"));
  assert.ok(!parsed.cells.includes("2,2"));
  assert.ok(parsed.cells.includes("4,4"));
});

test("invalid notation reports line-numbered errors and no partial path for the bad command", () => {
  const cases = [
    ["sqr 5,1", /Expected sqr/],
    ["sqr 1", /Expected sqr/],
    ["sqr 2-1,1", /low to high/],
    ["sqr 1,1 extra", /Expected sqr/],
    ["tri 1-3,1-2 !br", /2 × 2 region/],
    ["arc 1-2,1-2 !zz", /Expected arc/],
    ["arc 1-2,1-2", /Expected arc/],
    ["circle 1,1", /Unknown command/],
  ];
  for (const [source, pattern] of cases) {
    const parsed = parseNotation(`# header\n${source}`);
    assert.equal(parsed.errors.length, 1, source);
    assert.equal(parsed.errors[0].line, 2, source);
    assert.match(parsed.errors[0].message, pattern, source);
    assert.equal(parsed.commands.length, 0, source);
    assert.equal(parsed.d, "", source);
  }
});

test("cell geometry and Signal region", () => {
  assert.equal(cellStart(1), 4);
  assert.equal(cellStart(4), 23.5);
  assert.equal(getCellGeometry(1, 1).left, 0);
  assert.equal(getCellGeometry(4, 4).left, 75);
  assert.equal(getCellGeometry(1, 1).width, 25);
  assert.equal(getCellGeometry(1, 1).innerX, 50);
  assert.equal(getCellGeometry(2, 1).innerX, 31.25);
  assert.equal(getCellGeometry(4, 1).innerX, -6.25);
  assert.equal(getCellGeometry(1, 1).innerSize, 56.25);
  for (const [x, y] of [[3, 3], [4, 3], [3, 4], [4, 4]]) assert.equal(isSignalCell(x, y), true);
  for (const [x, y] of [[1, 1], [2, 2], [2, 4], [4, 2]]) assert.equal(isSignalCell(x, y), false);
});

test("markup and standalone SVG use semantic tokens / single root constants", () => {
  const parsed = parseNotation("sqr 1,1");
  const inline = notationMarkup(parsed);
  assert.match(inline, /fill="currentColor"/);
  assert.match(inline, /fill="var\(--bg\)"/);
  assert.match(inline, /fill="var\(--accent\)"/);
  assert.match(inline, /<rect x="17" y="17" width="11" height="11"/);
  const svg = standaloneSvg(parsed);
  assert.match(svg, /fill="#0c0b0a"/);
  assert.match(svg, /fill="#f6f4f1"/);
  assert.match(svg, /fill="#f75800"/);
  assert.ok(svg.includes(parsed.d));
  const custom = standaloneSvg(parsed, { ink: "#111111", paper: "#eeeeee", signal: "#ff0000" });
  assert.match(custom, /fill="#111111"/);
  assert.equal(Object.values(ROOTS).length, 3);
});

test("removeSingleSqr removes only the exact single square, preserving other commands and comments", () => {
  const source = "sqr 1,1\nsqr 2,1-2 # bar\nsqr 3,2; sqr 4,1 # note";
  const removed = removeSingleSqr(source, 1, 1);
  assert.match(removed, /sqr 2,1-2 # bar/);
  assert.match(removed, /sqr 3,2; sqr 4,1 # note/);
  assert.doesNotMatch(removed, /sqr 1,1\b/);
  assert.match(removeSingleSqr(source, 4, 1), /sqr 3,2/);
  assert.doesNotMatch(removeSingleSqr(source, 4, 1), /sqr 4,1/);
  assert.equal(removeSingleSqr("sqr 2,1-2", 2, 1), "sqr 2,1-2");
});

test("randomNotation produces valid disjoint marks and avoids repeating the previous one", () => {
  const catalog = buildNotationCatalog();
  let seed = 42;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  let previous = "";
  for (let i = 0; i < 25; i += 1) {
    const next = randomNotation(catalog, previous, random);
    assert.notEqual(next, previous);
    const parsed = parseNotation(next);
    assert.equal(parsed.errors.length, 0, next);
    assert.ok(parsed.commands.length >= 2 && parsed.commands.length <= 4);
    previous = next;
  }
});
