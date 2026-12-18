/* ==========================================================================
   Raster — Reference site behavior
   Small, dependency-free orchestration: theme, grid overlay, live color
   values, contrast table, scrollspy, section rule draws, specimen replay.
   ========================================================================== */
(() => {
  "use strict";

  const root = document.documentElement;
  const body = document.body;
  const THEME_KEY = "raster-theme";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Color resolution & contrast math ---------------------------- */
  const probe = document.createElement("span");
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText = "position:absolute;width:0;height:0;visibility:hidden;pointer-events:none;";
  document.body.appendChild(probe);

  function resolveVar(name) {
    probe.style.color = "";
    probe.style.color = `var(${name})`;
    return getComputedStyle(probe).color;
  }

  function parseRgb(str) {
    if (!str) return null;
    const match = str.match(/rgba?\(([^)]+)\)/);
    if (!match) return null;
    const parts = match[1].split(/[,/\s]+/).filter(Boolean).map(parseFloat);
    if (parts.length < 3 || parts.some(Number.isNaN)) return null;
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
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

  /* ---------- Live values: swatches, status tokens, contrast table -------- */
  function updateLiveValues() {
    document.querySelectorAll("[data-color]").forEach((el) => {
      const rgb = parseRgb(resolveVar(el.dataset.color));
      if (rgb) el.textContent = toHex(rgb);
    });

    document.querySelectorAll("tr[data-fg][data-bg]").forEach((row) => {
      const fg = parseRgb(resolveVar(row.dataset.fg));
      const bg = parseRgb(resolveVar(row.dataset.bg));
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

  /* ---------- Theme ------------------------------------------------------- */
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

  /* ---------- Grid overlay ------------------------------------------------ */
  function applyGrid(on) {
    body.dataset.grid = on ? "on" : "off";
    document.querySelectorAll("[data-toggle-grid]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  document.querySelectorAll("[data-toggle-grid]").forEach((btn) => {
    btn.addEventListener("click", () => applyGrid(body.dataset.grid !== "on"));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && body.dataset.grid === "on") applyGrid(false);
  });

  /* ---------- Section rule draws on scroll -------------------------------- */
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

  /* ---------- Sidebar scrollspy ------------------------------------------- */
  const tocLinks = new Map();
  document.querySelectorAll(".toc-link").forEach((link) => {
    const id = (link.getAttribute("href") || "").replace(/^#/, "");
    if (id) tocLinks.set(id, link);
  });
  const spySections = Array.from(document.querySelectorAll("main section[id]")).filter((section) =>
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

  /* ---------- Specimen replay --------------------------------------------- */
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

    // Play once when the specimen first scrolls into view.
    if ("IntersectionObserver" in window) {
      const seen = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (!reduceMotion.matches) play();
              seen.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.45 }
      );
      seen.observe(demo);
    }
  });

  /* ---------- Init -------------------------------------------------------- */
  applyTheme(root.dataset.theme === "light" ? "light" : "dark", false);
  applyGrid(body.dataset.grid === "on");
})();
