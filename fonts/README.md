# Fonts

Self-hosted latin variable subsets (woff2). All three families are licensed under the **SIL Open Font License 1.1** and were sourced from Google Fonts. Copyright notices and the full license text are in [`OFL.txt`](OFL.txt).

| File | Family | Role | Source |
|---|---|---|---|
| `geist-latin-var.woff2` | Geist (100–900) | Sans — interface voice | https://fonts.google.com/specimen/Geist |
| `geist-mono-latin-var.woff2` | Geist Mono (100–900) | Mono — labels, metadata, code | https://fonts.google.com/specimen/Geist+Mono |
| `newsreader-latin-var.woff2` | Newsreader Roman (200–800) | Serif — editorial voice | https://fonts.google.com/specimen/Newsreader |
| `newsreader-latin-italic-var.woff2` | Newsreader Italic (200–800) | Serif italic — emphasis, quotes | https://fonts.google.com/specimen/Newsreader |

`@font-face` declarations live in [`../tokens/fonts.css`](../tokens/fonts.css).

Projects that only need the interface voice can ship Geist + Geist Mono (~53 KB). Including Newsreader brings the total to ~330 KB.

OFL 1.1: https://openfontlicense.org

Full license text: [`OFL.txt`](OFL.txt).
