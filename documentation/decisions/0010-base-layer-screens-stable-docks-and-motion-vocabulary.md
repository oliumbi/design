# 0010 · Base-layer product screens, stable action docks, module atmosphere & motion playroom

> **Amended by [0011](0011-review-fixes-tokens-language-and-verification.md).** Motion content is visible at frame 0 (no load reveals, Rule draw uses `--duration-base`, ticks are transform/background only, specimens replay on click); inverse blocks use `--focus-inverse`; control boundaries use `--line-control`; measure is `31rem` not `ch`; documentation/Mark designer accessibility and checks are tightened.

- **Status:** Amended by [0011](0011-review-fixes-tokens-language-and-verification.md)
- **Date:** 2026-12-18
- **Amends:** [0009 · Product components, dark-only products, study flow & efficient print artifacts](0009-product-components-dark-products-and-study-flow.md)
- **Supersedes:** —

## Context

The v0.9 study flow worked, but the screen review found the surface and motion layer too timid in some places and too busy in others:

- task screens stacked tinted boxes, cards and raised panels where plain space, weight and hairlines would be calmer;
- the quiz grid left large desktop areas unused, while the primary button jumped between states and could scroll away in short windows;
- the home module picker was a plain two-column tile grid, the hub had no threshold moment, and layouts felt cramped;
- the design reference sidebar scrolled with a different scrollbar than the page because a component overrode the global chrome;
- the motion contract allowed only Rule draw and Block reveal, yet small, quick product animations (cover title, feedback, next step) clarified state changes. The system needs documented room to experiment without becoming busy.

## Decisions

### 1. Base layer first for task screens

Task and product screens are built directly on `--bg`: space, type weight and hairline rules carry the structure. Raised or tinted surfaces stay reserved for true overlays, menus, dialogs and standalone cards.

- no wrapper cards around rows, options, feedback, code blocks, callouts or pagers;
- inputs, choices and interactive controls keep a ≥ 3:1 boundary composite (`--fg-subtle` or stronger); status uses color + geometric glyph + mono label + text on a left rule, not a tinted card fill;
- the module index is a typographic index of full-width row links (code, display title, mono counts, arrow) with full-row inversion hover — no tile grid, hero, stats or search.

### 2. Full-width task grids and stable action docks

- The quiz workspace spans the full available width (up to `128rem`) on desktop and fills the viewport below the fixed shell. The content pane scrolls internally in short desktop windows while the action dock stays at the bottom; mobile keeps normal page scroll with a sticky dock.
- The action dock reserves a fixed minimum height, and its primary button keeps a stable minimum width and footprint. Selecting an option, checking an answer, showing feedback and advancing to the next question change only the content above the dock and never move the button.
- The home module index uses generous width and height per row instead of compressing six modules into equal cards.

### 3. Module atmosphere cover

A module hub opens with one `atmosphere` field (the unchanged recipe from `tokens/atmosphere.css`) as a cover: an ink chip with the module code/term, the module display title in `--paper`, caption-scale label, no controls on the field. One field per view, static, never animated. The picker, reader, quiz, cheatsheet and verification reference stay on the base layer. Products copy the recipe byte-identically from design tokens.

### 4. Motion playroom: an open, documented signature vocabulary

Motion stays token-bound (≤ 480ms), compositor-only (`transform`, `opacity`, `clip-path`, `color`, `background-color`, `border-color`), one signature move per element, and instant under reduced motion. The vocabulary is **open**, not limited to two:

- **Rule draw** — a 1–2px rule reveals left → right (`scaleX`), `--duration-base`.
- **Block reveal** — a block unveils in place (`clip-path: inset(0 0 100% 0 → 0)`), `--duration-slow` or `--duration-deliberate`.
- **Step-in** — `opacity 0→1` with a 6px rise, `--duration-fast`; used for advancing task steps or questions.
- **Wipe reveal** — horizontal `clip-path` sweep from the leading edge + fade, `--duration-fast`; used for feedback and status lines.

New named moves are encouraged when they clarify a state change; document purpose, duration token, properties and reduced-motion behavior in `motion.md` and `vocabulary.md` (and an ADR when brand-level).

### 5. One global scrollbar

Scrollbars are defined once globally from tokens: `--bg` track, square `--line-strong` thumb, hover `--fg-subtle`; the non-WebKit fallback stays global. Components and panes never set `scrollbar-width`, `scrollbar-color` or scrollbar pseudo-element overrides, so sidebars, panes and pages always match.

### 6. Documentation corrections

- **motion.md / taste.md / vocabulary.md / AGENTS.md:** open signature vocabulary, add **Step-in** and **Wipe reveal**, motion playroom guidance.
- **layout.md / interaction.md / AGENTS.md:** base-layer-first task screens, full-width workspace with **stable action dock**, typographic **module index**, module hub atmosphere cover, global scrollbar rule.
- **fhnw README / AGENTS / QUIZ:** align the reference implementation (base layer, full-width quiz and dock, atmosphere cover, motion, scrollbars).
- **Showcase:** motion section adds Step-in and Wipe reveal specimens; version v0.10.

### 7. Version & registry

- Version **v0.10**; documentation registry gains this record (**27 documents**).

## Consequences

- Task screens read calmer and give content more room; boundaries that must be found stay visible and accessible.
- The quiz action never jumps or leaves the viewport on desktop; short windows scroll content, not chrome.
- The module index earns attention through scale and row rhythm; only the module hub carries an atmosphere field.
- Sidebar and page scrollbars are identical everywhere.
- New motion can be proposed and shipped without rewriting the foundation, as long as it is named, brief, documented and reduced-motion safe.

## Open questions

- Should other tools adopt the stable action dock, or only step-based assessment workspaces?
- How many signature moves stay readable before the vocabulary needs pruning?
