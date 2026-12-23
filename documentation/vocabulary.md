# Vocabulary

The shared words. Use them in design reviews, issues, prompts, code comments, and AI sessions. If a new concept needs a name, add it here first — following the rules in [Naming](foundations/naming.md). One concept, one word.

## The system

| Term | Meaning |
|---|---|
| **design.oliumbi** | This design language and its reference site. Formerly "Raster" (v0.1). |
| **`.oliumbi` family** | The product namespace: `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi`, and future `<name>.oliumbi` products. Lowercase, one word. |
| **Essence** | Principle 01: strip until only what matters remains; space and few words over decoration. |
| **Canvas** | The base background of a view: `--bg`. Ink `#0c0b0a` in dark mode, paper `#f6f4f1` in light mode. |
| **Ink** | Root color `--ink` (`#0c0b0a`): dark canvas, surfaces base, text in light mode, text on Signal, the mark tile on light canvases. |
| **Paper** | Root color `--paper` (`#f6f4f1`): light canvas, text in dark mode, the mark tile on dark canvases. |
| **Signal** | The one accent. Root color `--signal` (`#f75800`) and the role it plays: marking the single most important action or state in a view. Capital S. Also the fixed orange module in every mark. |
| **Status** | The three reluctant semantic hues — success, warning, danger — derived by rotating Signal's hue. Always paired with glyph + label + text. Never decorative. |
| **Root token** | One of the three fixed colors (`--ink`, `--paper`, `--signal`) or a base scale value in `tokens/base.json`. |
| **Derived token** | A semantic token computed from roots — colors via OKLCH relative color formulas in `tokens/tokens.css`. |
| **Mode** | `dark` (default) or `light` (opt-in via `[data-theme="light"]`). Same semantic names, re-pointed formulas. |
| **Quiet grid** | The 12-column structure that aligns and orders elements without showing itself on the surface. |
| **Interface voice** | Geist + Geist Mono register for everything in product UI. |
| **Editorial voice** | Newsreader + Geist Mono register for essays, pull quotes, long-form moments. |

## Surfaces & marks

| Term | Meaning |
|---|---|
| **Surface** | A card or panel resting on the canvas (`--surface`). |
| **Base-layer screen** | A task or product screen built directly on `--bg` with space, type weight and hairline rules; raised/tinted surfaces stay reserved for true overlays, menus, dialogs and standalone cards. |
| **Raised surface** | Standalone card or panel layer (`--surface-raised`) — solid fill + strong line + `--radius-md`, never a shadow. |
| **Overlay surface** | Floating overlay layer (`--surface-overlay`, dark ink `l + 0.065`; light and print `--surface-raised`) for dialogs, menus, selects, popovers and tooltips — solid fill + strong line + `--radius-md`, never a shadow. |
| **Hairline** | 1px line (`--line`) for quiet separation. |
| **Control boundary** | Opaque `--line-control` (alias of `--fg-subtle`, ≥ 3:1 on `--bg`, `--bg-subtle`, `--surface`, `--surface-raised` and `--surface-overlay` in both modes). Inputs, Default buttons, segmented controls, toggles, replay and copy controls use it; translucent `--line`/`--line-strong` are dividers only. |
| **Inverse focus** | `--focus-inverse`: the focus-ring color inside inverse blocks — dark mode uses the light accent-text formula, light mode the dark accent-text formula, keeping ≥ 3:1 on `--inverse-bg`. Inverse containers set `--focus: var(--focus-inverse)`. |
| **Reading measure** | `--layout-measure` / `--layout-prose` = 38rem (608px at 16px Geist ≈ 80 average English characters, 74–88 target). Defined in `rem`, never `ch` (digit width ≠ average character width). Text blocks cap at the measure; code blocks, tables and math may use the full content column. |
| **Chrome language** | The one language of the product frame — navigation, buttons, labels, statuses, help, errors, accessible names. English for `design.oliumbi` and `fhnw.oliumbi`; never mixed. |
| **Content language** | The language of the material itself — module/exam language; German by default for `fhnw`, even when source material is English. Never translated into the chrome language. |
| **Language tagging** | `<html lang="en">` for English chrome plus `lang` on content regions in another language (`<main lang="de">`, per summary/quiz/cheatsheet block, or a quoted passage). |
| **Rule / Strong rule** | 2px line (`--line-strong` or solid ink) for emphasis, active indicators, status callouts. "Heavy rule" (4px) is rare and editorial. |
| **Block** | A solid rectangular region — content block, inverse block, signal block — used to structure or punctuate a layout. Square corners. |
| **Inverse block** | A rectangle using `--inverse-bg` / `--inverse-fg` to flip the mode's contrast (paper block on dark canvas, ink block on paper). |
| **Signal block / Signal square** | A small solid Signal rectangle used as a geometric mark or emphasis, not as decoration. |
| **Geometric glyph** | Circle = success, triangle = warning, square = danger. Status shapes that survive without color. |
| **Index label** | Mono, uppercase, tracked label with a number: `04 / MOTION`, `A1`, `03`. |
| **Specimen** | A demonstration of the language's behavior on the reference site. Specimens are illustrations, not components to import. |

