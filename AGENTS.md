# AGENTS.md — design.oliumbi AI Contract

You are working in **design.oliumbi**, a design language for all kinds of design — web UI first, but the same principles cover documentation, slides, print, naming, and code. It is calm, angular, essence-first, and deliberately unfinished in places.

This file is the normative contract for any AI agent (or human) producing or reviewing UI, documentation, tokens, or identity in this repo or in projects that adopt it. `design.oliumbi` is a **living spec**, not a component library.

## Read order

1. This file.
2. [`docs/principles.md`](docs/principles.md) — seven ideas, starting with **Essence first**.
3. [`docs/taste.md`](docs/taste.md) — **Taste: Dos & Don'ts** distilled from feedback. When a rule is ambiguous, these instincts decide.
4. The relevant foundation doc:
   - Color → [`docs/foundations/color.md`](docs/foundations/color.md)
   - Typography → [`docs/foundations/typography.md`](docs/foundations/typography.md)
   - Grid & space → [`docs/foundations/grid-and-space.md`](docs/foundations/grid-and-space.md)
   - Icons → [`docs/foundations/icons.md`](docs/foundations/icons.md)
   - Layout & presentation → [`docs/foundations/layout.md`](docs/foundations/layout.md)
   - Userflow → [`docs/foundations/userflow.md`](docs/foundations/userflow.md)
   - Motion → [`docs/foundations/motion.md`](docs/foundations/motion.md)
   - Interaction → [`docs/foundations/interaction.md`](docs/foundations/interaction.md)
   - Voice / copy → [`docs/foundations/voice.md`](docs/foundations/voice.md)
   - Naming / language → [`docs/foundations/naming.md`](docs/foundations/naming.md)
   - Marks / notation → [`docs/foundations/identity.md`](docs/foundations/identity.md)
   - Atmosphere → [`docs/foundations/atmosphere.md`](docs/foundations/atmosphere.md)
5. [`docs/vocabulary.md`](docs/vocabulary.md) — the shared words.
6. [`tokens/tokens.css`](tokens/tokens.css) — the semantic values you may actually use.
7. Latest decision record: [`docs/decisions/0009-product-components-dark-products-and-study-flow.md`](docs/decisions/0009-product-components-dark-products-and-study-flow.md).

## Source of truth & precedence

| Layer | File | Authority |
|---|---|---|
| Roots & scales | `tokens/base.json` | Three color roots + few non-color scales (incl. atmosphere tuning) |
| Runtime tokens | `tokens/tokens.css` | Semantic tokens and atmosphere pools as OKLCH formulas on the roots (normative for code) |
| Atmosphere recipe | `tokens/atmosphere.css` | Arranges atmosphere tokens: pools, blur, grain, optional grid |
| Identity | `identity/marks/*.svg`, `identity/kit/*.svg`, `docs/foundations/identity.md` | Marks, notation examples, mark designer and logo rules |
| Icons | `docs/foundations/icons.md`; inline Lucide SVGs in `site/` | Lucide only, sizes and rules |
| Taste | `docs/taste.md` | Dos & Don'ts extracted from feedback |
| Intent | `docs/` | Meaning, rules, rationale |
| Contract | `AGENTS.md` | Normative summary for AI |
| Proof + documentation | `site/` | Showcase and Markdown documentation rendered in-design |

If layers disagree, **stop and fix the disagreement in the same change** (or record an ADR if it is a real decision). Never quietly pick one. Documentation stays Markdown and is the single source for the Documentation view; do not duplicate it into HTML.

## Non-negotiable rules

