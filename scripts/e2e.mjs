/* ==========================================================================
   design.oliumbi — end-to-end checks in headless Chrome (CDP, zero deps)
   Run: npm run test:e2e  (part of npm run check)
   Covers skip link, route titles/focus, malformed hash, docs copy/table/error,
   Mark designer states/copy guard/persistence, responsive widths, motion
   rules, rendered measure, contrast/label/boundary audits in dark & light.
   ========================================================================== */

import { fileURLToPath } from "node:url";
import path from "node:path";
import { BrowserSession, startStaticServer, findBrowser } from "./lib/cdp.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SHOWCASE_TITLE = "design.oliumbi — Design Language · v0.13";
const DEFAULT_NOTATION = "arc 2-3,1-2 !br\nsqr 1,1-2\nsqr 1-2,3-4";

const browserPath = findBrowser();
if (!browserPath) {
  console.error(
    "End-to-end checks need Chrome/Chromium/Edge. Set CHROME_PATH or install one; browser checks are not silently skipped."
  );
  process.exit(1);
}

const server = await startStaticServer(repoRoot);
const browser = await BrowserSession.start();
const base = `${server.url}/site/`;
const results = [];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
function assertEqual(actual, expected, message) {
  if (actual !== expected) throw new Error(`${message}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}
function assertIncludes(haystack, needle, message) {
  if (!String(haystack).includes(needle)) throw new Error(`${message}: missing ${JSON.stringify(needle)} in ${JSON.stringify(String(haystack).slice(0, 240))}`);
}
async function test(name, fn) {
  try {
    await fn();
    results.push({ name, ok: true });
    console.log(`  ok  ${name}`);
  } catch (error) {
    results.push({ name, ok: false, error });
    console.error(`  ✗ ${name}\n    ${String(error && error.message ? error.message : error).split("\n").join("\n    ")}`);
  }
}

async function openBase() {
  await browser.navigate(base, "document.readyState === 'complete' && document.querySelectorAll('.editor-cell').length === 16");
  await browser.waitFor("document.body.dataset.view === 'showcase'", { label: "showcase view" });
}
async function gotoHash(hash, expression, label) {
  await browser.call((nextHash) => {
    if (location.hash === nextHash) window.dispatchEvent(new HashChangeEvent("hashchange"));
    else location.hash = nextHash;
  }, hash);
  if (expression) await browser.waitFor(expression, { label: label || expression });
}
const waitShowcase = "document.body.dataset.view === 'showcase' && !document.querySelector('[data-view-panel=\"showcase\"]').hidden";
const waitDesigner = "document.body.dataset.view === 'designer' && !document.querySelector('[data-view-panel=\"designer\"]').hidden && document.querySelectorAll('.editor-cell').length === 16";
const waitDocsIndex = "document.body.dataset.view === 'docs' && document.querySelector('#docs-cover-title') && document.getElementById('doc-article').getAttribute('aria-busy') === 'false'";
const waitDocLoaded = "document.body.dataset.view === 'docs' && document.querySelector('#doc-article .doc-body h1') && document.getElementById('doc-article').getAttribute('aria-busy') === 'false'";
function docLoadedWait(title) {
  return `document.body.dataset.view === 'docs' && document.getElementById('doc-article').getAttribute('aria-busy') === 'false' && document.querySelector('#doc-article .doc-breadcrumb [aria-current="page"]')?.textContent.trim() === ${JSON.stringify(title)} && Boolean(document.querySelector('#doc-article .doc-body h1'))`;
}
async function gotoDoc(id, title) {
  await gotoHash(`#/docs/${id}`, docLoadedWait(title), `doc ${id} loaded`);
}

async function setTheme(theme) {
  const current = await browser.evaluate("document.documentElement.dataset.theme");
  if (current !== theme) {
    await browser.click(`[data-set-theme="${theme}"]`);
    await browser.waitFor(`document.documentElement.dataset.theme === ${JSON.stringify(theme)}`);
  }
  // body background/color transition is 140ms; let computed styles settle before auditing.
  await browser.sleep(240);
}
async function setViewport(width, height = 900) {
  await browser.setViewport(width, height);
}

/* In-page audit: text contrast, labels, control boundaries. */
async function auditPage() {
  const { parseColor, composite, contrastRatio } = await import(new URL("./js/color.js", document.baseURI).href);
  const isVisible = (el) => {
    if (!el || el.closest("[hidden]") || el.closest(".visually-hidden")) return false;
    const style = getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || parseFloat(style.opacity) === 0) return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 || rect.height > 0 || el.getClientRects().length > 0;
  };
  const effectiveBackground = (el) => {
    const chain = [];
    for (let node = el; node; node = node.parentElement) chain.push(node);
    chain.reverse();
    let bg = { r: 255, g: 255, b: 255, a: 1 };
    let overImage = false;
    for (const node of chain) {
      const style = getComputedStyle(node);
      const color = parseColor(style.backgroundColor);
      if (color && color.a > 0) {
        if (color.a >= 0.999) {
          bg = { r: color.r, g: color.g, b: color.b, a: 1 };
          overImage = false;
        } else {
          bg = { ...composite(color, bg), a: 1 };
        }
      }
      if (node.classList && node.classList.contains("atmosphere")) overImage = true;
    }
    return { bg, overImage };
  };
  const textFailures = [];
  const labelFailures = [];
  const boundaryFailures = [];
  let auditedText = 0;
  let overImageSkipped = 0;

  for (const el of document.querySelectorAll("body *")) {
    if (["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"].includes(el.tagName)) continue;
    if (!isVisible(el)) continue;
    const hasDirectText = Array.from(el.childNodes).some((node) => node.nodeType === 3 && node.textContent.trim().length > 0);
    if (!hasDirectText) continue;
    const style = getComputedStyle(el);
    const color = parseColor(style.color);
    if (!color || color.a === 0) continue;
    const { bg, overImage } = effectiveBackground(el);
    if (overImage) {
      overImageSkipped += 1;
      continue;
    }
    const fg = composite(color, bg);
    const ratio = contrastRatio(fg, bg);
    const fontSize = parseFloat(style.fontSize);
    const fontWeight = Number(style.fontWeight) || (style.fontWeight === "bold" ? 700 : 400);
    const isLargeText = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
    const required = isLargeText ? 3 : 4.5;
    auditedText += 1;
    if (ratio + 0.01 < required) {
      textFailures.push({
        tag: el.tagName.toLowerCase(),
        cls: el.className && String(el.className).slice(0, 60),
        text: el.textContent.replace(/\s+/g, " ").trim().slice(0, 70),
        ratio: Number(ratio.toFixed(2)),
        required,
        color: style.color,
        bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`,
        fontSize,
      });
    }
  }

  for (const el of document.querySelectorAll(".label")) {
    if (!isVisible(el)) continue;
    const text = el.textContent.replace(/\s+/g, " ").trim();
    if (!text) continue;
    const words = text.split(" ").filter((word) => /[A-Za-z0-9]/.test(word));
    if (words.length > 3) labelFailures.push({ text, words: words.length });
  }

  const boundarySelectors = ".input, .btn-default:not(:disabled), .btn-signal:disabled, .control, .segmented, .demo-replay, .copy-control, .demo-target";
  for (const el of document.querySelectorAll(boundarySelectors)) {
    if (!isVisible(el)) continue;
    const style = getComputedStyle(el);
    const borderColor = parseColor(style.borderTopColor);
    const borderWidth = parseFloat(style.borderTopWidth);
    if (!borderColor || borderWidth <= 0 || borderColor.a === 0) continue;
    const { bg, overImage } = effectiveBackground(el);
    if (overImage) continue;
    const ratio = contrastRatio(composite(borderColor, bg), bg);
    if (ratio + 0.01 < 3) {
      boundaryFailures.push({
        cls: String(el.className).slice(0, 60),
        ratio: Number(ratio.toFixed(2)),
        border: style.borderTopColor,
        bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`,
      });
    }
  }
  const preview = document.querySelector(".editor-preview");
  if (preview && isVisible(preview)) {
    const tileColor = parseColor(getComputedStyle(preview).color);
    const cell = preview.querySelector(".editor-cell:not(.is-signal)");
    if (tileColor && cell) {
      const pseudo = getComputedStyle(cell, "::before");
      const border = parseColor(pseudo.borderTopColor);
      if (border && parseFloat(pseudo.borderTopWidth) > 0) {
        const comp = composite(border, tileColor);
        const ratio = contrastRatio(comp, tileColor);
        if (ratio + 0.01 < 3) {
          boundaryFailures.push({ cls: "editor-cell::before", ratio: Number(ratio.toFixed(2)), border: pseudo.borderTopColor });
        }
      }
    }
  }

  return { textFailures, labelFailures, boundaryFailures, auditedText, overImageSkipped };
}