## Identity

| Term | Meaning |
|---|---|
| **Tile** | The 32 × 32 base of every mark, corner radius 4, behaving as an inverse block. Holds the 4 × 4 coordinate grid. |
| **Coordinate grid** | 4 × 4 cells of 4.5 units with 2-unit gutters and a 4-unit margin (starts 4, 10.5, 17, 23.5); `x1…x4` left → right, `y1…y4` top → bottom. Single squares stay separate; stretched `sqr` ranges bridge gutters explicitly. |
| **Signal square** | The fixed 11 × 11 Signal rectangle combining `x3–4, y3–4` at (17,17). Implied in every mark, drawn last on top; never moved, resized, recolored, or removed. |
| **Notation** | The three-command, three-letter grammar (plus whole-line and trailing `#` comments) that writes a mark: `sqr` (cell or stretched rectangle), `tri !corner`, `arc !corner`. Marks are text first, rendered as one paper path. 91 free-area base shapes. |
| **Stretched square** | `sqr x1-x2,y1-y2` — a square stretched across coordinates (2, 3 or 4 cells long, or any block), bridging the gutters between them. Replaces the old `half` and `block` range commands. |
| **Mark designer** | The editor tab (`#/designer`) beside Showcase and Documentation: one connected surface with workspace bar (status, Grid overlay toggle, Family presets), 7/5 preview + first-class notation editor, and a flat reference strip. The overlay is 16 cells: 12 free buttons (add/remove/covered states, ≥ 44px targets) + 4 disabled Signal-region buttons. Reserved feedback is invisible while valid; Copy SVG is disabled on parse errors; notation persists in `localStorage` and `#/designer?notation=…`. |
| **Workspace surface** | The single outer surface of a tool (one background, one border, hairline-separated bands) — no nested cards or elevation changes inside one tool. |
| **Inspection overlay** | Removable guides on a live preview such as cell/grid outlines. Toggleable; off shows the clean artifact while hover/focus still reveals targets. |
| **Corner token** | `!tl`, `!tr`, `!bl`, `!br` — the corner **left out** of a 2 × 2 region: top-left, top-right, bottom-left, bottom-right. `tri` cuts it off diagonally; `arc` rounds it off. |
| **Lucide** | The system's only icon set: 24-grid line icons, stroke 2, `currentColor`, 14–20px. Status glyphs (circle, triangle, square) are system geometry, not Lucide icons. |
| **Glyph** | The paper/ink composition produced by notation commands. Build and explore marks in the Mark designer tab. |
| **Wordmark pairing** | The wordmark's two parts in two different voices from Geist, Geist Mono, Newsreader — six pairings, each product with its default; brand surfaces may rotate them. |
| **Lockup** | Tile + wordmark side by side; the standard brand signature in chrome. |

## Composition