### Tokens & derivation
- **Three color roots only:** `--ink` (`#0c0b0a`), `--paper` (`#f6f4f1`), `--signal` (`#f75800`). There are no fixed intermediate colors.
- **NEVER** hardcode a color, font, size, spacing, radius, duration, easing, or z-index in UI code. Use semantic tokens from `tokens/tokens.css`.
- **NEVER** use roots (`--ink`, `--paper`, `--signal`) directly in product UI. Use semantic tokens: `--bg`, `--fg`, `--accent`, `--line`, `--atmosphere-*` via the recipe, … (Typography, spacing, layout, shape, and motion tokens are used directly.)
- **Derive, don't add.** A new color need is a formula on a root in OKLCH relative color, e.g. `oklch(from var(--signal) calc(l - 0.06) calc(c * 0.9) calc(h + 8))`. Add it in `tokens/tokens.css` (both mode blocks when it is mode-dependent), document the formula in the foundation doc, and verify contrast in both modes. Never add a hex/oklch constant.
- Every new or changed value must pass WCAG in **both** modes (text ≥ 4.5:1, non-text UI ≥ 3:1). Check composited pairs on the surface where they sit: `--fg-subtle` passes on `--bg` (4.78 dark) but falls to 4.43 on `--surface`; use `--fg-muted` for small text on raised surfaces. Translucent `--line` / `--line-strong` borders composite to ~1.3–2.2:1 — they are dividers, not control boundaries; interactive boundaries need a ≥ 3:1 composite (for example `--fg-subtle`).
- **No build step:** `tokens.css` is runtime-derived CSS. Do not introduce a token build pipeline without an ADR.

### Color
- Dark is the default mode. Every UI works in dark **and** light using the same semantic names, unless the product is deliberately recorded as **dark-only** ([0009](docs/decisions/0009-product-components-dark-products-and-study-flow.md)): fixed `data-theme="dark"`, no switch, no stored preference, no light branches. Never write `[data-theme]` branches in product code.
- Monochrome first. **One Signal element per view**: primary action, active state, selection, focus ring, one key data point, or the fixed Signal square of a mark. If two things claim Signal, demote one.
- Signal = `--accent` (`#f75800`). Text on Signal = `--accent-fg` (ink). **Never white on Signal** (3.31:1 fails; ink is 5.95:1).
- Status color (`--success`, `--warning`, `--danger`) only when clarity requires it, and always with **geometric glyph + label + text**: success = circle, warning = triangle, danger = square. Never color alone, never decorative. Status hues are derived by rotating Signal (+114/115° success, +47° warning, −17/−19° danger) — never hand-picked.
- Forbidden: smooth/glossy decorative gradients (only the Signal-built atmosphere field is allowed), glows, colored shadows, glass/transparency effects, extra hue families, accent on static headings, status colors as brand color, pure `#000`/`#fff` text on canvas.
- Color specimens/swatches are **borderless self-labelled tiles** (token as background, contrasting semantic inside, live value) — never bordered chips nested in tinted cards.

### Atmosphere — one field, built from Signal
- The atmosphere is part of the token system, not an exception or a preset collection: **one field, Signal's hue only**. Pools are `--atmosphere-core`, `--atmosphere-deep`, `--atmosphere-bright`, `--atmosphere-soft` (lightness/chroma formulas on `--signal`) over `--atmosphere-base` (`--ink`). Never add presets, extra hues, or hand-picked RGB values.
- Apply it only through the recipe: `tokens/atmosphere.css` (`class="atmosphere"`, optional `.atmosphere-grid` child). It is always ink-based with `--paper` text, in both modes.
- Static only — never animated. At most **one** field per view. Scenery at thresholds, covers, empty/celebration states, login panels only.
- **Never** behind body copy, small text, tables/forms/dense UI, on buttons/inputs/navigation, or as focus/border/status color. Controls that must sit over scenery go on a solid `--bg` or `--surface` panel.
- Text over a field: short, large display statements only (sans, 600, tight tracking, ≥ 24px bold) in `--paper`. Small labels sit in solid ink chips (`background: var(--ink); color: var(--paper)`). Keep paper-on-pool contrast ≥ 3:1 against the lightest area behind the text (the shipped pools are tuned to ≈ 3.5:1 worst case); add a scrim or reduce pool alpha if a layout falls short.

