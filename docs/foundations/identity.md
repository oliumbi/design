# Identity & marks

One tile, one fixed Signal square, one shared 4 × 4 grid and a tiny three-letter notation. A mark is **written, not drawn**: commands compose connected geometric shapes, so every project gets a distinct abstract logo while the family stays unmistakable. Build them live in the **Mark designer** tab (`#/designer`).

- Catalogue: [`identity/marks.json`](../../identity/marks.json) · marks: [`identity/marks/`](../../identity/marks/) · notation examples: [`identity/kit/`](../../identity/kit/) · index: [`identity/README.md`](../../identity/README.md)
- Export from this repo: `node scripts/marks.mjs list` / `node scripts/marks.mjs export <mark> --format <svg|inline|react|notation>`; another project calls the script by its relative path — no package or build step.
- Mark designer: reference site → **Mark designer** tab (`#/designer`) — notation deep-links as `#/designer?notation=…`

## The tile & grid

Every mark is a 32 × 32 tile on the same skeleton.

| Part | Rule |
|---|---|
| **Tile** | 32 × 32 units, corner radius 4 (`rx="4"` ≈ 1/8 of the side — the control radius scale, not large rounding). Behaves as an inverse block. |
| **Margin** | 4 units on every side |
| **Grid** | 4 × 4 cells of **4.5 × 4.5 units with 2-unit gutters**. Cell starts: `4`, `10.5`, `17`, `23.5` on both axes (`x1…x4` left → right, `y1…y4` top → bottom). Cell `(x, y)` spans `start(x) … start(x) + 4.5`. |
| **Signal** | Fixed, implied, never written: **cells `x3–4, y3–4`** merged into a solid **11 × 11 square at `(17,17)`** (bridging the gutter inside the region). Drawn last so it is always on top. Never moved, resized, recolored, or removed. |
| **Glyph** | Commands from the notation below, rendered in ink or paper only. Single squares keep the 2-unit gutters; stretched `sqr` ranges **bridge gutters** into bars and rectangles; `tri`/`arc` span the whole 11 × 11 two-by-two region. The 12 free cells form an L-shaped area; shapes may also tuck under the Signal square, which simply covers them. |

| Canvas | Tile | Glyph | Signal |
|---|---|---|---|
| Dark (default) | paper `#f6f4f1` | ink `#0c0b0a` | Signal `#f75800` |
| Light | ink `#0c0b0a` | paper `#f6f4f1` | Signal `#f75800` |

Standalone SVGs in `identity/` are the **light-canvas variant** (ink tile, paper glyph). On dark surfaces use the adaptive inline markup below.

## Notation — three commands, three letters each

A mark is a few lines of plain text. One command per line (or separated by `;`), `#` starts a comment (whole-line or trailing, to the end of the line). Shapes are filled paper and merged into one path, so neighbouring commands connect seamlessly when they share edges.

| Command | Meaning | Example |
|---|---|---|
| `sqr x,y` | One square cell (4.5 × 4.5) | `sqr 2,1` |
| `sqr x1-x2,y1-y2` | A **stretched square** — a filled rectangle across any cell range, bridging gutters; can be two, three or four cells long, or a full block | `sqr 1,1-2` · `sqr 1-4,1` · `sqr 1-2,3-4` |
| `tri x1-x2,y1-y2 !corner` | Right triangle in an 11 × 11 two-by-two region, **ignoring one corner** (`tl` · `tr` · `bl` · `br`) — cut off along the diagonal | `tri 1-2,1-2 !br` |
| `arc x1-x2,y1-y2 !corner` | Quarter-disc in an 11 × 11 two-by-two region, **ignoring (rounding off) one corner**; centred on the opposite corner | `arc 3-4,1-2 !br` |

- `!corner` always names the corner that is left out: `tri` cuts it diagonally, `arc` rounds it into a quarter-circle. Writing `!` is canonical; the parser also accepts `br`.
- **`sqr` does everything rectangular.** A single coordinate is one cell; adding a `-x2` and/or `-y2` stretches it across coordinates. There is no separate bar or half command — `sqr 1,1-2` is the old vertical bar, `sqr 1-4,1` a full-width line, `sqr 1-2,3-4` a square block.
- Single squares stay separated by the 2-unit gutters; stretched `sqr` ranges and `tri`/`arc` bridge them. Connection is always explicit.
- The rendered mark is always: **glyph path(s) in paper/ink → Signal square (11 × 11 at `17,17`) on top.**

