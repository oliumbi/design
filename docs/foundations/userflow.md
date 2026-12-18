# Userflow

A userflow is how a person moves from intent to done. Every flow has an entrance, one primary path, and a clear exit. In `design.oliumbi`, flows are calm and legible: one Signal action per view, visible state at every step, and no motion or copy that delays the next move.

[Layout & presentation](layout.md) covers how a single frame is composed; this document covers how frames connect.

## The shape of a flow

```
entrance → orientation → action → feedback → exit
```

1. **Entrance** — how the person arrived and whether they know what this is. The title, the one-line purpose, and the primary action answer that immediately. No splash screens, no onboarding carousels ahead of the task.
2. **Orientation** — where am I? Index labels (`02 / COLOR`), a sidebar with the active item in `--accent-text`, a clear page title, the current step (`02 / 03`). Orientation is mostly typography and a stable shell, not extra chrome.
3. **Action** — one primary path per view. The **Signal** button (one per view) carries it; secondary outcomes are Default buttons, tertiary ones Ghost. Escape is always visible: back, cancel, close, or Escape.
4. **Feedback** — every action gets an immediate, explicit result: hover/press inversion (90–140ms), disabled + loading label while pending, a short success sentence or the next view, an actionable error if it fails. The user never presses a button twice because nothing seemed to happen.
5. **Exit** — where next? A result leads somewhere: the created item, the next step, a clear way back, or a short completion state. Never end in a dead end.

## Rules of flow

- **One decision per screen.** If a step asks two unrelated questions, split it. If it asks nothing the previous step didn't, remove it.
- **One Signal element per view.** The primary action owns Signal. Destructive actions are never Signal — they are Default-style in `--danger` with explicit consequence copy, and ideally undoable.
- **Buttons say the outcome.** "Create project", "Save changes", "Send invite". Pending state shows the same verb as a present participle: "Creating project…" (disabled, same width so nothing jumps).
- **Prefill and default smartly.** Ask once. Never ask for something the system already knows. Preserve all input after an error.
- **Feedback is spatial.** Show errors where the action happened (inline messages on fields, banners in the form, status callouts for form-level results), not only in a corner toast.
- **Exit is part of the design.** Success states include the next logical action or a link to what was just made. Back navigation always returns where the user came from and keeps state where possible.
- **Deep links are first-class.** Every meaningful view has an addressable state (for example `#/docs/color`; theme persisted in `localStorage`). Refresh and shared links land on the same thing.
- **Motion serves navigation, not theatre.** New surfaces and overlays enter with **Block reveal** (320ms; 480ms only for hero/large panels). Progress and active navigation use **Rule draw**. Page-to-page transitions are not animated — the new view simply appears. Under reduced motion, everything is instant.
- **States change in place.** Reserve the footprint of error messages, validation, status labels, slider readouts and counters before they appear. Toggling a state must never move the surrounding layout — measure the region with its default, invalid and longest state.
- **Keyboard follows the eye.** Tab order matches visual order; focus-visible is always outlined (`2px` accent, offset 2px); dialogs trap focus and restore it to the trigger; Escape closes overlays and the grid toggle. After an action, focus stays meaningful rather than dropping to the top of the page.

## State choreography

Every data-bearing view designs four states before the happy path:

| State | Pattern |
|---|---|
| **Empty** | What this is + one next action: "No projects yet. Create your first project to get started." A quiet illustration or an atmosphere field is allowed here if it is a threshold moment. |
| **Loading** | Prefer structure-preserving skeletons or the mono label "Loading projects…". Keep layout stable; no layout jumps when content arrives or when a state changes. |
| **Error** | What happened + what to do next + a retry where sensible. Use a danger callout (square left rule, square glyph, label, plain sentence) for form- or section-level failures. Reserve its space so the message appears inside the layout instead of pushing it. |
| **Content** | The normal state. Reveal lists and panels with Block reveal where it helps orientation; never stagger long lists. |

Global states (theme, session, offline) live in a stable place in the shell and persist across navigation.

## Assessment (quiz) flow

Learning checks use immediate feedback and retry, never grading. `entrance` (start card: question count, types, shuffle, one Signal "Quiz starten") → `question` (neutral selection, one Signal "Prüfen" / "Antwort zeigen") → `feedback` (status color + geometric glyph + mono label + text, correct answer when wrong, explanation, source link, one Signal "Weiter") → `summary` (score, bar, message; "Falsche wiederholen" is the Signal action when wrong answers exist, plus restart and exits). Self-assessment flipcards use Default + Ghost. Progress animates `transform: scaleX`; the shell reserves a minimum height; every question type shares the same state grammar. Worked example: `fhnw` quizzes.

## Search flow

Search is a five-state surface: `prompt` ("Suchbegriff eingeben.") → `loading` ("Suchindex wird geladen…") → `results` (count + hairline-separated list with mono kind metadata) or `no results` ("Keine Treffer für …") → `error` ("Suchindex konnte nicht geladen werden. Lade die Seite neu und versuche es erneut."). Keep the query in the URL (`?q=`) for sharing/back; label the input; announce status politely. Reserve status and results min-height so state changes never shift the footer. Highlight matches with `--accent-subtle`, never status hues or a solid Signal fill. Worked example: `fhnw` search.

