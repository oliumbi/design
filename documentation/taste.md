# Taste — Dos & Don'ts

This document distills the taste behind `design.oliumbi` from the feedback that shaped it. When a rule elsewhere is ambiguous, or when you need to explain *why* something feels off, start here.

The short version: **calm, exact, generous, quietly playful.** Swiss structure, Bauhaus geometry, editorial typography, and a single signal orange — with enough breath and personality that it never feels like a template.

## Character

| Do | Don't |
|---|---|
| Be calm, exact and confident. Show one strong idea per view. | Try to impress with many ideas at once. |
| Let whitespace, scale and alignment carry the composition. | Fill every gap because it looks empty. |
| Feel designed, authored, deliberate. | Feel like a default UI kit with a theme pasted on. |
| Keep the system legible to a person and an AI with the same words. | Hide decisions in taste that is nowhere written down. |

## Space & composition

| Do | Don't |
|---|---|
| Give everything negative breathing space — margins, gutters, section rhythm (`--space-section`). | Cramp lists, cards or navigation; pack rows edge to edge. |
| Let the grid align and order the content invisibly (**quiet grid**). | Draw the grid on the surface unless it is content or an inspection tool. |
| Use generous gutters between coordinates, shapes and panels. | Let shapes touch when they are separate ideas. |
| Compose with clear spans (8/4, 7/5, 6/6, 4/4/4) and deliberate empty columns. | Stretch a sentence across the full width to fill a row. |
| Use one bold device per view (atmosphere field, inverse block, oversized display, large Signal block). | Stack bold devices until nothing is bold. |
| Let a full-width inverse block or atmosphere cover mark a threshold. | Repeat the same card / border pattern for every section. |

## Color & atmosphere

| Do | Don't |
|---|---|
| Keep 95% monochrome; let Signal orange mark the one thing that matters. | Use color decoratively, or introduce a second accent hue. |
| Show colors as flat, borderless, self-labelled fields (large tiles, blocks, panels). | Nest swatch chips inside tinted cards with stiff borders — it looks cheap and amateur. |
| Derive every color from the roots (`--ink`, `--paper`, `--signal`) in OKLCH. | Add fixed hex values, presets or exceptions outside the tokens. |
| Use the one Signal-built atmosphere field at threshold moments, covers and logins. | Use gradients as default chrome, behind body copy, on controls, or animate them. |
| Let Signal be Signal — bold, confident orange with ink text. | Put white on Signal, or tint the orange into something timid. |
| Use status color only when clarity demands it, with glyph + label + words. | Use success/warning/danger as decoration. |

## Typography & language

| Do | Don't |
|---|---|
| Use bold, simple fonts at large sizes with tight tracking and air around them. | Use display type at medium sizes or whisper-thin weights. |
| Pair serif with mono for editorial moments (essays, quotes, document covers). | Put serif in product chrome, buttons or dense UI. |
| Make the hierarchy obvious: big section title → clear subsection marker → calm body text. | Let subsection headings and body text blur together in size, weight and spacing. |
| Use mono for metadata, labels, indices and code — short, uppercase, tracked. | Write sentences in uppercase or letter-space lowercase display type. |
| Say it in fewer, exact words; one concept, one word. | Use hype, filler, jokes, exclamation marks or synonyms for the same concept. |
| Make threshold copy earn its place: say what this is and how entry or access works (assigned, invited, open). | Repeat a generic welcome or slogan on a login, onboarding or cover threshold. |
| Name important things fully and carefully: **Documentation**, never "Docs"; navigation, not "nav"; button, not "btn". | Casually abbreviate meaningful words — shortcuts make a system feel careless. |
| Let the wordmark mix two voices — it represents the system's typography. | Use the same family twice in a wordmark, or uppercase `.oliumbi`. |
| Run UI chrome in one language (English for design.oliumbi and fhnw) with `<html lang="en">`, and tag content regions in their own language (`lang="de"`); keep module/exam content in its language, technical terms and code exact. | Mix two chrome languages, half-translate labels, or translate exam content into the chrome language. |

## Shape, geometry & marks

| Do | Don't |
|---|---|
| Keep structure square; add a little rounding where the hand touches (4px controls, 8px standalone panels). | Round everything into pills or large-radius blobs. |
| Use hairlines, rules, solid blocks and inversion for depth. | Use shadows, glows, glass or glossy effects. |
| Compose logos from simple geometric commands (`sqr`, `tri`, `arc`) on the 4 × 4 grid. | Draw one-off logo shapes or mirror well-known logos, letters or checks. |
| Keep one consistent Signal square in every mark, drawn last, always clear of single cells. | Move, recolor, resize or remove the Signal square. |
| Stretch, connect and tuck shapes deliberately (stretched `sqr`, ranges, `tri`/`arc`). | Let shapes collide, touch or crowd the tile. |
| Keep marks abstract, geometric and legible at 16px. | Use literal symbols, pictorial icons or intricate detail. |

## Interaction & motion

