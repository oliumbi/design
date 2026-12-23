# 0011 · Review fixes: control boundaries, inverse focus, rem measure, language tagging & verification

> **Amended by [0012](0012-open-questions-resolved-fhnw-refinement-and-mark.md).** The open questions are resolved/deferred; fhnw's step action becomes a stable top action bar and the fhnw mark is recomposed.

> **Amends [0009](0009-product-components-dark-products-and-study-flow.md) and [0010](0010-base-layer-screens-stable-docks-and-motion-vocabulary.md).** The three roots, derived OKLCH color model, open motion vocabulary, base-layer task screens and study flow stand. This record fixes token gaps, reading measure, language rules, motion and Mark designer behavior, and adds an automated check layer. It also refines the Mark designer details recorded in [0006](0006-notation-v2-mark-designer-documentation-rework-and-icons.md), [0007](0007-mark-designer-workspace-and-fhnw-field-test.md) and [0008](0008-mark-designer-surface-overlay-and-corner-documentation.md).

- **Status:** Accepted
- **Date:** 2026-12-19
- **Amends:** [0009 · Product components, dark-only products, study flow & efficient print artifacts](0009-product-components-dark-products-and-study-flow.md) and [0010 · Base-layer product screens, stable action docks, module atmosphere & motion playroom](0010-base-layer-screens-stable-docks-and-motion-vocabulary.md)
- **Supersedes:** —

## Context

A full review of the reference site, tokens, Mark designer and written contract found concrete gaps between what the contract claimed and what the code proved:

- control boundaries used translucent `--line` / `--line-strong` (1.3–2.2:1) although the contract required ≥ 3:1;
- `--focus` on `--inverse-bg` failed 3:1 in dark mode (2.22:1);
- reading measure used `ch` (`68ch` rendered ≈ 721 px, ≈ 100 average characters, not ≈ 68);
- disabled Signal buttons faded with opacity and failed their own documented neutral state;
- `--fg-subtle` small text on `--surface` failed 4.5:1 in dark mode;
- `tokens/base.json` was not DTCG-conformant, was not marked as a manifest and was not checked against `tokens/tokens.css`;
- the reference site had a broken skip link, stale document titles, an unsafe hash decoder, docs without copy controls or keyboard-scrollable tables, developer error copy, narrow-width overlap/clipping, a hidden per-pane scrollbar, load-delayed hero content, layout-animating timeline ticks and hover-autoplaying specimens;
- labels exceeded the ≤ 3-word rule and some showcase copy contradicted the system;
- the Mark designer exposed only 12 cell buttons, had inaccurate toggle semantics and < 44 px hit targets on narrow screens, allowed copying invalid SVG, lost notation on reload and rejected trailing comments;
- one 1,244-line IIFE held all site behavior, and README, Showcase and ADR open questions disagreed.

## Decisions

### 1. Control boundary and inverse focus tokens

- Add `--line-control: var(--fg-subtle)` as the opaque interactive boundary. It composites to 4.76/6.04 on `--bg`, 4.60/5.56 on `--bg-subtle`, 4.41/6.63 on `--surface` and 3.87/6.63 on `--surface-raised` (dark/light) — ≥ 3:1 everywhere. Inputs, Default buttons, segmented controls, grid toggle, replay buttons, copy controls and disabled Signal buttons use it. `--line` / `--line-strong` stay dividers and emphasis rules.
- Add `--focus-inverse`: dark mode uses the light-mode accent-text formula (5.55:1 on `--inverse-bg`), light mode uses the dark-mode accent-text formula (8.07:1). Inverse blocks and the Mark designer tile switch their local `--focus` to it.
- Disabled Signal buttons demote to `--surface` + `--line-control` border + `--fg-muted` text at full opacity; other disabled variants may use `--opacity-disabled`.
- `--layout-measure` and `--layout-prose` are **31rem** (496 px; ≈ 69 average English characters at 16 px Geist, target 60–72). `ch` is the digit width, not average character width, and is no longer used for body measure. Body, lead, notes, timeline and Documentation paragraphs use the token.
- Small text on surfaces uses `--fg-muted`; `--fg-subtle` stays on `--bg`.
- `tokens/base.json` is explicitly an **internal manifest**, not a DTCG file. It mirrors roots, scales, layout/z tokens and the boundary/focus formulas; `npm run check` asserts sync with `tokens/tokens.css`, and asserts the light and print blocks carry identical formulas.

