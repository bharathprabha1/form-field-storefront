> **Current release: VELORA V10 — Elevate the everyday.** See [release notes](VELORA_V10.md) and [verification scope](../TESTING.md). Earlier results below are historical, not V10 measurements. Existing repository URLs remain compatible.

# Coalition Technologies — portfolio evidence matrix
| Requirement | Evidence | Status |
|---|---|---|
| HTML5 / CSS3 / responsive | Original storefront + design study + five viewport captures | Implemented and tested |
| ES6+ / modules / jQuery / AJAX | catalog.js, app.js, tests | Implemented and tested |
| Bootstrap | Local Bootstrap grid and custom breakpoints | Implemented and tested |
| React or similar | React 19 components, useState/useEffect/useMemo/useRef, controlled inputs, Fetch | Implemented and tested |
| Pixel-accurate PSD conversion | Original six-layer PSD, geometry and raster comparison | Measured design study; not pixel-identical, not third-party PSD |
| Chrome DevTools | CDP capture of Console, Network and DOM; manual exercises | Automated evidence; personal interactive experience unverified |
| Cross-browser | Chromium, Firefox, WebKit, Microsoft Edge — 23 tests each on CI | 92/92 passed + 5/5 real macOS Safari smoke checks; iOS not tested |
| Optimized visuals | WebP, lazy loading, image dimensions, preload | Implemented and audited |
| eCommerce | Catalogue, wishlist, cart, totals, quick-view, demo checkout | Implemented and tested; no payment |
| Git | Public GitHub repository; commit history, CI workflows | Published and verified; GitHub Pages deployment succeeded |
| PHP / MySQL | PDO parameterized search + SQL schema + Docker Compose | Isolated HTTP and actual MySQL smoke tests passed |
| WordPress / theme + plugin | Child theme and WooCommerce shortcode plugin | Isolated WordPress/WooCommerce activation and smoke tests passed |
| Shopify | Configurable Liquid collection section | Source-only; schema JSON checked |
| BigCommerce | Cornerstone-oriented Stencil partial | Source-only |
| Magento | Catalog block module | Source-only; PHP static syntax checked |
| Photoshop, Illustrator, Fireworks | PSD file generated with ImageMagick | No experience demonstrated in Adobe tools |
| Collaboration, deadlines, English, shift and workstation | Candidate evidence and interview | Cannot be established through code |

Version 6 strengthens visual presentation and adds reduced-motion-safe effects, category navigation, keyboard search and responsive art. Historical QA results in the table are kept distinct from the current verification workflow.
