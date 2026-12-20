# 0019 · Overlay surface, anchored popups and dense pickers

- **Status:** Accepted
- **Date:** 2026-12-20
- **Amends:** [0018](0018-measured-stable-space-informative-thresholds-and-studio-workflow.md), [0012](0012-open-questions-resolved-fhnw-refinement-and-mark.md)
- **Supersedes:** —

## Context

Using Studio daily exposed three gaps in the contract:

1. **Overlays were too light in dark mode.** Floating surfaces used
   `--surface-raised` (ink lifted by `+0.10`), the same token as standalone
   raised cards. On the near-black canvas a menu or confirmation read as a
   bright grey slab — louder than the content it was supposed to sit above.
   The token system had no distinct value for floating overlays, so apps had to
   either accept the bright card surface or invent a local formula.
2. **Anchored popups ignored their trigger.** Menus and selects were allowed to
   be wider than the element that opened them and could be pushed sideways by
   collision padding (for example a 16rem rail menu starting 8px to the right of
   its trigger). That breaks the alignment grid and makes a small trigger feel
   disconnected from its menu.
3. **Date and time pickers were oversized and awkward.** A 7 × 44px calendar
   grid plus a separate time field made the popover larger than most forms
   around it, with uneven inner spacing and no shared control for date + time.
   The 44px control rule had no dense-grid allowance, so pickers could not
   become compact without silently violating the contract.

## Decisions

1. **Dedicated overlay surface token.** Add `--surface-overlay`:
   - dark: `oklch(from var(--ink) calc(l + 0.065) c h)` (≈ `#1a1918`) — quieter
     than `--surface-raised` (`+0.10`) and clearly above `--surface` (`+0.046`),
     so overlays sit just above the scrim instead of glowing over it;
   - light and print: `var(--surface-raised)` (white).
   All floating overlays use `--surface-overlay` + 1px `--line-strong` +
   `--radius-md` + `--scrim`, no shadow: menus, selects, popovers, tooltips,
   dialogs and alert dialogs. Standalone raised cards and panels keep
   `--surface-raised`. Contrast is verified for `--fg-muted`, `--fg`, `--focus`
   and `--line-control` on `--surface-overlay` in both modes and in print.
2. **Anchored popups match their trigger.** Menus and selects take the trigger
   width (`--anchor-width`) and align to the trigger edge (`start`, or `end`
   where the trigger sits at the right edge), with no horizontal offset; selects
   open below the trigger instead of covering it. Collision handling keeps a
   popup inside the viewport but never shifts a trigger that already fits. The
   vertical offset stays 6px. Menus are never wider than their trigger; if a
   trigger is narrow, the trigger itself grows to fit its label rather than the
   menu growing past it. Dense picker popovers are not stretched to a wide
   field's width: they stay compact, align to the trigger's leading edge and
   never exceed the trigger width.
3. **Dense picker grids.** Inside a floating picker overlay, calendar day cells
   and the picker's own header controls may use a 36px dense grid (still above
   the WCAG 2.2 AA 24px minimum) with 16px popover padding, compact weekday
   labels and no full cell lattice. A date + time picker is one control: the
   trigger shows date and time, and the popover holds the calendar plus a time
   row (and an optional clear action for nullable dates) instead of a second
   field beside it. Standalone controls — buttons, inputs, selects, menu items,
   toggles, picker triggers — remain 44px.
4. **Version & registry.** Version **v0.19**; the documentation registry gains
   this record (**37 documents**). This record amends 0018 (overlay and picker
   rules) and 0012 (the dense-grid exception to the 44px control rule).

## Consequences

- Dark-mode overlays are darker than cards, so menus, dialogs and tooltips read
  as floating layers over the scrim without relying on shadows.
- Popups line up with their trigger and never overhang the rail or a form field;
  collision padding no longer introduces a visible horizontal offset.
- Date + time picking is one compact control, aligned to the form grid and
  consistent in padding; dense picker cells are a documented exception rather
  than an accidental violation.
- Apps that copied the old overlay formula must switch to `--surface-overlay`;
  `--surface-raised` remains for cards and standalone panels.
- The rules stay product-agnostic; Studio's concrete picker, upload dropzone
  and record-editor grid live in `web/sites/studio/DESIGN.md`.

## Open questions

- **Apps adapter** — partially resolved: Studio's v0.19 pass applies the
  tokens, leaves, grouped rail, record headers, measured state slots, overlay
  surface, anchored popups, dense pickers and Base UI validation; the root site
  carries both modes. There is still no shared app component package; review
  before generalizing across other apps surfaces.
- **Atmosphere in real screens** — first real pass on Studio's login and site
  cover plus the oliumbi.ch cover and the 2026-12 responsive audit; revisit
  pool positions, grain strength and large-panel cost against real devices.
- **Notation tooling** — deferred: a shared parser and editor package so code,
  documentation and print use one implementation of the notation.
- **Automated layout-shift guard** — reserves are measured manually with a
  Playwright probe today; wire a reusable probe into app verification so every
  error/status state keeps a zero-shift guard.
