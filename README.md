# design.oliumbi

**A design language for all kinds of design — consistent, calm, angular, essence-first. A shared reference for people and AI systems.**

> v0.19 · Living spec, deliberately unfinished.

`design.oliumbi` is not a component library. It is a living spec made of written principles and taste, three color roots with everything else derived in OKLCH, an AI contract, a written mark notation with a live editor, layout and flow foundations, and a reference site that is both **showcase** and **documentation**: the same Markdown files in `documentation/` rendered inside the design.

**The look in one breath:** a warm near-black canvas, a quiet 12-column grid felt more than seen, a lot of air, one bold sentence in a simple grotesk, mono index labels, a serif italic line where the voice turns editorial, and a single signal orange marking the one thing that matters — a little rounding where the hand touches, and one Signal-lit atmosphere field at the moments that deserve scenery.

## What is in here

| Path | What it is |
|---|---|
| [`AGENTS.md`](AGENTS.md) | AI contract — normative rules and playbooks for agents and humans |
| [`documentation/principles.md`](documentation/principles.md) | Seven ideas, starting with **Essence first** |
| [`documentation/taste.md`](documentation/taste.md) | **Taste — Dos & Don'ts** distilled from feedback; the instincts behind every rule |
| [`documentation/foundations/`](documentation/foundations/) | Color, typography, grid & space, layout & presentation, userflow, **icons (Lucide)**, motion, interaction, identity, voice, naming, atmosphere, performance |
| [`documentation/foundations/identity.md`](documentation/foundations/identity.md) | Written marks: 4 × 4 grid with 2-unit gutters, fixed 11 × 11 Signal square at x3–4, y3–4, three-letter notation (`sqr` · `tri` · `arc`), marks catalogue/exports, Mark designer, wordmark pairings |
| [`documentation/foundations/icons.md`](documentation/foundations/icons.md) | Lucide is the icon set — sizes, stroke, rules, what is not an icon |
| [`documentation/foundations/atmosphere.md`](documentation/foundations/atmosphere.md) | Atmosphere: one field built from `--signal` only — tokens, recipe, rules |
| [`documentation/foundations/performance.md`](documentation/foundations/performance.md) | Performance budgets: Core Web Vitals, fonts/assets, content at frame 0, blur/grain cost direction |
| [`documentation/vocabulary.md`](documentation/vocabulary.md) | Shared words so people and AI talk about the same things |
| [`documentation/decisions/`](documentation/decisions/) | Short ADRs: what was decided, what stays open |
| [`tokens/base.json`](tokens/base.json) | Internal token manifest (not DTCG): `--ink`, `--paper`, `--signal`, non-color scales, derived-token notes; synced to `tokens.css` by the checks |
| [`tokens/tokens.css`](tokens/tokens.css) | Every semantic token and atmosphere pool, derived from the roots in OKLCH |
| [`tokens/atmosphere.css`](tokens/atmosphere.css) | Optional recipe arranging the atmosphere tokens: pools, blur, grain, grid |
| [`tokens/fonts.css`](tokens/fonts.css) + [`fonts/`](fonts/) | Self-hosted Geist, Geist Mono, Newsreader (OFL) |
| [`identity/marks.json`](identity/marks.json) + [`identity/marks/`](identity/marks/) + [`identity/kit/`](identity/kit/) | Canonical catalogue of all family identities (final marks + draft `studio.oliumbi`/`oliumbi`), generated mark SVGs and notation example tiles |
| [`site/`](site/) | Zero-build reference site: Showcase + Documentation reader + Mark designer (native ES modules in `site/js/`, Lucide icons inline, vendored `marked`) |
| [`scripts/`](scripts/) + [`tests/`](tests/) | Zero-dependency verification and tools: `npm run check` / `npm test` (links, tokens, contrast, lint, unit and headless-browser checks) and `node scripts/marks.mjs` for mark exports |

## Open the reference site

No build step. Serve the repository root (needed so the Documentation reader can load the Markdown files):

```sh
npx serve .
# → http://localhost:3000/site/
```

