# Palette Extractor

A free tool that runs in your browser. Open an image and get its colour palette with a pixel count for every colour. Copy the hex codes, or download the palette as a GIMP `.gpl`, a `.hex` list or a JASC `.pal`. You can also see the image recoloured with another palette.

Made by Core Systems Asset Factory. Files you open stay in your browser: nothing is uploaded and the page makes no network calls.

## How to use it

1. **Open an image** (or drop one anywhere on the page). The demo image, a small dusk scene, loads first.
2. Set **Colours** from 2 to 64 with the slider or the number box.
   - If the image has that many colours or fewer, you get them **exactly**, every one, with its count.
   - If it has more, they are reduced to that many by **median cut** (below).
3. Choose the **Order**: most used first, dark to light, or by hue.
4. **Take the palette**:
   - **Copy hex list**: one `#RRGGBB` code a line.
   - **Download .gpl**: the GIMP palette format.
   - **Download .hex**: six hex digits a line, the plain list format Lospec offers.
   - **Download .pal**: the JASC palette format.
   Click any colour in the palette to copy its hex code alone.

Fully transparent pixels are skipped. Partly transparent pixels count by their colour. Each count says how many pixels use that colour, with its share of the counted pixels.

## Median cut, as this page does it

All the image's colours start in one group. The page takes the group whose colours spread the most, sorts it along its widest colour channel (red, green or blue), and cuts it where the two halves spread the least. It repeats until there are as many groups as you asked for. Each group becomes the average of its pixels.

Classic median cut always cuts at the middle pixel. That can split a tight group of near identical colours (antialiasing, or a slightly noisy scan) into two palette slots while two different colours end up sharing one. Cutting where the halves spread least keeps such groups together. Images with more than 65,536 colours are first grouped by their top 5 bits a channel, keeping each group's exact average.

## Recolour with another palette

Pick **The extracted palette**, one of the built in palettes (**Four greys**, **Dusk 8**, **Swamp 6**, **Ink and paper 2**, all our own picks), or **Your own palette**. For your own, type or paste hex codes (`#141218 #EFE6D2`, with or without `#`, any separators), or paste or open a `.gpl`, `.hex` or `.pal` file. Every pixel takes the nearest palette colour by straight RGB distance, and transparency is kept. **Download recoloured PNG** saves the result at the image's own size.

## The file formats

- `.gpl` is written in the same layout GIMP's own saver uses: `GIMP Palette`, `Name:`, `Columns:`, a `#` line, then `R G B` and a name for each colour.
- `.hex` is upper case, no `#`, one colour a line, with Windows line ends, as in Lospec's own downloads.
- `.pal` starts `JASC-PAL` and `0100`, then the count, then `R G B` lines, with Windows line ends.

Each file was read back by loaders written to match GIMP's source code (read 2026-12-12).

## Limits

- Images up to 4096 pixels on each side.
- PNG is best. GIF, WebP, BMP and JPEG also open; an animated GIF shows its first frame only. A JPEG usually holds many more colours than it seems, from compression noise.
- A browser may round the colour of a half transparent pixel by one step when it opens the file, because canvases store colour multiplied by alpha.

## Licence, in plain words

The palettes and images you make are yours to use in any project, free or commercial. The full text is in LICENSE.txt.

## Want sprites to try it on?

- The CSAF Sprite Library holds every sprite pack we make, and every new pack joins it: https://csaf.itch.io/sprite-library
- The free Wildmark Sampler has four fantasy heroes to try: https://csaf.itch.io/wildmark-sampler
