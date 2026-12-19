/* ==========================================================================
   design.oliumbi — Documentation reader
   Index, document loading (cached Markdown), errors, timeline, in-document
   links, code copy controls and table wrappers. Focus moves to the H1 after
   a route loads; a small status region announces loading/errors; the whole
   article is never a live region.
   ========================================================================== */

import { escapeHtml, slugify, safeDecodeUriComponent } from "./text.js";
import { renderIcon } from "./icons.js";
import { DOCS, DOC_BY_ID, DOC_NUMBER, groupDocs } from "./docs-registry.js";
import { renderMarkdown, docsBreadcrumb } from "./markdown.js";
import { copyText } from "./clipboard.js";

export const DOC_LOAD_ERROR_MESSAGE =
  "Could not load the document. Make sure the repository is served over HTTP and try again.";
export const DOC_INDEX_MALFORMED_MESSAGE =
  "That document address could not be read. Choose a document from the index.";

const COPY_RESET_MS = 1800;
const COPY_FAIL_RESET_MS = 4000;

export function buildDocsNavHtml() {
  const groups = groupDocs();
  const sidebar = [
    '<div class="docs-nav-head">',
    '<p class="label docs-nav-label">Documentation</p>',
    '<a class="docs-link docs-link-index" href="#/docs" data-doc-link="index"><span class="docs-link-num">00</span><span class="docs-link-title">Index</span></a>',
    "</div>",
    ...groups.map(
      (group) =>
        `<div class="docs-group"><p class="docs-group-title"><span class="label">${escapeHtml(group.name)}</span><span class="label docs-group-count">${String(group.docs.length).padStart(2, "0")}</span></p>${group.docs
          .map(
            (doc) =>
              `<a class="docs-link" href="#/docs/${doc.id}" data-doc-link="${doc.id}"><span class="docs-link-num">${DOC_NUMBER.get(doc.id)}</span><span class="docs-link-title">${escapeHtml(doc.title)}</span></a>`
          )
          .join("")}</div>`
    ),
  ].join("");

  const mobile = [
    '<a href="#/docs" data-doc-link="index"><span class="docs-mobile-num">00</span><span>Index</span></a>',
    ...DOCS.map(
      (doc) =>
        `<a href="#/docs/${doc.id}" data-doc-link="${doc.id}"><span class="docs-mobile-num">${DOC_NUMBER.get(doc.id)}</span><span>${escapeHtml(doc.title)}</span></a>`
    ),
  ].join("");

  return { sidebar, mobile };
}

export function renderDocsIndexHtml({ isMalformed = false } = {}) {
  const groups = groupDocs();
  const chips = ["Documentation", `${DOCS.length} documents`, "Markdown source"];
  const notice = isMalformed
    ? `<p class="doc-notice" role="status">${escapeHtml(DOC_INDEX_MALFORMED_MESSAGE)}</p>`
    : "";
  return `
      <section class="docs-cover atmosphere" aria-labelledby="docs-cover-title">
        <div class="atmosphere-grid" aria-hidden="true"></div>
        <div class="docs-cover-inner">
          <p class="docs-cover-chips">${chips.map((chip) => `<span class="docs-cover-chip">${escapeHtml(chip)}</span>`).join("")}</p>
          <h1 class="docs-cover-title" id="docs-cover-title" tabindex="-1">Read the system.</h1>
        </div>
      </section>
      <p class="docs-cover-lead">The specification you are looking at. Every page is a Markdown file in this repository, rendered in the design it describes — read it while experiencing it.</p>
      ${notice}
      <div class="docs-index">
        ${groups
          .map((group) => {
            const slug = slugify(group.name);
            return `
          <section class="docs-index-group" id="group-${slug}" data-index-group="${slug}" aria-labelledby="group-${slug}-title">
            <h2 class="docs-index-heading" id="group-${slug}-title" tabindex="-1">
              <span class="docs-index-group-name">${escapeHtml(group.name)}</span>
              <span class="label docs-group-count">${String(group.docs.length).padStart(2, "0")}</span>
            </h2>
            <div class="docs-index-list">
              ${group.docs
                .map(
                  (doc) => `
                <a class="docs-index-link" href="#/docs/${doc.id}">
                  <span class="docs-index-num label">${DOC_NUMBER.get(doc.id)}</span>
                  <span class="docs-index-title">${escapeHtml(doc.title)}</span>
                  <span class="docs-index-desc">${escapeHtml(doc.description)}</span>
                  <span class="docs-index-go">${renderIcon("arrow-right", 16)}</span>
                </a>`
                )
                .join("")}
            </div>
          </section>`;
          })
          .join("")}
      </div>`;
}