| Do | Don't |
|---|---|
| Make feedback instant and precise: 90–140ms states, crisp `--ease-out` reveals. | Use bounce, spring, parallax, scale-on-hover or long intros. |
| Keep content visible at frame 0 and replay specimens only on an explicit Replay click; keep timeline/state ticks transform/background only. | Hide hero or body content behind load animations or raw delays, autoplay on hover/scroll, fake a hover-only button, or animate tick width/height. |
| Use `--line-control` for control boundaries and `--focus-inverse` for focus inside inverse blocks. | Use translucent lines as control borders or put `--focus` on paper/ink inverse surfaces. |
| Use the signature vocabulary — **Rule draw**, **Block reveal**, **Step-in**, **Wipe reveal** — with restraint; add a named, documented move when it clarifies a state change. | Animate everything that appears, stack moves on one element, or animate gradients and noise. |
| Use inversion for hover and emphasis; it is the only depth effect. | Add elevation to fake depth. |
| Keep changing states in place: measure the longest error, validation, readout, counter and status label at 320/390/1440 and reserve that space before it appears. | Let error messages, invalid input or a slider preview push content around — layout shift breaks calm. |
| Keep floating overlays quieter than cards (`--surface-overlay` in dark mode) and anchor menus/selects to their trigger's width and edge. | Let menus glow lighter than the page, overhang their trigger or drift sideways; make pickers oversized or pad them unevenly. |
| Prefer playful, discoverable interactions where they add clarity: the mark designer tab, the generator, the document timeline, the wordmark that changes voice. | Settle for generic repeated patterns (e.g. the same prev/next cards as every documentation site). |
| Make controls feel responsive and accessible (focus-visible, reduced motion, keyboard). | Remove focus outlines or animate focus rings. |

## Navigation & documentation

| Do | Don't |
|---|---|
| Make breadcrumbs real links that show where you are and actually work. | Show decorative "breadcrumbs" that don't navigate. |
| Give navigation room: clear group headings, counts, comfortable rows, a visible active marker. | Cramp links in tiny rows; let active and inactive items blur together. |
| Give the documentation index a designed cover — an atmosphere field, a display line, a clear index. | Make the documentation landing a plain list of links. |
| Use the timeline slider for document-to-document travel at the end of a doc. | Repeat boilerplate prev/next boxes for every document. |
| Let Markdown be the source and design the chrome around it: masthead, numbered sections, index numerals. | Rewrite the content into hand-crafted HTML pages that drift from the source. |
| Keep reading surfaces calm and generous — wide spacing, clear hierarchy, numbered chapters. | Let chrome elements distract from the text while reading. |

## Icons

| Do | Don't |
|---|---|
| Use **Lucide** line icons (24-grid, stroke 2, currentColor) at 14–16px inside labels/controls and 20px standalone. | Mix icon sets or draw custom exception icons. |
| Keep status glyphs as the system's own geometric shapes (circle, triangle, square). | Use Lucide icons as status shapes. |
| Pair an icon with a label; give icon-only buttons an accessible name and tooltip. | Use filled, multicolor or decorative icon illustrations. |

## Learning & print

| Do | Don't |
|---|---|
| Give study content room: large display hero, quiet hairline panels, numbered chapters, clear reading measure, tables that scroll inside themselves. | Turn every section into a shadowed card, or let tables and formulas blow out the layout. |
| Keep answer selection neutral and reserve Signal for the next action; mark correctness with glyph + label + words. | Use Signal for multi-select options, or color correct/wrong answers without a glyph and label. |
| Make utility controls obvious and calm: copy code is always visible, 44px, Lucide icon with a spoken label and fixed footprint. | Hide essential controls behind hover or opacity 0, or let their labels shift the layout. |
| Treat lifecycle labels as quiet metadata; reserve status colors for real outcomes and errors. | Dress every progress state as a colored pill. |
| Print on paper mode, with dedicated A4 artifacts where exam rules demand black/white and a mandated font — scoped to the sheet. | Print light-on-dark tokens, duplicate print hex in chrome, or let overflow warnings push pages around. |
| Run chrome as one language (English for design.oliumbi and fhnw) and write copy that reads naturally in that language; keep content in its exam language and source terms exact. | Leak developer hints ("Läuft der Dev-Server?") or half-translate interface labels or translate content away from its exam language. |

## Tools & workspaces

| Do | Don't |
|---|---|
| Compose a tool as one connected surface: one background, one outer border, hairline dividers between bar, stage, inspector and reference. | Stack separate panels/cards with different backgrounds and elevations inside one tool. |
| Make the main input first-class: large, borderless inside the surface, filling its share of the workspace. | Shrink the primary input into a small boxed form field below a dominant preview. |
| Put mode and preset switches in the workspace bar next to related controls. | Park presets at the bottom of a form as an afterthought. |
| Make inspection overlays (grid outlines, guides) toggleable so the clean artifact is one click away. | Bake guides permanently into previews with no way to hide them. |
| Reserve error space invisibly; show only real errors, never a permanent "No errors" box. | Display empty validation callouts or success chrome that stays visible when everything is fine. |
| Explain notation tokens where they are used — full words plus a visual map (for example `!tl` top-left, `!tr` top-right, `!bl` bottom-left, `!br` bottom-right). | Assume three-letter corner tokens explain themselves. |
| Make every cell state truthful: free adds, single removes, covered-by-another-shape announces without editing; 4 × 4 cells are ≥44px targets, Copy is blocked on parse errors, notation survives reload/share. | Label covered cells as pressed toggles, shrink hit targets below 44px, copy partial SVG, or lose the mark on reload. |

