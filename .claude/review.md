# Review checklist — ramialkhateeb.github.io

Project-specific things a generic reviewer would miss. Apply this in addition to normal correctness review whenever a change touches this portfolio site's HTML/CSS/JS.

## Home page structure
- [ ] `index.html` is one scrolling page. Section ids (`#top`, `#hello`, `#about`, `#experience`, `#skills`, `#apps`, `#guides`, `#more`, `#contact`) are link targets from the header, the hero pills and old deep links (`ALIAS` in `js/home.js`) — renaming one means updating all three.
- [ ] Data-driven parts (dock, app sections, jobs, guides) are rendered by `js/home.js` from `window.RAMI_PROJECTS` / `RAMI_EXPERIENCE` / `RAMI_GUIDES`; don't hard-code them in HTML.
- [ ] No horizontal overflow (`scrollWidth <= innerWidth`) in en, de and ar at 320px, 390×844, 768px, 1024px, 1240px and 1440×900. Long German words need `overflow-wrap`/`hyphens`; the hero pills are absolutely placed by `--x/--y` at ≥1240px, so longer pill text can push them past the edge.
- [ ] Text never below 11px, touch targets ≥ 44px where space allows, contrast ≥ 4.5:1 (muted text is `--muted`/`--muted-2` on `--bg`/`--surface`; text on mint uses `--accent-ink`).
- [ ] Internal links point at `index.html#apps` / `#about` etc., never at removed pages (`about.html`, `products.html`, `nxt7.html`, `guides.html`, `reader.html`; the 404 page forwards those). `product.html` stays a real page (`?slug=`).
- [ ] Anything called from `applyLanguage()` is idempotent (it runs on every language switch); `window.renderHome()` rebuilds its containers with `innerHTML`.
- [ ] New motion keeps content visible without scroll-timeline support (put it inside the `@supports (animation-timeline: …)` block) and is switched off under `prefers-reduced-motion`.

## i18n
- [ ] Every `TEXT` key added or changed in `js/site.js` exists in **all three** of `TEXT.en`, `TEXT.ar` and `TEXT.de`. Arabic and German content for data arrays (`js/projects.js`) may legitimately be omitted — `localized()` falls back to `en` — but `TEXT` UI strings must not be English-only.
- [ ] Any string containing HTML markup (e.g. a `<br>`) is bound with `data-i18n-html`, not `data-i18n` — the latter sets `textContent` and will render the tag as literal text.
- [ ] Markup rendered by `js/components.js` carries real English fallback text, not the `TEXT` key name — custom elements upgrade before `applyLanguage()` runs, so a key name would flash on screen.

## RTL
- [ ] New CSS uses logical properties (`padding-inline-start`, `inset-inline-start`, `border-inline-start`, `margin-inline-start`, `text-align: start`) instead of physical `left`/`right`/`padding-left` etc., since the site flips to `dir="rtl"` for Arabic.
- [ ] Under `html[dir=rtl]` in `css/site.css` the fonts switch to IBM Plex Sans Arabic, `.mono` labels drop letter-spacing/uppercase, `.it` becomes Reem Kufi and `.hand` Aref Ruqaa.
- [ ] Directional decoration (the route card's flying diamond, the `.hnote` arrow, flipped feature rows) still reads correctly in RTL.

## Style consistency
- [ ] New/edited CSS and JS match the existing dense, minified-by-hand style (one rule per line in CSS, compact function bodies in JS) — don't reformat or expand surrounding code as a side effect of an unrelated change.
- [ ] Colors come from the `:root` tokens in `css/site.css` (`--bg`, `--surface`, `--soft`, `--line`, `--line-strong`, `--text`, `--heading`, `--body`, `--muted`, `--muted-2`, `--accent`, `--accent-ink`); per-item colour is an inline `--ink` mixed with `color-mix()`.
- [ ] New animation is neutralised in the `prefers-reduced-motion: reduce` blocks (`css/site.css` and `css/home.css`).

## Cleanup after restructuring
- [ ] When a page/section is removed or replaced, grep for its old render function name, CSS classes, and data global (`window.RAMI_*`) to confirm nothing still references them.

## Data schemas
- [ ] New entries in `js/projects.js` follow the shape documented in the `add-product` skill.

## Verification
- [ ] Per project convention, don't proactively serve/screenshot changes after an edit — only use the `preview-site` skill if the user explicitly asked to see/preview the result.