export function renderDocErrorHtml(doc) {
  return `
      ${docsBreadcrumb(doc.group, doc.title)}
      <h1 class="doc-title" tabindex="-1">Could not load the document</h1>
      <div class="doc-error" role="alert">
        <p class="doc-error-head">
          <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" focusable="false"><rect width="12" height="12" fill="currentColor"/></svg>
          <span class="label">Error</span>
        </p>
        <p>${escapeHtml(DOC_LOAD_ERROR_MESSAGE)}</p>
        <p class="doc-error-action"><button class="btn btn-default" type="button" data-retry-doc="${escapeHtml(doc.id)}">Try again</button></p>
      </div>`;
}

export function renderDocLoadingHtml(doc) {
  return `${docsBreadcrumb(doc.group, doc.title)}
      <p class="doc-loading label">Loading document…</p>`;
}

export function renderDocNotFoundHtml(rawId) {
  return `
      ${docsBreadcrumb(null, "Not found")}
      <h1 class="doc-title" tabindex="-1">No document called “${escapeHtml(rawId)}”</h1>
      <p class="doc-lead">The link may be out of date. The index lists every document in this repository.</p>
      <p><a class="inline-link" href="#/docs">Open the documentation index</a></p>`;
}

export function createDocsController({
  docArticle,
  docStatus,
  docsNavSidebar,
  docsMobileNav,
  reducedMotionQuery,
  requestScrollProgress = () => {},
}) {
  const docCache = new Map();
  const copyTimers = new WeakMap();
  let activeDocId = null;

  const navHtml = buildDocsNavHtml();
  docsNavSidebar.innerHTML = navHtml.sidebar;
  docsMobileNav.innerHTML = navHtml.mobile;

  function setStatus(text) {
    if (docStatus) docStatus.textContent = text;
  }

  function focusHeading() {
    const heading = docArticle.querySelector("h1");
    if (!heading) return;
    if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: false });
  }

  function revealActiveMobileDoc() {
    if (!docsMobileNav || docsMobileNav.offsetParent === null) return;
    const active = docsMobileNav.querySelector('[aria-current="page"]');
    if (!active) return;
    const left = active.offsetLeft - (docsMobileNav.clientWidth - active.offsetWidth) / 2;
    docsMobileNav.scrollTo({ left: Math.max(0, left), behavior: "instant" });
  }

  function revealActiveSidebarDoc() {
    const scroll = document.querySelector(".sidebar-scroll");
    if (!scroll || scroll.offsetParent === null) return;
    const active = scroll.querySelector('.docs-link[aria-current="page"]');
    if (!active) return;
    const rect = active.getBoundingClientRect();
    const box = scroll.getBoundingClientRect();
    if (rect.top < box.top + 8 || rect.bottom > box.bottom - 8) {
      scroll.scrollTop += rect.top - box.top - (box.height - rect.height) / 2;
    }
  }

  function setActiveDocNav(id) {
    document.querySelectorAll("[data-doc-link]").forEach((link) => {
      if (id !== null && link.dataset.docLink === id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (id) {
      window.requestAnimationFrame(() => {
        revealActiveSidebarDoc();
        revealActiveMobileDoc();
      });
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function finishDocumentLoad(doc) {
    docArticle.setAttribute("aria-busy", "false");
    requestScrollProgress();
    focusHeading();
    setStatus(`${doc.title} loaded.`);
  }

  async function openDoc(id) {
    const doc = DOC_BY_ID.get(id);
    if (!doc) {
      openNotFound(id);
      return;
    }
    activeDocId = id;
    setActiveDocNav(id);
    document.title = `${doc.title} — design.oliumbi Documentation`;
    scrollToTop();
    docArticle.setAttribute("aria-busy", "true");
    setStatus("Loading document…");

    if (docCache.has(id)) {
      docArticle.innerHTML = docCache.get(id);
      finishDocumentLoad(doc);
      return;
    }

    docArticle.innerHTML = renderDocLoadingHtml(doc);
    requestScrollProgress();
    try {
      const response = await fetch(`../${doc.file}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const markdown = await response.text();
      const html = renderMarkdown(markdown, doc);
      docCache.set(id, html);
      if (activeDocId !== id) return;
      docArticle.innerHTML = html;
      finishDocumentLoad(doc);
    } catch (error) {
      if (activeDocId !== id) return;
      docArticle.innerHTML = renderDocErrorHtml(doc);
      docArticle.setAttribute("aria-busy", "false");
      requestScrollProgress();
      focusHeading();
      setStatus("Could not load the document.");
    }
  }

  function openIndex(groupSlug, isMalformed = false) {
    activeDocId = "index";
    setActiveDocNav("index");
    document.title = "Documentation — design.oliumbi";
    docArticle.setAttribute("aria-busy", "false");
    docArticle.innerHTML = renderDocsIndexHtml({ isMalformed });
    requestScrollProgress();
    if (groupSlug) {
      const target = Array.from(docArticle.querySelectorAll("[data-index-group]")).find((el) => el.dataset.indexGroup === groupSlug);
      if (target) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
        const heading = target.querySelector("h2");
        if (heading) heading.focus({ preventScroll: true });
        setStatus("Documentation index opened.");
        return;
      }
    }
    scrollToTop();
    focusHeading();
    setStatus("Documentation index opened.");
  }

  function openNotFound(rawId) {
    activeDocId = null;
    setActiveDocNav(null);
    docArticle.setAttribute("aria-busy", "false");
    docArticle.innerHTML = renderDocNotFoundHtml(rawId);
    document.title = "Not found — design.oliumbi Documentation";
    scrollToTop();
    requestScrollProgress();
    focusHeading();
    setStatus("Document not found.");
  }

  function cancelPending() {
    activeDocId = null;
  }

  function updateTimelinePreview(value) {
    const entry = DOCS[Number(value)];
    if (!entry) return;
    const titleEl = document.getElementById("timeline-title");
    const groupEl = document.getElementById("timeline-group");
    const numEl = document.getElementById("timeline-num");
    const range = document.getElementById("timeline-range");
    if (titleEl) titleEl.textContent = entry.title;
    if (groupEl) groupEl.textContent = entry.group;
    if (numEl) numEl.textContent = DOC_NUMBER.get(entry.id);
    if (range) range.setAttribute("aria-valuetext", entry.title);
    document.querySelectorAll("#timeline-ticks span").forEach((tick, tickIndex) => {
      tick.className = tickIndex < Number(value) ? "is-past" : tickIndex === Number(value) ? "is-current" : "";
    });
  }

  function resetCopyButton(button, wrap) {
    const icon = button.querySelector(".copy-control-icon");
    const status = wrap.querySelector("[data-copy-status]");
    button.classList.remove("is-copied", "is-failed");
    button.setAttribute("aria-label", "Copy code");
    button.title = "Copy code";
    if (icon) icon.innerHTML = renderIcon("copy", 15);
    if (status) status.textContent = "";
  }

  async function handleCopy(button) {
    const wrap = button.closest(".code-block");
    if (!wrap) return;
    const code = wrap.querySelector("pre code") || wrap.querySelector("pre");
    let text = code ? code.textContent : "";
    if (text.endsWith("\n")) text = text.slice(0, -1);
    const existingTimer = copyTimers.get(button);
    if (existingTimer) window.clearTimeout(existingTimer);
    const status = wrap.querySelector("[data-copy-status]");
    const icon = button.querySelector(".copy-control-icon");
    const copied = await copyText(text);
    if (copied) {
      button.classList.add("is-copied");
      button.classList.remove("is-failed");
      button.setAttribute("aria-label", "Copied");
      button.title = "Copied";
      if (icon) icon.innerHTML = renderIcon("check", 15);
      if (status) status.textContent = "Code copied.";
      copyTimers.set(button, window.setTimeout(() => resetCopyButton(button, wrap), COPY_RESET_MS));
    } else {
      button.classList.remove("is-copied");
      button.classList.add("is-failed");
      button.setAttribute("aria-label", "Copy failed");
      button.title = "Copy failed. Select the code and copy it manually.";
      if (icon) icon.innerHTML = renderIcon("copy", 15);
      if (status) status.textContent = "Could not copy the code. Select the code and copy it manually.";
      copyTimers.set(button, window.setTimeout(() => resetCopyButton(button, wrap), COPY_FAIL_RESET_MS));
    }
  }

  docArticle.addEventListener("input", (event) => {
    if (event.target && event.target.id === "timeline-range") updateTimelinePreview(event.target.value);
  });

  docArticle.addEventListener("change", (event) => {
    if (event.target && event.target.id === "timeline-range") {
      const entry = DOCS[Number(event.target.value)];
      if (entry && entry.id !== activeDocId) location.hash = `#/docs/${entry.id}`;
    }
  });

  docArticle.addEventListener("click", (event) => {
    const retry = event.target.closest("[data-retry-doc]");
    if (retry) {
      openDoc(retry.dataset.retryDoc);
      return;
    }
    const copyButton = event.target.closest("[data-copy-code]");
    if (copyButton) {
      handleCopy(copyButton);
      return;
    }
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = safeDecodeUriComponent((link.getAttribute("href") || "").slice(1));
    if (id === null) return;
    const target = document.getElementById(id);
    if (target && docArticle.contains(target)) {
      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth", block: "start" });
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  });

  return {
    openDoc,
    openIndex,
    openNotFound,
    cancelPending,
    setActiveDocNav,
  };
}
