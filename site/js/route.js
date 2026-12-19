/* ==========================================================================
   design.oliumbi — hash routes (pure)
   Showcase anchors (#section), Documentation (#/docs, #/docs/<id>) and the
   Mark designer (#/designer, #/designer?notation=...). Malformed percent
   encoding never throws; docs fall back to the index with a notice.
   ========================================================================== */

import { safeDecodeUriComponent } from "./text.js";

export function parseHash(hash = "") {
  const raw = String(hash || "");

  if (raw === "#/designer" || raw.startsWith("#/designer?") || raw.startsWith("#/designer/")) {
    let after = raw.slice("#/designer".length);
    if (after.startsWith("/")) after = after.slice(1);
    let notation = null;
    if (after.startsWith("?")) {
      const params = new URLSearchParams(after.slice(1));
      if (params.has("notation")) notation = params.get("notation");
    }
    return { view: "designer", notation };
  }

  if (raw === "#/docs" || raw.startsWith("#/docs?") || raw.startsWith("#/docs/")) {
    const after = raw.slice("#/docs".length).replace(/^\/+/, "");
    const queryIndex = after.indexOf("?");
    const pathPart = queryIndex === -1 ? after : after.slice(0, queryIndex);
    const queryPart = queryIndex === -1 ? "" : after.slice(queryIndex + 1);
    const cleanPath = pathPart.replace(/\/+$/, "");
    const params = new URLSearchParams(queryPart);
    const group = params.get("group");
    if (!cleanPath) return { view: "docs", id: null, group, isMalformed: false };
    const id = safeDecodeUriComponent(cleanPath);
    if (id === null) return { view: "docs", id: null, group, isMalformed: true };
    return { view: "docs", id, group, isMalformed: false };
  }

  let anchor = null;
  if (raw && raw !== "#") {
    const decoded = safeDecodeUriComponent(raw.slice(1));
    anchor = decoded === null ? null : decoded;
  }
  return { view: "showcase", anchor, isMalformed: false };
}

export function buildDesignerHash(notation) {
  return `#/designer?notation=${encodeURIComponent(notation ?? "")}`;
}