### 2. Chrome language vs. content language

- The system's UI chrome / system frame is **English**: navigation, buttons, labels, statuses, help, errors, accessibility names and metadata for `design.oliumbi` products (including the reference site and `fhnw.oliumbi`).
- **Content follows the product/module/exam language.** Summaries, quiz questions, options, explanations, answers and cheatsheet content stay in that language — German by default for `fhnw`, even for a module such as SWA whose source material is English. Do not translate content into the chrome language.
- Chrome is localized as a whole; never mix two chrome languages. Technical terms, identifiers, formulas and code stay exact; quoted source wording keeps its language.
- Language tagging: `<html lang="en">` for the English chrome; wrap content regions in their own language with `lang` (for example `<main lang="de">` or per summary/quiz/cheatsheet region). If a passage switches language (an English source quote inside German content), tag that passage.
- This is a reusable product rule (documented in Voice, Layout, Userflow, Taste, Vocabulary and AGENTS), not an `fhnw` special case.

### 3. Motion and specimen corrections

- Content is visible at frame 0. Remove load/replay hero reveals and raw animation delays; page-to-page transitions are not animated. Reveals are for user-triggered or in-place state changes only.
- Section-head Rule draw uses `--duration-base` (220 ms), matching the signature-move definition.
- Timeline ticks keep a fixed footprint and change only `transform: scaleY()` and `background-color`; never animate `width` or `height`.
- Motion specimens never auto-play on hover or scroll. They replay only on the **Replay** button. The inversion specimen is a non-interactive target with CSS hover inversion; keyboard users use Replay.
- Performance budgets are recorded in the new [Performance foundation](../foundations/performance.md): LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at p75; no load animation delaying LCP; blur/grain direction.

### 4. Reference site behavior & accessibility

- Skip link focuses `main` on the current view without changing the route. View roots and `main` are `tabindex="-1"`.
- All routes reset `document.title`; Documentation loads announce through a small `role="status"` region (never an `aria-live` article) and move focus to the H1. Malformed percent-encoding in `#/docs/...` never throws; the Documentation index shows a friendly notice.
- Documentation code blocks carry an always-visible 44 px Lucide copy/check control with fixed footprint, reserved pre padding, hover/active/focus/disabled/copied/failed states, textual status and print omission. Table wrappers are keyboard-focusable scroll regions (`tabindex="0"`, `role="region"`, accessible name, focus outline).
- Documentation load errors say what happened and what to do next (`Try again`), with no developer commands or raw errors in the UI.
- Showcase/designer labels are ≤ 3 words (separators ignored); explanations move to sentence-case captions. All contrast-table ARIA roles on the native table are removed; rows are classified as text (4.5/7 → AA/AAA) or UI (3 → UI pass), covering surfaces, boundaries, focus, focus-inverse and status.
- Responsive: the one-row top bar starts at 56 rem (896 px) where it actually fits; two rows below that; three compact rows below 22 rem (352 px) so 320 px never overlaps and controls stay ≥ 44 px. Top bar height variables match actual heights. Mark designer actions stack on narrow screens; no clipped Copy SVG. The Documentation mobile navigation uses the global scrollbar (no per-pane scrollbar override).

### 5. Mark designer semantics & persistence

- Full 4 × 4 overlay: 12 free-cell buttons + 4 disabled Signal-region buttons (`x3–4, y3–4`, labelled fixed Signal square). Each free-cell button covers a quarter of the tile (≥ 44 px at the minimum 13 rem preview); the 4.5-unit cell outline is drawn by `::before`.
- States: free → “Add sqr x,y”, `aria-pressed="false"`; single square → “Remove sqr x,y”, `aria-pressed="true"`; covered by a stretched/tri/arc shape → no `aria-pressed`, labelled “Cell x, y is covered by another shape”, click announces the state without editing. Single squares draw a dashed Signal outline; covered cells dotted.
- Copy SVG is disabled while parse errors exist and cannot copy partial SVG; failure is detected and announced.
- Notation persists in `localStorage` and is deep-linked as `#/designer?notation=...` via `history.replaceState`; plain `#/designer` restores stored notation or the default. Trailing inline `#` comments are supported on every command line.
- Legacy `kit-*` identifiers/classes are renamed to `notation-*` / `mark-*` / `copy-*`.

### 6. Architecture, tokens naming & checks

