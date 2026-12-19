import test from "node:test";
import assert from "node:assert/strict";
import { parseHash, buildDesignerHash } from "../../site/js/route.js";

test("showcase anchors and top", () => {
  assert.deepEqual(parseHash(""), { view: "showcase", anchor: null, isMalformed: false });
  assert.deepEqual(parseHash("#"), { view: "showcase", anchor: null, isMalformed: false });
  assert.deepEqual(parseHash("#top"), { view: "showcase", anchor: "top", isMalformed: false });
  assert.deepEqual(parseHash("#color"), { view: "showcase", anchor: "color", isMalformed: false });
  assert.deepEqual(parseHash("#grid-and-space"), { view: "showcase", anchor: "grid-and-space", isMalformed: false });
  assert.deepEqual(parseHash("#%E0%A4%A"), { view: "showcase", anchor: null, isMalformed: false });
});

test("documentation routes decode safely and report malformed percent encoding", () => {
  assert.deepEqual(parseHash("#/docs"), { view: "docs", id: null, group: null, isMalformed: false });
  assert.deepEqual(parseHash("#/docs/"), { view: "docs", id: null, group: null, isMalformed: false });
  assert.deepEqual(parseHash("#/docs/color"), { view: "docs", id: "color", group: null, isMalformed: false });
  assert.deepEqual(parseHash("#/docs/color/"), { view: "docs", id: "color", group: null, isMalformed: false });
  assert.deepEqual(parseHash("#/docs?group=visual-foundations"), { view: "docs", id: null, group: "visual-foundations", isMalformed: false });
  assert.deepEqual(parseHash("#/docs?group=language"), { view: "docs", id: null, group: "language", isMalformed: false });
  assert.deepEqual(parseHash("#/docs/adr-0011"), { view: "docs", id: "adr-0011", group: null, isMalformed: false });
  assert.equal(parseHash("#/docs/vocab%20ulary").id, "vocab ulary");
  // Malformed percent encoding never throws:
  assert.deepEqual(parseHash("#/docs/%"), { view: "docs", id: null, group: null, isMalformed: true });
  assert.deepEqual(parseHash("#/docs/%E0%A4%A"), { view: "docs", id: null, group: null, isMalformed: true });
  assert.deepEqual(parseHash("#/docs/%2?group=start"), { view: "docs", id: null, group: "start", isMalformed: true });
});

test("mark designer route parses notation safely", () => {
  assert.deepEqual(parseHash("#/designer"), { view: "designer", notation: null });
  assert.deepEqual(parseHash("#/designer/"), { view: "designer", notation: null });
  const notation = "sqr 1,1\nsqr 2,2 # note";
  const hash = buildDesignerHash(notation);
  assert.ok(hash.startsWith("#/designer?notation="));
  assert.deepEqual(parseHash(hash), { view: "designer", notation });
  assert.deepEqual(parseHash("#/designer?notation="), { view: "designer", notation: "" });
  assert.deepEqual(parseHash("#/designer?other=1"), { view: "designer", notation: null });
  // Malformed percent sequences are softened by URLSearchParams and never throw.
  assert.doesNotThrow(() => parseHash("#/designer?notation=%E0%A4%A"));
  assert.equal(parseHash("#/designer?notation=%E0%A4%A").view, "designer");
});

test("buildDesignerHash round-trips any notation text", () => {
  for (const value of ["", "sqr 1,1", "arc 1-2,1-2 !br; sqr 4,4 # hi & bye", "émoji?&=#"]) {
    assert.equal(parseHash(buildDesignerHash(value)).notation, value);
  }
});
