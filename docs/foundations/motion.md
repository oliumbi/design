# Motion

Fast, precise, quiet. Motion confirms a state change or explains where something came from. It never performs.

- Tokens: [`tokens/base.json`](../../tokens/base.json) → `motion`, [`tokens/tokens.css`](../../tokens/tokens.css)
- Motion inside flows: [Userflow](userflow.md) · over static compositions: [Layout & presentation](layout.md)
- Live specimen: reference site → **05 / Motion**

## Durations

| Token | Value | Used for |
|---|---|---|
| `--duration-instant` | 90ms | Press feedback, inversions, active states |
| `--duration-fast` | 140ms | Hover, border/color changes, exits |
| `--duration-base` | 220ms | **Rule draw**, small state transitions, expand/collapse |
| `--duration-slow` | 320ms | Small block reveals, overlays, dialogs |
| `--duration-deliberate` | 480ms | Large block reveals, hero moments — used sparingly |

Nothing in `design.oliumbi` runs longer than 480ms. If a transition feels like it needs more time, the choreography is wrong.

## Easings

| Token | Value | Character |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | **Signature settle.** Fast start, soft landing. Default for entrances and reveals. |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Symmetric movement, position swaps |
| `--ease-in` | `cubic-bezier(0.5, 0, 0.75, 0)` | Exits only (pair with short durations) |
| `--ease-linear` | `linear` | Progress bars, loading indicators, opacity cross-fades |

No spring physics, no bounce, no elastic, no custom easing curves beyond these unless an ADR adds one.

## Signature moves

Only two. They are the only "animations" that belong to the brand.

### 1 · Rule draw

A rule reveals itself from left to right as if being drawn along the grid.

```css
/* before */ transform: scaleX(0);
/* after  */ transform: scaleX(1);
transform-origin: left center;
transition: transform var(--duration-base) var(--ease-out);
```

- Use for: section-opening hairlines, active navigation underlines, hover underlines on links, progress rules.
- 1px or 2px rule only. No fade, no vertical draw, no grow-from-center.
- Hover underlines may use `--duration-fast` for a snappier feel.

### 2 · Block reveal

A block unveils by clipping upward, revealing its content in place — the way a panel slides off a print.

```css
/* before */ clip-path: inset(0 0 100% 0);
/* after  */ clip-path: inset(0 0 0 0);
transition: clip-path var(--duration-deliberate) var(--ease-out); /* --duration-slow for small blocks */
```

- Use for: display statements on load, media and specimen panels, dialogs/overlays (`--duration-slow`), menu panels.
- No scale, no fade, no blur, no slide offset. The element stays put; only the clip moves.
- Stagger only direct siblings, 60–80ms apart, maximum 4–5 elements.

## State transitions (not "animations")

- **Inversion:** hover on a default button or row swaps background and text (`--fg` ↔ `--bg`) using `--duration-instant` or `--duration-fast`. Crisp and immediate.
- **Press:** `transform: translateY(1px)` + `--opacity-active` on `:active`, `--duration-instant`. No scale.
- **Color/border changes:** `--duration-fast` with `--ease-out` or linear.
- **Accordion / expand:** height auto via grid rows or clip — `--duration-base`, `--ease-out`.
- **Focus ring:** appears instantly. Never animate the ring in.

## Choreography rules

- Motion must not delay reading or interaction. Content is visible and interactive at frame 0.
- No scroll-jacking, no parallax, no cursor followers, no infinite decorative loops, no animated gradients (atmosphere fields are static scenery), no noise animation.
- Hover may move only the 4px arrow glyph of a link/button, never the whole target.
- Only animate compositor-friendly properties: `transform`, `opacity`, `clip-path`, `color`, `background-color`, `border-color`. Never animate `width`, `height`, `top`, `left`, or `box-shadow` (there are no shadows anyway).
- One signature move per element. A rule-drawn header does not also block-reveal.

## Reduced motion (required)

Every implementation must honor `prefers-reduced-motion: reduce`: reveals become immediate, durations collapse to `0.01ms`, and transitions are removed. State changes still occur — background, color, border and content update instantly. Static specimens show their final state instead of waiting to be replayed.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Implementation

CSS transitions and keyframe animations first. JavaScript only orchestrates: triggering a reveal via `IntersectionObserver`, replaying a specimen, or toggling state on interaction. Do not reach for an animation library unless a concrete interaction cannot be expressed cleanly in CSS + a few lines of JS.