- **Showcase** is the living visual proof: principles, live colors and derivations, the atmosphere, type, grid, motion, interaction, the written-mark identity and wordmark pairings, voice, working draft.
- **Documentation** renders the actual Markdown files from this repo (`README.md`, `documentation/**`, `AGENTS.md`) inside the same design — 37 documents with a roomy numbered sidebar, working breadcrumbs, numbered chapters, in-page TOC, a stable document timeline and an atmosphere cover on the index.
- **Mark designer** is the live notation editor in its own tab (`#/designer`): on desktop a full-viewport, single-purpose workspace built as one connected surface — workspace bar (status, toggleable Grid overlay, Family presets), large preview stage, borderless first-class notation editor, flat reference strip with a 2 × 2 corner key (`!tl` top-left …), reserved feedback that stays invisible while valid. Type `sqr`, `tri`, `arc` (with `#` comments), click the 4 × 4 grid cells (12 free + 4 fixed Signal cells), load presets, generate valid marks and copy a standalone SVG. Notation persists in the address (`#/designer?notation=…`) and storage; Copy SVG stays disabled while errors exist.
- Top bar: **Showcase / Documentation / Mark designer**, **Grid** overlay (hidden by default; Showcase only), **Dark / Light**, and a Signal reading-progress line. Dark is the default mode.

## Foundations at a glance

| Area | Decision |
|---|---|
| **Name** | `design.oliumbi` — products follow `<name>.oliumbi`: `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi` |
| **Taste** | `documentation/taste.md` — Dos & Don'ts for character, space, color, type, shape, interaction, navigation, icons, stability, craft and process |
| **Scope** | All design disciplines; web UI first, language/naming/typography/space as first-class foundations |
| **Color** | Three roots — `--ink #0c0b0a`, `--paper #f6f4f1`, `--signal #f75800`. Every semantic, status and atmosphere color is an OKLCH formula on those roots; dark-first, light opt-in. `--line-control` (opaque, ≥ 3:1) bounds controls; `--focus-inverse` keeps focus visible in inverse blocks |
| **Type** | Interface voice: **Geist** + **Geist Mono**. Editorial voice: **Newsreader** + **Geist Mono**. Reading measure is `38rem` (608px ≈ 80 average characters at 16px Geist), not `ch` |
| **Language** | UI chrome is one language (English for `design.oliumbi` and `fhnw.oliumbi`); content keeps its module/exam language (German by default) with `<html lang="en">` and `lang` on content regions |
| **Data & imagery** | Charts use neutral monochrome series plus at most one Signal-highlighted series or key point; status colors only for real status. Photography uses ink/paper duotone or halftone; illustrations stay flat ink/paper geometry (ADR 0012) |
| **Shape** | `--radius-none` for structure & lattice cells, `--radius-sm` 4px for controls, `--radius-md` 8px for standalone cards/panels/overlays, `--radius-full` circles only. No shadows, no pills |
| **Overlays** | Floating overlays use `--surface-overlay` (dark ink `l + 0.065`, quieter than raised cards) + 1px `--line-strong` + `--radius-md` + `--scrim`, no shadow; anchored menus and selects match trigger width and edge; dense pickers stay compact at the trigger's leading edge and never exceed the trigger width; dense picker grids 36px inside the overlay while standalone controls stay 44px (`color.md`, `interaction.md`) |
| **Atmosphere** | One Signal-built field: `--atmosphere-core/deep/bright/soft` derived from `--signal`, over ink, with blur and grain. Static scenery, max one per view — no presets, no second hue |
| **Grid** | Quiet grid: 12 columns, fluid gutters/margins, generous whitespace; grid overlay only as inspection tool |
| **Motion** | Precise & quiet: 90–480ms tokens, crisp ease-out; open signature vocabulary — **Rule draw**, **Block reveal**, **Step-in**, **Wipe reveal** — with documented playroom for new moves. Content is visible at frame 0; no load reveals, no layout-property animation |
| **Identity** | 32-unit tile on a 4 × 4 grid (4.5-unit cells, 2-unit gutters); fixed 11 × 11 Signal square at `x3–4, y3–4`; three-letter notation `sqr` (cell or stretched rectangle), `tri !corner`, `arc !corner`; 91 base shapes; all family identities live in `identity/marks.json` — final design = `tri 1-2,1-2 !bl` · `sqr 1,2` · `sqr 3,1` · `sqr 3,2` · `sqr 4,1-2` · `arc 1-2,3-4 !tr`, apps = `arc 1-2,1-2 !bl` · `sqr 3-4,1-2` · `sqr 1-2,3-4`, fhnw = `arc 1-2,1-2 !tl` · `sqr 3,2` · `sqr 3-4,1` · `tri 1-2,3-4 !br`; draft studio.oliumbi = `sqr 1,1-2` · `tri 1-2,3-4 !br` · `sqr 3-4,1` · `sqr 3,2`, oliumbi = `arc 3-4,1-2 !tr` · `sqr 1,1` · `arc 1-2,3-4 !bl`. Export any ready mark with `scripts/marks.mjs` (`svg` / `inline` / `react` / `notation`). Wordmark: six pairings of two different voices |
| **Icons** | **Lucide** line icons only — 24-grid, stroke 2, currentColor, 14–16px inline / 16–20px nav; status glyphs stay geometric shapes |
| **Layout & flow** | Composition rules, page anatomy, deck/document/print presentation (`layout.md`); entrance → orientation → action → feedback → exit, states, forms, search, assessment (quiz) and print flows, informative threshold copy, chrome-language validation, threshold moments (`userflow.md`) |
| **Stable space** | Measure the longest error/status state at 320, 390 and 1440 and reserve its height (Studio worked example: 7rem sign-in error slot for 100.4px copy, 0px shift; field lines 1.25rem; Alert 60px); reserved space stays invisible while empty; validation messages speak the chrome language, never browser-native `validationMessage` (`interaction.md`) |
| **Task & study flow** | Product components from tokens, base-layer-first task screens, typographic module index, compact task headers, workflow-weighted navigation, large contained module hub atmosphere cover without intro or section helper copy, quiz cards showing question count and covered topics instead of question styles, distinct summary/quiz/cheatsheet elements, one stable 64px breadcrumb header (no tabs or header actions), page-local cheatsheet print action, a first-class Context overview, always-visible on-page contents, lifted code blocks, first-class quiz result callouts, full-width quiz workspace with stable top action bar (fhnw-local), enlarged navigator answer glyphs, navigator/shuffled choices/review, deliberate dark-only products and efficiency-first cheatsheet artifacts (ADR 0009–0015; `layout.md`, `userflow.md`, `interaction.md`). **Studio workflow reference** (v0.19): fixed grouped rail, clickable breadcrumbs, record-editor grid with action rail, upload dropzones, dense date/time picker, reserved states, canonical image alt editing and account-bound notifications with named roles |
| **Print & content** | Paper mode tokens under `@media print`; only intended artifacts print — dense A4 cheatsheets are efficiency-first monochrome print artifacts with optional exam-mandated fonts and extra-column overflow detection; math (KaTeX) is content, tables wrap in focusable scroll containers, code blocks carry always-visible 44px Lucide copy controls with reserved padding and textual state (`layout.md`, `typography.md`, `interaction.md`) |
| **Performance** | Budgets at p75: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1; self-hosted variable fonts, content visible at frame 0, static atmosphere blur/grain kept to scenery (`performance.md`) |
| **Verification** | `npm run check` (static checks + Node unit tests + headless Chrome end-to-end) and `npm test` (unit): links, registry, version/doc counts, token sync, contrast matrix, raw-value lint, measure, language/labels, responsive and accessibility behavior |

