# Raster

**A design language for consistent, calm, angular interfaces — a shared reference for people and AI systems.**

> Working name, version 0.1 (foundation). Deliberately unfinished: this repo is meant to change as it gets used.

Raster is not a component library. It is a living spec: written principles, machine-readable tokens, an AI contract, and a small reference site that renders the system as visual proof. Projects adopt the language by copying tokens, docs, and rules — and by implementing UI in whatever stack they use.

**The look in one breath:** a warm near-black canvas, a strict 12-column grid felt more than seen, a lot of air, one bold sentence in a simple grotesk, mono index labels, a serif italic line where the voice turns editorial — and a single signal orange marking the one thing that matters.

## What is in here

| Path | What it is | Status |
|---|---|---|
| [`AGENTS.md`](AGENTS.md) | AI contract — normative rules and playbooks for agents and humans | Normative |
| [`docs/principles.md`](docs/principles.md) | The six ideas that settle decisions | Normative |
| [`docs/foundations/`](docs/foundations/) | Color, typography, grid & space, motion, interaction, voice | Normative |
| [`docs/vocabulary.md`](docs/vocabulary.md) | Shared words so people and AI talk about the same things | Normative |
| [`docs/decisions/`](docs/decisions/) | Short ADRs: what was decided, what stays open | Normative |
| [`tokens/*.json`](tokens/) | Primitive + semantic tokens (DTCG-inspired) | Source of values |
| [`tokens/tokens.css`](tokens/tokens.css) | CSS custom properties — hand-synced mirror of the JSON | Runtime |
| [`tokens/fonts.css`](tokens/fonts.css) + [`fonts/`](fonts/) | Self-hosted Geist, Geist Mono, Newsreader (OFL) | Runtime |
| [`site/`](site/) | Zero-build reference site / living visual specimen | Proof |

## Open the reference site

No build step. Either open `site/index.html` directly, or serve the repo root:

```sh
npx serve .
# → http://localhost:3000/site/
```

The site has **Dark / Light** and **Grid** toggles in the top bar. The grid overlay is hidden by default — the quiet grid is felt, not seen.

## Foundations at a glance

| Area | Decision |
|---|---|
| **Artifact** | Living spec + reference site; not a component library |
| **Stack** | Uncommitted. Tokens are framework-neutral JSON + CSS custom properties |
| **Color** | Warm monochrome, dark-first (light opt-in), one accent root **Signal** `#f75800` with derivatives, three reluctant status hues (glyph + label + text) |
| **Grid** | Quiet grid: 12 columns, fluid gutters/margins, generous whitespace, grid overlay only as inspection tool |
| **Type** | Interface voice: **Geist** + **Geist Mono**. Editorial voice: **Newsreader** + **Geist Mono** |
| **Motion** | Precise & quiet: 90–480ms tokens, crisp ease-out. Signature moves: **Rule draw**, **Block reveal** |
| **Shape** | Square corners (0 radius; circles only as marks), hairlines & rules, no shadows, inversion as the only depth effect |

Details and rationale: [`docs/decisions/0001-foundation.md`](docs/decisions/0001-foundation.md).

## How to use it in a project

1. Copy [`tokens/`](tokens/) and [`fonts/`](fonts/), link `fonts.css` + `tokens.css`, and set `<html data-theme="dark">` (or omit — dark is default; use `data-theme="light"` for light).
2. Give the project's AI agent [`AGENTS.md`](AGENTS.md) plus the relevant foundation docs.
3. Build UI with **semantic tokens only** — `--bg`, `--fg`, `--accent`, `--space-*`, `--text-*`, `--duration-*`, `--ease-*`. No raw values.
4. If something is missing, propose a token/pattern and record the decision in `docs/decisions/`.

No CSS framework, component library, or build tool is required — the reference site is plain HTML + CSS + a little JS.

## How this repo changes

Raster is meant to evolve through use. A change is complete when it moves through **one commit** across:

```
tokens/base.json + semantic.*.json  →  tokens/tokens.css  →  docs/  →  site/
```

- **New value** → add token in all layers, verify contrast in both modes.
- **New rule or deviation** → write an ADR (`docs/decisions/NNNN-title.md`), then update the docs, tokens, and site.
- **Nothing is final yet.** Open questions live in the latest ADR and at the bottom of the reference site (section 08).

## Open questions (v0.1)

Final name & mark · accent hue validation · build step (generate CSS from JSON?) · stack adapters (Tailwind v4, React primitives, Figma variables) · icon language · data visualization · imagery treatment · how much pattern documentation belongs here · light-mode status tuning.

## Fonts

Geist, Geist Mono, and Newsreader are self-hosted latin variable subsets under the SIL Open Font License 1.1, sourced from Google Fonts. Sans + mono are ~53KB; adding Newsreader brings it to ~330KB total.
