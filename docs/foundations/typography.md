# Typography

Type does most of the work in `design.oliumbi`. Three families, two voices, a small scale, and a lot of whitespace. Type is where [Essence](../principles.md) becomes visible first: one bold sentence, set simply, with room around it.

- Tokens: [`tokens/base.json`](../../tokens/base.json) → `typography`, [`tokens/tokens.css`](../../tokens/tokens.css)
- Fonts: [`tokens/fonts.css`](../../tokens/fonts.css), files in [`fonts/`](../../fonts/)
- Live specimen: reference site → **03 / Typography**

## Families

| Family | Role | Weights | Where it lives |
|---|---|---|---|
| **Geist** (sans) | Interface voice — headings, UI, body | 400 · 500 · 600 · 700 | Default for everything in product UI |
| **Geist Mono** (mono) | Labels, metadata, index numbers, code, tabular figures | 400 · 500 | Uppercase tracked labels; mono metadata lines; code |
| **Newsreader** (serif) | Editorial voice — essays, pull quotes, long-form | 300 (display) · 420 (text) + italic | Editorial surfaces only, always near a mono label |

All three are variable fonts, self-hosted, latin subset, SIL OFL 1.1. Do not add a fourth family without an ADR.

## Two voices

**Interface voice = Geist + Geist Mono.**
The default. Bold, simple grotesk for hierarchy, mono for the machinery around it (labels, counters, timestamps, versions). No serif here.

**Editorial voice = Newsreader + Geist Mono.**
A slower, considered register for moments that should feel written rather than shipped: an essay, a pull quote, a manifesto line, a changelog opener, a long-form reading surface. Serif carries the sentence; mono carries the label or attribution. Never put the serif in buttons, inputs, tables, navigation, or dense product chrome.

Both voices obey the same grid, the same whitespace, and the same monochrome palette. The serif changes the *voice*, not the *system*.

## Scale

`rem` at a 16px root. Each step has one obvious job — avoid inventing sizes in between.

| Token | Size | Leading | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `--text-display` | `clamp(3.5rem, 9vw, 8.5rem)` | `--leading-display` 0.92 | `--tracking-display` −0.04em | 600 | Poster display. One per page. |
| `--text-4xl` | 3.5rem (56px) | 1.0 | −0.03em | 600 | Page title / hero secondary |
| `--text-3xl` | 2.5rem (40px) | `--leading-tight` 1.1 | −0.02em | 600 | Section heading (h2) |
| `--text-2xl` | 2rem (32px) | 1.15 | −0.02em | 600 | Subsection / h3, serif display accent |
| `--text-xl` | 1.5rem (24px) | 1.25 | −0.01em | 500–600 | h4, serif pull quote small |
| `--text-lg` | 1.25rem (20px) | 1.45 | 0 | 400 | Lead paragraph, serif text large |
| `--text-base` | 1rem (16px) | `--leading-body` 1.55 | 0 | 400 | Body, UI defaults |
| `--text-sm` | 0.875rem (14px) | 1.5 | 0 | 400–500 | Secondary UI, buttons, inputs, captions |
| `--text-xs` | 0.75rem (12px) | 1.4 | 0 / `--tracking-label` | 400–500 | Mono labels, mono metadata |
| `--text-2xs` | 0.6875rem (11px) | 1.4 | `--tracking-label` 0.08em | 500 | Smallest mono label only |

## Recipes

**Mono index label** — the signature metadata voice.
```
font-family: var(--font-mono);
font-size: var(--text-xs);        /* 11px for dense UI (--text-2xs) */
font-weight: var(--weight-medium);
text-transform: uppercase;
letter-spacing: var(--tracking-label);
color: var(--fg-subtle);          /* or --fg-muted when it must be read */
```
Use `01 / COLOR` style indexes for sections and specimens. Keep labels to ≤ 3 words.

**Display statement**
```
font-family: var(--font-sans);
font-size: var(--text-display);
font-weight: var(--weight-semibold);
line-height: var(--leading-display);
letter-spacing: var(--tracking-display);
max-width: 14ch–20ch;             /* force deliberate line breaks */
```
One statement per page. Give it air (`--space-7` minimum around it). Optionally swap one phrase into Newsreader italic to introduce the editorial voice — once, not twice.

