# Layout & presentation

Layout is how space becomes order. Presentation is how a page, document, or deck opens, unfolds, and closes. Both come before decoration — the grid and whitespace do the structuring, and a single bold device does the talking.

This document covers screens and static compositions; how people move through them is [Userflow](userflow.md).

## Composition principles

1. **One primary idea per composition.** A view, a slide, a spread: if you cannot say its one sentence, it is two compositions.
2. **One bold device per view.** Pick at most one: a full-width atmosphere field, an inverse block, an oversized display statement, or a big Signal block. If everything is bold, nothing is.
3. **Whitespace first, rules second, boxes last.** Sections breathe with `--space-section`; inside sections, `--space-6`–`--space-8`. A hairline is a decision, not a default.
4. **Edges agree.** Every element starts and ends on the 12-column grid. Asymmetry is welcome; floating is not.
5. **Scale contrast is the hierarchy.** Giant display + quiet body + tiny mono metadata. Avoid five similar sizes competing.
6. **Read top to bottom, left to right, one job per row.** On wide screens the eye should travel a predictable path: kicker → title → proof.

## Page anatomy (web)

The reference site itself is the canonical example:

| Region | Rule |
|---|---|
| **Top bar** | Fixed, 64px (`--topbar-h` = `--space-8`) at one row, hairline bottom. Brand lockup left, primary view switch next to it, tools (grid/theme) right. One row starts at **56rem** (896px) where everything fits; below that two rows (brand + tools; full-width view switch); below **22rem** (352px) three compact rows (brand + grid, view switch, full-width theme switch) so 320px never overlaps and every control stays ≥ 44px. `--topbar-h` always matches the actual height (64px / 7rem / 10.5rem). |
| **Sidebar** | Sticky under the top bar, 12rem wide, only at ≥ 75rem. Mono index list (numbered sections or documents), active item gets `--accent-text` + `--fg`. Collapses into in-content navigation (like the documentation mobile navigation) on smaller screens. |
| **Hero** | Meta row (mono kickers) → display statement (8 cols) + aside (4 cols: Signal square, lede, footnote) → facts strip (4 columns, hairline top). Minimum height `100svh − topbar`; one display per page. |
| **Section opener** | Hairline (Rule draw) → kicker row: Signal square + `NN / NAME` + doc link(s) → title (`clamp(--text-2xl … --text-4xl)`, max 16ch, balanced) + intro (4 cols, `--fg-muted`). Margin below: `--space-8`. |
| **Content bands** | Full-width 12-col rows; common splits 8/4, 7/5, 5/7, 4/4/4, 6 with air. Lattice grids (1px hairline gaps) for specimens; standalone cards/panels with `--radius-md` for single objects. |
| **Inverse interlude** | One full-width inverse block (`--inverse-bg`/`--inverse-fg`, `--radius-md`) for a single editorial statement. Serif italic, large, with mono attribution. One per page at most. |
| **Footer** | Hairline top, large wordmark + serif line, mono meta row. Ends the page with the same calm as the hero opens it. |

## Language & tagging

Chrome and content are separate languages, and every product follows the same rule ([Voice](voice.md)):

- **Chrome is English as a whole** in `design.oliumbi` and `fhnw.oliumbi`: navigation, buttons, labels, statuses, help, errors, accessible names.
- **Content follows the module or exam language** — German by default for `fhnw`, even for a module whose source material is English (for example SWA). Never translate summaries, quiz questions/options/explanations/answers or cheatsheet content into the chrome language.
- **Tag the languages:** `<html lang="en">` for the chrome; `lang` on content regions in another language (`<main lang="de">`, `<article lang="de">` or each content layer), and on passages that quote another language. Technical terms, identifiers, formulas and code stay exact in their original form.
- Do not mix two chrome languages. Labels and layer names stay consistent across chrome, content navigation, search kinds and URLs.

## Layout patterns

