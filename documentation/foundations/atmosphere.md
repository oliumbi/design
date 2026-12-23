# Atmosphere

Atmosphere is the system's color field: a soft, grainy glow that brings **Signal** into the room. It is not a separate palette and not an exception — it is one field, built from one token, with its colors derived in OKLCH like everything else.

- Tokens: [`tokens/tokens.css`](../../tokens/tokens.css) → `Atmosphere` · [`tokens/base.json`](../../tokens/base.json) → `atmosphere`
- Recipe stylesheet: [`tokens/atmosphere.css`](../../tokens/atmosphere.css) (optional; plain CSS, no build)
- Live specimen: reference site → **02 / Color → Atmosphere**

## One field, one color

There are no presets and no second hue. Change `--signal` and the whole atmosphere follows.

| Token | Derivation | Role |
|---|---|---|
| `--atmosphere-base` | `--ink` | Field base — the atmosphere is always ink-based, in both modes |
| `--atmosphere-core` | signal `l − 0.02` | Main body of the glow, same hue and chroma as Signal |
| `--atmosphere-deep` | signal `l − 0.13, c × 0.95` | Deep ember corners |
| `--atmosphere-bright` | signal `l + 0.02, c × 0.72` | Warm mid-light pool |
| `--atmosphere-soft` | signal `l + 0.05, c × 0.42` | Quiet halo that keeps the field from banding |

Tuning tokens: `--atmosphere-blur` (80px), `--atmosphere-grain-opacity` (0.055), `--atmosphere-grid-alpha` (0.08).

All four pools keep Signal's hue and vary only lightness and chroma. They are defined in `tokens/tokens.css` and evaluated by the browser; `tokens/atmosphere.css` only arranges them, blurs them, and lays the grain and optional grid on top. The atmosphere is treated like any other token-built surface: no raw colors, no separate stylesheet values to sync.

## Recipe

An atmosphere field has three layers, all CSS:

1. **Pools** — four large radial gradients positioned around the edges, painted on a `::before` pseudo-element inset by `-35%` and blurred with `filter: blur(var(--atmosphere-blur)) saturate(1.15)`. The bleed hides the blur falloff at the edges; `overflow: hidden` clips it, and `isolation: isolate` keeps the negative layers inside the component. Each pool's alpha is applied with `color-mix(in oklab, var(--atmosphere-…) N%, transparent)`.
2. **Grain** — a tiled inline SVG noise (`feTurbulence`, `baseFrequency=".7"`, two octaves, `stitchTiles="stitch"`), desaturated, contrast-expanded threefold via `feComponentTransfer`, alpha forced to 1, overlaid on `::after` at `opacity: var(--atmosphere-grain-opacity)`. Grain dithers the blur into a tactile surface and prevents banding.
3. **Registration grid (optional)** — `<div class="atmosphere-grid">` draws 1px lines every 25% at `--atmosphere-grid-alpha`, tying the field back to the quiet grid.

```css
/* Structure — see tokens/atmosphere.css for the full recipe */
.atmosphere {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background-color: var(--atmosphere-base);
  color: var(--paper);
}
.atmosphere::before {           /* pools + blur */
  content: "";
  position: absolute;
  inset: -35%;
  z-index: -2;
  background-image: var(--atmosphere-field);
  filter: blur(var(--atmosphere-blur)) saturate(1.15);
}
.atmosphere::after {            /* grain */
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  opacity: var(--atmosphere-grain-opacity);
  background-image: var(--atmosphere-noise);
  background-size: 180px 180px;
}
```

The field is always **ink-based with paper text**, in dark and light mode alike. On a light page it reads as an inverse block; no light-canvas variant exists or is planned.

## Rules

**Where it may appear**
- Full-height scenery panels beside a form (the canonical case: Studio's login).
- Hero/cover backdrops behind a short display statement.
- Empty states, celebration moments, document or slide covers.

**Where it never appears**
- Behind body copy, tables, forms, dense UI, code blocks.
- On buttons, inputs, navigation, badges, focus rings, or status callouts. Controls that must sit over a field go on a solid `--bg` or `--surface` panel.
- More than once in the same view. The atmosphere is scenery, not a signal — the Signal accent on actions keeps its meaning.
- Animated. No drifting pools, no parallax, no breathing gradients; the grain is static.
- Combined with other gradient languages: no glossy linear gradients, no neon glows, no hand-picked extra hues.

## Content over a field

- Only short, large display text (sans, 600, tight tracking, ≥ 24px bold) in `--paper`, like a label or a one-word statement. No paragraphs, no small copy.
- Small labels sit in solid ink chips (`background: var(--ink); color: var(--paper)`), like the tag on the specimen.
- The four pools are tuned so paper display text keeps **≥ 3:1** contrast even over a pool's full strength (worst composite ≈ 3.5:1; blur lowers the peaks further). Check any custom placement against the lightest area behind the text; if a treatment falls short of 3:1, reduce pool alpha or add a scrim layer from `--scrim`. 4.5:1 is the target where the layout allows.
- Controls never sit directly on the field; put them on a solid `--surface` or `--bg` panel.

## Motion & performance

- Static. Atmosphere fields do not animate and are unaffected by reduced-motion settings.
- The blurred pseudo-element is composited once. On very large full-height panels, keep `--atmosphere-blur` moderate; if a project rasterizes the field for performance, keep the same tokens and visual result. Budgets and cost direction: [performance.md](performance.md).

## Open

- Pool positions and grain strength need refinement against real screens (Studio's login is the first proving ground).
- Print/slide grain: digital noise vs. a halftone pattern.
- Whether the atmosphere ever appears in a smaller inline form (for example a header strip) or stays a full scenery surface.
