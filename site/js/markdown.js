/* ==========================================================================
   design.oliumbi — Markdown -> Documentation HTML
   Markdown stays the single source. This renderer adds heading ids, rewrites
   links/images relative to the document, wraps tables in focusable scroll
   containers and gives every copyable code block an always-visible 44px
   copy/check control with textual status. Omitted in print via CSS.
   ========================================================================== */

import { escapeHtml, slugify, resolveRepoPath, isExternalHref } from "./text.js";
import { renderIcon } from "./icons.js";
import { GITHUB_REPOSITORY } from "./design-tokens.js";
import { DOCS, DOC_BY_FILE, DOC_NUMBER, DOC_TOTAL } from "./docs-registry.js";

function docsBreadcrumb(group, title) {
  const parts = [`<a href="#/docs">Documentation</a>`];
  if (group) parts.push(`<a href="#/docs?group=${slugify(group)}">${escapeHtml(group)}</a>`);
  if (title) parts.push(`<span aria-current="page">${escapeHtml(title)}</span>`);
  return `<nav class="doc-breadcrumb" aria-label="Breadcrumb">${parts.join('<span class="doc-breadcrumb-sep" aria-hidden="true">/</span>')}</nav>`;
}

export { docsBreadcrumb };

function createCopyControl() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-control";
  button.dataset.copyCode = "";
  button.setAttribute("aria-label", "Copy code");
  button.title = "Copy code";

  const icon = document.createElement("span");
  icon.className = "copy-control-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = renderIcon("copy", 15);
  button.appendChild(icon);

  const status = document.createElement("span");
  status.className = "visually-hidden";
  status.dataset.copyStatus = "";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  return { button, status };
}