### Grid, space, shape
- Use the **quiet grid**: 12 columns, `--grid-gutter`, `--grid-margin`, `--layout-max`. Align and order elements; empty columns are intentional whitespace. Left-align text (center only short standalone statements).
- Essence first: space is the primary separator; remove before adding. Use `--space-section` between major sections; never crowd.
- **Radius is a tactile signal:**
  - `--radius-none` (0): structural blocks, tiles/marks, signal blocks, status callouts, rules, **lattice cells** (cards/cells inside a 1px hairline grid — swatch grids, demo grids, mark grids).
  - `--radius-sm` (0.25rem / 4px): controls — buttons, inputs, tags, chips, small controls.
  - `--radius-md` (0.5rem / 8px): **standalone** cards, panels, popovers, dialogs, media, code blocks.
  - `--radius-full`: circles only (dots, indicators, glyph marks). **Never pills, never large radii.**
- **No `box-shadow`. No elevation.** Depth = value layering (`--bg` → `--bg-subtle` → `--surface` → `--surface-raised`) + `--line-strong` + `--scrim`, or **inversion** (`--inverse-bg`/`--inverse-fg`).
- **Base layer first for task screens.** Build task and product screens directly on `--bg` with space, type weight and hairline rules; reserve raised or tinted surfaces for true overlays, menus, dialogs and standalone cards. Never wrap rows, options, feedback, code blocks or callouts in extra cards — boundaries that must be found keep a ≥ 3:1 composite, status keeps glyph + label + text on a rule.
- Rules: 1px `--line` (hairline), 2px `--line-strong` or ink (strong rule). No decorative grid lines on the surface (grid overlays only as an explicit inspection tool; the optional 25% registration lines inside an atmosphere field are the one exception).
- **Chrome:** scrollbars are global and token-built — `--bg` track, square `--line-strong` thumb (slim, hover `--fg-subtle`); never restyle scrollbars per component or with raw colors, and never override `scrollbar-width`, `scrollbar-color` or scrollbar pseudo-elements on a pane — sidebar and page scrollbars must match.

### Typography
- **Interface voice** = Geist (sans) + Geist Mono. **Editorial voice** = Newsreader (serif) + Geist Mono. Never put serif in product UI (buttons, inputs, tables, nav, chrome).
- Sans weights: 400 / 500 / 600 / 700. Headings 600 with tight display tracking. Bold, simple, large — one display statement per page (2–3 lines max).
- Labels/metadata/index: mono, uppercase, `--text-xs` or `--text-2xs`, weight 500, `letter-spacing: var(--tracking-label)`, ≤ 3 words (`04 / MOTION`). Numbers/tables: mono with tabular figures.
- Body: 16px (`--text-base`), `--leading-body`, measure ≤ 68ch (`--layout-measure`). Serif: weight 300 display / 420 text, italic for emphasis, ≥ `--text-xl` display, always near a mono label.
- No all-caps sentences, no underlined headings, no letter-spaced lowercase display (beyond `--tracking-display`), no fourth font family in UI.
- **Math & technical content:** KaTeX/math fonts are content, not a fourth UI family; formulas inherit text color, display math scrolls on screen and stays inside print sheets. Wrap every table in a scroll container emitted by the renderer. Copyable code blocks carry an always-visible 44px Lucide copy/check control with accessible name, fixed footprint and reserved pre padding; omit it in print/cheatsheets.

### Motion
- Durations only from tokens: 90 / 140 / 220 / 320 / 480ms. Default easing `--ease-out`. Nothing longer than 480ms.
- Signature moves are an **open, documented vocabulary**, not a closed pair: **Rule draw** (rule reveals left → right, `scaleX`, `--duration-base`), **Block reveal** (element unveils in place with `clip-path: inset(0 0 100% 0 → 0)`, `--duration-slow` or `--duration-deliberate`), **Step-in** (`opacity 0→1` + 6px rise, `--duration-fast`) and **Wipe reveal** (horizontal `clip-path` sweep + fade, `--duration-fast`). One signature move per element.
- Playroom: new moves are encouraged when they make a state change clearer — name the move, use motion tokens, animate only `transform`, `opacity`, `clip-path`, `color`, `background-color`, `border-color`, and document it in `motion.md` + `vocabulary.md` (ADR if brand-level). Still never: scale, bounce, spring, parallax, scroll-jacking, cursor followers, looping decoration, animated gradients.
- Hover/press feedback is instant (90–140ms): inversion or token step; active = `translateY(1px)` + `--opacity-active`.
- Animate only `transform`, `opacity`, `clip-path`, `color`, `background-color`, `border-color`. Never animate layout properties.
- **Reduced motion is mandatory**: under `prefers-reduced-motion: reduce`, reveals/motion become instant; static specimens show their final state.

