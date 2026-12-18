# Identity & marks

One tile, one fixed Signal shape, a small kit of simple shapes. A mark is not a single glyph — it is a composition from a shared kit, so every project gets a distinct abstract logo while the family stays unmistakable.

- Marks: [`identity/marks/`](../../identity/marks/), kit tiles: [`identity/kit/`](../../identity/kit/), index in [`identity/README.md`](../../identity/README.md)
- Live specimen + variant generator: reference site → **07 / Identity**

## The tile

Every mark is a 32 × 32 tile on the same skeleton.

| Part | Rule |
|---|---|
| **Tile** | 32 × 32 units, corner radius 4 (`rx="4"` ≈ 1/8 of the side — the control radius scale, not large rounding) |
| **Margin** | 6 units on every side |
| **Module field** | 2 × 2 modules, each 9 × 9 units, 2-unit gaps — origins `(6,6)`, `(17,6)`, `(6,17)`, `(17,17)` |
| **Signal module** | Bottom-right module `(17,17)` — always a solid Signal square, never moved, resized, recolored, or removed. It is the one constant orange shape in every mark. |
| **Glyph** | A composition of the other three modules from the kit below, in ink or paper only |

The tile behaves like an **inverse block**:

| Canvas | Tile | Glyph | Signal module |
|---|---|---|---|
| Dark (default) | paper `#f6f4f1` | ink `#0c0b0a` | Signal `#f75800` |
| Light | ink `#0c0b0a` | paper `#f6f4f1` | Signal `#f75800` |

The standalone SVGs in `identity/marks/` and `identity/kit/` are the **light-canvas variant** (ink tile, paper glyph). On dark surfaces use the adaptive inline markup below: tile tied to `currentColor`, glyph to `var(--bg)`, Signal module to `var(--accent)`.

## The kit

Each of the three free modules takes **one option** from the kit. Options marked with rotations can be turned in 90° steps inside their module (0°, 90°, 180°, 270°).

| Option | Tile | Rotations | What it adds |
|---|---|---|---|
| **Full** | <img src="../../identity/kit/full.svg" width="28" height="28" alt="Full"> | 1 | A solid 9 × 9 block |
| **Half** | <img src="../../identity/kit/half.svg" width="28" height="28" alt="Half"> | 4 | A 4.5 × 9 bar on one side: left, top, right, bottom |
| **Block** | <img src="../../identity/kit/block.svg" width="28" height="28" alt="Block"> | 4 | A 4.5 × 4.5 corner square in one quadrant |
| **Arc** | <img src="../../identity/kit/arc.svg" width="28" height="28" alt="Arc"> | 4 | A quarter-disc (radius 9) anchored at one corner |
| **Semi** | <img src="../../identity/kit/semi.svg" width="28" height="28" alt="Semi"> | 4 | A half-disc (radius 4.5) on one edge |
| **Triangle** | <img src="../../identity/kit/triangle.svg" width="28" height="28" alt="Triangle"> | 4 | A right triangle — half the module along the diagonal |
| **Line** | <img src="../../identity/kit/line.svg" width="28" height="28" alt="Line"> | 4 | A 2.5 × 9 bar on one edge |
| **Empty** | <img src="../../identity/kit/empty.svg" width="28" height="28" alt="Empty"> | 1 | Nothing — the gap is part of the composition |

**The math:** 1 + 1 + 6 × 4 = **26 states per module**. Three free modules → 26³ = **17,576 distinct marks** from eight simple options — before you ever touch the tile or the Signal module. Enough for a whole family of projects, and still visibly one language.

## The family (v0.3)

| Mark | Project | Composition | What it says |
|---|---|---|---|
| <img src="../../identity/marks/design.oliumbi.svg" width="44" height="44" alt="design.oliumbi mark"> | **design.oliumbi** | full · arc 0 · full | Two solid blocks and a quarter-disc: structure with one softened edge. The system itself — grid, curve, signal. |
| <img src="../../identity/marks/apps.oliumbi.svg" width="44" height="44" alt="apps.oliumbi mark"> | **apps.oliumbi** | half 0 · half 2 · full | Two uprights over a base: a layout, a workspace, a suite of tools. Studio and the oliumbi site. |
| <img src="../../identity/marks/fhnw.oliumbi.svg" width="44" height="44" alt="fhnw.oliumbi mark"> | **fhnw.oliumbi** | half 1 · half 1 · full | Two lines over a block: notes, summaries, checks. The personal learning tool. |

