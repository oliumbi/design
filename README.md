# design.oliumbi

**A design language for all kinds of design — consistent, calm, angular, essence-first. A shared reference for people and AI systems.**

> v0.5 · Living spec, deliberately unfinished.

`design.oliumbi` is not a component library. It is a living spec made of written principles, three color roots with everything else derived in OKLCH, an AI contract, a written mark notation, layout and flow foundations, and a reference site that is both **showcase** and **documentation**: the same Markdown files in `docs/` rendered inside the design.

**The look in one breath:** a warm near-black canvas, a quiet 12-column grid felt more than seen, a lot of air, one bold sentence in a simple grotesk, mono index labels, a serif italic line where the voice turns editorial, and a single signal orange marking the one thing that matters — a little rounding where the hand touches, and one Signal-lit atmosphere field at the moments that deserve scenery.

## What is in here

| Path | What it is |
|---|---|
| [`AGENTS.md`](AGENTS.md) | AI contract — normative rules and playbooks for agents and humans |
| [`docs/principles.md`](docs/principles.md) | Seven ideas, starting with **Essence first** |
| [`docs/foundations/`](docs/foundations/) | Color, typography, grid & space, **layout & presentation**, **userflow**, motion, interaction, voice, **naming** |
| [`docs/foundations/identity.md`](docs/foundations/identity.md) | Written marks: 4 × 4 grid with 2-unit gutters, fixed 11 × 11 Signal square at x3–4, y3–4, notation (`block` · `half` · `tri` · `arc`), wordmark pairings |
| [`docs/foundations/atmosphere.md`](docs/foundations/atmosphere.md) | Atmosphere: one field built from `--signal` only — tokens, recipe, rules |
| [`docs/vocabulary.md`](docs/vocabulary.md) | Shared words so people and AI talk about the same things |
| [`docs/decisions/`](docs/decisions/) | Short ADRs: what was decided, what stays open |
| [`tokens/base.json`](tokens/base.json) | Root tokens: `--ink`, `--paper`, `--signal` + the few non-color scales |
| [`tokens/tokens.css`](tokens/tokens.css) | Every semantic token and atmosphere pool, derived from the roots in OKLCH |
| [`tokens/atmosphere.css`](tokens/atmosphere.css) | Optional recipe arranging the atmosphere tokens: pools, blur, grain, grid |
| [`tokens/fonts.css`](tokens/fonts.css) + [`fonts/`](fonts/) | Self-hosted Geist, Geist Mono, Newsreader (OFL) |
| [`identity/marks/`](identity/marks/) + [`identity/kit/`](identity/kit/) | Marks for `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi` and notation example tiles |
| [`site/`](site/) | Zero-build reference site: Showcase + Docs reader |

## Open the reference site

No build step. Serve the repository root (needed so the Docs reader can load the Markdown files):

```sh
npx serve .
# → http://localhost:3000/site/
```

- **Showcase** is the living visual proof: principles, live colors and derivations, the atmosphere, type, grid, motion, interaction, the written-mark identity with a variant generator and wordmark pairings, voice, working draft.
- **Docs** renders the actual Markdown files from this repo (`README.md`, `docs/**`, `AGENTS.md`) inside the same design — 20 documents with a sidebar, in-page table of contents, prev/next, and a mobile doc nav.
- Top bar: **Showcase / Docs**, **Grid** overlay (hidden by default), **Dark / Light**. Dark is the default mode.

## Foundations at a glance

