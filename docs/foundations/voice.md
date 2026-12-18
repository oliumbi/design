# Voice

`design.oliumbi` sounds the way it looks: plain, exact, quiet, and confident. Interface copy is written like a good technical editor would write it — every word earns its place. When in doubt, cut a sentence and see if anything was lost.

Language is half the system. [Naming](naming.md) covers what things are called; this document covers how the interface speaks.

## Tone

- **Plain.** Short sentences, common words, active verbs. No jargon unless the user's domain requires it.
- **Exact.** Say what happened, what it affects, and what to do next. No vagueness, no "something went wrong".
- **Quiet.** No exclamation marks, no emoji, no jokes, no hype words ("magical", "seamless", "revolutionary", "blazing"). Confidence is calm.
- **Sentence case.** Everywhere: headings, buttons, labels, menu items, callouts. Uppercase is reserved for mono index labels (≤ 3 words, e.g. `WARNING`, `NEW PROJECT`, `03 / TYPOGRAPHY`).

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

System principles are language-agnostic; products may speak German, English or another language while keeping technical terms and source wording intact.

- **Localize the whole chrome consistently** — navigation, buttons, labels, states, errors, dates, metadata. Keep content in the exam/source language; don't translate fixed source terms or code.
- **Adapt sentence case to the language.** German capitalizes nouns and sentence starts as German requires; button labels stay verb + object/infinitive ("Modul öffnen", "Quiz starten", "Falsche wiederholen"), never English title case. Keep one address form across the product.
- **Labels are shared vocabulary.** Layer terms (Module, Quizzes, Cheatsheets, Summary, Notes, Agent context) stay identical across UI, search kinds, docs and URLs.
- **Errors stay user-facing in every language.** No developer instructions ("Läuft der Dev-Server?") — say what happened and what to do next.
- **Test the typography with real words.** Umlauts, ß, long compounds and localized button labels may wrap; mono uppercase labels are tested at their longest, never silently truncated.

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
