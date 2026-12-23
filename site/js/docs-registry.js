/* ==========================================================================
   design.oliumbi — Documentation registry (pure, importable in Node)
   Markdown stays the single source. Every doc file in README.md, AGENTS.md
   and documentation/** is registered here once; scripts/check.mjs asserts coverage.
   ========================================================================== */

export const DOCS = [
  { id: "overview", title: "Overview", group: "Start", file: "README.md", description: "What design.oliumbi is, what lives in the repository, and how to use it in a project." },
  { id: "principles", title: "Principles", group: "Start", file: "documentation/principles.md", description: "Seven ideas that settle the rest — from essence and grid to motion and one vocabulary." },
  { id: "taste", title: "Taste", group: "Start", file: "documentation/taste.md", description: "Dos & Don'ts distilled from feedback — the instincts that decide when a rule is ambiguous." },

  { id: "voice", title: "Voice", group: "Language", file: "documentation/foundations/voice.md", description: "How the interface sounds: plain, exact, quiet, sentence case, English chrome and content in its own language." },
  { id: "naming", title: "Naming", group: "Language", file: "documentation/foundations/naming.md", description: "The .oliumbi namespace, careful full-word names, and conventions for names in code and documents." },
  { id: "vocabulary", title: "Vocabulary", group: "Language", file: "documentation/vocabulary.md", description: "The shared words people and AI use to talk about the design." },

  { id: "color", title: "Color", group: "Visual foundations", file: "documentation/foundations/color.md", description: "Three roots — ink, paper, signal — and every semantic and status color derived in OKLCH." },
  { id: "atmosphere", title: "Atmosphere", group: "Visual foundations", file: "documentation/foundations/atmosphere.md", description: "One Signal-built field: its token derivations, recipe, rules and usage." },
  { id: "typography", title: "Typography", group: "Visual foundations", file: "documentation/foundations/typography.md", description: "Geist, Geist Mono and Newsreader in two voices: interface and editorial." },
  { id: "grid", title: "Grid & Space", group: "Visual foundations", file: "documentation/foundations/grid-and-space.md", description: "The quiet 12-column grid, whitespace as the first material, the reading measure, breakpoints and the radius language." },
  { id: "icons", title: "Icons", group: "Visual foundations", file: "documentation/foundations/icons.md", description: "Lucide line icons only: sizes, stroke, usage rules, and what is not an icon." },
  { id: "layout", title: "Layout & presentation", group: "Visual foundations", file: "documentation/foundations/layout.md", description: "Composition principles, page anatomy, layout patterns, and rules for decks, documents and print." },
  { id: "userflow", title: "Userflow", group: "Visual foundations", file: "documentation/foundations/userflow.md", description: "Entrance → orientation → action → feedback → exit: states, forms, navigation and threshold moments." },
  { id: "motion", title: "Motion", group: "Visual foundations", file: "documentation/foundations/motion.md", description: "Fast, precise, quiet: duration tokens, easings and an open signature vocabulary — Rule draw, Block reveal, Step-in, Wipe reveal." },
  { id: "interaction", title: "Interaction", group: "Visual foundations", file: "documentation/foundations/interaction.md", description: "Five states, buttons, inputs, callouts, overlays and the interaction checklist." },
  { id: "identity", title: "Identity & marks", group: "Visual foundations", file: "documentation/foundations/identity.md", description: "Marks are written, not drawn: a 4 × 4 grid, fixed Signal square, three-letter notation, the Mark designer and six wordmark pairings." },
  { id: "performance", title: "Performance", group: "Visual foundations", file: "documentation/foundations/performance.md", description: "Practical Core Web Vitals budgets, font and asset loading, and the cost direction for blur, grain and motion." },

  { id: "agents", title: "AI contract", group: "System", file: "AGENTS.md", description: "AGENTS.md — the normative contract, playbooks and definition of done for AI agents." },
  { id: "adr-0019", title: "Decision 0019", group: "System", file: "documentation/decisions/0019-overlay-surface-anchored-popups-and-dense-pickers.md", description: "v0.19 dedicated --surface-overlay token darker than raised cards in dark mode, anchored popups matching trigger width and edge, dense 36px picker grids and a unified date + time control — amends 0018 and 0012." },
  { id: "adr-0018", title: "Decision 0018", group: "System", file: "documentation/decisions/0018-measured-stable-space-informative-thresholds-and-studio-workflow.md", description: "v0.18 measured longest-state stable space at 320/390/1440, informative threshold copy, chrome-language validation, Base UI semantics matched to settings, Studio workflow pass (grouped rail, record headers, alt-first images, named roles, account-bound notifications) and the 150-subscriber newsletter check — amends 0017 and 0010, amended by 0019." },
  { id: "adr-0017", title: "Decision 0017", group: "System", file: "documentation/decisions/0017-studio-and-oliumbi-marks-and-apps-adoption.md", description: "v0.17 studio.oliumbi and oliumbi draft marks with notation, pairings and SVGs; Studio adopts the dark semantic tokens through Tailwind v4 @theme inline and one Signal-built atmosphere (dark-only); oliumbi.ch becomes the root site in both modes — amends 0016 and 0009, amended by 0018." },
  { id: "adr-0016", title: "Decision 0016", group: "System", file: "documentation/decisions/0016-marks-catalogue-pending-identities-and-exports.md", description: "v0.16 marks catalogue: canonical identity/marks.json for all family identities including pending studio.oliumbi and oliumbi, zero-dependency export script/formats and single-source verification — amends 0004, 0006 and 0012, amended by 0017." },
  { id: "adr-0015", title: "Decision 0015", group: "System", file: "documentation/decisions/0015-module-cover-and-topic-led-quiz-overview.md", description: "v0.15 study hub cleanup: larger contained cover without intro, quiet section titles, quiz cards with counts and topic lists instead of question styles, cheatsheet card without generic copy and larger quiz answer indicators — amends 0009 and 0012–0014." },
  { id: "adr-0014", title: "Decision 0014", group: "System", file: "documentation/decisions/0014-breadcrumb-header-and-page-local-actions.md", description: "v0.14 reference header: stable 64px single-row breadcrumb navigation, no tabs or header actions, page-local cheatsheet print action, stable header geometry across routes — amends 0009 and 0011–0013, amended by 0015." },
  { id: "adr-0013", title: "Decision 0013", group: "System", file: "documentation/decisions/0013-reading-measure-global-header-and-first-class-feedback.md", description: "v0.13 review pass: 38rem reading measure, one global header with module tabs, always-visible on-page contents, lifted code blocks, structured Context overview, first-class quiz result callouts and instant home hover — amends 0009–0012, amended by 0014." },
  { id: "adr-0012", title: "Decision 0012", group: "System", file: "documentation/decisions/0012-open-questions-resolved-fhnw-refinement-and-mark.md", description: "Open questions resolved, fhnw hub/navigation/quiz/cheatsheet refinement and the new fhnw.oliumbi mark — amends 0011, 0010 and 0006, amended by 0013." },
  { id: "adr-0011", title: "Decision 0011", group: "System", file: "documentation/decisions/0011-review-fixes-tokens-language-and-verification.md", description: "v0.11 review pass: control boundary and inverse focus tokens, rem reading measure, English chrome vs content language, motion and mark designer corrections, verification layer — amends 0009 and 0010, amended by 0012." },
  { id: "adr-0010", title: "Decision 0010", group: "System", file: "documentation/decisions/0010-base-layer-screens-stable-docks-and-motion-vocabulary.md", description: "Base-layer task screens, full-width grids, stable action docks, module index and atmosphere cover, global scrollbars, open motion vocabulary — amends 0009, amended by 0011, 0012 and 0018." },
  { id: "adr-0009", title: "Decision 0009", group: "System", file: "documentation/decisions/0009-product-components-dark-products-and-study-flow.md", description: "Product components, task headers, workflow-weighted navigation, dark-only products, quiz workspace and efficiency-first cheatsheet artifacts — amends 0007, amended by 0010, 0011 and 0017." },
  { id: "adr-0008", title: "Decision 0008", group: "System", file: "documentation/decisions/0008-mark-designer-surface-overlay-and-corner-documentation.md", description: "One connected mark-designer surface, toggleable grid overlay, invisible valid feedback, first-class notation input, bar presets, corner token documentation — amends 0007." },
  { id: "adr-0007", title: "Decision 0007", group: "System", file: "documentation/decisions/0007-mark-designer-workspace-and-fhnw-field-test.md", description: "Full-viewport Mark designer workspace, the fhnw field test, print paper mode, assessment/search/print patterns and localization — amended by 0008 and 0009." },
  { id: "adr-0006", title: "Decision 0006", group: "System", file: "documentation/decisions/0006-notation-v2-mark-designer-documentation-rework-and-icons.md", description: "Notation v2, mark designer, documentation rework, Lucide icons, taste, naming and stable states — amended by 0007 and 0008." },
  { id: "adr-0005", title: "Decision 0005", group: "System", file: "documentation/decisions/0005-gutters-and-docs-navigation.md", description: "Mark grid gutters, the documentation navigation redesign and editorial chrome — amended by 0006." },
  { id: "adr-0004", title: "Decision 0004", group: "System", file: "documentation/decisions/0004-grid-notation-color-tiles-wordmark-voices.md", description: "4 × 4 mark notation, color tiles, wordmark pairings, scrollbars and flow — amended by 0005." },
  { id: "adr-0003", title: "Decision 0003", group: "System", file: "documentation/decisions/0003-atmosphere-kit-and-bolder-surface.md", description: "Atmosphere as token and the bolder surface — amended by 0004." },
  { id: "adr-0002", title: "Decision 0002", group: "System", file: "documentation/decisions/0002-language-identity-and-derivation.md", description: "Language, identity and token derivation — amended by 0003." },
  { id: "adr-0001", title: "Decision 0001", group: "System", file: "documentation/decisions/0001-foundation.md", description: "The v0.1 foundation, kept as the historical record and amended by 0002." },
];

export const DOC_BY_ID = new Map(DOCS.map((doc) => [doc.id, doc]));
export const DOC_BY_FILE = new Map(DOCS.map((doc) => [doc.file, doc]));
export const DOC_NUMBER = new Map(DOCS.map((doc, index) => [doc.id, String(index + 1).padStart(2, "0")]));
export const DOC_TOTAL = String(DOCS.length).padStart(2, "0");

export function groupDocs(docs = DOCS) {
  const groups = [];
  for (const doc of docs) {
    const last = groups[groups.length - 1];
    if (last && last.name === doc.group) last.docs.push(doc);
    else groups.push({ name: doc.group, docs: [doc] });
  }
  return groups;
}
