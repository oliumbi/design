# Principles

Six ideas hold Raster together. When a decision is unclear, walk down this list — the first principle that applies usually decides it. When two principles conflict, structure wins over expression, and clarity wins over both.

---

## 01 · Grid first

The grid is how elements are aligned and ordered. It comes before styling, before color, before content polish.

The grid is **quiet**: it is always present in the layout, but only visible on the surface when seeing it clarifies something — a table, a calendar, a specimen overlay. Whitespace is the default separator, not borders, cards, or boxes.

**In practice**
- Place every element on the 12-column grid and pick its span deliberately: 8 / 4, 7 / 5, 6 / 6, 5 / 7, 4 / 4 / 4.
- Left-align text and headings. Center only short, standalone statements.
- Let space group things first. Add a hairline only when space is not enough.
- Prefer generous vertical rhythm (`--space-section`) over packing content tightly.

**Anti-pattern:** centered body copy, arbitrarily positioned floating elements, filling whitespace because it exists, decorative grid lines everywhere.

---

## 02 · Monochrome, then signal

Black, white, and warm neutrals carry at least 95% of every screen. Color is information, not atmosphere.

There is exactly **one accent** — Signal, rooted at `accent.500` (`#F75800`). It marks the single most important interaction or state in a view: the primary action, the active item, the focus ring, one key data point. Its derivatives exist only to make the root usable in dark and light modes.

Status colors — success, warning, danger — appear only when clarity genuinely demands them, and never carry meaning alone. They are always paired with a shape and a label.

**In practice**
- Dark is the default mode. Light is a re-mapping of the same semantic tokens.
- Text on Signal is always ink (`--accent-fg`), never white.
- One primary signal element per view. If two things compete for it, one of them is not primary.
- Status color = subtle background + colored rule + geometric glyph + label + plain text.

**Anti-pattern:** second accent hues, gradients, glows, colored decoration, accent on static headings, status colors used as brand color.

---

## 03 · Edges, not effects

Surfaces are flat. Corners are square. Fills are solid. Structure is drawn with hairlines, strong rules, and type.

Depth comes from contrast, rule weight, and layering — never from shadows, blur, or transparency tricks. A circle is allowed only as a geometric mark: a dot, an indicator.

**In practice**
- `--radius-none` is the default and only rectangular radius. `--radius-full` is for circles only.
- No `box-shadow`. Focus is an outline. Overlays are `--surface-raised` + `--line-strong` + `--scrim`.
- 1px hairline (`--line`) for quiet separation; 2px strong rule (`--line-strong` or solid ink) for emphasis.
- Solid blocks of ink, paper, or signal are the only "graphic" device you need.

**Anti-pattern:** drop shadows, glassmorphism, glossy gradients, pill-shaped buttons, decorative rounded cards.

---

## 04 · Bold, simple type

Typography is the primary interface material. One grotesk, used boldly and simply, does most of the work: large sizes, tight tracking, heavy whitespace.

Geist is the interface voice. Geist Mono carries labels, metadata, index numbers, and code. Newsreader is a second, **editorial** voice — serif paired with mono for essays, quotes, and long-form moments. The serif never enters dense product UI.

**In practice**
- Display statements are sans, weight 600, tight tracking, 2–3 lines maximum, one per page.
- Labels are mono, uppercase, 11–12px, tracked out, ≤ 3 words.
- Body is sans 16px, relaxed measure (≤ 68ch), left-aligned.
- Serif is large and deliberate: weight 300 for display, 420 for reading, italic for emphasis. Always near a mono label.

**Anti-pattern:** decorative typefaces, more than three families, tiny gray text as the main hierarchy, all-caps sentences, serif in buttons or inputs.

---

## 05 · Motion with intent

Interaction feels fast, precise, and quiet — a Linear-like snap, not a show. Motion exists to explain a change of state or where something came from. Nothing moves for decoration.

**In practice**
- Durations stay within 90–480ms, using the duration tokens. Crisp `--ease-out` is the default.
- Two signature moves: **Rule draw** and **Block reveal**. Everything else is a state transition (color, inversion, 1px press).
- Hover and press feedback are instant: `--duration-instant` or `--duration-fast`.
- Reduced motion is honored everywhere. State changes still happen — instantly.
- No bounce, no elastic, no scale-on-hover, no parallax, no scroll-jacking, no looping decoration.

**Anti-pattern:** animated gradients, floating blobs, long staggered intros, springy overshoot, motion that delays reading or interaction.

---

## 06 · One vocabulary

People and AI systems must talk about the design with the same words. That means named principles, named tokens, and named patterns — one shared language, written down.

Every visual value comes from a token. If the token you need does not exist, that is a design decision to make out loud: propose it, record why, and add it everywhere in one change. No silent one-offs.

**In practice**
- Code consumes **semantic tokens only** (`--bg`, `--fg`, `--accent`, `--space-4`, `--duration-fast`), never primitives or raw values.
- Shared terms are defined in [vocabulary.md](vocabulary.md).
- System changes are proposed and recorded in `docs/decisions/`.
- `tokens/base.json`, `semantic.*.json`, `tokens.css`, the docs, and the reference site move together.

**Anti-pattern:** magic numbers, hardcoded hex values, "make it pop", changing the site without changing the tokens.

---

## The feel, in one paragraph

Calm and exact, like a technical journal that happens to be interactive. A dark, warm canvas. A lot of air. One bold sentence set in a simple grotesk, aligned to a grid you sense more than see. Mono index labels in the margins. A serif italic line where the voice turns editorial. And then — one orange square, one orange button, one orange rule — pointing at the only thing that matters right now.