### Corner tokens — `!tl`, `!tr`, `!bl`, `!br`

`tri` and `arc` span a 2 × 2 region built from four coordinates (`x1-x2,y1-y2`). Each corner token names the corner **left out** of that region — not the corner kept. Both regions ignore the physical corner box in one of two ways: `tri` cuts it off with a diagonal, `arc` rounds it off with a quarter-circle centred on the diagonally opposite corner.

| Token | Corner left out | `tri` — cut off diagonally | `arc` — rounded off (centre) |
|---|---|---|---|
| `!tl` | top-left | Triangle keeps top-right, bottom-right and bottom-left; the top-left is cut off | Quarter-disc centred on bottom-right; the top-left is rounded off |
| `!tr` | top-right | Triangle keeps top-left, bottom-right and bottom-left; the top-right is cut off | Quarter-disc centred on bottom-left; the top-right is rounded off |
| `!bl` | bottom-left | Triangle keeps top-left, top-right and bottom-right; the bottom-left is cut off | Quarter-disc centred on top-right; the bottom-left is rounded off |
| `!br` | bottom-right | Triangle keeps top-left, top-right and bottom-left; the bottom-right is cut off | Quarter-disc centred on top-left; the bottom-right is rounded off |

- Worked example: `tri 1-2,1-2 !br` is the triangle over the top-left, top-right and bottom-left corners of the top-left 2 × 2 region — the bottom-right corner is cut off. `arc 1-2,1-2 !br` is the quarter-disc centred on the top-left corner — the bottom-right corner is rounded off.
- Writing `!` is canonical; the parser also accepts the bare two letters (`tl`, `tr`, `bl`, `br`). Invalid corner tokens are reported with the accepted list.
- **91 free-area base shapes:** 51 rectangles (12 single squares + 39 stretched bars and blocks) + 20 triangles + 20 arcs. Compositions are effectively unbounded.

Notation examples, each rendered in the top-left of the grid (tiles in `identity/kit/`):

| Option | Tile | Example | Adds |
|---|---|---|---|
| **Sqr** | <img src="../../identity/kit/sqr.svg" width="28" height="28" alt="Sqr example"> | `sqr 1,1` | one cell; stretch with `sqr 1-4,1`, `sqr 1,1-2`, `sqr 1-2,1-2` |
| **Tri** | <img src="../../identity/kit/tri.svg" width="28" height="28" alt="Tri example"> | `tri 1-2,1-2 !br` | half of an 11 × 11 region |
| **Arc** | <img src="../../identity/kit/arc.svg" width="28" height="28" alt="Arc example"> | `arc 1-2,1-2 !br` | rounded corner of an 11 × 11 region |

## The family