- `site/site.js` is split into native ES modules under `site/js/`: `color`, `design-tokens`, `text`, `icons`, `route`, `docs-registry`, `notation`, `clipboard`, `theme`, `live-values`, `grid-overlay`, `showcase`, `markdown`, `docs`, `mark-designer`, `app`. Pure modules (`notation`, `route`, `text`, `color`, `docs-registry`, `design-tokens`) are imported directly by Node tests. Root literals live once in `site/js/design-tokens.js` and are asserted against `tokens/base.json` / `tokens.css`; standalone SVG export uses them.
- `site/site.css` drops raw z-index values (new `--z-content`, `--z-subnav`, `--z-grid`, `--z-skip-link`), raw durations/easings/radii/colors, and raw letter-spacing (new `--tracking-heading`, `--tracking-title`, `--tracking-meta`); display-specimen clamps and wordmark pairing/code ratios are documented allowlist exceptions. Breakpoint literals are centralized in `base.json` and checked. Encoding is clean UTF-8 (no BOM, no mojibake). File naming follows kebab-case; booleans use `is`/`has`/`can`/`should`.
- Add `package.json` (private, zero dependencies) with `npm run check` / `npm test`: relative link/image checks, docs registry coverage, version/doc-count/open-question consistency, token sync and `var()` existence, computed dark/light contrast matrix synced to `color.md` and the Showcase table, raw-value/scoping/encoding lint, rendered measure check, Node unit tests and a headless Chrome CDP end-to-end suite (skip link, titles, themes, malformed hashes, docs copy/table/error, Mark designer states/copy guard/persistence, responsive widths, contrast/label audits in both modes). Browser tests fail honestly if Chrome is unavailable; they are not skipped silently.

### 7. Documentation & housekeeping

- Version **v0.11**; documentation registry lives in `site/js/docs-registry.js`, gains this record and the Performance foundation (**29 documents**).
- Fix ADR 0008/0009 `../documentation/vocabulary.md` links to `../vocabulary.md`; ADR 0009/0010 statuses/banners reflect amendment by this record.
- README, Showcase and this ADR share one canonical open-questions list (below); a check asserts it.
- No Markdown restructuring beyond these required facts; verification lives in code and checks.

## Consequences

- Control boundaries, focus in inverse blocks, disabled Signal actions and small text on surfaces meet ≥ 3:1 / ≥ 4.5:1 in both modes; tests compute and enforce the matrix.
- Reading columns are actually ≈ 60–72 average characters, independent of font digit width.
- English chrome around German (or other) study content has explicit language tagging and reusable contract rules.
- Load content is never hidden for animation; ticks and states move only compositor-friendly properties; specimens replay on demand.
- Mark designer state is truthful for keyboard/screen-reader users, survives reload/deep links and cannot copy invalid SVG.
- The repository self-checks with zero runtime dependencies; `fhnw.oliumbi` is updated in a separate pass to adopt the new tokens/rules.

## Open questions

- **Apps adapter** — apps uses Tailwind v4 + TanStack/Base UI; how does the design.oliumbi adapter look there? fhnw's vanilla adapter is concrete.
- **Data visualization** — monochrome series plus one Signal series? Charts, tables, sparklines.
- **Imagery and illustration** — photography treatment (duotone or halftone) and illustration rules.
- **Pattern documentation scope** — dialogs, tables, forms, toasts: how much guidance belongs here versus in projects?
- **Atmosphere in real screens** — pool positions and grain strength against Studio's login; print/halftone grain; large-panel performance.
- **Documentation search, print and versioning** — search, print/PDF output and versioning.
- **Slides and A4 templates** — slides and full A4 document templates beyond cheatsheets.
- **Notation tooling** — a small shared parser and editor so code, documentation and print use one implementation of the notation.
- **Progressive enhancement** — static quizzes and search need JavaScript today; what should work without it?
- **Shared study components** — portable navigator and quiz behavior shared across learning products?
- **Dark-only product boundary** — which focused products may commit to always dark, and how is that recorded per product?
- **Icons and commands growth** — when (if ever) to add custom icons; whether `sqr`, `tri`, `arc` need a fourth command; wordmark defaults for future products.
- **Stable action dock adoption** — should other step-based tools adopt the stable action dock, or only assessment workspaces?
- **Signature-move vocabulary pruning** — how many signature moves stay readable before the vocabulary needs pruning?
