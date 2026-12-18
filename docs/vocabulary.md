# Vocabulary

The shared words. Use them in design reviews, issues, prompts, code comments, and AI sessions. If a new concept needs a name, add it here first.

## Foundations

| Term | Meaning |
|---|---|
| **Raster** | Working name of this design language (provisional). |
| **Canvas** | The base background of a view: `--bg`. Ink-dark `#0c0b0a` in dark mode, paper `#f6f4f1` in light mode. |
| **Paper** | The light, warm off-white neutral (`neutral.50`) — the light-mode canvas and the "inverse" ink-block color in dark mode. |
| **Ink** | The dark, warm near-black neutral (`neutral.950`) — the dark-mode canvas, primary text in light mode, and the text color on Signal. |
| **Mode** | `dark` (default) or `light` (opt-in via `[data-theme="light"]`). Same semantic tokens, re-pointed values. |
| **Signal** | The one accent. Root color `#f75800` (`accent.500`) and the *role* it plays: marking the single most important action or state in a view. Capital S. |
| **Status** | The three reluctant semantic hues — success, warning, danger — always paired with glyph + label + text. Never used decoratively. |
| **Quiet grid** | The 12-column layout structure that aligns and orders elements without showing itself on the surface. |
| **Editorial voice** | Newsreader + Geist Mono register for essays, pull quotes, long-form moments. |
| **Interface voice** | Geist + Geist Mono register for everything in product UI. |

## Surfaces & marks

| Term | Meaning |
|---|---|
| **Surface** | A card or panel resting on the canvas (`--surface`). |
| **Raised surface** | Overlay, menu, or dialog layer (`--surface-raised`) — solid fill + strong line + scrim, never a shadow. |
| **Hairline** | 1px line (`--line`) for quiet separation. |
| **Rule / Strong rule** | 2px line (`--line-strong` or solid ink) for emphasis, active indicators, status callouts. "Heavy rule" (4px) is rare and editorial. |
| **Block** | A solid rectangular region — content block, inverse block, signal block — used to structure or punctuate a layout. |
| **Inverse block** | A rectangle using `--inverse-bg` / `--inverse-fg` to flip the mode's contrast (paper block on dark canvas, ink block on paper). |
| **Signal block / Signal square** | A small solid accent rectangle used as the brand's geometric mark, not as decoration. |
| **Geometric glyph** | Circle = success, triangle = warning, square = danger. Status shapes that make meaning survive without color. |
| **Index label** | Mono, uppercase, tracked label with a number: `04 / MOTION`, `A1`, `03`. |
| **Specimen** | A demonstration of the language's behavior on the reference site. Specimens are illustrations, not components to import. |

## Motion & interaction

| Term | Meaning |
|---|---|
| **Rule draw** | Signature move #1: a 1–2px rule reveals left → right via `scaleX(0→1)`, `--duration-base`, `--ease-out`. |
| **Block reveal** | Signature move #2: an element unveils in place via `clip-path: inset(0 0 100% 0 → 0)`, `--duration-slow` or `--duration-deliberate`, `--ease-out`. |
| **Inversion** | Swapping background and foreground on hover or for emphasis (default button hover, inverse blocks). The system's only "depth" effect. |
| **State** | One of default, hover, active, focus-visible, disabled. Every interactive element defines all five. |
| **Reduced motion** | The `prefers-reduced-motion: reduce` behavior: everything becomes instant. Required everywhere. |

## System

| Term | Meaning |
|---|---|
| **Token** | A named design value. **Primitive token**: raw value (`--neutral-950`, `--accent-500`, `--space-4`). **Semantic token**: role-based alias (`--bg`, `--fg`, `--accent`, `--line`). Product code uses semantic tokens only (spacing/typography/motion tokens map directly). |
| **ADR** | Architecture/design decision record in [`docs/decisions/`](decisions/). Numbered, immutable once accepted; superseded by a later record. |
| **Open question** | A decision deliberately not made yet, listed in the latest ADR and on the reference site. Not a bug. |
| **Living spec** | This repo's docs + tokens + reference site. The spec changes when the tokens and site change, in one commit. |
