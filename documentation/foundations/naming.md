# Naming

Naming is design. A name is the shortest description of a thing a person will ever read. Systems stay coherent when products, code, files, tokens, and concepts follow one grammar.

This is the second half of language. [Voice](voice.md) covers how the interface speaks in sentences; this document covers what things are called.

## The `.oliumbi` namespace

Everything in the family lives at `<name>.oliumbi` — lowercase, one word, no hyphens, no underscores, no camelCase.

| Product | Address | Repository | What it is |
|---|---|---|---|
| design.oliumbi | `design.oliumbi` | `design` | This design language |
| apps.oliumbi | `apps.oliumbi` | `apps` | Studio and the oliumbi site |
| fhnw.oliumbi | `fhnw.oliumbi` | `fhnw` | Personal learning tool |

- **Repositories use the bare name** (`design`, `apps`, `fhnw`). The web address and the product name add `.oliumbi`.
- **The product name is the first word** of every wordmark and lockup (`design` + `.oliumbi`).
- **`.oliumbi` is the family suffix.** It is always written in the same lowercase, never bold, never separated by a space, never translated.
- **Features are not sub-brands.** A tool inside `apps.oliumbi` (for example Studio) is a feature of that product until it earns a top-level name. Do not invent nested namespaces like `studio.apps.oliumbi`.
- **No casual abbreviations.** Meaningful names are written in full: **Documentation**, not "Docs"; navigation, not "nav"; button, not "btn". Names are short nouns or verbs, pronounceable in the product's language, and free of buzzwords. Only fixed terms keep short forms: the three-letter mark notation (`sqr`, `tri`, `arc`), standard initialisms (AI, CSS, HTML, URL, OKLCH, WCAG), and technical paths (`documentation/`, `#/docs`).

## One concept, one word

- Every system concept has exactly one name, defined in [vocabulary.md](../vocabulary.md). Use it in documentation, code, reviews, tickets, and prompts — no synonyms ("highlight color" → Signal, "border" → hairline or rule, "card" → surface or panel).
- Important aspects of a project get names chosen with care: full words, exact meaning, no shorthand that only saves a moment and costs clarity. Write "Documentation" in navigation, breadcrumbs and copy; "Docs" is a file-folder path, not a label.
- If one thing has two names, pick one and rename the other everywhere in the same change.
- If two things share a name, rename one.
- Write about the thing, not the implementation: "the dialog opens" not "the modal state boolean flips".

## Naming in code

These rules apply to any stack. They are deliberately tool-agnostic.

| Thing | Convention | Example |
|---|---|---|
| Folders & files | lowercase kebab-case | `login-view.tsx`, `grid-and-space.md`, `0002-language-identity-and-derivation.md` |
| Components & types | PascalCase noun, no `Component`/`Styled` prefix | `GradientPanel`, `ProjectCard`, `ContrastResult` |
| Functions | verb for actions, noun for pure results | `parseColor()`, `applyTheme()`, `contrastRatio()`, `toHex()` |
| Booleans | `is` / `has` / `can` / `should` prefix | `isPending`, `hasError`, `canEdit` |
| Events | past tense: what happened | `saved`, `selectionChanged`, `themeChanged` |
| Handlers | imperative: what to do | `saveChanges()`, `toggleTheme()` |
| Tokens & CSS custom properties | kebab-case `--category-role(-variant)`; role, never appearance | `--bg`, `--fg-muted`, `--duration-fast`, `--radius-sm` — never `--light-gray`, `--big-padding` |
| Tests | behavior in plain words | `"keeps accent readable on canvas in both modes"` |
| Assets | `<project>.oliumbi.svg` | `identity/marks/fhnw.oliumbi.svg` |

Boundary conversions (for example `snake_case` columns to `camelCase` objects) happen in one adapter layer, never sprinkled through the codebase. Pick the dominant convention of the stack and apply it everywhere else.

## Naming in documents & decisions

- Documents are lowercase kebab-case nouns: `color.md`, `grid-and-space.md`, `atmosphere.md`.
- Decision records are numbered and immutable: `NNNN-short-title.md` (see [0002](../decisions/0002-language-identity-and-derivation.md)).
- Versions are `v0.9`-style; bump the minor version until a system is adopted unchanged by a second project.
- Project marks are named and documented in [Identity](identity.md) and [`identity/README.md`](../../identity/README.md).

## The four tests for a name

1. **Does it say what it is or does** to someone who does not know this codebase?
2. **Does it match the vocabulary?** If the concept has a system name, use that name.
3. **Will it still make sense in six months**, in a file tree, in a URL, and in a prompt to an AI system?
4. **Is there already a name for this?** Reuse before inventing.

## Anti-patterns

- Abbreviations that only the author understands (`usrMgr`, `cfgOpts`); vowel-dropping in copy or public names (`btn`, `nav`, "Docs"); the only deliberate short forms are fixed notation commands and standard initialisms.
- Cute or metaphorical names for technical things.
- Encoding implementation details in names (`v2Final`, `tempStore`, `newColor`).
- Mixed casing in one layer (`UserProfile` next to `user_settings` in the same folder).
- Renaming only where you noticed, leaving synonyms behind.
- Spaces before the suffix: `design .oliumbi` is wrong; `design.oliumbi` is the name.