Details and rationale: [`documentation/decisions/0019-overlay-surface-anchored-popups-and-dense-pickers.md`](documentation/decisions/0019-overlay-surface-anchored-popups-and-dense-pickers.md) (v0.19: dedicated `--surface-overlay` token darker than raised cards in dark mode; anchored menus and selects matching trigger width and edge; dense 36px picker grids and unified date + time picker; Studio's record-editor grid, upload dropzones, clickable breadcrumbs and top-bar account controls; amends [`0018`](documentation/decisions/0018-measured-stable-space-informative-thresholds-and-studio-workflow.md) and [`0012`](documentation/decisions/0012-open-questions-resolved-fhnw-refinement-and-mark.md)), building on [`documentation/decisions/0018-measured-stable-space-informative-thresholds-and-studio-workflow.md`](documentation/decisions/0018-measured-stable-space-informative-thresholds-and-studio-workflow.md) (v0.18: informative threshold copy; measured longest-state stable space at 320/390/1440; chrome-language validation without browser-native messages; Base UI semantics matched to switches, NumberField, Toolbar, Collapsible, Toggle and Field validation; Studio's grouped rail, record headers, image-first alt editing, named roles, account-bound notifications/inbox and tested newsletter audience; oliumbi.ch index descriptions and canonical metadata; amends [`0017`](documentation/decisions/0017-studio-and-oliumbi-marks-and-apps-adoption.md) and [`0010`](documentation/decisions/0010-base-layer-screens-stable-docks-and-motion-vocabulary.md)), building on [`documentation/decisions/0017-studio-and-oliumbi-marks-and-apps-adoption.md`](documentation/decisions/0017-studio-and-oliumbi-marks-and-apps-adoption.md) (`studio.oliumbi` and `oliumbi` promoted to draft marks with notation, pairings and generated SVGs; Studio adopts the dark semantic tokens through Tailwind v4 `@theme inline`, keeps Base UI leaves, moves to one Signal-built atmosphere and is recorded dark-only; `oliumbi.ch` becomes the root site with both modes; amends [`0016`](documentation/decisions/0016-marks-catalogue-pending-identities-and-exports.md) and [`0009`](documentation/decisions/0009-product-components-dark-products-and-study-flow.md)), building on the marks catalogue in [`0016`](documentation/decisions/0016-marks-catalogue-pending-identities-and-exports.md) (canonical `identity/marks.json` for all family identities, zero-dependency export script with `svg`/`inline`/`react`/`notation` formats and single-source checks; amends [`0006`](documentation/decisions/0006-notation-v2-mark-designer-documentation-rework-and-icons.md), [`0004`](documentation/decisions/0004-grid-notation-color-tiles-wordmark-voices.md) and [`0012`](documentation/decisions/0012-open-questions-resolved-fhnw-refinement-and-mark.md)), the v0.15 study hub cleanup in [`0015`](documentation/decisions/0015-module-cover-and-topic-led-quiz-overview.md) (larger contained module cover without intro, quiet hub section titles, quiz cards with count + covered topic lists instead of question styles, cheatsheet card without generic copy, larger quiz navigator answer glyphs), the v0.14 header refinement in [`0014`](documentation/decisions/0014-breadcrumb-header-and-page-local-actions.md) (stable 64px breadcrumb header without tabs or header actions, page-local cheatsheet print action and fixed header geometry across routes) and the v0.13 refinement (38rem reading measure, always-visible on-page contents, lifted code blocks, structured Context overview and first-class quiz result callouts) in [`0013`](documentation/decisions/0013-reading-measure-global-header-and-first-class-feedback.md), the resolved open questions in [`0012`](documentation/decisions/0012-open-questions-resolved-fhnw-refinement-and-mark.md), [`0008`](documentation/decisions/0008-mark-designer-surface-overlay-and-corner-documentation.md), [`0007`](documentation/decisions/0007-mark-designer-workspace-and-fhnw-field-test.md), [`0006`](documentation/decisions/0006-notation-v2-mark-designer-documentation-rework-and-icons.md), and the chain through [`0005`](documentation/decisions/0005-gutters-and-docs-navigation.md), [`0004`](documentation/decisions/0004-grid-notation-color-tiles-wordmark-voices.md), [`0003`](documentation/decisions/0003-atmosphere-kit-and-bolder-surface.md), [`0002`](documentation/decisions/0002-language-identity-and-derivation.md) and [`0001`](documentation/decisions/0001-foundation.md).

