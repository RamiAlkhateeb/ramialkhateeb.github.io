# Review checklist — ramialkhateeb.github.io

Project-specific things a generic reviewer would miss. Apply this in addition to normal correctness review whenever a change touches this portfolio site's HTML/CSS/JS.

## Home page structure
- [ ] `index.html` is one short scrolling page. Section ids (`#top`, `#experience`, `#apps`, `#guides`, and `#contact` in the shared footer) are targets of old deep links (`ALIAS` in `js/home.js`) and the redirect stubs — renaming one means updating both.
- [ ] Data-driven parts (apps, countries and jobs, quote, guide covers) are rendered from `window.RAMI_PROJECTS` / `RAMI_EXPERIENCE` / `RAMI_RECOMMENDATIONS` / `RAMI_GUIDES`; don't hard-code them in HTML. A recommendation's `line` is a word-for-word sentence of its `quote`.
- [ ] The page stays minimal: no new section, label or paragraph without a clear reason.
- [ ] No horizontal overflow (`scrollWidth <= innerWidth`) in en, de and ar at 320px, 390×844, 768px, 1024px and 1440×900. Long German words need `overflow-wrap`/`hyphens`.
- [ ] Text never below 11px, touch targets ≥ 44px where space allows, contrast ≥ 4.5:1 (muted text is `--soft` on `--bg`; app blocks have white text on `home.field`; the footer uses `--foot-ink` on `--foot`).
- [ ] Internal links point at `index.html#apps` / `#experience` etc., never at `about.html`/`products.html`/`nxt7.html` (redirect stubs). `product.html` stays a real page (`?slug=`).
- [ ] Anything called from `applyLanguage()` is idempotent (it runs on every language switch); `window.renderHome()` rebuilds its containers with `innerHTML`.
- [ ] The wording of `impressum.html` and `privacy.html` is unchanged unless the change is about that wording.

## i18n
- [ ] Every `TEXT` key added or changed in `js/site.js` exists in **all three** of `TEXT.en`, `TEXT.ar` and `TEXT.de`. Arabic and German content for data arrays (`js/projects.js`) may legitimately be omitted — `localized()` falls back to `en` — but `TEXT` UI strings must not be English-only.
- [ ] Any string containing HTML markup (e.g. a `<br>`) is bound with `data-i18n-html`, not `data-i18n` — the latter sets `textContent` and will render the tag as literal text.
- [ ] Markup rendered by `js/components.js` carries real English fallback text, not the `TEXT` key name — custom elements upgrade before `applyLanguage()` runs, so a key name would flash on screen.

## RTL
- [ ] New CSS uses logical properties (`padding-inline-start`, `inset-inline-start`, `border-inline-start`, `margin-inline-start`, `text-align: start`) instead of physical `left`/`right`/`padding-left` etc., since the site flips to `dir="rtl"` for Arabic.
- [ ] Under `[dir=rtl]` the font switches to IBM Plex Sans Arabic and headings drop their negative letter-spacing and tight line-height; a new heading size with its own `letter-spacing`/`line-height` needs the same reset.
- [ ] Directional arrows use `.flip`. The book covers (`.cover`) and the English quote deliberately look the same in every language.

## Style consistency
- [ ] New/edited CSS and JS match the existing dense, minified-by-hand style (one rule per line in CSS, compact function bodies in JS) — don't reformat or expand surrounding code as a side effect of an unrelated change.
- [ ] Colors come from the `:root` tokens in `css/site.css` (`--bg`, `--ink`, `--text`, `--soft`, `--line`, `--edge`, `--accent`, `--accent-hi`, `--on-accent`, `--foot*`, `--bezel`); per-item colour comes from the data as `--field` (apps) or `--c` (covers).
- [ ] New animation is neutralised in the `prefers-reduced-motion: reduce` block of `css/site.css`.

## Cleanup after restructuring
- [ ] When a page/section is removed or replaced, grep for its old render function name, CSS classes, and data global (`window.RAMI_*`) to confirm nothing still references them.

## Data schemas
- [ ] New entries in `js/projects.js` follow the shape documented in the `add-product` skill.

## Verification
- [ ] Per project convention, don't proactively serve/screenshot changes after an edit — only use the `preview-site` skill if the user explicitly asked to see/preview the result.
