# Performance

Performance is part of calm design: content is visible immediately, type loads without a flash of invisible text, and scenery stays cheap. This foundation sets **budgets**, not gates — measure with real users and treat misses as design feedback.

- Related: [Motion](motion.md) · [Atmosphere](atmosphere.md) · [Layout & presentation](layout.md)

## Core Web Vitals budgets

Field budgets at the **75th percentile**, mobile and desktop:

| Metric | Budget | What it protects |
|---|---|---|
| **LCP** (Largest Contentful Paint) | ≤ 2.5 s | The display statement, hero or main reading column paints immediately |
| **INP** (Interaction to Next Paint) | ≤ 200 ms | Buttons, inputs, quizzing, theme switches and navigation respond immediately |
| **CLS** (Cumulative Layout Shift) | ≤ 0.1 | Fonts, media, state changes, feedback and counters never move the layout |

Supporting aims: self-hosted fonts with `font-display: swap`, no blocking third-party scripts, no build step required to serve the product, and reserved space for every state that can change size ([interaction.md](interaction.md)).

## Content visible at frame 0

- **Never hide primary content behind an entrance animation.** No load-triggered Block reveal, delayed hero line, opacity 0 start or staggered intro on the LCP element. Content paints in its final state; animation is reserved for user-triggered state changes (`--duration-fast`/`--duration-base`).
- Page-to-page transitions are not animated; the new view appears immediately and focus moves deliberately.
- Specimens replay only on request; auto-play and hover auto-play are not used.
- Under `prefers-reduced-motion: reduce`, everything is already instant.

## Fonts & assets

- **Interface voice first:** ship Geist + Geist Mono (latin variable woff2, ≈ 53 KB). Newsreader is the editorial voice and brings the set to ≈ 330 KB; load it only on surfaces that actually use serif text.
- Use self-hosted `woff2`, variable subsets, `font-display: swap`, and reserve layout space so swap causes no shift. Preload only the one or two faces needed above the fold — never all four by default.
- Keep scripts native ES modules and small; the reference site ships no framework and vendors only `marked` for the Documentation reader. Images carry intrinsic `width`/`height` (or `aspect-ratio`); marks are inline SVG with a fixed 32-unit viewBox.
- Inline Lucide SVG stays tiny and needs no icon font request.

## Blur, grain & scenery cost

- The atmosphere field is **static** and applied at most once per view. Its blurred pool layer (`filter: blur(var(--atmosphere-blur))`) is the most expensive paint in the system: keep it to cover/threshold panels, not walls of scrolling content.
- Keep `--atmosphere-blur` moderate on large or full-height panels; if a project rasterizes the field for low-end devices, keep the same tokens and visual result. The grain is a small tiled inline SVG at low opacity — static, never animated.
- Do not animate filters, gradients, grain or shadows; animate only `transform`, `opacity`, `clip-path` and token colors ([motion.md](motion.md)).
- Prefer CSS-only state changes (color, border, transform) over layout reads or timers in interaction handlers.

## Verification

Budgets are guidance, not a CI gate in this zero-dependency repository. Verify with browser performance tooling and a throttled mobile profile before shipping a product; the repo's `npm run check` covers static rules, contrast, labels and browser behavior, not field Core Web Vitals.
