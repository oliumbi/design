# 0008 · Mark designer surface, overlay & corner documentation

- **Status:** Accepted
- **Date:** 2026-12-18
- **Amends:** [0007 · Mark designer workspace, fhnw field test, print mode & content patterns](0007-mark-designer-workspace-and-fhnw-field-test.md)
- **Supersedes:** —

## Context

Feedback on the v0.7 full-viewport designer:

- Too many boxes with different backgrounds and elevations — it should feel like **one connected system**.
- The big preview is liked, but the **grid outlines should be toggleable**.
- **When there are no errors, nothing should be visible** (no permanent "No errors." callout).
- The **notation input felt like a second-class citizen**.
- **Presets were oddly placed**.
- There were **no real explanations for `tl`, `tr`, `bl`, `br`** — the corner tokens felt cryptic.
- Anything that allowed these outcomes to happen in the first place must be **documented and corrected** in the system itself.

## Decisions

### 1. One connected workspace surface

- The editor is a single `.designer-shell` surface (`--surface`, one hairline border, `--radius-md`, hairline internal dividers). No nested cards, no alternate panel backgrounds, no elevation changes inside the tool.
- Three hairline-separated bands:
  1. **Workspace bar:** canvas label + shape/error status left; Grid overlay toggle and Family preset switch right.
  2. **7 / 5 body:** the stage (large square preview + one-line click hint) and the inspector (notation editor, reserved feedback, foot with hint + Generate / Copy SVG).
  3. **Flat reference strip:** command tiles on the left, corner key on the right, separated by hairlines — no boxed tiles or second card row.
- Only the preview tile (inverse mark), the Signal square and an actual error callout introduce contrast inside the surface.

### 2. Toggleable grid overlay

- A **Grid** control in the workspace bar (`#editor-grid-toggle`, Lucide `grid-2x2`, `aria-pressed` true by default, tooltip + accessible label "Toggle grid outlines") toggles `.is-grid-hidden` on the cell overlay.
- Off hides all cell outlines and occupied dashed outlines for a clean preview of the mark; cells stay interactive and hover/focus still reveals the target cell. The toggle affects only inspection outlines, never the mark or notation.
- The inspection overlay is documented as **opt-in/removable guidance**: editor guides must be switchable so the clean artifact is one click away.

### 3. Reserved feedback is invisible when valid

- The parser feedback region keeps its fixed reserved height (stable states, no layout shift) but renders **nothing** while valid: no content, no border, no background, no "No errors." text.
- Errors appear inside that reserved space only when parsing fails (`has-errors`: danger rule + `--danger-subtle` background, line number + message).
- Status shows the shape count only (`3 shapes`); on errors it becomes `1 shape · 2 errors` in danger tone.
- Rule: **reserved space is invisible until needed** — never show empty validation boxes, permanent "No errors" placeholders or success chrome.

### 4. Notation input as a first-class editor

- The notation field is a borderless, transparent monospace code pane inside the inspector (`--text-base` / 1.8 line-height), filling the available height and separated only by hairlines above/below the foot.
- Focus uses the standard `outline: 2px solid var(--focus)` with offset; invalid state is carried by the error region, not a boxed input border. No `--bg-subtle` input box, no raised field.
- The field head carries labels: "Notation" and the coordinate map `x1…x4 left → right · y1…y4 top → bottom`.

### 5. Presets in the workspace bar

- Family presets (`design`, `apps`, `fhnw`) live in the workspace bar as a segmented switch next to the Grid overlay toggle (`Family`), not at the bottom of the inspector.
- Active preset uses the selected/inverted segmented state; the current custom mark keeps no preset selected. Generate and Copy SVG remain in the inspector foot next to the usage hint.

### 6. Real explanations for corner tokens

- **In the designer:** the reference strip contains a 2 × 2 corner map — `!tl` top-left, `!tr` top-right, `!bl` bottom-left, `!br` bottom-right — plus a plain sentence: `!corner` names the corner **left out** of the 2 × 2 region; `tri` cuts it off diagonally; `arc` rounds it off. Command tiles spell it out (`cuts bottom-right`, `rounds bottom-right`).
- **In [identity.md](../foundations/identity.md):** a dedicated corner-token table with full names and the geometry for all four corners (`!tl`, `!tr`, `!bl`, `!br`) for `tri` and `arc`, plus worked examples (`tri 1-2,1-2 !br`, `arc 1-2,1-2 !br`).
- Parser error copy still lists accepted corners (`tl tr bl br`), and the docs use full corner names where explained.

### 7. Documentation corrections (why these failures were possible)

- **[taste.md](../taste.md):** new **Tools & workspaces** table — one connected surface vs. nested cards; first-class input vs. boxed form field; presets in workspace chrome vs. parked at the bottom; toggleable inspection overlays vs. permanent guides; reserved feedback invisible vs. permanent "No errors" box; explain tokens with full words + visual mapping vs. assuming abbreviations.
- **[layout.md](../foundations/layout.md):** the Tool workspace pattern now specifies one surface, hairline bands, workspace bar contents (status, overlay toggle, presets), first-class stage/inspector proportions, flat reference strip and toggleable guides.
- **[interaction.md](../foundations/interaction.md):** stable states explicitly require reserved space to be invisible when empty; inspection overlays are toggles that reveal hover/focus targets without changing the artifact.
- **[identity.md](../foundations/identity.md):** corner token table + updated mark designer description (surface, Grid toggle, invisible valid feedback, first-class input, presets in bar, corner key).
- **[vocabulary.md](../docs/vocabulary.md):** adds **Corner token**, **Inspection overlay** and **Workspace surface**; updates **Mark designer**.
- **AGENTS.md:** rules, Definition of Done and Never-do list updated (no nested tool cards, no permanent "No errors" chrome, no unexplained corner tokens, toggleable overlays, first-class inputs).
- **ADR 0007** amended.

### 8. Version & registry

- Version **v0.8**; documentation registry gains this record (**25 documents**).

## Consequences

- The designer reads as one calm instrument: one surface, hairline structure, a large mark, first-class notation and a compact explanatory strip.
- The mark can be inspected cleanly with the grid outlines off, while editing affordances remain on hover/focus.
- Validation never shifts layout and never nags when valid — space is reserved invisibly.
- Corner tokens are explained where they are used and in the written notation spec.
- The failures that triggered this round are now explicit Dos & Don'ts, layout/interaction rules and definitions, so future tools and reviews can cite them.

## Open questions

Unchanged from [0007](0007-mark-designer-workspace-and-fhnw-field-test.md): apps adapter, data visualization, imagery, pattern documentation scope, atmosphere in real screens, documentation experience, beyond the screen (slides and full A4 templates), notation tooling, progressive enhancement, icons & commands growth.
