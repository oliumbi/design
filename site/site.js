/* ==========================================================================
   design.oliumbi — Reference site behavior
   Dependency-free orchestration (plus the vendored Markdown parser):
   - theme + quiet-grid overlay + live OKLCH-derived color values
   - showcase scrollspy, section rule draws, specimen replay
   - mark designer: notation v2 (sqr / tri / arc), clickable grid, copy SVG
   - hash router: Showcase (#section) and Documentation (#/docs/<id>)
     rendering the repository's Markdown files in-design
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
    { id: "taste", title: "Taste", group: "Start", file: "docs/taste.md", description: "Dos & Don'ts distilled from feedback — the instincts that decide when a rule is ambiguous." },

    { id: "voice", title: "Voice", group: "Language", file: "docs/foundations/voice.md", description: "How the interface sounds: plain, exact, quiet, sentence case, with patterns for microcopy." },
    { id: "naming", title: "Naming", group: "Language", file: "docs/foundations/naming.md", description: "The .oliumbi namespace, careful full-word names, and conventions for names in code and documents." },
    { id: "vocabulary", title: "Vocabulary", group: "Language", file: "docs/vocabulary.md", description: "The shared words people and AI use to talk about the design." },

    { id: "color", title: "Color", group: "Visual foundations", file: "docs/foundations/color.md", description: "Three roots — ink, paper, signal — and every semantic and status color derived in OKLCH." },
    { id: "atmosphere", title: "Atmosphere", group: "Visual foundations", file: "docs/foundations/atmosphere.md", description: "One Signal-built field: its token derivations, recipe, rules and usage." },
    { id: "typography", title: "Typography", group: "Visual foundations", file: "docs/foundations/typography.md", description: "Geist, Geist Mono and Newsreader in two voices: interface and editorial." },
    { id: "grid", title: "Grid & Space", group: "Visual foundations", file: "docs/foundations/grid-and-space.md", description: "The quiet 12-column grid, whitespace as the first material, and the radius language." },
    { id: "icons", title: "Icons", group: "Visual foundations", file: "docs/foundations/icons.md", description: "Lucide line icons only: sizes, stroke, usage rules, and what is not an icon." },
    { id: "layout", title: "Layout & presentation", group: "Visual foundations", file: "docs/foundations/layout.md", description: "Composition principles, page anatomy, layout patterns, and rules for decks, documents and print." },
    { id: "userflow", title: "Userflow", group: "Visual foundations", file: "docs/foundations/userflow.md", description: "Entrance → orientation → action → feedback → exit: states, forms, navigation and threshold moments." },
    { id: "motion", title: "Motion", group: "Visual foundations", file: "docs/foundations/motion.md", description: "Fast, precise, quiet: duration tokens, easings and an open signature vocabulary — Rule draw, Block reveal, Step-in, Wipe reveal." },
    { id: "interaction", title: "Interaction", group: "Visual foundations", file: "docs/foundations/interaction.md", description: "Five states, buttons, inputs, callouts, overlays and the interaction checklist." },
    { id: "identity", title: "Identity & marks", group: "Visual foundations", file: "docs/foundations/identity.md", description: "Marks are written, not drawn: a 4 × 4 grid, fixed Signal square, three-letter notation, the Mark designer and six wordmark pairings." },

    { id: "agents", title: "AI contract", group: "System", file: "AGENTS.md", description: "AGENTS.md — the normative contract, playbooks and definition of done for AI agents." },
    { id: "adr-0010", title: "Decision 0010", group: "System", file: "docs/decisions/0010-base-layer-screens-stable-docks-and-motion-vocabulary.md", description: "Base-layer task screens, full-width grids, stable action docks, module index and atmosphere cover, global scrollbars, open motion vocabulary — amends 0009." },
    { id: "adr-0009", title: "Decision 0009", group: "System", file: "docs/decisions/0009-product-components-dark-products-and-study-flow.md", description: "Product components, task headers, workflow-weighted navigation, dark-only products, quiz workspace and efficiency-first cheatsheet artifacts — amends 0007." },
    { id: "adr-0008", title: "Decision 0008", group: "System", file: "docs/decisions/0008-mark-designer-surface-overlay-and-corner-documentation.md", description: "One connected mark-designer surface, toggleable grid overlay, invisible valid feedback, first-class notation input, bar presets, corner token documentation — amends 0007." },
    { id: "adr-0007", title: "Decision 0007", group: "System", file: "docs/decisions/0007-mark-designer-workspace-and-fhnw-field-test.md", description: "Full-viewport Mark designer workspace, the fhnw field test, print paper mode, assessment/search/print patterns and localization — amended by 0008 and 0009." },
    { id: "adr-0006", title: "Decision 0006", group: "System", file: "docs/decisions/0006-notation-v2-mark-designer-documentation-rework-and-icons.md", description: "Notation v2, mark designer, documentation rework, Lucide icons, taste, naming and stable states — amended by 0007 and 0008." },
    { id: "adr-0005", title: "Decision 0005", group: "System", file: "docs/decisions/0005-gutters-and-docs-navigation.md", description: "Mark grid gutters, the documentation navigation redesign and editorial chrome — amended by 0006." },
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

  /* ---------- Icons — Lucide (24-grid, stroke 2, currentColor) -------------- */
  const ICON_PATHS = {
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    shuffle: '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>',
    "grid-2x2": '<path d="M12 3v18"/><path d="M3 12h18"/><rect x="3" y="3" width="18" height="18" rx="2"/>',
  };

  function icon(name, size = 16, extraClass = "") {
    return `<svg class="icon${extraClass ? ` ${extraClass}` : ""}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name] || ""}</svg>`;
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
      if (body.dataset.view !== "showcase") return;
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
     Documentation reader + router
     ====================================================================== */
  const showcasePanel = document.querySelector('[data-view-panel="showcase"]');
  const docsPanel = document.querySelector('[data-view-panel="docs"]');
  const designerPanel = document.querySelector('[data-view-panel="designer"]');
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
      if (link.dataset.docLink === id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (id) {
      window.requestAnimationFrame(() => {
        revealActiveSidebarDoc();
        revealActiveMobileDoc();
      });
    }
  }

  function setView(view) {
    body.dataset.view = view;
    showcasePanel.hidden = view !== "showcase";
    docsPanel.hidden = view !== "docs";
    if (designerPanel) designerPanel.hidden = view !== "designer";
    tocNav.hidden = view !== "showcase";
    docsNavSidebar.hidden = view !== "docs";
    viewLinks.forEach((link) => {
      if (link.dataset.viewLink === view) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (view !== "showcase") applyGrid(false);
  }

  function docsBreadcrumb(group, title) {
    const parts = [`<a href="#/docs">Documentation</a>`];
    if (group) {
      parts.push(`<a href="#/docs?group=${slugify(group)}">${escapeHtml(group)}</a>`);
    }
    if (title) {
      parts.push(`<span aria-current="page">${escapeHtml(title)}</span>`);
    }
    return `<nav class="doc-breadcrumb" aria-label="Breadcrumb">${parts.join('<span class="doc-breadcrumb-sep" aria-hidden="true">/</span>')}</nav>`;
  }

  function renderDocsIndex(groupSlug) {
    const groups = groupDocs();
    const chips = ["Documentation", `${DOCS.length} documents`, "Markdown source"];
    docArticle.innerHTML = `
      <section class="docs-cover atmosphere" aria-labelledby="docs-cover-title">
        <div class="atmosphere-grid" aria-hidden="true"></div>
        <div class="docs-cover-inner">
          <p class="docs-cover-chips">${chips.map((chip) => `<span class="docs-cover-chip">${escapeHtml(chip)}</span>`).join("")}</p>
          <h1 class="docs-cover-title" id="docs-cover-title">Read the system.</h1>
        </div>
      </section>
      <p class="docs-cover-lead">The specification you are looking at. Every page is a Markdown file in this repository, rendered in the design it describes — read it while experiencing it.</p>
      <div class="docs-index">
        ${groups
          .map((group) => {
            const slug = slugify(group.name);
            return `
          <section class="docs-index-group" id="group-${slug}" data-index-group="${slug}" aria-labelledby="group-${slug}-title">
            <h2 class="docs-index-heading" id="group-${slug}-title">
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
                  <span class="docs-index-go">${icon("arrow-right", 16)}</span>
                </a>`
                )
                .join("")}
            </div>
          </section>`;
          })
          .join("")}
      </div>`;
    setActiveDocNav("index");
    document.title = "Documentation — design.oliumbi";
    requestScrollProgress();
    if (groupSlug) {
      const target = docArticle.querySelector(`[data-index-group="${groupSlug}"]`);
      if (target) {
        window.requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant", block: "start" }));
      }
    }
  }

  function renderDocError(doc, error) {
    docArticle.innerHTML = `
      ${docsBreadcrumb(doc.group, doc.title)}
      <div class="doc-error">
        <p>Could not load <code>${escapeHtml(doc.file)}</code>. The Documentation reader fetches Markdown files, so the repository has to be served over HTTP.</p>
        <pre><code>npx serve .
# → http://localhost:3000/site/</code></pre>
        <p class="label">${escapeHtml(String(error))}</p>
      </div>`;
  }

  function renderDocNotFound(id) {
    docArticle.innerHTML = `
      ${docsBreadcrumb(null, "Not found")}
      <h1 class="doc-title">No document called “${escapeHtml(id)}”.</h1>
      <p class="doc-lead">The link may be out of date. The index lists every document in this repository.</p>
      <p><a class="inline-link" href="#/docs">Open the documentation index</a></p>`;
    setActiveDocNav(null);
    document.title = "Not found — design.oliumbi Documentation";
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

    // Links: .md → in-app document route, repo files → GitHub, external → new tab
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
      img.setAttribute("loading", "eager");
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

    const neighbor = (entry, direction) => {
      if (!entry) return '<span class="timeline-neighbor timeline-empty" aria-hidden="true"></span>';
      const arrow = direction === "prev" ? icon("arrow-left", 18) : icon("arrow-right", 18);
      return `<a class="timeline-neighbor timeline-${direction}" href="#/docs/${entry.id}">
        ${direction === "prev" ? arrow : ""}
        <span class="timeline-neighbor-text">
          <span class="label timeline-neighbor-label">${direction === "prev" ? "Previous" : "Next"} · ${DOC_NUMBER.get(entry.id)}</span>
          <span class="timeline-neighbor-title">${escapeHtml(entry.title)}</span>
        </span>
        ${direction === "next" ? arrow : ""}
      </a>`;
    };

    const ticks = DOCS.map((entry, i) => `<span class="${i < index ? "is-past" : i === index ? "is-current" : ""}"></span>`).join("");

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
    document.querySelectorAll("#timeline-ticks span").forEach((tick, i) => {
      tick.className = i < Number(value) ? "is-past" : i === Number(value) ? "is-current" : "";
    });
  }

  docArticle.addEventListener("input", (event) => {
    if (event.target && event.target.id === "timeline-range") updateTimelinePreview(event.target.value);
  });

  docArticle.addEventListener("change", (event) => {
    if (event.target && event.target.id === "timeline-range") {
      const entry = DOCS[Number(event.target.value)];
      if (entry && entry.id !== currentDocId) location.hash = `#/docs/${entry.id}`;
    }
  });

  async function showDoc(id) {
    const doc = DOC_BY_ID.get(id);
    if (!doc) {
      currentDocId = null;
      renderDocNotFound(id);
      return;
    }
    setActiveDocNav(id);
    document.title = `${doc.title} — design.oliumbi Documentation`;
    scrollToTop();

    if (docCache.has(id)) {
      docArticle.innerHTML = docCache.get(id);
      requestScrollProgress();
      return;
    }

    docArticle.innerHTML = `
      ${docsBreadcrumb(doc.group, doc.title)}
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
    if (hash === "#/designer" || hash.startsWith("#/designer/") || hash.startsWith("#/designer?")) {
      return { view: "designer" };
    }
    if (hash.startsWith("#/docs")) {
      const after = hash.slice("#/docs".length).replace(/^\/+/, "");
      const [pathPart, queryPart = ""] = after.split("?");
      const cleanPath = pathPart.replace(/\/+$/, "");
      const params = new URLSearchParams(queryPart);
      return { view: "docs", id: cleanPath ? decodeURIComponent(cleanPath) : null, group: params.get("group") };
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
    if (route.view === "designer") {
      setView("designer");
      currentDocId = null;
      document.title = "Mark designer — design.oliumbi";
      scrollToTop();
      requestScrollProgress();
      return;
    }
    if (route.view === "docs") {
      setView("docs");
      if (!route.id) {
        currentDocId = "index";
        renderDocsIndex(route.group || null);
        if (!route.group) scrollToTop();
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

  /* ---------- Mark designer (notation v2) ---------------------------------- */
  const NOTATION_CORNERS = { tl: [0, 0], tr: [11, 0], bl: [0, 11], br: [11, 11] };
  const NOTATION_OPPOSITE = { tl: "br", tr: "bl", bl: "tr", br: "tl" };
  const NOTATION_ADJACENT = { tl: ["tr", "bl"], tr: ["tl", "br"], bl: ["tl", "br"], br: ["tr", "bl"] };
  const NOTATION_PRESETS = {
    design: "tri 1-2,1-2 !bl\nsqr 1,2\nsqr 3,1\nsqr 3,2\nsqr 4,1-2\narc 1-2,3-4 !tr",
    apps: "arc 1-2,1-2 !bl\nsqr 3-4,1-2\nsqr 1-2,3-4",
    fhnw: "sqr 1-4,1\ntri 1-2,3-4 !tr",
  };
  const KIT_INITIAL = "arc 2-3,1-2 !br\nsqr 1,1-2\nsqr 1-2,3-4";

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
    const commands = [];
    const errors = [];
    const cells = new Set();
    const lines = String(text).split(/\r?\n/);
    lines.forEach((rawLine, lineIndex) => {
      rawLine.split(";").forEach((segment) => {
        const line = segment.trim();
        if (!line || line.startsWith("#")) return;
        const parts = line.split(/\s+/);
        const cmd = parts[0];
        const fail = (message) => errors.push({ line: lineIndex + 1, message });

        if (cmd === "sqr") {
          const m = (parts[1] || "").match(/^([1-4])(?:-([1-4]))?,([1-4])(?:-([1-4]))?$/);
          if (!m || parts.length !== 2) {
            fail("Expected sqr x,y or sqr x1-x2,y1-y2 (coordinates 1–4).");
            return;
          }
          const x1 = Number(m[1]);
          const x2 = Number(m[2] || m[1]);
          const y1 = Number(m[3]);
          const y2 = Number(m[4] || m[3]);
          if (x1 > x2 || y1 > y2) {
            fail("Ranges go from low to high, e.g. sqr 1-4,1.");
            return;
          }
          paths.push(rectPath(x1, y1, x2, y2));
          const covered = [];
          for (let x = x1; x <= x2; x += 1) {
            for (let y = y1; y <= y2; y += 1) {
              const key = `${x},${y}`;
              cells.add(key);
              covered.push(key);
            }
          }
          commands.push({ raw: line, line: lineIndex, cmd: "sqr", x1, x2, y1, y2, isSingleCell: x1 === x2 && y1 === y2, cells: covered });
        } else if (cmd === "tri" || cmd === "arc") {
          const m = (parts[1] || "").match(/^([1-4])-([1-4]),([1-4])-([1-4])$/);
          const corner = (parts[2] || "").replace("!", "");
          if (!m || !NOTATION_CORNERS[corner] || parts.length !== 3) {
            fail(`Expected ${cmd} x1-x2,y1-y2 !corner (2 × 2 region; tl tr bl br).`);
            return;
          }
          const x1 = Number(m[1]);
          const x2 = Number(m[2]);
          const y1 = Number(m[3]);
          const y2 = Number(m[4]);
          if (x2 - x1 !== 1 || y2 - y1 !== 1) {
            fail(`Use a 2 × 2 region, e.g. ${cmd} 1-2,1-2 !br.`);
            return;
          }
          const path = regionPath(cmd, x1, y1, corner);
          if (!path) {
            fail("That region could not be drawn.");
            return;
          }
          paths.push(path);
          const skipped = { tl: [x1, y1], tr: [x2, y1], bl: [x1, y2], br: [x2, y2] }[corner];
          const covered = [];
          for (let x = x1; x <= x2; x += 1) {
            for (let y = y1; y <= y2; y += 1) {
              if (x === skipped[0] && y === skipped[1]) continue;
              const key = `${x},${y}`;
              cells.add(key);
              covered.push(key);
            }
          }
          commands.push({ raw: line, line: lineIndex, cmd, x1, x2, y1, y2, corner, cells: covered });
        } else {
          fail(`Unknown command "${cmd}". Use sqr, tri or arc.`);
        }
      });
    });
    return { d: paths.join(""), cells: [...cells], commands, errors };
  }

  function notationMarkup(notationOrParsed) {
    const parsed = typeof notationOrParsed === "string" ? parseNotation(notationOrParsed) : notationOrParsed;
    return `<rect width="32" height="32" rx="4" fill="currentColor"/><path fill="var(--bg)" d="${parsed.d}"/><rect x="17" y="17" width="11" height="11" fill="var(--accent)"/>`;
  }

  function standaloneSvg(parsed) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" role="img" aria-label="Mark">
  <rect width="32" height="32" rx="4" fill="#0c0b0a"/>
  <path d="${parsed.d}" fill="#f6f4f1"/>
  <rect x="17" y="17" width="11" height="11" fill="#f75800"/>
</svg>
`;
  }

  // 91 free-area primitives: 51 rectangles (12 cells + 39 stretched), 20 triangles, 20 arcs.
  function buildNotationCatalog() {
    const free = (x, y) => x >= 1 && x <= 4 && y >= 1 && y <= 4 && !(x >= 3 && y >= 3);
    const all = [];
    for (let y1 = 1; y1 <= 4; y1 += 1) {
      for (let y2 = y1; y2 <= 4; y2 += 1) {
        for (let x1 = 1; x1 <= 4; x1 += 1) {
          for (let x2 = x1; x2 <= 4; x2 += 1) {
            let ok = true;
            for (let x = x1; x <= x2 && ok; x += 1) {
              for (let y = y1; y <= y2; y += 1) {
                if (!free(x, y)) {
                  ok = false;
                  break;
                }
              }
            }
            if (!ok) continue;
            const xs = x1 === x2 ? `${x1}` : `${x1}-${x2}`;
            const ys = y1 === y2 ? `${y1}` : `${y1}-${y2}`;
            const text = `sqr ${xs},${ys}`;
            all.push({ text, cells: parseNotation(text).cells });
          }
        }
      }
    }
    for (let y = 1; y <= 3; y += 1) {
      for (let x = 1; x <= 3; x += 1) {
        if (![[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]].every(([cx, cy]) => free(cx, cy))) continue;
        for (const corner of ["tl", "tr", "bl", "br"]) {
          for (const cmd of ["tri", "arc"]) {
            const text = `${cmd} ${x}-${x + 1},${y}-${y + 1} !${corner}`;
            all.push({ text, cells: parseNotation(text).cells });
          }
        }
      }
    }
    return all;
  }

  function randomNotation(catalog, previousNotation) {
    for (let attempt = 0; attempt < 120; attempt += 1) {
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

  function removeSingleSqr(text, x, y) {
    const lines = String(text).split(/\r?\n/);
    const out = [];
    for (const raw of lines) {
      const segments = raw.split(";").map((segment) => segment.trim()).filter(Boolean);
      const kept = segments.filter((segment) => {
        const m = segment.match(/^sqr\s+(\d+)\s*,\s*(\d+)$/);
        return !(m && Number(m[1]) === x && Number(m[2]) === y);
      });
      if (kept.length) out.push(kept.join("; "));
      else if (!raw.trim()) out.push("");
    }
    return out.join("\n").replace(/^\n+|\n+$/g, "");
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }

  function setupMarkEditor() {
    const preview = document.getElementById("kit-preview-svg");
    const input = document.getElementById("kit-code");
    const cellsEl = document.getElementById("editor-cells");
    const errorsEl = document.getElementById("editor-errors");
    const statusEl = document.getElementById("editor-status");
    const generateBtn = document.getElementById("kit-generate");
    const copyBtn = document.getElementById("kit-copy");
    const copyLabel = document.getElementById("kit-copy-label");
    const copyIcon = document.getElementById("kit-copy-icon");
    if (!preview || !input || !cellsEl) return;

    const catalog = buildNotationCatalog();
    const freeCells = [];
    for (let y = 1; y <= 4; y += 1) {
      for (let x = 1; x <= 4; x += 1) {
        if (!(x >= 3 && y >= 3)) freeCells.push({ x, y });
      }
    }
    cellsEl.innerHTML = freeCells
      .map(({ x, y }) => {
        const left = (cellStart(x) / 32) * 100;
        const top = (cellStart(y) / 32) * 100;
        const size = (4.5 / 32) * 100;
        return `<button type="button" class="editor-cell" data-cell="${x},${y}" style="left:${left}%;top:${top}%;width:${size}%;height:${size}%" aria-label="Add sqr ${x},${y}" aria-pressed="false"></button>`;
      })
      .join("");
    const cellButtons = Array.from(cellsEl.querySelectorAll(".editor-cell"));
    const presetButtons = Array.from(document.querySelectorAll("[data-preset]"));

    function renderEditor() {
      const parsed = parseNotation(input.value);
      preview.innerHTML = notationMarkup(parsed);
      const occupied = new Set(parsed.cells);
      cellButtons.forEach((btn) => {
        const key = btn.dataset.cell;
        const isOccupied = occupied.has(key);
        const single = parsed.commands.some((c) => c.cmd === "sqr" && c.isSingleCell && `${c.x1},${c.y1}` === key);
        btn.classList.toggle("is-occupied", isOccupied);
        btn.classList.toggle("is-single", single);
        btn.setAttribute("aria-pressed", String(isOccupied));
        const label = isOccupied ? `Cell ${key.replace(",", ", ")} — ${single ? "single square" : "occupied"}` : `Add sqr ${key.replace(",", ", ")}`;
        btn.setAttribute("aria-label", label);
        btn.title = label;
      });
      if (errorsEl) {
        errorsEl.classList.toggle("has-errors", parsed.errors.length > 0);
        errorsEl.innerHTML = parsed.errors.length
          ? parsed.errors
              .map((e) => `<li><span class="editor-error-line">Line ${e.line}</span>${escapeHtml(e.message)}</li>`)
              .join("")
          : "";
      }
      input.setAttribute("aria-invalid", String(parsed.errors.length > 0));
      if (statusEl) {
        const shapeWord = parsed.commands.length === 1 ? "shape" : "shapes";
        if (parsed.errors.length) {
          statusEl.textContent = `${parsed.commands.length} ${shapeWord} · ${parsed.errors.length} ${parsed.errors.length === 1 ? "error" : "errors"}`;
          statusEl.dataset.state = "error";
        } else {
          statusEl.textContent = `${parsed.commands.length} ${shapeWord}`;
          statusEl.dataset.state = "ok";
        }
      }
      presetButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(input.value.trim() === NOTATION_PRESETS[btn.dataset.preset]));
      });
      return parsed;
    }

    input.addEventListener("input", renderEditor);

    const gridToggle = document.getElementById("editor-grid-toggle");
    let gridVisible = true;
    const applyGridVisibility = () => {
      cellsEl.classList.toggle("is-grid-hidden", !gridVisible);
      if (gridToggle) gridToggle.setAttribute("aria-pressed", String(gridVisible));
    };
    if (gridToggle) {
      gridToggle.addEventListener("click", () => {
        gridVisible = !gridVisible;
        applyGridVisibility();
      });
    }
    applyGridVisibility();

    cellsEl.addEventListener("click", (event) => {
      const btn = event.target.closest(".editor-cell");
      if (!btn) return;
      const [x, y] = btn.dataset.cell.split(",").map(Number);
      const parsed = parseNotation(input.value);
      const single = parsed.commands.some((c) => c.cmd === "sqr" && c.isSingleCell && c.x1 === x && c.y1 === y);
      if (single) {
        input.value = removeSingleSqr(input.value, x, y);
        renderEditor();
        return;
      }
      if (parsed.cells.includes(`${x},${y}`)) {
        if (statusEl) {
          statusEl.textContent = `Cell ${x},${y} is occupied.`;
          statusEl.dataset.state = "info";
        }
        return;
      }
      const base = input.value.replace(/\s+$/, "");
      input.value = `${base}${base ? "\n" : ""}sqr ${x},${y}`;
      renderEditor();
    });

    presetButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = NOTATION_PRESETS[btn.dataset.preset];
        renderEditor();
      });
    });

    if (generateBtn) {
      generateBtn.addEventListener("click", () => {
        input.value = randomNotation(catalog, input.value);
        renderEditor();
      });
    }

    let copyTimer = 0;
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const parsed = parseNotation(input.value);
        try {
          await copyText(standaloneSvg(parsed));
          copyBtn.classList.add("is-copied");
          if (copyLabel) copyLabel.textContent = "Copied";
          if (copyIcon) copyIcon.innerHTML = ICON_PATHS.check;
          if (statusEl) {
            statusEl.textContent = "SVG copied.";
            statusEl.dataset.state = "ok";
          }
          window.clearTimeout(copyTimer);
          copyTimer = window.setTimeout(() => {
            copyBtn.classList.remove("is-copied");
            if (copyLabel) copyLabel.textContent = "Copy SVG";
            if (copyIcon) copyIcon.innerHTML = ICON_PATHS.copy;
            renderEditor();
          }, 1800);
        } catch (err) {
          if (statusEl) {
            statusEl.textContent = "Copy failed.";
            statusEl.dataset.state = "error";
          }
        }
      });
    }

    renderEditor();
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
  setupMarkEditor();
  setupWordmarks();
  applyTheme(root.dataset.theme === "light" ? "light" : "dark", false);
  applyGrid(body.dataset.grid === "on");
  applyRoute();
})();
