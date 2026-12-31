# Personal DevTools practice — Bharath Babu Medikonda

**Date:** 31 December 2026 · Windows, Chrome DevTools, local Python HTTP server · AI-guided training, not client or production incident work.

[Live storefront (V6)](https://bharathprabha1.github.io/form-field-storefront/) · [V7 engineering review and automated evidence](https://github.com/bharathprabha1/form-field-storefront/pull/1) · [Personal repair branch](https://github.com/bharathprabha1/form-field-storefront/tree/bharath-devtools-practice)

The V7 lab deliberately introduced three defects inside an isolated training page. Bharath reproduced the defects on his own machine, inspected DevTools, edited the source and pushed three commits. ChatGPT guided the steps, reviewed the screenshots and authored this evidence summary and the follow-up regression tests. The original V7 lab and live storefront are unchanged. Screenshots and raw traces are not published, by the candidate's choice; the recorded observations below are based on screenshots shared privately, not independently downloadable raw trace files.

## 1. Responsive CSS — Elements and Device Toolbar

At a 320 × 850 CSS-pixel viewport, the fixed 520 px width of the sample grid overflowed its frame. In the Styles panel the candidate changed the width to 100% and observed both cards fitting. The permanent source repair adds `min-width:0` as well.

- Before: `.broken-layout .sample-grid{width:520px}`.
- After: `.broken-layout .sample-grid{width:100%;min-width:0}`.
- Personal commit: [97c35f3](https://github.com/bharathprabha1/form-field-storefront/commit/97c35f3).
- Reproduce: open `/engineering/lab.html` at 320 px; inspect the grid and status. On the repair branch both toggle states now fit.

## 2. HTTP JSON request — Network

The original button attempted GET `/engineering/intentionally-missing-catalog.json`. Network showed 404 File not found, initiator `lab.js:18`, and a 460-byte HTML error response. The valid request returned 200, Content-Type application/json, 1,349-byte response and four catalogue entries. Keep log and Disable cache were enabled for the header inspection.

- Repair: change only the faulty handler URL to `../data/products.json`.
- Repaired request: GET `/data/products.json`, 200 OK; lab status: HTTP 200 · 4 products loaded.
- Personal commit: [1af40e0](https://github.com/bharathprabha1/form-field-storefront/commit/1af40e0).
- Reproduce: Network → Fetch/XHR; click the formerly faulty button, inspect Headers and Response. Button labels retain the original training exercise terminology.

## 3. JavaScript DOM selector — Console and Sources

The candidate reproduced `Uncaught TypeError: Cannot set properties of null (setting 'textContent')` at `lab.js:30:56`. The Sources view identified `#console-statuz`; evaluating the selector in the Console returned null. Evaluating `#console-status` returned the real paragraph element.

- Repair: change `document.querySelector('#console-statuz')` to `document.querySelector('#console-status')`.
- Personal commit: [92ff169](https://github.com/bharathprabha1/form-field-storefront/commit/92ff169).
- Candidate reported completing the final manual repair; a paused-breakpoint screenshot and final clean manual console screenshot were not provided, so breakpoint operation and final manual error-free state are not separately evidenced.
- The AI-authored regression test subsequently verified both handlers update the expected status without page errors.

## 4. Performance — controlled browser profiling

Local unthrottled Chrome Performance recordings, with the deliberately bounded busy wait contrasted against an asynchronous timer. Different trace selection lengths, single observed runs; neither a production benchmark nor a claim that an equivalent CPU-bound algorithm was optimized.

| Metric | Blocking | Non-blocking |
|---|---:|---:|
| Lab-reported elapsed wall time | 180 ms | 181 ms |
| Recorded INP | 187 ms | 6 ms |
| Scripting in selected recording range | 183 ms | 2 ms |
| Recording selection length | 5,987 ms | 6,851 ms |
| CLS during recording | 0 | 0 |

INP differed by 96.79% between these two observations. Recorded scripting totals differed by 98.91%, but the trace durations differ, so this is descriptive only. The blocking trace displayed a red-striped long task. The non-blocking timer leaves the main thread free while waiting. Do not claim these are field Core Web Vitals or production speed improvements.

## 5. Regression checks — AI-authored and executed, separate from personal work

Regression assertions [commit 8986667](https://github.com/bharathprabha1/form-field-storefront/commit/8986667) replace intentional-fault assertions only on the repaired practice branch. They cover both layout toggle states at 320, 375, 768, 1024 and 1440 px, actual 200 JSON responses and four items for both handlers, no runtime page errors and correct status changes, and both timing fixtures. Studio comparison and all existing storefront tests remain in the suite.

A local V7 workspace copy with the two exact repaired files fetched from GitHub was tested with Chromium using Playwright. Five engineering checks passed. Full suite: 31/32 initially; the remaining test failed because the temporary test copy omitted `docs/design/geometry.json`. After copying the existing docs directory (no application change), the one affected design test passed on targeted rerun. All 32 distinct checks therefore passed across the initial run and targeted rerun; **not** a single clean 32/32 run. No new Firefox, WebKit, native Safari or Edge results are claimed for this repair branch.

Reproduce from the complete branch:
```sh
npm ci
npx playwright install chromium
npm test -- --project=chromium
```
For manual practice, use `npm run serve` in another terminal and visit `http://localhost:8080/engineering/lab.html`. To reproduce the original faults, use the unchanged `engineering-v7` branch.

## 6. Separate V7 project-level evidence

The AI-assisted engineering review [PR #1](https://github.com/bharathprabha1/form-field-storefront/pull/1) documents the original V7 verification: [128/128 automated browser executions](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52922122324) across Chromium, Firefox, WebKit and Windows Edge; [fresh mobile Lighthouse](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52922091596) 98 performance and 100 accessibility, best practices and SEO on both storefront implementations; [design evidence](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52922091657) including 28 geometry assertions at zero deviation and five viewport widths; and [platform runtime checks](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52922122388) for WordPress/WooCommerce. Shopify is source-only. The paired design study measured normalized RMSE 0.086321 to 0.038833 (approximately 55% lower error, not pixel-identical). Native Safari was not rerun for V7. These are project/automated results, not personally executed candidate browser tests.

## Suggested résumé wording

AI-assisted frontend portfolio project: personally diagnosed and repaired three isolated defects using Chrome DevTools (responsive CSS overflow, failing HTTP JSON request, invalid DOM selector), with three public Git commits. Profiled blocking and asynchronous waiting in a controlled Chrome lab, observing interaction latency of 187 ms versus 6 ms. No professional client experience claimed.
