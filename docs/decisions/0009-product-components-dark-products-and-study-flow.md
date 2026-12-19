# 0009 · Product components, dark-only products, study flow & efficient print artifacts

> **Amended by [0010](0010-base-layer-screens-stable-docks-and-motion-vocabulary.md).** Task screens are base-layer first; the home picker becomes a typographic module index; the module hub carries one static atmosphere cover; the quiz workspace spans width/viewport with a stable action dock; scrollbars stay global; the motion vocabulary is open.
>
> **Amended by [0011](0011-review-fixes-tokens-language-and-verification.md).** Chrome/content language is tagged (`<html lang="en">` plus `lang` regions; English chrome around German content by default in fhnw); control boundaries use `--line-control`; disabled Signal actions demote to neutral; reading measure is `31rem`; surface small text uses `--fg-muted`; `tokens/base.json` is an internal manifest synced by checks.

- **Status:** Amended by [0010](0010-base-layer-screens-stable-docks-and-motion-vocabulary.md) and [0011](0011-review-fixes-tokens-language-and-verification.md)
- **Date:** 2026-12-18
- **Amends:** [0007 · Mark designer workspace, fhnw field test, print mode & content patterns](0007-mark-designer-workspace-and-fhnw-field-test.md)
- **Supersedes:** —

## Context

The v0.8 review of `fhnw.oliumbi` found that `design.oliumbi` had become a strong basic system but was being applied as if every product were documentation or a basic CRUD screen. The field-test adapter was tidy, yet the study product still failed its actual workflow:

- the home page sold the system architecture instead of opening a module;
- every page carried a documentation-style masthead and the quiz was pushed below the fold;
- search and global indexes existed even though the single learner never used them;
- lifecycle labels (`Scaffold`, `Draft`), build dates, raw paths and dev instructions leaked into learner chrome;
- a flat sidebar gave summaries, quizzes, cheatsheet, TOC and Agent context equal weight;
- the cheatsheet grid broke into the printed sheet too literally, and one landscape sheet silently needed a fourth column;
- quiz answers were never shuffled, there was no way back to an earlier question, source links left the quiz, and the disabled Signal button was unreadable;
- subtle text and borders failed contrast on raised surfaces.

The lesson is not "add more rules for fhnw". It is that the system must explicitly permit and guide **product-specific components and task-first flows**, while keeping its roots, tokens and foundations intact.

## Decisions

### 1. Product components are first-class

`design.oliumbi` supplies the roots, semantic tokens, type, space, shape, motion, accessibility and foundations. It is **not a universal page kit**. When a workflow has no honest analog in documentation or CRUD (a study picker, a quiz navigator, a cheatsheet artifact), design a **local product component** for that job:

- build it from semantic tokens and the foundations (contrast, focus, radii, motion, naming);
- give it the structure the task needs, even when that differs from editorial page anatomy;
- record it in the product's ADR/README and the system's vocabulary when the pattern is reusable;
- do not force a showpiece hero, documentation masthead, cards or a flat sidebar onto a task flow.

### 2. Task-mode headers & workflow navigation

Reading and cover surfaces may use editorial display type. Screens where the user is **doing** something use a compact **task header** so the task is visible in the first viewport. Home for a tool starts with its job, not an explanation of the tool.

Navigation reflects the workflow and gives sections unequal priority:

- **Module picker** (home): module tiles only; no hero, search, stats, lifecycle labels or dev copy.
- **Module hub**: three ordered sections — Summaries → Quizzes → Cheatsheet — plus one quiet `Agent context & sources` reference link.
- **Module strip + contextual sidebar**: `Summaries / Quizzes / Cheatsheet` tabs; the sidebar shows the summaries and a closed `On this page` TOC. On narrow screens the sidebar becomes a closed native `<details>` “Module contents” menu, never a 4,000px horizontal strip.
- **Summary reader**: compact title block, ≤ 68ch reading column, neutral blockquotes, keyboard-focusable table wrappers, identifiers kept whole, 44px Lucide code copy, compact pager.
- **Quiz workspace**: dedicated two-pane instrument (progress rail + question card), not a documentation page with a quiz box.
- **Cheatsheet artifact**: screen toolbar with a single Signal `Print / PDF`; the sheet itself is a print artifact.

Search, global quiz/cheatsheet indexes, lifecycle statuses and developer instructions are **not mandatory chrome**. A single-user study product may omit them entirely; missing content is added to the right layer rather than surfaced through a second navigation system.

### 3. Dark-only products

Dark is still the default and light remains a first-class opt-in. A product may deliberately commit to **always dark** when its context is single and focused (for example, a personal exam-prep workspace):

- fix `data-theme="dark"` and `color-scheme: dark`; consume the dark semantic tokens only;
- ship no theme switch, no storage, no pre-paint theme script and no light-mode branches;
- record the decision in the product ADR/README so it is a choice, not an omission;
- other products continue to support both modes with the same semantic names.

### 4. Chrome language vs. content language

A product may run its entire static chrome in the owner's system language while keeping content in its source language. For `fhnw.oliumbi`, chrome is **English** and summaries, quiz questions, explanations and cheatsheets stay **German**. Consistency rules:

