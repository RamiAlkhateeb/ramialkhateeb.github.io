---
name: preview-site
description: Serve this static portfolio site locally and visually verify changes with a browser. Only use when the user explicitly asks to preview, see, or screenshot a change — do not run this proactively as a post-edit verification step.
---

# Preview and verify the site

**Project convention: don't verify proactively.** After making a code change in this repo, do not automatically start a server or open a browser to check it — just report the change as done. Only run this skill when the user explicitly asks to see/preview/screenshot something.

This is a static site with no dev server config. **`file://` does not work** — the custom elements (`<app-header>`/`<app-footer>`), i18n bootstrapping, and the data-driven renderers all break silently when opened directly as a file, which has caused repeated false starts in past sessions. Always serve over HTTP first.

## 1. Start a local server

Pick whichever is available in the environment:

```
python3 -m http.server  # preferred
npx serve .             # avoid: its clean-URL redirect strips ?slug= from product.html links
```

Run it in the background (it doesn't exit on its own).

## 2. Navigate and verify with Playwright MCP tools

Use `mcp__plugin_playwright_playwright__browser_navigate` to `http://localhost:<port>/<page>.html` (not `file://`), then `browser_snapshot` or `browser_take_screenshot` to inspect the result. Useful checks:
- Resize with `browser_resize` around the site's breakpoints (390px phone, 760/761px, 1239/1240px, 1440px desktop) to confirm responsive layout.
- Toggle the language switcher (`.lang-switch [data-lang]` buttons) and re-check — this flips `dir` to `rtl` and re-renders all data-driven sections.
- For products: open `index.html#apps` (dock + one section per app; `#app-<slug>` jumps to one); the detail page is `product.html?slug=<slug>`.
- Scroll the home page to confirm the scroll reveals (`.rv`, CSS scroll timelines) and that nothing overflows sideways (`document.documentElement.scrollWidth <= innerWidth`).

## 3. Clean up

Background servers left running across turns can accumulate — stop the one you started once verification is done, or reuse an already-running one from a previous step in the same task rather than starting a second server on the same port.
