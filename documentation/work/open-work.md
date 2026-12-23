# Open work

Portfolio alignment and publishing follow-ups for `design.oliumbi`.

- [ ] **Versioned publishing and consumption** (accepted direction 2026-12-23: tagged releases + exported artifact): `scripts/export-artifacts.mjs` + `npm run export-artifacts` now exports `dist/design.oliumbi-vX.Y.Z/` with tokens/fonts/identity/LICENSE and deterministic sha256 `manifest.json` (unit test). Remaining: create git tags/release workflow for `vX.Y.Z`, and have `web`/`study`/`cv` consume/pin a version + checksum and run parity checks. `study` and `cv` have passing local parity checks against v0.19 today; `web` inlines token formulas and has no parity check yet.
- [ ] **Known drift**: `study` and `cv` now have passing token parity checks against design v0.19; `web` inlines token formulas in Studio/Oliumbi CSS so parity cannot be checked yet. Add web parity when consumers adopt the published artifact.
- [ ] **Export artifact + release process**: `scripts/export-artifacts.mjs` + deterministic manifest are implemented; remaining is the `vX.Y.Z` tag/release workflow, consumer pin instructions/ADR and adoption by `web`/`study`/`cv`; keep the reference site no-build.
- [ ] **Identity rename pass for `fhnw` → `study`**: product identity, mark, wordmark, docs/README references and the `fhnw` mark entry still use the old name. Record the rename decision in an ADR and update `identity/marks.json`, exports, docs and Showcase together when the product identity is ready.
- [ ] **Review AGENTS.md size/structure**: the single AI contract is ~54 KB / 193 lines and duplicates reference material that already lives in `documentation/`; consider keeping normative rules in `AGENTS.md` and referencing foundation/playbook docs to reduce drift and context load.
- [ ] **Documentation layout**: standard portfolio layout is now `documentation/` (this repo was migrated from `docs/`); keep `documentation/README.md` as the unrendered repo index while the site registry covers the design-language docs.
