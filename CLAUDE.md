# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static, trilingual (English/German/Arabic) personal portfolio for Rami Alkhateeb, deliberately minimal: very little text, a white page, one colour block per app, a mint footer. Plain HTML/CSS/vanilla JS — no framework, no bundler, no package manager, no build step. Files are served as-is. The header and footer come from custom elements in `js/components.js`; lists are rendered from `window.*` data arrays (`js/projects.js`) by `js/site.js` (strings, language, guide covers, product page) and `js/home.js` (the home page).

`index.html` (`body.home`) sections in order, by id: `#top` (name, one sentence, booking button, dotted portrait), `#experience` (one column per country from `window.RAMI_EXPERIENCE`, each job with one number, then one sentence from `window.RAMI_RECOMMENDATIONS`), `#apps` (one colour block, `#app-<slug>`, per entry of `window.RAMI_PROJECTS`), `#guides` (covers of the finished `window.RAMI_GUIDES`) and the footer `#contact` (part of `<app-footer>`, on every page). `ALIAS` in `js/home.js` maps old deep links to these (`#about`, `#impact`, `#skills`, `#stack`→`#experience`; `#hello`, `#info`, `#card`→`#top`; `#products`, `#courses`→`#apps`; `#more`, `#blog`, `#videos`, `#share`→`#contact`; `#management-books`→`#guides`). Keep the page short: a new fact replaces an old one.

Other pages share the look through `css/site.css`: `guides.html` (all guides, "Coming soon" for those without a PDF), `product.html?slug=<slug>` (details per app; nothing on the home page links to it, but search engines and old links do), `impressum.html` and `privacy.html` (German, wording is legal text: never reword it as part of a design change), `reader.html` (Arabic Markdown reader with its own `<style>`). `about.html`, `products.html` and `nxt7.html` are one-line redirect stubs kept only for old inbound links. `404.html` (served by GitHub Pages for unknown URLs) uses `<base href="/">` so its relative links work at any depth. The social preview image is `assets/images/og-card.png` (1200×630, white with the dotted portrait and a mint strip, rendered with Playwright from a one-off HTML file). No icon font.

`js/site.js` has no router: every render function runs on every page and self-aborts when its container is missing. `applyLanguage()` re-runs on every language switch and calls `window.renderHome()` when the home page is loaded, so anything called from it must be idempotent. It also fills `.email-link` (booking URL) and `.mail-link`/`.mail-text` (address) from `js/config.js`.

The language switch in the header (EN / عربي / DE buttons with `data-lang`) sets `language` directly; only `ar` flips the page to RTL (`html[dir=rtl]`). `localized()` falls back to `en` when an object has no `de`/`ar` version, so data arrays in `js/projects.js` can be translated gradually; `pick()` in `js/home.js` falls back per field, so a partial `ar`/`de` object never shows `undefined`.

Style tokens (`:root` in `css/site.css`): page `--bg` white, text `--ink` / `--text` / `--soft` (muted), lines `--line` / `--edge`, deep green `--accent` / `--accent-hi` with `--on-accent` for buttons and links, `--foot*` for the mint footer, `--bezel` for phone frames, `--gut` for the side padding. Per-item colour comes from data: `home.field` of an app sets `--field` (white text must reach 4.5:1 on it), `ink` of a guide sets `--c` on its cover. Fonts: Geist, IBM Plex Sans Arabic for RTL, Reem Kufi only on guide covers (loaded by `index.html` and `guides.html`). Breakpoints: 1000px (apps, countries and guides stack) and 640px (phones). The only motion is a short hover transition, switched off under `prefers-reduced-motion`. The portrait is two 48×48 images (`rami-48.png`, and `rami-48-color.png` on hover) scaled up and masked into dots.

## Commands

No build/lint/test tooling (no `package.json`). Preview locally with any static server — **never open via `file://`**, it breaks the custom elements and the page JS:

```
python3 -m http.server   # not `npx serve`: its clean-URL redirect drops ?slug= query strings
```

Deployment is automatic via `.github/workflows/deploy.yml`: on push to `main`, it copies `*.html`, `css/`, `js/`, `assets/` to `gh-pages-out/` and publishes to the `gh-pages` branch. What's on `main` is what ships — no separate build artifact.

## Before you dig in

- Adding a product/project → use the `add-product` skill.
- Need to see a change rendered/screenshotted → use the `preview-site` skill.
- Reviewing a change to this site → see `.claude/review.md` (or the `site-reviewer` sub-agent), which covers this repo's i18n-parity, RTL, and styling conventions.
- Editing `js/site.js`'s `TEXT` dictionary triggers an automated en/ar/de key-parity check (see `.claude/settings.json` hooks + `scripts/check-i18n-parity.js`).