### Icons
- Use **Lucide** icons only (24-grid, stroke 2, `currentColor`): 14–16px inline with labels/controls, 16–20px in nav/timeline, 24–32px standalone and only when clarifying. Never mix icon sets or draw bespoke UI icons.
- Icons never carry color or status by themselves. Status glyphs stay the system's geometric shapes (circle/triangle/square) with label + words. Icon-only buttons need `aria-label` + tooltip. Hover may nudge an arrow icon 4px along its direction; never spin/bounce/scale.

### Layout, presentation & userflow
- **Layout & presentation** ([layout.md](docs/foundations/layout.md)): one primary idea per composition; **at most one bold device per view** (atmosphere field, inverse block, oversized display, or large Signal block); whitespace first, rules second, boxes last; scale contrast is hierarchy. Web anatomy: fixed top bar (two rows on narrow screens), sticky sidebar index at ≥ 75rem, hero (display 8 cols + aside 4), section opener (Rule draw hairline → kicker with Signal square + `NN / NAME` + document links → title ≤ 16ch + intro 4 cols), footer wordmark. Decks: 16:9, identical margins/grid/type across slides, one idea per slide, atmosphere on covers only. Documents/print: paper default for print, reading voice, measure ≤ 68ch, mono metadata line.
- **Userflow** ([userflow.md](docs/foundations/userflow.md)): entrance → orientation → action → feedback → exit. One decision per screen, one primary path, one Signal action, visible escape, deep-linkable state. Design empty, loading, error and content states before the happy path. Buttons name the outcome (present participle + ellipsis while pending, same width); errors say what happened + what to do next and preserve input; destructive actions use `--danger`, never Signal. Threshold moments (login, onboarding completion, first empty workspace, documentation cover) may use one atmosphere field; nowhere else in a flow. No page-to-page animations; overlays Block reveal; focus follows the eye and survives actions.
- **Product components & task-first flow** ([layout.md](docs/foundations/layout.md), [userflow.md](docs/foundations/userflow.md)): `design.oliumbi` is a language, not a page kit. When a workflow has no honest analog in documentation or CRUD, build purpose-built local components from semantic tokens (module index, study reader, quiz workspace, cheatsheet artifact). Task screens use compact headers so the task stays in the first viewport; only reading/cover surfaces get editorial display type. Navigation follows the workflow with unequal priority — never a flat list of every layer. Document product components in the product ADR/readme; do not force documentation mastheads, cards or flat sidebars onto doing screens.
- **Study flow (reference pattern):** pick a module from a typographic **module index** (full-width hairline rows: code, large title, mono counts, arrow; full-row inversion hover) → module hub with one static **atmosphere cover** and sections ordered `Summaries → Quizzes → Cheatsheet` → compact base-layer summary reader with contextual contents → dedicated full-width quiz workspace that fills the viewport with a **stable action dock** (persistent question navigator for jump/review, shuffled options with remapped answers, neutral selection, new-tab source links, readable post-answer markers, retry-wrong) → efficiency-first A4 cheatsheet artifact. A single-user learner product may omit search, global indexes, lifecycle labels and developer copy; keep Agent context & sources as one quiet verification link. Chrome may run in the owner's system language (English) while content keeps its source language.
- **Documentation experience:** working breadcrumbs (`Documentation / Group / Title`), numbered chapters (mono H2 indices, ruled H3 markers), generous whitespace, the document timeline (inverse block, range slider with Signal square thumb, neighbor links, readout) for travel between documents, and an atmosphere cover on the documentation index.
- **Print, content, assessment & search:** only intended artifacts are printed — do not force every screen into a print layout. Where cheatsheets are the artifact, resolve to paper mode via the `@media print` token block, scope pure monochrome values and exam-mandated fonts to the sheet, make the sheet efficiency-first (dense print typography, page counter, preset margins/columns) and exempt from screen design-token spacing; reserve the overflow status band and detect extra columns as well as height. Math/KaTeX fonts are content, not a fourth UI family; tables wrap in renderer-emitted scroll containers; copyable code gets an always-visible 44px Lucide copy/check control. Assessment selection is neutral (one Signal action per step; correctness = status color + geometric glyph + mono label + text; progress animates transform only). Search is optional, not mandatory chrome; where present it defines prompt/loading/results/no-results/error with reserved space, `?q` deep-link and Signal-subtle highlights. Lifecycle values stay repo metadata; if shown at all, quiet mono labels, not pills or status hues.

