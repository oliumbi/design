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
- **Motion serves navigation, not theatre.** New surfaces and overlays enter with **Block reveal** (320ms; 480ms only for large panels). Progress and active navigation use **Rule draw** (`--duration-base`, 220ms). Content is visible at frame 0 — no load-triggered hero reveals, no stagger on initial paint, and page-to-page transitions are not animated: the new view simply appears. Under reduced motion, everything is instant.
- **Language follows the product.** Chrome is one language as a whole (English for `design.oliumbi` and `fhnw.oliumbi`); content regions keep the module/exam language (German by default for `fhnw`, even when source material is English) and carry `lang` attributes under `<html lang="en">`. Never translate content into the chrome language; keep technical terms, identifiers and code exact ([Voice](voice.md), [Layout](layout.md)).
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

Learning checks use immediate feedback and retry, never grading. A quiz is a **dedicated learning workspace**, not a documentation page: compact title, direct entry at question 1 (no start-screen fluff), persistent **question navigator** and a main question card. Selection is neutral; checking reveals a first-class status callout (tint, 2px rule, glyph + mono label + title) with the correct answer when wrong, the explanation and a source link that opens in a new tab — placed before the options for choice/order and after the revealed answer for flipcards. Single/multiple-choice options are shuffled per attempt with authored answer indices remapped; ordering items are shuffled. Every question can be selected from the navigator and answered questions revisited; keyboard focus moves to the prompt on navigation, feedback after checking and the results heading on completion. The primary Signal action belongs to the step (`Check answer`, `Next question` / `View results`, `Retry wrong answers`) and, in `fhnw`, lives in a stable top action bar with a fixed footprint; disabled filled actions demote to a readable neutral state. Results include score, bar, next steps (retry wrong / back to quizzes / restart) and a review list whose titles render inline Markdown; summary review links go back to the module quiz list rather than an unrelated page. Worked example: `fhnw` quiz workspace.

## Search flow