<table>
  <thead><tr><th>Mark</th><th>Project</th><th>Notation</th><th>What it says</th></tr></thead>
  <tbody>
    <tr>
      <td><img src="../../identity/marks/design.oliumbi.svg" width="44" height="44" alt="design.oliumbi mark"></td>
      <td><strong>design.oliumbi</strong></td>
      <td class="notation-cell"><code>tri 1-2,1-2 !bl</code><br><code>sqr 1,2</code><br><code>sqr 3,1</code><br><code>sqr 3,2</code><br><code>sqr 4,1-2</code><br><code>arc 1-2,3-4 !tr</code></td>
      <td>The whole grid in one mark: a triangle, a small square, loose cells and a bar, a rounded corner. Written, not drawn.</td>
    </tr>
    <tr>
      <td><img src="../../identity/marks/apps.oliumbi.svg" width="44" height="44" alt="apps.oliumbi mark"></td>
      <td><strong>apps.oliumbi</strong></td>
      <td class="notation-cell"><code>arc 1-2,1-2 !bl</code><br><code>sqr 3-4,1-2</code><br><code>sqr 1-2,3-4</code></td>
      <td>Three modules and one softened corner: a suite of apps and shared tools, side by side.</td>
    </tr>
    <tr>
      <td><img src="../../identity/marks/fhnw.oliumbi.svg" width="44" height="44" alt="fhnw.oliumbi mark"></td>
      <td><strong>fhnw.oliumbi</strong></td>
      <td class="notation-cell"><code>arc 1-2,1-2 !tl</code><br><code>sqr 3,2</code><br><code>sqr 3-4,1</code><br><code>tri 1-2,3-4 !br</code></td>
      <td>A rounded corner, stepped blocks and a cut turn: structure that turns. The personal learning tool.</td>
    </tr>
    <tr>
      <td><img src="../../identity/marks/studio.oliumbi.svg" width="44" height="44" alt="studio.oliumbi mark"></td>
      <td><strong>studio.oliumbi</strong></td>
      <td class="notation-cell"><code>sqr 1,1-2</code><br><code>tri 1-2,3-4 !br</code><br><code>sqr 3-4,1</code><br><code>sqr 3,2</code></td>
      <td>A workspace: sidebar, header bar, content cell and a cut foot. The shared content and account administration app (draft).</td>
    </tr>
    <tr>
      <td><img src="../../identity/marks/oliumbi.svg" width="44" height="44" alt="oliumbi mark"></td>
      <td><strong>oliumbi</strong></td>
      <td class="notation-cell"><code>arc 3-4,1-2 !tr</code><br><code>sqr 1,1</code><br><code>arc 1-2,3-4 !bl</code></td>
      <td>The root: two arcs wrap the fixed Signal square around one square cell. The personal site at oliumbi.ch (draft).</td>
    </tr>
  </tbody>
</table>

All ready marks use only `--ink` and `--paper` for the glyph; the only color in any mark is the Signal square. Statuses in [`identity/marks.json`](../../identity/marks.json) are `final` (approved), `draft` (provisional but exportable) and `pending` (reserved identity, no notation yet). `design.oliumbi`, `apps.oliumbi` and `fhnw.oliumbi` are final; `studio.oliumbi` and `oliumbi` are draft marks adopted by the Studio app and the oliumbi.ch root site in v0.17. Pending entries remain supported in the catalogue for future identities. `apps.oliumbi` is the suite identity for apps and shared tools only.

## Catalogue & exports

[`identity/marks.json`](../../identity/marks.json) is the single source of truth for all family identities. Every entry has `id`, `name`, `status`, `pairing`, `role`, `notation`, `svg` and an optional `note`; pending entries carry `notation: null` and `svg: null`. Final and draft SVGs in `identity/marks/` are generated from notation and are never hand-edited.

Any project exports a mark straight from the instructions with the zero-dependency script — no shared package, installer or build step. From this repository run:

```sh
node scripts/marks.mjs list
node scripts/marks.mjs export design --format svg --out design.svg
node scripts/marks.mjs export fhnw --format react --component FhnwMark --out fhnw-mark.tsx
node scripts/marks.mjs export apps --format inline
node scripts/marks.mjs export fhnw --format notation
```

From a sibling project, call the script by its relative path (`node <path-to-design>/scripts/marks.mjs export …`). `--out <file>` writes relative to the current directory; without it the export prints to stdout. `--size <px>` sets the exported/default size and `--component <Name>` names the React component. Pending marks refuse export with a message naming what is missing.

| Format | Use it for | Output |
|---|---|---|
| `svg` | Static assets, favicons, print and light backgrounds | Standalone light-canvas SVG: ink tile `#0c0b0a`, paper glyph `#f6f4f1`, Signal square `#f75800`; 32px viewBox, default size 32 |
| `inline` | Adaptive mark on token-driven HTML surfaces | `<svg>` with tile `currentColor` (parent color `var(--fg)`), glyph `var(--bg)`, Signal `var(--accent)`; default size 24 |
| `react` | Adaptive mark in React/TSX projects | Typed `SVGProps<SVGSVGElement>` component with `size` prop (default 24), `aria-hidden="true"` default overridable via props; same adaptive tokens |
| `notation` | Source text for the Mark designer or review | Canonical notation with line breaks |

Token mapping for `inline` / `react`: the tile takes `currentColor`, so put the mark in a `--fg` colored slot (or pass a color); the glyph is `var(--bg)` (inverse cut-out); Signal is `var(--accent)`. Projects not on design tokens yet either use the standalone `svg` or substitute their local tokens for exactly those three values — never add colors or change the Signal square. On dark surfaces the adaptive mark is paper tile + ink glyph; standalone light-canvas SVGs are ink tile + paper glyph.

