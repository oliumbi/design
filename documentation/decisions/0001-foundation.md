# 0001 · Foundation

> **Amended by [0002](0002-language-identity-and-derivation.md).** Kept as the historical record of the v0.1 foundation. The working name, token mirror files, square-only rounding, absolute gradient ban, and HTML-only site were superseded.
>
> **Amended by [0010](0010-base-layer-screens-stable-docks-and-motion-vocabulary.md).** The signature vocabulary is open and documented; Rule draw and Block reveal are core moves alongside Step-in and Wipe reveal.

- **Status:** Amended (originally accepted as v0.1 foundation)
- **Date:** 2026-12-18
- **Deciders:** Oliver + AI (initial dialog)
- **Supersedes:** —

## Context

This repository starts from a blank slate to become a design system and template for future projects and for AI systems that work on them. The system is not meant to be a component library. It must be a shared reference: principles, tokens, patterns, and a visual reference site that lets a person and an AI talk about the same design language and produce consistent results.

Initial influences named: shadcn, IBM Carbon, Linear (interactions), Vercel (Geist), Cuberto. The target look: heavy Swiss grid / Bauhaus minimal angular, adapted to a calmer direction through dialog.

## Decisions

1. **Artifact = living spec + reference site.**
   The repo holds written principles (`documentation/`), machine-readable tokens (`tokens/*.json`), CSS custom properties (`tokens/tokens.css`), an AI contract (`AGENTS.md`), and a zero-build static reference site (`site/`). The site is the visual testbed and proof of the rules — it is not a component library.

2. **No stack assumption yet.**
   Tokens are framework-neutral JSON + CSS custom properties. Examples live only in the reference site (plain HTML/CSS/JS). Adapters (Tailwind v4 preset, React primitives, etc.) are open questions, not commitments.

3. **Palette = monochrome + one accent + reluctant status.**
   A warm-neutral ramp (OKLCH-generated) carries the UI. Dark mode is the primary canvas; light mode (paper) is an opt-in re-mapping of the same semantic tokens. One accent root, **Signal** `#f75800`, with derivatives derived only from it. Status hues (success, warning, danger) are tuned per mode and used only when clarity demands, always with glyph + label + text. Text on Signal is ink, never white.

4. **Grid = quiet grid.**
   A 12-column structural grid with fluid gutters/margins orders and aligns content. Generous whitespace is the default separator. The grid is not drawn on the surface; it may only appear when it is the content (tables) or in a deliberate inspection overlay (the site's Grid toggle). The task's initial "visible structure" lean was replaced in dialog.

5. **Typography = bold, simple fonts in two voices.**
   Geist (sans) + Geist Mono (mono) form the *interface voice*. Newsreader (serif) + Geist Mono form the *editorial voice*, used deliberately for essays, quotes, and long-form moments. Three self-hosted OFL variable fonts total.

6. **Motion = precise & quiet.**
   Linear-like speed: 90–480ms duration tokens, crisp `--ease-out` default, instant feedback. Two signature moves only: **Rule draw** and **Block reveal**. Inversion is the only depth effect. Reduced motion is mandatory.

7. **Tokens are hand-maintained in two forms.**
   `tokens/base.json` + `semantic.dark.json` + `semantic.light.json` (DTCG-inspired) and `tokens/tokens.css`. Until a build step exists, both must be changed in the same commit. A generator is an open question.

8. **Working name = "Raster", version 0.1.**
   Provisional. Chosen for the grid connotation; not yet checked for collisions or final.

## Consequences

- Every UI decision must map to a semantic token; missing tokens become proposals, not one-offs.
- Dark and light modes both work everywhere; any mode-specific hack in product code is a smell.
- No shadows, gradients, extra hues, rounded rectangles, or decorative motion without superseding this ADR.
- The reference site must stay in sync with tokens and docs — it is part of the spec.
- Fonts add ~330KB (woff2, latin) to a consuming project when all three families are used; projects that only need the interface voice can ship sans + mono (~53KB).

## Open questions (deliberately undecided)

| # | Question | Notes |
|---|---|---|
| A | Final name and brand mark | "Raster" is a codename. Mark direction: geometric grid/signal square. |
| B | Accent hue | `#f75800` is a proposal. It is isolated in `accent.500` + mode mappings and can be swapped after real use. |
| C | Build step | Generate `tokens.css` from JSON? Validate token sync in CI? Keep hand-maintained? |
| D | Stack adapters | Tailwind v4 theme, React primitives, Figma variables — which, when, and where do they live? |
| E | Icon language | Line icons at 1.5–2px stroke? Which base set? Custom geometric glyphs? |
| F | Data visualization | Monochrome series + one accent series? Chart primitives? |
| G | Content & imagery | Illustration/photography rules. Is there a duotone/halftone treatment? |
| H | Component pattern docs | How much pattern documentation (dialog, table, toast) belongs here vs. in consuming projects? |
| I | Light-mode status tuning | Verify status subtle pairs in real screens; current values pass AA on subtle surfaces. |
