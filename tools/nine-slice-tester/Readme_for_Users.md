# Nine Slice Tester

A free tool that runs in your browser. Open a UI panel image, set its four margins, and see it stretched at several sizes before you put it in your game. Then copy the numbers for your engine.

Made by Core Systems Asset Factory. Files you open stay in your browser: nothing is uploaded and the page makes no network calls.

## What a nine slice is

The four margins cut the image into nine pieces. The four corners are always drawn at their own size. The top and bottom edges stretch sideways, the left and right edges stretch up and down, and the middle stretches both ways. A good panel keeps its corners and its title band inside the margins, so they never stretch.

## How to use it

1. **Open a PNG** (or drop one on the source box). The page guesses the margins from the pixels: the longest run of identical columns and rows becomes the stretchable middle. The demo panel loads first, so the page works before you open anything.
2. **Set the margins.** Drag the dashed guides on the source picture, or type the numbers in Left, Top, Right and Bottom. A guide never crosses the opposite one; a number that would is capped, and the page says so.
3. **Check the previews.** Your panel is drawn as a button, a wide panel, a tall panel, a tiny box (the margins plus 2 pixels) and a size you type yourself.
   - **Pixel perfect** uses nearest neighbour scaling; **Smooth** uses the browser's smoothing.
   - **Stretch** or **Tile** sets how the edges and the middle fill the space. Corners never repeat.
   - **Zoom** draws everything at 1x to 6x. **Backdrop** puts a checker, dark or light colour behind the previews.
   - **Show slice lines** marks where the nine pieces meet.
   - When a box is smaller than its two margins, the preview shrinks the corners to fit and says "corners shrunk to fit". Engines handle that case in different ways.
4. **Copy the margins** for your engine with the Copy buttons.

Buttons: **Guess from pixels** runs the guess again. **All sides = left** copies the left value to all four sides.

## The engine lines

| Engine | What the page prints |
| --- | --- |
| Godot 4 | `StyleBoxTexture` with `texture_margin_left`, `_top`, `_right`, `_bottom` |
| Godot 4 | `NinePatchRect` with `patch_margin_left`, `_top`, `_right`, `_bottom` |
| Unity | The Sprite Editor border fields L, R, T, B; Mesh Type Full Rect; Draw Mode Sliced (or Tiled in Tile mode); and `Sprite.border` as a `Vector4` in the order left, bottom, right, top |
| GameMaker | `sprite_nineslice_create()` with `enabled`, `left`, `top`, `right`, `bottom`, then `sprite_set_nineslice()` |
| CSS | `border-image-slice` in the order top, right, bottom, left with `fill`, and `border-width` at the current zoom |

These follow each engine's documentation as read on 2026-12-12. The texture path and the GameMaker sprite name come from your file name; change them to match your project.

## Limits

- Images up to 4096 pixels on each side.
- PNG is best. GIF, WebP, BMP and JPEG also open, but JPEG blurs pixel edges.

## Licence, in plain words

The numbers and pictures you make are yours to use in any project, free or commercial. The full text is in LICENSE.txt.

## Want finished UI?

- The CSAF UI Kit Library holds every UI kit we make, with files for Godot, Unity and GameMaker, and every new kit joins it: https://csaf.itch.io/ui-kit-collection
- The free sampler lets you try the themes first: https://csaf.itch.io/ui-kit-sampler-12-free-pixel-ui-themes
