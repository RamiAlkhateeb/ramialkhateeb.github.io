---
name: add-product
description: Add a new project/product to the portfolio site (a colour block in the home page's #apps section + product.html detail page). Use when the user asks to add, create, or list a new product/project/side-project on the site.
---

# Add a product

Products are entirely data-driven from `window.RAMI_PROJECTS` in `js/projects.js` — no HTML editing needed. `js/home.js` renders each entry that has a `home` object as a colour block (id `app-<slug>`) in `#apps` on the home page, in array order; `js/site.js` renders the `product.html?slug=` detail page, which the home page does not link to. The home page shows three blocks side by side: with another number, adjust the columns of `.apps` in `css/home.css`.

## 1. Add the entry to `js/projects.js`

Append an object to the `RAMI_PROJECTS` array matching this shape (match the file's existing dense, single-line-per-object style — don't reformat the whole file):

```js
{
  slug: 'my-product',                 // used in URLs, the #app-<slug> anchor and the asset folder name
  home: {                             // the home-page block; leave it out to show the product only on product.html
    field: '#0A5A51',                 // background colour, dark enough for white text (4.5:1); also behind the screenshots on the detail page
    shot: { en: 'assets/projects/my-product/home-en.webp', ar: '…', de: '…' }, // screenshot per language; missing ones fall back to en
    lift: '-23%',                     // optional: moves a tall screenshot up inside the phone
    en: { pitch: 'One short sentence.' }, ar: { pitch: '…' }, de: { pitch: '…' }
  },
  screenshots: ['assets/projects/my-product/1.webp', 'assets/projects/my-product/2.webp'], // detail page, first three; 591×1280 WebP
  shotSize: [750, 1294],              // optional: size of the images (home and detail page) when it is not 591×1280
  video: '',                          // optional: 'assets/projects/my-product/my-product_teaser.mp4', shown instead of the screenshots
  tags: ['Gemini AI'],                // short plain list on the detail page
  ai: {                               // optional: "How the AI helps" row on the detail page; it says users bring their own Gemini key, so leave it out if they don't
    en: { summary: '…', prompt: 'example request', result: ['line', 'line'] },
    ar: { summary: '…', prompt: '…', result: ['…'] },
    de: { summary: '…', prompt: '…', result: ['…'] }
  },
  tryUrl: '',                         // live URL ("Open the app"), or '' to show "Coming soon"
  pricing: [],                        // optional: [{name, price, period, features:[...]}]
  en: {
    title: 'My Product',
    short: 'One-sentence description for the detail page.',
    // optional, one row each on the detail page:
    problem: '', decisions: '', architecture: '', constraints: '', outcome: '', learning: ''
  },
  // ar / de: { ...every en field you want translated... }  // optional; localized() swaps the WHOLE object, so always include title and short
  journey: ['Step: what happened.']   // optional, English only
}
```

Required: `slug`, `en.title`/`en.short`, and for the home page `home.field`, `home.shot.en` and `home.en.pitch`. Everything else is optional and simply won't render if absent.

## 2. Add assets

Create `assets/projects/<slug>/` containing:
- `home-en.webp` (and `home-ar.webp`, `home-de.webp` if the app has those languages) — 750×1294 screenshots for the home page.
- `1.webp`, `2.webp`, … — phone screenshots for the detail page.
- `<slug>_teaser.mp4` — optional demo video for the detail page.

Add `product.html?slug=<slug>` to `sitemap.xml`.

See `assets/projects/README.md` for the full media convention.

## 3. Verify

Only if the user explicitly asks to see the result, use the `preview-site` skill to serve the site locally and check: the product appears as its own colour block under `index.html#apps` (jump straight to it with `#app-<slug>`) in en, ar and de, and its detail page at `product.html?slug=<slug>` renders correctly (screenshots/video show, the pricing row appears only if `pricing` was set). Otherwise just report the change as done — this project's convention is not to verify proactively.
