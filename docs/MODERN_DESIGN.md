> **Current release: VELORA V10 — Elevate the everyday.** See [release notes](VELORA_V10.md) and [verification scope](../TESTING.md). Earlier results below are historical, not V10 measurements. Existing repository URLs remain compatible.

# Version 6 — editorial visual upgrade
An original AI-assisted design, independent of any existing retailer. The design-to-code PSD study remains unchanged as a separate exercise.

## Interaction design
- Editorial campaign: two locally optimized WebP sources, with intrinsic dimensions and priority loading.
- Category tiles: real buttons that reset saved/search filters, select a category, and move focus to the catalogue heading; "View all essentials" restores all four items.
- Featured tote: reuses the accessible native quick-view dialog and restores focus when closed.
- Image scaling, short dialog entrances, and non-blocking IntersectionObserver section reveals; no perpetual scroll animation and no content hidden before observation. System reduced-motion preference disables effects.
- Search shortcut "/" is ignored in editable controls and modal dialogs. Desktop navigation stays available while scrolling.
- Existing product filtering, sorting, wishlist, storage, AJAX retry, quantity limits, delivery calculation and demo checkout remain intact.
- React receives the same coordinated typography, buttons and product presentation, without altering its state architecture.

## Verification
Test names and assets are recorded in tests/modern.spec.cjs and scripts/capture-modern.cjs. Review the GitHub Actions workflow for fresh regression counts, responsive screenshots and audit artifacts. Earlier Lighthouse and screenshot files are versioned historical baselines; they are not fresh measurements of the modern layout.

All campaign artwork was generated for this fictional demo, then converted to WebP for file size. No payment or customer data is collected.

## QA correction
The first redesigned branch run exposed a genuine transient overflow during bag opening: the drawer translated 14 px beyond the right viewport edge, violating responsive geometry in 14 Linux browser cases. The animation was changed to opacity-only, preserving the exact drawer box throughout. Existing geometry assertions were retained; see the follow-up workflow.

The follow-up visual audit varied (89–94 performance on the classic storefront, 94 on React, with 100 across the other categories); Lighthouse identified the full Bootstrap bundle as a blocking resource. The shop pages now load concatenated licensed Bootstrap Reboot and Grid 5.3.8, plus four required local utility classes, rather than the entire framework stylesheet. Responsive campaign preload and moving the entrance effect off the hero heading further protect first paint.

Observed optimized visual audit: 98 performance (jQuery), 99 (React), 100 in all three other categories, 2.2 s / 1.9 s LCP and zero CLS. All ten responsive captures showed loaded images, no horizontal overflow, no failed responses and no page errors. See run 52795038792, artifact 18259791752. The same app and CSS were tested; final documentation adds summaries and cropped screenshot previews.

The optimized [CI run](https://github.com/bharathprabha1/form-field-storefront/actions/runs/52795038792) passed all 108 Playwright executions, 27 per browser project. Native Safari smoke results documented in earlier releases are historical and are distinct from WebKit.

Publication follow-up: the first Pages attempt could not see a just-uploaded artifact; retry discovered duplicate names. Pages now uses attempt-specific names and waits for artifact metadata. Native Safari loaded the modern catalogue but Selenium could not select an off-screen sort control after the taller hero was introduced. The smoke harness now scrolls each real control to the viewport center and checks hit-testing before interaction; the existing behavior assertions remain unchanged.
