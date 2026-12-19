/* ==========================================================================
   design.oliumbi — notation v2 (pure, importable in Node)
   Commands: sqr x,y · sqr x1-x2,y1-y2 · tri x1-x2,y1-y2 !corner ·
   arc x1-x2,y1-y2 !corner. '#' starts a comment to the end of the line
   (whole-line or trailing); ';' separates commands. Signal region stays
   fixed at x3–4, y3–4. No DOM or globals here.
   ========================================================================== */

import { ROOTS } from "./design-tokens.js";

export const NOTATION_CORNERS = Object.freeze({ tl: [0, 0], tr: [11, 0], bl: [0, 11], br: [11, 11] });
export const NOTATION_OPPOSITE = Object.freeze({ tl: "br", tr: "bl", bl: "tr", br: "tl" });
export const NOTATION_ADJACENT = Object.freeze({ tl: ["tr", "bl"], tr: ["tl", "br"], bl: ["tl", "br"], br: ["tr", "bl"] });

export const NOTATION_PRESETS = Object.freeze({
  design: "tri 1-2,1-2 !bl\nsqr 1,2\nsqr 3,1\nsqr 3,2\nsqr 4,1-2\narc 1-2,3-4 !tr",
  apps: "arc 1-2,1-2 !bl\nsqr 3-4,1-2\nsqr 1-2,3-4",
  fhnw: "arc 1-2,1-2 !tl\nsqr 3,2\nsqr 3-4,1\ntri 1-2,3-4 !br",
  studio: "sqr 1,1-2\ntri 1-2,3-4 !br\nsqr 3-4,1\nsqr 3,2",
  oliumbi: "arc 3-4,1-2 !tr\nsqr 1,1\narc 1-2,3-4 !bl",
});

export const DEFAULT_NOTATION = "arc 2-3,1-2 !br\nsqr 1,1-2\nsqr 1-2,3-4";

export function isSignalCell(x, y) {
  return x >= 3 && y >= 3;
}

// 4 x 4 grid: 4.5-unit cells with 2-unit gutters, 4-unit margin (starts 4, 10.5, 17, 23.5).
export function cellStart(index) {
  return 4 + (index - 1) * 6.5;
}

export function rectPath(x1, y1, x2, y2) {
  const xa = cellStart(x1);
  const ya = cellStart(y1);
  const xb = cellStart(x2) + 4.5;
  const yb = cellStart(y2) + 4.5;
  return `M${xa} ${ya}H${xb}V${yb}H${xa}Z`;
}

export function regionPath(kind, x1, y1, corner) {
  const x0 = cellStart(x1);
  const y0 = cellStart(y1);
  const corners = {};
  for (const [key, [dx, dy]] of Object.entries(NOTATION_CORNERS)) corners[key] = [x0 + dx, y0 + dy];
  if (kind === "tri") {
    const points = ["tl", "tr", "br", "bl"].filter((key) => key !== corner).map((key) => corners[key].join(" ")).join(" L");
    return `M${points}Z`;
  }
  const opposite = NOTATION_OPPOSITE[corner];
  const [ox, oy] = corners[opposite];
  const [a, b] = NOTATION_ADJACENT[opposite].map((key) => corners[key]);
  for (const sweep of [0, 1]) {
    const a1 = Math.atan2(a[1] - oy, a[0] - ox);
    let delta = Math.atan2(b[1] - oy, b[0] - ox) - a1;
    const tau = Math.PI * 2;
    if (sweep === 1) {
      while (delta < 0) delta += tau;
      while (delta >= tau) delta -= tau;
    } else {
      while (delta > 0) delta -= tau;
      while (delta <= -tau) delta += tau;
    }
    const am = a1 + delta / 2;
    const mx = ox + 11 * Math.cos(am);
    const my = oy + 11 * Math.sin(am);
    if (mx > x0 + 0.1 && mx < x0 + 10.9 && my > y0 + 0.1 && my < y0 + 10.9) {
      return `M${a[0]} ${a[1]}A11 11 0 0 ${sweep} ${b[0]} ${b[1]}L${ox} ${oy}Z`;
    }
  }
  return "";
}

