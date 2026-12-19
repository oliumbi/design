/* ==========================================================================
   design.oliumbi — text & path helpers (pure)
   ========================================================================== */

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** decodeURIComponent that returns null instead of throwing on malformed input. */
export function safeDecodeUriComponent(value) {
  try {
    return decodeURIComponent(value);
  } catch (error) {
    return null;
  }
}

/** Resolve a relative Markdown link/image to a repository-relative path. */
export function resolveRepoPath(href, docFile) {
  const clean = String(href).split("#")[0].split("?")[0];
  try {
    const base = new URL(docFile, "https://repo.local/");
    const url = new URL(clean, base);
    const decoded = safeDecodeUriComponent(url.pathname);
    if (decoded === null) throw new Error("Malformed path encoding");
    return decoded.replace(/^\/+/, "");
  } catch (error) {
    return clean.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "");
  }
}

export function isExternalHref(href) {
  return /^(https?:|mailto:|tel:)/i.test(href);
}
