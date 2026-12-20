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
--surface-raised: oklch(from var(--ink) calc(l + 0.10) c h);          /* ink, raised cards    */
--surface-overlay: oklch(from var(--ink) calc(l + 0.065) c h);        /* ink, floating overlay */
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
| `--surface-raised` | Standalone cards, raised panels | ink `l + 0.10` | `#232120` |
| `--surface-overlay` | Floating overlays: menus, dialogs, popovers, tooltips | ink `l + 0.065` | `#1a1918` |
| `--fg` | Primary text, icons | `--paper` | `#f6f4f1` |
| `--fg-muted` | Secondary text | paper `l − 0.264` | `#a19f9c` |
| `--fg-subtle` | Tertiary text, metadata, placeholders | paper `l − 0.379` | `#7e7d7a` |
| `--inverse-bg` / `--inverse-fg` | High-contrast emphasis blocks | paper / ink | `#f6f4f1` / `#0c0b0a` |
| `--line` | Hairline | paper at 12% | — |
| `--line-strong` | Strong rule / divider (never a control boundary) | paper at 26% | — |
| `--line-control` | Control boundary (inputs, buttons, segmented, toggles, copy) | `--fg-subtle` (opaque) | `#7e7d7a` |
| `--accent` | Signal root | `--signal` | `#f75800` |
| `--accent-hover` | Signal hover (and accent text on dark) | signal `l + 0.075, c × 0.80, h + 3` | `#ff834c` |
| `--accent-text` | Accent text, links, icons | `--accent-hover` | `#ff834c` |
| `--accent-subtle` | Tinted accent surface | signal `l − 0.446, c × 0.29, h − 4` | `#310e05` |
| `--accent-fg` | Ink on Signal | `--ink` | `#0c0b0a` |
| `--focus` | Focus outline on regular surfaces | `--accent-text` | `#ff834c` |
| `--focus-inverse` | Focus outline inside inverse blocks | light accent-text formula: signal `l − 0.15, c × 0.855, h − 4.5` | `#b73100` |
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
| `--surface-raised` | Standalone cards, raised panels | `--surface` | `#ffffff` |
| `--surface-overlay` | Floating overlays | `--surface-raised` | `#ffffff` |
| `--fg` | Primary text | `--ink` | `#0c0b0a` |
| `--fg-muted` | Secondary text | paper `l − 0.578` | `#464542` |
| `--fg-subtle` | Tertiary text | paper `l − 0.491` | `#5e5c5a` |
| `--inverse-bg` / `--inverse-fg` | Emphasis blocks | ink / paper | `#0c0b0a` / `#f6f4f1` |
| `--line` / `--line-strong` | Hairline / strong rule (dividers, not control boundaries) | ink at 12% / 26% | — |
| `--line-control` | Control boundary | `--fg-subtle` (opaque) | `#5e5c5a` |
| `--accent` | Signal root | `--signal` | `#f75800` |
| `--accent-hover` | Signal hover | signal `l − 0.052, c × 0.94, h − 1` | `#e04b00` |
| `--accent-text` | Accent text, links, icons | signal `l − 0.15, c × 0.855, h − 4.5` | `#b73100` |
| `--accent-subtle` | Tinted accent surface | signal `l + 0.298, c × 0.087, h + 8` | `#fef0e9` |
| `--accent-fg` | Ink on Signal | `--ink` | `#0c0b0a` |
| `--focus` | Focus outline on regular surfaces | `--accent-text` | `#b73100` |
| `--focus-inverse` | Focus outline inside inverse blocks | dark accent-text formula: signal `l + 0.075, c × 0.80, h + 3` | `#ff834c` |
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

All pairs are computed from the formulas above in WCAG 2.x relative luminance and checked by `npm run check` in both modes; the reference site's live table recomputes them per mode. `tokens/base.json` is an internal manifest (not DTCG) and is synced to `tokens/tokens.css`, whose light and `@media print` blocks must stay identical.

**Text pairs** (threshold 4.5:1 AA, 7:1 AAA):

