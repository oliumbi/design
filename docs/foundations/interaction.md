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
| **Focus-visible** | `outline: 2px solid var(--focus); outline-offset: 2px` — inside inverse blocks use `--focus-inverse` | Instant — never animated |
| **Disabled** | readable neutral state; a filled Signal button demotes to neutral surface (`--surface`) / `--line-control` boundary / `--fg-muted` text at full opacity; other variants may use `--opacity-disabled` | none |

- Focus rings use **outline**, never `box-shadow`, never `border`. They are always visible on keyboard focus. Never set `outline: none` without an equivalent replacement.
- **Focus on inverse blocks:** `--focus` (= `--accent-text`) is tuned for the normal canvas and fails 3:1 on `--inverse-bg` in dark mode (2.22:1). Inverse blocks (document timeline, editorial interlude, Mark designer tile preview) set `--focus: var(--focus-inverse)`: dark mode uses the light-mode accent-text formula (5.55:1 on paper), light mode uses the dark-mode formula (8.07:1 on ink). Print follows light.
- Hover styles never apply on touch-only devices in a way that sticks. Use `@media (hover: hover)` when a hover style is essential.
- Disabled controls keep readable labels and use `disabled` / `aria-disabled`, not just a muted color. Never fade a filled Signal action until its label fails contrast; demote filled disabled actions to a neutral readable state instead.

## Stable states

- State changes happen in place. Hover, press, focus, loading, validation, errors and updated readouts never shift the layout.
- Reserve space for the longest state before it appears: a min-height for the error region, a fixed readout height for titles that wrap, tabular figures for counters, a stable width for labels that change ("Copy SVG" → "Copied").
- The error area belongs to the form whether or not an error is showing. An error message that pushes the field, button or following content down is a defect — but **reserved space is invisible when empty**: render nothing (no border, background or permanent "No errors." placeholder) until there is a real message.
- **Inspection overlays are toggles.** Editor guides such as grid/cell outlines switch off to show the clean artifact; hover and focus still reveal the target without changing the artifact. Never bake inspection guides permanently into a preview.
- Measure the region in its default, invalid and longest-content states; if anything moves, reserve more space or shorten the state.
- **Measure at the narrowest supported width.** The longest error or status copy usually wraps worst at 320px: render it at 320, 390 and 1440 before choosing a reserve. Worked example: Studio's sign-in failure copy is 100.4px tall at all three widths inside a measured 7rem (112px) slot, so the heading, inputs, submit and form height move 0px; the slot stays invisible while empty.
- Practical reserves: search status + results regions, quiz shell minimum height, cheatsheet overflow status line, fixed 44px copy control, timeline readout lines, tabular counters.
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
| **Default** | transparent, text `--fg`, border 1px `--line-control` | **Inversion:** bg `--fg`, text `--bg`, border `--fg` | Secondary actions |
| **Ghost** | transparent, text `--fg-muted`, no border | bg `--bg-subtle`, text `--fg` | Tertiary / low-emphasis actions |
| **Disabled** | Signal demotes to `--surface` + `--line-control` boundary + `--fg-muted` readable label at full opacity; Default/Ghost may use `--opacity-disabled` | none | Unavailable action |

All control boundaries (buttons, inputs, segmented controls, toggle/replay controls, copy controls) use the opaque **`--line-control`** token (alias of `--fg-subtle`, ≥ 3:1 on `--bg`, `--bg-subtle`, `--surface`, `--surface-raised` and `--surface-overlay` in both modes). Translucent `--line` / `--line-strong` are dividers only.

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

