# AGENTS.md — Raster AI Contract

You are working in **Raster**, a design language for consistent, calm, angular interfaces. This file is the normative contract for any AI agent (or human) producing or reviewing UI, docs, or tokens in this repo or in projects that adopt it.

Raster is a **living spec**, not a component library. It is deliberately unfinished in places; open decisions are listed in the latest ADR and on the reference site.

## Read order

1. This file.
2. [`docs/principles.md`](docs/principles.md) — the six ideas that settle most debates.
3. The relevant foundation doc:
   - Color → [`docs/foundations/color.md`](docs/foundations/color.md)
   - Typography → [`docs/foundations/typography.md`](docs/foundations/typography.md)
   - Grid & space → [`docs/foundations/grid-and-space.md`](docs/foundations/grid-and-space.md)
   - Motion → [`docs/foundations/motion.md`](docs/foundations/motion.md)
   - Interaction → [`docs/foundations/interaction.md`](docs/foundations/interaction.md)
   - Voice/copy → [`docs/foundations/voice.md`](docs/foundations/voice.md)
4. [`docs/vocabulary.md`](docs/vocabulary.md) — the shared words.
5. [`tokens/tokens.css`](tokens/tokens.css) — the values you may actually use.
6. Latest decision record in [`docs/decisions/`](docs/decisions/).

## Source of truth & precedence

| Layer | File | Authority |
|---|---|---|
| Values | `tokens/base.json`, `semantic.dark.json`, `semantic.light.json` | Raw values and token graph |
| Runtime | `tokens/tokens.css`, `tokens/fonts.css` | What code consumes (hand-synced mirror of JSON) |
| Intent | `docs/` | Meaning, rules, rationale |
| Contract | `AGENTS.md` | Normative summary for AI |
| Proof | `site/` | Living visual specimen — illustrative, not an API |

If layers disagree, **stop and fix the disagreement in the same change** (or record an ADR if it is a real decision). Never quietly pick one.

## Non-negotiable rules

### Tokens
- **NEVER** hardcode a color, font, size, spacing, radius, duration, easing, or z-index in UI code. Use semantic tokens from `tokens/tokens.css`.
- **NEVER** use primitives (`--neutral-*`, `--accent-50…950`) directly in product code. Semantic tokens only: `--bg`, `--fg`, `--accent`, `--line`, etc.
- Typography, spacing, layout, shape, and motion tokens may be used directly (`--text-base`, `--space-5`, `--duration-fast`, `--ease-out`).
- If no token fits, that is a design proposal. Add the token to **all** layers (`base.json`/`semantic.*.json`, `tokens.css`, relevant doc, site if visible) in one change — or ask first.
- Every new or changed value must be checked against WCAG contrast in **both** modes (text ≥ 4.5:1, non-text UI ≥ 3:1).

### Color
- Dark is the default mode. Every UI must work in dark **and** light using the same semantic names. Never write `[data-theme]` branches in product code.
- Monochrome first. **One Signal element per view**: primary action, active state, selection, focus ring, or one key data point. If two things claim Signal, demote one.
- Signal = `--accent` (`#f75800`). Text on Signal = `--accent-fg` (ink). **Never white on Signal.**
- Status color (`--success`, `--warning`, `--danger`) only when clarity requires it, and always with **geometric glyph + label + text**: success = circle, warning = triangle, danger = square. Never color alone, never decorative.
- Forbidden: gradients, glows, colored shadows, glass/transparency effects, extra hues, accent on static headings, status colors as brand color, pure `#000`/`#fff` text on canvas.

### Grid, space, shape
- Use the **quiet grid**: 12 columns, `--grid-gutter`, `--grid-margin`, `--layout-max`. Align and order elements; empty columns are intentional whitespace. Left-align text (center only short standalone statements).
- Lots of whitespace. Space first, hairline second, box last. Use `--space-section` between major sections; never crowd.
- Rectangles have **radius 0** (`--radius-none`). `--radius-full` is only for circles (dots, indicators, glyph marks).
- **No `box-shadow`.** No elevation. Depth = value layering (`--bg` → `--bg-subtle` → `--surface` → `--surface-raised`) + `--line-strong` + `--scrim`, or **inversion** (`--inverse-bg`/`--inverse-fg`).
- Rules: 1px `--line` (hairline), 2px `--line-strong` or ink (strong rule). No decorative backgrounds or grid lines on the surface (grid overlays only as an explicit inspection tool).

### Typography
- **Interface voice** = Geist (sans) + Geist Mono. **Editorial voice** = Newsreader (serif) + Geist Mono. Never put serif in product UI (buttons, inputs, tables, nav, chrome).
- Sans weights: 400 / 500 / 600 / 700. Headings 600 with tight display tracking. Bold, simple, large — one display statement per page (2–3 lines max).
- Labels/metadata/index: mono, uppercase, `--text-xs` or `--text-2xs`, weight 500, `letter-spacing: var(--tracking-label)`, ≤ 3 words (`04 / MOTION`). Numbers/tables: mono with tabular figures.
- Body: 16px (`--text-base`), `--leading-body`, measure ≤ 68ch (`--layout-measure`). Serif: weight 300 display / 420 text, italic for emphasis, ≥ `--text-xl` display, always near a mono label.
- No all-caps sentences, no underlined headings, no letter-spaced lowercase display (beyond `--tracking-display`), no fourth font family.

