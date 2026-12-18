# Identity

Marks for the `.oliumbi` family. Every mark is the same 32-unit tile with a fixed **Signal module** (solid orange square) in the bottom-right corner and a 2 × 2 module field. The three free modules are composed from a kit of eight simple options.

## Marks

| File | Project | Composition | Glyph |
|---|---|---|---|
| [`marks/design.oliumbi.svg`](marks/design.oliumbi.svg) | design.oliumbi | `full · arc 0 · full` | Two blocks and a quarter-disc — structure with one softened edge |
| [`marks/apps.oliumbi.svg`](marks/apps.oliumbi.svg) | apps.oliumbi | `half 0 · half 2 · full` | Two uprights over a base — a workspace / layout |
| [`marks/fhnw.oliumbi.svg`](marks/fhnw.oliumbi.svg) | fhnw.oliumbi | `half 1 · half 1 · full` | Two lines over a block — notes, summaries, checks |

## Kit

Each kit tile shows one option placed in the top-left module, with the fixed Signal module bottom-right.

| Option | Rotations | File |
|---|---|---|
| Full | 1 | [`kit/full.svg`](kit/full.svg) |
| Half (left bar) | 4 | [`kit/half.svg`](kit/half.svg) |
| Block (top-left quadrant) | 4 | [`kit/block.svg`](kit/block.svg) |
| Arc (quarter-disc, top-left anchored) | 4 | [`kit/arc.svg`](kit/arc.svg) |
| Semi (half-disc on the top edge) | 4 | [`kit/semi.svg`](kit/semi.svg) |
| Triangle (top-left half) | 4 | [`kit/triangle.svg`](kit/triangle.svg) |
| Line (left edge bar) | 4 | [`kit/line.svg`](kit/line.svg) |
| Empty | 1 | [`kit/empty.svg`](kit/empty.svg) |

Rotations turn the shape in 90° steps around its module center. Per module: 1 + 1 + 6 × 4 = 26 states → across three modules 26³ = **17,576 marks**.

The SVGs are the **light-canvas variant** (ink tile, paper glyph). On dark surfaces use the adaptive inline markup or flip the tile to `--paper` and the glyph to `--ink`; the Signal module is always `--signal`.

Rules, construction grid, lockups and clear space: [`docs/foundations/identity.md`](../docs/foundations/identity.md).
