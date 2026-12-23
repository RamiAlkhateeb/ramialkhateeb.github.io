# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static, trilingual (English/German/Arabic) personal portfolio for Rami Alkhateeb. Plain HTML/CSS/vanilla JS — no framework, no bundler, no package manager, no build step. Files are served as-is. The header and footer come from custom elements in `js/components.js`; page content is mostly rendered from `window.*` data arrays (`js/projects.js`) by `js/site.js` (strings, language, product page) and `js/home.js` (the home page).

`index.html` is **one long scrolling page** (`body.home`) on a near-black grid background. Sections in order, by id: `#top` (hero: name, rotating headline word, "Worked with" row, pixel portrait with floating nav pills), `#hello` (letter, live Germany clock, facts), `#about` (bento of stats), `#experience` (SY → AE → DE route card + job list from `window.RAMI_EXPERIENCE` + recommendations from `window.RAMI_RECOMMENDATIONS`, quotes clamped with a "Read more" toggle), `#skills` (capability tiles + stack terminal), `#apps` (intro, then one `section.feature` per entry of `window.RAMI_PROJECTS`, id `app-<slug>`, each with "Open the app" and a "Case study" link to `product.html?slug=<slug>`), `#guides` (one section per `window.RAMI_GUIDES` entry, CSS book cover), `#more` (one `#blog` tile) and `footer#contact` (marquee, booking/email/LinkedIn/GitHub, Impressum · Privacy). Static copy is in `index.html` with `data-i18n` keys; `js/home.js` renders the app sections, jobs, recommendations and guides, runs the Europe/Berlin clock, and maps old card deep links (`#card`→`#top`, `#impact`→`#about`, `#stack`→`#skills`, `#info`→`#hello`, `#share`→`#contact`, `#products`→`#apps`, `#courses`→`#apps`, `#videos`→`#more`). Page-specific styles are in `css/home.css`; its `@media (max-width:760px)` block is the phone layout, and between 761–1239px the hero pills get their own centred row. Motion is CSS-only: scroll reveal (`.rv`), header progress bar and parallax (`.px`) sit inside `@supports (animation-timeline: …)` so content is never hidden without support, and everything is switched off under `prefers-reduced-motion`. Hover lifts use the `translate`/`scale` properties so they don't fight animated `transform`s. Per-item colour comes from an inline `--ink` custom property mixed with `color-mix()`.

`product.html?slug=<slug>` is the per-product detail page (linked from each app section's "Case study" button), plus `guides.html`, `reader.html`, `impressum.html`, `privacy.html`, all in the same look via the shared `css/site.css`. `about.html`, `products.html` and `nxt7.html` are one-line redirect stubs kept only for old inbound links. `404.html` (served by GitHub Pages for unknown URLs) uses `<base href="/">` so its relative links work at any depth. The social preview image is `assets/images/og-card.png` (1200×630, dark grid + pixel portrait, rendered with Playwright from a one-off HTML file). No icon font: icons are inline SVG. 

`js/site.js` has no router: every render function runs on every page and self-aborts when its container is missing (`if(!grid||!window.RAMI_PROJECTS)return`). `applyLanguage()` re-runs on every language switch and calls `window.renderHome()` when the home page is loaded, so anything called from it must be idempotent. It also fills `.email-link` (booking URL) and `.mail-link`/`.mail-text` (address) from `js/config.js`.

The language switch in the header (EN / عربي / DE buttons with `data-lang`) sets `language` directly; only `ar` flips the page to RTL (`html[dir=rtl]`). `localized()` falls back to `en` when an object has no `de`/`ar` version, so data arrays in `js/projects.js` can be translated gradually; `js/home.js` falls back per field, so a partial `ar`/`de` object never shows `undefined`.

Style tokens (`:root` in `css/site.css`): page `--bg #06090D`, surfaces `--surface #0B1117` / `--soft #0F171E`, lines `--line #1B2631` / `--line-strong #263441`, text `--text #E8EEF3`, headings `--heading #F4F7FA`, muted `--muted #8D9DAB` / `--muted-2 #9AAAB7`, mint accent `--accent #5EEAD4` with `--accent-ink #04110F` for text on mint. Fonts: Geist (text and headings), Geist Mono (`.mono` labels), Instrument Serif italic (`.it` accent words), Caveat (`.hand` notes), IBM Plex Sans Arabic for RTL; Reem Kufi and Aref Ruqaa replace `.it`/`.hand` in Arabic. Only `index.html` loads Caveat, Reem Kufi and Aref Ruqaa; `loadArabicFonts()` in `js/home.js` injects Reem Kufi/Aref Ruqaa as a `text=` subset of the decorative Arabic words (watermark, signature, route, covers) and loads the full fonts only once Arabic is chosen. Text stays ≥ 11px.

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