async function runAudit(label) {
  const result = await browser.evaluate(`(${auditPage.toString()})()`, { awaitPromise: true });
  assert(
    result.textFailures.length === 0,
    `${label}: text contrast failures (${result.textFailures.length}): ${JSON.stringify(result.textFailures.slice(0, 8))}`
  );
  assert(
    result.labelFailures.length === 0,
    `${label}: labels exceeding 3 words: ${JSON.stringify(result.labelFailures.slice(0, 8))}`
  );
  assert(
    result.boundaryFailures.length === 0,
    `${label}: control boundary failures: ${JSON.stringify(result.boundaryFailures.slice(0, 8))}`
  );
  return result;
}

console.log("design.oliumbi end-to-end checks (headless Chrome via CDP)");

try {
  /* ---------- 1. Showcase initial state, title, hero, contrast table ---------- */
  await test("Showcase loads with title, immediate hero content, 16 designer cells and live contrast values", async () => {
    await openBase();
    await setTheme("dark");
    await browser.call(() => localStorage.clear());
    await browser.reload("document.readyState === 'complete' && document.querySelectorAll('.editor-cell').length === 16");
    await browser.waitFor(waitShowcase);
    const info = await browser.call(() => {
      const hero = document.querySelector(".hero-title");
      const heroLine = document.querySelector(".hero-line");
      const square = document.querySelector(".hero-square");
      const heroStyle = getComputedStyle(hero);
      const lineStyle = getComputedStyle(heroLine);
      const squareStyle = getComputedStyle(square);
      const rows = Array.from(document.querySelectorAll("#contrast-table tbody tr")).map((row) => ({
        fg: row.dataset.fg,
        bg: row.dataset.bg,
        kind: row.dataset.kind || "text",
        ratio: row.querySelector("[data-ratio]").textContent,
        level: row.querySelector("[data-level]").textContent,
      }));
      return {
        title: document.title,
        heroRect: hero.getBoundingClientRect().toJSON(),
        heroClip: heroStyle.clipPath,
        heroAnimation: heroStyle.animationName,
        lineClip: lineStyle.clipPath,
        lineAnimation: lineStyle.animationName,
        lineOpacity: lineStyle.opacity,
        squareAnimation: squareStyle.animationName,
        squareClip: squareStyle.clipPath,
        rows,
        cells: document.querySelectorAll(".editor-cell").length,
        signalCells: document.querySelectorAll(".editor-cell.is-signal").length,
        disabledCells: document.querySelectorAll(".editor-cell:disabled").length,
        tableRoles: document.querySelectorAll("#contrast-table [role]").length,
      };
    });
    assertEqual(info.title, SHOWCASE_TITLE, "Showcase title");
    assert(info.heroRect.height > 40 && info.heroRect.width > 100, "Hero title must be laid out and visible");
    assertEqual(info.heroClip, "none", "Hero title clip-path");
    assertEqual(info.heroAnimation, "none", "Hero title animation");
    assertEqual(info.lineClip, "none", "Hero line clip-path");
    assertEqual(info.lineAnimation, "none", "Hero line animation");
    assertEqual(info.lineOpacity, "1", "Hero line opacity");
    assertEqual(info.squareAnimation, "none", "Hero square animation");
    assertEqual(info.squareClip, "none", "Hero square clip-path");
    assertEqual(info.rows.length, 30, "contrast rows");
    assert(info.rows.every((row) => row.ratio !== "—" && row.level && row.level !== "Fail"), "all contrast rows computed and passing");
    assert(info.rows.every((row) => !/AA Large/i.test(row.level)), "no loose AA Large label");
    assert(info.rows.filter((row) => row.kind === "ui").every((row) => row.level === "UI pass"), "UI rows report UI pass");
    assert(info.rows.filter((row) => row.kind === "text").every((row) => ["AA", "AAA"].includes(row.level)), "text rows report AA/AAA");
    assertEqual(info.cells, 16, "Mark designer cells exist after clear reload");
    assertEqual(info.signalCells, 4, "Mark designer Signal cells");
    assertEqual(info.disabledCells, 4, "Mark designer disabled Signal cells");
    assertEqual(info.tableRoles, 0, "native contrast table carries no redundant ARIA roles");
  });

  await test("Skip link focuses main without changing route on Showcase, Documentation and Mark designer", async () => {
    await openBase();
    const before = await browser.evaluate("location.hash");
    await browser.call(() => {
      const link = document.querySelector(".skip-link");
      link.focus();
      link.click();
    });
    let info = await browser.call(() => ({ activeId: document.activeElement.id, hash: location.hash, view: document.body.dataset.view }));
    assertEqual(info.activeId, "main", "skip link focuses main on Showcase");
    assertEqual(info.hash, before, "Skip link keeps the Showcase route/hash");
    assertEqual(info.view, "showcase", "Skip link keeps Showcase view");

    await gotoDoc("color", "Color");
    const docHash = await browser.evaluate("location.hash");
    await browser.call(() => {
      const link = document.querySelector(".skip-link");
      link.focus();
      link.click();
    });
    info = await browser.call(() => ({ activeId: document.activeElement.id, hash: location.hash, view: document.body.dataset.view }));
    assertEqual(info.activeId, "main", "skip link focuses main on Documentation");
    assertEqual(info.hash, docHash, "Skip link keeps the Documentation route");
    assertEqual(info.view, "docs", "Skip link keeps Documentation view");

    await gotoHash("#/designer", waitDesigner);
    const designerHash = await browser.evaluate("location.hash");
    await browser.call(() => {
      const link = document.querySelector(".skip-link");
      link.focus();
      link.click();
    });
    info = await browser.call(() => ({ activeId: document.activeElement.id, hash: location.hash, view: document.body.dataset.view }));
    assertEqual(info.activeId, "main", "skip link focuses main on Mark designer");
    assertEqual(info.hash, designerHash, "Skip link keeps the Mark designer route");
    assertEqual(info.view, "designer", "Skip link keeps Mark designer view");
  });

  /* ---------- 2. Routing, focus, titles, malformed hash, docs error ---------- */
  await test("Routes reset titles, docs focus H1 and announce loading, malformed hash is graceful, errors are user-facing", async () => {
    await openBase();
    await gotoHash("#/docs", waitDocsIndex);
    let info = await browser.call(() => ({
      title: document.title,
      activeId: document.activeElement.id,
      liveOnArticle: document.getElementById("doc-article").getAttribute("aria-live"),
      status: document.getElementById("doc-status")?.getAttribute("role"),
      indexLinks: document.querySelectorAll("#doc-article .docs-index-link").length,
      sidebarLinks: document.querySelectorAll(".docs-nav .docs-link").length,
    }));
    assertEqual(info.title, "Documentation — design.oliumbi", "docs index title");
    assertEqual(info.activeId, "docs-cover-title", "docs index focuses its cover heading");
    assertEqual(info.liveOnArticle, null, "#doc-article must not be aria-live");
    assertEqual(info.status, "status", "small doc status region exists");
    assertEqual(info.indexLinks, 31, "docs index lists 31 documents");
    assert(info.sidebarLinks >= 32, "sidebar includes index + 31 docs");

    await gotoDoc("color", "Color");
    info = await browser.call(() => ({
      title: document.title,
      activeTag: document.activeElement.tagName,
      activeText: document.activeElement.textContent.trim(),
      statusText: document.getElementById("doc-status").textContent,
      timeline: Boolean(document.querySelector(".doc-timeline")),
    }));
    assertEqual(info.title, "Color — design.oliumbi Documentation", "doc title");
    assertEqual(info.activeTag, "H1", "focus moves to document H1");
    assertEqual(info.activeText, "Color", "H1 focused");
    assert(/loaded/i.test(info.statusText), `status announces loaded doc, got "${info.statusText}"`);
    assert(info.timeline, "document timeline present");

    // Malformed percent encoding should not throw and should show the index with a friendly notice.
    const errorsBefore = browser.pageErrors.length;
    await gotoHash("#/docs/%", "document.body.dataset.view === 'docs' && Boolean(document.querySelector('.doc-notice'))", "malformed docs fallback");
    info = await browser.call(() => ({
      title: document.title,
      notice: document.querySelector(".doc-notice")?.textContent.trim(),
      hasCover: Boolean(document.getElementById("docs-cover-title")),
      activeTag: document.activeElement.tagName,
      errorsCount: document.querySelectorAll(".doc-error").length,
    }));
    assertEqual(browser.pageErrors.length, errorsBefore, "Malformed hash produced no uncaught page exception");
    assert(info.hasCover, "malformed docs hash falls back to the Documentation index");
    assertEqual(info.notice, "That document address could not be read. Choose a document from the index.", "friendly malformed notice");
    assertEqual(info.title, "Documentation — design.oliumbi", "malformed docs title resets to Documentation");
    assertEqual(info.activeTag, "H1", "malformed docs fallback focuses the index H1");

    await gotoHash("#/docs/does-not-exist", "document.body.dataset.view === 'docs' && Boolean(document.querySelector('#doc-article .doc-title'))", "not found doc");
    info = await browser.call(() => ({
      title: document.title,
      text: document.querySelector("#doc-article .doc-title").textContent,
      activeTag: document.activeElement.tagName,
    }));
    assertEqual(info.title, "Not found — design.oliumbi Documentation", "not found title");
    assertIncludes(info.text, "No document called", "not found heading");
    assertEqual(info.activeTag, "H1", "not found focuses H1");

    // Docs load error: override fetch for one uncached document, check friendly copy + retry.
    await browser.call(() => {
      window.__originalFetch = window.fetch;
      window.fetch = () => Promise.resolve(new Response("unavailable", { status: 500 }));
    });
    await gotoHash("#/docs/performance", "document.querySelector('#doc-article .doc-error')", "doc error state");
    info = await browser.call(() => ({
      title: document.title,
      bodyText: document.body.innerText,
      errorText: document.querySelector(".doc-error").innerText,
      alertRole: document.querySelector(".doc-error").getAttribute("role"),
      retry: Boolean(document.querySelector("[data-retry-doc]")),
      activeTag: document.activeElement.tagName,
      statusText: document.getElementById("doc-status").textContent,
    }));
    assertEqual(info.title, "Performance — design.oliumbi Documentation", "failed doc keeps its route title");
    assert(info.errorText.includes("Could not load the document. Make sure the repository is served over HTTP and try again."), "friendly docs error copy");
    assert(!/npx\s+serve/i.test(info.bodyText), "docs UI must not contain npx serve");
    assert(!/HTTP 500/.test(info.errorText), "raw HTTP error must not leak into docs error UI");
    assertEqual(info.alertRole, "alert", "docs error uses alert role");
    assert(info.retry, "docs error offers Try again");
    assertEqual(info.activeTag, "H1", "docs error focuses its H1");
    assertEqual(info.statusText, "Could not load the document.", "status announces error");
    await browser.call(() => {
      window.fetch = window.__originalFetch;
    });
    await browser.click("[data-retry-doc]");
    await browser.waitFor(docLoadedWait("Performance"), { label: "retry loads document" });
    info = await browser.call(() => ({
      title: document.title,
      heading: document.querySelector("#doc-article .doc-body h1")?.textContent.trim(),
      errorGone: !document.querySelector(".doc-error"),
      activeTag: document.activeElement.tagName,
    }));
    assertEqual(info.title, "Performance — design.oliumbi Documentation", "retried doc title");
    assertEqual(info.heading, "Performance", "retried doc content loaded");
    assert(info.errorGone, "error replaced after retry");
    assertEqual(info.activeTag, "H1", "retry moves focus to H1");

    // Returning to Showcase resets document.title.
    await gotoHash("#top", waitShowcase);
    assertEqual(await browser.evaluate("document.title"), SHOWCASE_TITLE, "Showcase title resets after docs");
    await gotoHash("#/designer", waitDesigner);
    assertEqual(await browser.evaluate("document.title"), "Mark designer — design.oliumbi", "designer title");
    await gotoHash("#top", waitShowcase);
    assertEqual(await browser.evaluate("document.title"), SHOWCASE_TITLE, "Showcase title resets after designer");
  });

  await test("Theme persists across reload and recomputes live values and contrast rows", async () => {
    await openBase();
    await setTheme("light");
    let info = await browser.call(() => ({
      theme: document.documentElement.dataset.theme,
      stored: localStorage.getItem("design-oliumbi-theme"),
      lightPressed: document.querySelector('[data-set-theme="light"]').getAttribute("aria-pressed"),
      darkPressed: document.querySelector('[data-set-theme="dark"]').getAttribute("aria-pressed"),
      modeLabel: document.querySelector("[data-mode-label]").textContent,
      bg: document.querySelector('[data-color="--bg"]').textContent,
    }));
    assertEqual(info.theme, "light", "light theme applied");
    assertEqual(info.stored, "light", "light theme stored");
    assertEqual(info.lightPressed, "true", "light toggle pressed");
    assertEqual(info.darkPressed, "false", "dark toggle unpressed");
    assertEqual(info.modeLabel, "Light", "mode label updated");
    await browser.reload("document.readyState === 'complete' && document.querySelectorAll('.editor-cell').length === 16");
    await browser.waitFor(waitShowcase);
    info = await browser.call(() => ({
      theme: document.documentElement.dataset.theme,
      lightPressed: document.querySelector('[data-set-theme="light"]').getAttribute("aria-pressed"),
      firstLevel: document.querySelector("#contrast-table [data-level]").textContent,
    }));
    assertEqual(info.theme, "light", "light theme persists after reload");
    assertEqual(info.lightPressed, "true", "light toggle state persists");
    assertEqual(info.firstLevel, "AAA", "contrast table computed after reload");
    await setTheme("dark");
    assertEqual(await browser.evaluate("document.documentElement.dataset.theme"), "dark", "back to dark");
  });

  /* ---------- 3. Docs copy controls & table focusability ------------------- */
  await test("Documentation code blocks have always-visible 44px copy controls with success/failure textual state", async () => {
    await gotoDoc("color", "Color");
    const info = await browser.call(() => {
      const blocks = Array.from(document.querySelectorAll("#doc-article .code-block"));
      return blocks.map((block) => {
        const button = block.querySelector(".copy-control");
        const rect = button ? button.getBoundingClientRect() : null;
        const pre = block.querySelector("pre");
        const preStyle = pre ? getComputedStyle(pre) : null;
        return {
          buttons: blocks.length,
          hasIcon: Boolean(button?.querySelector("svg")),
          width: rect?.width,
          height: rect?.height,
          opacity: button ? getComputedStyle(button).opacity : null,
          ariaLabel: button?.getAttribute("aria-label"),
          title: button?.getAttribute("title"),
          paddingRight: preStyle?.paddingRight,
          statusRole: block.querySelector("[data-copy-status]")?.getAttribute("role"),
        };
      });
    });
    assert(info.length >= 1, "Color doc has at least one code block");
    for (const block of info) {
      assert(block.buttons >= 1, "copy control present");
      assert(block.hasIcon, "copy control has Lucide SVG");
      assert(block.width === 44 && block.height === 44, `copy control must be 44x44, got ${block.width}x${block.height}`);
      assert(block.opacity === "1", "copy control always visible");
      assertEqual(block.ariaLabel, "Copy code", "copy accessible name");
      assertEqual(block.title, "Copy code", "copy title");
      assert(parseFloat(block.paddingRight) >= 68, `pre reserves padding for copy control, got ${block.paddingRight}`);
      assertEqual(block.statusRole, "status", "copy status live region");
    }
    // Also check on a doc with multiple code blocks (AGENTS) and table wrappers (identity).
    await browser.call(() => {
      window.__copied = null;
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: async (text) => {
            window.__copied = text;
          },
        },
      });
    });
    await browser.click("#doc-article .copy-control");
    await browser.waitFor("document.querySelector('#doc-article .copy-control').classList.contains('is-copied')", { label: "copied state" });
    let copyInfo = await browser.call(() => {
      const button = document.querySelector("#doc-article .copy-control");
      return {
        copied: window.__copied,
        label: button.getAttribute("aria-label"),
        title: button.getAttribute("title"),
        status: button.closest(".code-block").querySelector("[data-copy-status]").textContent,
        hasCheck: button.querySelector("svg").innerHTML.includes("M20 6 9 17l-5-5"),
        width: button.getBoundingClientRect().width,
        height: button.getBoundingClientRect().height,
      };
    });
    assert(typeof copyInfo.copied === "string" && copyInfo.copied.length > 10, "clipboard received code text");
    assertEqual(copyInfo.label, "Copied", "copied aria-label");
    assertEqual(copyInfo.title, "Copied", "copied title");
    assertEqual(copyInfo.status, "Code copied.", "copied live status");
    assert(copyInfo.hasCheck, "icon switches to check");
    assert(copyInfo.width === 44 && copyInfo.height === 44, "copy footprint stays 44x44");

    // Failure path: reject Clipboard API and make the fallback fail.
    await browser.call(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async () => { throw new Error("denied"); } },
      });
      window.__originalExecCommand = document.execCommand;
      document.execCommand = () => false;
    });
    await browser.click("#doc-article .copy-control");
    await browser.waitFor("document.querySelector('#doc-article .copy-control').classList.contains('is-failed')", { label: "copy failed state" });
    copyInfo = await browser.call(() => {
      const button = document.querySelector("#doc-article .copy-control");
      return {
        label: button.getAttribute("aria-label"),
        title: button.getAttribute("title"),
        status: button.closest(".code-block").querySelector("[data-copy-status]").textContent,
      };
    });
    assertEqual(copyInfo.label, "Copy failed", "failure aria-label");
    assertIncludes(copyInfo.title, "Select the code and copy it manually", "failure title gives next step");
    assertIncludes(copyInfo.status, "Could not copy the code", "failure live status");
    await browser.call(() => {
      document.execCommand = window.__originalExecCommand;
    });
  });

  await test("Documentation tables wrap in keyboard-focusable scroll regions with accessible labels", async () => {
    await setViewport(320, 800);
    await gotoDoc("identity", "Identity & marks");
    const info = await browser.call(() => {
      const wraps = Array.from(document.querySelectorAll("#doc-article .doc-table-wrap"));
      return wraps.map((wrap) => ({
        tabindex: wrap.getAttribute("tabindex"),
        role: wrap.getAttribute("role"),
        label: wrap.getAttribute("aria-label"),
        overflow: getComputedStyle(wrap).overflowX,
        clientWidth: wrap.clientWidth,
        scrollWidth: wrap.scrollWidth,
      }));
    });
    assert(info.length >= 2, `identity doc expected multiple tables, got ${info.length}`);
    for (const wrap of info) {
      assertEqual(wrap.tabindex, "0", "table wrapper tabindex");
      assertEqual(wrap.role, "region", "table wrapper role");
      assert(wrap.label && wrap.label.startsWith("Table:"), `table wrapper accessible label, got ${wrap.label}`);
      assert(["auto", "scroll"].includes(wrap.overflow), "table wrapper scrolls horizontally");
    }
    const narrow = info.find((wrap) => wrap.scrollWidth > wrap.clientWidth);
    assert(Boolean(narrow), "at 320px at least one docs table overflows and is scrollable");
    const docOverflow = await browser.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1");
    assert(docOverflow, "documentation page has no horizontal overflow at 320px");
    const focusWorks = await browser.call(() => {
      const wrap = Array.from(document.querySelectorAll("#doc-article .doc-table-wrap")).find((el) => el.scrollWidth > el.clientWidth);
      wrap.focus();
      wrap.scrollLeft = 0;
      return document.activeElement === wrap;
    });
    assert(focusWorks, "table wrapper receives focus");
    await browser.pressKey("ArrowRight", "ArrowRight", 39);
    await browser.sleep(150);
    const scrollLeft = await browser.evaluate("document.querySelector('#doc-article .doc-table-wrap:focus').scrollLeft");
    assert(scrollLeft > 0, `keyboard ArrowRight scrolls focused table wrapper, got scrollLeft ${scrollLeft}`);
    // Visible focus outline
    const outline = await browser.evaluate("getComputedStyle(document.activeElement).outlineStyle");
    assert(outline !== "none", "table wrapper shows focus outline");
    await setViewport(1280, 900);
  });

  /* ---------- 4. Mark designer states, copy guard, persistence ------------- */
  await test("Mark designer exposes 16-cell overlay with truthful add/remove/covered states and disabled Signal region", async () => {
    await browser.call(() => localStorage.removeItem("design-oliumbi-notation"));
    await gotoHash("#/designer", waitDesigner);
    let info = await browser.call(() => {
      const cells = Array.from(document.querySelectorAll(".editor-cell"));
      const free = cells.filter((cell) => !cell.classList.contains("is-signal"));
      const signal = cells.filter((cell) => cell.classList.contains("is-signal"));
      const quadrants = new Set(cells.map((cell) => `${Math.round(cell.getBoundingClientRect().left)}|${Math.round(cell.getBoundingClientRect().top)}`));
      return {
        total: cells.length,
        free: free.length,
        signal: signal.length,
        signalDisabled: signal.every((cell) => cell.disabled),
        signalLabels: signal.map((cell) => cell.getAttribute("aria-label")),
        quadrants: quadrants.size,
        value: document.getElementById("notation-input").value,
        status: document.getElementById("editor-status").textContent,
      };
    });
    assertEqual(info.total, 16, "16 cell buttons");
    assertEqual(info.free, 12, "12 free cell buttons");
    assertEqual(info.signal, 4, "4 Signal-region controls");
    assert(info.signalDisabled, "Signal-region controls are disabled");
    assert(info.signalLabels.every((label) => /fixed Signal square/.test(label)), "Signal controls labelled as fixed");
    assertEqual(info.quadrants, 16, "cells cover the 4x4 quadrants");

    const custom = "sqr 1,1\nsqr 2,1-2";
    await browser.call((value) => {
      const input = document.getElementById("notation-input");
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }, custom);
    info = await browser.call(() => {
      const get = (key) => {
        const cell = document.querySelector(`.editor-cell[data-cell="${key}"]`);
        return {
          pressed: cell.getAttribute("aria-pressed"),
          label: cell.getAttribute("aria-label"),
          state: cell.dataset.state,
          single: cell.classList.contains("is-single"),
          covered: cell.classList.contains("is-covered"),
        };
      };
      return { c11: get("1,1"), c21: get("2,1"), c22: get("2,2"), c31: get("3,1") };
    });
    assertEqual(info.c11.pressed, "true", "single square is pressed");
    assertEqual(info.c11.label, "Remove sqr 1,1", "single square label");
    assert(info.c11.single, "single class");
    assertEqual(info.c21.pressed, null, "covered cell has no aria-pressed");
    assertEqual(info.c21.label, "Cell 2, 1 is covered by another shape", "covered cell label");
    assert(info.c21.covered && info.c22.covered, "covered classes");
    assertEqual(info.c31.pressed, "false", "free cell unpressed");
    assertEqual(info.c31.label, "Add sqr 3,1", "free cell label");

    // Clicking a covered cell announces state and does not change notation.
    await browser.click('.editor-cell[data-cell="2,1"]');
    info = await browser.call(() => ({
      value: document.getElementById("notation-input").value,
      status: document.getElementById("editor-status").textContent,
      state: document.getElementById("editor-status").dataset.state,
    }));
    assertEqual(info.value, custom, "covered click leaves notation unchanged");
    assertEqual(info.status, "Cell 2, 1 is covered by another shape.", "covered click announces state");
    assertEqual(info.state, "info", "covered status is informational");

    // Click free cell adds sqr.
    await browser.click('.editor-cell[data-cell="3,1"]');
    info = await browser.call(() => ({
      value: document.getElementById("notation-input").value,
      pressed: document.querySelector('.editor-cell[data-cell="3,1"]').getAttribute("aria-pressed"),
      label: document.querySelector('.editor-cell[data-cell="3,1"]').getAttribute("aria-label"),
    }));
    assert(info.value.endsWith("sqr 3,1"), "free cell click appends sqr 3,1");
    assertEqual(info.pressed, "true", "new single cell pressed");
    assertEqual(info.label, "Remove sqr 3,1", "new single cell remove label");

    // Click single cell removes it.
    await browser.click('.editor-cell[data-cell="1,1"]');
    info = await browser.call(() => ({
      value: document.getElementById("notation-input").value,
      label: document.querySelector('.editor-cell[data-cell="1,1"]').getAttribute("aria-label"),
      pressed: document.querySelector('.editor-cell[data-cell="1,1"]').getAttribute("aria-pressed"),
    }));
    assert(!info.value.includes("sqr 1,1"), "single cell click removes sqr 1,1");
    assertEqual(info.label, "Add sqr 1,1", "removed cell becomes free");
    assertEqual(info.pressed, "false", "removed cell unpressed");

    // Grid toggle semantics.
    const gridOn = await browser.evaluate("document.getElementById('editor-grid-toggle').getAttribute('aria-pressed')");
    await browser.click("#editor-grid-toggle");
    const gridAfter = await browser.call(() => ({
      pressed: document.getElementById("editor-grid-toggle").getAttribute("aria-pressed"),
      hidden: document.getElementById("editor-cells").classList.contains("is-grid-hidden"),
    }));
    assertEqual(gridOn, "true", "grid toggle starts pressed");
    assertEqual(gridAfter.pressed, "false", "grid toggle unpressed");
    assert(gridAfter.hidden, "grid outlines hidden when toggled off");
    await browser.click("#editor-grid-toggle");
    assertEqual(await browser.evaluate("document.getElementById('editor-grid-toggle').getAttribute('aria-pressed')"), "true", "grid toggle on again");
  });

  await test("Mark designer parser feedback keeps height, blocks Copy SVG on errors, supports success/failure copy and trailing comments", async () => {
    await gotoHash("#/designer", waitDesigner);
    await browser.call(() => {
      window.__copied = "untouched";
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async (text) => { window.__copied = text; } },
      });
    });
    // Valid state height
    const validHeight = await browser.call(() => {
      const input = document.getElementById("notation-input");
      input.value = "sqr 1,1 # trailing comment";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      const errors = document.getElementById("editor-errors");
      return { height: errors.getBoundingClientRect().height, padding: getComputedStyle(errors).padding };
    });
    assertEqual(await browser.evaluate("document.getElementById('notation-input').getAttribute('aria-invalid')"), "false", "valid notation not invalid");
    assertEqual(await browser.evaluate("document.querySelectorAll('#editor-errors li').length"), 0, "no error items while valid");
    assertEqual(await browser.evaluate("document.getElementById('notation-copy').disabled"), false, "copy enabled while valid");
    // Parse failure (invalid command) reserves same height, reports line, disables copy.
    const invalidInfo = await browser.call(() => {
      const input = document.getElementById("notation-input");
      input.value = "sqr 1,1\nsqr 9,9 # bad";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      const errors = document.getElementById("editor-errors");
      const copy = document.getElementById("notation-copy");
      return {
        height: errors.getBoundingClientRect().height,
        invalid: input.getAttribute("aria-invalid"),
        errors: Array.from(errors.querySelectorAll("li")).map((li) => li.textContent),
        copyDisabled: copy.disabled,
        copyTitle: copy.title,
        status: document.getElementById("editor-status").textContent,
      };
    });
    assert(Math.abs(invalidInfo.height - validHeight.height) < 1, `reserved parser height must not shift (${validHeight.height} -> ${invalidInfo.height})`);
    assertEqual(invalidInfo.invalid, "true", "invalid notation marks aria-invalid");
    assert(invalidInfo.errors.length === 1 && /Line 2/.test(invalidInfo.errors[0]), "error reports line 2");
    assertEqual(invalidInfo.copyDisabled, true, "Copy SVG disabled on parse errors");
    assertIncludes(invalidInfo.copyTitle, "Fix the notation errors", "disabled copy title explains why");
    assert(/1 shape · 1 error/.test(invalidInfo.status), "status shows shape + error count");
    // Clicking disabled copy must not copy partial SVG.
    await browser.call(() => document.getElementById("notation-copy").click());
    assertEqual(await browser.evaluate("window.__copied"), "untouched", "disabled copy does not call clipboard");
    // Re-enable with a valid notation including a trailing comment.
    await browser.call(() => {
      const input = document.getElementById("notation-input");
      input.value = "sqr 1,1 # comment";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    assertEqual(await browser.evaluate("document.getElementById('notation-copy').disabled"), false, "copy re-enabled when valid");
    await browser.click("#notation-copy");
    await browser.waitFor("document.getElementById('notation-copy').classList.contains('is-copied')", { label: "designer copied state" });
    const copyInfo = await browser.call(() => {
      const button = document.getElementById("notation-copy");
      return {
        copied: window.__copied,
        label: document.getElementById("copy-label").textContent,
        status: document.getElementById("editor-status").textContent,
        width: button.getBoundingClientRect().width,
        hasCheck: document.getElementById("copy-icon").innerHTML.includes("M20 6 9 17l-5-5"),
      };
    });
    assert(copyInfo.copied.startsWith("<svg"), "standalone SVG copied");
    assert(copyInfo.copied.includes('fill="#0c0b0a"') && copyInfo.copied.includes('fill="#f6f4f1"') && copyInfo.copied.includes('fill="#f75800"'), "standalone SVG uses root constants");
    assertEqual(copyInfo.label, "Copied", "copy label changes");
    assertEqual(copyInfo.status, "SVG copied.", "copy status");
    assert(copyInfo.hasCheck, "copy icon switches to check");
    await browser.sleep(1950);
    assertEqual(await browser.evaluate("document.getElementById('copy-label').textContent"), "Copy SVG", "copy label resets");
    // Failure path
    await browser.call(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async () => { throw new Error("denied"); } },
      });
      document.execCommand = () => false;
    });
    await browser.click("#notation-copy");
    await browser.waitFor("document.getElementById('notation-copy').classList.contains('is-failed')", { label: "designer copy failed" });
    const failed = await browser.call(() => ({
      status: document.getElementById("editor-status").textContent,
      state: document.getElementById("editor-status").dataset.state,
    }));
    assertEqual(failed.status, "Could not copy the SVG. Try again.", "copy failure announced");
    assertEqual(failed.state, "error", "copy failure status state");
  });

  await test("Mark designer notation persists in URL/storage, restores on reload and shared links, handles malformed param", async () => {
    await browser.call(() => localStorage.removeItem("design-oliumbi-notation"));
    await gotoHash("#/designer", `location.hash.startsWith("#/designer?notation=") && document.getElementById("notation-input").value === ${JSON.stringify(DEFAULT_NOTATION)}`, "plain designer loads default notation");
    let info = await browser.call(() => ({
      value: document.getElementById("notation-input").value,
      hash: location.hash,
    }));
    assertEqual(info.value, DEFAULT_NOTATION, "plain #/designer loads default when storage is empty");
    assert(info.hash.startsWith("#/designer?notation="), "URL canonicalizes notation");

    const custom = "arc 1-2,1-2 !br\nsqr 2,2 # note";
    await browser.call((value) => {
      const input = document.getElementById("notation-input");
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }, custom);
    info = await browser.call(() => ({
      hash: location.hash,
      stored: localStorage.getItem("design-oliumbi-notation"),
      decoded: new URLSearchParams(location.hash.split("?")[1]).get("notation"),
      path: document.querySelector("#mark-preview-svg path").getAttribute("d"),
    }));
    assert(info.hash.startsWith("#/designer?notation="), "hash contains notation query");
    assertEqual(info.stored, custom, "localStorage persists notation");
    assertEqual(info.decoded, custom, "hash query round-trips notation");

    await browser.reload(`document.readyState === 'complete' && document.body.dataset.view === 'designer' && document.querySelectorAll('.editor-cell').length === 16`);
    info = await browser.call(() => ({
      value: document.getElementById("notation-input").value,
      hash: location.hash,
      stored: localStorage.getItem("design-oliumbi-notation"),
    }));
    assertEqual(info.value, custom, "reload restores persisted notation");
    assertEqual(info.stored, custom, "storage survives reload");

    // Shared link in a new document load with different notation wins over stored value.
    const shared = "tri 1-2,1-2 !tl\nsqr 4,4";
    const sharedUrl = `${base}#/designer?notation=${encodeURIComponent(shared)}`;
    await browser.navigate(sharedUrl, "document.readyState === 'complete' && document.body.dataset.view === 'designer' && document.querySelectorAll('.editor-cell').length === 16");
    info = await browser.call(() => ({
      value: document.getElementById("notation-input").value,
      stored: localStorage.getItem("design-oliumbi-notation"),
      preview: document.querySelector("#mark-preview-svg path").getAttribute("d"),
      status: document.getElementById("editor-status").textContent,
    }));
    assertEqual(info.value, shared, "shared link restores its notation");
    assertEqual(info.stored, shared, "shared link updates storage");
    assert(info.preview.length > 0, "preview renders shared notation");
    assertEqual(info.status, "2 shapes", "shared notation parses");

    // Plain #/designer now restores stored notation.
    await browser.call(() => { location.hash = "#/designer"; });
    await browser.waitFor("location.hash.startsWith('#/designer?notation=')", { label: "plain designer canonicalizes stored notation" });
    assertEqual(await browser.evaluate("document.getElementById('notation-input').value"), shared, "plain #/designer restores stored notation");

    // Malformed notation query does not throw and renders.
    const errorsBefore = browser.pageErrors.length;
    await browser.navigate(`${base}#/designer?notation=%E0%A4%A`, "document.readyState === 'complete' && document.body.dataset.view === 'designer' && document.querySelectorAll('.editor-cell').length === 16");
    assertEqual(browser.pageErrors.length, errorsBefore, "malformed notation query produced no uncaught exception");
    assertEqual(await browser.evaluate("document.body.dataset.view"), "designer", "malformed notation still opens designer");
    assertEqual(await browser.evaluate("document.querySelectorAll('.editor-cell').length"), 16, "malformed notation still renders cells");
  });

  /* ---------- 5. Motion rules ---------------------------------------------- */
  await test("Motion: section Rule draw is 220ms, demos replay only on click, inversion target is not a button, ticks avoid layout animation", async () => {
    await openBase();
    const motionInfo = await browser.call(() => {
      const sectionBefore = getComputedStyle(document.querySelector(".section-head"), "::before");
      const demo = document.querySelector('[data-demo="rule"]');
      const invert = document.querySelector("[data-invert]");
      return {
        sectionDuration: sectionBefore.transitionDuration,
        sectionProperty: sectionBefore.transitionProperty,
        demoPlayingBefore: demo.classList.contains("is-playing"),
        invertTag: invert.tagName,
        invertTabIndex: invert.tabIndex,
        invertRole: invert.getAttribute("role"),
      };
    });
    assertEqual(motionInfo.sectionDuration, "0.22s", "section-head Rule draw uses --duration-base 220ms");
    assertIncludes(motionInfo.sectionProperty, "transform", "section-head rule transitions transform");
    assertEqual(motionInfo.demoPlayingBefore, false, "demo not playing initially");
    assertEqual(motionInfo.invertTag, "SPAN", "inversion specimen is non-interactive span");
    assertEqual(motionInfo.invertTabIndex, -1, "inversion target not tabbable");
    assertEqual(motionInfo.invertRole, null, "inversion target has no button role");

    // Hover/enter must not autoplay.
    await browser.call(() => {
      const demo = document.querySelector('[data-demo="rule"]');
      demo.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
      demo.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
    });
    await browser.sleep(80);
    assertEqual(await browser.evaluate("document.querySelector('[data-demo=\"rule\"]').classList.contains('is-playing')"), false, "hover does not autoplay demo");
    // Click replay only.
    await browser.click('[data-demo="rule"] [data-replay]');
    assertEqual(await browser.evaluate("document.querySelector('[data-demo=\"rule\"]').classList.contains('is-playing')"), true, "Replay click plays demo");
    // Inversion replay toggles class on target (keyboard accessible through Replay).
    await browser.click('[data-demo="invert"] [data-replay]');
    await browser.sleep(60);
    assertEqual(await browser.evaluate("document.querySelector('[data-invert]').classList.contains('is-inverted')"), true, "Replay previews inversion");
    // Timeline ticks: no width/height transition + inverse focus token.
    await gotoDoc("color", "Color");
    // Establish keyboard modality so programmatic focus matches :focus-visible.
    await browser.pressKey("Tab", "Tab", 9);
    const tickInfo = await browser.call(() => {
      const tick = document.querySelector(".timeline-ticks span");
      const style = getComputedStyle(tick);
      const timelineEl = document.querySelector(".doc-timeline");
      const timeline = getComputedStyle(timelineEl);
      const rootFocus = getComputedStyle(document.documentElement).getPropertyValue("--focus").trim();
      const range = document.querySelector(".timeline-range");
      range.focus();
      const rangeStyle = getComputedStyle(range);
      return {
        property: style.transitionProperty,
        duration: style.transitionDuration,
        focusVar: timeline.getPropertyValue("--focus").trim(),
        focusInverseVar: timeline.getPropertyValue("--focus-inverse").trim(),
        rootFocus,
        rangeOutlineColor: rangeStyle.outlineColor,
        rangeOutlineStyle: rangeStyle.outlineStyle,
        rangeOutlineWidth: rangeStyle.outlineWidth,
      };
    });
    assert(!/\b(width|height|top|left)\b/.test(tickInfo.property), `timeline tick transition only transform/background, got ${tickInfo.property}`);
    assert(tickInfo.focusInverseVar.length > 0, "timeline exposes --focus-inverse");
    assertEqual(tickInfo.focusVar, tickInfo.focusInverseVar, "timeline sets local --focus to --focus-inverse");
    assert(tickInfo.focusVar !== tickInfo.rootFocus, "timeline focus differs from root --focus");
    assert(tickInfo.rangeOutlineStyle !== "none" && parseFloat(tickInfo.rangeOutlineWidth) >= 2, "timeline range shows focus outline");
  });

  /* ---------- 6. Rendered measure ----------------------------------------- */
  await test("Reading measure renders at ≈ 76–84 average characters at 16px Geist", async () => {
    await setViewport(1280, 900);
    await openBase();
    const measure = await browser.call(() => {
      const context = document.createElement("canvas").getContext("2d");
      context.font = "400 16px Geist, Inter, sans-serif";
      const sample =
        "The quiet grid aligns and orders elements before any styling. " +
        "Signal is the only accent hue in the system. It marks the single most important thing in a view. " +
        "A design language for consistent, calm, angular interfaces and for the language, type and space around them.";
      const avgWidth = context.measureText(sample).width / sample.length;
      const maxWidth = parseFloat(getComputedStyle(document.querySelector(".prose")).maxWidth);
      return {
        avgWidth,
        maxWidth,
        charsPerLine: maxWidth / avgWidth,
        hasGeist: document.fonts.check("16px Geist"),
        measureToken: getComputedStyle(document.documentElement).getPropertyValue("--layout-measure").trim(),
        proseToken: getComputedStyle(document.documentElement).getPropertyValue("--layout-prose").trim(),
      };
    });
    assert(measure.hasGeist, "Geist font is loaded");
    assertEqual(measure.measureToken, "38rem", "--layout-measure token is 38rem");
    assertEqual(measure.proseToken, "38rem", "--layout-prose token is 38rem");
    assertEqual(Math.round(measure.maxWidth), 608, ".prose max-width resolves to 608px");
    assert(
      measure.charsPerLine >= 74 && measure.charsPerLine <= 88,
      `rendered measure ${measure.charsPerLine.toFixed(1)} chars/line outside 74–88 (avg char ${measure.avgWidth.toFixed(2)}px)`
    );
    assert(parseFloat(measure.maxWidth) / 16 !== 68 * 9.6, "measure is not ch-derived");
    await gotoDoc("color", "Color");
    const docMeasure = await browser.call(() => {
      const p = document.querySelector("#doc-article .doc-body p");
      return { maxWidth: parseFloat(getComputedStyle(p).maxWidth), width: p.getBoundingClientRect().width };
    });
    assertEqual(Math.round(docMeasure.maxWidth), 608, "documentation paragraph max-width uses --layout-measure");
    assert(docMeasure.width <= 608.5, "documentation paragraph does not exceed the measure");
  });

  /* ---------- 7. Responsive widths ---------------------------------------- */
  await test("Responsive Showcase topbar fits without overlap/clipping at 320–1440 widths and heights match --topbar-h", async () => {
    await setViewport(1280, 900);
    await openBase();
    const widths = [320, 360, 390, 832, 860, 900, 1000, 1024, 1100, 1280, 1440];
    for (const width of widths) {
      await setViewport(width, 900);
      await gotoHash("#top", waitShowcase);
      await browser.call(() => window.scrollTo(0, 0));
      await browser.sleep(60);
      const info = await browser.call(() => {
        const rect = (el) => {
          const r = el.getBoundingClientRect();
          return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
        };
        const rootStyle = getComputedStyle(document.documentElement);
        const topbarVar = rootStyle.getPropertyValue("--topbar-h").trim();
        const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize);
        const expectedTopbarHeight = parseFloat(topbarVar) * remPx;
        const topbar = document.querySelector(".topbar");
        const inner = document.querySelector(".topbar-inner");
        const innerStyle = getComputedStyle(inner);
        const innerContentLeft = inner.getBoundingClientRect().left + parseFloat(innerStyle.paddingLeft);
        const innerContentRight = inner.getBoundingClientRect().right - parseFloat(innerStyle.paddingRight);
        const brand = document.querySelector(".brand");
        const viewSwitch = document.querySelector(".view-switch");
        const tools = document.querySelector(".topbar-tools");
        const controls = Array.from(document.querySelectorAll(".topbar button, .topbar a")).filter((el) => {
          const style = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return style.display !== "none" && style.visibility !== "hidden" && r.width > 0 && r.height > 0;
        });
        const visibleGroups = [brand, viewSwitch, ...Array.from(tools.children).filter((el) => getComputedStyle(el).display !== "none" && el.getBoundingClientRect().width > 0)];
        const overlaps = [];
        for (let i = 0; i < visibleGroups.length; i += 1) {
          for (let j = i + 1; j < visibleGroups.length; j += 1) {
            const a = visibleGroups[i].getBoundingClientRect();
            const b = visibleGroups[j].getBoundingClientRect();
            const overlapX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const overlapY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (overlapX > 0.5 && overlapY > 0.5) overlaps.push([visibleGroups[i].className, visibleGroups[j].className, Math.round(overlapX), Math.round(overlapY)]);
          }
        }
        return {
          width: window.innerWidth,
          clientWidth: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          topbarVar,
          expectedTopbarHeight,
          actualTopbarHeight: topbar.getBoundingClientRect().height,
          topbarRect: rect(topbar),
          innerScrollWidth: inner.scrollWidth,
          innerClientWidth: inner.clientWidth,
          innerContentLeft,
          innerContentRight,
          visibleGroups: visibleGroups.map((el) => ({ cls: el.className, rect: rect(el) })),
          controls: controls.map((el) => {
            const r = el.getBoundingClientRect();
            return { tag: el.tagName, text: el.textContent.trim().slice(0, 24), left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height, scrollWidth: el.scrollWidth, clientWidth: el.clientWidth, isSegmented: Boolean(el.closest(".segmented")) };
          }),
          overlaps,
          segmentedButtons: Array.from(document.querySelectorAll(".view-switch .segmented-btn")).map((el) => ({ text: el.textContent.trim(), scrollWidth: el.scrollWidth, clientWidth: el.clientWidth, width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height })),
        };
      });
      assert(info.scrollWidth <= info.clientWidth + 1, `${width}px: horizontal document overflow ${info.scrollWidth} > ${info.clientWidth}`);
      assert(Math.abs(info.actualTopbarHeight - info.expectedTopbarHeight) <= 1, `${width}px: topbar height ${info.actualTopbarHeight} does not match --topbar-h ${info.topbarVar} (${info.expectedTopbarHeight}px)`);
      const expectedH = width <= 352 ? 168 : width < 896 ? 112 : 64;
      assertEqual(Math.round(info.actualTopbarHeight), expectedH, `${width}px topbar row height`);
      assert(info.innerScrollWidth <= info.innerClientWidth + 1, `${width}px: topbar inner content overflows (${info.innerScrollWidth} > ${info.innerClientWidth})`);
      assert(info.overlaps.length === 0, `${width}px: topbar overlap ${JSON.stringify(info.overlaps)}`);
      for (const control of info.controls) {
        assert(control.left >= info.innerContentLeft - 1.5 && control.right <= info.innerContentRight + 1.5, `${width}px: topbar control clipped (${control.text} ${control.left.toFixed(1)}..${control.right.toFixed(1)} vs ${info.innerContentLeft.toFixed(1)}..${info.innerContentRight.toFixed(1)})`);
        assert(control.top >= 0 && control.bottom <= info.actualTopbarHeight + 1, `${width}px: topbar control outside bar height (${control.text})`);
        if (control.tag === "BUTTON" || control.isSegmented) {
          assert(control.height >= 44 - 0.5, `${width}px: topbar control below 44px height (${control.text} = ${control.height})`);
          assert(control.width >= 44 - 0.5, `${width}px: topbar control below 44px width (${control.text} = ${control.width})`);
        }
      }
      for (const button of info.segmentedButtons) {
        assert(button.scrollWidth <= button.clientWidth + 1, `${width}px: view-switch label overflows: ${button.text} (${button.scrollWidth} > ${button.clientWidth})`);
        assert(button.height >= 44 - 0.5, `${width}px: view-switch button below 44px (${button.height})`);
      }
    }
    await setViewport(1280, 900);
  });

  await test("Responsive Mark designer: no clipped actions and ≥ 44px free-cell targets at 320, 360, 390, desktop", async () => {
    for (const width of [320, 360, 390, 1000]) {
      await setViewport(width, 900);
      await gotoHash("#/designer", waitDesigner);
      await browser.sleep(80);
      const info = await browser.call(() => {
        const shell = document.querySelector(".designer-shell").getBoundingClientRect();
        const actions = document.querySelector(".editor-actions").getBoundingClientRect();
        const buttons = Array.from(document.querySelectorAll(".editor-actions .btn")).map((el) => {
          const r = el.getBoundingClientRect();
          return { label: el.textContent.trim(), left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height };
        });
        const cells = Array.from(document.querySelectorAll(".editor-cell:not(.is-signal)")).map((el) => {
          const r = el.getBoundingClientRect();
          return { width: r.width, height: r.height, left: r.left, right: r.right, top: r.top, bottom: r.bottom };
        });
        const copy = document.getElementById("notation-copy").getBoundingClientRect();
        return {
          shell: { left: shell.left, right: shell.right, width: shell.width },
          actions: { left: actions.left, right: actions.right, width: actions.width },
          buttons,
          copy: { left: copy.left, right: copy.right, width: copy.width, height: copy.height },
          cells,
          docScrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        };
      });
      assert(info.docScrollWidth <= info.clientWidth + 1, `${width}px designer: document horizontal overflow`);
      assert(info.buttons.length === 2, `${width}px designer: two actions expected`);
      for (const button of info.buttons) {
        assert(button.left >= info.shell.left - 0.5 && button.right <= info.shell.right + 0.5, `${width}px designer: action "${button.label}" clipped by shell (${button.left.toFixed(1)}..${button.right.toFixed(1)} vs shell ${info.shell.left.toFixed(1)}..${info.shell.right.toFixed(1)})`);
        assert(button.height >= 44 - 0.5 && button.width >= 44 - 0.5, `${width}px designer: action "${button.label}" below 44px`);
      }
      assert(info.actions.right <= info.shell.right + 0.5, `${width}px designer: editor-actions extends past shell (${info.actions.right.toFixed(1)} > ${info.shell.right.toFixed(1)})`);
      assert(info.copy.right <= info.shell.right + 0.5, `${width}px designer: Copy SVG clipped (${info.copy.right.toFixed(1)} > ${info.shell.right.toFixed(1)})`);
      assert(info.cells.length === 12, "12 free cells expected");
      for (const cell of info.cells) {
        assert(cell.width >= 44 - 0.5 && cell.height >= 44 - 0.5, `${width}px designer: cell hit target below 44px (${cell.width.toFixed(1)} x ${cell.height.toFixed(1)})`);
      }
    }
    await setViewport(1280, 900);
  });

  await test("Docs mobile navigation uses global scrollbar and sidebar appears at ≥ 75rem", async () => {
    await setViewport(320, 800);
    await gotoHash("#/docs", waitDocsIndex);
    let info = await browser.call(() => {
      const nav = document.querySelector(".docs-mobile-nav");
      const style = getComputedStyle(nav);
      const sidebar = document.querySelector(".sidebar");
      return {
        display: style.display,
        scrollbarWidth: style.scrollbarWidth,
        overflowX: style.overflowX,
        links: nav.querySelectorAll("a").length,
        sidebarDisplay: getComputedStyle(sidebar).display,
        sticky: style.position,
      };
    });
    assert(info.display !== "none", "docs mobile nav visible at 320px");
    assertEqual(info.scrollbarWidth, "auto", "docs mobile nav must not hide its scrollbar");
    assert(["auto", "scroll"].includes(info.overflowX), "docs mobile nav scrolls horizontally");
    assertEqual(info.links, 32, "docs mobile nav lists index + 31 docs");
    assertEqual(info.sidebarDisplay, "none", "sidebar hidden below 75rem");
    await setViewport(1280, 900);
    await gotoHash("#/docs", waitDocsIndex);
    info = await browser.call(() => ({
      mobileDisplay: getComputedStyle(document.querySelector(".docs-mobile-nav")).display,
      sidebarDisplay: getComputedStyle(document.querySelector(".sidebar")).display,
    }));
    assertEqual(info.mobileDisplay, "none", "docs mobile nav hidden at desktop");
    assert(info.sidebarDisplay !== "none", "sidebar visible at ≥ 75rem");
  });

  /* ---------- 8. Contrast / labels / boundary audits in both modes -------- */
  await test("Contrast, labels and boundaries pass in dark and light across Showcase, Documentation and Mark designer", async () => {
    await setViewport(1280, 900);
    let totalAudited = 0;
    let totalSkipped = 0;
    const runBoth = async (label) => {
      for (const theme of ["dark", "light"]) {
        await setTheme(theme);
        const result = await runAudit(`${label} (${theme})`);
        totalAudited += result.auditedText;
        totalSkipped += result.overImageSkipped;
      }
      await setTheme("dark");
    };
    await openBase();
    await runBoth("Showcase");
    await gotoHash("#/docs", waitDocsIndex);
    await runBoth("Documentation index");
    const allDocs = await browser.call(async () => {
      const module = await import(new URL("./js/docs-registry.js", document.baseURI).href);
      return module.DOCS.map((doc) => ({ id: doc.id, title: doc.title }));
    });
    for (const doc of allDocs) {
      await gotoDoc(doc.id, doc.title);
      await runBoth(`Documentation ${doc.id}`);
    }
    await gotoHash("#/designer", waitDesigner);
    await runBoth("Mark designer");
    await setTheme("dark");
    assert(totalAudited > 500, `audit should inspect visible text across views, got ${totalAudited}`);
    console.log(`      audited ${totalAudited} text nodes, skipped ${totalSkipped} over atmosphere fields (verified by token budgets)`);
  });

  await test("No uncaught page errors or console errors during the suite", async () => {
    assert(browser.pageErrors.length === 0, `Uncaught page errors:\n${browser.pageErrors.join("\n")}`);
    assert(browser.consoleErrors.length === 0, `Console errors:\n${browser.consoleErrors.join("\n")}`);
  });
} finally {
  await browser.close();
  await server.close();
}

const failed = results.filter((result) => !result.ok);
console.log(`\n${results.length - failed.length}/${results.length} end-to-end groups passed`);
if (failed.length) {
  console.error(`FAILED: ${failed.map((f) => f.name).join(" | ")}`);
  process.exit(1);
}
process.exit(0);