**Body**
```
font-family: var(--font-sans);
font-size: var(--text-base);
line-height: var(--leading-body);
max-width: var(--layout-measure);  /* 38rem = 608px ≈ 80 average chars at 16px Geist */
```
Lead paragraphs: `--text-lg`, `--fg-muted`, same measure.

**Reading measure.** `--layout-measure` and `--layout-prose` are **38rem** — 608px at 16px Geist (rendered average ≈ 7.5px per character) ≈ **80 average English characters**, inside the widened 74–88 target and Butterick's 45–90. They are defined in `rem`, never `ch`: `ch` is the advance width of the digit "0" in Geist, not the average character width — `68ch` rendered ≈ 721px ≈ 95 characters. Text blocks cap at the measure; code blocks, tables and display math may use the full content column. Headline `ch` values (16–20ch) exist only as deliberate line-break caps, never as body measure. Verify with rendered paragraph measurements after changing family or size.

**Editorial serif**
```
font-family: var(--font-serif);
font-optical-sizing: auto;
font-weight: var(--weight-serif-display); /* 300 for display, 420 for text */
font-style: italic;                       /* emphasis, pull quotes */
line-height: var(--leading-snug);         /* 1.3 display, 1.65 for reading */
max-width: var(--layout-prose);           /* 38rem, same ≈ 80 average chars */
```
Pair every serif moment with a mono label or attribution. Display serif is never smaller than `--text-xl`; reading serif is never smaller than `--text-lg`.

**Numbers and tabular data**
Use `--font-mono` with `font-variant-numeric: tabular-nums` for counters, metrics, timestamps, and table columns. Right-align numeric columns.

**Math & technical content**
Math is content, not interface chrome. KaTeX (or an equivalent math renderer) brings its own math font families — these are **not** a fourth UI family; formulas inherit the surrounding text color, display math scrolls horizontally on screen rather than breaking the column, and print keeps formulas inside the sheet. Long-form technical prose may use tables and code blocks: wrap every table in a keyboard-focusable horizontal scroll container (`tabindex="0"`, `role="region"`, accessible name, visible focus; `.table-wrap`/`.doc-table-wrap` emitted by the Markdown renderer), give code blocks a fixed 44px Lucide copy/check control with an accessible name, reserved pre padding, textual state and print omission, and keep text blocks at `--layout-measure` (38rem ≈ 80 average chars, not `ch`) while code blocks and tables may use the full content column. Fenced code renders as a lifted `--bg-subtle` block (`--radius-md`, hairline border) with a mono language label in a 44px head; inline code sits on subtle chips (dropped inside headings). See [interaction.md](interaction.md) and [layout.md](layout.md).

## Rules

- Left-align text, always, except short standalone statements.
- One accent phrase in serif italic per display statement, at most.
- Uppercase only for mono labels (≤ 3 words) and single-letter glyphs. Never write sentences in caps; longer explanations are sentence-case captions or notes.
- **Reading measure is `38rem` in `rem`, not `ch`** (see above); do not mix `ch` into body/lead/note measure. Tracking tokens: `--tracking-display` −0.04em, `--tracking-heading` −0.03em, `--tracking-title` −0.02em, `--tracking-tight` −0.015em, `--tracking-normal` 0, `--tracking-meta` 0.04em, `--tracking-label` 0.08em.
- Headings are never underlined, never colored accent, never serif in product UI.
- Weights: sans 400 / 500 / 600 / 700; mono 400 / 500; serif 300 / 420 + italic. No 800–900 black, no synthetic bold.
- Minimum readable size is 12px for sans body-adjacent text (11px only for mono labels). Never set paragraphs in `--fg-subtle` at 11px.
- No text shadows, no letter-spacing on lowercase display type beyond the negative display tracking.
- Names are part of typography: `.oliumbi` wordmarks are lowercase Geist (see [Naming](naming.md) and [Identity](identity.md)).
- Product chrome is localized as a whole; keep content, technical terms and source wording in their language. Test mono uppercase labels with umlauts, ß and long compounds — wrap or shorten, never truncate silently ([voice.md](voice.md)).
