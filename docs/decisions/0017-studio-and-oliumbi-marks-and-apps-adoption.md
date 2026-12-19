# 0017 · studio.oliumbi & oliumbi draft marks and apps adoption

- **Status:** Accepted
- **Date:** 2026-12-19
- **Amends:** [0016](0016-marks-catalogue-pending-identities-and-exports.md), [0009](0009-product-components-dark-products-and-study-flow.md)
- **Supersedes:** —

## Context

`apps` started adopting `design.oliumbi`: the shared administration app becomes **studio.oliumbi** at `studio.oliumbi.ch`, and `oliumbi.ch` is rebuilt as the root site that has to show what the language can do. Two catalogue entries were pending without a mark (`studio.oliumbi` used a generic interface icon, `oliumbi` a temporary ring favicon), and Studio's Tailwind v4 theme still carried its own cool neutrals, blue interaction colour, multi-hue aurora presets, shadows and blur. Studio keeps its Base UI components; there is no component library to port.

## Decisions

1. **Marks promoted to draft.** Both pending identities now carry notation, pairing and a generated SVG in `identity/marks/`:
   - **studio.oliumbi** — `sqr 1,1-2` · `tri 1-2,3-4 !br` · `sqr 3-4,1` · `sqr 3,2`. A workspace: sidebar, header bar, content cell and a cut foot. Wordmark pairing **sans + mono** (`studio` Geist 600, `.oliumbi` Geist Mono 400).
   - **oliumbi** — `arc 3-4,1-2 !tr` · `sqr 1,1` · `arc 1-2,3-4 !bl`. The root: two arcs wrap the fixed Signal square around one square cell. One-word serif wordmark in Newsreader 500 with Geist Mono labels (pairing **serif + mono**); the root identity has no `.oliumbi` suffix.
   Both are **draft** (provisional but exportable) and enter `NOTATION_PRESETS`, the Showcase family grid and the Mark designer. The catalogue still supports pending entries for future identities.
2. **studio.oliumbi adopts the language.** Studio maps the dark semantic tokens (roots + OKLCH formulas) into Tailwind v4 `@theme inline`, keeps Base UI as the interaction primitive layer, and rewrites its leaf layer (`src/components/ui/`) to the semantic roles: Signal primary button, Default / Ghost / Danger variants, `--line-control` boundaries, 44px controls, 4px controls and 8px standalone panels, mono uppercase labels, no shadows, no backdrop blur, no pills. Status callouts use a 2px rule, `--{status}-subtle`, geometric glyph, mono label and plain text. Studio is deliberately **dark-only** for now: fixed `data-theme="dark"`, no theme switch, no light branches, recorded in its README and this ADR.
3. **One atmosphere, no aurora.** The four multi-hue gradient presets, grain utilities and registration grid in `gradients.css` are removed. Studio's login scenery and site cover use the single Signal-built atmosphere recipe (four pools derived from `--signal`, blur, grain, optional 25% grid). Content over the field is a short display statement and ink chips only.
4. **oliumbi.ch becomes the root site.** The placeholder becomes a one-page root composition in the full token set: dark default with a stored dark/light switch, Geist + Geist Mono + Newsreader, one contained atmosphere cover, an editorial statement and a numbered destination index in the module-index idiom, mono metadata and the anonymous page-counter disclosure. Its favicon is the generated **light-canvas** `oliumbi.svg`.
5. **Version & registry.** Version **v0.17**; documentation registry gains this record (**35 documents**).

## Consequences

- Every family mark is now ready and exportable; `studio.oliumbi` and `oliumbi` visibly belong to the family at 16px and in both canvases.
- Studio and the root site share tokens, typography, motion and state rules with the spec; the Tailwind v4 mapping is a concrete answer to the Apps adapter question.
- Studio looks and reads calmer — fewer boxes and accents, stronger type hierarchy, one Signal action — without changing its search-param routing, Base UI behaviour or record workflows.
- Studio's dark-only status is explicit; adding light mode later is a deliberate token-block change, not a per-component patch.

## Open questions

- **Apps adapter** — partially resolved: Studio maps the dark semantic tokens into Tailwind v4 `@theme inline` and keeps Base UI leaves; the root site carries both modes. Review after real use and extend the adapter to the remaining apps surfaces when they adopt the language.
- **Atmosphere in real screens** — first real pass on Studio's login and site cover plus the oliumbi.ch cover; revisit pool positions, grain strength and large-panel cost against these screens.
- **Notation tooling** — deferred: a shared parser and editor package; the zero-dependency export script and instructions cover project exports for now.
