import test from "node:test";
import assert from "node:assert/strict";
import {
  oklchToRgb,
  hexToRgb,
  hexToOklch,
  parseColor,
  toHex,
  luminance,
  composite,
  contrastRatio,
  contrastOn,
  classifyTextLevel,
  classifyUiLevel,
} from "../../site/js/color.js";

test("contrast of black and white is 21:1", () => {
  const ratio = contrastRatio(hexToRgb("#000000"), hexToRgb("#ffffff"));
  assert.ok(Math.abs(ratio - 21) < 1e-9);
});

test("luminance of known roots matches WCAG", () => {
  assert.ok(Math.abs(luminance(hexToRgb("#0c0b0a")) - 0.00329) < 0.0005);
  assert.ok(luminance(hexToRgb("#f6f4f1")) > 0.9);
});

test("classifyTextLevel uses 4.5/7 thresholds and never AA Large", () => {
  assert.equal(classifyTextLevel(7), "AAA");
  assert.equal(classifyTextLevel(6.99), "AA");
  assert.equal(classifyTextLevel(4.5), "AA");
  assert.equal(classifyTextLevel(4.49), "Fail");
  assert.equal(classifyTextLevel(3), "Fail");
});

test("classifyUiLevel uses 3:1", () => {
  assert.equal(classifyUiLevel(3), "UI pass");
  assert.equal(classifyUiLevel(2.99), "Fail");
});

test("composite and contrastOn blend translucent foreground over opaque background", () => {
  const fg = { r: 255, g: 255, b: 255, a: 0.5 };
  const bg = { r: 0, g: 0, b: 0, a: 1 };
  const blended = composite(fg, bg);
  assert.deepEqual([blended.r, blended.g, blended.b], [127.5, 127.5, 127.5]);
  assert.ok(contrastOn(fg, bg) > 5 && contrastOn(fg, bg) < 6);
});

test("oklch conversion <-> hex round-trips within tolerance", () => {
  for (const hex of ["#0c0b0a", "#f6f4f1", "#f75800"]) {
    const { L, C, H } = hexToOklch(hex);
    const [r, g, b] = oklchToRgb(L, C, H);
    const roundTrip = toHex({ r, g, b, a: 1 });
    assert.ok(hexToRgb(roundTrip) && CompareHex(hex, roundTrip));
  }
});

function CompareHex(a, b) {
  const ra = hexToRgb(a);
  const rb = hexToRgb(b);
  return Math.abs(ra.r - rb.r) <= 1 && Math.abs(ra.g - rb.g) <= 1 && Math.abs(ra.b - rb.b) <= 1;
}

test("parseColor understands rgb/rgba, oklch (including none hue) and color(srgb)", () => {
  assert.deepEqual(parseColor("rgb(12, 11, 10)"), { r: 12, g: 11, b: 10, a: 1 });
  assert.deepEqual(parseColor("rgba(12, 11, 10, 0.5)"), { r: 12, g: 11, b: 10, a: 0.5 });
  const none = parseColor("oklch(0.703847 0.00456156 none)");
  assert.ok(none && Number.isFinite(none.r));
  const srgb = parseColor("color(srgb 0.5 0.25 0.1 / 0.8)");
  assert.ok(srgb && Math.abs(srgb.r - 127.5) < 1e-6 && Math.abs(srgb.a - 0.8) < 1e-9);
  assert.equal(parseColor("not-a-color"), null);
  assert.equal(parseColor(""), null);
});

test("toHex emits hex for opaque and rgba for translucent", () => {
  assert.equal(toHex({ r: 12, g: 11, b: 10 }), "#0c0b0a");
  assert.equal(toHex({ r: 12, g: 11, b: 10, a: 0.5 }), "rgba(12, 11, 10, 0.5)");
});