### Interaction
- Every interactive element defines all five states: default, hover, active, focus-visible, disabled.
- Focus-visible = `outline: 2px solid var(--focus); outline-offset: 2px;` — instant, always visible, never `box-shadow`, never removed without equivalent.
- Controls (buttons, inputs, selects, menu items, toggles) ≥ `--control-height` (44px), ≥ 8px apart. Inline links and dense index/navigation lists are exempt from 44px height but keep clear padding, hover/focus states, and spacing.
- Buttons: `--radius-sm` (4px), sans 14px/500, sentence case. Variants: **Signal** (accent fill; one per view), **Default** (outlined; hover inverts to `--fg`/`--bg`), **Ghost** (no border; hover `--bg-subtle`). A disabled Signal button demotes to a readable neutral state (neutral surface, divider/3:1 border, `--fg-muted` text, full opacity) instead of fading the accent; other disabled controls use 40% opacity and no hover. Never leave a disabled label unreadable.
- Inputs: `--radius-sm`, mono uppercase label above, 44px height, 1px boundary with a ≥ 3:1 composite (e.g. `--fg-subtle`; translucent `--line-strong` alone fails), focus outline + accent border, placeholder `--fg-subtle`. Errors: `--danger` border + glyph + label + actionable message.
- Callouts: `--{status}-subtle` bg + 2px status left rule + glyph + mono label + `--fg` sentence; square corners (`--radius-none`) because the rule anchors them.
- Overlays: `--surface-raised` + 1px `--line-strong` + `--radius-md` + `--scrim`, no shadow, Block reveal enter (`--duration-slow`), fast exit (140ms).
- **Stable states:** state changes happen in place and never shift the layout. Reserve space for error messages, validation, status text, slider readouts, counters and changing button labels before they appear (min-heights, fixed stages, tabular figures); measure the longest state, not the default one. Reserved space is **invisible while empty** — never render an empty bordered error box or a permanent "No errors." placeholder. Inspection overlays (grid outlines, guides) are toggleable; hover/focus still reveals targets.
- **Quiz & learning workspaces:** open directly into the learning task (no start-screen fluff on revisitable tools). Keep a persistent **question navigator** so any question can be selected and answered questions reviewed; shuffle choice options per attempt while remapping authored answer indices; let source links open in a new tab so quiz state survives; selection is neutral, post-answer states are full contrast with color + glyph + label + text, and state markers override inverted fills rather than tinting text on top of them. Move focus to the prompt on navigation, feedback after checking and results on completion. On desktop the workspace spans the available width and fills the viewport below the shell; a **stable action dock** with reserved height and stable primary-button footprint stays at the bottom while content scrolls above (short windows scroll content internally; mobile uses normal page scroll + sticky dock). Selecting, checking and advancing never move the action button. Results offer retry-wrong/restart/exit and a review list.

