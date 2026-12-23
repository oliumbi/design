#!/usr/bin/env node
/*
 * design.oliumbi — zero-dependency artifact export.
 *
 * Copies tokens, fonts, identity and the license into a versioned artifact
 * directory with a deterministic manifest.json (relative path + sha256).
 * Consumers pin a design release version and verify checksums before copying.
 *
 * Usage:
 *   node scripts/export-artifacts.mjs [--out <dir>]
 *   npm run export-artifacts
 */
import { createHash } from "node:crypto";
import {
	existsSync,
	mkdirSync,
	readFileSync,
	rmSync,
	statSync,
	writeFileSync,
} from "node:fs";
import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VERSION = JSON.parse(readFileSync(path.join(ROOT, "package.json"), "utf8")).version;

function listFiles(dir, prefix, out = []) {
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		const rel = path.posix.join(prefix, entry.name);
		if (entry.isDirectory()) listFiles(full, rel, out);
		else if (entry.isFile()) out.push({ full, rel });
	}
	return out;
}

function sha256(buffer) {
	return createHash("sha256").update(buffer).digest("hex");
}

export function exportArtifacts({ outDir } = {}) {
	const target = outDir
		? path.resolve(outDir)
		: path.join(ROOT, "dist", `design.oliumbi-v${VERSION}`);
	if (existsSync(target)) rmSync(target, { recursive: true, force: true });
	mkdirSync(target, { recursive: true });

	const sources = [
		...listFiles(path.join(ROOT, "tokens"), "tokens"),
		...listFiles(path.join(ROOT, "fonts"), "fonts"),
		...listFiles(path.join(ROOT, "identity"), "identity"),
		{ full: path.join(ROOT, "LICENSE"), rel: "LICENSE" },
	];
	const files = {};
	for (const source of sources) {
		if (!statSync(source.full).isFile()) continue;
		const content = readFileSync(source.full);
		const destination = path.join(target, ...source.rel.split("/"));
		mkdirSync(path.dirname(destination), { recursive: true });
		writeFileSync(destination, content);
		files[source.rel] = { sha256: sha256(content), bytes: content.length };
	}

	const readme = `# design.oliumbi v${VERSION} artifact

Tokens, fonts and identity exports from \`design.oliumbi\` v${VERSION}.

- Pin this version in the consumer (for example the git tag \`v${VERSION}\`).
- Verify every file against \`manifest.json\` (sha256 + bytes) before copying.
- Copy \`tokens/\` and \`fonts/\` together; choose one mark from \`identity/marks.json\`
  or \`identity/marks/\` and follow \`identity/README.md\`.
- The MIT license is in \`LICENSE\`; bundled fonts are under SIL OFL 1.1 in
  \`fonts/OFL.txt\`.

This artifact is deterministic for a given repository state; the manifest
contains no timestamps.
`;
	writeFileSync(path.join(target, "README.md"), readme);
	const readmeBuffer = readFileSync(path.join(target, "README.md"));
	files["README.md"] = { sha256: sha256(readmeBuffer), bytes: readmeBuffer.length };

	const manifest = {
		name: "design.oliumbi",
		version: VERSION,
		files: Object.fromEntries(Object.entries(files).sort(([a], [b]) => a.localeCompare(b))),
	};
	writeFileSync(path.join(target, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
	return { outDir: target, version: VERSION, manifest };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
	const index = process.argv.indexOf("--out");
	const outDir = index >= 0 ? process.argv[index + 1] : undefined;
	const result = exportArtifacts({ outDir });
	console.log(
		`Exported design.oliumbi v${result.version} -> ${path.relative(ROOT, result.outDir)} (${Object.keys(result.manifest.files).length} files)`,
	);
}