- **Statement + note (8 / 4):** hero, section openers, article leads. The statement gets display or heading type; the note gets body size and `--fg-muted`.
- **Editorial + metadata (7 / 5, 5 / 7):** specimens with labels/notes in the margin, documents with TOC.
- **Balanced pair (6 / 6):** two equal ideas. Never use it when one idea is clearly primary — use 7 / 5.
- **Card row (4 / 4 / 4, max three):** parallel, equal-weight items. Lattice them, keep cells square, no shadows.
- **Numbered list rows:** hairline top per row, giant numeral (`clamp(2.5rem, 3.6vw, 3.5rem)`) in column 1–2, title in 3–6, text in 7–11. Scannable, editorial, no cards.
- **Specimen grid:** color tiles, mark tiles, type specimens. The grid *is* the content; the 12 columns are the frame around it.
- **Tool workspace (7 / 5) — one connected surface:** a dedicated tool tab may use the whole viewport below the top bar as a compact header plus one shell surface (`--surface`, one hairline border, `--radius-md`) with hairline-separated bands: (1) a workspace bar holding status, inspection-overlay toggle and mode/preset switches; (2) a 7 / 5 body with a large live stage and a first-class, borderless primary input (code/notation pane filling the inspector); (3) a flat reference strip with commands and explanations separated by hairlines. One background, no nested cards or elevations; reserved feedback is invisible until needed; inspection overlays are toggleable; the clean preview is one click away. Reference strip text explains notation tokens in full words (for example `!tl` top-left). Example: the Mark designer tab.
- **Task shell (compact header + workspace):** when the user is doing rather than reading, lead with a compact title/meta block and put the working surface in the first viewport. Build task screens **base-layer first** (space, type weight, hairlines); raised surfaces stay for true overlays (`--surface-overlay`) or standalone cards (`--surface-raised`). Dedicated tools pair a persistent context rail (progress, navigator, stages) with one primary panel; navigation is ordered by workflow priority, not a flat list of every link. A step-based workspace spans available width and fills the desktop viewport. In the `fhnw` reference the primary step action sits in a **stable top action bar** (meta left, fixed-footprint action right; content scrolls below; short windows scroll the content pane internally; mobile stacks the bar full-width and sticks it under the global header). Do not wrap tools in documentation mastheads, hero copy or equal-weight card sidebars. Always-dark personal products are valid: fix the dark tokens and omit theme chrome instead of shipping an unused switch.
- **Study flow (module index → module hub → summary → quiz → cheatsheet):** the home picker is a typographic **module index** — full-width inset hairline rows with code, large title, mono counts and arrow, instant full-row inversion on hover (no transition), no hero/search. One **stable 64px single-row breadcrumb header** appears on every page and width: brand + module hub link (code + content-lang title, same markup everywhere, no conditional icon) + optional plain-text section crumb (`Summaries`/`Quizzes`) + current page crumb (`aria-current="page"`, ellipsis for long titles). There are no section tabs, no second module strip, no separate cheatsheet header and no page actions in global chrome; the hub Overview is the single index of sections and the breadcrumb module link returns there. The module hub opens with one **large contained** static **atmosphere panel** inside the wrap (`--radius-md`, min-height `clamp(17rem, 32vw, 24rem)`, ink chip top + display module title anchored bottom in paper, no controls on the field, no intro/description beneath it), followed by a 01/02/03 overview with quiet section titles (index, title, count — no description copy): summaries are editorial rows with descriptions, quizzes are cards showing question count, description and a `Topics` footer derived from covered summary pages (no question styles), and the cheatsheet is a standalone artifact card with A4/page/duplex spec, title and Open action (no generic description). A summary page uses a three-column reader at wide widths: sticky summaries rail, wider article column (38rem prose; lifted code blocks and tables may span the column) and an always-visible sticky `On this page` rail (inline above the article when narrower, never collapsed in a disclosure). `Context` is a structured overview page (module summary, exam facts, exam focus, at-a-glance stats, collapsed reference `<details>`) rather than a wall of notes. The quiz is a dedicated full-width workspace with question navigator, shuffled choices, review, a stable top action bar (fhnw-local), focus movement and a first-class status result callout (status tint, 2px rule, glyph + label + title, correct answer when wrong, explanation, source) placed before the options for choice/order. The cheatsheet is an efficiency-first A4 artifact (page counter, dense sheet typography, monochrome, overflow guard covering extra columns) using the same stable header plus a compact meta strip that carries the page-local Signal `Print / PDF` action (right on desktop, full-width on mobile) beside the content title and reserved status line. Only intended artifacts print. Example: `fhnw.oliumbi`.
- **Atmosphere cover:** a page, module hub or document index may open with one atmosphere panel (cover moment) holding a short display line and ink chips; the index follows on calm surfaces. Prefer a **contained panel inside the wrap** over a full-bleed viewport band. Module hub covers carry the module code/term chip and module title; controls never sit on the field. One cover field per view.
- **Reading column:** text blocks never exceed `--layout-measure` / `--layout-prose` — **38rem** at 16px Geist ≈ 80 average English characters (74–88 target, Butterick's 45–90). Measure is defined in `rem`, never `ch`: `ch` is the digit width, not average character width (`68ch` rendered ≈ 721px ≈ 95 characters). Code blocks, tables and display math may use the full content column so technical material keeps its room. Documentation pages: working breadcrumb + chapter masthead → numbered in-page TOC → H1 with lead paragraph → numbered H2 chapters (hairline top, mono index) → ruled H3 subsections → tables/code/lists with horizontal scroll where needed. Wrap every table in a keyboard-focusable scroll region (`tabindex="0"`, `role="region"`, accessible name, focus outline), keep math inside the column, and give copyable code blocks a lifted `--bg-subtle` surface (`--radius-md`, hairline border), a mono language label and an always-visible 44px copy/check control with reserved padding and print omission. The skip link focuses `main` on the current view without changing the route; routes reset the title, docs announce loading in a small status region and focus the H1, and load errors say what happened plus a retry. Generous whitespace separates each level; the document ends with an inverse-block timeline, not repeated prev/next boxes.
- **Data table:** hairline header bottom (`--line-strong`), hairline rows, mono numerals right-aligned, no zebra stripes, no vertical borders. Reflows into stacked rows on small screens rather than hiding columns.
- **Data & imagery:** charts and sparklines use neutral monochrome series plus at most one Signal-highlighted series or key point; photography uses ink/paper duotone or halftone; illustrations stay flat ink/paper geometry (ADR 0012).

## Density: editorial vs. product

| Surface | Vertical rhythm | Type | Color |
|---|---|---|---|
| **Editorial / showcase / documentation** | `--space-6`–`--space-9` between blocks; `--space-section` between sections | Display allowed; lead paragraphs `--text-lg`; serif interludes | One atmosphere field or inverse block as a moment; otherwise monochrome |
| **Product UI** | `--space-3`–`--space-5`; forms `--space-5` between fields | Sans 14–16px; no display; labels mono 11–12px | Signal only on the primary action/state; status colors only when needed |

Never mix both densities in one viewport without a structural break (for example an index sidebar beside an editorial column — where the sidebar is chrome, not content).

## Presentation: decks, documentation, print

The same system carries beyond the browser. These are the starting rules; the repository does not ship deck or A4 document templates beyond the cheatsheet artifact.

**Slides & decks**
- 16:9 frame, consistent margins (8–10% of width) across every slide, same 12-column grid mapped to the slide width, same type scale on every slide.
- One idea per slide. Layouts repeat: **cover** (tile + display title + mono meta), **statement** (inverse block or atmosphere field + one sentence), **point** (kicker, title, 3–5 bullets or a diagram), **specimen** (image/table/quote with mono caption), **section divider** (big index numeral + label), **closing** (wordmark + one line).
- Signal appears once per deck's key slide or once per slide at most (a key number, a primary call). Status colors only in real data.
- Atmosphere field: cover or section dividers only, never behind bullet lists. Inverse block: statement slides only. No glossy templates.
- Footer line on every slide: mono section label left, page number right.

**Documents & reports**
- Cover: tile mark + wordmark + title in display sans or editorial serif + mono date/version. One Signal square.
- Contents page as a numbered hairline list (index labels in mono). Headings follow the type scale; body text in the reading voice (Geist 16px or, for long-form editorial documents, Newsreader 420 at `--leading-relaxed`), measure `--layout-measure` / `--layout-prose` (38rem ≈ 80 average characters — never `ch`).
- Tables, figures, code and callouts follow the same rules as on screen. Margins generous; no decorative header/footer bars.
- Every document ends with a mono metadata row (version, date, owner).

**Print basics — paper mode**
- **Only intended artifacts print.** Screen views are not print layouts by default. Where an artifact does print, `tokens/tokens.css` resolves to paper mode under `@media print`; hide app chrome, reset spacing, keep links readable and define `@page` margins/measure for the artifact. Do not print atmosphere fields without checking ink coverage; marks use light-canvas tiles.
- Paper and ink are the output; never print an atmosphere field without checking ink coverage — use a halftone/texture variant or omit it. Marks use the light-canvas SVG tiles; Signal stays `#f75800` (spot or CMYK equivalent).
- **Dense A4 print artifacts (exam cheatsheets):** physical millimetre geometry (A4 210 × 297mm, landscape 297 × 210mm, zero `@page` margin, preset columns/margins/font/line-height) may keep pure black/white/gray values and an exam-mandated font (for example Courier New 10pt) **inside the sheet content only**. The sheet is efficiency-first and exempt from screen spacing/design-token rituals: compact print typography, page counter, owned break rules. Screen preview chrome uses tokens; the paper preview uses a hairline border (not a drop shadow), the stable breadcrumb header stays unchanged and a compact meta strip carries the content title, reserved status line and the page-local Signal `Print / PDF` action. Detect vertical overflow and extra multi-column overflow live; reserve the compact status line height so warnings never shift the sheet stack; hide chrome/status in print. Only cheatsheets print in a study product.

## Anti-patterns

- Centered long-form text, floating widths off the grid, cards nested in cards, equal-weight everything.
- Boxed swatches/chips inside tinted cards with hard borders just to display a value — let the content be the panel (see color tiles on the showcase).
- Two bold devices fighting in one viewport (atmosphere field + giant Signal block + inverse quote).
- Decks or documents with a different margin, grid, or title treatment on every page.
- Light text on dark tokens leaking into print, or raw print values/status hues used in screen chrome instead of inside a scoped print artifact.
- Filling the bottom of a viewport because space feels empty.
- Error messages, validation or readouts that push content down when they appear.
- Nested card panels with different backgrounds/elevations inside one tool; wrapper cards around rows, options, feedback or code on base-layer task screens; permanent "No errors" boxes; unexplained corner tokens.
- Actions that jump or scroll away between states; per-pane scrollbar overrides so a sidebar or pane disagrees with the page.
- Documentation mastheads, heroes or flat equal-weight sidebars wrapped around a task flow; fake theme switches on a deliberately dark-only product.
- Screen spacing, cards or design-token rituals applied to an efficiency-first print artifact.
- Hiding hero or primary content behind load-triggered reveals or delays; mixing chrome languages or translating exam content into the chrome language; measuring body text in `ch`.

## Checklist

- [ ] One sentence describes the composition; one primary action/idea
- [ ] At most one bold device (atmosphere, inverse block, oversized display, large Signal block)
- [ ] Everything aligned to the 12-column grid; text left-aligned; text blocks use `--layout-measure` / 38rem ≈ 80 average chars (never `ch`) while code/tables/math may span the content column; labels ≤ 3 words
- [ ] Chrome is one language (English) with `<html lang="en">`; content regions in another language carry `lang` and are not translated into chrome language
- [ ] Content visible at frame 0 and within performance budgets ([performance.md](performance.md)); no load animation delaying LCP
- [ ] Whitespace used before borders or boxes; density matches editorial or product context
- [ ] Presentation frames (decks/documentation/print) keep identical margins, grid, and type scale across pages
- [ ] Icons are Lucide only; navigation patterns are real and tested (breadcrumbs link, timelines slide, active states obvious)
- [ ] Enough negative space around everything; hierarchy between title, subsection marker, and body is unmistakable
- [ ] State changes happen in place — errors, validation, readouts and changing labels have reserved space
- [ ] Print resolves to paper mode only for intended artifacts; cheatsheet artifacts are efficiency-first, scope monochrome/exam-font exceptions to the sheet and reserve overflow feedback space including extra multi-column overflow
- [ ] Tool workspaces are one connected surface; primary inputs are first-class; inspection overlays toggle; reserved feedback is invisible when empty; tokens are explained in full words
- [ ] Task screens keep the task in the first viewport with compact headers; navigation follows workflow priority; product-specific components are purpose-built and documented rather than forced into documentation anatomy
- [ ] Task screens are base-layer first with a typographic module index (instant hover inversion) and at most one large static contained atmosphere panel (no intro/description beneath it); one stable 64px breadcrumb header (no tabs, conditional icons or header actions) keeps identical geometry across module pages; page-specific actions stay in page content; module hub has quiet section titles without descriptions and differentiates summaries, quiz cards (count + covered topics, no question styles) and cheatsheet artifact; summary contents are always visible; Context is a structured overview; step workspaces fill width/viewport with a stable top action bar and first-class result callout; scrollbars remain global
