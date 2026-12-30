# Independent GitHub Actions verification
Date: 29 December 2026. These are observed successful CI runs on public GitHub, not estimates and not production deployment claims.

## Browser regression suite
- [Run 52573537908](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52573537908), commit `9e22c05`.
- [Linux cross-browser job](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52573537908/job/162671599639): log reports **69 passed (35.1s)** across Chromium, Firefox and Playwright WebKit.
- [Windows Microsoft Edge job](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52573537908/job/162671599108): log reports **23 passed (17.6s)** in installed Microsoft Edge.
- Total: 92/92 (23 cases each across four browser projects). The earlier local 46-case results are a separate historical run, not added to this count. WebKit does not substitute for native Safari.

## PHP/MySQL and WordPress/WooCommerce runtime
- [Run 52574108905](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52574108905), commit `37063c2`. Both jobs succeeded in disposable development environments.
- [PHP/MySQL job](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52574108905/job/162673597411) observed PASS: seeded catalogue and JSON contract; name/category search and empty result; ascending/descending sorting; invalid sort, oversized search and invalid query type; literal SQL-like query and unsupported HTTP verb.
- [WordPress/WooCommerce job](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52574108905/job/162673598266) observed PASS: WooCommerce-not-active fallback; WooCommerce loaded; custom shortcode registered; child theme activated; correct parent theme; empty product state; responsive grid markup rendered; both real WooCommerce products rendered; shortcode limit respected; plugin stylesheet enqueued; child-theme stylesheet enqueued.
- Neither environment is a live merchant store or a production backend. Shopify, BigCommerce and Magento remain examples for integration into their respective development platforms.

## Native Safari
[Run 52574687520](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52574687520) succeeded on commit `e7ae7e7`. [Native Safari job](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52574687520/job/162675618868) reported browser capabilities Safari 27.2 macOS. Five PASS observations: jQuery catalogue, sorting, cart and shipping, React catalogue and persistence, and responsive design smoke. This is actual desktop Safari, not Playwright WebKit. It is a separate shorter suite, not 23/23 full native Safari or iOS coverage.

## 30 December follow-up
- [Pages deployment 52691602896](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52691602896) succeeded after the owner enabled GitHub Pages. The deployed URL is [GitHub Pages](https://bharathprabha1.github.io/form-field-storefront/). Retain the dist-only Pages workflow rather than the competing default Jekyll workflow.
- [QA run 52691602823](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52691602823): Linux passed 69 checks; Edge passed 22 of 23. The failed case timed out in its initial normal catalogue setup, **before** the simulated 503 test executed. A Windows localhost connection abort also appeared in that job log; the root cause is not proven. The failure case is now isolated so that it installs the 503 route before the initial navigation and verifies recovery directly. Normal-load expectations allow 12 seconds (the AJAX client times out after 8 seconds); Edge runs serially, and failure traces are uploaded. See the [current QA workflow](https://github.com/bharathprabha1/form-field-storefront/actions/workflows/qa.yml) for the follow-up result.