The `fhnw` repository is the reference study-tool adapter: it copies tokens + fonts into a vanilla `markdown-it` build with the `fhnw` mark and wordmark and is deliberately always dark with English chrome around content in its module/exam language (German by default, even when source material is English; content regions carry `lang` attributes derived from module metadata). The adapter follows the current spec (tokens, language tags and check layer) with the v0.15 refinement. Its workflow is a typographic module index → one stable 64px single-row breadcrumb header on every page and width (brand, module hub crumb, section/current page; no tabs, no conditional icons, no header actions) → hub Overview with a large contained atmosphere cover (no intro), quiet section titles, summary rows, quiz cards with count + covered summary topics and a cheatsheet artifact card → three-column summary reader with an always-visible `On this page` rail, wider 38rem prose and lifted code blocks → structured `Context` overview of agent notes → quiz workspace with a stable top action bar (navigator, shuffled options, review, new-tab sources) and a first-class status result callout → efficiency-first A4 cheatsheet using the same header and a compact meta strip carrying the page-local `Print / PDF` action. Findings and resolved gaps are recorded in ADRs 0007–0015.

## How to use it in a project

1. Copy [`tokens/`](tokens/) and [`fonts/`](fonts/). Link `fonts.css` and `tokens.css` (and `atmosphere.css` only if you use the atmosphere field). Dark is default; set `<html data-theme="light">` for light.
2. Choose a mark from [`identity/marks.json`](identity/marks.json) and export it for your stack from the instructions: `node scripts/marks.mjs export <mark> --format svg|inline|react|notation` (or write a new notation in the **Mark designer** tab first); choose a wordmark pairing. Use Lucide for icons.
3. Give the project's AI agent [`AGENTS.md`](AGENTS.md) plus the relevant foundation documentation and [`documentation/taste.md`](documentation/taste.md).
4. Build with **semantic tokens only** — `--bg`, `--fg`, `--accent`, `--space-*`, `--text-*`, `--radius-*`, `--duration-*`, `--ease-*`. Never add a fixed color: if you need a new shade, derive it from a root in OKLCH.
5. If something is missing, propose a token, formula, or pattern and record the decision in `documentation/decisions/`.

