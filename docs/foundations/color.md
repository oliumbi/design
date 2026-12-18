# Color

Three roots. Everything else is calculated. One accent, three reluctant status hues, and a monochrome surface system that flips cleanly between dark (default) and light.

- Roots & scales: [`tokens/base.json`](../../tokens/base.json), [`tokens/tokens.css`](../../tokens/tokens.css)
- Live specimen: reference site → **02 / Color** (values and contrast ratios are computed live from the formulas)

## Three roots

| Root | Value | OKLCH | Role |
|---|---|---|---|
| `--ink` | `#0c0b0a` | `L 0.15 · C 0.003 · H 67` | Dark root — canvas and surface base, text in light mode, text on Signal |
| `--paper` | `#f6f4f1` | `L 0.97 · C 0.005 · H 78` | Light root — canvas in light mode, text in dark mode |
| `--signal` | `#f75800` | `L 0.67 · C 0.21 · H 40` | Accent root — every accent and status hue derives from it |

There are no fixed intermediate colors in the system. No neutral ramp, no accent ramp, no hex values in product code.

## How derivation works

Every semantic token in `tokens/tokens.css` is an **OKLCH relative color formula** on a root:

```css
/* dark */
--surface-raised: oklch(from var(--ink) calc(l + 0.10) c h);          /* ink, lifted          */
--fg-muted:       oklch(from var(--paper) calc(l - 0.264) c h);      /* paper, dimmed        */
--accent-hover:   oklch(from var(--signal) calc(l + 0.075) calc(c * 0.8) calc(h + 3));
--line:           oklch(from var(--paper) l c h / 0.12);             /* paper at 12% alpha   */

/* light */
--surface:        oklch(from var(--paper) calc(l + 0.04) calc(c * 0) h);   /* paper lifted to white */
--accent-text:    oklch(from var(--signal) calc(l - 0.15) calc(c * 0.855) calc(h - 4.5));
```

- `l` = perceived lightness, `c` = chroma, `h` = hue. `calc(l + x)` lifts, `calc(c * x)` scales intensity, `calc(h ± x)` rotates hue. Alpha goes after the slash.
- Because tokens reference the roots, **changing `--signal` re-derives hover, text, subtle, focus, scrim-independent accents and all status colors**. Changing `--ink` / `--paper` re-derives every neutral in both modes.
- Relative color syntax ships in Chrome 119+, Safari 16.4+, Firefox 128+. No build step is needed. For non-CSS media, resolve the formulas once (the reference site shows computed values live).

## Semantic tokens

Each role has one name in both modes. The formulas below are the source of truth; reference values (≈) are what the formulas currently evaluate to.

### Dark (default)

> Surfaces are ink lifted. Text is paper dimmed. Accent is Signal tuned. Status hues are Signal rotated.

| Token | Role | Formula | ≈ |
|---|---|---|---|
| `--bg` | Canvas | `--ink` | `#0c0b0a` |
| `--bg-subtle` | Secondary canvas, inset bands | ink `l + 0.024` | `#11100f` |
| `--surface` | Cards, panels | ink `l + 0.046` | `#161514` |
| `--surface-raised` | Menus, dialogs, overlays | ink `l + 0.10` | `#232120` |
| `--fg` | Primary text, icons | `--paper` | `#f6f4f1` |
| `--fg-muted` | Secondary text | paper `l − 0.264` | `#a19f9c` |
| `--fg-subtle` | Tertiary text, metadata, placeholders | paper `l − 0.379` | `#7e7d7a` |
| `--inverse-bg` / `--inverse-fg` | High-contrast emphasis blocks | paper / ink | `#f6f4f1` / `#0c0b0a` |
| `--line` | Hairline | paper at 12% | — |
| `--line-strong` | Input borders, emphasized rules | paper at 26% | — |
| `--accent` | Signal root | `--signal` | `#f75800` |
| `--accent-hover` | Signal hover (and accent text on dark) | signal `l + 0.075, c × 0.80, h + 3` | `#ff834c` |
| `--accent-text` | Accent text, links, icons | `--accent-hover` | `#ff834c` |
| `--accent-subtle` | Tinted accent surface | signal `l − 0.446, c × 0.29, h − 4` | `#310e05` |
| `--accent-fg` | Ink on Signal | `--ink` | `#0c0b0a` |
| `--focus` | Focus outline | `--accent-text` | `#ff834c` |
| `--success` / `--success-subtle` | Positive status | signal `l + 0.115, c × 0.625, h + 114` / `l − 0.427, c × 0.21, h + 115` | `#6ed092` / `#0b2516` |
| `--warning` / `--warning-subtle` | Caution status | signal `l + 0.154, c × 0.6, h + 47` / `l − 0.416, c × 0.19, h + 45` | `#e7bf5d` / `#2a2009` |
| `--danger` / `--danger-subtle` | Error, destructive | signal `l + 0.053, c × 0.82, h − 19` / `l − 0.426, c × 0.26, h − 18` | `#fd7274` / `#351313` |
| `--scrim` | Overlay dim | ink at 62% | — |