### Naming & language
- **Products follow `<name>.oliumbi`** — lowercase, one word, no hyphens: `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi`. Repositories use the bare name (`design`, `apps`, `fhnw`). Never insert a space before `.oliumbi`; never invent nested namespaces.
- **One concept, one word.** Use the vocabulary terms everywhere. If one thing has two names, pick one. New concepts are added to `docs/vocabulary.md` first.
- **Name things fully and with care.** Never casually abbreviate a meaningful word in UI, navigation, copy or prose: **Documentation**, not "Docs"; navigation, not "nav"; button, not "btn". Only fixed terms keep short forms: the three-letter mark commands (`sqr`, `tri`, `arc`), standard initialisms (AI, CSS, HTML, URL, OKLCH, WCAG), and technical paths (`docs/`, `#/docs`).
- **Code naming:** files/folders kebab-case; components/types PascalCase nouns; functions verbs (pure helpers named after their result); booleans `is`/`has`/`can`/`should`; events past tense, handlers imperative; CSS custom properties kebab-case `--category-role` (role, never appearance); ADRs `NNNN-short-title.md`.
- **Localization:** localize chrome consistently; keep content in the exam/source language and technical terms/code exact; adapt sentence case to the language (German nouns capitalize, button labels stay verb + object/infinitive); keep shared layer vocabulary identical across UI, search and URLs; errors never leak developer hints.
- **UI copy:** plain, exact, quiet. Sentence case everywhere in English (except mono labels). No exclamation marks, emoji, jokes, hype, "Please", "Oops", "Submit", "OK". Buttons = verb + object ("Save changes"). Titles = noun phrase. Empty states = what this is + one next action. Errors = what happened + next step. Loading = present participle + ellipsis ("Saving…").
- See [`docs/foundations/naming.md`](docs/foundations/naming.md) and [`docs/foundations/voice.md`](docs/foundations/voice.md).

### Identity & marks
- Every mark is the **32-unit tile** (`rx="4"`, 4-unit margin) on a **4 × 4 grid of 4.5 × 4.5 cells with 2-unit gutters** (`x1…x4` left → right, `y1…y4` top → bottom; cell starts `4`, `10.5`, `17`, `23.5`). **Signal is fixed and implied: cells `x3–4, y3–4`** — merged into a solid 11 × 11 square at `(17,17)`, always drawn last on top. Never move, resize, recolor, or remove it.
- The tile behaves as an **inverse block**: paper tile + ink glyph on dark, ink tile + paper glyph on light. Standalone SVGs in `identity/` are the light-canvas variant. Marks contain no other colors, gradients, noise, shadows, outlines, or extra shapes.
- **Notation v2 — three commands, three letters each** (one command per line or `;`-separated): `sqr x,y` (one 4.5 × 4.5 cell, keeping its gutters) / `sqr x1-x2,y1-y2` (stretched square across any range, bridging gutters — 2, 3 or 4 cells long or any block), `tri x1-x2,y1-y2 !corner` (right triangle in an 11 × 11 region ignoring a corner), `arc x1-x2,y1-y2 !corner` (quarter-disc in an 11 × 11 region ignoring/rounding a corner). `!corner` ∈ `tl tr bl br`. There is no `half` or `block` command — `sqr` stretches. Connection across gutters is explicit; shapes merge into one paper path; no rotation transforms. 91 free-area base shapes (51 rectangles incl. 12 cells + 20 triangles + 20 arcs) + combinations. Kit examples live in `identity/kit/` (`sqr`, `tri`, `arc`). Do not add shapes outside the grammar.
- Family notations: `design.oliumbi` = `tri 1-2,1-2 !bl` · `sqr 1,2` · `sqr 3,1` · `sqr 3,2` · `sqr 4,1-2` · `arc 1-2,3-4 !tr`; `apps.oliumbi` = `arc 1-2,1-2 !bl` · `sqr 3-4,1-2` · `sqr 1-2,3-4`; `fhnw.oliumbi` = `sqr 1-4,1` · `tri 1-2,3-4 !tr`. New marks compose the notation; they must stay abstract (no letters, numbers, literal checks, arrows, or familiar symbols).
- **Mark designer** (own tab, route `#/designer`): on desktop (`≥ 60rem`) a full-viewport, single-purpose workspace below the top bar built as **one connected surface** — compact header, then one shell with hairline-separated bands: workspace bar (status, toggleable **Grid** outline overlay, Family presets as segmented switch), 7/5 body (large preview stage + borderless first-class notation editor), flat reference strip (commands + 2 × 2 corner key `!tl` top-left … `!br` bottom-right). No nested cards or elevation changes inside the tool; reserved parser feedback keeps its height but is invisible while valid; short windows scroll, mobile stacks. Live notation with inline error reporting, clickable 4 × 4 cell overlay toggling `sqr x,y` (Signal cells disabled, occupied cells dashed accent), presets design/apps/fhnw, Generate, Copy SVG (ink tile, paper glyph, Signal square at 17,17 11×11). The showcase Identity section links to it.
- **Wordmark pairings:** two parts in **two different families** from Geist, Geist Mono, Newsreader → six pairings (sans+serif italic, sans+mono, serif+sans, serif+mono, mono+sans, mono+serif italic). Defaults: design = sans + serif italic; apps = sans + mono; fhnw = mono + serif italic. Product chrome keeps its default; brand surfaces (footer, covers, slides) may use any pairing, even random per load. Lockup = mark left, wordmark right, gap ≈ 0.4× tile, text ≈ 0.625× tile. Always lowercase, suffix `.oliumbi` in `--fg-muted`, no space before the dot, never the same family twice, never uppercase or bold suffix.
- New project marks follow [`docs/foundations/identity.md`](docs/foundations/identity.md), export `identity/marks/<name>.oliumbi.svg`, and update `identity/README.md` + the identity doc.

