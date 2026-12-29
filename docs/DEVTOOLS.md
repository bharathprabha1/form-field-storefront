# Debugging record — 29 Dec 2026

These are engineering observations made with AI assistance via Playwright's browser DOM/console/network interfaces. They are not a claim that Bharath personally used the interactive Chrome DevTools panels. To build interview experience, reproduce each observation manually with DevTools open.

| Area | Observed issue / reproduction | Repair | Evidence |
|---|---|---|---|
| Elements / responsive layout | At 375 CSS px, a short product name and its price fit side-by-side while longer names wrapped their price below. The inconsistent row alignment is visible in the actual pre-fix capture. | Set the narrow product info layout to a single-column grid. | [Before](debugging/before-375px-price-wrap.png) / [after](screenshots/375px.png); alignment regression test. |
| Elements / responsive layout | At 320 CSS px, the search input placeholder was visibly truncated by its adjacent sort select. | Set search and sort on full-width separate rows under 360 CSS px. | [Before](debugging/before-320px-search-truncation.png) / [after](screenshots/320px.png); layout regression test. |
| Console | Launching the new ES module using file:// produced a CORS policy error and zero product cards. | Document HTTP-server startup as required, rather than directly opening the HTML file. | [Captured console output](debugging/file-protocol-console.txt); HTTP-based automated tests. |
| Network | Deliberate 503 mock API failure test, not a production incident. Without error handling the catalog would be unusable. | Loading/error state, error logging and a Retry button; valid JSON restores four products. | AJAX failure and retry test on both engines. |
| Security / DOM | External-style catalog JSON is no longer trusted as hard-coded markup. Deliberate HTML-like name regression input must not be parsed as an element. | Validate catalog IDs/types, escape strings before constructing markup. | Catalog-content escaping regression test. |

## How to reproduce using Chrome DevTools
1. Run `npm run serve` and open http://localhost:8080.
2. Press F12, select Elements, activate Device Toolbar (Ctrl+Shift+M) and enter 375/320 widths. Inspect `.product-info` and `.tools` computed layout.
3. In Network, reload and filter for `products.json`; confirm HTTP 200, four items, and the request initiator. Toggle Offline, reload and restore connectivity; click Retry.
4. In Console, compare file:// CORS messages with the HTTP-based page. Never disable browser CORS protections.
5. Check screenshot alignment, keyboard focus, and real browser results on your own machine and record your findings.

Final visual QA: quick-view initially filled most of the viewport due to auto height and fixed inset. Setting max-content height preserves a centered, content-sized dialog while allowing scrolling on mobile. Final screenshot: [quick view](screenshots/quick-view.png).

## Version 4 evidence
[Chromium DevTools Protocol recording](debugging/chromium-devtools-protocol.json) captures Network 503 then 200, Console catalog error, and Elements CSS computed grid width 280px at 320px viewport. This is an automated CDP capture and requires separate personal interactive DevTools practice.
React Lighthouse rose from 88 to 95 performance after preloading the hero WebP and the bundled module, and assigning the hero image high fetch priority. LCP decreased from 3.6s to 2.5s in the local simulated mobile audit; scores vary by run.
