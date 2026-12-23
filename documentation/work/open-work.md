# Open work

Portfolio alignment and publishing follow-ups for `design.oliumbi`.

- [ ] **Versioned publishing and consumption** (accepted direction 2026-12-23: tagged releases + exported artifact): publish tagged releases (`vX.Y.Z`) plus an exported tokens/fonts/identity artifact (package or tarball) with checksums, and have `web`/`study`/`cv` pin a version/checksum and run parity checks. `study` and `cv` have passing local parity checks against v0.19 today; `web` inlines token formulas and has no parity check yet.
- [ ] **Known drift**: `study` and `cv` now have passing token parity checks against design v0.19; `web` inlines token formulas in Studio/Oliumbi CSS so parity cannot be checked yet. Add web parity when consumers adopt the published artifact.
- [ ] **Export artifact + release process**: add a zero-dependency export script (tokens/fonts/identity + hashes) and release/tag workflow for `vX.Y.Z`; record the artifact contract and consumer pin instructions in docs/ADR; keep the reference site no-build.
- [ ] **Identity rename pass for `fhnw` → `study`**: product identity, mark, wordmark, docs/README references and the `fhnw` mark entry still use the old name. Record the rename decision in an ADR and update `identity/marks.json`, exports, docs and Showcase together when the product identity is ready.
- [ ] **Review AGENTS.md size/structure**: the single AI contract is ~54 KB / 193 lines and duplicates reference material that already lives in `documentation/`; consider keeping normative rules in `AGENTS.md` and referencing foundation/playbook docs to reduce drift and context load.
- [ ] **Documentation layout**: standard portfolio layout is now `documentation/` (this repo was migrated from `docs/`); keep `documentation/README.md` as the unrendered repo index while the site registry covers the design-language docs.