### Motion
- Durations only from tokens: 90 / 140 / 220 / 320 / 480ms. Default easing `--ease-out`. Nothing longer than 480ms.
- Only two signature animations: **Rule draw** (rule reveals left → right, `scaleX`, `--duration-base`) and **Block reveal** (element unveils in place with `clip-path: inset(0 0 100% 0 → 0)`, `--duration-slow` or `--duration-deliberate`). One signature move per element.
- Hover/press feedback is instant (90–140ms): inversion or token step; active = `translateY(1px)` + `--opacity-active`. No scale, bounce, spring, parallax, scroll-jacking, cursor followers, looping decoration.
- Animate only `transform`, `opacity`, `clip-path`, `color`, `background-color`, `border-color`. Never animate layout properties.
- **Reduced motion is mandatory**: under `prefers-reduced-motion: reduce`, reveals/motion become instant.

### Interaction
- Every interactive element defines all five states: default, hover, active, focus-visible, disabled.
- Focus-visible = `outline: 2px solid var(--focus); outline-offset: 2px;` — instant, always visible, never `box-shadow`, never removed without equivalent.
- Targets ≥ `--control-height` (44px), ≥ 8px apart.
- Buttons: radius 0, sans 14px/500, sentence case. Variants: **Signal** (accent fill; one per view), **Default** (outlined; hover inverts to `--fg`/`--bg`), **Ghost** (no border; hover `--bg-subtle`). Disabled = 40% opacity, no hover.
- Inputs: mono uppercase label above, 44px height, 1px `--line-strong`, focus outline + accent border, placeholder `--fg-subtle`. Errors: `--danger` border + glyph + label + actionable message.
- Callouts: `--{status}-subtle` bg + 2px status left rule + glyph + mono label + `--fg` sentence.
- Overlays: `--surface-raised` + 1px `--line-strong` + `--scrim`, radius 0, no shadow, Block reveal enter (`--duration-slow`), fast exit (140ms).

### Copy / voice
- Plain, exact, quiet. Sentence case everywhere (except mono labels). No exclamation marks, emoji, jokes, hype, "Please", "Oops", "Submit", "OK".
- Buttons = verb + object ("Save changes"). Titles = noun phrase. Empty states = what this is + one next action. Errors = what happened + next step. Loading = present participle + ellipsis ("Saving…").
- Use the shared vocabulary in designs, issues, prompts, and code comments ([`docs/vocabulary.md`](docs/vocabulary.md)): signal, quiet grid, hairline, rule, block, inverse block, index label, rule draw, block reveal, inversion, specimen, token, ADR.

## Task playbooks

**Before building any UI surface**
1. Name the view's single Signal element (or decide there is none).
2. Lay out the 12-column structure (spans + whitespace) before styling.
3. List the semantic tokens you will use. If one is missing, propose it.
4. Define all five states for every interactive element.
5. Check both modes and reduced motion. Run the Definition of Done.

**Changing or adding a token**
1. Check whether an existing semantic token already covers the need.
2. Add/adjust in `tokens/base.json` (primitives) or `semantic.dark.json` + `semantic.light.json` (roles).
3. Mirror in `tokens/tokens.css` (both mode blocks when semantic).
4. Update the foundation doc and `site/` if the token is shown.
5. Verify contrast in both modes.
6. For a real design decision, add an ADR in `docs/decisions/NNNN-title.md`.

**Proposing a new pattern or deviating from a rule**
- Do not silently deviate. Write an ADR: Context → Decision → Consequences → Open questions. Keep it short. A human accepts it.
- If a rule is impossible in your stack, implement the closest honest version and state the gap explicitly in your response.

**Reviewing UI**
- Run the checklist below; cite the specific principle or token for every finding.
- Prefer the quieter option when in doubt.

## Definition of Done

- [ ] Only semantic tokens (and type/space/motion tokens) — zero raw values
- [ ] Dark and light both verified; contrast ≥ 4.5:1 text, ≥ 3:1 UI
- [ ] At most one Signal element in the view; Signal text uses `--accent-fg`
- [ ] Status uses glyph + label + text, never color alone
- [ ] Elements aligned to the 12-column quiet grid; generous whitespace; text left-aligned
- [ ] Radius 0 rectangles, circles only as marks, no shadows, no gradients
- [ ] Interface voice vs editorial voice respected; labels mono uppercase ≤ 3 words
- [ ] All five interaction states; focus-visible outline present; targets ≥ 44px
- [ ] Motion uses duration/easing tokens, max one signature move per element, reduced motion honored
- [ ] Copy follows voice rules; buttons are verb + object
- [ ] Docs, tokens, and reference site updated together

## Never do (quick list)

Raw hex · raw px/rem/ms values in UI · primitives in product code · second accent · white text on Signal · colored status without glyph and label · shadows · gradients · blur/glass · rounded rectangles · serif in product chrome · all-caps sentences · bounce/spring/parallax/scale-hover · removing focus outlines · theme-specific hacks in product code · changing the site without the tokens (or vice versa).
