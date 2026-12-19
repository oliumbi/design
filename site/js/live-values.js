/* ==========================================================================
   design.oliumbi — live color values & contrast table
   Reads the computed semantic tokens from the document and updates swatch
   hex labels plus the Showcase contrast table (text 4.5/7, UI 3:1).
   ========================================================================== */

import { parseColor, toHex, contrastRatio, classifyTextLevel, classifyUiLevel } from "./color.js";

export function createLiveValues() {
  const probe = document.createElement("span");
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText = "position:absolute;width:0;height:0;visibility:hidden;pointer-events:none;";
  document.body.appendChild(probe);

  function resolveVar(name) {
    probe.style.color = "";
    probe.style.color = `var(${name})`;
    return getComputedStyle(probe).color;
  }

  function update() {
    document.querySelectorAll("[data-color]").forEach((el) => {
      const parsed = parseColor(resolveVar(el.dataset.color));
      if (parsed) el.textContent = toHex(parsed);
    });

    document.querySelectorAll("tr[data-fg][data-bg]").forEach((row) => {
      const fg = parseColor(resolveVar(row.dataset.fg));
      const bg = parseColor(resolveVar(row.dataset.bg));
      if (!fg || !bg) return;

      const ratio = contrastRatio(fg, bg);
      const isUi = row.dataset.kind === "ui";
      const level = isUi ? classifyUiLevel(ratio) : classifyTextLevel(ratio);
      const ratioEl = row.querySelector("[data-ratio]");
      const levelEl = row.querySelector("[data-level]");
      const fgDot = row.querySelector('[data-dot="fg"]');
      const bgDot = row.querySelector('[data-dot="bg"]');

      if (ratioEl) ratioEl.textContent = ratio.toFixed(2);
      if (levelEl) {
        levelEl.textContent = level;
        levelEl.classList.toggle("is-fail", level === "Fail");
      }
      if (fgDot) fgDot.style.background = toHex({ ...fg, a: 1 });
      if (bgDot) bgDot.style.background = toHex({ ...bg, a: 1 });
    });
  }

  return { update, resolveVar };
}
