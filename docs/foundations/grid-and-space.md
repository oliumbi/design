# Grid & Space

The grid in `design.oliumbi` is a **quiet grid**: a strict 12-column structure that aligns and orders elements, while the surface stays calm and whitespace-led. You should feel the grid before you see it.

Space is not leftover. It is the first material, and the way the system gets to the essence: the gap between two things is a design decision, not the absence of one.

- Tokens: [`tokens/base.json`](../../tokens/base.json) → `space`, `layout`, `shape`
- Turning the grid into pages and flows: [Layout & presentation](layout.md) · [Userflow](userflow.md)
- Live specimen: reference site → **04 / Grid & Space**

## The 12-column structure

| Property | Token | Value |
|---|---|---|
| Columns | `--grid-columns` | 12 |
| Gutter | `--grid-gutter` | `clamp(1rem, 1.8vw, 1.5rem)` (16–24px) |
| Outer margin | `--grid-margin` | `clamp(1.25rem, 4vw, 4rem)` (20–64px) |
| Page frame | `--layout-max` | `90rem` (1440px) |
| Reading column | `--layout-prose` | `38rem` (608px ≈ 80 average English chars at 16px Geist) |
| Measure | `--layout-measure` | `38rem` — defined in `rem`, not `ch` (`ch` is Geist's digit width, not average character width; `68ch` rendered ≈ 721px ≈ 95 characters); text blocks cap at the measure, code/tables/math may use the full content column |

Reference breakpoints (mirrored in `base.json` → `layout.breakpoints` and enforced by `npm run check`; media queries cannot read CSS variables, so restate them in your stack):

| Name | Min width | Columns | Typical behavior |
|---|---|---|---|
| `xs` | 26rem / 416px | 12 | Compact mark, control padding and tight label tracking tweaks |
| `topbarCompact` | 22rem / 352px | 12 | Below this: top bar stacks into three compact rows (brand + grid, view switch, theme) so 320px never overlaps |
| `sm` | 40rem / 640px | 6 (use as 12 halves) | Stack spans; single column for prose; Mark designer actions stack full-width below `sm` |
| `topbar` | 56rem / 896px | 12 | At and above this the top bar returns to one row (verified where all controls fit); below it two rows |
| `md` | 60rem / 960px | 12 | Full grid; desktop Mark designer workspace |
| `lg` | 75rem / 1200px | 12 | Sticky sidebar and Documentation navigation appear |

Below 640px everything collapses to **one column** unless it is numeric or iconographic. Never shrink a 12-column layout into unreadable slivers. The reference site's `--topbar-h` matches the actual rendered top bar at each step: 64px one row, 7rem two rows, 10.5rem three compact rows.

## Choosing spans

Spans are decisions, not defaults. Common compositions:

| Pattern | Spans | Use |
|---|---|---|
| Statement + note | 8 / 4 | Hero headlines, section openers with a short aside |
| Editorial + metadata | 7 / 5 or 5 / 7 | Article layouts, specimen descriptions |
| Balanced pair | 6 / 6 | Two equal ideas side by side |
| Card row | 4 / 4 / 4 | Three parallel items, maximum |
| Narrow measure | 8 + 2 empty | Long-form text that should not touch the edge |
| Full bleed frame | 12 | Tables, grid overlays, hairlines spanning the frame |

Rules:
- **Whitespace is intentional.** An empty column is not wasted — it is the pause between blocks. Never stretch a 5-column paragraph to 12 to "fill" the row.
- **Alignment is absolute.** Elements share edges. Hairlines and text blocks start on the same grid line. Asymmetry is welcome as long as the edges agree.
- **Text measure beats span.** A paragraph inside a 7-column block still stops at `--layout-measure` / `--layout-prose` (38rem ≈ 80 average English characters at 16px Geist; 74–88 target, 45–90 allowed, never `ch`). Code blocks, tables and display math may span the wider content column.
- **Vertical order is linear.** One idea per row, one job per section, top to bottom.
- **Left-align** headings and prose. Numeric columns may right-align.

## Whitespace & vertical rhythm

| Context | Space token |
|---|---|
| Inside a control (icon ↔ label) | `--space-2` (8px) |
| Tight grouping (label ↔ input) | `--space-2` |
| Form field ↔ field | `--space-5` (24px) |
| Paragraph ↔ paragraph | `--space-4` (16px) |
| Heading ↔ body | `--space-4` – `--space-5` |
| Card padding (dense UI) | `--space-5` (24px) |
| Card padding (editorial) | `--space-6` – `--space-7` |
| Header ↔ content | `--space-7` – `--space-8` |
| Major section ↔ section | `--space-section` (`clamp(6rem, 11vw, 11rem)`) |

**Space scale** (4px base): `1` 4 · `2` 8 · `3` 12 · `4` 16 · `5` 24 · `6` 32 · `7` 48 · `8` 64 · `9` 96 · `10` 128 · `11` 192.

Rules:
- Use the smallest step that creates clear grouping, then stop.
- Prefer space over boxes. Reach for a hairline only when space cannot separate two things clearly.
- Dense product surfaces live in the `2–5` range; editorial and landing surfaces breathe in the `6–9` range. Never mix both densities in one view without a clear structural reason (e.g. an index next to a hero).
- When in doubt, remove a line before adding one, and add space before adding either.

## Shape, rules, and layering

- **Radius:** rounding is a tactile signal, not decoration.
  - `--radius-none` (0): structural blocks, tiles/marks, signal blocks, status callouts, rules, and **lattice cells** — cards or cells that sit inside a 1px hairline grid (swatch grids, demo grids, mark grids) stay square so the lattice reads as one surface.
  - `--radius-sm` (0.25rem / 4px): controls — buttons, inputs, small chips/tags.
  - `--radius-md` (0.5rem / 8px): **standalone** cards, panels, popovers, dialogs, media containers, code blocks.
  - `--radius-full`: circles only — dots, status marks, indicators. **Never pills.**
  - No large radii, no fully rounded surfaces.
- **Strokes:** `--stroke-hairline` (1px) for quiet separation and borders; `--stroke-strong` (2px) for emphasis rules, active indicators, focus, status callouts; `--stroke-heavy` (4px) for rare editorial/poster rules or geometric marks.
- **Elevation:** none. There are no shadows in `design.oliumbi`.
- **Layering** is expressed by value steps plus a scrim, and interactive boundaries use the opaque `--line-control` token (≥ 3:1 on every surface) while `--line` / `--line-strong` stay dividers and emphasis rules:
  - `--bg` → `--bg-subtle` → `--surface` → `--surface-raised` (cards); floating overlays use `--surface-overlay` (dark ink `l + 0.065`; light/print `--surface-raised`)
  - Overlays: `--surface-overlay`, `1px solid var(--line-strong)`, `--radius-md`, over `--scrim`. Modal enters with Block reveal.
- **Inversion blocks:** `--inverse-bg` / `--inverse-fg` create high-contrast rectangular blocks (paper-on-ink in dark mode, ink-on-paper in light mode). Tiles and marks behave like inverse blocks too ([Identity](identity.md)).
- **Atmosphere layer:** the Signal-built atmosphere field may sit behind a threshold/cover moment as scenery ([Atmosphere](atmosphere.md)). It is a background layer built from tokens, not a structural shape, and never changes the rules above.
- **Layers (z-index):** use the token scale only — `--z-base`, `--z-content`, `--z-subnav`, `--z-grid`, `--z-sticky`, `--z-overlay`, `--z-modal`, `--z-toast`, `--z-tooltip`, `--z-skip-link`. Never write a raw z-index in UI code; the checks enforce `var(--z-*)` on the reference site.

## When the grid may become visible

Only when the grid *is* the content or the tool:
- Tables, calendars, spreadsheets, data grids, timelines.
- Inspection overlays that let a designer check alignment (the reference site's top-bar **Grid** toggle is the canonical example — hidden by default).
- Poster-like editorial compositions where a column block is itself the graphic (for example, a solid Signal column).
- The optional 25% registration lines over an atmosphere field ([Atmosphere](atmosphere.md)), which tie scenery back to the grid.

Everywhere else: no decorative column guides, no background grids, no ruled notebook paper.