### Light (opt-in via `[data-theme="light"]`)

> Surfaces are paper lifted toward white. Text is paper dimmed toward ink. Accent is Signal darkened.

| Token | Role | Formula | ≈ |
|---|---|---|---|
| `--bg` | Canvas (paper) | `--paper` | `#f6f4f1` |
| `--bg-subtle` | Secondary canvas | paper `l − 0.028` | `#edebe8` |
| `--surface` | Cards, panels | paper `l + 0.04, c × 0` (white) | `#ffffff` |
| `--surface-raised` | Overlays | `--surface` | `#ffffff` |
| `--fg` | Primary text | `--ink` | `#0c0b0a` |
| `--fg-muted` | Secondary text | paper `l − 0.578` | `#464542` |
| `--fg-subtle` | Tertiary text | paper `l − 0.491` | `#5e5c5a` |
| `--inverse-bg` / `--inverse-fg` | Emphasis blocks | ink / paper | `#0c0b0a` / `#f6f4f1` |
| `--line` / `--line-strong` | Hairline / strong border | ink at 12% / 26% | — |
| `--accent` | Signal root | `--signal` | `#f75800` |
| `--accent-hover` | Signal hover | signal `l − 0.052, c × 0.94, h − 1` | `#e04b00` |
| `--accent-text` | Accent text, links, icons | signal `l − 0.15, c × 0.855, h − 4.5` | `#b73000` |
| `--accent-subtle` | Tinted accent surface | signal `l + 0.298, c × 0.087, h + 8` | `#fef0e9` |
| `--accent-fg` | Ink on Signal | `--ink` | `#0c0b0a` |
| `--focus` | Focus outline | `--accent-text` | `#b73000` |
| `--success` / `--success-subtle` | Positive status | signal `l − 0.166, c × 0.55, h + 115` / `l + 0.283, c × 0.13, h + 114` | `#177646` / `#e1f4e6` |
| `--warning` / `--warning-subtle` | Caution status | signal `l − 0.136, c × 0.54, h + 47` / `l + 0.288, c × 0.19, h + 47` | `#876700` / `#fbefd3` |
| `--danger` / `--danger-subtle` | Error, destructive | signal `l − 0.166, c × 0.865, h − 17` / `l + 0.283, c × 0.12, h − 17` | `#b3222d` / `#ffe8e6` |
| `--scrim` | Overlay dim | ink at 42% | — |

## The accent: One Signal

Signal (`#f75800`) is a warm international orange sitting between red and yellow — the same point as a Swiss poster dot and an industrial safety mark. Every accent and status color is a derivative of it.

### Rules of the signal

1. **One per view.** A view has at most one primary signal element: the primary action, the active state, the selected item, the one number that matters, or the fixed Signal square of a mark. Everything else is monochrome.
2. **Ink on Signal, never white.** Paper (`#f6f4f1`) on Signal is 3.31:1 — it fails. Ink (`--accent-fg`) is 5.95:1 and passes.
3. **Small, precise marks.** Solid accent fills are for primary actions, focus outlines, selection, small geometric marks, one data point, and the Signal square. Large Signal fields need a deliberate editorial reason, not default chrome.
4. **Not decoration.** Static headings, icons, borders, chart series, and section backgrounds are monochrome unless the accent carries the "one thing that matters" meaning.
5. **Status is not signal.** Never use accent for errors or warnings, and never use danger red as a brand accent. Status hues exist only because the Signal root has been rotated in hue, desaturated, and re-lit for legibility.

To see a lightness ladder derived from Signal, see the reference site: the accent specimen shows the root and its `ΔL` steps computed in the browser.

## Status colors

Status colors are a last resort, not a palette. Reach for them only when words, shape, and position are not enough — and then still say it in words.

- Always combine **three channels**: geometric glyph + text label + color.
  - `success` → circle (hue ≈ +115° from Signal)
  - `warning` → triangle (hue ≈ +47°)
  - `danger` → square (hue ≈ −18°)
- Use the `-subtle` token as background, the base token for the 2px rule, glyph, and uppercase label; body copy stays `--fg`.
- A form field error uses `--danger` for the 1px border, glyph, and message. The message must state what happened and what to do next.
- Never rely on color alone. Never use success/warning/danger as decorative colors.
- **Lifecycle labels are metadata, not status.** Values such as `scaffolded`, `draft`, `review`, `ready`, `archived`, or file availability (`gefunden` / `fehlt lokal`) are quiet mono uppercase text with tone only — no pill, no background, no status hue. Status colors stay reserved for real outcomes and errors (quiz correctness, warnings), always with glyph + label + text.

