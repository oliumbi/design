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
  assert.equal(resolveRepoPath("../vocabulary.md", "documentation/foundations/color.md"), "documentation/vocabulary.md");
  assert.equal(resolveRepoPath("../../README.md", "documentation/foundations/color.md"), "README.md");
  assert.equal(resolveRepoPath("grid-and-space.md#spans", "documentation/foundations/layout.md"), "documentation/foundations/grid-and-space.md");
  assert.equal(resolveRepoPath("../../identity/kit/sqr.svg", "documentation/foundations/identity.md"), "identity/kit/sqr.svg");
  assert.equal(resolveRepoPath("documentation/decisions/0011-review-fixes-tokens-language-and-verification.md", "README.md"), "documentation/decisions/0011-review-fixes-tokens-language-and-verification.md");
  assert.equal(resolveRepoPath("tokens/", "README.md"), "tokens/");
  assert.equal(resolveRepoPath("../../documentation/foundations/color.md", "documentation/decisions/0009-product-components-dark-products-and-study-flow.md"), "documentation/foundations/color.md");
  // Malformed encoding falls back to a cleaned path rather than throwing.
  assert.equal(resolveRepoPath("%E0%A4%A.md", "README.md"), "%E0%A4%A.md");
});

test("isExternalHref detects external schemes only", () => {
  assert.equal(isExternalHref("https://example.com"), true);
  assert.equal(isExternalHref("mailto:a@b.c"), true);
  assert.equal(isExternalHref("../documentation/x.md"), false);
  assert.equal(isExternalHref("#/docs/color"), false);
});
