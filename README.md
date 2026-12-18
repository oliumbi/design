# design.oliumbi

**A design language for all kinds of design — consistent, calm, angular, essence-first. A shared reference for people and AI systems.**

> v0.10 · Living spec, deliberately unfinished.

`design.oliumbi` is not a component library. It is a living spec made of written principles and taste, three color roots with everything else derived in OKLCH, an AI contract, a written mark notation with a live editor, layout and flow foundations, and a reference site that is both **showcase** and **documentation**: the same Markdown files in `docs/` rendered inside the design.

**The look in one breath:** a warm near-black canvas, a quiet 12-column grid felt more than seen, a lot of air, one bold sentence in a simple grotesk, mono index labels, a serif italic line where the voice turns editorial, and a single signal orange marking the one thing that matters — a little rounding where the hand touches, and one Signal-lit atmosphere field at the moments that deserve scenery.

## What is in here

| Path | What it is |
|---|---|
| [`AGENTS.md`](AGENTS.md) | AI contract — normative rules and playbooks for agents and humans |
| [`docs/principles.md`](docs/principles.md) | Seven ideas, starting with **Essence first** |
| [`docs/taste.md`](docs/taste.md) | **Taste — Dos & Don'ts** distilled from feedback; the instincts behind every rule |
| [`docs/foundations/`](docs/foundations/) | Color, typography, grid & space, layout & presentation, userflow, **icons (Lucide)**, motion, interaction, identity, voice, naming, atmosphere |
| [`docs/foundations/identity.md`](docs/foundations/identity.md) | Written marks: 4 × 4 grid with 2-unit gutters, fixed 11 × 11 Signal square at x3–4, y3–4, three-letter notation (`sqr` · `tri` · `arc`), Mark designer, wordmark pairings |
| [`docs/foundations/icons.md`](docs/foundations/icons.md) | Lucide is the icon set — sizes, stroke, rules, what is not an icon |
| [`docs/foundations/atmosphere.md`](docs/foundations/atmosphere.md) | Atmosphere: one field built from `--signal` only — tokens, recipe, rules |
| [`docs/vocabulary.md`](docs/vocabulary.md) | Shared words so people and AI talk about the same things |
| [`docs/decisions/`](docs/decisions/) | Short ADRs: what was decided, what stays open |
| [`tokens/base.json`](tokens/base.json) | Root tokens: `--ink`, `--paper`, `--signal` + the few non-color scales |
| [`tokens/tokens.css`](tokens/tokens.css) | Every semantic token and atmosphere pool, derived from the roots in OKLCH |
| [`tokens/atmosphere.css`](tokens/atmosphere.css) | Optional recipe arranging the atmosphere tokens: pools, blur, grain, grid |
| [`tokens/fonts.css`](tokens/fonts.css) + [`fonts/`](fonts/) | Self-hosted Geist, Geist Mono, Newsreader (OFL) |
| [`identity/marks/`](identity/marks/) + [`identity/kit/`](identity/kit/) | Marks for `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi` and notation example tiles |
| [`site/`](site/) | Zero-build reference site: Showcase + Documentation reader + Mark designer (Lucide icons inline, vendored `marked`) |

## Open the reference site

No build step. Serve the repository root (needed so the Documentation reader can load the Markdown files):

```sh
npx serve .
# → http://localhost:3000/site/
```

- **Showcase** is the living visual proof: principles, live colors and derivations, the atmosphere, type, grid, motion, interaction, the written-mark identity and wordmark pairings, voice, working draft.
- **Documentation** renders the actual Markdown files from this repo (`README.md`, `docs/**`, `AGENTS.md`) inside the same design — 27 documents with a roomy numbered sidebar, working breadcrumbs, numbered chapters, in-page TOC, a stable document timeline and an atmosphere cover on the index.
- **Mark designer** is the live notation editor in its own tab (`#/designer`): on desktop a full-viewport, single-purpose workspace built as one connected surface — workspace bar (status, toggleable Grid overlay, Family presets), large preview stage, borderless first-class notation editor, flat reference strip with a 2 × 2 corner key (`!tl` top-left …), reserved feedback that stays invisible while valid. Type `sqr`, `tri`, `arc`, click grid cells, load presets, generate valid marks and copy a standalone SVG.
- Top bar: **Showcase / Documentation / Mark designer**, **Grid** overlay (hidden by default; Showcase only), **Dark / Light**, and a Signal reading-progress line. Dark is the default mode.

