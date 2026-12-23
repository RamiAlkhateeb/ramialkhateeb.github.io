# Rami Alkhateeb Portfolio

Static trilingual (English / German / Arabic) portfolio for Senior Software Engineer, Technical Lead, and Software Architect opportunities.

`index.html` is the whole portfolio as one scrolling page: hero, a short letter with a live Germany clock, stats, experience, skills, a section per app, the Arabic guides, "beyond code" links and a contact footer. See `CLAUDE.md` for its sections, deep links and the secondary pages (`product.html`, guides, legal).

## Update project media

Edit `js/projects.js` to add products and live `tryUrl` values. Each product gets its own section on the home page (from its `home` copy: `ink`, `pitch`, `blurb`, `features`). Its detail page, `product.html?slug=<slug>`, is linked from that section's "Case study" button.

- `assets/projects/<slug>/logo.png` — the app icon (the NxT7 apps use the icons from the shared `Nxt.UI` library).
- `assets/projects/<slug>/1.webp`, `2.webp`, `3.webp` — 591×1280 screenshots (or set `shotSize` on the project for another shape): the home section shows the first two, the detail page the first three.
- `assets/projects/<slug>/<slug>_teaser.mp4` — optional demo video, shown in a browser-window mock-up on the home page and on the detail page (pair it with a `poster` image).

See `assets/projects/README.md` for details.

Set the contact email and Calendly link in `js/config.js` before publishing.

## Recommendations and languages

- `window.RAMI_RECOMMENDATIONS` in `js/projects.js` holds the LinkedIn recommendations (English only; quotes are not translated), as `{name, role:{en,...}, quote:{en,...}, linkedin}`. The one-page home design has no section for them yet, so nothing shows them.
- The site is English / German / Arabic. UI strings live in `TEXT.en|de|ar` in `js/site.js` (`node scripts/check-i18n-parity.js` checks all three).

## Local preview

No build step. Serve the folder with any static server — do not open via `file://`, which breaks the custom elements and the page JS:

```
python3 -m http.server   # not `npx serve`: its clean-URL redirect drops ?slug= query strings
```
