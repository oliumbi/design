import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { exportArtifacts } from "../../scripts/export-artifacts.mjs";

test("exports a deterministic versioned artifact with token/font/identity files", () => {
	const base = mkdtempSync(path.join(tmpdir(), "design-artifact-"));
	const first = path.join(base, "a");
	const second = path.join(base, "b");
	try {
		const a = exportArtifacts({ outDir: first });
		const b = exportArtifacts({ outDir: second });
		const packageJson = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));
		assert.equal(a.version, packageJson.version);
		for (const required of [
			"LICENSE",
			"tokens/tokens.css",
			"fonts/OFL.txt",
			"identity/marks.json",
			"README.md",
		]) {
			assert.ok(a.manifest.files[required], `missing ${required}`);
		}
		const tokens = readFileSync(path.join(first, "tokens", "tokens.css"));
		assert.equal(
			a.manifest.files["tokens/tokens.css"].sha256,
			createHash("sha256").update(tokens).digest("hex"),
		);
		assert.deepEqual(a.manifest, b.manifest);
		assert.equal(
			readFileSync(path.join(first, "manifest.json"), "utf8"),
			readFileSync(path.join(second, "manifest.json"), "utf8"),
		);
	} finally {
		rmSync(base, { recursive: true, force: true });
	}
});
