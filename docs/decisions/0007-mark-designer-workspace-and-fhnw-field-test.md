# 0007 · Mark designer workspace, fhnw field test, print mode & content patterns

- **Status:** Amended by [0008](0008-mark-designer-surface-overlay-and-corner-documentation.md) and [0009](0009-product-components-dark-products-and-study-flow.md)
- **Originally:** Accepted as v0.7
- **Date:** 2026-12-18
- **Amends:** [0006 · Notation v2, mark designer, documentation rework, icons, taste & naming](0006-notation-v2-mark-designer-documentation-rework-and-icons.md)
- **Supersedes:** —

## Context

Two requests drove v0.7:

1. **The Mark designer should use all the space**, as if it were a single-purpose application of its own — not an editor card sitting inside the showcase page.
2. **Test the whole system on the fhnw site** (`fhnw.oliumbi` / FHNW Study OS): apply it to a real, content-heavy learning product, try to break it, find what does not work, and map the scenarios where the system falls short.

`fhnw` is a vanilla `markdown-it` static site generated from 6 modules: 34 summary pages, 31 quizzes with five question types, 4 A4 cheatsheets (portrait + landscape, monochrome, including an exam-mandated Courier New 10pt preset), 81 search entries, agent notes, source trees and KaTeX. It exercises long-form German technical reading, math, stateful assessment flows, local search, dense print output, file metadata and both color modes.

## Decisions

### 1. Mark designer — full-viewport workspace

- On desktop (`min-width: 60rem`) the designer is a focused, viewport-height workspace below the top bar: `.view-designer` has a min-height of `100svh − topbar` (growing only when content requires), the top bar spans the full frame width, and the sidebar is removed.
- Header is one compact row: label + "Design a mark." title, one-line intro, Identity link.
- Workspace is **7 / 5**: the stage fills the left side — the preview canvas scales to the available height as a square (up to 44rem), with the clickable 4 × 4 cell grid; the inspector fills the right side — flexible monospace notation field that grows with the workspace, reserved parser feedback, hint, Generate / Copy SVG and presets.
- The command reference is a full-width four-column strip at the bottom (Sqr, Sqr stretched, Tri, Arc), so the whole tool fits one desktop viewport without scrolling at 900px+ heights. Short windows scroll the page instead of squeezing controls; mobile stacks stage → inspector → reference.
- Reserved parser feedback, short status labels, fixed-width copy button and stable preset states remain unchanged.

### 2. fhnw adapter — a concrete product test

`fhnw.oliumbi` now consumes design.oliumbi directly:

- Copied `tokens/tokens.css` + `tokens/fonts.css` + the three OFL font families live under `site/assets/tokens/` and `site/assets/fonts/` and are linked before `site.css` by the global templates.
- **Identity:** the `fhnw` mark from `identity/marks/fhnw.oliumbi.svg` in the top bar and footer; `fhnw.oliumbi` wordmark in the default mono + serif italic pairing; page titles use `— fhnw.oliumbi`; favicon generated from the mark.
- **Chrome:** fixed, solid, 64px top bar (two rows on narrow screens) with Modules / Quizzes / Cheatsheets / Suche, a segmented Dunkel / Hell control and skip link; no blur, no shadow, no emoji. Theme is dark-first, stored, with a pre-paint inline script; old stored light/dark preferences still work.
- **Home:** meta row, display statement (8 cols) + aside (Signal square, lede, footnote) 4 cols, search form, four-column facts strip with mono numbers/labels; module cards become a 3-column hairline lattice; the five layers become numbered rule-topped steps; commands sit in a hairline strip.
- **Module / summary / notes:** sticky grouped sidebar with quiet active marker and horizontal scrolling navigation on narrow screens; working breadcrumbs; numbered H2s via CSS counters, ruled H3s, 68ch prose; tables wrapped in a scroll container; chapter TOC scrollspy; minimal pager (no repeated boxed cards); lifecycle labels rendered as quiet mono metadata instead of colored pills.
- **Quiz:** five question types restyled with neutral selection, 44px controls, square letter/number tiles, geometric status glyphs + labels on options and feedback, status callouts, transform-driven progress bars, reserved quiz shell height, one Signal action per state and retry-wrong summary.
- **Cheatsheets:** token-based toolbar and status chrome; sheets remain a print artifact (below); overflow detection with a reserved status band; screen tables wrapped; print hides toolbar/status.
- **Search:** visible label and accessible status live region; prompt / loading / results / no-results / error states; URL `?q` query carries through; reserved status + results space; hairline result list; matches highlighted with Signal-subtle `<mark>`; user-facing error copy.
- **Build:** `npm run check`, `npm run build` and Playwright scenarios cover all 10 page types, every quiz type, search states, print media, light/dark, 1440/390/320 and reduced motion with zero console errors and zero broken links.

### 3. Print output — paper mode in tokens