## Mark designer

The reference site gives the editor its own tab — **Mark designer** (`#/designer`) — beside Showcase and Documentation. On desktop it is a full-viewport, single-purpose workspace below the top bar built as **one connected surface**: a compact header, then one shell with a workspace bar (status, toggleable **Grid** overlay for the cell outlines, Family presets as a segmented switch), a 7/5 body (large preview stage + borderless first-class notation editor), and a flat reference strip (commands plus a 2 × 2 corner key explaining `!tl` top-left, `!tr` top-right, `!bl` bottom-left, `!br` bottom-right):

- Type notation directly in the editor field; whole-line and trailing `#` comments are allowed. Valid commands redraw immediately, invalid lines are reported inline with their line number.
- The parser feedback area always reserves its height but stays **invisible while valid** — no "No errors." text, border or background until an actual error appears, so showing an error never moves the preview, field, buttons or presets. Status labels keep a stable footprint; the copy button keeps its width when it changes to "Copied".
- **The 4 × 4 overlay has 16 buttons:** 12 free-cell buttons covering quarter-tile hit targets (≥ 44px at the 13rem minimum preview; the 4.5-unit cell outline is drawn inside by `::before`) plus 4 disabled Signal-region buttons (`x3–4, y3–4`, labelled fixed Signal square). A free cell reads “Add sqr x,y” (`aria-pressed="false"`); a single-square cell reads “Remove sqr x,y” (`aria-pressed="true"`) and removes it; a cell covered by a stretched/`tri`/`arc` shape has **no** `aria-pressed`, reads “Cell x, y is covered by another shape” and announces that state on click without editing. Single squares draw a dashed Signal outline, covered cells a dotted one.
- **Family presets in the workspace bar** load the design / apps / fhnw / studio / oliumbi marks; **Generate** composes a random valid mark from disjoint free-area shapes; **Copy SVG** copies a standalone SVG (ink tile, paper glyph, Signal square, Lucide copy → check). Copy SVG is **disabled while parse errors exist** and never copies partial SVG; clipboard failure is detected and announced. The standalone SVG uses the single root constants in `site/js/design-tokens.js`.
- **Persistence & deep links:** notation is saved in `localStorage` and reflected in the address as `#/designer?notation=…` (`history.replaceState`, malformed encoding handled safely). Plain `#/designer` restores stored notation or the default; a shared link reopens the same mark.
- Shapes can tuck under the Signal square; the square is always drawn last on top.
- The showcase Identity section keeps the family, the construction grid and a link to the Mark designer.
- On desktop the whole workspace fits one viewport without scrolling at typical heights; short windows scroll the page instead of compressing controls, and mobile stacks bar → stage → inspector → reference strip, with editor actions stacking full-width so nothing clips at 320px. The **Grid** toggle hides cell and occupancy outlines for a clean preview while cells remain clickable (hover/focus reveals the target); focus inside the tile uses `--focus-inverse`.

## Adaptive inline mark (design.oliumbi)

Use this markup wherever the mark sits on a themed surface: tile = `currentColor` (parent in `--fg`), glyph = `var(--bg)`, Signal = `var(--accent)`.

```html
<svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true" style="color: var(--fg)">
  <rect width="32" height="32" rx="4" fill="currentColor"/>
  <path fill="var(--bg)" d="M4 4 L15 4 L15 15Z M4 10.5H8.5V15H4Z M17 4H21.5V8.5H17Z M17 10.5H21.5V15H17Z M23.5 4H28V15H23.5Z M4 17A11 11 0 0 1 15 28L4 28Z"/>
  <rect x="17" y="17" width="11" height="11" fill="var(--accent)"/>
</svg>
```

Swap the `d` attribute for the project's rendered notation. The Signal square is identical in every mark.

## Wordmark & pairings

The wordmark is always two parts in **two different voices** from the system's three families: Geist (sans), Geist Mono, Newsreader (serif). Lowercase, no space before the dot, suffix in `--fg-muted`.

