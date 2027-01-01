# Form & Field V7 — engineering studio
This is a review branch, not a replacement for the existing production storefront. The classic jQuery and React implementations, catalog behavior and V6 measurements remain intact. The design-study-only text alignment correction is scoped to desktop and preserves the original PSD reference.

- [Personal DevTools workbook](PERSONAL_WORKBOOK.md) — isolated, four exercises; candidate completion pending.
- [Platform customization](PLATFORM_CUSTOMIZATION.md) — actual WordPress source changes and expanded runtime assertions; Shopify source-level changes.
- [V7 design and performance workflow](../../.github/workflows/engineering-v7.yml) — repeatable Chromium measurements.
- [Engineering studio](../../dist/engineering/index.html) — interactive image comparison, machine-readable evidence and practice fixture links.
- [Measurements](../../dist/engineering/design-results.json) and [profile](../../dist/engineering/profile-results.json).
- [AI disclosure](../AI_ASSISTANCE.md) — no personal claims; automated captures are not manual DevTools.

## Reproduce
```sh
npm ci
npx playwright install chromium
npm run serve
# separate terminal:
node scripts/v7/capture.cjs
python -m pip install Pillow==12.0.0
python scripts/v7/compare.py
npm test -- --project=chromium
```
The design script compares the original 1440×600 reference and actual implementation without resizing, records the SHA-256 of each input, computes RGB normalized RMSE and a thresholded channel-difference fraction, and reports per-region error. Both metrics are errors, **not percent visual similarity**. Geometry uses 28 coordinate/dimension assertions within 1 CSS px and 5 responsive viewport measurements. Profile measures six individual cache-disabled local runs with PerformanceObserver, resource timings and CDP; local browser and the unthrottled profile are not field measurements or Lighthouse. V6 scores are historical, not newly claimed for V7.

Playwright practice checks establish actual 404/200, intentional exception and recovery, mobile overflow repair and both performance fixtures. These are deliberate training examples separate from the real storefront. The exercises and source are AI-authored; manual screenshots, personal commits and interview knowledge require the candidate to do the work.

## Recorded local measurement (31 Dec 2026)
Chromium 158.0.8127.0, 1440×900 CSS viewport, device scale 1; capture crop 1440×600. Same environment and frozen reference: normalized RMSE 0.086321 before versus 0.038833 after (approximately 55.0% lower error). The calibrated heading moves ink up 6px and the description down 2px while layout boxes remain unchanged. All 28 geometry deltas were exactly zero; tested 320, 375, 768, 1024 and 1440 without horizontal overflow. Remaining region error, particularly navigation and button text, is measured and disclosed rather than called pixel-identical. The comparison page uses lossless WebP derived from actual captures.
