# Rami Alkhateeb Portfolio

Static trilingual (English / German / Arabic) portfolio for Senior Software Engineer, Technical Lead, and Software Architect opportunities.

`index.html` is the whole portfolio on one short page: name and portrait, experience by country, a colour block per app, the Arabic guides and a contact footer. See `CLAUDE.md` for its sections, deep links and the secondary pages (`product.html`, guides, legal).

## Update project media

Edit `js/projects.js` to add products and live `tryUrl` values. Each product with a `home` object gets its own colour block on the home page (`field` = colour, `shot` = screenshot per language, `pitch` = one line of text). `product.html?slug=<slug>` shows its details; the home page does not link to it.

- `assets/projects/<slug>/home-en.webp`, `home-ar.webp`, `home-de.webp` — home page screenshots, one per language the app supports (English is the fallback).
- `assets/projects/<slug>/1.webp`, `2.webp`, `3.webp` — screenshots for the detail page, 591×1280 (or set `shotSize` on the project for another shape).
- `assets/projects/<slug>/<slug>_teaser.mp4` — optional demo video, shown on the detail page instead of the screenshots.

See `assets/projects/README.md` for details.

Set the contact email and Calendly link in `js/config.js` before publishing.

## Recommendations and languages

- `window.RAMI_RECOMMENDATIONS` in `js/projects.js` holds the LinkedIn recommendations (English only; quotes are not translated), as `{name, line, role:{en,...}, quote:{en,...}, linkedin}`. The home page shows the first one that has a `line`: one sentence copied word for word from its quote.
- `window.RAMI_EXPERIENCE` holds the jobs, grouped by country.
- The site is English / German / Arabic. UI strings live in `TEXT.en|de|ar` in `js/site.js` (`node scripts/check-i18n-parity.js` checks all three).

## Local preview

No build step. Serve the folder with any static server — do not open via `file://`, which breaks the custom elements and the page JS:

```
python3 -m http.server   # not `npx serve`: its clean-URL redirect drops ?slug= query strings
```