| Pairing | Product part | `.oliumbi` part | Default for |
|---|---|---|---|
| **Sans + Serif italic** | Geist 600 | Newsreader italic, weight 420 | **design.oliumbi** |
| **Sans + Mono** | Geist 600 | Geist Mono 400, slightly smaller | **apps.oliumbi**, **studio.oliumbi** |
| **Serif + Sans** | Newsreader 500 | Geist 400 | — |
| **Serif + Mono** | Newsreader 500 | Geist Mono 400 | **oliumbi** (root) |
| **Mono + Sans** | Geist Mono 600 | Geist 400 | — |
| **Mono + Serif italic** | Geist Mono 600 | Newsreader italic, weight 420 | **fhnw.oliumbi** |

**The root identity `oliumbi`** is the exception with only one part: the wordmark is the single lowercase word `oliumbi` in Newsreader 500, paired with Geist Mono for its labels; it carries no `.oliumbi` suffix. Pending identities choose their pairing when their identity is final.

- **Product chrome** uses the product's default pairing consistently. **Brand surfaces** (site footer, covers, slides, campaign headers) may use any of the six — even pick one at random per load. The showcase footer does exactly that.
- Never pair a voice with itself; never use more than two families in one wordmark; never uppercase, never bold the suffix, never add a space before the dot. The product part carries the weight.
- **Lockup:** mark on the left, wordmark on the right. Gap ≈ 0.4 × tile size; wordmark text size ≈ 0.625 × tile size (24px tile → 15px wordmark). In UI chrome the lockup links back to the product's start.

  <img src="../../identity/marks/apps.oliumbi.svg" width="44" height="44" alt="" style="vertical-align: middle"> **apps**<span style="color: var(--fg-muted); font-weight: 400; font-family: var(--font-mono); font-size: 0.9em">.oliumbi</span>

## Rules

- **Do** write marks with the notation or use the supplied SVGs.
- **Do** keep the Signal square at `x3–4, y3–4` untouched.
- **Do** keep the tile as an inverse block so it reads on both canvases.
- **Do** let the 2-unit gutters work: single `sqr` cells stay separate; stretch `sqr` (or use `tri`/`arc`) when shapes should connect across coordinates. Shapes may also tuck behind the Signal square.
- **Do** test every new mark at 16px, 24px, 32px, 64px on both canvases, and keep one module of clear space around the tile.
- **Do** use 16px as the digital minimum tile size, 8mm in print.
- **Don't** add colors, gradients, noise, shadows, outlines, or shapes outside the notation.
- **Don't** compose glyphs that read as letters, numbers, or well-known symbols (no literal checks, arrows, hearts, or monograms) — marks stay abstract geometric.
- **Don't** rotate, skew, or round the tile beyond `rx="4"`, and don't place the wordmark inside the tile.

## Adding a project mark

1. Collect the identity in [`identity/marks.json`](../../identity/marks.json) first: add a `pending` entry with id, name, role and note while the identity is not final; when it is ready, set `notation` and `status` (`draft` or `final`), choose its `pairing` and set `svg` to `identity/marks/<name>.svg` (or `oliumbi.svg` for the root identity).
2. Write 2–6 commands on the 4 × 4 grid in the **Mark designer** tab (`#/designer`), start from a preset or generate a variant, then refine with intent.
3. Check it at 16, 24, 32, and 64 px on both canvases. If it needs explanation to be seen, simplify it.
4. Make sure it does not read as a letter or familiar symbol, and that its silhouette differs from the existing marks.
5. Generate the committed SVG from the manifest — never hand-edit it: `node scripts/marks.mjs export <id> --format svg --out identity/marks/<name>.svg`. Add the row to [`identity/README.md`](../../identity/README.md) and the family table above, add its preset in `site/js/notation.js` when final, and run `npm run check`. The checks assert every SVG equals the notation render and that presets, docs and Showcase stay in sync.

## Open

- Whether the notation deserves a tiny shared parser/editor package used by web, print and generators; the repo already ships an importable pure parser plus a zero-dependency export script. The open piece is a shared package/editor, not the renderer itself.
- Whether the command set should grow beyond `sqr`, `tri`, `arc`.
- Relationship between the 4 × 4 grid and Lucide icons ([icons.md](icons.md)).
- Single-color / embossed / print variants; animated marks (none planned).
