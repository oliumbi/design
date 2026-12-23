# 0002 · Language, identity & token derivation

> **Amended by [0003](0003-atmosphere-kit-and-bolder-surface.md).** The three atmosphere presets, the fixed mark glyphs and the "gradient exception" framing were superseded. Kept as the record of v0.2.

- **Status:** Amended (originally accepted as v0.2)
- **Date:** 2026-12-18
- **Amends:** [0001 · Foundation](0001-foundation.md) (name, token model, rounding, gradients, docs delivery)
- **Supersedes:** —

## Context

After the v0.1 foundation was reviewed in use, several provisional decisions needed to move:

- The system should not carry a separate working name — it belongs to the `.oliumbi` family alongside `apps.oliumbi` and `fhnw.oliumbi`, with a logo language that scales to many projects.
- The system is broader than web UI: language, naming, typography, and space matter as much as visual surface.
- The orange accent was confirmed as the long-term choice.
- Square-only corners were too strict; a little rounding is valid, especially for controls.
- Tokens should be as few as possible: colors should reduce to ink, paper, and Signal roots and derive everything else in OKLCH.
- Noisy gradients already used in Studio's login are a wanted expressive device; they need rules and refinement rather than prohibition.
- The reference site should double as the documentation: Markdown stays the source, rendered inside the design.
- The first adopting projects are `apps.oliumbi` (Studio and the oliumbi site) and `fhnw.oliumbi` (a personal learning tool).

## Decisions

1. **Name = `design.oliumbi`.** "Raster" is retired. Products follow `<name>.oliumbi` (lowercase, one word); repositories keep the bare name. The naming grammar is a foundation ([naming.md](../foundations/naming.md)).

2. **Identity = modular tile family.** Every mark is a 32-unit tile (`rx="4"`) with a 2×2 module field; the bottom-right module is always the Signal module; the other three compose the project glyph. The tile behaves as an inverse block (paper tile on dark, ink tile on light). Wordmark: Geist 600 product + `.oliumbi` 400 muted. Initial marks: `design.oliumbi` (complete grid), `apps.oliumbi` (header band + pane), `fhnw.oliumbi` (angular check). See [identity.md](../foundations/identity.md).

3. **Scope = all design disciplines.** Principles now lead with **Essence first** (seven principles). Voice, naming, typography, and space are first-class foundations; web UI is the first medium, not the boundary.

4. **Color = three roots, everything derived in OKLCH.**
   - Roots: `--ink #0c0b0a`, `--paper #f6f4f1`, `--signal #f75800`.
   - `tokens/tokens.css` defines every semantic color as an OKLCH relative-color formula on those roots (lightness offset, chroma scale, hue rotation, alpha). Status hues are hue rotations of Signal (+114/115° success, +47° warning, −17/−19° danger).
   - Modes re-point the same semantic names. No fixed intermediate colors exist; `tokens/semantic.dark.json` and `semantic.light.json` are removed. No build step is introduced — the CSS is the runtime derivation.

5. **Rounding: a little is allowed.**
   - `--radius-none` (0): structural blocks, tiles, lattice grids, callouts, rules.
   - `--radius-sm` (4px / 0.25rem): controls — buttons, inputs, tags, small chips.
   - `--radius-md` (8px / 0.5rem): cards, panels, popovers, dialogs, media.
   - `--radius-full`: circles only, never pills.
   - Shadows, glass, and glossy gradients remain forbidden.

6. **Atmosphere fields are the sanctioned exception.** Noisy gradients (Signal-derived radial pools + blur + `feTurbulence` grain + optional faint registration grid) are allowed as static scenery at threshold moments, at most once per view, never behind body copy or on controls. Rules and the optional recipe stylesheet live in [atmosphere.md](../foundations/atmosphere.md) and `tokens/atmosphere.css`. Presets (`ember`, `dusk`, `tide`) are provisional compositions.

7. **Showcase = documentation.** Markdown remains the single source (`README.md`, `documentation/**/*.md`, `AGENTS.md`). The reference site renders the same files in-design through hash routes (`#/docs/<id>`) using a vendored Markdown parser; the top bar switches between **Showcase** and **Docs**; every showcase section links to its document. No content is duplicated into HTML.

8. **Version 0.2.**

## Consequences

- Changing `--signal` re-derives hover, text, subtle, focus, selection, and all status colors. Changing `--ink` / `--paper` re-derives every neutral and both modes.
- Contrast must be re-verified whenever a root or formula changes; the reference site computes ratios live in both modes.
- New colors are proposed as formulas, not hex values.
- The system has no build pipeline; docs are fetched at runtime and require serving the repo over HTTP (`npx serve .`).
- The mark system has a fixed invariant (Signal module) that every future project mark must respect.
- Atmosphere presets are explicitly unfinished and must be refined against real screens.

## Open questions

| # | Question | Notes |
|---|---|---|
| A | Stack adapters | `apps` uses Tailwind v4 + TanStack/Base UI, `fhnw` is vanilla + markdown-it — where do their theme layers live? |
| B | Icon language | Line icons (stroke weight, base set) and how they relate to the geometric mark modules. |
| C | Data visualization | Monochrome series + one Signal series? Charts, tables, sparklines. |
| D | Imagery & illustration | Photography treatment (duotone/halftone?), illustration rules. |
| E | Pattern documentation scope | Dialogs, tables, forms, toasts — how much pattern guidance belongs here vs. consuming projects? |
| F | Atmosphere refinement | Pool positions/presets, light-canvas fields, print/halftone grain, performance on large panels. |
| G | Docs experience | Search, print/PDF, per-page table of contents (v0.2 ships a simple in-page TOC), versioning. |
| H | Beyond the screen | Slide, print, and document templates that share the language. |
| I | More project marks | How tightly should new glyphs stay within the three-module field? |
