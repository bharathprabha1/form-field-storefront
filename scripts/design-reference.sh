#!/usr/bin/env bash
set -euo pipefail
# Independent artwork based on the 1440px design geometry, not an HTML screenshot.
cd "$(dirname "$0")/.."
L=docs/design/layers
mkdir -p "$L"
SANS=$(fc-match -f '%{file}' Arial)
BOLD=$(fc-match -f '%{file}' 'Arial:style=Bold')
SERIF=$(fc-match -f '%{file}' Georgia)
magick -size 1440x600 xc:'#f7f6f1' "$L/01-background.png"
magick -size 1440x600 xc:none -fill '#e7eadc' -draw 'rectangle 40,80 719,599' "$L/02-panel.png"
magick dist/assets/tote.webp -resize '680x520^' -gravity center -extent 680x520 +repage "$L/photo.png"
magick -size 1440x600 xc:none "$L/photo.png" -geometry +720+80 -composite "$L/03-photo.png"
magick -size 1440x600 xc:none -font "$BOLD" -fill '#202b26' -pointsize 30 -kerning -2 -annotate +40+49 'form&field.' -font "$SANS" -pointsize 16 -kerning 0 -annotate +1270+46 'Shop' -annotate +1330+46 'React shop' "$L/04-navigation.png"
magick -size 1440x600 xc:none -font "$BOLD" -pointsize 12 -kerning 2 -fill '#4c624b' -annotate +104+177 'THE FIELD COLLECTION' -font "$SERIF" -pointsize 72 -kerning -3 -fill '#202b26' -annotate +104+266 'Made for' -annotate +104+342 'every day.' -font "$SANS" -kerning 0 -pointsize 18 -annotate +104+403 'Considered essentials for the places' -annotate +104+430 'life takes you.' "$L/05-copy.png"
magick -size 1440x600 xc:none -fill '#334b3b' -draw 'rectangle 104,464 291,511' -font "$BOLD" -pointsize 14 -fill white -annotate +128+493 'Explore the collection' "$L/06-button.png"
magick "$L"/0*.png -background none -layers merge +repage -alpha remove -alpha off dist/design/reference.png
magick dist/design/reference.png "$L"/0*.png -colorspace sRGB -depth 8 -type TrueColorAlpha docs/design/form-field-design.psd
magick identify docs/design/form-field-design.psd
rm "$L/photo.png"
