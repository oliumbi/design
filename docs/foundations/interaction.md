# Interaction

`design.oliumbi` is not a component library, but it does prescribe how interactive elements behave. These rules are the contract any component implementation should satisfy in any stack.

- Live specimens: reference site → **06 / Interaction**
- How states connect into flows: [Userflow](userflow.md)

## States come first

Every interactive element must define all five states before it is considered done:

| State | Visual behavior | Motion |
|---|---|---|
| **Default** | Resting appearance from semantic tokens | — |
| **Hover** | Inversion, one token step, or underline thickens | `--duration-fast` (140ms) |
| **Active (pressed)** | `translateY(1px)` + opacity `--opacity-active` (0.85) | `--duration-instant` (90ms) |
| **Focus-visible** | `outline: 2px solid var(--focus); outline-offset: 2px` | Instant — never animated |
| **Disabled** | opacity `--opacity-disabled` (0.4), no hover response | — |

- Focus rings use **outline**, never `box-shadow`, never `border`. They are always visible on keyboard focus. Never set `outline: none` without an equivalent replacement.
- Hover styles never apply on touch-only devices in a way that sticks. Use `@media (hover: hover)` when a hover style is essential.
- Disabled controls keep readable labels and use `disabled` / `aria-disabled`, not just a muted color.

## Stable states

- State changes happen in place. Hover, press, focus, loading, validation, errors and updated readouts never shift the layout.
- Reserve space for the longest state before it appears: a min-height for the error region, a fixed readout height for titles that wrap, tabular figures for counters, a stable width for labels that change ("Copy SVG" → "Copied").
- The error area belongs to the form whether or not an error is showing. An error message that pushes the field, button or following content down is a defect — but **reserved space is invisible when empty**: render nothing (no border, background or permanent "No errors." placeholder) until there is a real message.
- **Inspection overlays are toggles.** Editor guides such as grid/cell outlines switch off to show the clean artifact; hover and focus still reveal the target without changing the artifact. Never bake inspection guides permanently into a preview.
- Measure the region in its default, invalid and longest-content states; if anything moves, reserve more space or shorten the state.
- Practical reserves: search status + results regions, quiz shell minimum height, cheatsheet overflow status band, fixed 44px copy control, timeline readout lines, tabular counters.
- Animate progress with `transform: scaleX()` (never `width`); borders count against measured control height — outer wrappers with borders grow by `2 × hairline` so inner targets stay at `--control-height`.

## Targets

- Controls — buttons, inputs, selects, menu items, toggles — have a minimum height of `--control-height` (44px / 2.75rem). Width follows content with at least 16px horizontal padding.
- Minimum spacing between adjacent targets: `--space-2` (8px). Never shrink a control below 44px to fit a layout — restructure the layout.
- **Exemption:** inline text links and links inside dense index/navigation lists (sidebars, tables of contents, doc navigation) are exempt from the 44px height; give them clear block padding (≥ 4–8px), visible hover/focus states, and generous spacing so targets never crowd.
- Hover may shift a small glyph (for example an arrow, 4px) but never the whole target.

## Buttons

Sans 14px / weight 500, sentence case, height 44px, padding-inline 20px, optional leading/trailing glyph with 8px gap. Corner radius `--radius-sm` (4px) — small and consistent, never a pill, never square-edged like a block. No gradients, no shadows, no uppercase labels.

| Variant | Default | Hover | Use |
|---|---|---|---|
| **Signal** | bg `--accent`, text `--accent-fg`, border 1px `--accent` | bg `--accent-hover`, border `--accent-hover` | The single primary action in a view |
| **Default** | transparent, text `--fg`, border 1px `--line-strong` | **Inversion:** bg `--fg`, text `--bg`, border `--fg` | Secondary actions |
| **Ghost** | transparent, text `--fg-muted`, no border | bg `--bg-subtle`, text `--fg` | Tertiary / low-emphasis actions |
| **Disabled** | any variant at 40% opacity | none | Unavailable action |

- **One Signal button per view.** If a view seems to need two, one of them is a Default button.
- Destructive actions are Default-style buttons with `--danger` text/border (or a danger callout confirmation) — they never use Signal.
- Button labels are verbs + objects: "Save changes", "Create project", "Delete 3 items".
- Icons come from **Lucide** only (16px inline, currentColor; see [icons.md](icons.md)). No icon-only buttons without an accessible name and a tooltip.

## Links

- Inline links: color `--accent-text`, underline with `text-decoration-thickness: 1px; text-underline-offset: 0.2em`.
- Hover: underline thickness becomes `2px` (or a Rule draw underline for navigation lists). Color stays `--accent-text`.
- Visited links keep the same color — state is communicated by context, not hue.
- Navigation links are sans or mono, `--fg-muted`, hover/active `--fg`, with a **Rule draw** underline in accent for the active item.

