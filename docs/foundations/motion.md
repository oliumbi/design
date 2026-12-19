# Motion

Fast, precise, quiet. Motion confirms a state change or explains where something came from. It never performs.

- Tokens: [`tokens/base.json`](../../tokens/base.json) → `motion`, [`tokens/tokens.css`](../../tokens/tokens.css)
- Motion inside flows: [Userflow](userflow.md) · over static compositions: [Layout & presentation](layout.md)
- Live specimen: reference site → **05 / Motion**

## Durations

| Token | Value | Used for |
|---|---|---|
| `--duration-instant` | 90ms | Press feedback, inversions, active states |
| `--duration-fast` | 140ms | Step-in, Wipe reveal, hover, border/color changes, exits |
| `--duration-base` | 220ms | **Rule draw**, small state transitions, expand/collapse |
| `--duration-slow` | 320ms | Small block reveals, overlays, dialogs |
| `--duration-deliberate` | 480ms | Large user-triggered block reveals — used sparingly, never on initial load |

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

The signature vocabulary is **open and documented**, not a closed pair. A move earns its place when it clarifies a state change, stays brief and quiet, and fits the motion tokens. Current moves:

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

- Use for: dialogs/overlays (`--duration-slow`), cover titles and panels revealed by a user action, in-place specimen replays, menu panels. **Not on initial page load** — primary content is visible at frame 0 so LCP is never delayed ([performance.md](performance.md)).
- No scale, no fade, no blur, no slide offset. The element stays put; only the clip moves.
- Stagger only direct siblings of a user-triggered reveal, 60–80ms apart, maximum 4–5 elements. Never hide hero or body content behind an entrance animation.

### 3 · Step-in

A small panel or question enters with a short lift and fade.

```css
/* before */ opacity: 0; transform: translateY(6px);
/* after  */ opacity: 1; transform: none;
animation: step-in var(--duration-fast) var(--ease-out) both;
```

- Use for: advancing a question or step in a task workspace, swapping a compact panel in place.
- 4–8px only; no scale, no bounce. Keep the element inside its final layout space so nothing below shifts.

### 4 · Wipe reveal

A feedback or status block sweeps in from its leading edge with a soft fade.

```css
/* before */ opacity: 0; clip-path: inset(0 100% 0 0);
/* after  */ opacity: 1; clip-path: inset(0);
animation: wipe-reveal var(--duration-fast) var(--ease-out) both;
```

- Use for: quiz feedback, save/status lines, compact confirmation blocks that appear after an action.
- Horizontal clip only, `--duration-fast`; keep the block inside its reserved space or a scrollable pane so the layout stays stable.

### Adding a move

Playroom is encouraged: when a product state change reads more clearly with a brief new move, name it, build it from motion tokens, animate only the allowed properties, and document purpose, duration, properties and reduced-motion behavior in this file + [vocabulary.md](../vocabulary.md) (plus an ADR if it is brand-level). One signature move per element; never stack moves.

## State transitions (not "animations")

- **Inversion:** hover on a default button or row swaps background and text (`--fg` ↔ `--bg`) using `--duration-instant` or `--duration-fast`. Crisp and immediate.
- **Press:** `transform: translateY(1px)` + `--opacity-active` on `:active`, `--duration-instant`. No scale.
- **Color/border changes:** `--duration-fast` with `--ease-out` or linear.
- **Accordion / expand:** height auto via grid rows or clip — `--duration-base`, `--ease-out`.
- **Focus ring:** appears instantly. Never animate the ring in.

## Choreography rules

- Motion must not delay reading or interaction. **Content is visible and interactive at frame 0.** No load-triggered reveal, replayed hero intro, opacity-0/clip-hidden start or raw animation delay on primary content; page-to-page transitions are not animated — the new view simply appears.
- Specimens and demos replay **only on an explicit Replay button click**. Never auto-play on hover, mouseenter or scroll into view. A hover demonstration (for example inversion) is a non-interactive target and is not a fake button; keyboard users replay it.
- No scroll-jacking, no parallax, no cursor followers, no infinite decorative loops, no animated gradients (atmosphere fields are static scenery), no noise animation.
- Hover may move only the 4px arrow glyph of a link/button, never the whole target.
- Only animate compositor-friendly properties: `transform`, `opacity`, `clip-path`, `color`, `background-color`, `border-color`. Never animate `width`, `height`, `top`, `left`, or `box-shadow` (there are no shadows anyway). Timeline/state ticks keep a fixed footprint and change only `transform` (e.g. `scaleY`) and background/color.
- One signature move per element. A rule-drawn header does not also block-reveal; a step-in panel does not also wipe in.
- **Section-opening rules use `--duration-base` (220ms)** for Rule draw — not the slower Block reveal duration.
- Keep the performance cost in mind: compositor-only properties and short durations, no animated filters; budgets live in [performance.md](performance.md).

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

CSS transitions and keyframe animations first. JavaScript only orchestrates: triggering an in-place state change, replaying a specimen from its explicit Replay button, or toggling state on interaction. Do not reach for an animation library unless a concrete interaction cannot be expressed cleanly in CSS + a few lines of JS.
