# Original design implementation reference

The Form & Field design is original, not copied from a third-party Figma Community file. No Figma pixel-difference score is claimed.

| Element | Design target | Implementation |
|---|---|---|
| Page shell | 1,400px maximum container, fluid 20–64px gutters | `.shell` |
| Hero | Equal-width columns on tablet/desktop; stacked on mobile | CSS grid; custom 575px breakpoint |
| Product cards | 4 across at ≥992px; 2 across below | Bootstrap 12-column grid `col-6 col-lg-3` |
| Product photos | Square cards, consistent aspect | 620px WebP assets, CSS aspect-ratio 1:1 |
| Typography | Editorial serif headings; sans-serif text | Georgia and Arial system font stacks |
| Main action | 48px minimum target | Custom button style |
| Narrow controls | Full-width search and sort at ≤359px | Custom media query |
| Layout verification | No horizontal overflow at five reference widths | `responsive-results.json` and five screenshots |

Version 4 includes an independent original PSD study. See [design evidence](design/README.md). This is not a Figma Community recreation and does not show personal Photoshop or Illustrator usage.
