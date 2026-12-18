# Identity & marks

One tile, one fixed Signal module, one glyph per project. A family of tools, recognisable together at 16 pixels and distinct from each other at a glance — in the spirit of tool families, built from this system's own materials: ink, paper, one orange square.

- Assets: [`identity/marks/`](../../identity/marks/), index in [`identity/README.md`](../../identity/README.md)
- Live specimen: reference site → **07 / Identity**

## Construction

Every mark is a 32 × 32 tile on the same skeleton.

| Part | Rule |
|---|---|
| **Tile** | 32 × 32 units, corner radius 4 (`rx="4"` ≈ 1/8 of the side — the tile uses the control radius scale, not large rounding) |
| **Margin** | 6 units on every side |
| **Module field** | 2 × 2 modules, each 9 × 9 units, 2-unit gaps — origins `(6,6)`, `(17,6)`, `(6,17)`, `(17,17)` |
| **Signal module** | Bottom-right module `(17,17)` — always filled with Signal (`--signal`), never moved, resized, recolored, or removed |
| **Glyph** | The project's composition in the other three modules, in ink or paper only |

The tile behaves like an **inverse block** (see principle 04):

| Canvas | Tile | Glyph | Signal module |
|---|---|---|---|
| Dark (default) | paper `#f6f4f1` | ink `#0c0b0a` | Signal `#f75800` |
| Light | ink `#0c0b0a` | paper `#f6f4f1` | Signal `#f75800` |

The standalone SVGs in `identity/marks/` are the **light-canvas variant** (ink tile, paper glyph) — they work on light pages, browser tabs, and print. On dark surfaces use the adaptive inline markup below; tie the tile to `currentColor` (`--fg` context) and the glyph to `var(--bg)`.

## The family

| Mark | Project | Glyph — what it says |
|---|---|---|
| <img src="../../identity/marks/design.oliumbi.svg" width="44" height="44" alt="design.oliumbi mark"> | **design.oliumbi** | Three modules filled: the complete 2 × 2 grid, with Signal as the fourth module. The system itself — grid, structure, one signal. |
| <img src="../../identity/marks/apps.oliumbi.svg" width="44" height="44" alt="apps.oliumbi mark"> | **apps.oliumbi** | A header band across the top two modules and a pane below: a workspace / window. Studio and the suite of tools. |
| <img src="../../identity/marks/fhnw.oliumbi.svg" width="44" height="44" alt="fhnw.oliumbi mark"> | **fhnw.oliumbi** | A bold angular check drawn from the bottom-left to the top-right: learning, checks, progress. |

All three glyphs use only `--ink` and `--paper`; the only color in any mark is the Signal module.

## Adaptive inline mark

Use this markup wherever the mark sits on a themed surface. The tile takes `currentColor` (set the parent to `--fg`), the glyph takes `--bg`, and the Signal module keeps `--accent`.

```html
<svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true" style="color: var(--fg)">
  <rect width="32" height="32" rx="4" fill="currentColor"/>
  <g fill="var(--bg)">
    <rect x="6" y="6" width="9" height="9"/>
    <rect x="17" y="6" width="9" height="9"/>
    <rect x="6" y="17" width="9" height="9"/>
  </g>
  <rect x="17" y="17" width="9" height="9" fill="var(--accent)"/>
</svg>
```

Swap the three glyph rectangles for the project's composition. The Signal module stays identical in every mark.

## Wordmark & lockup

- **Wordmark:** the product name in Geist lowercase, weight 600, tight tracking, followed by `.oliumbi` in weight 400 at `--fg-muted` — no space before the dot.

  <img src="../../identity/marks/apps.oliumbi.svg" width="48" height="48" alt="" style="vertical-align: middle"> **apps**<span style="color: var(--fg-muted); font-weight: 400">.oliumbi</span>

- **Lockup:** mark on the left, wordmark on the right. Gap between mark and text ≈ 0.4 × tile size. Text size ≈ 0.625 × tile size (24px tile → 15px wordmark).
- **In UI chrome**, the lockup is a link back to the product's start. Pair it with a version or mode label if useful, never with a tagline.
- Product name is always lowercase, including at the start of a sentence when it is the official wordmark; in running prose, "design.oliumbi" is written as-is.

## Rules

- **Do** use the supplied SVGs or the same construction for new projects.
- **Do** keep the tile as an inverse block so it reads on both canvases.
- **Do** keep at least one module (≈ 28% of the tile) of clear space around the tile.
- **Do** use 16px as the digital minimum tile size; below that the glyph gets muddy. 8mm print minimum.
- **Don't** add colors, gradients, noise, shadows, outlines, or extra shapes to a mark.
- **Don't** move, resize, recolor, or omit the Signal module.
- **Don't** rotate, skew, or round the tile beyond `rx="4"`.
- **Don't** place the wordmark inside the tile or set it in uppercase, bold suffix, or a serif.
- **Don't** crop or straddle the glyph across module boundaries beyond the documented construction.

## Adding a project mark

1. Start from the 32 × 32 tile and keep the Signal module at `(17,17)`.
2. Compose a simple bold glyph in the other three modules (or across them). One idea: a structure, a letterform, a check, a quarter-arc, a stack.
3. Test at 16 px, 24 px, 32 px, 64 px, on both canvases. If it needs explanation to be seen, simplify it.
4. Export `identity/marks/<name>.oliumbi.svg` (ink tile, paper glyph), add it to [`identity/README.md`](../../identity/README.md) and to the table above.

## Open

- Relationship between mark glyphs and the UI icon language (see open questions in [ADR 0002](../decisions/0002-language-identity-and-derivation.md)).
- Single-color / embossed / print variants.
- Animated mark behavior (none planned — motion is for state, not logos).