## Fit the product

| Do | Don't |
|---|---|
| Design purpose-built components from semantic tokens when a workflow has no honest analog in documentation or CRUD (module index, study reader, quiz workspace, cheatsheet artifact); document the local component in the product ADR/readme. | Force every screen into the same hero, card or documentation anatomy. |
| Give task screens compact headers so the task sits in the first viewport; reserve display type for reading and cover moments. | Put a showpiece masthead above a quiz, picker or working tool. |
| Order navigation by the workflow and give sections unequal priority (summaries primary, practice contextual, reference quiet). | Give every content layer equal weight in one flat sidebar. |
| Commit a focused personal product to **always dark** deliberately: fixed dark tokens, no switch, no light branches. | Ship a fake theme switch or half-maintained light mode nobody uses. |
| Run product chrome in one language — English for design.oliumbi and fhnw — with `<html lang="en">`; keep module/exam content in its language (German by default, even when source material is English) and tag content regions with `lang`. | Half-translate chrome labels, mix two chrome languages, or translate source content away from its exam language. |
| Build task screens on the base layer: space, weight and hairlines carry structure; raised surfaces only for true overlays or standalone cards. | Wrap rows, options, feedback or code in tinted cards and nested boxes. |
| Span task workspaces across available width and fill the desktop viewport; anchor the primary step action in a stable action bar (fhnw: top bar, fixed footprint, sticky on mobile) so it never jumps, resizes or scrolls away while content scrolls below. | Leave half the desktop empty, jump or resize the primary button on state change, or let it disappear while reading feedback. |
| Let the module index use width and rhythm (full-width inset rows, large titles, mono counts, inversion hover); give the module hub one contained static atmosphere panel, different elements for summaries, quizzes and cheatsheet, and one consistent module strip on module pages. | Compress modules into cramped tile cards, run atmosphere full-bleed when a contained panel fits, put atmosphere behind every screen, style every hub content type as the same list, or let navigation destinations change between pages. |
| Visualize data with monochrome series plus at most one Signal-highlighted series or key point; treat imagery with ink/paper duotone or halftone. | Add rainbow chart palettes or glossy full-color stock imagery. |
| Keep disabled filled actions readable: demote a disabled Signal button to a neutral, legible state at full opacity. | Fade a Signal fill to muddy low-contrast text. |
| Let quizzes jump to and review any question, shuffle choice options while remapping answers, open sources in a new tab and keep post-answer states readable. | Force a linear locked quiz, leave answers in authored order, or navigate away from unfinished work. |
| Treat cheatsheets as efficiency-first print artifacts: dense typography, owned margins, page counter, monochrome; only intended artifacts are printed. | Apply screen spacing, cards or design-token rituals to paper, or print every screen. |

## Craft & finish

| Do | Don't |
|---|---|
| Style every detail with the same care: scrollbars, focus rings, empty states, loading labels, editor feedback, copy buttons. | Leave browser-default controls, raw colors or unstyled scrollbars in the experience. |
| Keep one global token-built scrollbar: same track, thumb and width on the page and every scrolling pane. | Override a sidebar or pane with `thin`/custom scrollbar styles so it disagrees with the page. |
| Design each state at its longest and narrowest before it appears (error messages at 320px, long titles, copied labels); let validation copy speak the chrome language, never the browser's. | Measure only the happy path or desktop width, let the layout jump when real content or errors arrive, or leak browser-native validation messages into localized chrome. |
| Use real states: hover, active, focus-visible, disabled, pending, error, success. | Fake interactivity with static pictures of controls. |
| Let empty space and small details do the work (a mono index, a hairline, a square). | Over-decorate with badges, dividers and chrome. |
| Check both modes (or the deliberate dark-only mode), reduced motion, keyboard, 320px width. | Ship only the desktop dark-mode happy path; fake a light mode for a dark-only product. |
| Respect performance budgets — LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at p75 — keep fonts self-hosted/swap and blur/grain static and bounded. | Delay LCP with entrance animations, preload every face, or blur/animate huge scenery fields. |

## System & process

| Do | Don't |
|---|---|
| Keep tokens few: three color roots, everything else derived (OKLCH). | Add raw values, one-off colors or hand-tuned exceptions. |
| Record real decisions in ADRs; update tokens, documentation and site in one change. | Change the site without the documentation, or the documentation without the tokens. |
| Use open-source foundations that fit (Geist, Newsreader, Lucide, marked, OKLCH). | Reinvent standard tooling or copy another system's identity. |
| Extract feedback into rules — taste that stays written down. | Treat feedback as one-off tweaks that drift back later. |

## Red-flag words

If you catch yourself describing work with any of these, pause and re-read this page:

**cheap · amateur · stiff · cramped · touching · crowded · boring · generic · unclear · monotonous · doesn't work · looks like everything else**

Those are exactly the notes this system was built to prevent.