- `tokens/tokens.css` gains a `@media print` block that re-points the same light/paper formulas (derived from the roots) for all themes. A dark-first product therefore prints dark ink on paper automatically instead of light text on a white page; no product-level print color hacks are needed.
- Page chrome hides in print; body padding resets; links print underlined/inherited; code wraps; headings avoid breaking after; the layout collapses to a single column.
- Print rules live in [layout.md](../foundations/layout.md) and [color.md](../foundations/color.md).

### 4. Dense A4 print artifacts (cheatsheets — explicit exception)

Exam cheatsheets are physical documents, not screens, and may carry rules the brand system cannot:

- **Page geometry** is physical millimetres: A4 210 × 297mm (landscape 297 × 210mm), 0 `@page` margin, exact multi-column presets.
- **Monochrome:** the sheet content keeps pure black/white/gray print values so photocopies and exam rules stay satisfied. This exception applies only inside the printed sheet; screen chrome (toolbar, status, preview surround) uses semantic tokens.
- **Mandated fonts:** a preset may override the three system families (SYSPR requires Courier New 10pt). The override is scoped to the sheet content via preset variables.
- **Preview:** paper is rendered white on the themed stage with a hairline border, not a drop shadow; print removes the border.
- **Overflow guard:** content overflow is detected live; the status band always reserves the height of the help + overflow message (larger on narrow screens) so revealing "Overflow erkannt" never shifts the sheet stack.
- **Tables/math:** Markdown tables are wrapped in `.table-wrap` (also in sheets), KaTeX gets print spacing rules; sheet headings explicitly stay ink-on-paper regardless of screen theme.

### 5. Math, tables & code copy in technical content

- **Math content:** KaTeX renders formulas as content and brings its own math font families; these are not a fourth UI family. Formulas inherit text color; display math scrolls horizontally on screen and breaks safely in print; nothing in math may overflow its column.
- **Tables:** the Markdown renderer wraps every table in `<div class="table-wrap">`; CSS makes it horizontally scrollable inside the prose column with hairline top/bottom rules. CSS alone cannot reliably wrap wide tables — the renderer must emit the wrapper.
- **Code copy control:** always visible (never opacity 0 / hover-only), 44px square icon-only button, Lucide `copy` / `check` at 15px, accessible name + title ("Code kopieren" → "Kopiert" / failure), fixed footprint, ghost/default states, extra pre right padding so text never sits under the control, omitted from print and cheatsheet sheets. Copy code lives in [interaction.md](../foundations/interaction.md) and [typography.md](../foundations/typography.md).

### 6. Assessment / quiz pattern

- **Selection is neutral:** selected answers use a neutral outline/inversion (not Signal), so multiple-choice answers do not create multiple accents.
- **One Signal action per state:** Start, reveal, check, next and retry-wrong are the single Signal button for their step; flipcard self-rating uses Default + Ghost (no bias toward "known").
- **Correctness is never color alone:** each correct/wrong option and the feedback callout carry status color + geometric glyph (circle success / square danger) + uppercase mono label ("Richtig" / "Falsch" / "Gewusst") + text. Feedback states the result, the correct answer when wrong, the explanation and a source link.
- **Motion:** progress and summary bars animate `transform: scaleX()` with `--ease-out`; never animate width. `.quiz-shell` reserves a minimum stage height so moving between questions does not jump the footer.
- **Summary:** score readout, bar, retry-wrong (Signal when wrong answers exist), restart and exits. Pattern lives in [userflow.md](../foundations/userflow.md) and [interaction.md](../foundations/interaction.md).

### 7. Search pattern

- States: prompt ("Suchbegriff eingeben."), loading ("Suchindex wird geladen…"), results count, no results ("Keine Treffer für …"), error ("Suchindex konnte nicht geladen werden. Lade die Seite neu und versuche es erneut.") — errors mention what happened and the next step, never dev-server details.
- `?q=` makes searches shareable/deep-linkable; the input is labelled; the status is a polite live region.
- Status and result region reserve min-height; result rows are hairline-separated list items (not cards) with mono module/kind metadata, sans title, muted snippet; match highlight is `<mark>` with `--accent-subtle` background, never warning/amber and never a solid Signal fill.
- Works in the static site with client-side index fetch; loading/error states are plain text labels.

### 8. Lifecycle metadata vs semantic status

- Lifecycle values (`scaffolded → draft → review → ready → archived`) and file/project availability (`gefunden` / `fehlt lokal`) are **metadata labels**, not semantic status. They render as quiet mono uppercase text with tone only — no pill, no background, no status hue — so a page is not a rainbow of colored chips.
- Semantic status colors (`--success`, `--warning`, `--danger`) stay reserved for real outcomes and errors, always with glyph + label + text (as in quiz feedback and warning callouts).

### 9. Localization & bilingual study content

- System principles are language-agnostic; products may be German (fhnw) while keeping English technical terms, layer names and source wording. Localize the **UI chrome** consistently; keep content in the exam/source language.
- German voice rules: nouns and sentence starts capitalize as German requires; button labels stay verb + object/infinitive ("Modul öffnen", "Quiz starten", "Falsche wiederholen"); use consistent address form; ellipsis is `…`; keep code, formulas and technical terms unchanged.
- Mono uppercase labels must be tested with umlauts/ß and long compounds; they wrap or shorten, never truncate silently. Dates/labels follow the product language.
- Layer terms (Module, Quizzes, Cheatsheets, Summary, Notes, Agent context) are shared vocabulary across UI, docs, search kinds and URLs.

