# VELORA — Elevate the everyday

An original, AI-assisted fashion e-commerce frontend portfolio with a responsive editorial storefront, motion design, 12-product catalogue and a separate React implementation.

**[Live storefront](https://bharathprabha1.github.io/form-field-storefront/)** · **[React storefront](https://bharathprabha1.github.io/form-field-storefront/react/)** · **[Engineering evidence](https://bharathprabha1.github.io/form-field-storefront/evidence/)** · **[Design study](https://bharathprabha1.github.io/form-field-storefront/design/)** · **[DevTools practice lab](https://bharathprabha1.github.io/form-field-storefront/engineering/lab.html)**

[![Storefront QA](https://github.com/bharathprabha1/form-field-storefront/actions/workflows/qa.yml/badge.svg)](https://github.com/bharathprabha1/form-field-storefront/actions/workflows/qa.yml) [![GitHub Pages](https://github.com/bharathprabha1/form-field-storefront/actions/workflows/pages.yml/badge.svg)](https://github.com/bharathprabha1/form-field-storefront/actions/workflows/pages.yml)

![VELORA desktop, version 10](dist/evidence/velora-desktop.webp)

[Mobile preview](dist/evidence/velora-mobile.webp) · [Opening animation frame](dist/evidence/velora-opening.webp)

> Portfolio demonstration only. No real checkout, payment processing or customer data collection. The project was formerly Form & Field; its repository and Pages URL are retained so existing application links remain valid.

## Highlights
- Original VELORA brand, animated opening signature (once per session), and reduced-motion support.
- Editorial hero with staggered lettering, image entrances, scroll reveals, micro-interactions, and animated shopping dialogs.
- 12 product entries across apparel, accessories and footwear with optimized WebP imagery, including eight additional AI-generated product images.
- Featured and new-arrival quick views, search, category and new-arrival filters, sorting, wishlist and persistent shopping bag, validated quantity controls and shipping threshold.
- HTML5, CSS3, Bootstrap 5, ES6 modules, jQuery AJAX and a local JSON catalogue.
- Separate React 19 implementation with Fetch, controlled filters, error recovery and independently persisted cart.
- Semantic HTML, keyboard focus management, responsive layouts, no external runtime animation library.
- Design-to-code geometry study, engineering studio, isolated DevTools training exercises, and documented personal practice.

## Run locally
Install Node.js 22+, npm and Python 3.
```sh
npm ci
npm run build
npm run serve
```
Open http://localhost:8080. On Windows, if necessary use `py -m http.server 8080 --directory dist`. The source uses HTTP modules and AJAX; do not open dist/index.html directly as a local file.

## Quality and testing
### Verified V10 release (1 January 2027)
- **160/160 Playwright executions passed**: 40 each on Chromium, Firefox, WebKit and Windows Edge. [QA workflow](https://github.com/bharathprabha1/form-field-storefront/actions/runs/53094768334); [Chromium/Firefox/WebKit job](https://github.com/bharathprabha1/form-field-storefront/actions/runs/53094768334/job/164414172206); [Edge job](https://github.com/bharathprabha1/form-field-storefront/actions/runs/53094768334/job/164414172565).
- **Mobile Lighthouse: 98 performance, 100 accessibility, 100 best practices, 100 SEO** for both jQuery and React implementations; five viewport widths checked on both, no image failures, browser errors or horizontal overflow reported. [Visual audit job](https://github.com/bharathprabha1/form-field-storefront/actions/runs/53094768334/job/164414172557). Simulated lab results, not field measurements.
- [Native macOS Safari smoke](https://github.com/bharathprabha1/form-field-storefront/actions/runs/53094768385) passed (limited scope, not full iOS coverage).
- [Commerce workflow](https://github.com/bharathprabha1/form-field-storefront/actions/runs/53094768320): WordPress/WooCommerce passed; PHP/MySQL failed a stale old-brand HTML assertion. The assertion has been updated; the rerun is needed to confirm the result. Earlier platform results remain historical.

Verified release commit: [855e54f](https://github.com/bharathprabha1/form-field-storefront/commit/855e54feef339f0ca121fed247ae3e8c888b03bb). Tests include isolated engineering exercises. Results are automated, not candidate-performed manual testing.

```sh
npx playwright install chromium firefox webkit
npm test
```
The suite checks the product catalogue, search/sort, bag arithmetic, retry/recovery, accessibility preferences, responsive widths (320, 375, 768, 1024, 1440), React, design geometry and the opening signature. The native Safari smoke, Windows Edge job and simulated mobile Lighthouse workflows run separately. See [current validation scope](TESTING.md) and [GitHub Actions](https://github.com/bharathprabha1/form-field-storefront/actions).

Historical browser runs, audits and design screenshots remain available in [engineering evidence](dist/evidence/index.html). They are not new VELORA measurements. [Personal DevTools practice (candidate branch)](https://github.com/bharathprabha1/form-field-storefront/tree/bharath-devtools-practice) records separately executed exercises. See [AI assistance disclosure](docs/AI_ASSISTANCE.md) and [skills matrix](docs/JD_MATRIX.md).

## Commerce-platform exercises
Separate development examples: [PHP/MySQL](extras/php-mysql/README.md), [WordPress child theme](extras/form-field-child/README.md), [WooCommerce plugin](extras/wordpress-plugin/README.md), [Shopify](extras/shopify/README.md), [BigCommerce](extras/bigcommerce/README.md), [Magento](extras/magento/README.md). Earlier isolated platform tests are documented in [CI validation](docs/CI_VALIDATION.md). They are not live merchant stores. Compatibility namespaces and shortcode IDs are intentionally retained.

## Structure
- `dist/` — static deployment, storefront, React, imagery and evidence
- `src/` — React JSX source
- `tests/` — Playwright regression tests
- `scripts/` — screenshot, audit and platform checks
- `docs/` — design, testing, AI assistance and engineering records
- `extras/` — optional platform integration exercises
- `.github/workflows/` — QA and GitHub Pages deployment

## Deployment
GitHub Pages publishes `dist/` from main. The original repo slug remains for URL continuity. The former branding appears only in historical evidence, URLs and compatibility identifiers. VELORA is a fictional portfolio brand; trademark availability has not been verified.

**Developer portfolio:** Bharath Babu Medikonda — AI-assisted development, with separately documented hands-on practice.
