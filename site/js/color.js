/* ==========================================================================
   design.oliumbi — color math (pure, no DOM)
   Shared by the reference site and the Node checks. OKLCH -> sRGB follows
   the CSS Color 4 conversion; contrast follows WCAG 2.x relative luminance.
   ========================================================================== */

export function oklchToRgb(L, C, H) {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return lin.map((v) => {
    const c = Math.max(0, Math.min(1, v));
    const enc = c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
    return Math.max(0, Math.min(255, enc * 255));
  });
}

export function hexToRgb(hex) {
  const value = String(hex).trim().replace(/^#/, "");
  if (!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value)) return null;
  const full = value.length === 3 ? value.split("").map((ch) => ch + ch).join("") : value;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
    a: 1,
  };
}

function srgbChannelToLinear(channel) {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Exact sRGB (hex) -> OKLCH, used by the token evaluator for relative color formulas. */
export function hexToOklch(hex) {
  const rgb = hexToRgb(hex);
  const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(srgbChannelToLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(a, bb);
  let H = (Math.atan2(bb, a) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { L, C, H };
}

export function parseColor(str) {
  if (!str) return null;
  let m = str.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const parts = m[1].split(/[,/\s]+/).filter(Boolean).map(parseFloat);
    if (parts.length < 3 || parts.some(Number.isNaN)) return null;
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  }
  m = str.match(/^oklch\(\s*(none|[\d.]+)(%?)\s+(none|[\d.]+)(%?)\s+(none|[\d.]+)(?:deg)?\s*(?:\/\s*(none|[\d.]+)(%?))?\s*\)$/i);
  if (m) {
    let L = m[1] === "none" ? 0 : parseFloat(m[1]);
    if (m[2]) L /= 100;
    let C = m[3] === "none" ? 0 : parseFloat(m[3]);
    if (m[4]) C = (C / 100) * 0.4;
    const H = m[5] === "none" ? 0 : parseFloat(m[5]);
    let a = m[6] === undefined || m[6] === "none" ? 1 : parseFloat(m[6]);
    if (m[7]) a /= 100;
    const [r, g, b] = oklchToRgb(L, C, H);
    return { r, g, b, a };
  }
  m = str.match(/^color\(srgb\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)(?:\s*\/\s*([\d.]+))?\)$/i);
  if (m) {
    return {
      r: parseFloat(m[1]) * 255,
      g: parseFloat(m[2]) * 255,
      b: parseFloat(m[3]) * 255,
      a: m[4] !== undefined ? parseFloat(m[4]) : 1,
    };
  }
  const hex = hexToRgb(str);
  return hex;
}

export function toHex({ r, g, b, a = 1 }) {
  if (a < 1) {
    return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${Number(a.toFixed(2))})`;
  }
  const part = (n) => Math.round(n).toString(16).padStart(2, "0");
  return `#${part(r)}${part(g)}${part(b)}`;
}

export function luminance({ r, g, b }) {
  const lin = [r, g, b].map(srgbChannelToLinear);
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

/** Composite a (possibly translucent) foreground color over an opaque background. */
export function composite(fg, bg) {
  const a = fg.a === undefined ? 1 : fg.a;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  };
}

export function contrastRatio(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

/** Contrast of fg (possibly alpha) on an opaque bg. */
export function contrastOn(fg, bg) {
  return contrastRatio(composite(fg, bg), bg);
}

/** WCAG text levels: normal text 4.5:1 (AA), 7:1 (AAA); below 4.5 is Fail. */
export function classifyTextLevel(ratio) {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  return "Fail";
}

/** Non-text UI boundaries, focus rings, glyphs: 3:1. */
export function classifyUiLevel(ratio) {
  return ratio >= 3 ? "UI pass" : "Fail";
}