## Selection & assessment

- Selected answers/options use neutral emphasis (outline or inversion), never Signal, so multiple-choice answers never create multiple accents. The single Signal action belongs to the step: start, check, next, retry.
- Correct/wrong states always combine status color + geometric glyph (circle = correct, square = wrong) + uppercase mono label ("Richtig" / "Falsch") + text, on both the options and the feedback callout. Feedback states the result, the correct answer when wrong, the explanation and a source link.
- Self-assessment (flipcards) uses Default + Ghost actions — no visual bias toward "known".
- Quiz/summary bars animate `transform: scaleX()` with `--ease-out`; cards reserve a minimum stage height so advancing does not jump the footer. Summary offers retry-wrong (Signal when there are wrong answers), restart and clear exits.

## Code blocks & copy control

- A code block that can be copied carries an **always-visible** 44px square control (never opacity 0 or hover-only) with a 15px Lucide `copy` icon and accessible name + title ("Code kopieren"); on success it switches to `check` and "Kopiert", on failure keeps the icon and announces the failure.
- The control keeps a fixed footprint (no width/height change, no layout shift), sits in reserved pre padding so code never runs underneath it, and is omitted in print and inside cheatsheet sheets.
- Feedback stays textual and stateful (label + aria-label), not color alone.

## Inputs & forms

- Label **above** the field: mono, uppercase, `--text-xs`, tracked, `--fg-muted`. Placeholders are not labels.
- Field: height 44px, background transparent or `--surface`, 1px solid `--line-strong`, radius `--radius-sm` (4px), text 15–16px sans `--fg`, padding-inline 12px.
- Hover: border `--fg-subtle`. Focus: `outline: 2px solid var(--focus); outline-offset: 2px`, border `--accent`.
- Placeholder: `--fg-subtle`. Helper text: 13–14px, `--fg-muted`, below the field.
- Invalid: border `--danger` + 2px `--danger` glyph + error message in `--danger` below the field, written as *what happened + what to do*. Never color alone. The message area is already reserved, so showing an error never moves the form.
- Every field has a visible label or an accessible name. Required/optional is stated in text, not just an asterisk.
- Group fields with `--space-5`; group label + field + helper tightly with `--space-2`–`--space-3`.

## Status callouts

The only sanctioned use of status color surfaces:

```
[2px status rule]  [glyph]  MONO LABEL
                   Sentence in --fg explaining what happened and what to do next.
```

- Background `--{status}-subtle`, left rule `2px solid var(--{status})`, glyph + label in `--{status}`, body text `--fg`. The left rule anchors the shape, so callouts keep square corners (`--radius-none`) or round only their right corners — never both.
- Glyphs: success = circle, warning = triangle, danger = square. Always include the label ("SUCCESS", "WARNING", "ERROR").
- Use for: form-level errors, save confirmations, limits, destructive warnings. Do not use callouts for ordinary information — plain text is enough.

## Inversion blocks

Use `--inverse-bg` / `--inverse-fg` for emphasis blocks, hover inversions, marks/tiles, and high-contrast moments (paper block on dark canvas, ink block on paper). Inversion is the system's only "depth" effect — embrace it.

## Overlays, menus, dialogs

- Panel: `--surface-raised`, `1px solid var(--line-strong)`, radius `--radius-md` (8px), **no shadow**.
- Scrim: `--scrim`. Enter with **Block reveal** (`--duration-slow`, 320ms) from the bottom edge or the triggering edge; exit with `--duration-fast` (140ms).
- Dialogs trap focus, close on `Escape`, restore focus to the trigger, and use `aria-modal` / proper roles. Menus support arrow keys and close on outside click.
- Never animate the scrim with blur or a soft glow. It simply appears.

## Atmosphere & interaction

- An atmosphere field is scenery, never an interactive surface. Controls do not sit directly on it; place forms and buttons on a solid `--bg` or `--surface` panel ([Atmosphere](atmosphere.md)).
- Nothing on or in an atmosphere field animates, including on hover.

## Interaction checklist

- [ ] All five states defined and visibly distinct
- [ ] Focus-visible outline shows on keyboard navigation, in both modes
- [ ] Targets ≥ 44px, ≥ 8px apart
- [ ] One Signal element per view
- [ ] Labels are verbs + objects; status includes glyph + label + text
- [ ] Radii correct: 4px controls, 8px panels, 0 for structural blocks/callouts
- [ ] Motion uses duration/easing tokens; reduced motion honored
- [ ] Works in dark and light without mode-specific hacks
- [ ] State changes (errors, validation, readouts, changing labels) never shift the layout
- [ ] Selection is neutral; correctness pairs status color + glyph + label + text; code copy controls are always visible, 44px and fixed-size; progress uses transform, never width
