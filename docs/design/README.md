# Original PSD-to-HTML design study
- Source: [form-field-design.psd](form-field-design.psd), 1440 × 600 px, six raster layers plus merged composite. Generated independently from fixed artwork geometry using ImageMagick; not a native Photoshop authoring exercise. Individual layers are in layers/.
- [Reference](../../dist/design/reference.png), [implemented capture](implemented.png), [pixel difference](difference.png), [geometry](geometry.json), [measured geometry](geometry-results.json).
- Live implementation: https://form-field-storefront.recentbeaver16.chatgpt.site/design/
- At 1440px viewport, all 28 specified element coordinates and dimensions matched exactly in the Chromium capture. Automated test tolerance ±1 CSS pixel; actual specified deltas were 0.
- Normalized ImageMagick RMSE is 0.0863209 (see pixel-rmse.txt). RMSE is an error metric, not a pixel-match percentage. The initial normalized RMSE was 0.0955514. Bundling the matching licensed Noto Serif font and aligning the text break and button width reduced this to 0.0863209. Artwork and browser type rasterization still differ, so do not claim pixel-identical reproduction.
- Responsive HTML uses fluid dimensions and breakpoints at 850px and 575px; five widths tested. The mobile interpretation is a responsive extension of the desktop design, not a separately supplied PSD.
- No Figma Community asset or third-party copyrighted page recreated. The PSD is raster-layered, not editable vector/text layers. Open it in compatible software to practice manual asset inspection.
- Recreate artwork with `bash scripts/design-reference.sh` (ImageMagick and system fonts required). Capture with `node scripts/capture-v4.cjs` while local HTTP server runs.