- Selected answers/options use neutral emphasis (outline or inversion), never Signal, so multiple-choice answers never create multiple accents. The single Signal action belongs to the step: check, next, retry (start only if a start step exists).
- **Question navigator:** a quiz shows one 44px button per question, with current state and an answered correctness glyph (8px / `--space-2` circle = correct, square = incorrect) + status color + accessible label. Any question can be selected; answered questions can be revisited and reviewed.
- **Shuffled choices:** single- and multiple-choice display order is shuffled per attempt while original answer indices are preserved and remapped. True/false keeps its conventional order; ordering items are shuffled. Authored JSON stays in canonical order.
- Correct/wrong states always combine status color + geometric glyph (circle = correct, square = wrong) + uppercase mono label ("Correct" / "Incorrect" or content-language equivalent) + text, on both the options and the feedback callout. Post-answer states stay at full contrast; **state markers override inverted fills** (for example success/subtle fill + success text) rather than placing state text on top of an inverted selected fill. Checking produces a **first-class result callout** (`--{status}-subtle` background, 2px status left rule, glyph + mono label + title) with the correct answer when wrong, the explanation and a new-tab source link; for choice/order questions it sits before the options (after the revealed answer for flipcards). Inline code in prompts/options/feedback/review renders as readable chips; review titles render inline Markdown, never raw backticks.
- **Source links open in a new tab** (`target="_blank" rel="noopener noreferrer"`, with an accessible new-tab hint) so unfinished quiz state is never destroyed by navigation.
- Self-assessment (flipcards) uses Default + Ghost actions — no visual bias toward "known".
- Focus moves deliberately on re-render: prompt/question heading on navigation, feedback after checking, results heading on completion. Controls never silently lose focus to `body`.
- **Stable top action bar (fhnw-local):** the reference quiz workspace reserves a top action bar with fixed minimum height and a stable primary-button footprint (15rem on desktop; full-width on mobile). Selecting an option, checking, showing feedback and advancing change only the question content below; the button never jumps, resizes or scrolls away. On desktop the workspace spans available width and fills the viewport with the content pane scrolling internally in short windows; on mobile the bar stacks meta above the action and sticks under the global header (`--header-h`) while the page scrolls. Base-layer first: no wrapper cards around options or content; result feedback is a framed status callout.
- Bars animate `transform: scaleX()` with `--ease-out`; cards reserve a minimum stage height so advancing does not jump the footer. Results offer retry-wrong (Signal when wrong answers exist), restart and a clear exit, plus a review list that links back to every question.

## Code blocks & copy control

- Fenced code renders as a lifted `.code-block` (`--bg-subtle`, hairline border, `--radius-md`) with a mono language label in a 44px `.code-head`; inline code uses subtle chips (dropped inside headings). Cheatsheet sheets keep their dense plain `pre`.
- A code block that can be copied carries an **always-visible** 44px square control (never opacity 0 or hover-only) with a 15px Lucide `copy` icon and accessible name + title ("Copy code" in English chrome; content-language equivalent where chrome is localized); on success it switches to `check` and the label/aria-label "Copied" plus a live status "Code copied.", on failure it keeps the copy icon, marks the failure textually and announces what to do next.
- States: default, hover (inversion), active (`translateY(1px)` + `--opacity-active`), focus-visible outline, disabled (`--opacity-disabled`, no hover), copied (inverted, check icon), failed (`--danger` boundary + stable text state). `--line-control` bounds it.
- The control keeps a fixed footprint (44 × 44px, no width/height change, no layout shift), sits in the reserved corner/head so code never runs underneath it, and is omitted in print and inside cheatsheet sheets.
- Feedback stays textual and stateful (label + aria-label + live status), not color alone.
- In the **Mark designer**, Copy SVG follows the same pattern but is **disabled while parser errors exist** — partial SVG can never be copied; when valid it copies the standalone ink-tile/paper-glyph/Signal-square SVG, detects clipboard failure and announces it with a fixed-width `Copied` / `Copy SVG` label.
- **Mark designer cell controls:** the 4 × 4 overlay is 12 free-cell buttons + 4 disabled Signal-region buttons (`x3–4, y3–4`). Free cells are ≥ 44px quarter-tile targets; a free cell reads "Add sqr x,y" (`aria-pressed="false"`), a single-square cell reads "Remove sqr x,y" (`aria-pressed="true"`) and removes it, and a cell covered by another shape has **no** `aria-pressed`, reads "Cell x, y is covered by another shape" and announces that state on activation without changing the notation. Grid-off still reveals the target on hover/focus. The notation deep-links (`#/designer?notation=…`) and persists in storage.

## Inputs & forms

