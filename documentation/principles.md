# Principles

Seven ideas hold `design.oliumbi` together. This is a system for all kinds of design — web UI first, but the same ideas apply to documentation, slides, print, naming, and code. When a decision is unclear, walk down this list; the first principle that applies usually decides it. Structure wins over expression, and clarity wins over both.

---

## 01 · Essence first

Strip until only what matters remains. Every element must justify itself through function, meaning, or deliberate space. If removing something does not hurt it, remove it.

**In practice**
- Start with words and hierarchy. Only then add layout, lines, color, or motion.
- One idea per view, one job per section, one Signal per view.
- Say it in the fewest words that stay exact (see [Voice](foundations/voice.md)); name things after what they are ([Naming](foundations/naming.md)).
- Space is not leftover — it is the first material. Give the essential thing room and let the rest fall away.
- Prefer one strong move over three weak ones.

**Anti-pattern:** decoration covering a weak structure, options added "just in case", paragraphs that restate the heading, layouts that fill space because it exists.

---

## 02 · Grid first

The grid is how elements are aligned and ordered. It comes before styling, before color, before content polish.

The grid is **quiet**: always present in the layout, visible on the surface only when seeing it clarifies something — a table, a calendar, a specimen overlay. Whitespace is the default separator, not borders, cards, or boxes.

**In practice**
- Place every element on the 12-column grid and pick its span deliberately: 8 / 4, 7 / 5, 6 / 6, 5 / 7, 4 / 4 / 4.
- Left-align text and headings. Center only short, standalone statements.
- Let space group things first. Add a hairline only when space is not enough.
- Prefer generous vertical rhythm (`--space-section`) over packing content tightly.

**Anti-pattern:** centered body copy, arbitrarily positioned floating elements, filling whitespace because it exists, decorative grid lines everywhere.

---

## 03 · Monochrome, then signal

Black, white, and warm neutrals carry at least 95% of every screen. Color is information, not atmosphere.

There is exactly **one accent** — Signal, rooted at `--signal` (`#f75800`). It marks the single most important interaction or state in a view: the primary action, the active item, the focus ring, one key data point, the signal module of a mark. Every accent and status color is *derived* from this root in OKLCH.

Status colors — success, warning, danger — appear only when clarity genuinely demands them, and never carry meaning alone. They are hue rotations of Signal, always paired with a shape and a label.

Atmosphere is Signal itself, made air: one soft field built only from the Signal token — derived pools, blur, grain — for threshold and celebratory moments ([Atmosphere](foundations/atmosphere.md)). It is scenery, never a second accent.

**In practice**
- Dark is the default mode. Light is a re-pointing of the same semantic names.
- Text on Signal is always ink (`--accent-fg`), never white.
- One Signal element per view. If two things compete for it, one of them is not primary.
- Status color = subtle background + colored rule + geometric glyph + label + plain text.

**Anti-pattern:** second accent hues, glossy decorative gradients, glows, colored decoration, accent on static headings, status colors used as brand color.

---

## 04 · Edges first, not effects

Structure is flat, solid, and mostly square. Structure is drawn with hairlines, strong rules, blocks, and type.

Rounding is a tactile signal, not a style: corners stay square for structure, get a **little** rounding where a person touches or where a surface holds content — `--radius-sm` (4px) for controls, `--radius-md` (8px) for cards, panels, and overlays. A circle is allowed only as a geometric mark: a dot, an indicator.

Depth comes from contrast, rule weight, layering, and inversion — never from shadows, blur, or transparency tricks.

**In practice**
- `--radius-none` for blocks, rules, tiles, lattice grids, callouts; `--radius-sm` for buttons, inputs, tags; `--radius-md` for panels and cards; `--radius-full` only for circles. No pills, no large rounding.
- No `box-shadow`. Focus is an outline. Floating overlays are `--surface-overlay` + `--line-strong` + `--scrim`; standalone cards stay on `--surface-raised`.
- 1px hairline (`--line`) for quiet separation; 2px strong rule (`--line-strong` or solid ink) for emphasis.
- Solid blocks of ink, paper, or Signal are the main graphic device. The Signal-built atmosphere field is the one layered background the system allows ([Atmosphere](foundations/atmosphere.md)).

