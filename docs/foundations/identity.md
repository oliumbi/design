# Identity & marks

One tile, one fixed Signal square, one shared 4 × 4 grid and a tiny notation. A mark is **written, not drawn**: a few commands compose connected geometric shapes, so every project can have a distinct abstract logo while the family stays unmistakable.

- Marks: [`identity/marks/`](../../identity/marks/) · notation examples: [`identity/kit/`](../../identity/kit/) · index: [`identity/README.md`](../../identity/README.md)
- Live specimen + variant generator: reference site → **07 / Identity**

## The tile & grid

Every mark is a 32 × 32 tile on the same skeleton.

| Part | Rule |
|---|---|
| **Tile** | 32 × 32 units, corner radius 4 (`rx="4"` ≈ 1/8 of the side — the control radius scale, not large rounding). Behaves as an inverse block. |
| **Margin** | 4 units on every side |
| **Grid** | 4 × 4 cells, 6 × 6 units each, touching (no gaps). `x1…x4` left → right, `y1…y4` top → bottom. Cell `(x, y)` spans `4 + 6(x − 1) … 4 + 6x` on both axes. |
| **Signal** | Fixed, implied, never written: **cells `x3–4, y3–4`** — the 12 × 12 square at `(16,16)`, always solid Signal. Drawn last so it is always on top. Never moved, resized, recolored, or removed. |
| **Glyph** | Commands from the notation below, rendered in ink or paper only. The 12 remaining cells form an L-shaped free area; shapes may also tuck under the Signal square, which simply covers them. |

| Canvas | Tile | Glyph | Signal |
|---|---|---|---|
| Dark (default) | paper `#f6f4f1` | ink `#0c0b0a` | Signal `#f75800` |
| Light | ink `#0c0b0a` | paper `#f6f4f1` | Signal `#f75800` |

Standalone SVGs in `identity/` are the **light-canvas variant** (ink tile, paper glyph). On dark surfaces use the adaptive inline markup below.

## Notation

A mark is a few lines of plain text. One command per line (or separated by `;`), `#` for comments. Shapes are filled paper and merged into one path, so neighbouring commands connect seamlessly.

| Command | Meaning | Example |
|---|---|---|
| `block x,y` | One cell | `block 2,1` |
| `block x1-x2,y1-y2` | A filled rectangle across a cell range | `block 1-2,3-4` |
| `half x1,y1 x2,y2` | Two orthogonally adjacent coordinates merged into one domino | `half 1,1 1,2` |
| `tri x1-x2,y1-y2 !corner` | Right triangle in a 2 × 2 cell region, **ignoring one corner** (`tl` · `tr` · `bl` · `br`) — cut off along the diagonal | `tri 1-2,1-2 !br` |
| `arc x1-x2,y1-y2 !corner` | Quarter-disc in a 2 × 2 cell region, **ignoring (rounding off) one corner**; centred on the opposite corner | `arc 3-4,1-2 !br` |

- `!corner` always names the corner that is left out: `tri` cuts it diagonally, `arc` rounds it into a quarter-circle. Writing `!` is canonical; the parser also accepts `br`.
- `half` is the readable way to say "these two adjacent cells"; `block` ranges express the same connected rectangle for bigger areas. Both merge into a single fill.
- The rendered mark is always: **glyph path(s) in paper/ink → Signal square `x3–4, y3–4` on top.**
- Free-area primitives: 12 single blocks + 16 halves + 20 triangles + 20 arcs = **68 base shapes** before `block` ranges and combinations. Compositions are effectively unbounded.

Notation examples, each rendered in the top-left of the grid (the little tiles in `identity/kit/`):

| Option | Tile | Example | Adds |
|---|---|---|---|
| **Block** | <img src="../../identity/kit/block.svg" width="28" height="28" alt="Block example"> | `block 1,1` | one cell (6 × 6) |
| **Half** | <img src="../../identity/kit/half.svg" width="28" height="28" alt="Half example"> | `half 1,1 2,1` | two adjacent cells as one domino |
| **Triangle** | <img src="../../identity/kit/tri.svg" width="28" height="28" alt="Triangle example"> | `tri 1-2,1-2 !br` | half of a 2 × 2 region |
| **Arc** | <img src="../../identity/kit/arc.svg" width="28" height="28" alt="Arc example"> | `arc 1-2,1-2 !br` | rounded corner of a 2 × 2 region |

## The family (v0.4)

