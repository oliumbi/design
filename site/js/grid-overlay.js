/* ==========================================================================
   design.oliumbi — quiet-grid inspection overlay (Showcase only)
   Hidden by default; Escape closes it. Inspection overlay only — never
   wraps the grid on actual layout.
   ========================================================================== */

export function applyGridOverlay(isGridVisible) {
  document.body.dataset.grid = isGridVisible ? "on" : "off";
  document.querySelectorAll("[data-toggle-grid]").forEach((button) => {
    button.setAttribute("aria-pressed", String(isGridVisible));
  });
}

export function setupGridOverlay() {
  const toggle = (next) => {
    if (document.body.dataset.view !== "showcase") return;
    applyGridOverlay(next);
  };
  document.querySelectorAll("[data-toggle-grid]").forEach((button) => {
    button.addEventListener("click", () => toggle(document.body.dataset.grid !== "on"));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.dataset.grid === "on") applyGridOverlay(false);
  });
  applyGridOverlay(document.body.dataset.grid === "on");
}
