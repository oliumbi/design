# Color

A monochrome system with one accent and three reluctant status colors. Dark mode is the primary canvas; light mode is an equal citizen built from the same semantic names.

- Token definitions: [`tokens/base.json`](../../tokens/base.json), [`tokens/semantic.dark.json`](../../tokens/semantic.dark.json), [`tokens/semantic.light.json`](../../tokens/semantic.light.json)
- CSS: [`tokens/tokens.css`](../../tokens/tokens.css)
- Live specimen: reference site → **02 / Color**

## How the color model works

```
primitives          semantic                 modes
──────────          ────────                 ─────
neutral.50   ──▶    --bg         ──▶       dark  (default)
accent.500   ──▶    --accent     ──▶       light ([data-theme="light"])
```

Product code uses **semantic tokens only**. A semantic token always means the same *role* in every mode; its value is re-pointed per mode.

## Semantic tokens

| Token | Role | Dark | Light |
|---|---|---|---|
| `--bg` | Canvas | `#0c0b0a` | `#f6f4f1` |
| `--bg-subtle` | Secondary canvas, inset bands, code | `#11100f` | `#edebe7` |
| `--surface` | Cards, panels resting on canvas | `#161513` | `#ffffff` |
| `--surface-raised` | Menus, dialogs, overlays | `#232120` | `#ffffff` |
| `--fg` | Primary text, icons | `#f6f4f1` | `#0c0b0a` |
| `--fg-muted` | Secondary text | `#a29f9b` | `#484441` |
| `--fg-subtle` | Tertiary text, metadata, placeholders | `#807c78` | `#605c58` |
| `--fg-on-accent` | Text on accent fills | `#0c0b0a` | `#0c0b0a` |
| `--inverse-bg` / `--inverse-fg` | High-contrast emphasis blocks | `#f6f4f1` / `#0c0b0a` | `#0c0b0a` / `#f6f4f1` |
| `--line` | Hairline | `rgba(246,244,241,.12)` | `rgba(12,11,10,.12)` |
| `--line-strong` | Input borders, emphasized rules | `rgba(246,244,241,.26)` | `rgba(12,11,10,.26)` |
| `--accent` | Signal root | `#f75800` | `#f75800` |
| `--accent-hover` | Signal hover | `#ff834b` | `#e04b00` |
| `--accent-text` | Accent-colored text/icons on canvas | `#ff834b` | `#b73000` |
| `--accent-subtle` | Tinted accent surface | `#310e05` | `#fef0e9` |
| `--accent-fg` | Ink on Signal | `#0c0b0a` | `#0c0b0a` |
| `--focus` | Focus outline | `#ff834b` | `#b73000` |
| `--scrim` | Overlay dim | `rgba(0,0,0,.62)` | `rgba(12,11,10,.42)` |
| `--success` / `--success-subtle` | Positive status | `#6cd092` / `#0b2516` | `#167645` / `#e1f4e6` |
| `--warning` / `--warning-subtle` | Caution status | `#e6bf5d` / `#2a2009` | `#926000` / `#fbefd2` |
| `--danger` / `--danger-subtle` | Error / destructive status | `#fd7273` / `#351313` | `#b3222b` / `#ffe8e6` |

Primitives (`--neutral-*`, `--accent-50…950`) exist only to derive semantics. Do not use them directly in product code.

## The accent: one signal, many derivatives

There is one accent hue. The root is **Signal** `accent.500` (`#f75800`) — a warm international orange, sitting at the same point between red and yellow as a Swiss poster dot and an industrial safety mark. Every accent token is a derivative of this root:

| Step | Value | Used for |
|---|---|---|
| `accent.50` / `accent.950` | `#fef0e9` / `#310e05` | Subtle tinted surfaces per mode |
| `accent.300` / `accent.400` | `#ffa37a` / `#ff834b` | Accent text and focus on dark, hover on dark |
| `accent.500` | `#f75800` | **Root** — solid fills, selection, primary actions |
| `accent.600` / `accent.700` | `#e04b00` / `#b73000` | Hover on light; accent text and focus on light |
| `accent.800–950` | `#8c1f00` … `#310e05` | Deep tints, subtle surfaces on dark |

### Rules of the signal

1. **One per view.** A view has at most one primary signal element: the primary action, the active state, the selected item, the one number that matters. Everything else is monochrome.
2. **Ink on Signal, never white.** `#f6f4f1` on `#f75800` is 3.31:1 — it fails. Ink (`--accent-fg`) is 5.95:1 and passes.
3. **Small, precise marks.** Solid accent fills are for primary actions, focus outlines, selection, small geometric marks, and one data point. Large accent fields need a deliberate editorial reason, not default chrome.
4. **Not decoration.** Static headings, icons, borders, chart series, and section backgrounds are monochrome unless the accent carries the "one thing that matters" meaning.
5. **Status is not signal.** Never use accent for errors or warnings, and never use danger red as a brand accent.

## Status colors

Status colors are a last resort, not a palette. Reach for them only when words, shape, and position are not enough — and then still say it in words.

- Always combine **three channels**: geometric glyph + text label + color.
  - `success` → circle
  - `warning` → triangle
  - `danger` → square
- Use the `-subtle` token as background, the base token for the 2px rule, glyph, and uppercase label; body copy stays `--fg`.
- A form field error uses `--danger` for the 1px border, glyph, and message. The message must state what happened and what to do next.
- Never rely on color alone. Never use success/warning/danger as decorative colors.

## Contrast (verified)

All text pairs are measured against WCAG 2.x relative luminance. Ratios below are for the semantic tokens in each mode:

| Pair | Dark | Light | Requirement |
|---|---|---|---|
| `--fg` on `--bg` | 17.9 | 17.9 | AA 4.5 · AAA 7 |
| `--fg-muted` on `--bg` | 7.5 | 8.8 | AA 4.5 · AAA 7 |
| `--fg-subtle` on `--bg` | 4.8 | 6.0 | AA 4.5 |
| `--accent-fg` on `--accent` | 5.95 | 5.95 | AA 4.5 |
| `--accent-text` on `--bg` | 8.1 | 5.6 | AA 4.5 |
| `--success` on `--success-subtle` | 8.6 | 4.9 | AA 4.5 |
| `--warning` on `--warning-subtle` | 9.2 | 4.7 | AA 4.5 |
| `--danger` on `--danger-subtle` | 6.3 | 5.6 | AA 4.5 |

The reference site renders this table **live** from computed CSS values; the figures above are regenerated by hand when tokens change.

## Forbidden

Gradients · glows · colored shadows · extra hues · glass/transparency effects · pure `#000` or `#fff` as text on canvas (use `--fg`) · accent fills behind body copy · status color without glyph + label.

## Open

- Accent root hue is a v0.1 proposal — it lives in one primitive (`accent.500`) plus the mode mappings, so it can be swapped after seeing it in real projects.
- Data-visualization palette is undecided. Expect monochrome series + a single accent series, and nothing more, unless a real need proves otherwise.
