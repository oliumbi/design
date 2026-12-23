# Vendored & third-party

- `marked.min.js` — [marked](https://github.com/markedjs/marked) v15.0.12, MIT License, Copyright (c) 2011–2025 Christopher Jeffrey. Used by the Documentation reader to render the repository's Markdown files in-design. No build step, works offline. License: [`LICENSE-marked.txt`](LICENSE-marked.txt).

  Upgrade by replacing the file from `https://cdn.jsdelivr.net/npm/marked@<version>/marked.min.js` and bumping the version here.

- Icons — [Lucide](https://lucide.dev) v0.469.0, ISC License. Lucide SVG paths are inlined into `site/index.html` and `site/site.js` (grid, arrows, play, shuffle, copy, check). License: [`LICENSE-lucide.txt`](LICENSE-lucide.txt). See [`documentation/foundations/icons.md`](../documentation/foundations/icons.md).

  Add an icon by copying its path from [`lucide-static`](https://unpkg.com/lucide-static@0.469.0/icons/<name>.svg) and keeping the 24-unit viewBox and stroke 2.
