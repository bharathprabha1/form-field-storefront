# VELORA V10 — verification and historical evidence

Version 10 introduces the rebrand, 12-item catalogue, editorial animation and opening signature. Release-quality verification includes five responsive widths, reduced motion, one-time splash, keyboard dismissal, shop/React checkout-demo flows and historical design geometry. Additional isolated DevTools fixtures are tested separately.

Run `npm ci`, `npm run build`, `npx playwright install chromium firefox webkit` and `npm test`. GitHub Actions runs Chromium, Firefox, WebKit, Windows Edge, native Safari smoke, and version-specific visual/Lighthouse checks. Consult the [workflow runs](https://github.com/bharathprabha1/form-field-storefront/actions) for the actual result of a given commit. Native Safari smoke is not full iOS Safari coverage.

## Historical evidence
- [Version 8 baseline commit](https://github.com/bharathprabha1/form-field-storefront/tree/d8b906db4fd57a63dd363761931a2772e86a4448) retains the old documentation.
- [Version 6 verified QA](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52795038792): 108 passing Playwright executions; simulated mobile Lighthouse performance 98/99 (jQuery/React). Accessibility, best practices and SEO 100 each. These are not V10 scores.
- [Version 7 engineering study](https://github.com/bharathprabha1/form-field-storefront/pull/1) and [candidate practice branch](https://github.com/bharathprabha1/form-field-storefront/tree/bharath-devtools-practice).
- [Previous native Safari smoke](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52737745833); [platform runtime smoke](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52574108905). These represent earlier releases.

No claim of independent candidate authorship of generated code, production commerce operation or full manual accessibility audit is made. The archived reports remain unchanged.