Search is **optional chrome**, not a mandatory part of a product. A single-user studying tool may omit it entirely and add missing material to its content layers instead. Where a product includes search, it is a five-state surface: `prompt` → `loading` → `results` (count + hairline-separated list with mono kind metadata) or `no results` (with a suggested next step) → `error` (what happened + how to retry). Keep the query in the URL (`?q=`) in sync with input/clear for sharing and back/forward; label the input; announce status politely (don't also make the full result list a live region). Reserve status and result min-height so state changes never shift the footer. Highlight matches with `--accent-subtle`, never status hues or a solid Signal fill.

## Print & cheatsheet flow

Only intended artifacts are printed; do not force every screen into a print layout. When cheatsheets are the artifact, the screen view uses the product's global module header (brand/home, module context, shared tabs with `Cheatsheet` active and one Signal `Print / PDF` action; two compact rows on module pages below 56rem) plus a compact meta strip (content title, reserved `1.75rem` help/status line) and a focusable sheet preview, while the sheet itself is an **efficiency-first print artifact**: exact A4 millimetres, monochrome values and possibly a mandated exam font scoped to the sheet, zero `@page` margins, owned columns/font/line-height presets, a small page counter, dense print typography and no obligation to mirror screen spacing. Detect overflow vertically and horizontally (including extra columns in landscape multi-column sheets) and reserve a compact `1.75rem` status line so showing the warning never shifts the sheet stack. Worked example: `fhnw` cheatsheets.

## Forms & multi-step flows

- Single column, labels above fields (mono uppercase), inputs 44px, `--radius-sm`, helper text below. Validate on blur and on submit; never on every keystroke.
- Group related fields with `--space-5`; split long forms into titled fieldsets with hairline tops.
- Errors: 1px `--danger` border + square glyph + label + message naming the fix ("Enter a work email address, like name@company.com."). Put a short summary at the top only when multiple fields fail.
- Multi-step flows: show `01 / 03` in mono on the left and the step name on the right; a Rule draw progress line may sit under the header (220ms). Back is always available without losing data. The final step uses the Signal button with the concrete outcome ("Create account", not "Finish").
- Destructive confirmations: state the consequence and exact count, repeat the verb on the button ("Delete 3 files"), style with `--danger` (never Signal). Offer undo where the domain allows it.

## Threshold moments

Some steps deserve more than a form: signing in, finishing onboarding, the first empty workspace, a completed course. These are where the **atmosphere field** belongs — one Signal-built field as the scenery beside the form (login) or as the backdrop of the completion state. It never appears inside the middle of a flow, never behind body copy or controls, and never more than once in a sequence. On completion, return to calm surfaces immediately.

## Worked examples in this repo

- **Documentation reader flow** (`site/`): top bar switches **Showcase / Documentation / Mark designer**; the documentation index opens with an atmosphere cover and a numbered index of all documents; a document opens with a working breadcrumb (`Documentation / Group / Title`), chapter numeral, numbered TOC, numbered H2 chapters, and ends with the **document timeline** — an inverse-block range slider with live title readout, fixed-footprint ticks (transform/background only) and neighbor links where releasing navigates to the chosen document. The readout reserves two lines and the counters use fixed footprints, so scrubbing never shifts the card. Focus rings inside the inverse timeline use `--focus-inverse`. The skip link focuses `main` on the current view without changing the route; every route resets `document.title`; loading is announced through a small status region (never a live article) and focus moves to the loaded H1. Malformed document addresses fall back to the index with a friendly notice instead of throwing; load errors say what happened and offer `Try again` without developer instructions. Docs code blocks carry always-visible 44px copy controls; table wrappers are keyboard-focusable scroll regions; TOC anchors scroll and focus the target without changing the route; every page is deep-linkable (`#/docs/color`); documentation hides the grid toggle; on mobile the sidebar becomes a sticky horizontal numbered document navigation using the global scrollbar (no hidden per-pane scrollbar).
- **Theme flow**: Dark / Light segmented control in the top bar, one click, instant re-map of tokens, persisted across reloads and across Showcase ↔ Documentation ↔ Mark designer; all live swatches and contrast ratios recompute in place. A 2px Signal reading-progress line under the top bar tracks position on every view.
- **Mark designer flow** (`#/designer`, its own tab): on desktop a full-viewport workspace fills the area below the top bar as one connected surface — compact header, workspace bar (shape/error status, toggleable **Grid** overlay, **Family** presets), a 7/5 body with the large preview stage and borderless first-class notation pane, and a flat reference strip with command tiles and a 2 × 2 corner key (`!tl` top-left … `!br` bottom-right). Type `sqr`, `tri`, `arc` notation (whole-line or trailing `#` comments; `;` keeps several commands per line) and the preview redraws live; parser feedback keeps its reserved height but stays invisible while valid, so invalid lines appear without shifting the editor. The 4 × 4 overlay has 16 buttons: 12 free cells as quarter-tile hit targets (≥ 44px) with the 4.5-unit cell outline drawn inside, plus 4 disabled Signal-region buttons (`x3–4, y3–4`). Free cells read “Add sqr x,y”; a single square reads “Remove sqr x,y” and removes it; cells covered by a stretched/`tri`/`arc` shape carry no pressed state, read “Cell x, y is covered by another shape” and announce that without editing. Turning Grid off hides all outlines while cells stay clickable on hover/focus. Presets load design/apps/fhnw; Generate composes a random valid mark; **Copy SVG** is disabled while parse errors exist (never copies partial SVG), detects failure, and switches its icon to a check while keeping its footprint. Notation persists in `localStorage` and the address (`#/designer?notation=…`); plain `#/designer` restores stored notation or the default, and shared links reopen the same mark. On narrow screens actions stack full-width so nothing clips at 320px.
- **Study workflow** (`fhnw.oliumbi`, reference product): always-dark, base-layer-first shell with **English chrome** around content in the module/exam language — **German by default**, even when a module's source material is English. `<html lang="en">`; content regions carry `lang="de"` (and passages quoting English are tagged). The home screen is a typographic **module index** — full-width inset hairline rows with code, display title, mono counts and arrow, instant full-row inversion hover (no hero, search, stats or lifecycle labels). One global module header carries module context, shared tabs (`Overview`, `Summaries`, `Quizzes`, `Cheatsheet`, `Context`) and the cheatsheet `Print / PDF` action; it is one row on desktop and two compact rows on module pages below 56rem, with no second module strip and no separate cheatsheet header. A module hub opens with one contained static **atmosphere panel** and module intro, then a 01/02/03 overview: summaries as editorial rows with descriptions, quizzes as practice cards with counts/types/descriptions, and the cheatsheet as a standalone artifact card with A4/page/duplex spec; `Context` opens a structured overview of agent notes (module summary, exam facts, exam focus, stats, collapsed reference sections). Summary pages use a compact title block, summary rail, always-visible `On this page` (inline when narrower, sticky right rail at ≥75rem), 38rem text measure and lifted code blocks/tables allowed to span the content column; mobile contents stay in a disclosure. Quizzes are dedicated full-width workspaces with a **stable top action bar** (question meta left, fixed-footprint action right; content scrolls below; stacked full-width and sticky under the global header on mobile): direct start, persistent question navigator for jump/review, shuffled choice options with remapped answers, a first-class status result callout before the options (status tint, rule, glyph + label + title, correct answer when wrong, explanation, new-tab source), focus moving to prompt/feedback/results and readable post-answer states. Cheatsheets are the only printed artifact: dense monochrome A4 sheets with page counter, presets, the global header (`Print / PDF`) plus a compact meta strip with reserved overflow line that detects extra columns. Design constraints recorded in [0009](../decisions/0009-product-components-dark-products-and-study-flow.md), [0010](../decisions/0010-base-layer-screens-stable-docks-and-motion-vocabulary.md), [0011](../decisions/0011-review-fixes-tokens-language-and-verification.md), [0012](../decisions/0012-open-questions-resolved-fhnw-refinement-and-mark.md) and [0013](../decisions/0013-reading-measure-global-header-and-first-class-feedback.md).
- **Login reference** (Studio in `apps`): atmosphere scenery panel beside a solid form panel; username/password fields with labels above; Signal submit; while pending the button disables and reads "Signing in…"; failures surface in an error callout below the form; success navigates straight to the workspace.

## Checklist

- [ ] The flow's goal is one sentence; every screen serves it
- [ ] One primary path per view, one Signal element, visible escape
- [ ] Entrances, pending, error, empty and success states are designed, not implied
- [ ] Buttons name outcomes; errors say what happened and what to do next; input survives errors
- [ ] Deep-linkable, keyboard-operable, focus-visible, reduced-motion safe in the product's intended mode(s) (both modes, or the recorded dark-only mode)
- [ ] States change in place: errors, validation, readouts and status labels have reserved space that stays invisible while empty; inspection overlays toggle
- [ ] Search (when included), quiz and print flows define their full state sets; only intended artifacts print, with cheatsheet artifacts efficiency-first and overflow-safe
- [ ] Task flows put the task in the first viewport, order navigation by workflow priority and build local components where documentation/CRUD anatomy does not fit
- [ ] Learning/assessment workspaces support jump/review, shuffled choices, preserved state (new-tab sources), predictable focus and readable disabled/post-answer states; only intended artifacts are printed (cheatsheets efficiency-first)
- [ ] Threshold moments get at most one atmosphere field; nothing else in the flow does
- [ ] Chrome is English as a whole with `<html lang="en">`; content regions carry `lang` when another language is used (German default in fhnw, never translated into chrome); technical terms/code exact
- [ ] No dead ends: every exit offers a next step or a clear way back
- [ ] Documentation reader, Mark designer and study flows pass the checks in ADRs 0011–0013 (`npm run check`)
