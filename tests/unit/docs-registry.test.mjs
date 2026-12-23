import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  DOCS,
  DOC_BY_ID,
  DOC_BY_FILE,
  DOC_NUMBER,
  DOC_TOTAL,
  groupDocs,
} from "../../site/js/docs-registry.js";
import { DOCUMENT_COUNT } from "../../site/js/design-tokens.js";
import {
  DOC_LOAD_ERROR_MESSAGE,
  DOC_INDEX_MALFORMED_MESSAGE,
  buildDocsNavHtml,
  renderDocErrorHtml,
  renderDocsIndexHtml,
  renderDocNotFoundHtml,
} from "../../site/js/docs.js";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
function walk(dir, out = []) {
  for (const entry of fs.readdirSync(path.join(repoRoot, dir), { withFileTypes: true })) {
    const rel = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) walk(rel, out);
    else if (rel.endsWith(".md")) out.push(rel);
  }
  return out;
}

test("registry registers every Markdown document exactly once", () => {
  const actual = new Set(["README.md", "AGENTS.md", ...walk("documentation").filter((file) => file !== "documentation/README.md" && !file.startsWith("documentation/work/"))]);
  const registered = new Set(DOCS.map((doc) => doc.file));
  assert.equal(DOCS.length, DOCUMENT_COUNT);
  assert.equal(DOCS.length, 37);
  assert.equal(DOC_TOTAL, "37");
  assert.equal(registered.size, DOCS.length, "duplicate file registrations");
  for (const file of actual) assert.ok(registered.has(file), `missing ${file}`);
  for (const file of registered) assert.ok(actual.has(file), `extra ${file}`);
});

test("registry ids and files are unique and lookups work", () => {
  assert.equal(DOC_BY_ID.size, DOCS.length);
  assert.equal(DOC_BY_FILE.size, DOCS.length);
  assert.equal(DOC_BY_ID.get("color").file, "documentation/foundations/color.md");
  assert.equal(DOC_BY_ID.get("agents").file, "AGENTS.md");
  assert.equal(DOC_BY_ID.get("adr-0019").file, "documentation/decisions/0019-overlay-surface-anchored-popups-and-dense-pickers.md");
  assert.equal(DOC_BY_ID.get("adr-0018").file, "documentation/decisions/0018-measured-stable-space-informative-thresholds-and-studio-workflow.md");
  assert.equal(DOC_BY_ID.get("adr-0017").file, "documentation/decisions/0017-studio-and-oliumbi-marks-and-apps-adoption.md");
  assert.equal(DOC_BY_ID.get("adr-0016").file, "documentation/decisions/0016-marks-catalogue-pending-identities-and-exports.md");
  assert.equal(DOC_BY_ID.get("adr-0015").file, "documentation/decisions/0015-module-cover-and-topic-led-quiz-overview.md");
  assert.equal(DOC_BY_ID.get("adr-0014").file, "documentation/decisions/0014-breadcrumb-header-and-page-local-actions.md");
  assert.equal(DOC_BY_ID.get("adr-0013").file, "documentation/decisions/0013-reading-measure-global-header-and-first-class-feedback.md");
  assert.equal(DOC_BY_ID.get("adr-0012").file, "documentation/decisions/0012-open-questions-resolved-fhnw-refinement-and-mark.md");
  assert.equal(DOC_BY_ID.get("adr-0011").file, "documentation/decisions/0011-review-fixes-tokens-language-and-verification.md");
  assert.equal(DOC_BY_ID.get("performance").file, "documentation/foundations/performance.md");
  assert.equal(DOC_NUMBER.get(DOCS[0].id), "01");
  assert.equal(DOC_NUMBER.get(DOCS[DOCS.length - 1].id), "37");
});

test("registry groups are contiguous and cover requested groups", () => {
  const groups = groupDocs();
  assert.deepEqual(groups.map((group) => group.name), ["Start", "Language", "Visual foundations", "System"]);
  assert.equal(groups.reduce((total, group) => total + group.docs.length, 0), DOCS.length);
  assert.equal(new Set(groups.map((group) => group.name)).size, groups.length, "a group name repeats non-contiguously");
  const system = groups.find((group) => group.name === "System");
  assert.equal(system.docs[0].id, "agents");
  assert.equal(system.docs[1].id, "adr-0019");
  assert.equal(system.docs[2].id, "adr-0018");
  assert.equal(system.docs[3].id, "adr-0017");
  assert.equal(system.docs[4].id, "adr-0016");
  assert.equal(system.docs[5].id, "adr-0015");
  assert.equal(system.docs[6].id, "adr-0014");
  assert.equal(system.docs[7].id, "adr-0013");
  assert.equal(system.docs[8].id, "adr-0012");
  assert.equal(system.docs[9].id, "adr-0011");
  assert.equal(system.docs[system.docs.length - 1].id, "adr-0001");
});

test("navigation HTML covers every document and index", () => {
  const { sidebar, mobile } = buildDocsNavHtml();
  for (const doc of DOCS) {
    assert.ok(sidebar.includes(`href="#/docs/${doc.id}"`), `sidebar missing ${doc.id}`);
    assert.ok(mobile.includes(`href="#/docs/${doc.id}"`), `mobile missing ${doc.id}`);
  }
  assert.ok(sidebar.includes('data-doc-link="index"'));
  assert.ok(mobile.includes('data-doc-link="index"'));
  assert.ok(!/Docs</.test(sidebar));
});

test("docs error copy is user-facing, says what happened and what to do next, and leaks no developer command", () => {
  assert.match(DOC_LOAD_ERROR_MESSAGE, /^Could not load the document\. Make sure the repository is served over HTTP and try again\.$/);
  const html = renderDocErrorHtml(DOC_BY_ID.get("color"));
  assert.ok(html.includes("Could not load the document"));
  assert.ok(html.includes("Make sure the repository is served over HTTP and try again."));
  assert.ok(html.includes("Try again"));
  assert.ok(html.includes('data-retry-doc="color"'));
  assert.ok(!/npx serve/i.test(html));
  assert.ok(html.includes('tabindex="-1"'));
  assert.ok(html.includes('role="alert"'));
});

test("docs index renders 37 documents and a friendly malformed-address notice without a live article", () => {
  const html = renderDocsIndexHtml({ isMalformed: false });
  assert.ok(html.includes("37 documents"));
  assert.ok(html.includes('id="docs-cover-title"'));
  assert.equal((html.match(/class="docs-index-link"/g) || []).length, DOCS.length);
  assert.ok(!html.includes("doc-notice"));
  const malformed = renderDocsIndexHtml({ isMalformed: true });
  assert.ok(malformed.includes(DOC_INDEX_MALFORMED_MESSAGE));
  assert.ok(malformed.includes('class="doc-notice"'));
  assert.ok(!/aria-live/.test(html + malformed));
});

test("not found document names the missing id safely", () => {
  const html = renderDocNotFoundHtml("<script>x</script>");
  assert.ok(html.includes("No document called"));
  assert.ok(html.includes("&lt;script&gt;x&lt;/script&gt;"));
  assert.ok(!html.includes("<script>x</script>"));
  assert.ok(html.includes('tabindex="-1"'));
});