export function parseNotation(text) {
  const paths = [];
  const commands = [];
  const errors = [];
  const occupied = new Set();
  const lines = String(text).split(/\r?\n/);

  lines.forEach((rawLine, lineIndex) => {
    const commentIndex = rawLine.indexOf("#");
    const codeLine = commentIndex === -1 ? rawLine : rawLine.slice(0, commentIndex);
    codeLine.split(";").forEach((segment) => {
      const line = segment.trim();
      if (!line) return;
      const parts = line.split(/\s+/);
      const cmd = parts[0];
      const fail = (message) => errors.push({ line: lineIndex + 1, message });

      if (cmd === "sqr") {
        const m = (parts[1] || "").match(/^([1-4])(?:-([1-4]))?,([1-4])(?:-([1-4]))?$/);
        if (!m || parts.length !== 2) {
          fail("Expected sqr x,y or sqr x1-x2,y1-y2 (coordinates 1–4).");
          return;
        }
        const x1 = Number(m[1]);
        const x2 = Number(m[2] || m[1]);
        const y1 = Number(m[3]);
        const y2 = Number(m[4] || m[3]);
        if (x1 > x2 || y1 > y2) {
          fail("Ranges go from low to high, e.g. sqr 1-4,1.");
          return;
        }
        paths.push(rectPath(x1, y1, x2, y2));
        const covered = [];
        for (let x = x1; x <= x2; x += 1) {
          for (let y = y1; y <= y2; y += 1) {
            const key = `${x},${y}`;
            occupied.add(key);
            covered.push(key);
          }
        }
        commands.push({ raw: line, line: lineIndex, cmd: "sqr", x1, x2, y1, y2, isSingle: x1 === x2 && y1 === y2, cells: covered });
      } else if (cmd === "tri" || cmd === "arc") {
        const m = (parts[1] || "").match(/^([1-4])-([1-4]),([1-4])-([1-4])$/);
        const corner = (parts[2] || "").replace("!", "");
        if (!m || !NOTATION_CORNERS[corner] || parts.length !== 3) {
          fail(`Expected ${cmd} x1-x2,y1-y2 !corner (2 × 2 region; tl tr bl br).`);
          return;
        }
        const x1 = Number(m[1]);
        const x2 = Number(m[2]);
        const y1 = Number(m[3]);
        const y2 = Number(m[4]);
        if (x2 - x1 !== 1 || y2 - y1 !== 1) {
          fail(`Use a 2 × 2 region, e.g. ${cmd} 1-2,1-2 !br.`);
          return;
        }
        const path = regionPath(cmd, x1, y1, corner);
        if (!path) {
          fail("That region could not be drawn.");
          return;
        }
        paths.push(path);
        const skipped = { tl: [x1, y1], tr: [x2, y1], bl: [x1, y2], br: [x2, y2] }[corner];
        const covered = [];
        for (let x = x1; x <= x2; x += 1) {
          for (let y = y1; y <= y2; y += 1) {
            if (x === skipped[0] && y === skipped[1]) continue;
            const key = `${x},${y}`;
            occupied.add(key);
            covered.push(key);
          }
        }
        commands.push({ raw: line, line: lineIndex, cmd, x1, x2, y1, y2, corner, cells: covered });
      } else {
        fail(`Unknown command "${cmd}". Use sqr, tri or arc.`);
      }
    });
  });

  return { d: paths.join(""), cells: [...occupied], commands, errors };
}

export function notationMarkup(notationOrParsed) {
  const parsed = typeof notationOrParsed === "string" ? parseNotation(notationOrParsed) : notationOrParsed;
  return `<rect width="32" height="32" rx="4" fill="currentColor"/><path fill="var(--bg)" d="${parsed.d}"/><rect x="17" y="17" width="11" height="11" fill="var(--accent)"/>`;
}

export function standaloneSvg(parsed, roots = ROOTS, { size = 32, label = "Mark" } = {}) {
  const safeLabel = String(label).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}" role="img" aria-label="${safeLabel}">
  <rect width="32" height="32" rx="4" fill="${roots.ink}"/>
  <path d="${parsed.d}" fill="${roots.paper}"/>
  <rect x="17" y="17" width="11" height="11" fill="${roots.signal}"/>
