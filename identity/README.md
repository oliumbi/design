# Identity

Marks for the `.oliumbi` family. Every mark is the same 32-unit tile on a **4 × 4 coordinate grid** (6-unit cells, 4-unit margin) with a fixed **Signal square** at `x3–4, y3–4` (12 × 12 at `(16,16)`, always drawn last). The glyph is written in a tiny notation and rendered as one paper path.

## Marks

| File | Project | Notation | What it says |
|---|---|---|---|
| [`marks/design.oliumbi.svg`](marks/design.oliumbi.svg) | design.oliumbi | `block 1-2,1-2` · `arc 3-4,1-2 !br` · `block 1-2,3-4` | Two blocks and a rounded corner — structure with one softened edge |
| [`marks/apps.oliumbi.svg`](marks/apps.oliumbi.svg) | apps.oliumbi | `half 1,1 1,2` · `half 4,1 4,2` · `block 1-2,3-4` | Two uprights over a base — a workspace / layout |
| [`marks/fhnw.oliumbi.svg`](marks/fhnw.oliumbi.svg) | fhnw.oliumbi | `block 1-4,1` · `block 1-2,3-4` | A full-width line above a block — notes, summaries, checks |

## Notation

One command per line (or `;`-separated). `#` starts a comment. `x1…x4` left → right, `y1…y4` top → bottom; cell `(x, y)` spans `4 + 6(x−1) … 4 + 6x`.

| Command | Meaning | Example tile |
|---|---|---|
| `block x,y` or `block x1-x2,y1-y2` | Filled rectangle of one cell or a coordinate range | [`kit/block.svg`](kit/block.svg) — `block 1,1` |
| `half x1,y1 x2,y2` | Two orthogonally adjacent coordinates as one domino | [`kit/half.svg`](kit/half.svg) — `half 1,1 2,1` |
| `tri x1-x2,y1-y2 !corner` | Right triangle in a 2 × 2 region, ignoring one corner (`tl` `tr` `bl` `br`) | [`kit/tri.svg`](kit/tri.svg) — `tri 1-2,1-2 !br` |
| `arc x1-x2,y1-y2 !corner` | Quarter-disc in a 2 × 2 region, ignoring (rounding) one corner | [`kit/arc.svg`](kit/arc.svg) — `arc 1-2,1-2 !br` |

All commands merge into one paper fill; the Signal square is then painted on top, so free shapes can touch and tuck behind it. 68 free-area base shapes (12 blocks, 16 halves, 20 triangles, 20 arcs) plus block ranges and combinations.

The SVGs are the **light-canvas variant** (ink tile, paper glyph). On dark surfaces use the adaptive inline markup or flip the tile to `--paper` and the glyph to `--ink`; Signal is always `--signal` (`#f75800` at `x16 y16 12×12`).

## Wordmark pairings

The wordmark is two parts in two different families — six pairings:

| Pairing | Product | `.oliumbi` | Default for |
|---|---|---|---|
| Sans + Serif italic | Geist 600 | Newsreader italic 420 | design.oliumbi |
| Sans + Mono | Geist 600 | Geist Mono 400 | apps.oliumbi |
| Serif + Sans | Newsreader 500 | Geist 400 | — |
| Serif + Mono | Newsreader 500 | Geist Mono 400 | — |
| Mono + Sans | Geist Mono 600 | Geist 400 | — |
| Mono + Serif italic | Geist Mono 600 | Newsreader italic 420 | fhnw.oliumbi |

Rules, construction, lockups and clear space: [`docs/foundations/identity.md`](../docs/foundations/identity.md).
