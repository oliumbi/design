# design.oliumbi

**A design language for all kinds of design — consistent, calm, angular, essence-first. A shared reference for people and AI systems.**

> v0.2 · Living spec, deliberately unfinished.

`design.oliumbi` is not a component library. It is a living spec made of written principles, three color roots with everything else derived in OKLCH, an AI contract, a modular mark family, and a reference site that is both **showcase** and **documentation**: the same Markdown files in `docs/` rendered inside the design.

**The look in one breath:** a warm near-black canvas, a quiet 12-column grid felt more than seen, a lot of air, one bold sentence in a simple grotesk, mono index labels, a serif italic line where the voice turns editorial, and a single signal orange marking the one thing that matters — with a little rounding where the hand touches, and the occasional noisy gradient field at the moments that deserve scenery.

## What is in here

| Path | What it is |
|---|---|
| [`AGENTS.md`](AGENTS.md) | AI contract — normative rules and playbooks for agents and humans |
| [`docs/principles.md`](docs/principles.md) | Seven ideas, starting with **Essence first** |
| [`docs/foundations/`](docs/foundations/) | Color, typography, grid & space, motion, interaction, voice, **naming** |
| [`docs/foundations/identity.md`](docs/foundations/identity.md) | Logo language: one tile, one fixed Signal module, one glyph per project |
| [`docs/foundations/atmosphere.md`](docs/foundations/atmosphere.md) | Noisy gradients: the one sanctioned exception, its rules and recipe |
| [`docs/vocabulary.md`](docs/vocabulary.md) | Shared words so people and AI talk about the same things |
| [`docs/decisions/`](docs/decisions/) | Short ADRs: what was decided, what stays open |
| [`tokens/base.json`](tokens/base.json) | Root tokens: `--ink`, `--paper`, `--signal` + the few non-color scales |
| [`tokens/tokens.css`](tokens/tokens.css) | Every semantic token, derived from the roots in OKLCH relative color |
| [`tokens/atmosphere.css`](tokens/atmosphere.css) | Optional recipe for atmosphere fields (noisy gradients) |
| [`tokens/fonts.css`](tokens/fonts.css) + [`fonts/`](fonts/) | Self-hosted Geist, Geist Mono, Newsreader (OFL) |
| [`identity/marks/`](identity/marks/) | SVG marks for `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi` |
| [`site/`](site/) | Zero-build reference site: Showcase + Docs reader |

## Open the reference site

No build step. Serve the repository root (needed so the Docs reader can load the Markdown files):

```sh
npx serve .
# → http://localhost:3000/site/
```

- **Showcase** is the living visual proof: principles, live colors and derivations, type, grid, motion, interaction, identity marks, voice, working draft.
- **Docs** renders the actual Markdown files from this repo (`README.md`, `docs/**`, `AGENTS.md`) inside the same design — read the specification while experiencing it, with a sidebar of all documents and an in-page table of contents.
- Top bar: **Showcase / Docs**, **Grid** overlay (hidden by default), **Dark / Light**. Dark is the default mode; the Docs reader and Showcase both follow the theme.

## Foundations at a glance

| Area | Decision |
|---|---|
| **Name** | `design.oliumbi` — products follow `<name>.oliumbi`: `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi` |
| **Scope** | All design disciplines; web UI first, language/naming/typography/space as first-class foundations |
| **Color** | Three roots — `--ink #0c0b0a`, `--paper #f6f4f1`, `--signal #f75800`. Every semantic and status color is an OKLCH formula on those roots; dark-first, light opt-in |
| **Shape** | `--radius-none` for structure, `--radius-sm` 4px for controls, `--radius-md` 8px for cards/panels/overlays, `--radius-full` circles only. No shadows, no pills |
| **Atmosphere** | Noisy gradients allowed as static scenery at threshold moments — Signal-derived pools, blur, grain; max one per view |
| **Type** | Interface voice: **Geist** + **Geist Mono**. Editorial voice: **Newsreader** + **Geist Mono** |
| **Grid** | Quiet grid: 12 columns, fluid gutters/margins, generous whitespace; grid overlay only as inspection tool |
| **Motion** | Precise & quiet: 90–480ms tokens, crisp ease-out; signature moves **Rule draw** and **Block reveal** |
| **Identity** | 32-unit tile with a fixed Signal module bottom-right; glyphs: design = grid, apps = workspace, fhnw = check |

Details and rationale: [`docs/decisions/0002-language-identity-and-derivation.md`](docs/decisions/0002-language-identity-and-derivation.md) (amends [`0001-foundation.md`](docs/decisions/0001-foundation.md)).

## How to use it in a project

1. Copy [`tokens/`](tokens/) and [`fonts/`](fonts/). Link `fonts.css` and `tokens.css` (and `atmosphere.css` only if you use an atmosphere field). Dark is default; set `<html data-theme="light">` for light.
2. Use the mark family from [`identity/marks/`](identity/marks/) or build a project mark with the same tile construction.
3. Give the project's AI agent [`AGENTS.md`](AGENTS.md) plus the relevant foundation docs.
4. Build with **semantic tokens only** — `--bg`, `--fg`, `--accent`, `--space-*`, `--text-*`, `--radius-*`, `--duration-*`, `--ease-*`. Never add a fixed color: if you need a new shade, derive it from a root in OKLCH.
5. If something is missing, propose a token, formula, or pattern and record the decision in `docs/decisions/`.

No CSS framework, component library, or build tool is required — the reference site is plain HTML + CSS + a few lines of JS (plus a vendored Markdown parser for the Docs view).

## How this repo changes

`design.oliumbi` evolves through use. A change is complete when it moves through **one commit** across:

```
tokens/base.json (roots & scales)  →  tokens/tokens.css (formulas)  →  docs/  →  site/  →  identity/ (if marks change)
```

- **New color need** → derive it from `--ink`, `--paper`, or `--signal` with an OKLCH formula; verify contrast in both modes.
- **New rule or deviation** → write an ADR (`docs/decisions/NNNN-title.md`), then update docs, tokens, and site.
- **Docs** stay plain Markdown and are rendered by the site's Docs view; new documents are added to the doc registry in `site/site.js`.
- **Nothing is final yet.** Open questions live in the latest ADR and at the end of the Showcase.

## Open questions (v0.2)

Stack adapters (apps: Tailwind v4/TanStack/Base UI; fhnw: vanilla/markdown-it) · icon language · data visualization · imagery & illustration · pattern documentation scope · atmosphere refinement (presets, light-canvas fields, print grain) · docs search/print · slide/print/document templates · more project marks.

## Fonts

Geist, Geist Mono, and Newsreader are self-hosted latin variable subsets under the SIL Open Font License 1.1, sourced from Google Fonts. Sans + mono are ~53 KB; adding Newsreader brings it to ~330 KB total. See [`fonts/README.md`](fonts/README.md).