Publishing/consumption decided (2026-12-23): tag `vX.Y.Z` and export a versioned artifacts directory with `npm run export-artifacts` (`dist/design.oliumbi-vX.Y.Z/` with tokens, fonts, identity, LICENSE and a deterministic `manifest.json` of sha256 checksums). `.github/workflows/release.yml` runs checks, verifies the tag matches `package.json` version, exports the artifact and publishes a GitHub release tarball on `v*` tags. Consumers pin the version/tag and consumed-file sha256 in `design.lock.json`, verify their copies (and the sibling design checkout when present), and must not silently mix versions; `v0.19.0` is the first tagged version (release artifact publishes on push).

No CSS framework, component library, or build tool is required — the reference site is plain HTML + CSS + native ES modules (plus a vendored Markdown parser for the Documentation view), and the check layer is zero-dependency Node. Run `npm run check` from the repository root (static checks, unit tests and a headless Chrome pass; set `CHROME_PATH` if Chrome is not found automatically).

## How this repo changes

`design.oliumbi` evolves through use. A change is complete when it moves through **one commit** across:

```
tokens/base.json + tokens/tokens.css  →  documentation/  →  site/  →  identity/ (if marks or kit change)
```

- **New color need** → derive it from `--ink`, `--paper`, or `--signal` with an OKLCH formula; verify contrast in both modes (or the recorded dark-only mode of the product you are changing).
- **New rule or deviation** → write an ADR (`documentation/decisions/NNNN-title.md`), then update documentation, tokens, and site.
- **Documentation** stays plain Markdown and is rendered by the site's Documentation view; new documents are added to the document registry in `site/js/docs-registry.js`.
- **Nothing is final yet.** Open questions live in the latest ADR and at the end of the Showcase.
- **Run `npm run check`** before committing: it verifies links, tokens, contrast, labels, measure, encoding and browser behavior.
- **Maintenance**: portfolio alignment follow-ups live in [documentation/README.md](documentation/README.md) and [documentation/work/open-work.md](documentation/work/open-work.md).

## Open questions (v0.19)

- **Apps adapter** — partially resolved: Studio's v0.19 pass applies the tokens, leaves, grouped rail, record headers, measured state slots, overlay surface, anchored popups, dense pickers and Base UI validation; the root site carries both modes. There is still no shared app component package; review before generalizing across other apps surfaces.
- **Atmosphere in real screens** — first real pass on Studio's login and site cover plus the oliumbi.ch cover and the 2026-12 responsive audit; revisit pool positions, grain strength and large-panel cost against real devices.
- **Notation tooling** — deferred: a shared parser and editor package so code, documentation and print use one implementation of the notation; the repo already ships an importable pure parser and a zero-dependency export script.
- **Automated layout-shift guard** — reserves are measured manually with a Playwright probe today; wire a reusable probe into app verification so every error/status state keeps a zero-shift guard.

## Fonts

Geist, Geist Mono, and Newsreader are self-hosted latin variable subsets under the SIL Open Font License 1.1, sourced from Google Fonts. Sans + mono are ~53 KB; adding Newsreader brings it to ~330 KB total. See [`fonts/README.md`](fonts/README.md) and [`fonts/OFL.txt`](fonts/OFL.txt).

## Licenses

The design language, documentation, tokens, identity and reference site in this repository are released under the **MIT License** — see [`LICENSE`](LICENSE).

Third-party assets keep their own licenses:

- Fonts — SIL Open Font License 1.1: [`fonts/OFL.txt`](fonts/OFL.txt)
- marked — MIT: [`site/vendor/LICENSE-marked.txt`](site/vendor/LICENSE-marked.txt)
- Lucide icons — ISC / MIT: [`site/vendor/LICENSE-lucide.txt`](site/vendor/LICENSE-lucide.txt)
