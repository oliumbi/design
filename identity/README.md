# Identity

Marks for the `.oliumbi` family. Every mark is the same 32-unit tile on a **4 × 4 coordinate grid** (4.5-unit cells, 2-unit gutters, 4-unit margin) with a fixed **Signal square** at `x3–4, y3–4` (11 × 11 at `(17,17)`, always drawn last). The glyph is written in a three-letter notation — `sqr`, `tri`, `arc` — and rendered as one paper path.

## Marks

| File | Project | Notation | What it says |
|---|---|---|---|
| [`marks/design.oliumbi.svg`](marks/design.oliumbi.svg) | design.oliumbi | `tri 1-2,1-2 !bl` · `sqr 1,2` · `sqr 3,1` · `sqr 3,2` · `sqr 4,1-2` · `arc 1-2,3-4 !tr` | The whole grid in one mark — triangle, small square, loose cells, bar and a rounded corner |
| [`marks/apps.oliumbi.svg`](marks/apps.oliumbi.svg) | apps.oliumbi | `arc 1-2,1-2 !bl` · `sqr 3-4,1-2` · `sqr 1-2,3-4` | Three modules and one softened corner — a suite of tools |
| [`marks/fhnw.oliumbi.svg`](marks/fhnw.oliumbi.svg) | fhnw.oliumbi | `arc 1-2,1-2 !tl` · `sqr 3,2` · `sqr 3-4,1` · `tri 1-2,3-4 !br` | A rounded corner, stepped blocks and a cut turn — structure that turns |

## Notation

One command per line (or `;`-separated). `#` starts a comment (whole-line or trailing). `x1…x4` left → right, `y1…y4` top → bottom; cell starts are `4`, `10.5`, `17`, `23.5`; each cell is 4.5 × 4.5 with a 2-unit gutter.

| Command | Meaning | Example tile |
|---|---|---|
| `sqr x,y` | One square cell (4.5 × 4.5) | [`kit/sqr.svg`](kit/sqr.svg) — `sqr 1,1` |
| `sqr x1-x2,y1-y2` | Stretched square — a filled rectangle across any cell range, bridging gutters | `sqr 1-4,1` · `sqr 1,1-2` · `sqr 1-2,3-4` |
| `tri x1-x2,y1-y2 !corner` | Right triangle in an 11 × 11 region, ignoring one corner (`tl` `tr` `bl` `br`) | [`kit/tri.svg`](kit/tri.svg) — `tri 1-2,1-2 !br` |
| `arc x1-x2,y1-y2 !corner` | Quarter-disc in an 11 × 11 region, ignoring (rounding) one corner | [`kit/arc.svg`](kit/arc.svg) — `arc 1-2,1-2 !br` |

Single squares keep the 2-unit gutters; stretched `sqr` ranges bridge them into connected bars, blocks or full-width lines; `tri` and `arc` span the whole 11 × 11 region. All commands merge into one paper fill, and the Signal square (11 × 11 at `17,17`) is painted on top. 91 free-area base shapes: 51 rectangles (12 cells + 39 stretched) + 20 triangles + 20 arcs.

The SVGs are the **light-canvas variant** (ink tile, paper glyph). On dark surfaces use the adaptive inline markup or flip the tile to `--paper` and the glyph to `--ink`; Signal is always `--signal` (`#f75800` at `x17 y17 11×11`).

Try marks in the **Mark designer** tab of the reference site (`#/designer`) — live notation with `#` comments, 16-cell 4 × 4 overlay (12 free + 4 fixed Signal cells), presets, random generator, Copy SVG (disabled while errors exist) and notation deep links (`#/designer?notation=…`).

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