## Print & cheatsheet flow

A print-oriented view hides app chrome, offers a single Signal "Drucken / PDF" action plus a clear back link, explains the print setup (paper A4, margins "Keine", background graphics) and detects overflow live. `tokens/tokens.css` switches to paper mode under `@media print`; the sheet itself is a physical artifact (exact millimetres, monochrome values and possibly a mandated exam font scoped to the sheet). Reserve the overflow status band so the warning never moves the sheet stack. Worked example: `fhnw` cheatsheets.

## Forms & multi-step flows

- Single column, labels above fields (mono uppercase), inputs 44px, `--radius-sm`, helper text below. Validate on blur and on submit; never on every keystroke.
- Group related fields with `--space-5`; split long forms into titled fieldsets with hairline tops.
- Errors: 1px `--danger` border + square glyph + label + message naming the fix ("Enter a work email address, like name@company.com."). Put a short summary at the top only when multiple fields fail.
- Multi-step flows: show `01 / 03` in mono on the left and the step name on the right; a Rule draw progress line may sit under the header (220ms). Back is always available without losing data. The final step uses the Signal button with the concrete outcome ("Create account", not "Finish").
- Destructive confirmations: state the consequence and exact count, repeat the verb on the button ("Delete 3 files"), style with `--danger` (never Signal). Offer undo where the domain allows it.

## Threshold moments

Some steps deserve more than a form: signing in, finishing onboarding, the first empty workspace, a completed course. These are where the **atmosphere field** belongs — one Signal-built field as the scenery beside the form (login) or as the backdrop of the completion state. It never appears inside the middle of a flow, never behind body copy or controls, and never more than once in a sequence. On completion, return to calm surfaces immediately.

## Worked examples in this repo

- **Documentation reader flow** (`site/`): top bar switches **Showcase / Documentation / Mark designer**; the documentation index opens with an atmosphere cover and a numbered index of all documents; a document opens with a working breadcrumb (`Documentation / Group / Title`), chapter numeral, numbered TOC, numbered H2 chapters, and ends with the **document timeline** — a range slider with live title readout, ticks and neighbor links where releasing navigates to the chosen document. The readout reserves two lines and ticks/counters use fixed footprints, so scrubbing never shifts the card. TOC anchors scroll smoothly without changing the route; every page is deep-linkable (`#/docs/color`); documentation hides the grid toggle because grid inspection belongs to the showcase; on mobile the sidebar becomes a sticky horizontal numbered document navigation.
- **Theme flow**: Dark / Light segmented control in the top bar, one click, instant re-map of tokens, persisted across reloads and across Showcase ↔ Documentation ↔ Mark designer; all live swatches and contrast ratios recompute in place. A 2px Signal reading-progress line under the top bar tracks position on every view.
- **Mark designer flow** (`#/designer`, its own tab): on desktop a full-viewport workspace fills the area below the top bar as one connected surface — compact header, workspace bar (shape/error status, toggleable **Grid** overlay, **Family** presets), a 7/5 body with the large preview stage and borderless first-class notation pane, and a flat reference strip with command tiles and a 2 × 2 corner key (`!tl` top-left … `!br` bottom-right). Type `sqr`, `tri`, `arc` notation and the preview redraws live; parser feedback keeps its reserved height but stays invisible while valid, so invalid lines appear without shifting the editor. Click grid cells to toggle `sqr x,y` (Signal cells disabled, occupied cells outlined); turning Grid off hides all outlines while cells stay clickable on hover/focus. Presets load design/apps/fhnw; Generate composes a random valid mark; Copy SVG switches its icon to a check on success while keeping its width — immediate feedback, keyboard-accessible, no animation needed.
- **fhnw study flows** (reference product): dark-first top bar with Dunkel/Hell switch; grouped module sidebar; search prompt/loading/results/no-results/error with `?q`; quiz start → question → feedback → summary → retry wrong; cheatsheet toolbar → print preview → overflow guard. Field test recorded in [0007](../decisions/0007-mark-designer-workspace-and-fhnw-field-test.md).
- **Login reference** (Studio in `apps`): atmosphere scenery panel beside a solid form panel; username/password fields with labels above; Signal submit; while pending the button disables and reads "Signing in…"; failures surface in an error callout below the form; success navigates straight to the workspace.

## Checklist

- [ ] The flow's goal is one sentence; every screen serves it
- [ ] One primary path per view, one Signal element, visible escape
- [ ] Entrances, pending, error, empty and success states are designed, not implied
- [ ] Buttons name outcomes; errors say what happened and what to do next; input survives errors
- [ ] Deep-linkable, keyboard-operable, focus-visible, reduced-motion safe in both modes
- [ ] States change in place: errors, validation, readouts and status labels have reserved space that stays invisible while empty; inspection overlays toggle
- [ ] Search, quiz and print flows define their full state sets; print uses paper mode (tokens) and honors print-artifact exceptions
- [ ] Threshold moments get at most one atmosphere field; nothing else in the flow does
- [ ] No dead ends: every exit offers a next step or a clear way back
