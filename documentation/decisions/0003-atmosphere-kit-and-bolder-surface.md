# 0003 · Atmosphere as token, mark kit & bolder surface

> **Amended by [0004](0004-grid-notation-color-tiles-wordmark-voices.md).** The 2 × 2 module kit and its eight options were replaced by the 4 × 4 coordinate grid and notation. The atmosphere decision stands unchanged.

- **Status:** Amended (originally accepted as v0.3; atmosphere decision remains in force)
- **Date:** 2026-12-18
- **Amends:** [0002 · Language, identity & token derivation](0002-language-identity-and-derivation.md) (atmosphere model, mark construction, layout/surface polish)
- **Supersedes:** —

## Context

Reviewing v0.2 in use surfaced three things to change:

- The atmosphere/noisy gradient was framed as an "exception" with three hand-tuned presets (`ember`, `dusk`, `tide`). It should be adopted into the token system like everything else: built from the Signal root, with one field instead of three. It should still bring playfulness and break the monotony, but through the tokens rather than beside them.
- The 2 × 2 module concept for marks worked, but three fixed glyphs built from four rectangles is too thin a system. The goal is a composable kit — a few simple shapes that combine into near-infinite distinct abstract geometric marks, always keeping one consistent orange shape and never immediately mirroring known logos.
- Overall consistency and boldness: doc-link labels, radius application and atmosphere wording drifted; the layout was calm to the point of timidity in the long middle sections.

## Decisions

1. **One atmosphere, built only from Signal.**
   - Removed the `ember` / `dusk` / `tide` presets and every hue rotation. The atmosphere has Signal's hue only.
   - Color tokens live in `tokens/tokens.css` under `Atmosphere`: `--atmosphere-base` (ink), `--atmosphere-core` / `--atmosphere-deep` / `--atmosphere-bright` / `--atmosphere-soft` (lightness/chroma variations on `--signal`), plus `--atmosphere-blur`, `--atmosphere-grain-opacity`, `--atmosphere-grid-alpha`. Non-color tuning is mirrored in `tokens/base.json`.
   - `tokens/atmosphere.css` is only the recipe: pool arrangement, blur, inline `feTurbulence` grain, optional 25% registration grid.
   - The atmosphere is always ink-based with paper text (an inverse block on light pages). Usage rules remain: static, one per view, scenery at thresholds/covers/empty states only, never behind body copy or on controls. Copy across documentation/site stops calling it an "exception".

2. **Mark kit instead of fixed glyphs.**
   - Tile, 2 × 2 module field and the fixed solid Signal module at `(17,17)` stay.
   - Each of the three free modules takes one option from a kit of eight: **full**, **half**, **block**, **arc**, **semi**, **triangle**, **line**, **empty**; six of them rotate in 90° steps. That is 26 states per module → 26³ = **17,576 marks**.
   - Kit tiles live in `identity/kit/`; marks in `identity/marks/`.
   - New family marks: `design.oliumbi` = full · arc 0 · full; `apps.oliumbi` = half 0 · half 2 · full; `fhnw.oliumbi` = half 1 · half 1 · full. The previous check mark and band/pane glyphs are retired.
   - Marks stay abstract: no letters, numbers, literal checks, arrows or familiar symbols.
   - The showcase Identity section gains a "Generate variant" lab that composes random kit variants live.

3. **Consistency & bolder layout.**
   - Section doc links use one grammar: `<Doc> →`.
   - Radius rule restated explicitly: lattice cells (inside 1px hairline grids) are structural and stay square; standalone cards/panels/overlays use `--radius-md`; controls use `--radius-sm`.
   - Bolder moves: the editorial interlude becomes a full-width inverse (paper/ink) block; principle rows lead with oversized numerals; section titles scale up to 4rem; the atmosphere specimen is one full-width panel instead of three tiles; the Identity section adds mark cards at 104px plus the kit and variant lab; footer wordmark is larger.
   - Version **v0.3**; docs registry now has 16 documents.

## Consequences

- Changing `--signal` now re-derives the atmosphere along with every accent and status color.
- Adding a project mark is a composition choice, not a new drawing; the kit math and rules are documented in [identity.md](../foundations/identity.md).
- The atmosphere's worst-case paper-on-pool contrast is ≈ 3.5:1 (large display text only); small text must use solid ink chips, never sit on the field.
- The Showcase has more visual drama; the docs reader stays quiet and reading-led.

## Open questions

| # | Question | Notes |
|---|---|---|
| A | Stack adapters | `apps` uses Tailwind v4 + TanStack/Base UI, `fhnw` is vanilla + markdown-it — where do their theme layers live? |
| B | Icon language | Line icons (stroke weight, base set) and how they relate to the mark kit geometry. |
| C | Data visualization | Monochrome series + one Signal series? Charts, tables, sparklines. |
| D | Imagery & illustration | Photography treatment (duotone/halftone?), illustration rules. |
| E | Pattern documentation scope | Dialogs, tables, forms, toasts — how much pattern guidance belongs here vs. consuming projects? |
| F | Atmosphere in real screens | Pool positions & grain strength against Studio's login; print/halftone grain; large-panel performance. |
| G | Docs experience | Search, print/PDF, versioning. v0.3 ships in-page TOC and mobile doc nav. |
| H | Beyond the screen | Slide, print and document templates that share the language. |
| I | Kit growth | Stay at eight options? Add shapes or a second tile size, or is 17,576 variants enough? |