## Task playbooks

**Before building any UI surface**
1. Name the view's single Signal element (or decide there is none).
2. Decide what the user is doing: reading, choosing or operating. If it is not documentation/CRUD, design purpose-built local components for that job instead of wrapping it in a hero/card/article template; record local components in the product ADR/readme.
3. Lay out the 12-column structure (spans + whitespace) before styling; write the copy first if possible. Task screens get compact headers; navigation reflects workflow priority.
4. List the semantic tokens you will use. If one is missing, derive it as a formula and document it.
5. Define all five states for every interactive element, including readable disabled filled actions and ≥ 3:1 control boundaries.
6. Check contrast on actual surfaces, keyboard/focus movement, reduced motion and the product's mode (dark-only or both). Run the Definition of Done.

**Changing or adding a token**
1. Check whether an existing semantic token already covers the need.
2. Non-color scale value → `tokens/base.json` + `tokens/tokens.css`.
3. Color → **formula on a root** in `tokens/tokens.css` (dark and/or light blocks); never a fixed hex. Document the formula in the `docs/foundations/` doc.
4. Update the relevant doc and the Showcase if the token is shown.
5. Verify contrast in both modes (the site's live contrast table is the quick check).
6. For a real design decision, add an ADR in `docs/decisions/NNNN-title.md`.

**Adding or editing documentation**
- Edit the Markdown file itself (`README.md`, `docs/**`, `AGENTS.md`). The Documentation view reads these files at runtime — no HTML copy exists.
- New documents must be registered in the `DOCS` list in `site/site.js` (id, title, group, path, description) so they appear in the documentation navigation and links resolve.
- Keep relative Markdown links working; they are rewritten to in-app document routes.

**Proposing a new pattern or deviating from a rule**
- Do not silently deviate. Write an ADR: Context → Decision → Consequences → Open questions. Keep it short. A human accepts it.
- If a rule is impossible in your stack, implement the closest honest version and state the gap explicitly in your response.

**Reviewing UI**
- Run the checklist below; cite the specific principle or token for every finding. Prefer the quieter option when in doubt.

## Definition of Done

- [ ] Only semantic tokens (and type/space/layout/shape/motion tokens) — zero raw values
- [ ] Any new color is an OKLCH formula on a root; no fixed intermediate colors added
- [ ] Dark and light both verified — or the product is deliberately dark-only (fixed theme, no controls/branches, recorded in its ADR); contrast ≥ 4.5:1 text, ≥ 3:1 UI on the actual surface/composite
- [ ] At most one Signal element in the view; Signal text uses `--accent-fg`
- [ ] Status uses glyph + label + text, never color alone
- [ ] Elements aligned to the 12-column quiet grid; generous whitespace; text left-aligned
- [ ] Radii correct: 0 for structural blocks, lattice cells and callouts; 4px controls; 8px standalone cards/panels/overlays; circles only for marks — no pills, no shadows, no glossy gradients
- [ ] One bold device per view; one primary path per flow; empty/loading/error/content states defined
- [ ] Task screens keep the task in the first viewport with compact headers; navigation reflects workflow priority rather than a flat equal-weight list; product-specific components are purpose-built and documented instead of forcing documentation/CRUD anatomy
- [ ] Task screens are base-layer first — space, weight and hairlines carry structure; raised surfaces only for true overlays or standalone cards; no wrapper cards around rows, options or feedback; module hub uses one atmosphere cover, module index uses typographic rows
- [ ] Quiz/learning workspaces support jump/review, shuffled choices, neutral selection, readable post-answer states, new-tab sources, predictable focus and readable disabled actions; desktop workspace fills width/viewport with a stable action dock whose button footprint never moves, content scrolls above, mobile uses a sticky dock
- [ ] Any gradient is the Signal-built atmosphere field applied via `tokens/atmosphere.css` (one per view, static, display text only, never behind body copy or on controls)
- [ ] Interface voice vs editorial voice respected; labels mono uppercase ≤ 3 words
- [ ] All five interaction states; focus-visible outline present; controls ≥ 44px
- [ ] State changes never shift layout — errors, validation, readouts and status labels have reserved space
- [ ] Tool workspaces are one connected surface (no nested cards/elevations); main input is first-class; presets live in workspace chrome; inspection overlays toggle; empty reserved feedback is invisible; notation corner tokens are explained in full words
- [ ] Print resolves to paper mode only for intended artifacts; cheatsheet artifacts are efficiency-first (dense print typography/margins, page counter, monochrome/mandated fonts scoped to the sheet) and reserve overflow space including extra columns
- [ ] Search, assessment and code-copy patterns respected (states, neutral selection, glyph+label feedback, transform-only progress, 44px copy control)
- [ ] Motion uses duration/easing tokens, documented signature moves (at most one per element), reduced motion honored
- [ ] Copy follows voice rules; names follow the `.oliumbi` grammar; document links use `<Doc> →`; buttons are verb + object
- [ ] Marks are notation compositions (`sqr`, `tri`, `arc`); Signal square stays at `x3–4, y3–4`; wordmark uses two different families from a documented pairing
- [ ] Icons are Lucide only, currentColor, correctly sized; no bespoke UI icons or mixed sets
- [ ] Taste check against `docs/taste.md` — generous space, clear hierarchy, no cramped/stiff/cheap patterns
- [ ] Layout & flow rules respected: page anatomy, bold-device budget, state choreography, deep links, focus order
- [ ] Documentation, tokens, identity, and reference site updated together

## Never do (quick list)

Raw hex/oklch constants · raw px/rem/ms values in UI · roots used directly in product UI · a fixed fourth color · second accent · white text on Signal · colored status without glyph and label · shadows · glossy gradients · blur/glass · atmosphere presets or extra hues in the atmosphere · animated gradients · atmosphere behind body copy or on controls · pills or large radii · square-edged buttons or rounded structural blocks/lattice cells · bordered chip swatches inside tinted cards · wrapper cards around rows/options/feedback on task screens · per-pane scrollbar overrides (`scrollbar-width`/`scrollbar-color`/pseudo) · action buttons that jump or scroll away between quiz states · serif in product chrome · all-caps sentences · bounce/spring/parallax/scale-hover · removing focus outlines · theme-specific hacks in product code · moving or recoloring the Signal square · letters or familiar symbols in marks · same family twice in a wordmark · spaces around `.oliumbi` · mixing icon sets or drawing bespoke UI icons · `half`/`block` notation commands in new work · more than one bold device per view · cramped navigation or dead-end flows · layout shifts on state change (unreserved errors or readouts) · animating width/height on load or progress · colored life-cycle pills instead of quiet metadata · raw print values leaking into screen chrome · nested card panels with different backgrounds/elevations inside one tool · permanent "No errors." boxes or empty validation callouts · unexplained corner tokens (`tl`, `tr`, `bl`, `br`) · forcing documentation mastheads/cards/flat sidebars onto task flows · fading a filled Signal disabled action into an unreadable state · using translucent line tokens as the only control boundary · fabricating a theme switch for a deliberately dark-only product · leaking lifecycle/developer/search chrome into a single-user learner surface · printing screens that are not designed as print artifacts · changing the site without the tokens or the documentation without the site · casually abbreviating meaningful names ("Docs" instead of "Documentation").