### 10. Control targets, borders & theme defaults

- Borders count against measured control height: the segmented theme switch sizes its outer box to `control-height + 2 × hairline` so each inner button is a true 44px target. The reference site's segmented control is fixed the same way; check the interactive box, not the wrapper.
- Dark remains first (fhnw migrated from system-preference light to dark default). Both modes pass contrast; preference is stored and applied before paint; print always resolves to paper mode.
- Static sites: quiz/search dynamic areas define loading labels and `<noscript>` fallbacks; no layout shift when content arrives.

### 11. Version & registry

- Version **v0.7**; documentation registry gains this record (**24 documents**).
- fhnw adapter replaces the "where would fhnw's theme layer live?" open question; the apps adapter remains open. Beyond-screen templates, progressive enhancement of quizzes/search, and a shared notation/parser package remain open.

## Consequences

- The Mark designer feels like a dedicated single-purpose tool on desktop, uses the full canvas and inspector space, and still degrades to a calm stacked editor on small screens.
- fhnw.oliumbi is now a real, tested design.oliumbi product: tokens and fonts are wired in, the my-mark identity is live, all page types including quizzes, search, math and A4 cheatsheets work in dark/light, print, mobile and reduced motion.
- The system is broader and more honest: print mode, print artifact exceptions, math/tables, assessment and search patterns, lifecycle labels, localization, target sizing and stable state guidance are written down — and every exception is explicit rather than silent.
- Bugs found by the field test are fixed on both sides (e.g. print token mode in design.oliumbi; segmented control target sizing in design.oliumbi and fhnw; quiz progress animating transform only; cheatsheet heading colors and overflow shift).

## Field-test findings (resolved)

| Scenario | What broke / was missing | Resolution |
|---|---|---|
| Printing a dark-first page | tokens stayed dark → light text on paper | `@media print` paper token mode derived from roots |
| A4 cheatsheet in dark theme | site heading color leaked into sheet (`h2` invisible on white) | sheet headings explicitly ink; scope print-artifact CSS |
| Cheatsheet overflow banner | appearing note pushed the sheet stack 28px | reserved status band (`space-9/10 + space-5`), verified zero shift |
| Quiz progress | animated `width` (layout property) | transform `scaleX` with `--ease-out` |
| Multiple-choice selection | accent selection conflicted with one-Signal rule | neutral selection + one Signal action |
| Correct / wrong feedback | color-only option borders | status color + geometric glyph + mono label + text |
| Segmented control | inner buttons measured 42px despite 44px container | outer height = control-height + 2 × hairline (design site + fhnw) |
| Markdown tables on mobile | wide tables overflowed the page | renderer wraps tables; scroll container with hairlines |
| Code copy button | hover-only opacity 0, tiny, text label shifted | always-visible 44px Lucide icon button, fixed size, labels/aria |
| Search states | no reserved space; dev-server error copy; amber highlight | reserved status/results; user-facing copy; Signal-subtle `<mark>`; `?q` deep link |
| Lifecycle pills | five colored pill states without glyphs | mono metadata labels, no pills/hues; semantic status stays reserved |
| KaTeX | own fonts + print breaks | math content exception, overflow/print rules, verified no math overflow |
| German UI/copy | English-centric rules; mixed labels | localization rules in voice/naming/taste |
| fhnw initial baseline | blue GitHub-style theme, raw hex values, shadows, blur header, emoji toggle, 32px pill controls, no favicon | rebuilt on tokens, Geist/Newsreader, fhnw mark, solid topbar, Lucide, 44px targets, marks/favicon, tested flows |

## Open questions

| # | Question | Notes |
|---|---|---|
| A | Apps adapter | `apps` uses Tailwind v4 + TanStack/Base UI — how does the adapter look there? fhnw's vanilla adapter is now concrete. |
| B | Data visualization | Monochrome series + one Signal series? Charts, tables, sparklines. |
| C | Imagery & illustration | Photography treatment (duotone/halftone?), illustration rules. |
| D | Pattern documentation scope | Dialogs, tables, forms, toasts — how much pattern guidance belongs here vs. consuming projects? |
| E | Atmosphere in real screens | Pool positions & grain strength against Studio's login; print/halftone grain; large-panel performance. |
| F | Documentation experience | Search, print/PDF, versioning. |
| G | Beyond the screen | Slides and full A4 document templates beyond cheatsheets. |
| H | Notation tooling | A small shared parser/editor package so site, documentation, code and print share one implementation. |
| I | Progressive enhancement | Quizzes and search currently need JavaScript in the static site; no-JS fallbacks beyond the noscript note? |
| J | Icons & commands growth | Custom icons? Fourth notation command? Wordmark defaults for future products? |
