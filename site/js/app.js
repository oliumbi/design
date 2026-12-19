/* ==========================================================================
   design.oliumbi — reference site entry point (native ES modules, no build)
   Wires theme, live color values, grid overlay, Showcase interactions,
   Documentation reader, Mark designer, skip link and the hash router.
   ========================================================================== */

import { VERSION } from "./design-tokens.js";
import { parseHash } from "./route.js";
import { createLiveValues } from "./live-values.js";
import { setupTheme } from "./theme.js";
import { applyGridOverlay, setupGridOverlay } from "./grid-overlay.js";
import { setupDemos, setupScrollspy, setupSectionHeads, setupWordmarks } from "./showcase.js";
import { createDocsController } from "./docs.js";
import { setupMarkEditor } from "./mark-designer.js";

const SHOWCASE_TITLE = `design.oliumbi — Design Language · ${VERSION}`;
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const body = document.body;
const showcasePanel = document.querySelector('[data-view-panel="showcase"]');
const docsPanel = document.querySelector('[data-view-panel="docs"]');
const designerPanel = document.querySelector('[data-view-panel="designer"]');
const tocNav = document.querySelector('.toc[data-nav="showcase"]');
const docsNavSidebar = document.querySelector('.docs-nav[data-nav="docs"]');
const docsMobileNav = document.querySelector(".docs-mobile-nav");
const docArticle = document.getElementById("doc-article");
const docStatus = document.getElementById("doc-status");
const viewLinks = document.querySelectorAll("[data-view-link]");
const progressBar = document.querySelector(".scroll-progress span");

let isProgressTicking = false;

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "instant" });
}

function updateScrollProgress() {
  isProgressTicking = false;
  if (!progressBar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
  progressBar.style.transform = `scaleX(${ratio})`;
}

function requestScrollProgress() {
  if (isProgressTicking) return;
  isProgressTicking = true;
  window.requestAnimationFrame(updateScrollProgress);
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
  if (view !== "showcase") applyGridOverlay(false);
}

function setupSkipLink() {
  const link = document.querySelector(".skip-link");
  const main = document.getElementById("main");
  if (!link || !main) return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    main.focus({ preventScroll: false });
  });
}

const liveValues = createLiveValues();
setupTheme({ onChange: () => liveValues.update() });
setupGridOverlay();
setupSectionHeads();
setupScrollspy();
setupDemos();
setupWordmarks();

const docs = createDocsController({
  docArticle,
  docStatus,
  docsNavSidebar,
  docsMobileNav,
  reducedMotionQuery,
  requestScrollProgress,
});

const markEditor = setupMarkEditor();
setupSkipLink();

window.addEventListener("scroll", requestScrollProgress, { passive: true });
window.addEventListener("resize", requestScrollProgress);

async function applyRoute() {
  const route = parseHash(location.hash);

  if (route.view === "designer") {
    setView("designer");
    docs.cancelPending();
    document.title = "Mark designer — design.oliumbi";
    scrollToTop();
    requestScrollProgress();
    if (markEditor) markEditor.applyRouteNotation(route.notation);
    return;
  }

  if (route.view === "docs") {
    setView("docs");
    if (!route.id) {
      docs.openIndex(route.group || null, route.isMalformed);
    } else {
      docs.openDoc(route.id);
    }
    requestScrollProgress();
    return;
  }

  setView("showcase");
  docs.cancelPending();
  document.title = SHOWCASE_TITLE;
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

window.addEventListener("hashchange", () => {
  applyRoute();
});

applyRoute();
