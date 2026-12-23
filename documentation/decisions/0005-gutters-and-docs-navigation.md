# 0005 · Mark grid gutters & docs navigation

> **Amended by [0006](0006-notation-v2-mark-designer-documentation-rework-and-icons.md).** Notation v2 (`sqr`, `tri`, `arc`; stretched squares, no `half`) and the docs experience rework superseded the numbered-list docs navigation, masthead breadcrumbs and prev/next cards described here.

- **Status:** Amended (originally accepted as v0.5)
- **Date:** 2026-12-18
- **Amends:** [0004 · 4×4 mark notation, color tiles, wordmark voices, scrollbars & flow](0004-grid-notation-color-tiles-wordmark-voices.md)
- **Supersedes:** —

## Context

Two pieces of feedback on v0.4:

- **Marks felt too dense.** In the 4 × 4 grid the cells touched edge-to-edge (6 × 6 cells, no gutters). Glyphs and the fixed Signal square pressed against each other and compositions read as one crammed block instead of a mark with figure and ground.
- **The docs navigation was plain, and the site around the Markdown could use more personality.** Twenty documents sat in one long column of identical uppercase mono labels; the docs reader had little beyond the sidebar list and the rendered Markdown to express the design language.

## Decisions

### 1. Gutters in the mark grid

Keep the 4 × 4 grid, the four commands and the Signal position; add spacing between coordinates.

| Property | v0.4 | v0.5 |
|---|---|---|
| Cell size | 6 × 6, touching | **4.5 × 4.5** |
| Gutter | 0 | **2 units** between every cell |
| Cell starts | 4, 10, 16, 22 | **4, 10.5, 17, 23.5** |
| Margin | 4 | 4 |
| Signal \`x3–4, y3–4\` | 12 × 12 at (16,16) | **11 × 11 at (17,17)** (merged across the internal gutter) |

- A single \`block\` stays a 4.5 × 4.5 square inside its cell, separated from neighbours by the gutters.
- \`half\` and \`block\` ranges **bridge gutters** — one connected bar or rectangle (4.5 × 11 for a half). Connection is explicit.
- \`tri\` and \`arc\` span the full 11 × 11 two-by-two region (cells plus gutter).
- Notation, the 68 free-area base shapes and the Signal coordinate rule are unchanged; geometry in the renderer, kit tiles, marks, favicon, showcase and docs was updated together.

### 2. Docs navigation redesign

- The sidebar docs list switches from shouty uppercase mono to a **numbered editorial index**: sans-serif titles (14px), mono two-digit numbers (01–20) in \`--fg-subtle\`, numbered index \`00\`, hover Rule-draw underline, active item in \`--fg\` with its number in \`--accent-text\`.
- Groups (Start, Language, Visual foundations, System) get a **hairline top rule**, a label and a mono count (\`02\`, \`03\`, \`09\`, \`06\`). Rows are compact enough that all 20 documents fit at 900px.
- The docs landing page and mobile document bar use the same numbering; the landing rows gain a mono index column.

### 3. Editorial chrome around the docs

- **Reading progress:** a 2px Signal line under the fixed top bar draws left → right with scroll (Rule draw as feedback, driven directly by scroll position — instant under reduced motion).
- **Doc masthead:** each page opens with a hairline Top rule, Signal square + group label + file path on the left, and a large index numeral (\`06\` / \`OF 20\`) on the right — a quiet chapter marker before the title.
- **In-page TOC:** numbered mono indices (\`01\`, \`02\`…) with sans titles and Rule-draw hover underlines, in two columns.
- **Prev / next:** two standalone cards (surface, hairline, \`--radius-md\`) labelled \`← Previous · 04\` / \`Next · 06 →\` with the document title at 20px; hover **inverts** the block (\`--fg\`/\`--bg\`). Stacked on mobile.
- The rendered Markdown itself is unchanged in structure; inline code in headings, tables, callouts and the docs type scale stay as they were.

### 4. Version & registry

- Version **v0.5**; docs registry gains this record (20 documents).

## Consequences

- Marks have visible whitespace between coordinates; single cells never touch the Signal square (2-unit clearance) and every mark breathes inside its tile.
- Adjacent single blocks no longer merge visually; connected shapes are explicit via \`half\` or \`block\` ranges.
- Docs navigation is more legible and gives every document a stable number (\`06\` is always Color) that the masthead, TOC and prev/next cards share.
- The docs chrome now visibly belongs to the design language: numbered index, Rule-draw feedback, inversion on navigation blocks.

## Open questions

Unchanged from [0004](0004-grid-notation-color-tiles-wordmark-voices.md): stack adapters, icon language, data visualization, imagery, pattern docs, atmosphere in real screens, docs experience (search/print/versioning), beyond the screen, notation tooling, more commands & pairings.
