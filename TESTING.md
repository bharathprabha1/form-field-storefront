# Version 6 regression and visual QA
The revised storefront adds 4 tests per browser: functional category tiles, featured quick view and focus restoration, search keyboard shortcut with reduced motion, responsive campaign asset and evidence links. The QA workflow also captures both storefronts at five widths and reruns mobile Lighthouse on each implementation. Optimized v6 [visual audit](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52795038792) reported 98/99 performance (jQuery/React), 100/100 across other categories, no overflow or errors at ten viewport captures. Earlier results below are historical.

# QA results — 29 Dec 2026

## Local automated run (historical)
Command: `CHROMIUM_PATH=/tmp/chromium npm test -- --project=chromium --project=firefox --workers=2` (Linux testing environment, Python localhost HTTP server).
**46 passed, 0 failed (23.9s); 23 tests per browser.**

| Browser | Version / platform | Result | Differences and fixes |
|---|---|---|---|
| Chromium | Headless Chromium 158.0.8127.0 / Linux | 23/23 passed | Shared narrow layout corrections verified; no remaining browser-specific failures in suite |
| Firefox | 162.0.1 / Linux | 23/23 passed | Shared narrow layout corrections verified; no remaining browser-specific failures in suite |
| Chrome (interactive) | Cloud Chrome / Linux | v1 manual workflow passed; updated deployment smoke check separately | Actual Chrome and Chromium are related; don't count these as separate rendering engines |
| Microsoft Edge | Windows GitHub runner | 23/23 passed | Actual Edge channel |
| WebKit | Linux GitHub runner | 23/23 passed | WebKit engine; not actual Safari |
| Safari | Safari 27.2 / macOS native WebDriver | 5/5 smoke checks passed | Actual Safari; separate suite, iOS Safari not tested |

The suite covers filtering/search, two sort directions, cart arithmetic/persistence/removal and keyboard focus, five viewport widths, page errors and asset loads, simulated AJAX 503/retry, JSON/lazy image verification, narrow regression checks, escaping untrusted catalog text, wishlist persistence, quick-view quantity validation and focus restoration, delivery threshold arithmetic and mobile navigation.

React catalogue and design tests cover filtering/sorting, state persistence, delivery calculations, focus, API recovery, escaped text, five viewport widths, and measured geometry.

## Independent GitHub Actions confirmation
[GitHub Actions browser QA](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52573537908) on commit `9e22c05`: Linux 69/69 (Chromium, Firefox, WebKit) and Windows Microsoft Edge 23/23, total **92/92 passed**. Both jobs completed successfully. [Native Safari run](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52574687520) additionally passed five desktop smoke checks in Safari 27.2 using Safari WebDriver. This repeats the local Chromium/Firefox suite on CI and adds two browser environments, not 138 distinct tests. See [CI validation](docs/CI_VALIDATION.md).

[Platform runtime smoke tests](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52574108905) passed isolated PHP/MySQL HTTP checks and WordPress/WooCommerce activation, shortcode and theme checks.

## 30 December follow-up
The owner enabled Pages; deployment succeeded. A later Edge run had one setup timeout before the fault-injection step, while the Linux job passed. The QA setup was adjusted to isolate the 503 scenario and allow realistic load time; Edge is run serially with failure trace collection. The corrected [CI run 52737745877](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52737745877) passed **92/92** again (Linux 69; Windows Edge 23). The [native Safari rerun](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52737745833) also passed 5/5. See [CI validation](docs/CI_VALIDATION.md) for details, including the interrupted local verification attempt.

## Responsive screenshots
Full-page Chromium captures at 320, 375, 768, 1024 and 1440 CSS px.
All five had no horizontal overflow, loaded imagery and no application page errors or failed HTTP assets in the capture. See [responsive-results.json](docs/responsive-results.json).

## Debugging
Two observed layout issues were corrected, and the file:// console CORS issue was resolved by requiring HTTP server startup. Network failure handling is an intentional simulated test, not a production incident. See [DEVTOOLS.md](docs/DEVTOOLS.md).

## Mobile Lighthouse
97 performance, 100 accessibility, 100 best practices, 100 SEO. LCP 2.3 s, TBT 0 ms, CLS 0. Exact environment and timing appear in [summary.json](docs/audits/summary.json). The audit used local static HTTP hosting and simulated mobile conditions.

React audit: 95 performance and 100 in accessibility, best practices and SEO after early image discovery optimization (previous audit: 88 performance). React LCP 2.5s; TBT 10ms; CLS 0.

## Limits
- Actual Edge and Playwright WebKit are verified on GitHub CI. Native macOS Safari passed the five-check smoke suite; a full 23-case native Safari suite and iOS Safari remain unverified.
- Original layered PSD reference and implementation compared; no Figma Community file, Photoshop, Illustrator or Fireworks used.
- PHP/MySQL and WordPress/WooCommerce passed local development runtime tests on CI. Shopify, BigCommerce and Magento remain source-only; no live production stores were used.
- Candidate's personal DevTools execution and code contributions are not yet verified.

## Version 6 optimized redesign

[Verified CI run 52795038792](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52795038792) passed **108/108 Playwright executions** (81 Linux Chromium/Firefox/WebKit and 27 Windows Microsoft Edge). Mobile Lighthouse: 98 jQuery / 99 React performance and 100 for accessibility, best practices and SEO in both. All ten viewport captures had loaded images, zero horizontal overflow, no failed responses and no page errors. See [modern design notes](docs/MODERN_DESIGN.md) for the drawer correction, CSS optimization, and verification scope. Earlier native Safari results are historical.
