/* ==========================================================================
   design.oliumbi — design constants for the reference site
   The three root literals live here once for the JS layer (standalone SVG
   export, root tiles). scripts/check.mjs asserts this object matches
   tokens/base.json and the roots in tokens/tokens.css.
   ========================================================================== */

export const ROOTS = Object.freeze({
  ink: "#0c0b0a",
  paper: "#f6f4f1",
  signal: "#f75800",
});

export const VERSION = "v0.12";
export const DOCUMENT_COUNT = 30;

export const THEME_STORAGE_KEY = "design-oliumbi-theme";
export const NOTATION_STORAGE_KEY = "design-oliumbi-notation";
export const GITHUB_REPOSITORY = "https://github.com/OliUmbi/design";
