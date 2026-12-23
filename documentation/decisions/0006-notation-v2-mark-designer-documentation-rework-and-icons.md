# 0006 · Notation v2, mark designer, documentation rework, icons, taste & naming

- **Status:** Amended by [0007](0007-mark-designer-workspace-and-fhnw-field-test.md) and [0008](0008-mark-designer-surface-overlay-and-corner-documentation.md)
- **Originally:** Accepted as v0.6
- **Date:** 2026-12-18
- **Amends:** [0005 · Mark grid gutters & documentation navigation](0005-gutters-and-docs-navigation.md)
- **Supersedes:** —

## Context

Feedback on v0.5 asked for:

- **A mark editor** to design marks in the browser, and later to move it into its own tab beside Showcase and Documentation.
- **Simpler notation:** replace `half` by stretching a square; allow three- or four-cell long squares; rename `block` to `sqr` so every command is a three-letter abbreviation (`sqr`, `tri`, `arc`) and the notation can compose the actual mark.
- **A stronger family mark:** `design.oliumbi` becomes a full-grid composition of triangle, cells, stretched bar and arc; `apps.oliumbi` and `fhnw.oliumbi` are reworked in the same grammar.
- **Documentation experience:** the v0.5 changes were not liked — breadcrumbs didn't work, more negative space is needed, the bottom prev/next cards are boring and overused (something more interactive like a timeline or slider), the navigation is cramped, subsection headings vs body hierarchy is unclear, and the documentation index should be more creative and use an atmosphere.
- **Stability:** the editor and the document timeline shifted when input became invalid or the slider was used. State changes must happen in place; error messages and readouts need reserved space.
- **Icons** should come from **Lucide** (or similar).
- **Taste:** extract the owner's style from all feedback into explicit Dos & Don'ts in the design system.
- **Naming:** do not casually abbreviate meaningful words — write **Documentation**, not "Docs"; important aspects of a project deserve full, careful names.

## Decisions

### 1. Notation v2 — `sqr`, `tri`, `arc`

- Commands: `sqr x,y` (one 4.5 × 4.5 cell), `sqr x1-x2,y1-y2` (stretched square: any rectangle across coordinates, bridging gutters — 2, 3 or 4 cells long or any block), `tri x1-x2,y1-y2 !corner`, `arc x1-x2,y1-y2 !corner`. `half` and `block` are removed; every command is exactly three letters.
- Grid geometry unchanged: 4 × 4, cells 4.5 with 2-unit gutters (starts 4, 10.5, 17, 23.5); Signal = 11 × 11 at (17,17) drawn last.
- Free-area primitives: 51 rectangles (12 cells + 39 stretched) + 20 triangles + 20 arcs = **91 base shapes**.
- **Family marks (final v0.6):**
  - `design.oliumbi` = `tri 1-2,1-2 !bl` · `sqr 1,2` · `sqr 3,1` · `sqr 3,2` · `sqr 4,1-2` · `arc 1-2,3-4 !tr` — the whole grid in one mark: triangle, small square, loose cells and bar, rounded corner.
  - `apps.oliumbi` = `arc 1-2,1-2 !bl` · `sqr 3-4,1-2` · `sqr 1-2,3-4` — three modules and one softened corner: a suite of tools, side by side.
  - `fhnw.oliumbi` = `sqr 1-4,1` · `tri 1-2,3-4 !tr` — a full-width line above a sharp turn: notes, summaries, checks.
- Assets updated together: `identity/marks/*.svg`, `identity/kit/{sqr,tri,arc}.svg`, `site/favicon.svg`, showcase mark cards, construction, docs and `identity/README.md`.

### 2. Mark designer — its own tab

The editor moves out of the showcase into its own top-level view:

- Routes: Showcase (`#section`), Documentation (`#/docs`, `#/docs/<id>`), **Mark designer** (`#/designer`). The top bar view switch reads **Showcase / Documentation / Mark designer**; on narrow screens it spans its own row under brand + tools, with the grid toggle icon-only on Showcase (hidden in the other views) and the theme switch beside it.
- Showcase Identity keeps the family cards, the construction grid, the rules and a clear link to the Mark designer.
- Mark designer workspace: large fixed preview with clickable 4 × 4 cell overlay (free cells toggle `sqr x,y`; occupied cells dashed accent; Signal region fixed and disabled), notation textarea with real-time parsing and line-numbered errors, short live status, **Generate** (disjoint free-area shapes incl. stretched bars), **Copy SVG** (standalone ink tile, paper glyph, Signal square; Lucide copy → check) and presets for design/apps/fhnw. Command reference tiles explain `sqr` (cell and stretched), `tri` and `arc`.
- Invalid notation still draws the valid shapes immediately; errors appear in the reserved feedback area instead of moving the interface.

### 3. Documentation experience rework

