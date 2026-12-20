# 0018 · Measured stable space, informative thresholds and the Studio workflow pass

- **Status:** Accepted
- **Date:** 2026-12-20
- **Amends:** [0017](0017-studio-and-oliumbi-marks-and-apps-adoption.md), [0010](0010-base-layer-screens-stable-docks-and-motion-vocabulary.md)
- **Supersedes:** —

## Context

A Studio feedback pass found that adopting the visual tokens was not enough.
The login title and description repeated a generic welcome instead of saying
what Studio is and how access works; a failed sign-in pushed the form layout
down; the navigation mirrored the old information architecture and did not
scale to how editors work ("images and alt text are cumbersome; editing content
is the main purpose"); permissions and notifications were not connected to
people; and the newsletter flow had only been proven on single records and
directly seeded batches. The underlying rules also left space for these
mistakes: "reserve space for errors" did not say to measure the longest state
at the narrowest width, validation copy was not tied to the chrome language, and
threshold copy had no "make it informative" rule.

## Decisions

1. **Informative threshold copy.** A threshold screen's title names what this
   is and its description says what the person can do here and how entry works
   (assigned by an administrator, invitation, open registration). Generic
   welcomes or slogans that only repeat the product name are not enough at the
   moment a person decides whether they are in the right place.
2. **Stable space is measured at the longest state and narrowest width.** The
   rule becomes: render the region in default, invalid and longest-content
   states at 320, 390 and 1440px; reserve the largest measured height; keep the
   slot invisible while empty. Worked example: Studio's sign-in error copy is
   100.4px tall at 320–1440, so its slot is 7rem (112px) and heading, inputs,
   submit and form height have 0px movement on failure. Field error/status lines
   reserve 1.25rem; Alerts reserve a 60px minimum; forms whose feedback carries
   wrapping copy and an action reserve their measured rail height. Reserve space
   is invisible while empty — no empty bordered boxes, no permanent "No errors."
3. **Validation speaks the chrome language.** Never show the browser's native
   `validationMessage`, which follows the browser UI language and leaks English
   into localized chrome. Strip native constraint attributes and own the
   messages in the same validation pass as cross-field rules (password policy,
   matching confirmation); errors say what happened and what to do next.
4. **Binary settings are switches; structured input uses the fitting primitive.**
   Adopting Base UI properly means matching semantics: switches for on/off
   settings (visibility, published, account active, roles, notification
   channels), NumberField for numeric values, Toolbar (one tab stop, arrow keys,
   `preserveFocus`, per-command tooltip) for editor commands, Collapsible for
   quiet secondary help, Toggle for filter chips, Fieldset for grouped form
   fields, and Field/Form validation for German messages. Base UI remains fit;
   the only friction (native validation locale) is solved at the leaf layer.
5. **Studio's workflow reference pattern.** The v0.17 visual adoption is
   completed as a documented workflow:
   - one fixed rail with the site switcher, six workflow groups (**Inhalte**,
     **Angebot**, **Verein**, **Spenden**, **Kommunikation**, **Medien**),
     administrator sections and a fixed account footer; top bar carries only
     context and the account inbox bell; mobile drawer mirrors the rail;
   - lists own the create action; opening/creating a record gives it a
     `RecordHeader` (back control + actual record title); lists, records and
     forms define loading skeletons, empty states, retry errors and missing
     states;
   - record editing is image-first: one canonical alt text on the image asset
     (≤ 300 chars), searchable and editable inline in the library, collected in
     the upload dialog, editable beside the preview in content forms, and
     exposed to public sites through a bounded public metadata lookup with
     record-title fallback; gallery entries keep their per-use alt text in the
     existing description field;
   - accounts use a named role catalog (**Administrator**, **Redaktion
     \<site\>**) instead of raw permission checkboxes; notifications are
     account-bound with per-event Studio/email preferences (default on),
     transactional dispatch to enabled accounts with site access, and a
     per-account inbox with unread count, read state and deep links;
   - the sign-in form and the newsletter audience (150-address lifecycle across
     two campaigns plus batch/boundary/concurrency suites) are treated as
     verification examples.
6. **oliumbi.ch root index carries meaning.** Destination rows add a short
   description beside title/domain, and the root page gains canonical and
   `og:url` metadata. It stays a static English root page; real personal
   content is later work.
7. **Version & registry.** Version **v0.18**; the documentation registry gains
   this record (**36 documents**). This record amends 0017 (Studio workflow
   depth and German validation) and 0010 (measured stable space and informative
   threshold copy).

## Consequences

- Designers and agents have a measurable stability rule: measure at 320/390/
  1440, reserve the longest state, keep the slot invisible while empty. The
  Studio login is the worked example with measured zero shift.
- Error copy stays in the product's chrome language regardless of the user's
  browser language, including cross-field rules.
- A good-looking Studio is not enough without workflow coherence; the
  navigation, record headers, states, image/alt editing, permissions,
  notifications and newsletter testing are now part of the written contract.
- The rules stay product-agnostic; Studio's concrete component inventory lives
  with the app (`web/sites/studio/DESIGN.md`), while the contract describes the
  patterns.
- Base UI adoption and the Tailwind v4 token mapping remain the app adapter
  answer; no stack replacement is required.

## Open questions

- **Apps adapter** — partially resolved: Studio's v0.18 pass applies the tokens,
  leaves, grouped rail, record headers, measured state slots and Base UI
  validation; there is still no shared app component package. Review before
  generalizing across other apps surfaces.
- **Atmosphere in real screens** — first real pass on Studio's login and site
  cover plus the oliumbi.ch cover plus the 2026-12 responsive audit; revisit
  pool positions, grain strength and large-panel cost against real devices.
- **Notation tooling** — deferred: a shared parser and editor package so code,
  documentation and print use one implementation of the notation.
- **Automated layout-shift guard** — reserves are measured manually with a
  Playwright probe today; wire a reusable probe into app verification so every
  error/status state keeps a zero-shift guard.
