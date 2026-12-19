/* ==========================================================================
   design.oliumbi — theme (dark default, light opt-in)
   Persists the choice in localStorage and re-runs live value updates.
   ========================================================================== */

import { THEME_STORAGE_KEY } from "./design-tokens.js";

export function applyTheme(theme, { shouldPersist = true, onChange = () => {} } = {}) {
  const root = document.documentElement;
  const nextTheme = theme === "light" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  if (shouldPersist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      /* storage unavailable — the theme still applies for this page view */
    }
  }
  document.querySelectorAll("[data-set-theme]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.setTheme === nextTheme));
  });
  document.querySelectorAll("[data-mode-label]").forEach((el) => {
    el.textContent = nextTheme === "light" ? "Light" : "Dark";
  });
  onChange(nextTheme);
}

export function setupTheme({ onChange = () => {} } = {}) {
  const root = document.documentElement;
  const initialTheme = root.dataset.theme === "light" ? "light" : "dark";
  applyTheme(initialTheme, { shouldPersist: false, onChange });
  document.querySelectorAll("[data-set-theme]").forEach((button) => {
    button.addEventListener("click", () => applyTheme(button.dataset.setTheme, { shouldPersist: true, onChange }));
  });
  return {
    setTheme(theme) {
      applyTheme(theme, { shouldPersist: true, onChange });
    },
  };
}