export function renderMarkdown(markdown, doc, { parseMarkdown } = {}) {
  const parse = parseMarkdown || ((source) => window.marked.parse(source, { gfm: true, breaks: false }));
  const container = document.createElement("div");
  container.innerHTML = parse(markdown);

  // Heading ids (for in-document links and the TOC); the first H1 is the focus target.
  const usedIds = new Set();
  const makeId = (text, fallback) => {
    const base = slugify(text) || fallback;
    let id = base;
    let counter = 2;
    while (usedIds.has(id)) id = `${base}-${counter++}`;
    usedIds.add(id);
    return id;
  };
  const tocItems = [];
  let hasFocusHeading = false;
  container.querySelectorAll("h1, h2, h3").forEach((heading, index) => {
    const id = makeId(heading.textContent, `section-${index + 1}`);
    heading.id = id;
    if (heading.tagName === "H1" && !hasFocusHeading) {
      heading.setAttribute("tabindex", "-1");
      hasFocusHeading = true;
    }
    if (heading.tagName === "H2") tocItems.push({ id, text: heading.textContent.trim() });
  });

  // Links: .md -> in-app document route, repo files -> GitHub, external -> new tab
  container.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href.startsWith("#")) return;
    if (isExternalHref(href)) {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      return;
    }
    const repoPath = resolveRepoPath(href, doc.file);
    const targetDoc = DOC_BY_FILE.get(repoPath);
    if (targetDoc) {
      link.setAttribute("href", `#/docs/${targetDoc.id}`);
      return;
    }
    const isDir = repoPath.endsWith("/") || !/\.[a-z0-9]+$/i.test(repoPath);
    const clean = repoPath.replace(/\/$/, "");
    link.setAttribute("href", `${GITHUB_REPOSITORY}/${isDir ? "tree" : "blob"}/main/${clean}`);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  // Images: resolve relative to the Markdown file; wrap mark SVGs in paper chips
  container.querySelectorAll("img[src]").forEach((img) => {
    const src = img.getAttribute("src") || "";
    if (/^(https?:|data:)/i.test(src)) return;
    const repoPath = resolveRepoPath(src, doc.file);
    img.setAttribute("src", `../${repoPath}`);
    img.setAttribute("loading", "eager");
    if (repoPath.startsWith("identity/")) {
      const chip = document.createElement("span");
      chip.className = repoPath.includes("/kit/") ? "mark-chip mark-chip-sm" : "mark-chip";
      img.replaceWith(chip);
      chip.appendChild(img);
    }
  });

  // Copyable code blocks: wrap the pre, add the language label and the always-visible copy control.
  container.querySelectorAll("pre").forEach((pre) => {
    const code = pre.querySelector("code");
    const isCopyable = Boolean(code && code.textContent.trim().length > 0);
    const wrap = document.createElement("div");
    wrap.className = "code-block";
    pre.replaceWith(wrap);
    wrap.appendChild(pre);
    const langClass = Array.from(code?.classList ?? []).find((name) => name.startsWith("language-"));
    const langLabel = langClass ? langClass.slice("language-".length) : "Code";
    const label = document.createElement("span");
    label.className = "label code-lang";
    label.textContent = langLabel;
    wrap.appendChild(label);
    if (!isCopyable) return;
    const { button, status } = createCopyControl();
    wrap.append(button, status);
  });

  // GFM task lists: mark items so the square bullets are suppressed
  container.querySelectorAll('li > input[type="checkbox"]').forEach((box) => {
    box.parentElement.classList.add("task-list-item");
  });

  // Tables: keyboard-focusable horizontal scroll region with an accessible name
  let tableIndex = 0;
  container.querySelectorAll("table").forEach((table) => {
    tableIndex += 1;
    const wrap = document.createElement("div");
    wrap.className = "doc-table-wrap";
    wrap.tabIndex = 0;
    wrap.setAttribute("role", "region");
    const caption = table.querySelector("caption");
    const headerTexts = Array.from(table.querySelectorAll("thead th"))
      .map((th) => th.textContent.trim())
      .filter(Boolean);
    const label = caption?.textContent.trim() || (headerTexts.length ? headerTexts.slice(0, 3).join(", ") : `Table ${tableIndex}`);
    wrap.setAttribute("aria-label", `Table: ${label}`);
    table.replaceWith(wrap);
    wrap.appendChild(table);
  });

  const tocHtml =
    tocItems.length >= 2
      ? `<nav class="doc-toc" aria-label="In this document"><p class="label doc-toc-title">In this document</p><ul>${tocItems
          .map(
            (item, index) =>
              `<li><a href="#${item.id}"><span class="doc-toc-num">${String(index + 1).padStart(2, "0")}</span><span class="doc-toc-text">${escapeHtml(item.text)}</span></a></li>`
          )
          .join("")}</ul></nav>`
      : "";

  const index = DOCS.findIndex((entry) => entry.id === doc.id);
  const prev = index > 0 ? DOCS[index - 1] : null;
  const next = index < DOCS.length - 1 ? DOCS[index + 1] : null;

  const neighbor = (entry, direction) => {
    if (!entry) return '<span class="timeline-neighbor timeline-empty" aria-hidden="true"></span>';
    const arrow = direction === "prev" ? renderIcon("arrow-left", 18) : renderIcon("arrow-right", 18);
    return `<a class="timeline-neighbor timeline-${direction}" href="#/docs/${entry.id}">
        ${direction === "prev" ? arrow : ""}
        <span class="timeline-neighbor-text">
          <span class="label timeline-neighbor-label">${direction === "prev" ? "Previous" : "Next"} · ${DOC_NUMBER.get(entry.id)}</span>
          <span class="timeline-neighbor-title">${escapeHtml(entry.title)}</span>
        </span>
        ${direction === "next" ? arrow : ""}
      </a>`;
  };

  const ticks = DOCS.map((entry, tickIndex) => `<span class="${tickIndex < index ? "is-past" : tickIndex === index ? "is-current" : ""}"></span>`).join("");

  const timelineHtml = `
      <section class="doc-timeline" aria-labelledby="timeline-label">
        <div class="timeline-head">
          <p class="label timeline-label" id="timeline-label">Document timeline</p>
          <p class="label timeline-count"><span id="timeline-num">${DOC_NUMBER.get(doc.id)}</span> / ${DOC_TOTAL}</p>
        </div>
        <div class="timeline-readout">
          <p class="label timeline-group" id="timeline-group">${escapeHtml(doc.group)}</p>
          <p class="timeline-title" id="timeline-title">${escapeHtml(doc.title)}</p>
        </div>
        <div class="timeline-control">
          <input class="timeline-range" id="timeline-range" type="range" min="0" max="${DOCS.length - 1}" step="1" value="${index}" aria-label="Document timeline — drag to choose a document" aria-valuetext="${escapeHtml(doc.title)}">
          <div class="timeline-ticks" id="timeline-ticks" aria-hidden="true">${ticks}</div>
        </div>
        <nav class="timeline-neighbors" aria-label="Neighboring documents">
          ${neighbor(prev, "prev")}
          ${neighbor(next, "next")}
        </nav>
      </section>`;

  return `
      ${docsBreadcrumb(doc.group, doc.title)}
      <header class="doc-masthead">
        <div class="doc-mast-info">
          <p class="doc-mast-kicker">
            <span class="signal-mark" aria-hidden="true"></span>
            <span class="label">Chapter ${DOC_NUMBER.get(doc.id)}</span>
            <span class="label doc-mast-file">${escapeHtml(doc.file)}</span>
          </p>
        </div>
        <div class="doc-mast-index" aria-hidden="true">
          <span class="doc-mast-num">${DOC_NUMBER.get(doc.id)}</span>
          <span class="label">of ${DOC_TOTAL}</span>
        </div>
      </header>
      ${tocHtml}
      <div class="doc-body">${container.innerHTML}</div>
      ${timelineHtml}`;
}