- **Breadcrumbs that work:** `Documentation / <Group> / <Title>` — `Documentation` links to `#/docs`, the group links to `#/docs?group=<slug>` and scrolls to that group on the index, and the title is `aria-current="page"`. The file path stays as a small mono meta line.
- **Whitespace:** larger document top/bottom padding, masthead/TOC margins, paragraph/list spacing, H2 margins; the sidebar gets generous row spacing and scrolls with the styled scrollbar, revealing the active document automatically.
- **Hierarchy:** Markdown H2s get automatic mono index numbers (`01`, `02`…) above the heading via CSS counters under a hairline; H3s get a 2px left rule, 24px/600 type and generous top margin; body 16px/1.7 with 24px paragraph rhythm; H1 lead is larger and separated before the TOC/body.
- **Document timeline replaces prev/next cards:** an inverse-block timeline at the end of every document with a large readout of the current/previewed title, a native range slider styled with a hairline track, one tick per document and a Signal square thumb, neighbor links on both sides, and keyboard support (arrows). Dragging updates the readout live; releasing navigates to the chosen document. The readout reserves two lines and ticks/counts keep fixed footprints, so scrubbing never shifts the card. No repeated prev/next boxes.
- **Documentation index cover:** the landing page opens with an atmosphere field panel (the system's Signal-built cover) carrying solid ink chips and a sans display line "Read the system." in paper, followed by a serif italic editorial lead outside the field and the numbered group index with roomier rows. Uses the existing atmosphere tokens/recipe — no new gradient.
- Documentation navigation keeps numbering and group counts, with grown spacing and a visible active state.

### 4. Icons — Lucide

- Lucide (24-grid, stroke 2, currentColor) is the system's icon set; custom UI icons are not drawn. New doc [`documentation/foundations/icons.md`](../foundations/icons.md) defines sizes (14–16px inline, 16–20px nav/timeline), usage and rules. Status glyphs (circle/triangle/square) stay system geometry; marks stay notation.
- Applied inline from `lucide-static` v0.469.0 (ISC): `grid-2x2` (grid toggles), `arrow-right` / `arrow-left` (document links, index rows, timeline neighbors), `play` (replay), `shuffle` (Generate), `copy` / `check` (Copy SVG). Credited in `site/vendor/README.md`.

### 5. Taste — Dos & Don'ts

- New [`documentation/taste.md`](../taste.md) distills the style from all feedback rounds into Do/Don't tables across character, space, color/atmosphere, type/language, shape/marks, interaction, navigation/documentation, icons, craft and process — plus a red-flag word list. Added to the documentation registry (Start group) and AGENTS read order.

### 6. Careful naming — no casual abbreviations

- Meaningful words are written in full in UI, navigation, copy and prose: **Documentation**, not "Docs"; navigation, not "nav"; button, not "btn". Abbreviating a word that carries meaning makes a system feel careless.
- The rule is written into [`documentation/taste.md`](../taste.md), [`documentation/foundations/naming.md`](../foundations/naming.md), [`documentation/vocabulary.md`](../vocabulary.md) and AGENTS.md.
- Exceptions are fixed terms, not shortcuts: the three-letter mark commands `sqr`, `tri`, `arc` are a compact written grammar; standard initialisms (AI, CSS, HTML, URL, OKLCH, WCAG) and repository paths (`documentation/`, `#/docs`) stay as technical identifiers. Visible labels say **Documentation**.

### 7. Stable states — no layout shift

- **Principle:** state changes happen in place. Hover, press, focus, loading, validation, errors, slider previews, counters and changing labels never move the surrounding layout. Reserve the footprint of the longest state before it appears; measure default, invalid and longest-content states.
- **Editor:** the parser feedback region is always present with a reserved min-height. It shows a quiet "No errors." line when valid and becomes the danger callout when invalid — the preview, field, actions and presets stay exactly where they are. Status messages are short; the Copy SVG button keeps its width when it reads "Copied".
- **Timeline:** the title readout reserves two lines, the group label one, ticks and the count keep fixed footprints and tabular figures; dragging never shifts the card or the document below it.
- Written into [`documentation/taste.md`](../taste.md), [`documentation/foundations/interaction.md`](../foundations/interaction.md) (Stable states), [`documentation/foundations/userflow.md`](../foundations/userflow.md), [`documentation/foundations/layout.md`](../foundations/layout.md), [`documentation/vocabulary.md`](../vocabulary.md) (Layout stability), AGENTS.md, its Definition of Done and its Never-do list.

### 8. Version & registry

- Version **v0.6**; documentation registry gains Taste, Icons and this record (**23 documents**). Open questions: stack adapters, data visualization, imagery, pattern guidance, atmosphere in real screens, documentation experience (search/print/versioning), beyond the screen, notation tooling, icons & commands growth.

## Consequences

- The notation is reduced to three commands, all three letters; stretching `sqr` replaces `half`, and longer bars/blocks are first-class.
- The family marks share one grammar yet read as three distinct silhouettes; the design mark uses the whole grid, apps reads as three modules with one curve, fhnw as a line above a sharp turn.
- The Mark designer is a first-class tool in its own tab; marks can be edited and copied as SVGs without crowding the showcase, and invalid input never destabilises the interface.
- Documentation navigation, hierarchy and end-of-document travel are now part of the design language (breadcrumbs, numbered chapters, timeline, atmosphere cover), not default boilerplate.
- All icons in the site come from Lucide; mixing icon sets is a contract violation.
- Taste, careful naming and layout stability are written down: future reviews can cite `documentation/taste.md`, the naming doc, the interaction doc and their Dos & Don'ts.

## Open questions

| # | Question | Notes |
|---|---|---|
| A | Stack adapters | `apps` uses Tailwind v4 + TanStack/Base UI, `fhnw` is vanilla + markdown-it — where do their theme layers live? |
| B | Data visualization | Monochrome series + one Signal series? Charts, tables, sparklines. |
| C | Imagery & illustration | Photography treatment (duotone/halftone?), illustration rules. |
| D | Pattern documentation scope | Dialogs, tables, forms, toasts — how much pattern guidance belongs here vs. consuming projects? |
| E | Atmosphere in real screens | Pool positions & grain strength against Studio's login; print/halftone grain; large-panel performance. |
| F | Documentation experience | Search, print/PDF, versioning. |
| G | Beyond the screen | Slide, print and document templates built on `layout.md`. |
| H | Notation tooling | A small shared parser/editor package so site, documentation, code and print share one implementation. |
| I | Icons & commands growth | When (if ever) to add Lucide-style custom icons; whether `sqr`/`tri`/`arc` need a fourth command; wordmark defaults for future products. |
