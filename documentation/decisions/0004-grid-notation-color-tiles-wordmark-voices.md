# 0004 · 4×4 mark notation, color tiles, wordmark voices, scrollbars & flow

> **Amended by [0005](0005-gutters-and-docs-navigation.md).** The grid geometry changed: cells are 4.5 × 4.5 with 2-unit gutters, and Signal is 11 × 11 at (17,17). The notation, color tiles, wordmarks and flow decisions stand unchanged.

- **Status:** Amended (originally accepted as v0.4)
- **Date:** 2026-12-18
- **Amends:** [0003 · Atmosphere as token, mark kit & bolder surface](0003-atmosphere-kit-and-bolder-surface.md)
- **Supersedes:** —

## Context

Reviewing v0.3 surfaced six changes:

- The 2 × 2 module kit worked, but separate quadrants kept shapes apart and rotation could push `half` and `semi` outside their intended bounds. A unified **4 × 4 coordinate grid** with the Signal shape described as `x3–4, y3–4` would allow connected shapes and a tiny, readable notation.
- The color swatch cards in the showcase ("Roots" and "Semantic surfaces & text") looked cheap: tinted card backgrounds, nested chips and stiff lattice borders. The Signal block and atmosphere panel were the right direction — flat, borderless, self-confident.
- The wordmark could be more playful and more representative of the system: one of the two parts could use a different typeface, possibly changing per load in brand surfaces.
- Scrollbars should match the style instead of falling back to OS defaults.
- The system should talk more about **layout, presentation and userflow** — not only tokens and components.

## Decisions

1. **Marks: 4 × 4 coordinate grid + notation.**
   - Tile 32 × 32, `rx="4"`, margin 4, **4 × 4 grid of touching 6 × 6 cells** (`x1…x4`, `y1…y4`).
   - **Signal** is fixed and implied: `x3–4, y3–4` (12 × 12 at `(16,16)`), drawn last so it always covers overlaps.
   - Notation commands: `block x,y` / `block x1-x2,y1-y2` (rectangle by coordinates), `half x1,y1 x2,y2` (two adjacent coordinates as one domino), `tri x1-x2,y1-y2 !corner` (2 × 2 region, right triangle ignoring one corner), `arc x1-x2,y1-y2 !corner` (2 × 2 region, quarter-disc ignoring/rounding one corner). Commands merge into one paper path; no rotation transforms are needed — coordinates define bounds exactly.
   - 68 free-area base shapes (12 blocks, 16 halves, 20 tris, 20 arcs) plus block ranges and combinations.
   - New marks: `design.oliumbi` = `block 1-2,1-2` · `arc 3-4,1-2 !br` · `block 1-2,3-4`; `apps.oliumbi` = `half 1,1 1,2` · `half 4,1 4,2` · `block 1-2,3-4`; `fhnw.oliumbi` = `block 1-4,1` · `block 1-2,3-4`. Kit assets reduced to `identity/kit/{block,half,tri,arc}.svg`; old 8-option kit and module terminology retired.

2. **Color swatches become color tiles.**
   - No card backgrounds, no nested chips, no lattice borders around swatches.
   - **Roots:** three large borderless tiles (`Aa` + name + token + hex + role note), each using its own root as background with a contrasting text color.
   - **Semantic tokens:** eight borderless color tiles; each tile's background is the token and its text uses the opposite semantic (`--fg` on surfaces, `--bg` on text colors, `--inverse-fg` on inverse). Values are live-computed; real gaps (`--space-3`) separate tiles.

3. **Wordmark pairings.**
   - Wordmark = product part + `.oliumbi`, always in **two different families** from Geist, Geist Mono, Newsreader → six pairings.
   - Product defaults: `design` = Sans (Geist 600) + Serif italic (Newsreader 420); `apps` = Sans + Mono; `fhnw` = Mono + Serif italic.
   - Product chrome keeps its default; brand surfaces (showcase footer, covers, slides) may use any pairing; the showcase footer picks one at random per load.
   - Showcase Identity section shows all six pairings. Docs describe the table and rules.

4. **Scrollbars are styled from tokens.**
   - WebKit/Blink: 12px track in `--bg`, square thumb in `--line-strong` with a 4px `--bg` border (a 4px slim bar), hover `--fg-subtle`, no rounding.
   - Firefox (and browsers without `::-webkit-scrollbar`): `scrollbar-width: thin; scrollbar-color: var(--line-strong) var(--bg)` via `@supports not selector(::-webkit-scrollbar)`.

5. **New foundations: Layout & presentation, Userflow.**
   - [`documentation/foundations/layout.md`](../foundations/layout.md): composition principles, page anatomy, layout patterns, density (editorial vs product), deck/document/print presentation rules, anti-patterns.
   - [`documentation/foundations/userflow.md`](../foundations/userflow.md): entrance → orientation → action → feedback → exit, rules of flow, state choreography, forms & multi-step, threshold moments, worked examples from the repo, checklist.
   - Docs registry now has 19 documents; showcase Grid and Interaction sections link to the new docs.

6. **Version v0.4.**

## Consequences

- Marks are text-first: they can be generated, stored, diffed, and rendered by any implementation of the five-line grammar; a tiny shared parser package is an open question.
- Color specifications no longer use boxed swatch chrome; any future swatch UI follows the self-labelled tile approach.
- The wordmark is now explicitly multi-voice; the top bar stays stable while the footer demonstrates the range.
- Scrollbars are part of the visual language and token-bound (no hex values).
- Layout and flow are documented foundations rather than implicit taste; future pattern docs can reference them.

## Open questions

| # | Question | Notes |
|---|---|---|
| A | Stack adapters | `apps` uses Tailwind v4 + TanStack/Base UI, `fhnw` is vanilla + markdown-it — where do their theme layers live? |
| B | Icon language | Line icons (stroke weight, base set) and whether they share the 4 × 4 grid with the mark notation. |
| C | Data visualization | Monochrome series + one Signal series? Charts, tables, sparklines. |
| D | Imagery & illustration | Photography treatment (duotone/halftone?), illustration rules. |
| E | Pattern documentation scope | Dialogs, tables, forms, toasts — how much pattern guidance belongs here vs. consuming projects? |
| F | Atmosphere in real screens | Pool positions & grain strength against Studio's login; print/halftone grain; large-panel performance. |
| G | Docs experience | Search, print/PDF, versioning. |
| H | Beyond the screen | Slide, print and document templates built on `layout.md`. |
| I | Notation tooling | A small shared parser/renderer (web component/package) so code, docs, and print share one implementation. |
| J | More commands & pairings | Should the notation grow (e.g. a ring command)? Which defaults should future products pick? |