**Anti-pattern:** drop shadows, glassmorphism, glossy gradients, fully rounded everything, large border radii, decorative blur.

---

## 05 · Bold, simple type

Typography is the primary interface material. One grotesk, used boldly and simply, does most of the work: large sizes, tight tracking, heavy whitespace.

Geist is the interface voice. Geist Mono carries labels, metadata, index numbers, code. Newsreader is a second, **editorial** voice — serif paired with mono for essays, quotes, and long-form moments. The serif never enters dense product UI.

**In practice**
- Display statements are sans, weight 600, tight tracking, 2–3 lines maximum, one per page.
- Everything visible at frame 0: labels are mono, uppercase, 11–12px, tracked out, ≤ 3 words; longer explanations are sentence-case captions.
- Body is sans 16px, left-aligned, reading measure `--layout-measure` (38rem = 608px ≈ 80 average characters at 16px Geist; `rem`, never `ch`).
- Serif is large and deliberate: weight 300 for display, 420 for reading, italic for emphasis. Always near a mono label.

**Anti-pattern:** decorative typefaces, more than three families, tiny gray text as the main hierarchy, all-caps sentences, serif in buttons or inputs.

---

## 06 · Motion with intent

Interaction feels fast, precise, and quiet — a Linear-like snap, not a show. Motion exists to explain a change of state or where something came from. Nothing moves for decoration.

**In practice**
- Durations stay within 90–480ms, using the duration tokens. Crisp `--ease-out` is the default.
- Signature moves are an open, documented vocabulary — **Rule draw**, **Block reveal**, **Step-in**, **Wipe reveal** — not a closed pair. Everything else is a state transition (color, inversion, 1px press).
- Hover and press feedback are instant: `--duration-instant` or `--duration-fast`.
- Reduced motion is honored everywhere. State changes still happen — instantly.
- No bounce, no elastic, no scale-on-hover, no parallax, no scroll-jacking, no looping decoration, no animated gradients.

**Anti-pattern:** animated gradients, floating blobs, long staggered intros, springy overshoot, motion that delays reading or interaction.

---

## 07 · One vocabulary

People and AI systems must talk about the design with the same words. That means named principles, named tokens, and named patterns — one shared language, written down. Naming is design: products, files, code, and concepts follow the same grammar ([Naming](foundations/naming.md), [Vocabulary](vocabulary.md)).

Every visual value comes from a token. If the token you need does not exist, that is a design decision to make out loud: propose it, derive it from the roots if it is a color, record why, and add it everywhere in one change. No silent one-offs.

**In practice**
- Code consumes **semantic tokens only** (`--bg`, `--fg`, `--accent`, `--space-4`, `--duration-fast`), never raw values.
- Colors come from the three roots (`--ink`, `--paper`, `--signal`) through formulas in `tokens/tokens.css`; never add a fixed color.
- Shared terms are defined in [vocabulary.md](vocabulary.md); system changes are proposed and recorded in `documentation/decisions/`.
- `tokens/base.json`, `tokens/tokens.css`, the documentation, and the reference site move together.

**Anti-pattern:** magic numbers, hardcoded hex values, "make it pop", synonyms for system concepts, changing the site without changing the tokens.

---

## The feel, in one paragraph

Calm and exact, like a technical journal that happens to be interactive. A dark, warm canvas. A lot of air. One bold sentence set in a simple grotesk, aligned to a grid you sense more than see. Mono index labels in the margins. A serif italic line where the voice turns editorial. One orange square, one orange button, one orange rule — pointing at the only thing that matters right now. And every so often, at a threshold or a moment worth marking: a soft Signal-lit field under grain — the atmosphere, the one place the system lets itself glow.
