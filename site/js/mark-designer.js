/* ==========================================================================
   design.oliumbi — Mark designer
   One connected workspace: live notation editor, 16-cell 4 × 4 overlay
   (12 free-cell buttons + 4 disabled Signal-region buttons), parser feedback
   with reserved height, Copy SVG guarded by parse errors, and notation
   persistence/deep links (#/designer?notation=...).
   ========================================================================== */

import { escapeHtml } from "./text.js";
import { ICON_PATHS } from "./icons.js";
import { NOTATION_STORAGE_KEY } from "./design-tokens.js";
import { buildDesignerHash } from "./route.js";
import { copyText } from "./clipboard.js";
import {
  DEFAULT_NOTATION,
  NOTATION_PRESETS,
  buildNotationCatalog,
  getCellGeometry,
  isSignalCell,
  notationMarkup,
  parseNotation,
  randomNotation,
  removeSingleSqr,
  standaloneSvg,
} from "./notation.js";

const COPY_FEEDBACK_MS = 1800;

function readStoredNotation() {
  try {
    return localStorage.getItem(NOTATION_STORAGE_KEY);
  } catch (error) {
    return null;
  }
}

function writeStoredNotation(value) {
  try {
    localStorage.setItem(NOTATION_STORAGE_KEY, value);
  } catch (error) {
    /* storage unavailable — URL state still carries the notation */
  }
}

function cellStyle(x, y, includeInner) {
  const geometry = getCellGeometry(x, y);
  const base = `left:${geometry.left}%;top:${geometry.top}%;width:${geometry.width}%;height:${geometry.height}%`;
  if (!includeInner) return base;
  return `${base};--cell-x:${geometry.innerX}%;--cell-y:${geometry.innerY}%;--cell-size:${geometry.innerSize}%`;
}

