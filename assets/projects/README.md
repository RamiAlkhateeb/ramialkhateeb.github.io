# Project media

`home-en.webp`, `home-ar.webp` and `home-de.webp` in a project's folder are the home page screenshots, one per language the app supports, set as `home.shot` in `js/projects.js` (a missing language shows the English one). They sit in a phone frame that shows the top part of the screen, so put what matters there. Size: 750×1294 (a 375×647 viewport at 2× scale). Use made-up content, and crop the status bar off real phone screenshots. Makdous uses `1.webp` as its Arabic one; Syrian Radio exists only in Arabic and uses `2.webp`, moved up with `home.lift` to hide the empty top.

`1.webp`, `2.webp`, `3.webp` are for the detail page, which shows the first three of `screenshots`: 591×1280 (a 375×812 phone viewport at 1.576× scale). Screenshots of another shape need `shotSize:[width,height]` on the project: NxtTask, Makdous and Matmoura use 750×1294.

AI screens can be captured without a real key: run the app locally, set `nxt.ai.key` to a placeholder, and have Playwright answer requests to `generativelanguage.googleapis.com` with a sample JSON reply that matches the app's `response_schema`.

A demo or teaser video can be added as `<project-slug>_teaser.mp4` and set as `video`; it replaces the screenshots on the detail page.

`logo.png` is the app icon from the shared Nxt.UI library. No page shows it at the moment.
