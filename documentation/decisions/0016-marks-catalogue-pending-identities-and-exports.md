# 0016 · Marks catalogue, pending identities & exports

- **Status:** Accepted
- **Date:** 2026-12-19
- **Amends:** [0006](0006-notation-v2-mark-designer-documentation-rework-and-icons.md), [0004](0004-grid-notation-color-tiles-wordmark-voices.md), [0012](0012-open-questions-resolved-fhnw-refinement-and-mark.md)
- **Supersedes:** —
- **Amended by:** [0017](0017-studio-and-oliumbi-marks-and-apps-adoption.md) — `studio.oliumbi` and `oliumbi` promoted from pending to draft marks and adopted by apps.

## Context

Marks lived in several disconnected places: SVG files in `identity/marks/`, prose tables in `identity/README.md` and `documentation/foundations/identity.md`, hardcoded notation presets in `site/js/notation.js` and static showcase markup. There was no single catalogue and no uniform way to know which identities exist, which marks are final, or how another project should export a mark into its own stack. At the same time `studio.oliumbi` and `oliumbi` itself are not final, so their identities had no home in the mark collection, while `apps.oliumbi` was ambiguously described as covering Studio and the oliumbi site. Other projects need to export marks without depending on a shared package or build step.

## Decisions

1. **Canonical catalogue.** `identity/marks.json` is the single source of truth for every oliumbi family identity, including pending ones. Each entry carries `id`, `name`, `status` (`final` | `draft` | `pending`), `pairing`, `role`, `notation`, `svg` and an optional `note`. Final and draft marks have notation and an SVG exported from it at `identity/marks/<name>.svg`; pending entries reserve the identity with `notation: null`, `svg: null` and a note. The catalogue currently holds:
   - `design.oliumbi`, `apps.oliumbi`, `fhnw.oliumbi` — **final**;
   - `studio.oliumbi` — **pending**: identity not final; Studio currently uses a generic interface icon in its brand slot, no notation mark chosen;
   - `oliumbi` — **pending**: root personal identity at oliumbi.ch; the current favicon is a temporary ring, not a notation mark.
   `apps.oliumbi` is the suite identity for apps and shared tools; it no longer implies Studio or the oliumbi site.
2. **Export from instructions.** A zero-dependency `scripts/marks.mjs` reads the catalogue:
   - `node scripts/marks.mjs list` lists every identity and status;
   - `node scripts/marks.mjs export <mark> --format <format> [--out <file>] [--size <px>] [--component <Name>]` exports a mark;
   - formats: **svg** (standalone light-canvas tile, default 32px, for static assets/favicons/print), **inline** (adaptive `<svg>` using `currentColor` tile, `var(--bg)` glyph and `var(--accent)` Signal, parent `color: var(--fg)`), **react** (typed TSX component with `size` prop using the same adaptive tokens) and **notation** (canonical source);
   - pending marks refuse export with a clear message until notation and status are updated.
   Other projects invoke the script directly (e.g. via the relative path to this repository) following [`documentation/foundations/identity.md`](../foundations/identity.md) — no shared package, installer or build step is required. SVGs in `identity/marks/` are generated exports and are never hand-edited.
3. **Single-source verification.** Static checks validate the manifest (unique ids/names, valid statuses, required fields, parseable notation for final/draft entries), assert each exported SVG equals the notation render, assert `NOTATION_PRESETS` matches the manifest, assert pending entries stay unexportable, and assert `identity/README.md`, `documentation/foundations/identity.md` and the Showcase list every identity. Unit tests cover formats, CLI output and pending refusal.
4. **Version & registry.** Version **v0.16**; documentation registry gains this record (**34 documents**).

## Consequences

- Every mark — final, draft or pending — is collected in one machine-readable place and documented in one family table.
- Other projects can pick and export the right format from written instructions without copying code or adding dependencies.
- Pending identities are visible without pretending to be final; adding a notation later promotes them to draft/final and generates the SVG in one step.
- `apps.oliumbi` names the apps suite only; Studio and oliumbi marks can evolve separately under their own identities.

## Open questions

- **Apps adapter** — deferred: apps uses Tailwind v4 + TanStack/Base UI; how the design.oliumbi adapter looks there stays open while fhnw's vanilla adapter is concrete.
- **Atmosphere in real screens** — revisit with the next product: pool positions and grain strength against Studio's login; print/halftone grain; large-panel performance.
- **Notation tooling** — deferred: a shared parser and editor package; the zero-dependency export script and instructions cover project exports for now.
