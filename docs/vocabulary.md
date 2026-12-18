# Vocabulary

The shared words. Use them in design reviews, issues, prompts, code comments, and AI sessions. If a new concept needs a name, add it here first — following the rules in [Naming](foundations/naming.md). One concept, one word.

## The system

| Term | Meaning |
|---|---|
| **design.oliumbi** | This design language and its reference site. Formerly "Raster" (v0.1). |
| **`.oliumbi` family** | The product namespace: `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi`, and future `<name>.oliumbi` products. Lowercase, one word. |
| **Essence** | Principle 01: strip until only what matters remains; space and few words over decoration. |
| **Canvas** | The base background of a view: `--bg`. Ink `#0c0b0a` in dark mode, paper `#f6f4f1` in light mode. |
| **Ink** | Root color `--ink` (`#0c0b0a`): dark canvas, surfaces base, text in light mode, text on Signal, the mark tile on light canvases. |
| **Paper** | Root color `--paper` (`#f6f4f1`): light canvas, text in dark mode, the mark tile on dark canvases. |
| **Signal** | The one accent. Root color `--signal` (`#f75800`) and the role it plays: marking the single most important action or state in a view. Capital S. Also the fixed orange module in every mark. |
| **Status** | The three reluctant semantic hues — success, warning, danger — derived by rotating Signal's hue. Always paired with glyph + label + text. Never decorative. |
| **Root token** | One of the three fixed colors (`--ink`, `--paper`, `--signal`) or a base scale value in `tokens/base.json`. |
| **Derived token** | A semantic token computed from roots — colors via OKLCH relative color formulas in `tokens/tokens.css`. |
| **Mode** | `dark` (default) or `light` (opt-in via `[data-theme="light"]`). Same semantic names, re-pointed formulas. |
| **Quiet grid** | The 12-column structure that aligns and orders elements without showing itself on the surface. |
| **Interface voice** | Geist + Geist Mono register for everything in product UI. |
| **Editorial voice** | Newsreader + Geist Mono register for essays, pull quotes, long-form moments. |

## Surfaces & marks

| Term | Meaning |
|---|---|
| **Surface** | A card or panel resting on the canvas (`--surface`). |
| **Raised surface** | Overlay, menu, or dialog layer (`--surface-raised`) — solid fill + strong line + `--radius-md`, never a shadow. |
| **Hairline** | 1px line (`--line`) for quiet separation. |
| **Rule / Strong rule** | 2px line (`--line-strong` or solid ink) for emphasis, active indicators, status callouts. "Heavy rule" (4px) is rare and editorial. |
| **Block** | A solid rectangular region — content block, inverse block, signal block — used to structure or punctuate a layout. Square corners. |
| **Inverse block** | A rectangle using `--inverse-bg` / `--inverse-fg` to flip the mode's contrast (paper block on dark canvas, ink block on paper). |
| **Signal block / Signal square** | A small solid Signal rectangle used as a geometric mark or emphasis, not as decoration. |
| **Geometric glyph** | Circle = success, triangle = warning, square = danger. Status shapes that survive without color. |
| **Index label** | Mono, uppercase, tracked label with a number: `04 / MOTION`, `A1`, `03`. |
| **Specimen** | A demonstration of the language's behavior on the reference site. Specimens are illustrations, not components to import. |

## Identity

| Term | Meaning |
|---|---|
| **Tile** | The 32 × 32 base of every mark, corner radius 4, behaving as an inverse block. Holds the 4 × 4 coordinate grid. |
| **Coordinate grid** | 4 × 4 cells of 4.5 units with 2-unit gutters and a 4-unit margin (starts 4, 10.5, 17, 23.5); `x1…x4` left → right, `y1…y4` top → bottom. Single blocks stay separate; `half` and `block` ranges bridge gutters explicitly. |
| **Signal square** | The fixed 11 × 11 Signal rectangle combining `x3–4, y3–4` at (17,17). Implied in every mark, drawn last on top; never moved, resized, recolored, or removed. |
| **Notation** | The five-line grammar (including comments) that writes a mark: `block`, `half`, `tri !corner`, `arc !corner`. Marks are text first, rendered as one paper path. |
| **Glyph / variant** | The paper/ink composition produced by notation commands; explore variants with the generator on the Showcase Identity section. |
| **Wordmark pairing** | The wordmark's two parts in two different voices from Geist, Geist Mono, Newsreader — six pairings, each product with its default; brand surfaces may rotate them. |
| **Lockup** | Tile + wordmark side by side; the standard brand signature in chrome. |

## Composition

| Term | Meaning |
|---|---|
| **Bold device** | One of: an atmosphere field, an inverse block, an oversized display statement, or a large Signal block. At most one per view. |
| **Layout & presentation** | How a page, deck, document or print piece is composed and opens/closes — see [layout.md](foundations/layout.md). |
| **Userflow** | How a person moves from intent to done: entrance → orientation → action → feedback → exit — see [userflow.md](foundations/userflow.md). |
| **State choreography** | Designing empty, loading, error and content states (and pending/disabled/success during actions) before the happy path. |
| **Threshold moment** | A login, onboarding completion, first empty workspace or celebration where the atmosphere field may appear — once per sequence. |

## Motion & interaction

| Term | Meaning |
|---|---|
| **Rule draw** | Signature move #1: a 1–2px rule reveals left → right via `scaleX(0→1)`, `--duration-base`, `--ease-out`. |
| **Block reveal** | Signature move #2: an element unveils in place via `clip-path: inset(0 0 100% 0 → 0)`, `--duration-slow` or `--duration-deliberate`, `--ease-out`. |
| **Inversion** | Swapping background and foreground on hover or for emphasis (default button hover, inverse blocks, tiles). The system's only "depth" effect. |
| **State** | One of default, hover, active, focus-visible, disabled. Every interactive element defines all five. |
| **Reduced motion** | The `prefers-reduced-motion: reduce` behavior: everything becomes instant. Required everywhere. |

## Process

| Term | Meaning |
|---|---|
| **Token** | A named design value. **Root token**: raw value in `tokens/base.json` (`--ink`, `--space-4`). **Semantic token**: role-based value (`--bg`, `--fg`, `--accent`, `--line`). Product code uses semantic tokens only. |
| **ADR** | Architecture/design decision record in [`docs/decisions/`](decisions/). Numbered, immutable once accepted; superseded or amended by a later record. |
| **Open question** | A decision deliberately not made yet, listed in the latest ADR and on the reference site. Not a bug. |
| **Living spec** | Docs + tokens + identity + reference site. The spec changes when the tokens, docs, and site change together, in one commit. |