</svg>
`;
}

// 91 free-area primitives: 51 rectangles (12 cells + 39 stretched), 20 triangles, 20 arcs.
export function buildNotationCatalog() {
  const isFree = (x, y) => x >= 1 && x <= 4 && y >= 1 && y <= 4 && !isSignalCell(x, y);
  const all = [];
  for (let y1 = 1; y1 <= 4; y1 += 1) {
    for (let y2 = y1; y2 <= 4; y2 += 1) {
      for (let x1 = 1; x1 <= 4; x1 += 1) {
        for (let x2 = x1; x2 <= 4; x2 += 1) {
          let isOk = true;
          for (let x = x1; x <= x2 && isOk; x += 1) {
            for (let y = y1; y <= y2; y += 1) {
              if (!isFree(x, y)) {
                isOk = false;
                break;
              }
            }
          }
          if (!isOk) continue;
          const xs = x1 === x2 ? `${x1}` : `${x1}-${x2}`;
          const ys = y1 === y2 ? `${y1}` : `${y1}-${y2}`;
          const command = `sqr ${xs},${ys}`;
          all.push({ text: command, cells: parseNotation(command).cells });
        }
      }
    }
  }
  for (let y = 1; y <= 3; y += 1) {
    for (let x = 1; x <= 3; x += 1) {
      if (![[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]].every(([cx, cy]) => isFree(cx, cy))) continue;
      for (const corner of ["tl", "tr", "bl", "br"]) {
        for (const cmd of ["tri", "arc"]) {
          const command = `${cmd} ${x}-${x + 1},${y}-${y + 1} !${corner}`;
          all.push({ text: command, cells: parseNotation(command).cells });
        }
      }
    }
  }
  return all;
}

export function randomNotation(catalog, previousNotation, random = Math.random) {
  for (let attempt = 0; attempt < 120; attempt += 1) {
    const count = 2 + Math.floor(random() * 3); // 2–4 disjoint shapes
    const chosen = [];
    const used = new Set();
    let isOk = true;
    for (let i = 0; i < count; i += 1) {
      const pick = catalog[Math.floor(random() * catalog.length)];
      if (pick.cells.some((cell) => used.has(cell)) || chosen.some((c) => c.text === pick.text)) {
        isOk = false;
        break;
      }
      chosen.push(pick);
      pick.cells.forEach((cell) => used.add(cell));
    }
    if (!isOk) continue;
    const next = chosen.map((c) => c.text).join("\n");
    if (next !== previousNotation) return next;
  }
  return DEFAULT_NOTATION;
}

export function removeSingleSqr(text, x, y) {
  const lines = String(text).split(/\r?\n/);
  const out = [];
  for (const raw of lines) {
    const commentIndex = raw.indexOf("#");
    const code = commentIndex === -1 ? raw : raw.slice(0, commentIndex);
    const comment = commentIndex === -1 ? "" : raw.slice(commentIndex).trim();
    const segments = code.split(";").map((segment) => segment.trim()).filter(Boolean);
    const kept = segments.filter((segment) => {
      const m = segment.match(/^sqr\s+(\d+)\s*,\s*(\d+)$/);
      return !(m && Number(m[1]) === x && Number(m[2]) === y);
    });
    if (kept.length) {
      const hasOriginalComment = raw.includes("#");
      out.push(kept.join("; ") + (hasOriginalComment && comment ? ` ${comment}` : ""));
    } else if (comment) {
      out.push(comment);
    } else if (!raw.trim()) {
      out.push("");
    }
  }
  return out.join("\n").replace(/^\n+|\n+$/g, "");
}

/** Geometry for the clickable 4 × 4 overlay: quarter-tile hit targets (≥ 44px at 13rem) with the 4.5-unit cell outline inside. */
export function getCellGeometry(x, y) {
  const quadrantStart = (x - 1) * 8;
  const innerX = ((cellStart(x) - quadrantStart) / 8) * 100;
  const innerY = ((cellStart(y) - (y - 1) * 8) / 8) * 100;
  return {
    left: (x - 1) * 25,
    top: (y - 1) * 25,
    width: 25,
    height: 25,
    innerX,
    innerY,
    innerSize: (4.5 / 8) * 100,
  };
}
