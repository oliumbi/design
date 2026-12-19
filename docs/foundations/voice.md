# Voice

`design.oliumbi` sounds the way it looks: plain, exact, quiet, and confident. Interface copy is written like a good technical editor would write it — every word earns its place. When in doubt, cut a sentence and see if anything was lost.

Language is half the system. [Naming](naming.md) covers what things are called; this document covers how the interface speaks.

## Tone

- **Plain.** Short sentences, common words, active verbs. No jargon unless the user's domain requires it.
- **Exact.** Say what happened, what it affects, and what to do next. No vagueness, no "something went wrong".
- **Quiet.** No exclamation marks, no emoji, no jokes, no hype words ("magical", "seamless", "revolutionary", "blazing"). Confidence is calm.
- **Sentence case.** Everywhere in English chrome: headings, buttons, labels, menu items, callouts. Uppercase is reserved for mono index labels (≤ 3 words, e.g. `WARNING`, `NEW PROJECT`, `03 / TYPOGRAPHY`).

> **Chrome vs. content language.** The system's UI chrome is English; content keeps its module/exam language (German by default in `fhnw`). Tag with `<html lang="en">` and `lang` on content regions — see [Localization](#localization).

## Microcopy patterns

| Situation | Pattern | Example |
|---|---|---|
| Button | Verb + object | "Save changes", "Create project", "Invite member" |
| Destructive button | Verb + exact object/count | "Delete 3 files", "Remove member" |
| Link / navigation | Noun phrase | "Billing settings", "View changelog" |
| Title | Noun phrase, no punctuation | "Project settings", "Usage this month" |
| Empty state | What this is + one next action | "No projects yet. Create your first project to get started." |
| Error | What happened + next step | "Could not save changes. Check your connection and try again." |
| Field error | What is wrong + how to fix it | "Enter a work email address, like name@company.com." |
| Loading | Present participle + ellipsis | "Saving…", "Loading projects…" |
| Confirmation | State the consequence, then the action | "This deletes the project and its 14 files. This cannot be undone." |
| Success | Past tense, short | "Changes saved." |
| Metadata / label | 1–3 words, mono uppercase | `LAST UPDATED`, `3 ITEMS`, `OPEN` |

Avoid "Please", "Oops", "Whoops", "Successfully", "Are you sure?", "Submit", "OK", "Click here", "Learn more" (use the actual destination).

## Do / Don't

| Do | Don't |
|---|---|
| "Save changes" | "Submit" |
| "No projects yet. Create your first project to get started." | "Oops! Looks like there's nothing here :(" |
| "Card expired. Enter a new card to continue." | "Something went wrong." |
| "Delete project" → "This deletes the project and its 14 files. This cannot be undone." | "Are you sure you want to proceed?" |
| "Changes saved." | "Successfully saved your changes!" |
| "3 of 10 seats used" | "You've only used 30% of your seats — nice!" |
| `USAGE THIS MONTH` | `Usage this month` in tracked uppercase sans |

## Localization

System principles are language-agnostic. **Chrome and content have separate languages**, and the rule is reusable across products.

- **Chrome is one language as a whole — English for `design.oliumbi` and `fhnw.oliumbi`.** Navigation, buttons, labels, statuses, empty/error states, help text, frame copy, metadata, tooltips, accessibility names and titles are all English. Never mix a second chrome language, and never half-translate the frame.
- **Content follows the product, module or exam language.** Summaries, quiz questions, options, explanations, answers and cheatsheets for `fhnw` stay **German** by default — even for a module such as SWA whose source material is English. Never translate exam content into the chrome language.
- **Tag languages explicitly.** `<html lang="en">` names the chrome language. Wrap content in another language with its own `lang` (`<main lang="de">`, `<article lang="de">`, or per summary/quiz/cheatsheet region). If a passage switches language — an English source quotation inside German notes — tag that passage too.
- **Keep technical terms, identifiers, formulas and code exact.** Source wording stays in its language; do not translate fixed terms or code.
- **Adapt capitalization to the content language, keep chrome English.** English chrome labels stay sentence case verb + object ("Open module", "Start quiz", "Retry wrong answers"); German content capitalizes nouns and sentence starts as German requires, and German source terms keep their capitalization. If a future product ever declares German chrome, its chrome applies the same complete-localization rule ("Modul öffnen"). Keep one address form across the product.
- **Labels are shared vocabulary.** Layer terms (Module, Quizzes, Cheatsheets, Summary, Notes, Agent context) stay identical across UI, search kinds, docs and URLs; translated content headings use the content language.
- **Errors stay user-facing in every language.** No developer instructions ("Läuft der Dev-Server?") — say what happened and what to do next.
- **Test the typography with real words.** Umlauts, ß, long compounds and localized button labels may wrap; mono uppercase labels are tested at their longest, never silently truncated.
- **Performance of interface copy.** Keep labels short enough for 44px controls at 320px, and avoid hidden or delayed text: chrome and content are present at frame 0 ([performance.md](performance.md)).

## Numbers, time, units

- Numbers in metadata, counters, metrics, and tables use `--font-mono` with tabular figures.
- Write units tight in technical specs (`44px`, `220ms`, `1.5rem`) and with a space in prose for counts and durations (`3 files`, `14 days`, `2 minutes`).
- Dates: `18 Dec 2026` in English interface copy (localized in other languages); `2026-12-18` in logs and data.
- Percentages: `82%`. Ranges: `4–8 items` (en dash).

## Product & document names

- Products are written as their official lowercase name: `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi`. Never capitalize, never insert spaces around the dot. See [Naming](naming.md).
- Features inside a product are common nouns in sentence case ("open Studio", "the cheatsheet") unless they are official product names.

## Writing for people and AI

- Write copy that can be pasted into a prompt as a constraint: short, imperative, unambiguous.
- Prefer the system's vocabulary ([vocabulary.md](../vocabulary.md)) when talking *about* the design: "block reveal", "signal", "hairline", "rule", "index label", "atmosphere field".
- When a UI string carries a design decision (e.g. an error that must pair with a glyph), note it in the feature's spec or PR rather than hiding it in code.
