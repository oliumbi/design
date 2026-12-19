# 0013 · Reading measure, one global header & first-class feedback

- **Status:** Accepted
- **Date:** 2026-12-19
- **Amends:** [0012](0012-open-questions-resolved-fhnw-refinement-and-mark.md), [0011](0011-review-fixes-tokens-language-and-verification.md), [0010](0010-base-layer-screens-stable-docks-and-motion-vocabulary.md), [0009](0009-product-components-dark-products-and-study-flow.md)
- **Supersedes:** —

> **Amended by [0014](0014-breadcrumb-header-and-page-local-actions.md).** The global header becomes a stable 64px single-row breadcrumb bar with no tabs or header actions; `Print / PDF` moves into the cheatsheet meta strip and the module crumb no longer toggles an icon.

## Context

A review of the reference study product (`fhnw.oliumbi`) and the design Documentation found practical problems: reading columns felt too narrow at 31rem (in the study tool and in the docs); the module strip was a second header and the cheatsheet used a separate third header, splitting navigation; summary pages hid `On this page` in a collapsed disclosure and boxed code into the prose measure; Agent context was a raw wall of notes outside the navigation; quiz result feedback was a quiet paragraph below the options and review titles showed raw Markdown; home row hover transitions flickered; and the cheatsheet/meta flow had duplicate chrome.

## Decisions

1. **Reading measure 38rem.** `--layout-prose` and `--layout-measure` are **38rem** (608px at 16px Geist ≈ 80 average English characters, inside Butterick's 45–90). Text blocks cap at the measure; code blocks, tables and display math may use the full content column so learning material is not squeezed into the prose measure. `ch` remains forbidden for body measure. The design Documentation keeps its paragraphs at `--layout-measure`; fhnw's three-column reader pairs a summaries rail, a wider article column and a sticky `On this page` rail.
2. **One global header.** Module context (code + content-language title), shared tabs (`Overview`, `Summaries`, `Quizzes`, `Cheatsheet`, `Context`) and an optional page action (`Print / PDF` on cheatsheets) live in the single header on every module page. There is no second module strip and no separate cheatsheet header. On narrow screens module pages stack two compact rows (context row + tab row); tabs remain ≥44px targets and fit at 320px. `Cheatsheet` links directly to the sheet when a module has one. Active tabs use specific `aria-current` values.
3. **Summary reader & code blocks.** `On this page` is always presented: inline at narrow/medium widths, sticky right rail at ≥75rem. Code fences render as `--bg-subtle` blocks with hairline border, `--radius-md`, mono language label in a 44px head and the 44px Lucide copy/check control; inline code sits on subtle chips (headings drop the chip). Pager ends connect to module overview / practice quizzes.
4. **Context is first-class.** `/notes.html` renders as a structured `Context` overview: module summary, exam facts and exam focus beside an at-a-glance stats rail, followed by remaining notes sections as collapsed reference `<details>` (44px summaries, content-lang titles/bodies). The agent preamble is omitted. Content links stay module-relative.
5. **First-class quiz feedback.** After checking, the result is a status callout (`--success-subtle`/`--danger-subtle`, 2px status rule, glyph + mono label + title) with the correct answer when wrong, explanation and new-tab source link, placed before options for choice/order (after the revealed answer for flipcards). Inline code in prompts/options/feedback/review renders as chips; quiz code uses a lifted block; review titles render inline Markdown. Results return to the module quiz list (`Back to quizzes`), and the stable top action bar keeps its footprint.
6. **Instant home inversion & cheatsheet meta.** Home row inversion is instant (no background/color transition) so hover never flickers. Cheatsheets use the global header (`Print / PDF` Signal action) plus a compact meta strip (kicker, content title, reserved 1.75rem single-line desktop status that becomes wrapping on mobile).
7. **Verification & docs.** Version **v0.13**; documentation registry gains this record (**31 documents**). Checks cover the 38rem measure window, rendered characters, global header/tab targets, always-visible on-page contents, lifted code blocks, structured context and result callouts.

## Consequences

- Wider prose measure in both `design.oliumbi` Documentation and `fhnw.oliumbi` readers; code and tables keep more room in fhnw.
- One predictable navigation surface across all module screens; cheatsheets print without chrome.
- Agent notes remain the dense source while learners get an overview.
- References to 31rem in historical ADRs 0009–0012 remain the record of v0.11/v0.12; the current contract is 38rem.

## Open questions

- **Apps adapter** — deferred: apps uses Tailwind v4 + TanStack/Base UI; how the design.oliumbi adapter looks there stays open while fhnw's vanilla adapter is concrete.
- **Atmosphere in real screens** — revisit with the next product: pool positions and grain strength against Studio's login; print/halftone grain; large-panel performance.
- **Notation tooling** — deferred: a small shared parser and editor so code, documentation and print use one implementation of the notation.
