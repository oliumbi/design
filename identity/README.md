# Identity

Marks for the oliumbi family. The canonical catalogue is [`marks.json`](marks.json) — every project identity, final or still pending, is collected there with its status, notation, role and SVG path. The SVGs in `marks/` are generated exports of final/draft notations; never hand-edit them.

Every mark is the same 32-unit tile on a **4 × 4 coordinate grid** (4.5-unit cells, 2-unit gutters, 4-unit margin) with a fixed **Signal square** at `x3–4, y3–4` (11 × 11 at `(17,17)`, always drawn last). The glyph is written in a three-letter notation — `sqr`, `tri`, `arc` — and rendered as one paper path.

## Marks

| Entry | Project | Status | Notation | What it says |
|---|---|---|---|---|
| [`design.oliumbi.svg`](marks/design.oliumbi.svg) | design.oliumbi | final | `tri 1-2,1-2 !bl` · `sqr 1,2` · `sqr 3,1` · `sqr 3,2` · `sqr 4,1-2` · `arc 1-2,3-4 !tr` | The whole grid in one mark — triangle, small square, loose cells, bar and a rounded corner |
| [`apps.oliumbi.svg`](marks/apps.oliumbi.svg) | apps.oliumbi | final | `arc 1-2,1-2 !bl` · `sqr 3-4,1-2` · `sqr 1-2,3-4` | A suite of apps and shared tools — three modules and one softened corner |
| [`fhnw.oliumbi.svg`](marks/fhnw.oliumbi.svg) | fhnw.oliumbi | final | `arc 1-2,1-2 !tl` · `sqr 3,2` · `sqr 3-4,1` · `tri 1-2,3-4 !br` | A rounded corner, stepped blocks and a cut turn — structure that turns |
| [`studio.oliumbi.svg`](marks/studio.oliumbi.svg) | studio.oliumbi | draft | `sqr 1,1-2` · `tri 1-2,3-4 !br` · `sqr 3-4,1` · `sqr 3,2` | A workspace — sidebar, header bar, content cell and a cut foot. The shared content and account administration app |
| [`oliumbi.svg`](marks/oliumbi.svg) | oliumbi | draft | `arc 3-4,1-2 !tr` · `sqr 1,1` · `arc 1-2,3-4 !bl` | The root — two arcs wrap the fixed Signal square around one square cell. The personal site at oliumbi.ch |

`status` is `final` (approved), `draft` (provisional but exportable) or `pending` (reserved; no notation yet, export refused). `apps.oliumbi` remains the suite identity only; `studio.oliumbi` and `oliumbi` are their own marks, drafted together with their adoption in apps (v0.17).

## Catalogue & exports

`identity/marks.json` is the single source of truth. Any project can read or export a mark from the instructions without adding a package or build step:

```sh
node scripts/marks.mjs list
node scripts/marks.mjs export design --format svg --out design.svg
node scripts/marks.mjs export fhnw --format react --component FhnwMark --out fhnw-mark.tsx
node scripts/marks.mjs export apps --format inline
node scripts/marks.mjs export fhnw --format notation
```

- `svg` — standalone light-canvas SVG (ink tile, paper glyph, Signal square); default 32px, `--size` overrides. Use for static assets, favicons, print and light backgrounds.
- `inline` — adaptive `<svg>` markup: tile `currentColor` (parent `--fg`), glyph `var(--bg)`, Signal `var(--accent)`. Use on design.oliumbi token surfaces; default 24px.
- `react` — typed TSX component with a `size` prop (default 24) using the same adaptive tokens; pass `aria-label`/`role` through props when the mark is standalone.
- `notation` — canonical notation source.
- `--out <file>` writes the export relative to the current project; without it the result prints to stdout. Pending marks refuse to export. From another repository, call the script by its path, e.g. `node ../design/scripts/marks.mjs export ...` (adjust relative depth).

Full rules, token mapping and format guidance: [`documentation/foundations/identity.md`](../documentation/foundations/identity.md#catalogue-exports). When a mark becomes final, update `identity/marks.json`, regenerate its SVG with `--format svg --out identity/marks/<name>.svg`, and run `npm run check`.

## Notation

One command per line (or `;`-separated). `#` starts a comment (whole-line or trailing). `x1…x4` left → right, `y1…y4` top → bottom; cell starts are `4`, `10.5`, `17`, `23.5`; each cell is 4.5 × 4.5 with a 2-unit gutter.

| Command | Meaning | Example tile |
|---|---|---|
| `sqr x,y` | One square cell (4.5 × 4.5) | [`kit/sqr.svg`](kit/sqr.svg) — `sqr 1,1` |
| `sqr x1-x2,y1-y2` | Stretched square — a filled rectangle across any cell range, bridging gutters | `sqr 1-4,1` · `sqr 1,1-2` · `sqr 1-2,3-4` |
| `tri x1-x2,y1-y2 !corner` | Right triangle in an 11 × 11 region, ignoring one corner (`tl` `tr` `bl` `br`) | [`kit/tri.svg`](kit/tri.svg) — `tri 1-2,1-2 !br` |
| `arc x1-x2,y1-y2 !corner` | Quarter-disc in an 11 × 11 region, ignoring (rounding) one corner | [`kit/arc.svg`](kit/arc.svg) — `arc 1-2,1-2 !br` |

Single squares keep the 2-unit gutters; stretched `sqr` ranges bridge them into connected bars, blocks or full-width lines; `tri` and `arc` span the whole 11 × 11 region. All commands merge into one paper fill, and the Signal square (11 × 11 at `17,17`) is painted on top. 91 free-area base shapes: 51 rectangles (12 cells + 39 stretched) + 20 triangles + 20 arcs.

The SVGs are the **light-canvas variant** (ink tile, paper glyph). On token-driven surfaces use `inline` / `react` adaptively (tile `currentColor` under `--fg`, glyph `--bg`, Signal `--accent`); Signal is always `#f75800` at `x17 y17 11×11` in standalone exports.

Try marks in the **Mark designer** tab of the reference site (`#/designer`) — live notation with `#` comments, 16-cell 4 × 4 overlay (12 free + 4 fixed Signal cells), presets, random generator, Copy SVG (disabled while errors exist) and notation deep links (`#/designer?notation=…`).

## Wordmark pairings

The wordmark is two parts in two different families — six pairings:

| Pairing | Product | `.oliumbi` | Default for |
|---|---|---|---|
| Sans + Serif italic | Geist 600 | Newsreader italic 420 | design.oliumbi |
| Sans + Mono | Geist 600 | Geist Mono 400 | apps.oliumbi, studio.oliumbi |
| Serif + Sans | Newsreader 500 | Geist 400 | — |
| Serif + Mono | Newsreader 500 | Geist Mono 400 | oliumbi (root: one-word serif `oliumbi`, no suffix) |
| Mono + Sans | Geist Mono 600 | Geist 400 | — |
| Mono + Serif italic | Geist Mono 600 | Newsreader italic 420 | fhnw.oliumbi |

`oliumbi` is the root identity: its wordmark is the single word `oliumbi` in Newsreader 500 with Geist Mono labels, and it carries no `.oliumbi` suffix. Pending identities choose their wordmark pairing when their identity is final. Rules, construction, lockups and clear space: [`documentation/foundations/identity.md`](../documentation/foundations/identity.md).