| Pair | Dark | Light | Threshold |
|---|---|---|---|
| `--fg` on `--bg` | 17.9 | 17.9 | AA 4.5 · AAA 7 |
| `--fg-muted` on `--bg` | 7.5 | 8.8 | AA 4.5 · AAA 7 |
| `--fg-subtle` on `--bg` | 4.8 | 6.0 | AA 4.5 · AAA 7 |
| `--fg-muted` on `--bg-subtle` | 7.2 | 8.1 | AA 4.5 · AAA 7 |
| `--fg-muted` on `--surface` | 6.9 | 9.6 | AA 4.5 · AAA 7 |
| `--fg-muted` on `--surface-raised` | 6.1 | 9.6 | AA 4.5 · AAA 7 |
| `--fg-muted` on `--surface-overlay` | 6.6 | 9.6 | AA 4.5 · AAA 7 |
| `--fg` on `--surface` | 16.6 | 19.7 | AA 4.5 · AAA 7 |
| `--fg` on `--surface-raised` | 14.6 | 19.7 | AA 4.5 · AAA 7 |
| `--fg` on `--surface-overlay` | 15.9 | 19.7 | AA 4.5 · AAA 7 |
| `--accent-fg` on `--accent` | 5.9 | 5.9 | AA 4.5 · AAA 7 |
| `--accent-fg` on `--accent-hover` | 8.1 | 4.8 | AA 4.5 · AAA 7 |
| `--accent-text` on `--bg` | 8.1 | 5.5 | AA 4.5 · AAA 7 |
| `--accent-text` on `--surface` | 7.5 | 6.1 | AA 4.5 · AAA 7 |
| `--accent-text` on `--accent-subtle` | 7.2 | 5.5 | AA 4.5 · AAA 7 |
| `--success` on `--success-subtle` | 8.6 | 4.9 | AA 4.5 · AAA 7 |
| `--warning` on `--warning-subtle` | 9.1 | 4.6 | AA 4.5 · AAA 7 |
| `--danger` on `--danger-subtle` | 6.2 | 5.6 | AA 4.5 · AAA 7 |
| `--danger` on `--bg` | 7.3 | 6.0 | AA 4.5 · AAA 7 |
| `--danger` on `--surface` | 6.8 | 6.6 | AA 4.5 · AAA 7 |
| `--fg` on `--success-subtle` | 14.8 | 17.1 | AA 4.5 · AAA 7 |
| `--fg` on `--warning-subtle` | 14.6 | 17.2 | AA 4.5 · AAA 7 |
| `--fg` on `--danger-subtle` | 15.2 | 16.8 | AA 4.5 · AAA 7 |

**UI pairs** (boundaries, focus rings, glyphs: threshold 3:1):

| Pair | Dark | Light | Threshold |
|---|---|---|---|
| `--focus` on `--bg` | 8.1 | 5.5 | UI 3:1 |
| `--focus` on `--bg-subtle` | 7.8 | 5.1 | UI 3:1 |
| `--focus` on `--surface` | 7.5 | 6.1 | UI 3:1 |
| `--focus` on `--surface-raised` | 6.6 | 6.1 | UI 3:1 |
| `--focus` on `--surface-overlay` | 7.2 | 6.1 | UI 3:1 |
| `--focus-inverse` on `--inverse-bg` | 5.5 | 8.1 | UI 3:1 |
| `--line-control` on `--bg` | 4.8 | 6.0 | UI 3:1 |
| `--line-control` on `--bg-subtle` | 4.6 | 5.6 | UI 3:1 |
| `--line-control` on `--surface` | 4.4 | 6.6 | UI 3:1 |
| `--line-control` on `--surface-raised` | 3.9 | 6.6 | UI 3:1 |
| `--line-control` on `--surface-overlay` | 4.2 | 6.6 | UI 3:1 |

**Surface and composite rules:** small text uses `--fg-muted` on `--bg-subtle`, `--surface`, `--surface-raised` and `--surface-overlay`; `--fg-subtle` is verified on `--bg` (4.8 dark / 6.0 light) but drops to **4.41:1 on `--surface` in dark mode**. Translucent `--line` / `--line-strong` borders composite to only **1.30–1.38** (line) and **1.81–2.23** (line-strong) — hairlines/dividers, never control boundaries. **`--line-control`** is opaque and clears 3:1 on every surface (minimum 3.87 on dark `--surface-raised`). **`--focus-inverse`** clears 3:1 on `--inverse-bg` (5.55 dark / 8.07 light) where `--focus` fails in dark mode (2.22). Disabled Signal actions use `--surface` + `--line-control` + `--fg-muted` (6.9/9.6) at full opacity. Floating overlays use `--surface-overlay` (dark ink `l + 0.065`, ≈ `#1a1918`; light and print `--surface-raised`), so menus and dialogs sit darker than raised cards while still clearing 3:1; `--fg-muted` clears 6.6:1 and `--line-control` 4.2:1 on it in dark mode. Changing a root or formula requires re-running `npm run check`.

## Data & imagery

- **Charts, tables and sparklines:** neutral monochrome series; at most one Signal-highlighted series or key point. Status colors appear only for real status, always with glyph + label + text.
- **Photography and illustration:** treat photography as ink/paper **duotone or halftone**; no glossy full-color photography by default. Illustrations use flat ink/paper geometric forms.

## Dark-only products

Dark is the default and light remains a first-class opt-in. Any product may deliberately commit to **always dark** by explicit decision (ADR 0012): fix `data-theme="dark"` and `color-scheme: dark`, consume the dark semantic tokens only, and ship no theme switch, stored preference or light-mode branches. Record the decision in the product ADR/readme so it is a deliberate choice; other products keep both modes ([0009](../decisions/0009-product-components-dark-products-and-study-flow.md)).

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

- Atmosphere pool positions and grain strength in real screens (revisit with the next product).