All three use only `--ink` and `--paper` for the glyph; the only color in any mark is the Signal module.

## Adaptive inline mark

Use this markup wherever the mark sits on a themed surface. The tile takes `currentColor` (set the parent to `--fg`), the glyph takes `var(--bg)`, and the Signal module keeps `var(--accent)`.

```html
<svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true" style="color: var(--fg)">
  <rect width="32" height="32" rx="4" fill="currentColor"/>
  <g fill="var(--bg)">
    <!-- design.oliumbi: full · arc 0 · full -->
    <rect x="6" y="6" width="9" height="9"/>
    <path d="M17 6 H26 A9 9 0 0 1 17 15 Z"/>
    <rect x="6" y="17" width="9" height="9"/>
  </g>
  <rect x="17" y="17" width="9" height="9" fill="var(--accent)"/>
</svg>
```

Swap the three glyph shapes for the project's kit composition. The Signal module stays identical in every mark.

## Wordmark & lockup

- **Wordmark:** the product name in Geist lowercase, weight 600, tight tracking, followed by `.oliumbi` in weight 400 at `--fg-muted` — no space before the dot.

  <img src="../../identity/marks/apps.oliumbi.svg" width="44" height="44" alt="" style="vertical-align: middle"> **apps**<span style="color: var(--fg-muted); font-weight: 400">.oliumbi</span>

- **Lockup:** mark on the left, wordmark on the right. Gap between mark and text ≈ 0.4 × tile size. Text size ≈ 0.625 × tile size (24px tile → 15px wordmark).
- **In UI chrome**, the lockup is a link back to the product's start. Pair it with a version or mode label if useful, never with a tagline.
- Product names are always lowercase, including at the start of a sentence when it is the official wordmark; in running prose, "design.oliumbi" is written as-is.

## Rules

- **Do** compose new marks from the kit or use the supplied SVGs.
- **Do** keep the tile as an inverse block so it reads on both canvases.
- **Do** keep the Signal module solid Signal and untouched.
- **Do** keep at least one module (≈ 28% of the tile) of clear space around the tile.
- **Do** use 16px as the digital minimum tile size; below that the glyph gets muddy. 8mm print minimum.
- **Do** test every new mark at 16px, 24px, 32px, 64px, on both canvases.
- **Don't** add colors, gradients, noise, shadows, outlines, strokes of a different color, or extra shapes beyond the kit.
- **Don't** compose glyphs that read as letters, numbers, or well-known symbols (no literal checks, arrows, hearts, or monograms) — marks stay abstract geometric.
- **Don't** rotate, skew, or round the tile beyond `rx="4"`.
- **Don't** place the wordmark inside the tile or set it in uppercase, bold suffix, or a serif.

## Adding a project mark

1. Start from the 32 × 32 tile and keep the Signal module at `(17,17)`.
2. Pick one option (+ rotation) for each of the three free modules. Try combinations with the **Generate variant** lab on the showcase Identity section, then refine one with intent.
3. Check it at 16, 24, 32, and 64 px on both canvases. If it needs explanation to be seen, simplify it.
4. Make sure it does not read as a letter or a familiar symbol, and that it differs in silhouette from the existing marks.
5. Export `identity/marks/<name>.oliumbi.svg` (ink tile, paper glyph), add it to [`identity/README.md`](../../identity/README.md) and to the family table above with its composition code.

## Open

- Whether the kit should grow (more shapes?) or stay at eight options with 4 rotations.
- Relationship between kit geometry and the UI icon language.
- Single-color / embossed / print variants.
- Animated mark behavior (none planned — motion is for state, not logos).
