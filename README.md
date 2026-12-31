# Form & Field — Editorial Frontend Portfolio Suite (v6)

An original, AI-assisted editorial eCommerce frontend suite: HTML5/CSS3, Bootstrap 5, ES modules, jQuery AJAX, React 19, a design-to-code study, and optional commerce-platform source exercises.

**[Live demo — GitHub Pages](https://bharathprabha1.github.io/form-field-storefront/)** · [Alternate live demo](https://form-field-storefront.recentbeaver16.chatgpt.site/) · [React storefront](https://form-field-storefront.recentbeaver16.chatgpt.site/react/) · [Design study](https://form-field-storefront.recentbeaver16.chatgpt.site/design/) · [Public engineering evidence](https://form-field-storefront.recentbeaver16.chatgpt.site/evidence/) · [Job skills matrix](docs/JD_MATRIX.md) · [QA evidence](TESTING.md) · [Lighthouse report](docs/audits/lighthouse-mobile.html) · [Debugging notes](docs/DEVTOOLS.md)

> Portfolio demonstration only: no real checkout, customer data collection, or backend payment integration.

![Version 6 desktop capture](dist/evidence/modern-desktop.webp)

[Mobile viewport preview](dist/evidence/modern-mobile.webp) · [Full screenshot and Lighthouse artifact](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52795038792/artifacts/18259791752) (GitHub sign-in may be required for download).

*Version 6 adds an original editorial layout and targeted motion. Earlier screenshots below are version 4 baseline evidence.*

[![Storefront QA](https://github.com/bharathprabha1/form-field-storefront/actions/workflows/qa.yml/badge.svg)](https://github.com/bharathprabha1/form-field-storefront/actions/workflows/qa.yml)

## Features
- Modern editorial campaign with responsive WebP imagery, category navigation, animated product imagery and dialogs, progressively enhanced scroll reveals, and reduced-motion support.
- Featured-product quick view, accessible category focus, sticky desktop navigation and a keyboard search shortcut.
- Separate React catalogue with components, hooks, controlled filters, Fetch error/retry, persistent cart and recomputed shipping. The original jQuery implementation remains intact. Each implementation has its own cart storage.
- Independent 1440 × 600 layered raster PSD and responsive semantic HTML implementation with measured geometry, reference image, actual capture and pixel difference.
- Optional PHP/MySQL local catalogue, WordPress child theme and WooCommerce shortcode plugin, Shopify Liquid section, BigCommerce Stencil partial, Magento catalogue block. These are development exercises, not live platform stores. PHP/MySQL, the WordPress child theme and the WooCommerce shortcode passed isolated runtime tests.
- Accessible product detail dialog with quantity validation, saved-item toggle and keyboard focus restoration.
- Persistent wishlist and saved-only filter, plus responsive navigation available on narrow screens.
- Delivery progress, estimated shipping fee and total with a $100 complimentary-delivery threshold.
- Bootstrap 5.3.8 grid plus custom media queries; semantic HTML and keyboard-accessible shopping bag.
- Modern JavaScript modules, ES6+ syntax, event delegation and jQuery 3.7.1 AJAX from `dist/data/products.json`.
- Catalog loading, request error and retry states; search, category filtering, price/name sorting and empty-state handling.
- Restricted catalog IDs and validated JSON structure; HTML escaping for dynamically displayed catalog text.
- Persistent cart, quantity controls, computed totals and demo order review.
- Separate compressed WebP product assets, intrinsic image dimensions, lazy-loaded catalog images and prioritized hero image.
- Playwright regression tests; GitHub Actions QA and GitHub Pages deployment configurations.

## Responsive design
Version 4 baseline screenshots at five widths (CSS pixels); click a link to view the full-resolution capture.

| 320px | 375px | 768px | 1024px | 1440px |
|---|---|---|---|---|
| [Mobile XS](docs/screenshots/320px.png) | [Mobile](docs/screenshots/375px.png) | [Tablet](docs/screenshots/768px.png) | [Laptop](docs/screenshots/1024px.png) | [Desktop](docs/screenshots/1440px.png) |
| 2 cards | 2 cards | 2 cards | 4 cards | 4 cards |

<img src="docs/screenshots/375px.png" width="230" alt="375px mobile storefront">

Custom breakpoints: 359px (full-width search/sort), 575px (stacked hero and mobile card layout), 991px (stacked catalog controls). Bootstrap uses `col-6 col-lg-3` for the two- to four-card transition at 992px. All five widths had zero horizontal overflow. [Product detail dialog](docs/screenshots/quick-view.png) and [shopping bag](docs/screenshots/shopping-bag.png) screenshots highlight the final interactions.

## Version 4–5 measured quality (29–30 Dec 2026, historical)
| Metric | Result |
|---|---:|
| Lighthouse mobile performance | 97/100 |
| Lighthouse accessibility | 100/100 |
| Lighthouse best practices | 100/100 |
| Lighthouse SEO | 100/100 |
| Largest Contentful Paint | 2.3 s |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0 |
| Browser regression tests | [92/92 across Chromium, Firefox, WebKit and Microsoft Edge](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52737745877) |
| Native macOS Safari smoke | 5/5 checks passed (Safari 27.2) |
| React Lighthouse performance | 95/100 |
| React accessibility, best practices, SEO | 100/100 each |
| React LCP | 2.5 s |

Lighthouse 13.9.1, simulated mobile audit on a locally served version 4 copy; scores may vary by hardware, network and host. Reports are saved under [docs/audits](docs/audits). These are automated audit scores, not a complete accessibility certification.

## Version 6 validation
[Design and interaction notes](docs/MODERN_DESIGN.md).
[Version 6 verification run](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52795038792) captures both storefronts at all five widths and runs simulated mobile Lighthouse. Results for the optimized build (30 December 2026):

| Metric | jQuery | React |
|---|---:|---:|
| Performance | 98 | 99 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| LCP | 2.2 s | 1.9 s |
| CLS | 0 | 0 |

**108/108 Playwright executions passed**: 81 Linux Chromium/Firefox/WebKit and 27 Windows Microsoft Edge (27 per browser project). [Verified workflow](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52795038792).

[Original storefront summary](dist/evidence/summary-modern.json) · [React summary](dist/evidence/summary-modern-react.json) · [Ten viewport captures and checks](dist/evidence/responsive-modern.json). Results vary with hardware and network. The earlier figures are retained below as historical evidence.

## Run locally
Install Node.js (22+), npm and Python 3.
```sh
npm ci
npm run build
npm run serve
```
Open http://localhost:8080. Windows alternative: `py -m http.server 8080 --directory dist`.
Do **not** open index.html via file://: ES modules and AJAX require HTTP(S).

## Run tests
```sh
npx playwright install chromium firefox webkit
npm test
```
To run Chromium and Firefox only: `npm test -- --project=chromium --project=firefox`.
To test actual Microsoft Edge when installed, set environment variable `EDGE_TEST=1` and run `npm test -- --project=edge`. WebKit is a compatibility proxy, not the actual Safari browser. The separate [native macOS Safari smoke run](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52574687520) passed five checks in Safari 27.2; the [30 Dec rerun](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52737745833) also passed. It is not the full 23-case Playwright suite.

Screenshots and Lighthouse runner scripts are under `scripts/`. With the server running, set `TEST_URL` if needed and use `node scripts/capture.cjs` or `node scripts/audit.mjs`; set `CHROMIUM_PATH` for a custom Chromium binary.

## Additional platform runtime checks
The [Local commerce integration smoke tests](https://github.com/bharathprabha1/form-field-storefront/actions/workflows/platform-runtime.yml) workflow exercises the PHP/MySQL endpoint in Docker and the WordPress child theme and WooCommerce shortcode in a temporary development installation. The [recorded CI run](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52574108905) passed both platform jobs. See [CI validation](docs/CI_VALIDATION.md) for evidence and limitations.

## Deploy
Static publish directory: `dist/`. The React bundle is checked in; rebuild with `npm run build` after changing JSX.
- GitHub Pages: [live storefront](https://bharathprabha1.github.io/form-field-storefront/) — deployed successfully on [run 52737745826](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52737745826). The workflow publishes only dist, not a Jekyll build.
- Netlify: import the repository, use an empty build command and publish directory dist. The included netlify.toml declares this.
- Existing public deployment: [Form & Field](https://form-field-storefront.recentbeaver16.chatgpt.site/).

## Evidence and design notes
- [Responsive measurements](docs/responsive-results.json)
- [Browser testing and limitations](TESTING.md)
- [Debugging observations with before/after captures](docs/DEVTOOLS.md)
- [Original design specification](docs/DESIGN_SPEC.md) (not a Figma Community recreation)
- [AI contribution disclosure](docs/AI_ASSISTANCE.md)
- [Layered PSD and design comparison](docs/design/README.md)
- [WordPress child theme](extras/form-field-child/README.md), [WooCommerce plugin](extras/wordpress-plugin/README.md), [Shopify](extras/shopify/README.md), [PHP/MySQL](extras/php-mysql/README.md), [BigCommerce](extras/bigcommerce/README.md), [Magento](extras/magento/README.md) — see [CI validation](docs/CI_VALIDATION.md) for tested runtimes and remaining source-only examples.
- [Static platform checks](docs/platform-source-checks.txt)
- [Interview practice and personal verification](docs/HANDOFF.md)

## Project structure
```text
dist/
  index.html            semantic page
  react/                built React storefront
  design/               PSD implementation study
  styles.css            custom responsive styles
  app.js                ES module UI/cart behavior
  catalog.js            AJAX data loader and output escaping
  data/products.json    local mock API
  assets/               optimized WebP photos
  vendor/               locally bundled Bootstrap and jQuery
tests/                  Playwright regression tests
docs/                   screenshots, audits, debugging and disclosure
scripts/                reproducible screenshot/audit utilities
src/                    React JSX source
extras/                 optional platform and PHP/MySQL exercises
.github/workflows/       CI and Pages deployment
```

## V7 engineering review branch
The [engineering studio](dist/engineering/index.html) is a separate additive upgrade. See [V7 engineering documentation](docs/v7/README.md), [personal Chrome DevTools workbook](docs/v7/PERSONAL_WORKBOOK.md), [platform customization exercises](docs/v7/PLATFORM_CUSTOMIZATION.md), [design geometry and pixel metrics](dist/engineering/design-results.json), and [performance profile](dist/engineering/profile-results.json). Run the branch locally using the setup above and open /engineering/. The intentional practice defects are isolated from the existing shop. No candidate completion or Adobe-tool usage is claimed. The live main-branch demo remains V6 until this review branch is merged.
