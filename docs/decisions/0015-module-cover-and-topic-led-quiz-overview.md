# 0015 · Larger module cover & topic-led quiz overview

- **Status:** Accepted
- **Date:** 2026-12-19
- **Amends:** [0014](0014-breadcrumb-header-and-page-local-actions.md), [0013](0013-reading-measure-global-header-and-first-class-feedback.md), [0012](0012-open-questions-resolved-fhnw-refinement-and-mark.md), [0009](0009-product-components-dark-products-and-study-flow.md)
- **Supersedes:** —

> **Amended by [0016](0016-marks-catalogue-pending-identities-and-exports.md).** Marks and identities now live in the canonical `identity/marks.json` catalogue with pending entries and export instructions.

## Context

After the v0.14 breadcrumb header, the reference study hub still carried redundant descriptions: a module paragraph between the cover and overview, helper copy under the three section titles, a generic line in the cheatsheet card, and question-style labels in quiz cards. Quiz cards matter for showing question count and which summaries they cover; the cover is the bold moment and benefits from more presence. In the quiz workspace, the small 4px answer indicator in the left question navigator was easy to miss.

## Decisions

1. **Larger cover, no intro.** The module hub's contained atmosphere cover grows to `min-height: clamp(17rem, 32vw, 24rem)` on desktop (17rem mobile), with the code/term chip top-left and the display title anchored bottom-left. The module description under the cover is removed; the cover itself carries the presence.
2. **Quiet section titles.** The three overview section headers (Summaries, Quizzes, Cheatsheet) keep only index label, title and count. Helper descriptions under them are removed. The cheatsheet artifact card drops its generic description and keeps A4/page/duplex spec, title and `Open cheatsheet`; summary rows retain their descriptions.
3. **Quiz overview = count + topics.** Quiz cards drop the redundant question-style list (the types remain a validation and in-quiz concern). Each card shows question count, title, description and a `Topics` footer listing the covered summary pages, derived from each question's `source` and resolved to content-language summary titles. Content lists no question types on the hub.
4. **Larger answer indicators.** The question navigator status glyph (circle correct / square incorrect) doubles from `--space-1` (4px) to `--space-2` (8px) at the bottom of each 44px question button, keeping color + geometric shape + accessible label.
5. **Verification.** Version **v0.15**; registry gains this record (**33 documents**). Checks assert the larger cover, absence of intro/section/card descriptions, topic lists resolved to summary titles in content language, no question styles, and indicator glyphs ≥ 8px.

## Consequences

- Hub composition is calmer and more editorial: one big cover then direct section lists.
- Quiz cards summarize scope by coverage rather than mechanism.
- Navigator answer states are easier to scan at a glance.

## Open questions

- **Apps adapter** — deferred: apps uses Tailwind v4 + TanStack/Base UI; how the design.oliumbi adapter looks there stays open while fhnw's vanilla adapter is concrete.
- **Atmosphere in real screens** — revisit with the next product: pool positions and grain strength against Studio's login; print/halftone grain; large-panel performance.
- **Notation tooling** — deferred: a small shared parser and editor so code, documentation and print use one implementation of the notation.