| Area | Decision |
|---|---|
| **Name** | `design.oliumbi` — products follow `<name>.oliumbi`: `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi` |
| **Scope** | All design disciplines; web UI first, language/naming/typography/space as first-class foundations |
| **Color** | Three roots — `--ink #0c0b0a`, `--paper #f6f4f1`, `--signal #f75800`. Every semantic, status and atmosphere color is an OKLCH formula on those roots; dark-first, light opt-in |
| **Shape** | `--radius-none` for structure & lattice cells, `--radius-sm` 4px for controls, `--radius-md` 8px for standalone cards/panels/overlays, `--radius-full` circles only. No shadows, no pills |
| **Atmosphere** | One Signal-built field: `--atmosphere-core/deep/bright/soft` derived from `--signal`, over ink, with blur and grain. Static scenery, max one per view — no presets, no second hue |
| **Type** | Interface voice: **Geist** + **Geist Mono**. Editorial voice: **Newsreader** + **Geist Mono** |
| **Grid** | Quiet grid: 12 columns, fluid gutters/margins, generous whitespace; grid overlay only as inspection tool |
| **Motion** | Precise & quiet: 90–480ms tokens, crisp ease-out; signature moves **Rule draw** and **Block reveal** |
| **Identity** | 32-unit tile on a 4 × 4 coordinate grid (4.5-unit cells, 2-unit gutters); fixed 11 × 11 Signal square at `x3–4, y3–4`; single blocks stay separate while `half` and `block` ranges bridge gutters; design = block · arc !br · block, apps = two half uprights + block, fhnw = top bar + block. Wordmark: six pairings of two different voices |
| **Layout & flow** | Composition rules, page anatomy, deck/document/print presentation (`layout.md`); entrance → orientation → action → feedback → exit, states, forms, threshold moments (`userflow.md`) |

Details and rationale: [`docs/decisions/0005-gutters-and-docs-navigation.md`](docs/decisions/0005-gutters-and-docs-navigation.md) (amends [`0004`](docs/decisions/0004-grid-notation-color-tiles-wordmark-voices.md), which amends [`0003`](docs/decisions/0003-atmosphere-kit-and-bolder-surface.md), [`0002`](docs/decisions/0002-language-identity-and-derivation.md) and [`0001`](docs/decisions/0001-foundation.md)).

## How to use it in a project

1. Copy [`tokens/`](tokens/) and [`fonts/`](fonts/). Link `fonts.css` and `tokens.css` (and `atmosphere.css` only if you use the atmosphere field). Dark is default; set `<html data-theme="light">` for light.
2. Write a mark in notation (see `identity/kit/` examples) or use an existing one from [`identity/marks/`](identity/marks/); choose a wordmark pairing.
3. Give the project's AI agent [`AGENTS.md`](AGENTS.md) plus the relevant foundation docs.
4. Build with **semantic tokens only** — `--bg`, `--fg`, `--accent`, `--space-*`, `--text-*`, `--radius-*`, `--duration-*`, `--ease-*`. Never add a fixed color: if you need a new shade, derive it from a root in OKLCH.
5. If something is missing, propose a token, formula, or pattern and record the decision in `docs/decisions/`.

No CSS framework, component library, or build tool is required — the reference site is plain HTML + CSS + a few lines of JS (plus a vendored Markdown parser for the Docs view).

## How this repo changes

`design.oliumbi` evolves through use. A change is complete when it moves through **one commit** across:

```
tokens/base.json + tokens/tokens.css  →  docs/  →  site/  →  identity/ (if marks or kit change)
```

- **New color need** → derive it from `--ink`, `--paper`, or `--signal` with an OKLCH formula; verify contrast in both modes.
- **New rule or deviation** → write an ADR (`docs/decisions/NNNN-title.md`), then update docs, tokens, and site.
- **Docs** stay plain Markdown and are rendered by the site's Docs view; new documents are added to the doc registry in `site/site.js`.
- **Nothing is final yet.** Open questions live in the latest ADR and at the end of the Showcase.

## Open questions (v0.5)

Stack adapters (apps: Tailwind v4/TanStack/Base UI; fhnw: vanilla/markdown-it) · icon language · data visualization · imagery & illustration · pattern documentation scope · atmosphere in real screens · docs search/print · slide/print/document templates · notation tooling (shared parser/renderer) · more commands & wordmark pairings.

## Fonts

Geist, Geist Mono, and Newsreader are self-hosted latin variable subsets under the SIL Open Font License 1.1, sourced from Google Fonts. Sans + mono are ~53 KB; adding Newsreader brings it to ~330 KB total. See [`fonts/README.md`](fonts/README.md).
