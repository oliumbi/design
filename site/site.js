/* ==========================================================================
   design.oliumbi — Reference site behavior
   Dependency-free orchestration (plus the vendored Markdown parser):
   - theme + quiet-grid overlay + live OKLCH-derived color values
   - showcase scrollspy, section rule draws, specimen replay
   - hash router: Showcase (#section) and Docs (#/docs/<id>) rendering the
     repository's Markdown files in-design
   ========================================================================== */
(() => {
  "use strict";

  const root = document.documentElement;
  const body = document.body;
  const THEME_KEY = "design-oliumbi-theme";
  const GITHUB = "https://github.com/OliUmbi/design";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Documentation registry (Markdown is the single source) ------- */
  const DOCS = [
    { id: "overview", title: "Overview", group: "Start", file: "README.md", description: "What design.oliumbi is, what lives in the repository, and how to use it in a project." },
    { id: "principles", title: "Principles", group: "Start", file: "docs/principles.md", description: "Seven ideas that settle the rest — from essence and grid to motion and one vocabulary." },

    { id: "voice", title: "Voice", group: "Language", file: "docs/foundations/voice.md", description: "How the interface sounds: plain, exact, quiet, sentence case, with patterns for microcopy." },
    { id: "naming", title: "Naming", group: "Language", file: "docs/foundations/naming.md", description: "The .oliumbi namespace, naming as design, and conventions for names in code and documents." },
    { id: "vocabulary", title: "Vocabulary", group: "Language", file: "docs/vocabulary.md", description: "The shared words people and AI use to talk about the design." },

    { id: "color", title: "Color", group: "Visual foundations", file: "docs/foundations/color.md", description: "Three roots — ink, paper, signal — and every semantic and status color derived in OKLCH." },
    { id: "atmosphere", title: "Atmosphere", group: "Visual foundations", file: "docs/foundations/atmosphere.md", description: "One Signal-built field: its token derivations, recipe, rules and usage." },
    { id: "typography", title: "Typography", group: "Visual foundations", file: "docs/foundations/typography.md", description: "Geist, Geist Mono and Newsreader in two voices: interface and editorial." },
    { id: "grid", title: "Grid & Space", group: "Visual foundations", file: "docs/foundations/grid-and-space.md", description: "The quiet 12-column grid, whitespace as the first material, and the radius language." },
    { id: "layout", title: "Layout & presentation", group: "Visual foundations", file: "docs/foundations/layout.md", description: "Composition principles, page anatomy, layout patterns, and rules for decks, documents and print." },
    { id: "userflow", title: "Userflow", group: "Visual foundations", file: "docs/foundations/userflow.md", description: "Entrance → orientation → action → feedback → exit: states, forms, navigation and threshold moments." },
    { id: "motion", title: "Motion", group: "Visual foundations", file: "docs/foundations/motion.md", description: "Fast, precise, quiet: duration tokens, easings, Rule draw and Block reveal." },
    { id: "interaction", title: "Interaction", group: "Visual foundations", file: "docs/foundations/interaction.md", description: "Five states, buttons, inputs, callouts, overlays and the interaction checklist." },
    { id: "identity", title: "Identity & marks", group: "Visual foundations", file: "docs/foundations/identity.md", description: "Marks are written, not drawn: a 4 × 4 grid, fixed Signal square, five-line notation and six wordmark pairings." },

    { id: "agents", title: "AI contract", group: "System", file: "AGENTS.md", description: "AGENTS.md — the normative contract, playbooks and definition of done for AI agents." },
    { id: "adr-0005", title: "Decision 0005", group: "System", file: "docs/decisions/0005-gutters-and-docs-navigation.md", description: "Mark grid gutters, the redesigned docs navigation and editorial chrome — amends 0004." },
    { id: "adr-0004", title: "Decision 0004", group: "System", file: "docs/decisions/0004-grid-notation-color-tiles-wordmark-voices.md", description: "4 × 4 mark notation, color tiles, wordmark pairings, scrollbars and flow — amended by 0005." },
    { id: "adr-0003", title: "Decision 0003", group: "System", file: "docs/decisions/0003-atmosphere-kit-and-bolder-surface.md", description: "Atmosphere as token and the bolder surface — amended by 0004." },
    { id: "adr-0002", title: "Decision 0002", group: "System", file: "docs/decisions/0002-language-identity-and-derivation.md", description: "Language, identity and token derivation — amended by 0003." },
    { id: "adr-0001", title: "Decision 0001", group: "System", file: "docs/decisions/0001-foundation.md", description: "The v0.1 foundation, kept as the historical record and amended by 0002." },
  ];
  const DOC_BY_ID = new Map(DOCS.map((doc) => [doc.id, doc]));
  const DOC_BY_FILE = new Map(DOCS.map((doc) => [doc.file, doc]));
  const DOC_NUMBER = new Map(DOCS.map((doc, index) => [doc.id, String(index + 1).padStart(2, "0")]));
  const DOC_TOTAL = String(DOCS.length).padStart(2, "0");

  /* ---------- Small helpers ------------------------------------------------- */
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function slugify(text) {
    return String(text)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function resolveRepoPath(href, docFile) {
    const clean = String(href).split("#")[0].split("?")[0];
    try {
      const base = new URL(docFile, "https://repo.local/");
      const url = new URL(clean, base);
      return decodeURIComponent(url.pathname).replace(/^\/+/, "");
    } catch (err) {
      return clean.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "");
    }
  }

  /* ---------- Color resolution (rgb + oklch) & contrast math --------------- */
  const probe = document.createElement("span");
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText = "position:absolute;width:0;height:0;visibility:hidden;pointer-events:none;";
  document.body.appendChild(probe);

  function resolveVar(name) {
    probe.style.color = "";
    probe.style.color = `var(${name})`;
    return getComputedStyle(probe).color;
  }

  function oklchToRgb(L, C, H) {
    const h = (H * Math.PI) / 180;
    const a = C * Math.cos(h);
    const b = C * Math.sin(h);
    const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = L - 0.0894841775 * a - 1.291485548 * b;
    const l = l_ ** 3;
    const m = m_ ** 3;
    const s = s_ ** 3;
    const lin = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ];
    return lin.map((v) => {
      const c = Math.max(0, Math.min(1, v));
      const enc = c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
      return Math.max(0, Math.min(255, enc * 255));
    });
  }

  function parseColor(str) {
    if (!str) return null;
    let m = str.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const parts = m[1].split(/[,/\s]+/).filter(Boolean).map(parseFloat);
      if (parts.length < 3 || parts.some(Number.isNaN)) return null;
      return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
    }
    m = str.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)(%?)\s+([\d.]+)(?:deg)?\s*(?:\/\s*([\d.]+)(%?))?\s*\)$/i);
    if (m) {
      let L = parseFloat(m[1]);
      if (m[2]) L /= 100;
      let C = parseFloat(m[3]);
      if (m[4]) C = (C / 100) * 0.4;
      const H = parseFloat(m[5]);
      let a = m[6] !== undefined ? parseFloat(m[6]) : 1;
      if (m[7]) a /= 100;
      const [r, g, b] = oklchToRgb(L, C, H);
      return { r, g, b, a };
    }
    m = str.match(/^color\(srgb\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)(?:\s*\/\s*([\d.]+))?\)$/i);
    if (m) {
      return {
        r: parseFloat(m[1]) * 255,
        g: parseFloat(m[2]) * 255,
        b: parseFloat(m[3]) * 255,
        a: m[4] !== undefined ? parseFloat(m[4]) : 1,
      };
    }
    return null;
  }

  function toHex({ r, g, b, a = 1 }) {
    if (a < 1) {
      return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${Number(a.toFixed(2))})`;
    }
    const part = (n) => Math.round(n).toString(16).padStart(2, "0");
    return `#${part(r)}${part(g)}${part(b)}`;
  }

  function luminance({ r, g, b }) {
    const lin = [r, g, b].map((value) => {
      const c = value / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  }

  function contrastRatio(a, b) {
    const la = luminance(a);
    const lb = luminance(b);
    const hi = Math.max(la, lb);
    const lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  }

  function updateLiveValues() {
    document.querySelectorAll("[data-color]").forEach((el) => {
      const parsed = parseColor(resolveVar(el.dataset.color));
      if (parsed) el.textContent = toHex(parsed);
    });

    document.querySelectorAll("tr[data-fg][data-bg]").forEach((row) => {
      const fg = parseColor(resolveVar(row.dataset.fg));
      const bg = parseColor(resolveVar(row.dataset.bg));
      if (!fg || !bg) return;

      const ratio = contrastRatio(fg, bg);
      const ratioEl = row.querySelector("[data-ratio]");
      const levelEl = row.querySelector("[data-level]");
      const fgDot = row.querySelector('[data-dot="fg"]');
      const bgDot = row.querySelector('[data-dot="bg"]');

      if (ratioEl) ratioEl.textContent = ratio.toFixed(2);
      if (levelEl) {
        const level = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "AA Large" : "Fail";
        levelEl.textContent = level;
        levelEl.classList.toggle("is-fail", level === "Fail");
      }
      if (fgDot) fgDot.style.background = toHex({ ...fg, a: 1 });
      if (bgDot) bgDot.style.background = toHex({ ...bg, a: 1 });
    });
  }

  /* ---------- Theme --------------------------------------------------------- */
  function applyTheme(theme, persist = true) {
    const next = theme === "light" ? "light" : "dark";
    root.dataset.theme = next;
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (err) {
        /* storage unavailable — theme still applies for this page view */
      }
    }
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.setTheme === next));
    });
    document.querySelectorAll("[data-mode-label]").forEach((el) => {
      el.textContent = next === "light" ? "Light" : "Dark";
    });
    updateLiveValues();
  }

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.setTheme));
  });

  /* ---------- Grid overlay -------------------------------------------------- */
  function applyGrid(on) {
    body.dataset.grid = on ? "on" : "off";
    document.querySelectorAll("[data-toggle-grid]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  document.querySelectorAll("[data-toggle-grid]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (body.dataset.view === "docs") return;
      applyGrid(body.dataset.grid !== "on");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && body.dataset.grid === "on") applyGrid(false);
  });

  /* ---------- Showcase: section rule draws ---------------------------------- */
  const sectionHeads = document.querySelectorAll(".section-head");
  if ("IntersectionObserver" in window) {
    const headObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            headObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
    sectionHeads.forEach((head) => headObserver.observe(head));
  } else {
    sectionHeads.forEach((head) => head.classList.add("in-view"));
  }

  /* ---------- Showcase: sidebar scrollspy ----------------------------------- */
  const tocLinks = new Map();
  document.querySelectorAll(".toc-link").forEach((link) => {
    const id = (link.getAttribute("href") || "").replace(/^#/, "");
    if (id) tocLinks.set(id, link);
  });
  const spySections = Array.from(document.querySelectorAll(".view-showcase section[id]")).filter((section) =>
    tocLinks.has(section.id)
  );

  if ("IntersectionObserver" in window && spySections.length) {
    const visible = new Set();
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        let activeId = null;
        for (const section of spySections) {
          if (visible.has(section.id)) {
            activeId = section.id;
            break;
          }
        }
        tocLinks.forEach((link, id) => {
          if (id === activeId) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-32% 0px -58% 0px", threshold: 0 }
    );
    spySections.forEach((section) => spyObserver.observe(section));
  }

  /* ---------- Showcase: specimen replay ------------------------------------- */
  document.querySelectorAll("[data-demo]").forEach((demo) => {
    const replay = demo.querySelector("[data-replay]");
    const type = demo.dataset.demo;
    let invertTimer = 0;

    const play = () => {
      if (type === "invert") {
        const target = demo.querySelector("[data-invert]");
        if (!target) return;
        target.classList.remove("is-inverted");
        void target.offsetWidth;
        target.classList.add("is-inverted");
        window.clearTimeout(invertTimer);
        invertTimer = window.setTimeout(() => target.classList.remove("is-inverted"), 700);
        return;
      }
      demo.classList.remove("is-playing");
      void demo.offsetWidth;
      demo.classList.add("is-playing");
    };

    if (replay) replay.addEventListener("click", play);
    demo.addEventListener("mouseenter", play);

    if ("IntersectionObserver" in window) {
      const seen = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (!reduceMotion.matches && body.dataset.view === "showcase") play();
              seen.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.45 }
      );
      seen.observe(demo);
    }
  });

  /* ======================================================================
     Docs reader + router
     ====================================================================== */
  const showcasePanel = document.querySelector('[data-view-panel="showcase"]');
  const docsPanel = document.querySelector('[data-view-panel="docs"]');
  const docArticle = document.getElementById("doc-article");
  const tocNav = document.querySelector('.toc[data-nav="showcase"]');
  const docsNavSidebar = document.querySelector('.docs-nav[data-nav="docs"]');
  const docsMobileNav = document.querySelector(".docs-mobile-nav");
  const viewLinks = document.querySelectorAll("[data-view-link]");
  const docCache = new Map();
  let currentDocId = null;

  function groupDocs() {
    const groups = [];
    for (const doc of DOCS) {
      const last = groups[groups.length - 1];
      if (last && last.name === doc.group) last.docs.push(doc);
      else groups.push({ name: doc.group, docs: [doc] });
    }
    return groups;
  }

  function buildDocsNav() {
    const groups = groupDocs();
    docsNavSidebar.innerHTML = [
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

    docsMobileNav.innerHTML = [
      '<a href="#/docs" data-doc-link="index"><span class="docs-mobile-num">00</span><span>Index</span></a>',
      ...DOCS.map(
        (doc) =>
          `<a href="#/docs/${doc.id}" data-doc-link="${doc.id}"><span class="docs-mobile-num">${DOC_NUMBER.get(doc.id)}</span><span>${escapeHtml(doc.title)}</span></a>`
      ),
    ].join("");
  }

  function setActiveDocNav(id) {
    document.querySelectorAll("[data-doc-link]").forEach((link) => {
      if (link.dataset.docLink === id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function setView(view) {
    body.dataset.view = view;
    showcasePanel.hidden = view !== "showcase";
    docsPanel.hidden = view !== "docs";
    tocNav.hidden = view !== "showcase";
    docsNavSidebar.hidden = view !== "docs";
    viewLinks.forEach((link) => {
      if (link.dataset.viewLink === view) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (view === "docs") applyGrid(false);
  }

  function renderDocsIndex() {
    const groups = groupDocs();
    docArticle.innerHTML = `
      <header class="doc-masthead">
        <div class="doc-mast-info">
          <p class="doc-mast-kicker">
            <span class="signal-mark" aria-hidden="true"></span>
            <span class="label">Docs / Index</span>
            <span class="label">Markdown source · rendered in-design</span>
          </p>
        </div>
        <div class="doc-mast-index" aria-hidden="true">
          <span class="doc-mast-num">${DOC_TOTAL}</span>
          <span class="label">Documents</span>
        </div>
      </header>
      <h1 class="doc-title">Documentation</h1>
      <p class="doc-lead">The specification you are looking at. Every page is a Markdown file in this repository, rendered in the design it describes — read it while experiencing it.</p>
      <div class="docs-index">
        ${groups
          .map(
            (group) => `
          <section class="docs-index-group" aria-label="${escapeHtml(group.name)}">
            <h2 class="docs-index-heading"><span class="label">${escapeHtml(group.name)}</span><span class="label docs-group-count">${String(group.docs.length).padStart(2, "0")}</span></h2>
            <div class="docs-index-list">
              ${group.docs
                .map(
                  (doc) => `
                <a class="docs-index-link" href="#/docs/${doc.id}">
                  <span class="docs-index-num label">${DOC_NUMBER.get(doc.id)}</span>
                  <span class="docs-index-title">${escapeHtml(doc.title)}</span>
                  <span class="docs-index-desc">${escapeHtml(doc.description)}</span>
                  <span class="docs-index-go" aria-hidden="true">→</span>
                </a>`
                )
                .join("")}
            </div>
          </section>`
          )
          .join("")}
      </div>`;
    setActiveDocNav("index");
    document.title = "Documentation — design.oliumbi";
    requestScrollProgress();
  }

  function renderDocError(doc, error) {
    docArticle.innerHTML = `
      <header class="doc-kicker">
        <span class="label">Docs / ${escapeHtml(doc.title)}</span>
        <span class="label doc-kicker-file">${escapeHtml(doc.file)}</span>
      </header>
      <div class="doc-error">
        <p>Could not load <code>${escapeHtml(doc.file)}</code>. The Docs reader fetches Markdown files, so the repository has to be served over HTTP.</p>
        <pre><code>npx serve .
# → http://localhost:3000/site/</code></pre>
        <p class="label">${escapeHtml(String(error))}</p>
      </div>`;
  }

  function renderDocNotFound(id) {
    docArticle.innerHTML = `
      <header class="doc-kicker"><span class="label">Docs / Not found</span></header>
      <h1 class="doc-title">No document called “${escapeHtml(id)}”.</h1>
      <p class="doc-lead">The link may be out of date. The index lists every document in this repository.</p>
      <p><a class="inline-link" href="#/docs">Open the documentation index</a></p>`;
    setActiveDocNav(null);
    document.title = "Not found — design.oliumbi Docs";
  }

  function renderMarkdown(markdown, doc) {
    const container = document.createElement("div");
    container.innerHTML = window.marked.parse(markdown, { gfm: true, breaks: false });

    // Heading ids (for in-document links and the TOC)
    const usedIds = new Set();
    const makeId = (text, fallback) => {
      const base = slugify(text) || fallback;
      let id = base;
      let n = 2;
      while (usedIds.has(id)) id = `${base}-${n++}`;
      usedIds.add(id);
      return id;
    };
    const tocItems = [];
    container.querySelectorAll("h1, h2, h3").forEach((heading, index) => {
      const id = makeId(heading.textContent, `section-${index + 1}`);
      heading.id = id;
      if (heading.tagName === "H2") tocItems.push({ id, text: heading.textContent.trim() });
    });

    // Links: .md → in-app doc route, repo files → GitHub, external → new tab
    container.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href.startsWith("#")) return;
      if (/^(https?:|mailto:)/i.test(href)) {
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
      link.setAttribute("href", `${GITHUB}/${isDir ? "tree" : "blob"}/main/${clean}`);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });

    // Images: resolve relative to the Markdown file; wrap mark SVGs in paper chips
    container.querySelectorAll("img[src]").forEach((img) => {
      const src = img.getAttribute("src") || "";
      if (/^(https?:|data:)/i.test(src)) return;
      const repoPath = resolveRepoPath(src, doc.file);
      img.setAttribute("src", `../${repoPath}`);
      img.setAttribute("loading", "lazy");
      if (repoPath.startsWith("identity/")) {
        const chip = document.createElement("span");
        chip.className = repoPath.includes("/kit/") ? "mark-chip mark-chip-sm" : "mark-chip";
        img.replaceWith(chip);
        chip.appendChild(img);
      }
    });

    // GFM task lists: mark items so the square bullets are suppressed
    container.querySelectorAll('li > input[type="checkbox"]').forEach((box) => {
      box.parentElement.classList.add("task-list-item");
    });

    // Wrap tables so they can scroll horizontally on narrow screens
    container.querySelectorAll("table").forEach((table) => {
      const wrap = document.createElement("div");
      wrap.className = "doc-table-wrap";
      table.replaceWith(wrap);
      wrap.appendChild(table);
    });

    const tocHtml =
      tocItems.length >= 2
        ? `<nav class="doc-toc" aria-label="In this document"><p class="label doc-toc-title">In this document</p><ul>${tocItems
            .map(
              (item, i) =>
                `<li><a href="#${item.id}"><span class="doc-toc-num">${String(i + 1).padStart(2, "0")}</span><span class="doc-toc-text">${escapeHtml(item.text)}</span></a></li>`
            )
            .join("")}</ul></nav>`
        : "";

    const index = DOCS.findIndex((entry) => entry.id === doc.id);
    const prev = index > 0 ? DOCS[index - 1] : null;
    const next = index < DOCS.length - 1 ? DOCS[index + 1] : null;
    const footLink = (entry, direction) =>
      entry
        ? `<a class="doc-foot-link doc-foot-${direction}" href="#/docs/${entry.id}"><span class="label doc-foot-label">${direction === "prev" ? "← Previous" : "Next →"} · ${DOC_NUMBER.get(entry.id)}</span><span class="doc-foot-title">${escapeHtml(entry.title)}</span></a>`
        : '<span class="doc-foot-empty" aria-hidden="true"></span>';
    const footHtml = `<nav class="doc-foot" aria-label="Document navigation">${footLink(prev, "prev")}${footLink(next, "next")}</nav>`;

    return `
      <header class="doc-masthead">
        <div class="doc-mast-info">
          <p class="doc-mast-kicker">
            <span class="signal-mark" aria-hidden="true"></span>
            <span class="label">Docs / ${escapeHtml(doc.group)}</span>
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
      ${footHtml}`;
  }

  async function showDoc(id) {
    const doc = DOC_BY_ID.get(id);
    if (!doc) {
      currentDocId = null;
      renderDocNotFound(id);
      return;
    }
    setActiveDocNav(id);
    document.title = `${doc.title} — design.oliumbi Docs`;
    scrollToTop();

    if (docCache.has(id)) {
      docArticle.innerHTML = docCache.get(id);
      return;
    }

    docArticle.innerHTML = `
      <header class="doc-kicker">
        <span class="label">Docs / ${escapeHtml(doc.title)}</span>
        <span class="label doc-kicker-file">${escapeHtml(doc.file)}</span>
      </header>
      <p class="doc-loading label">Loading document…</p>`;

    try {
      const response = await fetch(`../${doc.file}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const markdown = await response.text();
      const html = renderMarkdown(markdown, doc);
      docCache.set(id, html);
      if (currentDocId === id) {
        docArticle.innerHTML = html;
        requestScrollProgress();
      }
    } catch (error) {
      if (currentDocId === id) renderDocError(doc, error);
    }
  }

  function parseHash() {
    const hash = location.hash || "";
    if (hash.startsWith("#/docs")) {
      const rest = hash.slice("#/docs".length).replace(/^\/+/, "").replace(/\/+$/, "");
      return { view: "docs", id: rest ? decodeURIComponent(rest) : null };
    }
    return { view: "showcase", anchor: hash && hash !== "#" ? decodeURIComponent(hash.slice(1)) : null };
  }

  /* Reading progress — a 2px Signal Rule draw under the top bar, scroll-driven */
  const progressBar = document.querySelector(".scroll-progress span");
  let progressTicking = false;

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function updateScrollProgress() {
    progressTicking = false;
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  }

  function requestScrollProgress() {
    if (progressTicking) return;
    progressTicking = true;
    window.requestAnimationFrame(updateScrollProgress);
  }

  window.addEventListener("scroll", requestScrollProgress, { passive: true });
  window.addEventListener("resize", requestScrollProgress);

  async function applyRoute() {
    const route = parseHash();
    if (route.view === "docs") {
      setView("docs");
      if (!route.id) {
        currentDocId = "index";
        renderDocsIndex();
        scrollToTop();
      } else {
        currentDocId = route.id;
        await showDoc(route.id);
      }
      requestScrollProgress();
      return;
    }

    setView("showcase");
    currentDocId = null;
    const anchor = route.anchor;
    if (!anchor || anchor === "top") {
      scrollToTop();
      requestScrollProgress();
      return;
    }
    const target = document.getElementById(anchor);
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "auto", block: "start" });
        requestScrollProgress();
      });
    }
  }

  // In-document anchors (#heading) scroll without triggering the hash router
  docArticle.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = decodeURIComponent((link.getAttribute("href") || "").slice(1));
    const target = document.getElementById(id);
    if (target && docArticle.contains(target)) {
      event.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    }
  });

  window.addEventListener("hashchange", applyRoute);

  /* ---------- Showcase: mark notation lab ----------------------------------- */
  const NOTATION_CORNERS = { tl: [0, 0], tr: [11, 0], bl: [0, 11], br: [11, 11] };
  const NOTATION_OPPOSITE = { tl: "br", tr: "bl", bl: "tr", br: "tl" };
  const NOTATION_ADJACENT = { tl: ["tr", "bl"], tr: ["tl", "br"], bl: ["tl", "br"], br: ["tr", "bl"] };
  const KIT_INITIAL = "arc 2-3,1-2 !br\nblock 1,1-2\nblock 1-2,3-4";

  // 4 x 4 grid: 4.5-unit cells with 2-unit gutters, 4-unit margin (starts 4, 10.5, 17, 23.5).
  function cellStart(x) {
    return 4 + (x - 1) * 6.5;
  }

  function rectPath(x1, y1, x2, y2) {
    const xa = cellStart(x1);
    const ya = cellStart(y1);
    const xb = cellStart(x2) + 4.5;
    const yb = cellStart(y2) + 4.5;
    return `M${xa} ${ya}H${xb}V${yb}H${xa}Z`;
  }

  function regionPath(kind, x1, y1, corner) {
    const x0 = cellStart(x1);
    const y0 = cellStart(y1);
    const corners = {};
    for (const [key, [dx, dy]] of Object.entries(NOTATION_CORNERS)) corners[key] = [x0 + dx, y0 + dy];
    if (kind === "tri") {
      const pts = ["tl", "tr", "br", "bl"].filter((key) => key !== corner).map((key) => corners[key].join(" ")).join(" L");
      return `M${pts}Z`;
    }
    const opposite = NOTATION_OPPOSITE[corner];
    const [ox, oy] = corners[opposite];
    const [a, b] = NOTATION_ADJACENT[opposite].map((key) => corners[key]);
    for (const sweep of [0, 1]) {
      const a1 = Math.atan2(a[1] - oy, a[0] - ox);
      let delta = Math.atan2(b[1] - oy, b[0] - ox) - a1;
      const tau = Math.PI * 2;
      if (sweep === 1) {
        while (delta < 0) delta += tau;
        while (delta >= tau) delta -= tau;
      } else {
        while (delta > 0) delta -= tau;
        while (delta <= -tau) delta += tau;
      }
      const am = a1 + delta / 2;
      const mx = ox + 11 * Math.cos(am);
      const my = oy + 11 * Math.sin(am);
      if (mx > x0 + 0.1 && mx < x0 + 10.9 && my > y0 + 0.1 && my < y0 + 10.9) {
        return `M${a[0]} ${a[1]}A11 11 0 0 ${sweep} ${b[0]} ${b[1]}L${ox} ${oy}Z`;
      }
    }
    return "";
  }

  function parseNotation(text) {
    const paths = [];
    const cells = new Set();
    for (const raw of String(text).split(/\n|;/)) {
      const line = raw.trim();
      if (!line || line.startsWith("#")) continue;
      const parts = line.split(/\s+/);
      const cmd = parts[0];
      if (cmd === "block") {
        const m = (parts[1] || "").match(/^(\d)(?:-(\d))?,(\d)(?:-(\d))?$/);
        if (!m) continue;
        const x1 = Number(m[1]);
        const x2 = Number(m[2] || m[1]);
        const y1 = Number(m[3]);
        const y2 = Number(m[4] || m[3]);
        if ([x1, x2, y1, y2].some((v) => v < 1 || v > 4) || x1 > x2 || y1 > y2) continue;
        paths.push(rectPath(x1, y1, x2, y2));
        for (let x = x1; x <= x2; x += 1) for (let y = y1; y <= y2; y += 1) cells.add(`${x},${y}`);
      } else if (cmd === "half") {
        const c1 = (parts[1] || "").split(",").map(Number);
        const c2 = (parts[2] || "").split(",").map(Number);
        if (c1.length !== 2 || c2.length !== 2 || [...c1, ...c2].some((v) => !Number.isInteger(v) || v < 1 || v > 4)) continue;
        const x1 = Math.min(c1[0], c2[0]);
        const x2 = Math.max(c1[0], c2[0]);
        const y1 = Math.min(c1[1], c2[1]);
        const y2 = Math.max(c1[1], c2[1]);
        if (x2 - x1 + (y2 - y1) !== 1) continue;
        paths.push(rectPath(x1, y1, x2, y2));
        cells.add(c1.join(","));
        cells.add(c2.join(","));
      } else if (cmd === "tri" || cmd === "arc") {
        const m = (parts[1] || "").match(/^(\d)-(\d),(\d)-(\d)$/);
        const corner = (parts[2] || "").replace("!", "");
        if (!m || !NOTATION_CORNERS[corner]) continue;
        const x1 = Number(m[1]);
        const x2 = Number(m[2]);
        const y1 = Number(m[3]);
        const y2 = Number(m[4]);
        if (x1 < 1 || y1 < 1 || x2 > 4 || y2 > 4 || x2 - x1 !== 1 || y2 - y1 !== 1) continue;
        const path = regionPath(cmd, x1, y1, corner);
        if (!path) continue;
        paths.push(path);
        const skipped = { tl: [x1, y1], tr: [x2, y1], bl: [x1, y2], br: [x2, y2] }[corner];
        for (let x = x1; x <= x2; x += 1) {
          for (let y = y1; y <= y2; y += 1) {
            if (x === skipped[0] && y === skipped[1]) continue;
            cells.add(`${x},${y}`);
          }
        }
      }
    }
    return { d: paths.join(""), cells: [...cells] };
  }

  function notationMarkup(notation) {
    const { d } = parseNotation(notation);
    return `<rect width="32" height="32" rx="4" fill="currentColor"/><path fill="var(--bg)" d="${d}"/><rect x="17" y="17" width="11" height="11" fill="var(--accent)"/>`;
  }

  // 68 free-area primitives: 12 blocks, 16 halves, 20 triangles, 20 arcs.
  function buildNotationCatalog() {
    const free = (x, y) => x >= 1 && x <= 4 && y >= 1 && y <= 4 && !(x >= 3 && y >= 3);
    const all = [];
    for (let y = 1; y <= 4; y += 1) {
      for (let x = 1; x <= 4; x += 1) {
        if (!free(x, y)) continue;
        all.push(`block ${x},${y}`);
        if (free(x + 1, y)) all.push(`half ${x},${y} ${x + 1},${y}`);
        if (free(x, y + 1)) all.push(`half ${x},${y} ${x},${y + 1}`);
      }
    }
    for (let y = 1; y <= 3; y += 1) {
      for (let x = 1; x <= 3; x += 1) {
        if (![[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]].every(([cx, cy]) => free(cx, cy))) continue;
        for (const corner of ["tl", "tr", "bl", "br"]) {
          all.push(`tri ${x}-${x + 1},${y}-${y + 1} !${corner}`);
          all.push(`arc ${x}-${x + 1},${y}-${y + 1} !${corner}`);
        }
      }
    }
    return all.map((text) => ({ text, cells: parseNotation(text).cells }));
  }

  function randomNotation(catalog, previousNotation) {
    for (let attempt = 0; attempt < 80; attempt += 1) {
      const count = 2 + Math.floor(Math.random() * 3); // 2–4 disjoint shapes
      const chosen = [];
      const used = new Set();
      let ok = true;
      for (let i = 0; i < count; i += 1) {
        const pick = catalog[Math.floor(Math.random() * catalog.length)];
        if (pick.cells.some((cell) => used.has(cell)) || chosen.some((c) => c.text === pick.text)) {
          ok = false;
          break;
        }
        chosen.push(pick);
        pick.cells.forEach((cell) => used.add(cell));
      }
      if (!ok) continue;
      const next = chosen.map((c) => c.text).join("\n");
      if (next !== previousNotation) return next;
    }
    return KIT_INITIAL;
  }

  function setupNotationLab() {
    const preview = document.getElementById("kit-preview-svg");
    const codeEl = document.getElementById("kit-code");
    const button = document.getElementById("kit-generate");
    if (!preview || !codeEl || !button) return;
    const catalog = buildNotationCatalog();
    let current = KIT_INITIAL;
    const render = (notation) => {
      current = notation;
      preview.innerHTML = notationMarkup(notation);
      codeEl.textContent = notation;
    };
    render(current);
    button.addEventListener("click", () => render(randomNotation(catalog, current)));
  }

  /* ---------- Showcase: wordmark voices ------------------------------------- */
  const WORDMARK_PAIRINGS = ["sans-serif", "sans-mono", "serif-sans", "serif-mono", "mono-sans", "mono-serif"];

  function setupWordmarks() {
    const footer = document.getElementById("footer-wordmark");
    if (!footer) return;
    const others = WORDMARK_PAIRINGS.filter((pairing) => pairing !== footer.dataset.pairing);
    footer.dataset.pairing = others[Math.floor(Math.random() * others.length)];
  }

  /* ---------- Init ---------------------------------------------------------- */
  buildDocsNav();
  setupNotationLab();
  setupWordmarks();
  applyTheme(root.dataset.theme === "light" ? "light" : "dark", false);
  applyGrid(body.dataset.grid === "on");
  applyRoute();
})();
