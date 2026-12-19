/* ==========================================================================
   design.oliumbi — Showcase interactions
   - section-head Rule draw marks (.in-view) via IntersectionObserver
   - sidebar scrollspy
   - motion specimens replay ONLY on the Replay button (no hover/scroll autoplay)
   - footer wordmark picks one of the other pairings per load
   ========================================================================== */

const WORDMARK_PAIRINGS = ["sans-serif", "sans-mono", "serif-sans", "serif-mono", "mono-sans", "mono-serif"];
const INVERSION_PREVIEW_MS = 700;

export function setupSectionHeads() {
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
}

export function setupScrollspy() {
  const tocLinks = new Map();
  document.querySelectorAll(".toc-link").forEach((link) => {
    const id = (link.getAttribute("href") || "").replace(/^#/, "");
    if (id) tocLinks.set(id, link);
  });
  const spySections = Array.from(document.querySelectorAll(".view-showcase section[id]")).filter((section) =>
    tocLinks.has(section.id)
  );
  if (!("IntersectionObserver" in window) || !spySections.length) return;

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

export function setupDemos() {
  document.querySelectorAll("[data-demo]").forEach((demo) => {
    const replay = demo.querySelector("[data-replay]");
    const type = demo.dataset.demo;
    let inversionTimer = 0;
    if (!replay) return;

    const play = () => {
      if (type === "invert") {
        const target = demo.querySelector("[data-invert]");
        if (!target) return;
        target.classList.remove("is-inverted");
        void target.offsetWidth;
        target.classList.add("is-inverted");
        window.clearTimeout(inversionTimer);
        inversionTimer = window.setTimeout(() => target.classList.remove("is-inverted"), INVERSION_PREVIEW_MS);
        return;
      }
      demo.classList.remove("is-playing");
      void demo.offsetWidth;
      demo.classList.add("is-playing");
    };

    replay.addEventListener("click", play);
  });
}

export function setupWordmarks() {
  const footer = document.getElementById("footer-wordmark");
  if (!footer) return;
  const others = WORDMARK_PAIRINGS.filter((pairing) => pairing !== footer.dataset.pairing);
  footer.dataset.pairing = others[Math.floor(Math.random() * others.length)];
}
