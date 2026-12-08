---
name: add-product
description: Add a new project/product to the portfolio site (an app section in the home page's #apps list + product.html detail page). Use when the user asks to add, create, or list a new product/project/side-project on the site.
---

# Add a product

Products are entirely data-driven from `window.RAMI_PROJECTS` in `js/projects.js` — no HTML editing needed. `js/home.js` renders each entry as an icon in the `#app-dock` and a full `section.feature` (id `app-<slug>`) in `#app-sections` on the home page, in array order; `js/site.js` renders the `product.html?slug=` detail page (no longer linked from home).

## 1. Add the entry to `js/projects.js`

Append an object to the `RAMI_PROJECTS` array matching this shape (match the file's existing dense, single-line-per-object style — don't reformat the whole file):

```js
{
  slug: 'my-product',                 // used in URLs, the #app-<slug> anchor and the asset folder name
  home: {                             // the home-page section (required for it to look right)
    ink: '#2DD4BF',                   // accent colour: tints the section, chip, number and buttons
    en: { pitch: 'Short promise.', blurb: 'One or two sentences.', features: ['Feature one', 'Feature two', 'Feature three'] },
    ar: { … }, de: { … }              // optional; missing fields fall back to en one by one
  },
  purpose: 'plan',                    // the "01 / PLAN" chip: plan, unwind, grow, eat, work or creators (default); a new value needs a `purpose.<value>` TEXT key in en, ar and de
  logo: 'assets/projects/my-product/logo.png',   // family products: copy from Nxt.UI/wwwroot/logos/
  screenshots: ['assets/projects/my-product/1.webp', 'assets/projects/my-product/2.webp'], // 591×1280 WebP; omit if using video
  video: '',                          // optional: 'assets/projects/my-product/my-product_teaser.mp4' (+ poster:'…/poster.webp')
  tags: ['Gemini AI'],                // 'Gemini AI' renders as the highlighted AI chip
  arabicFirst: false,                 // optional: adds an "Arabic-first" chip
  ai: {                               // optional: "How the AI helps" block on the detail page
    en: { summary: '…', prompt: 'example request', result: ['line', 'line'] },
    ar: { summary: '…', prompt: '…', result: ['…'] },
    de: { summary: '…', prompt: '…', result: ['…'] }
  },
  tryUrl: '',                         // live URL ("Open app" button), or '' to show a "Private tool" chip
  // href: 'https://…',              // optional: the tile opens this external site instead of product.html; such entries are not added to NxT7's `apps` chips
  sourceUrl: '',                      // optional GitHub link ("View code" button)
  pricing: [],                        // optional: [{name, price, period, features:[...]}]
  en: {
    title: 'My Product',
    short: 'One-sentence description shown on cards.',
    // optional narrative fields shown on the product.html detail page if present:
    problem: '', outcome: ''           // only problem and outcome are shown on the detail page
  },
  // ar / de: { ...every en field you want shown... }  // optional; localized() swaps the WHOLE object, so a partial `ar`/`de` hides the missing sections
}
```

Required: `slug`, `logo`, `en.title`/`en.short`, and `home.ink` + `home.en.pitch/blurb/features` (the home section has no other copy). The home section shows `screenshots[0]` in a phone mock-up with `screenshots[1]` tilted behind it; with no screenshots it shows the logo and name in the phone; with a `video` it shows a browser window playing it. Everything else is optional and simply won't render its section if absent.

## 2. Add assets

Create `assets/projects/<slug>/` containing:
- `logo.png` (512px, rounded tile with transparent corners; `.svg`/`.webp` also work) — shown on the product card.
- `1.webp`, `2.webp`, … — 591×1280 phone screenshots in English. The home section uses the first two; the detail page hero shows the first three in phone frames.
- `<slug>_teaser.mp4` — optional demo video shown on the detail page.

See `assets/projects/README.md` for the full media convention.

## 3. Verify

Only if the user explicitly asks to see the result, use the `preview-site` skill to serve the site locally and check: the product appears in the dock and as its own section under `index.html#apps` (jump straight to it with `#app-<slug>`) in en, ar and de, and its detail page at `product.html?slug=<slug>` renders correctly (screenshots/video show, pricing section appears only if `pricing` was set). Otherwise just report the change as done — this project's convention is not to verify proactively.
