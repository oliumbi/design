import test from "node:test";
import assert from "node:assert/strict";
import { escapeHtml, slugify, safeDecodeUriComponent, resolveRepoPath, isExternalHref } from "../../site/js/text.js";

test("escapeHtml escapes the five HTML-sensitive characters", () => {
  assert.equal(escapeHtml(`<a href="x" data-y='z'>&`), "&lt;a href=&quot;x&quot; data-y=&#39;z&#39;&gt;&amp;");
  assert.equal(escapeHtml("plain"), "plain");
  assert.equal(escapeHtml(""), "");
});

test("slugify matches heading and group anchors", () => {
  assert.equal(slugify("Grid & Space"), "grid-space");
  assert.equal(slugify("04 / Motion"), "04-motion");
  assert.equal(slugify("  --Leading   spaces--  "), "leading-spaces");
  assert.equal(slugify("Éclair"), "clair");
  assert.equal(slugify("!!!"), "");
});

test("safeDecodeUriComponent returns null instead of throwing", () => {
  assert.equal(safeDecodeUriComponent("color"), "color");
  assert.equal(safeDecodeUriComponent("hello%20world"), "hello world");
  assert.equal(safeDecodeUriComponent("%"), null);
  assert.equal(safeDecodeUriComponent("%E0%A4%A"), null);
});

test("resolveRepoPath resolves relative Markdown links from a document's path", () => {
  assert.equal(resolveRepoPath("../vocabulary.md", "docs/foundations/color.md"), "docs/vocabulary.md");
  assert.equal(resolveRepoPath("../../README.md", "docs/foundations/color.md"), "README.md");
  assert.equal(resolveRepoPath("grid-and-space.md#spans", "docs/foundations/layout.md"), "docs/foundations/grid-and-space.md");
  assert.equal(resolveRepoPath("../../identity/kit/sqr.svg", "docs/foundations/identity.md"), "identity/kit/sqr.svg");
  assert.equal(resolveRepoPath("docs/decisions/0011-review-fixes-tokens-language-and-verification.md", "README.md"), "docs/decisions/0011-review-fixes-tokens-language-and-verification.md");
  assert.equal(resolveRepoPath("tokens/", "README.md"), "tokens/");
  assert.equal(resolveRepoPath("../../docs/foundations/color.md", "docs/decisions/0009-product-components-dark-products-and-study-flow.md"), "docs/foundations/color.md");
  // Malformed encoding falls back to a cleaned path rather than throwing.
  assert.equal(resolveRepoPath("%E0%A4%A.md", "README.md"), "%E0%A4%A.md");
});

test("isExternalHref detects external schemes only", () => {
  assert.equal(isExternalHref("https://example.com"), true);
  assert.equal(isExternalHref("mailto:a@b.c"), true);
  assert.equal(isExternalHref("../docs/x.md"), false);
  assert.equal(isExternalHref("#/docs/color"), false);
});
