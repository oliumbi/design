# Open work

Portfolio alignment and publishing follow-ups for `design.oliumbi`.

- [ ] **Versioned publishing and consumption**: tokens/fonts/identity are copied or inlined into consumers (`study`/`fhnw`, `cv`, `web` Studio and Oliumbi) with no release tags or export artifact. Publish tagged releases (`vX.Y.Z`) plus a tokens/fonts/identity artifact (package or tarball) and have consumers pin a version; at minimum add parity checks in every consumer.
- [ ] **Known drift**: `study`'s copied `tokens.css` differs from design v0.19 (`--surface-overlay` rule); `web` inlines token formulas so parity cannot be checked; `cv/src/tokens.css` matches today but has no check. Fix current drift when consumers adopt the published artifact.
- [ ] **Identity rename pass for `fhnw` → `study`**: product identity, mark, wordmark, docs/README references and the `fhnw` mark entry still use the old name. Record the rename decision in an ADR and update `identity/marks.json`, exports, docs and Showcase together when the product identity is ready.
- [ ] **Review AGENTS.md size/structure**: the single AI contract is ~54 KB / 193 lines and duplicates reference material that already lives in `documentation/`; consider keeping normative rules in `AGENTS.md` and referencing foundation/playbook docs to reduce drift and context load.
- [ ] **Documentation layout**: standard portfolio layout is now `documentation/` (this repo was migrated from `docs/`); keep `documentation/README.md` as the unrendered repo index while the site registry covers the design-language docs.