## Foundations at a glance

| Area | Decision |
|---|---|
| **Name** | `design.oliumbi` — products follow `<name>.oliumbi`: `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi` |
| **Taste** | `docs/taste.md` — Dos & Don'ts for character, space, color, type, shape, interaction, navigation, icons, stability, craft and process |
| **Scope** | All design disciplines; web UI first, language/naming/typography/space as first-class foundations |
| **Color** | Three roots — `--ink #0c0b0a`, `--paper #f6f4f1`, `--signal #f75800`. Every semantic, status and atmosphere color is an OKLCH formula on those roots; dark-first, light opt-in |
| **Shape** | `--radius-none` for structure & lattice cells, `--radius-sm` 4px for controls, `--radius-md` 8px for standalone cards/panels/overlays, `--radius-full` circles only. No shadows, no pills |
| **Atmosphere** | One Signal-built field: `--atmosphere-core/deep/bright/soft` derived from `--signal`, over ink, with blur and grain. Static scenery, max one per view — no presets, no second hue |
| **Type** | Interface voice: **Geist** + **Geist Mono**. Editorial voice: **Newsreader** + **Geist Mono** |
| **Grid** | Quiet grid: 12 columns, fluid gutters/margins, generous whitespace; grid overlay only as inspection tool |
| **Motion** | Precise & quiet: 90–480ms tokens, crisp ease-out; open signature vocabulary — **Rule draw**, **Block reveal**, **Step-in**, **Wipe reveal** — with documented playroom for new moves |
| **Identity** | 32-unit tile on a 4 × 4 grid (4.5-unit cells, 2-unit gutters); fixed 11 × 11 Signal square at `x3–4, y3–4`; three-letter notation `sqr` (cell or stretched rectangle), `tri !corner`, `arc !corner`; 91 base shapes; design = `tri 1-2,1-2 !bl` · `sqr 1,2` · `sqr 3,1` · `sqr 3,2` · `sqr 4,1-2` · `arc 1-2,3-4 !tr`, apps = `arc 1-2,1-2 !bl` · `sqr 3-4,1-2` · `sqr 1-2,3-4`, fhnw = `sqr 1-4,1` · `tri 1-2,3-4 !tr`. Wordmark: six pairings of two different voices |
| **Icons** | **Lucide** line icons only — 24-grid, stroke 2, currentColor, 14–16px inline / 16–20px nav; status glyphs stay geometric shapes |
| **Layout & flow** | Composition rules, page anatomy, deck/document/print presentation (`layout.md`); entrance → orientation → action → feedback → exit, states, forms, search, assessment (quiz) and print flows, threshold moments (`userflow.md`) |
| **Task & study flow** | Product components from tokens, base-layer-first task screens, typographic module index, compact task headers, workflow-weighted navigation, module hub atmosphere cover, full-width quiz workspace with stable action dock, navigator/shuffled choices/review, deliberate dark-only products and efficiency-first cheatsheet artifacts (ADR 0009, 0010; `layout.md`, `userflow.md`, `interaction.md`) |
| **Print & content** | Paper mode tokens under `@media print`; only intended artifacts print — dense A4 cheatsheets are efficiency-first monochrome print artifacts with optional exam-mandated fonts and extra-column overflow detection; math (KaTeX) is content, tables wrap in scroll containers, code blocks carry preserve-space Lucide copy controls (`layout.md`, `typography.md`, `interaction.md`) |

