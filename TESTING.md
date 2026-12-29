# QA results — 29 Dec 2026

## Final automated run
Command: `CHROMIUM_PATH=/tmp/chromium npm test -- --project=chromium --project=firefox --workers=2` (Linux testing environment, Python localhost HTTP server).
**46 passed, 0 failed (23.9s); 23 tests per browser.**

| Browser | Version / platform | Result | Differences and fixes |
|---|---|---|---|
| Chromium | Headless Chromium 158.0.8127.0 / Linux | 23/23 passed | Shared narrow layout corrections verified; no remaining browser-specific failures in suite |
| Firefox | 162.0.1 / Linux | 23/23 passed | Shared narrow layout corrections verified; no remaining browser-specific failures in suite |
| Chrome (interactive) | Cloud Chrome / Linux | v1 manual workflow passed; updated deployment smoke check separately | Actual Chrome and Chromium are related; don't count these as separate rendering engines |
| Edge | Not installed | Not executed | Optional Playwright channel configured |
| WebKit | Playwright WebKit downloaded | Not executed: missing host GTK4/Graphene dependencies | CI configured; cannot claim Safari |
| Safari | macOS/iOS not available | Not executed | Manual device check required |

The suite covers filtering/search, two sort directions, cart arithmetic/persistence/removal and keyboard focus, five viewport widths, page errors and asset loads, simulated AJAX 503/retry, JSON/lazy image verification, narrow regression checks, escaping untrusted catalog text, wishlist persistence, quick-view quantity validation and focus restoration, delivery threshold arithmetic and mobile navigation.

React catalogue and design tests cover filtering/sorting, state persistence, delivery calculations, focus, API recovery, escaped text, five viewport widths, and measured geometry.

## Responsive screenshots
Full-page Chromium captures at 320, 375, 768, 1024 and 1440 CSS px.
All five had no horizontal overflow, loaded imagery and no application page errors or failed HTTP assets in the capture. See [responsive-results.json](docs/responsive-results.json).

## Debugging
Two observed layout issues were corrected, and the file:// console CORS issue was resolved by requiring HTTP server startup. Network failure handling is an intentional simulated test, not a production incident. See [DEVTOOLS.md](docs/DEVTOOLS.md).

## Mobile Lighthouse
97 performance, 100 accessibility, 100 best practices, 100 SEO. LCP 2.3 s, TBT 0 ms, CLS 0. Exact environment and timing appear in [summary.json](docs/audits/summary.json). The audit used local static HTTP hosting and simulated mobile conditions.

React audit: 95 performance and 100 in accessibility, best practices and SEO after early image discovery optimization (previous audit: 88 performance). React LCP 2.5s; TBT 10ms; CLS 0.

## Limits
- No Edge/Safari result claimed. WebKit setup failed due to missing system dependencies.
- Original layered PSD reference and implementation compared; no Figma Community file, Photoshop, Illustrator or Fireworks used.
- WordPress, Shopify, BigCommerce, Magento and PHP/MySQL examples are source only; PHP parser and Shopify schema checks passed, but no platform runtime or native PHP lint was available.
- Candidate's personal DevTools execution and code contributions are not yet verified.
