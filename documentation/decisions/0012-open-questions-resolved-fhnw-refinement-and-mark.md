# 0012 · Open questions resolved, fhnw refinement & new fhnw.oliumbi mark

- **Status:** Accepted
- **Date:** 2026-12-19
- **Amends:** [0011 · Review fixes](0011-review-fixes-tokens-language-and-verification.md), [0010 · Base-layer product screens](0010-base-layer-screens-stable-docks-and-motion-vocabulary.md), [0006 · Notation v2](0006-notation-v2-mark-designer-documentation-rework-and-icons.md)
- **Supersedes:** —

> **Amended by [0013](0013-reading-measure-global-header-and-first-class-feedback.md).** Reading measure widens to 38rem; one global header replaces the module strip and separate cheatsheet header; summaries keep `On this page` always visible, code blocks become lifted with language labels, `Context` becomes a structured overview, quiz result feedback becomes a first-class callout and the cheatsheet uses a compact meta strip.

## Context

The v0.11 review left fourteen open questions. They have now been answered, three remaining deferred. At the same time a design pass on the reference study product (`fhnw.oliumbi`) found practical problems in the hub overview, navigation, quiz and cheatsheet flow, and a new mark notation for `fhnw.oliumbi` was supplied.

## Decisions

### 1. Open questions resolved

- **Data visualization:** monochrome series plus **one Signal-highlighted series or key point**; status colors only for real status. Charts, tables and sparklines follow this rule.
- **Imagery & illustration:** ink/paper **duotone or halftone** treatment for photography; illustrations stay in the flat ink/paper geometric language. No glossy color photography by default.
- **Pattern documentation scope:** **principles only** — dialogs, tables, forms and toasts are guided by foundations and taste, not a full pattern library.
- **Documentation search, print and versioning:** **dropped** from scope.
- **Slides & A4 templates:** **dropped**; guidance stays, but no deck or A4 document templates beyond the cheatsheet artifact ship.
- **Progressive enhancement:** decided per product; a personal tool may assume JavaScript (fhnw does). No system-wide no-JS mandate.
- **Shared study components:** stay **local to fhnw**; extract only when a second learning product exists.
- **Dark-only boundary:** any product may commit to always dark by explicit decision recorded in its ADR/README; no category restriction.
- **Icons & command growth:** hold the current set — Lucide only, no custom icons, no fourth mark command, existing wordmark defaults until a new product needs one.
- **Stable step action:** keep the pattern **local to fhnw** (now a top action bar, below). It is not a general system requirement.
- **Signature vocabulary:** **open-ended**, no cap; document each new move with purpose, duration, properties and reduced-motion behavior.
- **Still open:** Apps adapter (deferred), Atmosphere in real screens (revisit with next product), Notation tooling (deferred).

### 2. fhnw.oliumbi refinement

- **Home:** row content keeps inset horizontal padding so full-row inversion never touches text.
- **Module hub:** the atmosphere cover becomes a **contained panel** inside the wrap (`--radius-md`), not a full-bleed band, followed by the module introduction. The hub is a 01/02/03 grid with sticky section headers and differentiated content:
  - **Summaries** — editorial numbered rows with title and description;
  - **Quizzes** — two-column practice cards with question count, question types and description;
  - **Cheatsheet** — one standalone artifact card with A4 format, page count, duplex spec and an Open action.
- **Navigation:** the same module strip (`Summaries`, `Quizzes`, `Cheatsheet`) appears on hub, summary, quiz and notes pages; every tab targets its section on the module hub. The cheatsheet viewer has its own compact single-row header instead of a full site header.
- **Quiz workspace:** the primary step action moves from a bottom dock to a **stable top action bar** — question meta left, primary action right with a fixed 15rem × 44px footprint, content scrolling below. On mobile the bar stacks full-width above the question and sticks under the fixed top bar; page scroll is normal. Results use the same bar for the primary action. Only `.quiz-content` runs `step-in`.
- **Cheatsheet viewer:** compact 64px single-row header on desktop (brand/home, module back link to the hub Cheatsheet section, title with `1.75rem` reserved meta/status line, `Print / PDF`); two compact rows on mobile. The 96px status band is retired.

### 3. New fhnw.oliumbi mark

`fhnw.oliumbi` is re-composed in notation v2:

`arc 1-2,1-2 !tl` · `sqr 3,2` · `sqr 3-4,1` · `tri 1-2,3-4 !br`

Glyph path: `M15 4A11 11 0 0 0 4 15L15 15ZM17 10.5H21.5V15H17ZM17 4H28V8.5H17ZM4 17 L15 17 L4 28Z`. Signal stays fixed at `x3–4, y3–4` on `(17,17) 11×11`. Update `identity/marks/fhnw.oliumbi.svg`, notation preset, identity documentation/README, Showcase mark card, and the fhnw favicon/templates/chrome.

### 4. Version & registry

- Version **v0.12**; documentation registry gains this record (**30 documents**). The v0.11 record stays as the historical review record; its open questions are closed here.

## Consequences

- The spec's open list shrinks to three explicitly deferred topics; README, Showcase and this record share that canonical list.
- Data, imagery and scope decisions are written down instead of being re-litigated.
- The fhnw reference product reads as one coherent system: differentiated hub, consistent module navigation, stable top action bar, compact cheatsheet header.
- The family mark set carries the new fhnw composition across design and product repositories.

## Open questions

- **Apps adapter** — deferred: apps uses Tailwind v4 + TanStack/Base UI; how the design.oliumbi adapter looks there stays open while fhnw's vanilla adapter is concrete.
- **Atmosphere in real screens** — revisit with the next product: pool positions and grain strength against Studio's login; print/halftone grain; large-panel performance.
- **Notation tooling** — deferred: a small shared parser and editor so code, documentation and print use one implementation of the notation.