Details and rationale: [`docs/decisions/0010-base-layer-screens-stable-docks-and-motion-vocabulary.md`](docs/decisions/0010-base-layer-screens-stable-docks-and-motion-vocabulary.md) (amends [`0009`](docs/decisions/0009-product-components-dark-products-and-study-flow.md)), building on [`0007`](docs/decisions/0007-mark-designer-workspace-and-fhnw-field-test.md), alongside [`0008`](docs/decisions/0008-mark-designer-surface-overlay-and-corner-documentation.md), and the chain through [`0006`](docs/decisions/0006-notation-v2-mark-designer-documentation-rework-and-icons.md), [`0005`](docs/decisions/0005-gutters-and-docs-navigation.md), [`0004`](docs/decisions/0004-grid-notation-color-tiles-wordmark-voices.md), [`0003`](docs/decisions/0003-atmosphere-kit-and-bolder-surface.md), [`0002`](docs/decisions/0002-language-identity-and-derivation.md) and [`0001`](docs/decisions/0001-foundation.md).

The `fhnw` repository is the reference study-tool adapter: it copies tokens + fonts into a vanilla `markdown-it` build with the `fhnw` mark and wordmark and is deliberately always dark with English chrome around German content. Its workflow is module index → hub with one atmosphere cover (Summaries, Quizzes, Cheatsheet) → compact reader → full-width dedicated quiz workspace with stable action dock (navigator, shuffled options, review, new-tab sources) → efficiency-first A4 cheatsheet artifact; Agent context & sources stays as one quiet verification link. Findings and resolved gaps are recorded in ADRs 0007–0010.

## How to use it in a project

1. Copy [`tokens/`](tokens/) and [`fonts/`](fonts/). Link `fonts.css` and `tokens.css` (and `atmosphere.css` only if you use the atmosphere field). Dark is default; set `<html data-theme="light">` for light.
2. Write a mark in notation (or design it in the **Mark designer** tab and copy the SVG) or use an existing one from [`identity/marks/`](identity/marks/); choose a wordmark pairing. Use Lucide for icons.
3. Give the project's AI agent [`AGENTS.md`](AGENTS.md) plus the relevant foundation documentation and [`docs/taste.md`](docs/taste.md).
4. Build with **semantic tokens only** — `--bg`, `--fg`, `--accent`, `--space-*`, `--text-*`, `--radius-*`, `--duration-*`, `--ease-*`. Never add a fixed color: if you need a new shade, derive it from a root in OKLCH.
5. If something is missing, propose a token, formula, or pattern and record the decision in `docs/decisions/`.

No CSS framework, component library, or build tool is required — the reference site is plain HTML + CSS + a few lines of JS (plus a vendored Markdown parser for the Documentation view).

## How this repo changes

`design.oliumbi` evolves through use. A change is complete when it moves through **one commit** across:

```
tokens/base.json + tokens/tokens.css  →  docs/  →  site/  →  identity/ (if marks or kit change)
```

- **New color need** → derive it from `--ink`, `--paper`, or `--signal` with an OKLCH formula; verify contrast in both modes (or the recorded dark-only mode of the product you are changing).
- **New rule or deviation** → write an ADR (`docs/decisions/NNNN-title.md`), then update documentation, tokens, and site.
- **Documentation** stays plain Markdown and is rendered by the site's Documentation view; new documents are added to the document registry in `site/site.js`.
- **Nothing is final yet.** Open questions live in the latest ADR and at the end of the Showcase.

## Open questions (v0.10)

apps adapter (Tailwind v4/TanStack/Base UI) · data visualization · imagery & illustration · pattern documentation scope · atmosphere in real screens · documentation search/print/versioning · slides and A4 document templates beyond cheatsheets · notation tooling (shared parser/editor) · progressive enhancement for static quizzes/search · shared study components (navigator/quiz behavior) · dark-only product boundary · icons & commands growth.

## Fonts

Geist, Geist Mono, and Newsreader are self-hosted latin variable subsets under the SIL Open Font License 1.1, sourced from Google Fonts. Sans + mono are ~53 KB; adding Newsreader brings it to ~330 KB total. See [`fonts/README.md`](fonts/README.md).
