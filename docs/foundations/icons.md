# Icons

Icons come from **Lucide** — one open-source line-icon family, used with restraint. The system does not draw its own UI icons; the only custom geometry in the language is the mark notation.

- Source: [lucide.dev](https://lucide.dev) · ISC License · icons are vendored inline in `site/` (see [`site/vendor/README.md`](../../site/vendor/README.md))
- Live use: reference site top bar (grid), document links (arrows), replay buttons (play), Mark designer (shuffle, copy, check), document timeline (arrows)

## Why Lucide

- Simple 24-unit grid with 2px rounded strokes — matches the system's calm geometry without competing with the square mark tiles.
- Neutral, familiar shapes that stay legible at 14–16px.
- Open source, framework-neutral, no attribution burden beyond the license notice.

## Sizes & stroke

| Context | Size | Notes |
|---|---|---|
| Inline with labels, links, buttons (`Grid`, document links, replay, editor actions) | 14–16px | `currentColor`, stroke 2 (Lucide default) |
| Navigation / timeline / standalone actions | 16–20px | `currentColor` |
| Empty or decorative illustrations | 24–32px | Only when it clarifies, never as decoration |

- Keep the Lucide 24 × 24 viewBox and `stroke-width="2"`; do not change stroke weights per instance.
- Icons inherit text color (`currentColor`) and never carry color of their own. Accent color is for the Signal square, not for icons.
- Align icons optically with text: flex row, `gap: var(--space-2)` (8px); icon size 1em–1.25em relative to its label.
- Icons never replace text labels in primary navigation. Icon-only buttons need an accessible name (`aria-label`) and a tooltip.
- Subtle motion is allowed on icons: hover may shift an arrow glyph 4px along its direction (`--duration-fast`, `--ease-out`). Never spin, bounce or scale icons.

## Examples in the system

| Icon | Where | Meaning |
|---|---|---|
| `grid-2x2` | Top bar **Grid**, section grid button | Toggle the quiet-grid inspection overlay |
| `arrow-right` / `arrow-left` | Document links, documentation index rows, timeline neighbors | Navigate to a document / previous–next |
| `play` | Motion specimen **Replay** | Replay the signature move |
| `shuffle` | Mark designer **Generate** | Generate a random valid mark |
| `copy` / `check` | Mark designer **Copy SVG** | Copy standalone SVG; `check` confirms copied |

## Not icons

- **Status glyphs** — success circle, warning triangle, danger square — are geometric shapes from the color system, not Lucide icons. They always appear with a label and words.
- **Marks** — the tile + notation renderer (`sqr`, `tri`, `arc`) is identity, not iconography.
- **Wordmark parts** — typography only.

## Rules

- **Do** use Lucide icons only, at the sizes above, in `currentColor`.
- **Do** add a Lucide icon by copying its SVG path from `lucide-static` and adding it to the site's inline icon set (and crediting Lucide in `site/vendor/README.md`).
- **Do** keep icons secondary: the label carries the meaning.
- **Don't** mix icon families, use filled/duotone/colorful icons, or draw bespoke UI icons outside Lucide.
- **Don't** animate icons beyond the 4px arrow nudge.
- **Don't** use icons as the only carrier of status or destructive meaning.

## Open

- Whether specific custom pictograms are ever needed beyond Lucide; if so, they must be drawn on the same 24-unit grid with 2px strokes and recorded in an ADR.
