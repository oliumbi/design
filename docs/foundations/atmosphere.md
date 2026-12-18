# Atmosphere — noisy gradients

The one sanctioned exception to the flat monochrome surface. An **atmosphere field** is a soft field of Signal-derived color under grain, used as scenery at thresholds and moments: the scenery panel of a login, onboarding, an empty state, a cover.

It exists to break the monotony of exact surfaces — occasionally, never as default chrome.

- Recipe stylesheet: [`tokens/atmosphere.css`](../../tokens/atmosphere.css) (optional; plain CSS, no build)
- Live specimen: reference site → **02 / Color → Atmosphere**

## Rules

**Where it may appear**
- Full-height scenery panels beside a form (the canonical case: Studio's login).
- Hero/cover backdrops behind a short display statement.
- Empty states, celebration moments, document or slide covers.

**Where it never appears**
- Behind body copy, tables, forms, dense UI, code blocks.
- On buttons, inputs, navigation, badges, focus rings, or status callouts.
- More than once in the same view. An atmosphere field is scenery, not a signal — the Signal accent on actions keeps its meaning.
- Animated. No drifting pools, no parallax, no breathing gradients. The grain is static.
- With a second gradient language: no glossy linear gradients, no mesh stock images, no neon glows.

## Recipe

An atmosphere field has three layers, all CSS:

1. **Pools** — three or four large, soft radial gradients positioned around the edges of the box. Their hues are rotations of Signal in OKLCH (never extra hand-picked colors), scaled down in chroma and lightness so they sit on the ink base.
2. **Liquid blur** — the pools live on a pseudo-element inset by −35% with `filter: blur(90px) saturate(1.1)`. The bleed keeps the blur from fading at the box edges; `overflow: hidden` clips it and the container gets `isolation: isolate`.
3. **Grain** — a tiled inline SVG noise (`feTurbulence` with `baseFrequency=".7"`, two octaves, `stitchTiles="stitch"`), desaturated, contrast-expanded threefold through `feComponentTransfer`, alpha forced to 1, and overlaid via a second pseudo-element at `opacity: 0.03–0.06`. The grain dithers the blur into a tactile surface and hides banding.

Optional: a faint **registration grid** — 1px lines every 25% in `--paper` at 8% — ties the field back to the quiet grid.

```css
/* Structure (see tokens/atmosphere.css for the full, copyable recipe) */
.atmosphere {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background-color: var(--ink);
}
.atmosphere::before {           /* pools + blur */
  content: "";
  position: absolute;
  inset: -35%;
  z-index: -1;
  filter: blur(var(--atmosphere-blur)) saturate(1.1);
  background-image: var(--atmosphere-ember);
}
.atmosphere::after {            /* grain */
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: var(--atmosphere-grain-opacity);
  background-image: var(--atmosphere-noise);
  background-size: var(--atmosphere-noise-size);
}
```

`--atmosphere-ember`, `--atmosphere-dusk`, `--atmosphere-tide` are **compositions**, not design tokens: they are data lines that reference nothing outside the palette grammar. Add a preset only by rotating Signal's hue and tuning lightness/chroma — never by picking arbitrary RGB values.

## Presets (v0.2, provisional)

| Preset | Character | Hue rotations from Signal (≈ 40°) |
|---|---|---|
| **ember** | Warm sunset: Signal orange, ember red, rose, violet | 0° · −22° · −64° · −106° |
| **dusk** | Evening: rose, magenta, violet, deep indigo | −52° · −84° · −118° · −150° |
| **tide** | Cool: cyan, blue, indigo, magenta | +158° · +196° · +232° · +288° |

These are starting points, not final artwork. Refine them in real projects (Studio's login is the first proving ground) before freezing. The shipped pools are deliberately tuned darker than the v0.1 Studio presets so that large paper display text stays legible (≥ 3:1 worst case where a pool peaks; blur reduces the peak further).

## Content over a field

- Only short, large display text (sans, 600, tight tracking, ≥ 24px bold) in `--paper`, like a label or a one-word statement. No paragraphs, no small copy.
- Check contrast against the **lightest pool area directly behind the text**, not against the average: large display text needs at least 3:1 (WCAG AA large), and 4.5:1 is the target. If the treatment falls short, darken the pools or add a scrim layer from `--scrim` between scenery and text.
- No controls directly on the field. If a form or button must sit over scenery, put it on a solid `--bg` or `--surface` panel.

## Motion & performance

- Static. Atmosphere fields do not animate; they are unaffected by reduced-motion settings.
- The blurred pseudo-element is composited once. On large full-height panels consider keeping `--atmosphere-blur` moderate and avoiding layout shifts; if a project rasterizes the field for performance (as `apps` does for body grain), keep the same visual recipe.

## Open

- Preset pool positions and colors still need refinement against real screens.
- Light-canvas fields (paper base) — not yet specified.
- Whether print/slide versions should use a halftone grain instead of digital noise.