## Contrast (verified)

All text pairs are measured against WCAG 2.x relative luminance, rounded. Values are computed from the formulas above and checked live on the reference site in both modes:

| Pair | Dark | Light | Requirement |
|---|---|---|---|
| `--fg` on `--bg` | 17.9 | 17.9 | AA 4.5 · AAA 7 |
| `--fg-muted` on `--bg` | 7.5 | 8.8 | AA 4.5 · AAA 7 |
| `--fg-subtle` on `--bg` | 4.8 | 6.0 | AA 4.5 |
| `--accent-fg` on `--accent` | 5.9 | 5.9 | AA 4.5 |
| `--accent-text` on `--bg` | 8.1 | 5.6 | AA 4.5 |
| `--success` on `--success-subtle` | 8.6 | 4.9 | AA 4.5 |
| `--warning` on `--warning-subtle` | 9.1 | 4.6 | AA 4.5 |
| `--danger` on `--danger-subtle` | 6.2 | 5.6 | AA 4.5 |

Additional verified pairs (≈): `--accent-fg` on `--accent-hover` 8.1 / 4.8; `--accent-text` on `--accent-subtle` 7.2 / 5.5; `--fg` on surfaces 16.6 / 19.7; `--fg-muted` on surface 6.9 / 9.6. Changing a root or a formula requires re-checking.

**Surface and composite rules:** `--fg-subtle` is verified on `--bg` (4.8 dark / 6.0 light) but drops to **4.43:1 on `--surface` in dark mode** (and ~4.6 on `--bg-subtle`). Use `--fg-muted` for small text/labels on raised surfaces. Translucent `--line` / `--line-strong` borders composite to only **~1.3–2.2:1** in both modes; they are hairlines/dividers, never the sole boundary of an input or control (needs ≥ 3:1 — use `--fg-subtle`/`--fg-muted` or a sufficiently opaque composite). Verify contrast against the actual composited background, not the raw token, and re-check status/selected markers when a state overrides a fill.

## Dark-only products

Dark is the default and light remains a first-class opt-in. A product may deliberately commit to **always dark** when its context is single and focused (for example a personal exam-prep workspace): fix `data-theme="dark"` and `color-scheme: dark`, consume the dark semantic tokens only, and ship no theme switch, stored preference or light-mode branches. Record the decision in the product ADR/readme so it is a deliberate choice; other products keep both modes ([0009](../decisions/0009-product-components-dark-products-and-study-flow.md)).

## Atmosphere — Signal made air

Atmosphere is not a separate palette: it is one field built from Signal alone. Four pool tokens in `tokens/tokens.css` scale `--signal` in lightness and chroma at the same hue, over ink; `tokens/atmosphere.css` arranges them with blur, grain, and an optional 25% registration grid. There is one atmosphere — no presets, no second hue.

| Token | Derivation | Role |
|---|---|---|
| `--atmosphere-base` | `--ink` | Field base |
| `--atmosphere-core` | signal `l − 0.02` | Main glow |
| `--atmosphere-deep` | signal `l − 0.13, c × 0.95` | Deep ember corners |
| `--atmosphere-bright` | signal `l + 0.02, c × 0.72` | Warm mid-light pool |
| `--atmosphere-soft` | signal `l + 0.05, c × 0.42` | Quiet halo |

Tuning tokens: `--atmosphere-blur`, `--atmosphere-grain-opacity`, `--atmosphere-grid-alpha`. The field is always ink-based with paper text; it is used as static scenery at threshold moments and never replaces Signal as a functional color or sits on controls or behind body copy. Full rules and recipe: [Atmosphere](atmosphere.md).

## Print — paper mode

Printing is always paper. `tokens/tokens.css` re-points the same light formulas inside `@media print` for all themes, so dark-first products print dark ink on paper automatically instead of light text on white. Product chrome never duplicates print hex values; the only monochrome exception is a physical print artifact like an exam cheatsheet, where black/white/gray is scoped to the printed sheet content ([layout.md](layout.md)).

## Forbidden

Fixed colors beyond the three roots · raw hex/oklch values in product code · smooth or glossy decorative gradients (only the Signal-built atmosphere field is allowed) · glows · colored shadows · extra hue families · glass/transparency effects · pure `#000`/`#fff` as text on canvas · accent fills behind body copy · status color without glyph + label.

## Open

- Data-visualization palette: monochrome series + one Signal series? Undecided.
- Atmosphere pool positions and grain strength need refinement against real screens.