<table>
  <thead><tr><th>Mark</th><th>Project</th><th>Notation</th><th>What it says</th></tr></thead>
  <tbody>
    <tr>
      <td><img src="../../identity/marks/design.oliumbi.svg" width="44" height="44" alt="design.oliumbi mark"></td>
      <td><strong>design.oliumbi</strong></td>
      <td class="notation-cell"><code>block 1-2,1-2</code><br><code>arc 3-4,1-2 !br</code><br><code>block 1-2,3-4</code></td>
      <td>Two solid blocks and one rounded corner: structure with a single softened edge. The system itself — grid, curve, signal.</td>
    </tr>
    <tr>
      <td><img src="../../identity/marks/apps.oliumbi.svg" width="44" height="44" alt="apps.oliumbi mark"></td>
      <td><strong>apps.oliumbi</strong></td>
      <td class="notation-cell"><code>half 1,1 1,2</code><br><code>half 4,1 4,2</code><br><code>block 1-2,3-4</code></td>
      <td>Two uprights over a base: a layout, a workspace, a suite of tools. Studio and the oliumbi site.</td>
    </tr>
    <tr>
      <td><img src="../../identity/marks/fhnw.oliumbi.svg" width="44" height="44" alt="fhnw.oliumbi mark"></td>
      <td><strong>fhnw.oliumbi</strong></td>
      <td class="notation-cell"><code>block 1-4,1</code><br><code>block 1-2,3-4</code></td>
      <td>A full-width line above a block: notes, summaries, checks. The personal learning tool.</td>
    </tr>
  </tbody>
</table>

All three use only `--ink` and `--paper` for the glyph; the only color in any mark is the Signal square.

## Adaptive inline mark (design.oliumbi)

Use this markup wherever the mark sits on a themed surface: tile = `currentColor` (parent in `--fg`), glyph = `var(--bg)`, Signal = `var(--accent)`.

```html
<svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true" style="color: var(--fg)">
  <rect width="32" height="32" rx="4" fill="currentColor"/>
  <path fill="var(--bg)" d="M4 4H16V16H4Z M16 4H28A12 12 0 0 1 16 16Z M4 16H16V28H4Z"/>
  <rect x="16" y="16" width="12" height="12" fill="var(--accent)"/>
</svg>
```

Swap the `d` attribute for the project's rendered notation. The Signal square is identical in every mark.

## Wordmark & pairings

The wordmark is always two parts in **two different voices** from the system's three families: Geist (sans), Geist Mono, Newsreader (serif). Lowercase, no space before the dot, suffix in `--fg-muted`.

| Pairing | Product part | `.oliumbi` part | Default for |
|---|---|---|---|
| **Sans + Serif italic** | Geist 600 | Newsreader italic, weight 420 | **design.oliumbi** |
| **Sans + Mono** | Geist 600 | Geist Mono 400, slightly smaller | **apps.oliumbi** |
| **Serif + Sans** | Newsreader 500 | Geist 400 | — |
| **Serif + Mono** | Newsreader 500 | Geist Mono 400 | — |
| **Mono + Sans** | Geist Mono 600 | Geist 400 | — |
| **Mono + Serif italic** | Geist Mono 600 | Newsreader italic, weight 420 | **fhnw.oliumbi** |

- **Product chrome** uses the product's default pairing consistently. **Brand surfaces** (site footer, covers, slides, campaign headers) may use any of the six — even pick one at random per load. The showcase footer does exactly that.
- Never pair a voice with itself; never use more than two families in one wordmark; never uppercase, never bold the suffix, never add a space before the dot. The product part carries the weight.
- **Lockup:** mark on the left, wordmark on the right. Gap ≈ 0.4 × tile size; wordmark text size ≈ 0.625 × tile size (24px tile → 15px wordmark). In UI chrome the lockup links back to the product's start.

  <img src="../../identity/marks/apps.oliumbi.svg" width="44" height="44" alt="" style="vertical-align: middle"> **apps**<span style="color: var(--fg-muted); font-weight: 400; font-family: var(--font-mono); font-size: 0.9em">.oliumbi</span>

## Rules

- **Do** write marks with the notation or use the supplied SVGs.
- **Do** keep the Signal square at `x3–4, y3–4` untouched.
- **Do** keep the tile as an inverse block so it reads on both canvases.
- **Do** use the grid's connectedness: halves, block ranges, triangles and arcs can touch and tuck behind the Signal square.
- **Do** test every new mark at 16px, 24px, 32px, 64px on both canvases, and keep one grid cell (≈ 19%) of clear space around the tile.
- **Do** use 16px as the digital minimum tile size, 8mm in print.
- **Don't** add colors, gradients, noise, shadows, outlines, or shapes outside the notation.
- **Don't** compose glyphs that read as letters, numbers, or well-known symbols (no literal checks, arrows, hearts, or monograms) — marks stay abstract geometric.
- **Don't** rotate, skew, or round the tile beyond `rx="4"`, and don't place the wordmark inside the tile.

## Adding a project mark

1. Write 2–4 commands on the 4 × 4 grid. Try combinations with **Generate variant** on the showcase Identity section, then refine one with intent.
2. Check it at 16, 24, 32, and 64 px on both canvases. If it needs explanation to be seen, simplify it.
3. Make sure it does not read as a letter or familiar symbol, and that its silhouette differs from the existing marks.
4. Render the notation into an SVG (ink tile, paper glyph path, Signal square at `(16,16)` 12 × 12), save it as `identity/marks/<name>.oliumbi.svg`, and add the row to [`identity/README.md`](../../identity/README.md) and the family table above.

## Open

- Whether the notation deserves a tiny shared parser package used by web, print and generators.
- Whether the command set should grow (for example a ring) or stay at five lines of grammar.
- Relationship between the 4 × 4 grid and the UI icon language.
- Single-color / embossed / print variants; animated marks (none planned).
