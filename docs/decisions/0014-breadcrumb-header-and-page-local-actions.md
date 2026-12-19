# 0014 · Breadcrumb header & page-local actions

- **Status:** Accepted
- **Date:** 2026-12-19
- **Amends:** [0013](0013-reading-measure-global-header-and-first-class-feedback.md), [0012](0012-open-questions-resolved-fhnw-refinement-and-mark.md), [0011](0011-review-fixes-tokens-language-and-verification.md), [0009](0009-product-components-dark-products-and-study-flow.md)
- **Supersedes:** —

> **Amended by [0015](0015-module-cover-and-topic-led-quiz-overview.md).** The hub cover grows and loses its intro, section titles lose descriptions, quiz cards show counts and topics instead of question styles, and quiz navigator answer indicators are enlarged.

## Context

The v0.13 reference header put module context, a shared tab row and an optional page action (`Print / PDF`) in the same bar. Feedback showed three problems: the page-specific print button changed the header layout on cheatsheets; `Summaries` and `Quizzes` tabs only returned to anchors on the overview hub; and a conditional arrow icon was inserted before the module name on every non-overview page, shifting the header between routes. On mobile the header also grew to two rows while the product's single-row rhythm stayed simpler. The header should be stable: same structure, same geometry, no page-specific chrome.

## Decisions

1. **One stable 64px single-row header.** Every page (home, hub, summary, quiz, cheatsheet, context, 404) uses the same fixed 64px header at every width (`--header-h: var(--space-8)`). Left: brand mark/wordmark linking home, divider, then a breadcrumb `<nav aria-label="Breadcrumb">` ordered list:
   - the module hub link (`module-code` + content-lang module title) in identical markup on every module page — no conditional arrow or icon; the title is visible at ≥75rem and hidden below (code only);
   - an optional plain-text section crumb (`Summaries` or `Quizzes`);
   - the current page crumb (`aria-current="page"`): content-lang page title for summaries/quizzes, or the section name (`Overview`, `Cheatsheet`, `Context`). Below 40rem non-current section crumbs hide; the current crumb truncates with ellipsis; at ≤22rem the brand wordmark hides. Only the module link is interactive (44px target). Section names are plain text, not links back to overview anchors.
2. **No section tabs, no header actions.** Remove the `Overview / Summaries / Quizzes / Cheatsheet / Context` tab row, the second module strip and the header action slot. The hub Overview is the single index of summaries, quizzes, cheatsheet and context; the breadcrumb module link returns there. The cheatsheet's `Print / PDF` Signal action moves into the page-local **cheatsheet meta strip** (`.cheat-meta`), alongside the content title and the reserved 1.75rem help/overflow line — right-aligned on desktop, full-width on mobile. Page-specific actions never live in global chrome.
3. **Clearer flow from overview.** Summaries/quizzes no longer pretend to be top-level tabs that bounce to hub anchors. The hub lists every destination; summary pages keep their contextual rail, always-visible `On this page` and overview/practice pager fallbacks; quiz results return to the module quiz list; context and cheatsheet are reached from the hub.
4. **Verification.** Version **v0.14**; registry gains this record (**32 documents**). Browser checks compare header, brand and breadcrumb-module geometry across hub, summary, quiz, cheatsheet and context at 1440, 390 and 320px; assert no tabs, no header action, no conditional module icon, 64px header at all widths, and that print exists only inside the cheatsheet meta strip.

## Consequences

- Header geometry and visible chrome stay identical when moving between pages; nothing shifts or changes when a page needs a local action.
- Navigation has one consistent mental model: overview hub for sections, breadcrumb module link for returning, local rails/pagers for moving inside a section.
- The mobile header stays one compact row instead of two.
- v0.13's tab/action descriptions remain the historical record in ADR 0013; the current contract is the breadcrumb header with page-local actions.

## Open questions

- **Apps adapter** — deferred: apps uses Tailwind v4 + TanStack/Base UI; how the design.oliumbi adapter looks there stays open while fhnw's vanilla adapter is concrete.
- **Atmosphere in real screens** — revisit with the next product: pool positions and grain strength against Studio's login; print/halftone grain; large-panel performance.
- **Notation tooling** — deferred: a small shared parser and editor so code, documentation and print use one implementation of the notation.