- Label **above** the field: mono, uppercase, `--text-xs`, tracked, `--fg-muted`. Placeholders are not labels.
- Field: height 44px, background transparent or `--surface`, 1px **`--line-control`** boundary (opaque, ≥ 3:1 against the field/page; translucent `--line-strong` composites to only ~1.8–2.2:1 and is a divider, not a boundary), radius `--radius-sm` (4px), text 15–16px sans `--fg`, padding-inline 12px.
- Hover: border `--fg-muted`. Focus: `outline: 2px solid var(--focus); outline-offset: 2px`, border `--accent`.
- Placeholder: `--fg-subtle`. Helper text: 13–14px, `--fg-muted`, below the field.
- Invalid: border `--danger` + 2px `--danger` glyph + error message in `--danger` below the field, written as *what happened + what to do*. Never color alone. The message area is already reserved, so showing an error never moves the form.
- **Validation speaks the chrome language.** Never show the browser's native `validationMessage` (it follows the browser UI language and mixes English into localized chrome). Strip native constraint attributes and own the messages in the same validation pass as cross-field rules (password policy, matching confirmation, date ranges).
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
- Use for: form-level errors, save confirmations, limits, destructive warnings and post-answer quiz results (correct/incorrect tints with the result title, explanation and source). Do not use callouts for ordinary information — plain text is enough.

## Inversion blocks

Use `--inverse-bg` / `--inverse-fg` for emphasis blocks, hover inversions, marks/tiles, and high-contrast moments (paper block on dark canvas, ink block on paper). Inversion is the system's only "depth" effect — embrace it. Interactive elements inside an inverse block inherit `--focus: var(--focus-inverse)` so focus stays ≥ 3:1 on the inverted surface.

## Overlays, menus, dialogs

- Panel: `--surface-overlay` (dark ink `l + 0.065`, darker than raised cards; light `--surface-raised`), `1px solid var(--line-strong)`, radius `--radius-md` (8px), **no shadow**. Standalone cards keep `--surface-raised`.
- Anchored menus and selects match their trigger width (`--anchor-width`) and align to its edge with a 6px vertical offset — never wider than the trigger and never shifted sideways when the trigger already fits the viewport. Selects open below the trigger instead of covering it. Dense picker popovers stay compact, align to the trigger's leading edge and never exceed the trigger width.
- Dense picker overlays (date/time pickers) may use a 36px cell grid for day cells and their own header controls with 16px popover padding; standalone controls and picker triggers stay 44px. Date + time is one control: the popover holds the calendar and a time row.
- Scrim: `--scrim`. Enter with **Block reveal** (`--duration-slow`, 320ms) from the bottom edge or the triggering edge; exit with `--duration-fast` (140ms).
- Dialogs trap focus, close on `Escape`, restore focus to the trigger, and use `aria-modal` / proper roles. Menus support arrow keys and close on outside click.
- Never animate the scrim with blur or a soft glow. It simply appears.

## Atmosphere & interaction

- An atmosphere field is scenery, never an interactive surface. Controls do not sit directly on it; place forms and buttons on a solid `--bg` or `--surface` panel ([Atmosphere](atmosphere.md)).
- Nothing on or in an atmosphere field animates, including on hover.

## Interaction checklist

- [ ] All five states defined and visibly distinct
- [ ] Focus-visible outline shows on keyboard navigation, in the product's intended mode(s)
- [ ] Targets ≥ 44px, ≥ 8px apart (dense picker cells 36px inside their overlay; standalone controls 44px)
- [ ] One Signal element per view
- [ ] Labels are verbs + objects; status includes glyph + label + text
- [ ] Radii correct: 4px controls, 8px panels, 0 for structural blocks/callouts
- [ ] Motion uses duration/easing tokens; reduced motion honored
- [ ] Works in dark and light without mode-specific hacks — or is a deliberately dark-only product with fixed dark tokens and no theme controls/branches (recorded in its ADR)
- [ ] State changes (errors, validation, readouts, changing labels) never shift the layout
- [ ] Selection is neutral; correctness pairs status color + glyph + label + text; code copy controls are always visible, 44px and fixed-size; progress uses transform, never width
- [ ] Disabled filled actions demote to a readable neutral state; control boundaries use `--line-control` and composite to ≥ 3:1 on their surface; focus in inverse blocks uses `--focus-inverse`
- [ ] Mark designer exposes 16 cells (12 free + 4 fixed Signal), truthful add/remove/covered states, ≥ 44px targets, Copy SVG disabled on errors, notation persisted/deep-linked
- [ ] Learning workspaces allow jump/review, shuffle choices with remapped answers, open sources in a new tab, preserve state, move focus deliberately and keep post-answer markers readable; a first-class result callout appears before options; inline code chips/code blocks stay readable; the primary step action keeps a fixed footprint across states and stays anchored while content scrolls below (fhnw: stable top action bar, stacked/sticky under the global header on mobile)