- translate all chrome: navigation, buttons, labels, statuses, empty/error states, quiz type/feedback labels, cheatsheet toolbar/help, 404, accessibility names and titles;
- do not translate content layers or mandatory source terms/code;
- never mix two chrome languages, and never show internal metadata/preset names in either;
- tag languages explicitly: `<html lang="en">` for the English chrome, `lang="de"` (or the content's language) on content regions; content stays German by default even when a module's source material is English (see [0011](0011-review-fixes-tokens-language-and-verification.md)).

### 5. Quiz as a learning tool

The quiz is a primary workspace, not an explanation. Pattern:

- **Direct start** at question 1; no start screen, type chips or explanatory lead.
- **Question navigator** with one button per question (44px targets, status glyph + accessible label). The learner can jump to any question, revisit answered questions and review feedback.
- **Shuffled choices**: shuffle single/multiple-choice option display order per attempt while preserving and remapping the authored answer indices. True/false keeps Richtig/Falsch order; ordering items are shuffled.
- **Immediate feedback**: neutral selection before checking; post-answer options use status color + geometric glyph + label + text. State markers override the selected inverted fill (for example success/subtle background with success text) so text stays ≥ 4.5:1.
- **Source links open in a new tab** (`Read in summary`) so quiz state survives; never navigate the learner out of an unfinished quiz.
- **One Signal action per step**: `Check answer`, `Next question` / `View results`; `Retry wrong answers` on results only when wrong answers exist. Self-assessment uses neutral Default/Ghost actions.
- **Disabled filled actions stay readable**: a disabled Signal button demotes to a neutral surface/border/muted-text state (full opacity) instead of fading the accent to an unreadable brown. Other disabled controls may use 40% opacity.
- **Results**: percentage, score, bar, next step, restart/back; a review list links back to every question.
- **Focus**: prompt on navigation, feedback after checking, results heading on completion; prompt/feedback/results carry scroll margin below the fixed bar.
- **Accessible names and structure**: H1 on the page, H2 prompt, labelled progressbar, question groups; no focus loss on re-render.

### 6. Cheatsheets are efficiency-first print artifacts

Only cheatsheets are printed (unless a product explicitly designs another print surface). The sheet is not bound to screen design tokens or editorial spacing:

- screen toolbar/preview chrome uses semantic tokens; the **sheet** may use pure monochrome values and a mandated font inside its content boundary;
- density over screen ornament: compact headings/lists, small block padding, tight code line-height, page counter in the margin, absolute A4 page sizes, `@page` margin 0;
- presets own columns, font size, line height, gap, margin, optional font family and orientation; the sheet CSS applies all of them;
- enforce minimum font sizes required by an exam preset (for example SYSPR Courier New ≥ 10pt); never shrink below the rule — tighten spacing/content instead;
- **overflow detection** must catch vertical overflow *and* extra columns in multi-column/landscape sheets (Chromium creates extra columns to the right that are otherwise clipped); reserve the status band height so showing the warning never shifts the sheet stack;
- every sheet is keyboard-scrollable and the preview carries a short screen-only pan hint on narrow viewports.

### 7. Contrast pairs and surfaces

The system's contrast table covers `--fg-subtle on --bg` (4.78 dark). Measured on raised surfaces, `--fg-subtle` falls to **4.43:1** on `--surface` in dark mode. Rules:

- use `--fg-muted` for small text/labels on `--bg-subtle` and `--surface` in dark mode; keep `--fg-subtle` for text directly on `--bg`;
- translucent `--line` / `--line-strong` borders composite to only ~1.3–2.2:1 in both modes; they are dividers, not sufficient control boundaries. Interactive control borders/indicators on surfaces must use `--fg-muted` / `--fg-subtle` or another ≥ 3:1 composite; verify the actual composite, not the raw token name;
- disabled filled actions follow the readable neutral rule above;
- post-answer/status markers need contrast on the actual panel background, not only on the default surface.

### 8. Documentation corrections (why these failures were possible)

- **[taste.md](../taste.md):** new *Fit the product* table — task headers, purpose-built components, workflow-weighted navigation, dark-only commitment, chrome vs content language, readable disabled actions, shuffled/reviewable quizzes, efficiency-first print artifacts.
- **[layout.md](../foundations/layout.md):** new *Task shell* and *Study flow* patterns; anti-patterns for documentation mastheads on task screens and equal-weight flat sidebars.
- **[interaction.md](../foundations/interaction.md):** disabled filled actions stay readable; quiz/assessment rules for navigation, shuffling, review, new-tab sources, focus, selected-marker contrast.
- **[userflow.md](../foundations/userflow.md):** fhnw study flow rewritten to the actual workflow; notes on learner-first scope and dark-only chrome.
- **[color.md](../foundations/color.md):** surface contrast caveat and border composite warning.
- **[vocabulary.md](../vocabulary.md):** adds **Product component**, **Task header**, **Dark-only product**, **Question navigator**; sharpens **Print artifact** and **Assessment state**.
- **AGENTS.md:** playbooks, rules, Definition of Done and Never-do list updated (no forced documentation anatomy, no fake-dev chrome, no unreadable disabled Signal, no flat equal-weight study navigation).

### 9. Version & registry

- Version **v0.9**; documentation registry gains this record (**26 documents**).
- `fhnw.oliumbi` is the reference implementation of this record: home module picker, module hub, summary reader, quiz workspace, dense A4 artifact, always dark, English chrome around German content.

## Consequences

- `design.oliumbi` becomes a language with room for genuine product components instead of a single documentation template.
- `fhnw.oliumbi` becomes a study tool: one decision per screen, compact headers, workflow-weighted navigation, a real quiz workspace and a cheatsheet that fits and prints.
- Dark-only is an honest, documented product choice rather than a missing feature.
- Contrast rules now account for raised surfaces and composites, and overflow checks cover hidden extra columns.

## Open questions

- Shared quiz/navigator behavior as a portable primitive across products?
- Other dark-only products vs. dual-mode default — document per product until a second case exists.
- Print beyond cheatsheets (summary handouts, slides) still open.
- Data visualization palette and apps adapter remain open from earlier records.