export function setupMarkEditor() {
  const preview = document.getElementById("mark-preview-svg");
  const input = document.getElementById("notation-input");
  const cellsEl = document.getElementById("editor-cells");
  const errorsEl = document.getElementById("editor-errors");
  const statusEl = document.getElementById("editor-status");
  const generateBtn = document.getElementById("notation-generate");
  const copyBtn = document.getElementById("notation-copy");
  const copyLabel = document.getElementById("copy-label");
  const copyIcon = document.getElementById("copy-icon");
  if (!preview || !input || !cellsEl) return null;

  const catalog = buildNotationCatalog();
  const freeCells = [];
  const signalCells = [];
  for (let y = 1; y <= 4; y += 1) {
    for (let x = 1; x <= 4; x += 1) {
      if (isSignalCell(x, y)) signalCells.push({ x, y });
      else freeCells.push({ x, y });
    }
  }

  cellsEl.innerHTML = [
    ...freeCells.map(
      ({ x, y }) =>
        `<button type="button" class="editor-cell" data-cell="${x},${y}" data-state="free" style="${cellStyle(x, y, true)}" aria-label="Add sqr ${x},${y}" aria-pressed="false"></button>`
    ),
    ...signalCells.map(
      ({ x, y }) =>
        `<button type="button" class="editor-cell is-signal" data-cell="${x},${y}" data-signal="true" disabled aria-label="Cell ${x}, ${y} — fixed Signal square" title="Cell ${x}, ${y} — fixed Signal square" style="${cellStyle(x, y, false)}"></button>`
    ),
  ].join("");

  const cellButtons = Array.from(cellsEl.querySelectorAll(".editor-cell:not(.is-signal)"));
  const presetButtons = Array.from(document.querySelectorAll("[data-preset]"));
  let copyTimer = 0;

  function resetCopyButton() {
    window.clearTimeout(copyTimer);
    if (!copyBtn) return;
    copyBtn.classList.remove("is-copied", "is-failed");
    if (copyLabel) copyLabel.textContent = "Copy SVG";
    if (copyIcon) copyIcon.innerHTML = ICON_PATHS.copy;
    copyBtn.removeAttribute("aria-label");
    copyBtn.title = "Copy the SVG";
  }

  function updateStatus(parsed) {
    if (!statusEl) return;
    const shapeWord = parsed.commands.length === 1 ? "shape" : "shapes";
    if (parsed.errors.length) {
      statusEl.textContent = `${parsed.commands.length} ${shapeWord} · ${parsed.errors.length} ${parsed.errors.length === 1 ? "error" : "errors"}`;
      statusEl.dataset.state = "error";
    } else {
      statusEl.textContent = `${parsed.commands.length} ${shapeWord}`;
      statusEl.dataset.state = "ok";
    }
  }

  function updateUrl(notation) {
    if (!location.hash.startsWith("#/designer")) return;
    const nextHash = buildDesignerHash(notation);
    if (location.hash !== nextHash) history.replaceState(null, "", nextHash);
  }

  function persistNotation(notation) {
    writeStoredNotation(notation);
    updateUrl(notation);
  }

  function renderEditor({ sync = true } = {}) {
    const parsed = parseNotation(input.value);
    preview.innerHTML = notationMarkup(parsed);
    resetCopyButton();

    const occupied = new Set(parsed.cells);
    const singleCells = new Set(
      parsed.commands.filter((command) => command.cmd === "sqr" && command.isSingle).map((command) => `${command.x1},${command.y1}`)
    );
    cellButtons.forEach((button) => {
      const key = button.dataset.cell;
      const [x, y] = key.split(",").map(Number);
      const isOccupied = occupied.has(key);
      const isSingle = singleCells.has(key);
      const isCovered = isOccupied && !isSingle;
      button.classList.toggle("is-single", isSingle);
      button.classList.toggle("is-covered", isCovered);
      let label;
      if (isSingle) {
        button.setAttribute("aria-pressed", "true");
        button.dataset.state = "single";
        label = `Remove sqr ${x},${y}`;
      } else if (isCovered) {
        button.removeAttribute("aria-pressed");
        button.dataset.state = "covered";
        label = `Cell ${x}, ${y} is covered by another shape`;
      } else {
        button.setAttribute("aria-pressed", "false");
        button.dataset.state = "free";
        label = `Add sqr ${x},${y}`;
      }
      button.setAttribute("aria-label", label);
      button.title = label;
    });

    const hasErrors = parsed.errors.length > 0;
    if (errorsEl) {
      errorsEl.classList.toggle("has-errors", hasErrors);
      errorsEl.innerHTML = hasErrors
        ? parsed.errors
            .map((error) => `<li><span class="editor-error-line">Line ${error.line}</span>${escapeHtml(error.message)}</li>`)
            .join("")
        : "";
    }
    input.setAttribute("aria-invalid", String(hasErrors));
    if (copyBtn) {
      copyBtn.disabled = hasErrors;
      copyBtn.title = hasErrors ? "Fix the notation errors before copying." : "Copy the SVG";
    }
    updateStatus(parsed);
    presetButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(input.value.trim() === NOTATION_PRESETS[button.dataset.preset]));
    });
    if (sync) persistNotation(input.value);
    return parsed;
  }

  function setNotation(value, { sync = true } = {}) {
    input.value = value;
    renderEditor({ sync });
  }

  function applyRouteNotation(routeNotation) {
    let next;
    if (routeNotation !== null) next = routeNotation;
    else {
      const stored = readStoredNotation();
      next = stored !== null ? stored : DEFAULT_NOTATION;
    }
    input.value = next;
    renderEditor({ sync: false });
    writeStoredNotation(input.value);
    updateUrl(input.value);
  }

  input.addEventListener("input", () => renderEditor({ sync: true }));

  const gridToggle = document.getElementById("editor-grid-toggle");
  let isGridVisible = true;
  const applyGridVisibility = () => {
    cellsEl.classList.toggle("is-grid-hidden", !isGridVisible);
    if (gridToggle) gridToggle.setAttribute("aria-pressed", String(isGridVisible));
  };
  if (gridToggle) {
    gridToggle.addEventListener("click", () => {
      isGridVisible = !isGridVisible;
      applyGridVisibility();
    });
  }
  applyGridVisibility();

  cellsEl.addEventListener("click", (event) => {
    const button = event.target.closest(".editor-cell");
    if (!button || button.disabled || button.classList.contains("is-signal")) return;
    const [x, y] = button.dataset.cell.split(",").map(Number);
    const key = `${x},${y}`;
    const parsed = parseNotation(input.value);
    const isSingle = parsed.commands.some((command) => command.cmd === "sqr" && command.isSingle && command.x1 === x && command.y1 === y);
    if (isSingle) {
      setNotation(removeSingleSqr(input.value, x, y));
      return;
    }
    if (parsed.cells.includes(key)) {
      if (statusEl) {
        statusEl.textContent = `Cell ${x}, ${y} is covered by another shape.`;
        statusEl.dataset.state = "info";
      }
      return;
    }
    const base = input.value.replace(/\s+$/, "");
    setNotation(`${base}${base ? "\n" : ""}sqr ${x},${y}`);
  });

  presetButtons.forEach((button) => {
    button.addEventListener("click", () => setNotation(NOTATION_PRESETS[button.dataset.preset]));
  });

  if (generateBtn) {
    generateBtn.addEventListener("click", () => setNotation(randomNotation(catalog, input.value)));
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const parsed = parseNotation(input.value);
      if (parsed.errors.length > 0) {
        updateStatus(parsed);
        if (statusEl) {
          statusEl.textContent = "Fix the notation errors before copying.";
          statusEl.dataset.state = "error";
        }
        return;
      }
      const isCopied = await copyText(standaloneSvg(parsed));
      window.clearTimeout(copyTimer);
      if (isCopied) {
        copyBtn.classList.add("is-copied");
        copyBtn.classList.remove("is-failed");
        if (copyLabel) copyLabel.textContent = "Copied";
        if (copyIcon) copyIcon.innerHTML = ICON_PATHS.check;
        if (statusEl) {
          statusEl.textContent = "SVG copied.";
          statusEl.dataset.state = "ok";
        }
      } else {
        copyBtn.classList.remove("is-copied");
        copyBtn.classList.add("is-failed");
        if (statusEl) {
          statusEl.textContent = "Could not copy the SVG. Try again.";
          statusEl.dataset.state = "error";
        }
      }
      copyTimer = window.setTimeout(() => {
        resetCopyButton();
        updateStatus(parseNotation(input.value));
      }, COPY_FEEDBACK_MS);
    });
  }

  renderEditor({ sync: false });

  return {
    applyRouteNotation,
    setNotation,
    getNotation: () => input.value,
    renderEditor,
  };
}