| Term | Meaning |
|---|---|
| **Bold device** | One of: an atmosphere field, an inverse block, an oversized display statement, or a large Signal block. At most one per view. |
| **Layout & presentation** | How a page, deck, document or print piece is composed and opens/closes — see [layout.md](foundations/layout.md). |
| **Userflow** | How a person moves from intent to done: entrance → orientation → action → feedback → exit — see [userflow.md](foundations/userflow.md). |
| **State choreography** | Designing empty, loading, error and content states (and pending/disabled/success during actions) before the happy path. |
| **Threshold moment** | A login, onboarding completion, first empty workspace, celebration or documentation index cover where the atmosphere field may appear — once per sequence or view. |
| **Lifecycle label** | Quiet mono metadata for progress/metadata states (scaffolded, draft, review, ready, archived, found/missing) — text tone only, no pill and no semantic status hue. |
| **Paper mode** | The `@media print` token layer in `tokens.css` that re-points the light/paper formulas for every theme, so dark-first products print dark ink on paper. |
| **Print artifact** | A physical print output such as an exam cheatsheet: millimetre A4 geometry, monochrome print values and possibly an exam-mandated font, scoped to the sheet content only. Efficiency-first and not bound to screen spacing/tokens; screen chrome around it still uses tokens. Only intended artifacts are printed. |
| **Product component** | A purpose-built local component for a workflow with no honest documentation/CRUD analog (module index, study reader, quiz workspace, cheatsheet artifact). Built from semantic tokens, documented in the product ADR/readme, not forced into a system page template. |
| **Module index** | The home module picker as a typographic index of full-width inset hairline row links — code, display title, mono counts, arrow — with instant full-row inversion hover; no tile grid, hero, stats or search. |
| **Global header** | One stable 64px single-row header on every page and width: brand + breadcrumb trail (module hub link with code + content-lang title, optional plain-text section crumb, current page crumb with `aria-current="page"`). No section tabs, no conditional icons, no header action slots, no second row; page-specific actions live in page content. |
| **Context overview** | The structured `Context` page for a module reported from `notes/index.md`: module summary, exam facts, exam focus, at-a-glance stats and collapsed reference sections for the remaining agent notes. |
| **Module hub** | The learner entry point for a module: one large contained atmosphere cover without intro, then quiet-titled Summaries rows, quiz cards with counts and covered-topic lists, and a cheatsheet artifact card (plus the quiet Agent context link). |
| **Code block** | A lifted `--bg-subtle` surface (`--radius-md`, hairline border) with a mono language label in a 44px head, horizontally scrollable `pre` and a 44px copy/check control; inline code uses subtle chips (dropped in headings). |
| **Result callout** | The first-class quiz feedback after checking: status tint (`--{status}-subtle`), 2px status rule, glyph + mono label + title, correct answer when wrong, explanation and new-tab source link; placed before options for choice/order. |
| **Stable action bar** | The fhnw-local top action slot of the quiz workspace: fixed minimum height and stable primary-button footprint, content scrolling below; state changes never move the button. On mobile it stacks full-width and sticks under the global header. |
| **Task header** | Compact header for doing screens (quiz, picker, tool) so the task sits in the first viewport; display/editorial type stays for reading and cover moments. |
| **Dark-only product** | A deliberately always-dark product: fixed `data-theme="dark"`, dark tokens only, no switch, storage or light branches; recorded in its ADR/readme. |
| **Question navigator** | The persistent grid/rail of question buttons in a learning workspace: shows current and answered states (status color + geometric glyph + accessible label), lets the learner jump to any question and review answered ones. |
| **Assessment state** | Neutral selection (no Signal), one Signal action per step, correctness shown with status color + geometric glyph + mono label + text, transform-only progress, shuffled choices with remapped answers, state markers overriding inverted fills, focus moved to prompt/feedback/results. |
| **Document timeline** | The inverse-block range slider at the end of a document: live title readout, one tick per document, Signal-square thumb, neighbor links; drag to preview, release to open. |
| **Documentation** | The rendered specification view of the reference site (route `#/docs`, Markdown in `documentation/`). Always written in full in UI and prose — never "Docs". |
| **Breadcrumb** | The working trail at the top of a document (`Documentation / Group / Title`) or in the study product's global header (`ALGD / Summaries / Page title`). Only the module link navigates back to the overview; section names stay plain text and the current page is `aria-current`. |
| **Taste** | The Dos & Don'ts distilled from feedback ([taste.md](taste.md)) — the instincts used when a rule is ambiguous. |

## Motion & interaction

| Term | Meaning |
|---|---|
| **Rule draw** | Signature move: a 1–2px rule reveals left → right via `scaleX(0→1)`, `--duration-base`, `--ease-out`. |
| **Block reveal** | Signature move: an element unveils in place via `clip-path: inset(0 0 100% 0 → 0)`, `--duration-slow` or `--duration-deliberate`, `--ease-out`. For user-triggered or in-place reveals only — never initial page content (content is visible at frame 0). |
| **Step-in** | Signature move for task steps: `opacity 0→1` with a 6px rise, `--duration-fast`, `--ease-out`; used when advancing a question or compact panel in place. |
| **Wipe reveal** | Signature move for feedback/status: horizontal `clip-path` sweep from the leading edge + fade, `--duration-fast`, `--ease-out`. |
| **Signature vocabulary** | The open, documented set of named moves (Rule draw, Block reveal, Step-in, Wipe reveal, …). Add a move when it clarifies a state; document purpose, duration, properties and reduced-motion behavior. One move per element. |
| **Inversion** | Swapping background and foreground on hover or for emphasis (default button hover, inverse blocks, tiles). The system's only "depth" effect. |
| **State** | One of default, hover, active, focus-visible, disabled. Every interactive element defines all five. |
| **Layout stability** | State changes — invalid input, error messages, slider previews, counters, changing button labels — happen inside space reserved for them; nothing around them shifts. |
| **Reduced motion** | The `prefers-reduced-motion: reduce` behavior: everything becomes instant. Required everywhere. |

## Process

| Term | Meaning |
|---|---|
| **Token** | A named design value. **Root token**: raw value in `tokens/base.json` (`--ink`, `--space-4`). **Semantic token**: role-based value (`--bg`, `--fg`, `--accent`, `--line`). Product code uses semantic tokens only. |
| **ADR** | Architecture/design decision record in [`documentation/decisions/`](decisions/). Numbered, immutable once accepted; superseded or amended by a later record. |
| **Open question** | A decision deliberately not made yet, listed in the latest ADR and on the reference site. Not a bug. |
| **Living spec** | Documentation + tokens + identity + reference site. The spec changes when the tokens, documentation, and site change together, in one commit. |
| **Performance budget** | Guidance budget at the 75th percentile: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1; no load animation delaying content, self-hosted swap fonts, bounded static blur/grain ([performance.md](foundations/performance.md)). |
| **Verification layer** | Zero-dependency Node checks in `scripts/` + `tests/` (`npm run check`): links, registry/version/open questions, token sync, contrast matrix, raw-value/encoding lint, measure, unit tests and headless Chrome behavior checks. |
