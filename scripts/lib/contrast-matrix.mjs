/* ==========================================================================
   design.oliumbi — contrast matrix (single source for checks, showcase & docs)
   kind "text" needs 4.5:1 (7:1 for AAA); kind "ui" needs 3:1.
   ========================================================================== */

export const CONTRAST_PAIRS = [
  { fg: "--fg", bg: "--bg", kind: "text" },
  { fg: "--fg-muted", bg: "--bg", kind: "text" },
  { fg: "--fg-subtle", bg: "--bg", kind: "text" },
  { fg: "--fg-muted", bg: "--bg-subtle", kind: "text" },
  { fg: "--fg-muted", bg: "--surface", kind: "text" },
  { fg: "--fg-muted", bg: "--surface-raised", kind: "text" },
  { fg: "--fg-muted", bg: "--surface-overlay", kind: "text" },
  { fg: "--fg", bg: "--surface", kind: "text" },
  { fg: "--fg", bg: "--surface-raised", kind: "text" },
  { fg: "--fg", bg: "--surface-overlay", kind: "text" },
  { fg: "--accent-fg", bg: "--accent", kind: "text" },
  { fg: "--accent-fg", bg: "--accent-hover", kind: "text" },
  { fg: "--accent-text", bg: "--bg", kind: "text" },
  { fg: "--accent-text", bg: "--surface", kind: "text" },
  { fg: "--accent-text", bg: "--accent-subtle", kind: "text" },
  { fg: "--success", bg: "--success-subtle", kind: "text" },
  { fg: "--warning", bg: "--warning-subtle", kind: "text" },
  { fg: "--danger", bg: "--danger-subtle", kind: "text" },
  { fg: "--danger", bg: "--bg", kind: "text" },
  { fg: "--danger", bg: "--surface", kind: "text" },
  { fg: "--fg", bg: "--success-subtle", kind: "text" },
  { fg: "--fg", bg: "--warning-subtle", kind: "text" },
  { fg: "--fg", bg: "--danger-subtle", kind: "text" },
  { fg: "--focus", bg: "--bg", kind: "ui" },
  { fg: "--focus", bg: "--bg-subtle", kind: "ui" },
  { fg: "--focus", bg: "--surface", kind: "ui" },
  { fg: "--focus", bg: "--surface-raised", kind: "ui" },
  { fg: "--focus", bg: "--surface-overlay", kind: "ui" },
  { fg: "--focus-inverse", bg: "--inverse-bg", kind: "ui" },
  { fg: "--line-control", bg: "--bg", kind: "ui" },
  { fg: "--line-control", bg: "--bg-subtle", kind: "ui" },
  { fg: "--line-control", bg: "--surface", kind: "ui" },
  { fg: "--line-control", bg: "--surface-raised", kind: "ui" },
  { fg: "--line-control", bg: "--surface-overlay", kind: "ui" },
];

export const TEXT_THRESHOLD = 4.5;
export const UI_THRESHOLD = 3;
export const AAA_THRESHOLD = 7;
