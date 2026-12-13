# Sprite Sheet Previewer

A free tool that runs in your browser. Open a sprite sheet, cut it into frames, and play the animation at any speed before you put it in your game. Then copy the settings for your engine, or download the frames as separate PNG files.

Made by Core Systems Asset Factory. Files you open stay in your browser: nothing is uploaded and the page makes no network calls.

## How to use it

1. **Open a sheet** (or drop one anywhere on the page). The demo slime loads first, so the page works before you open anything.
2. **Cut the sheet** by **Frame size** (width and height of one frame) or by **Columns and rows**. Then set:
   - **Offset X and Y**: the gap before the first frame, from the top left corner of the image.
   - **Spacing X and Y**: the gap between frames.
   The line under the fields says how many frames fit and whether any pixels are left over on the right or at the bottom.
3. **Pick the frames** with **First frame** and **Last frame**, or click a frame on the sheet (Shift and click sets the last frame). A first frame after the last plays the range backwards.
4. **Play** it with **Loop** (first to last, again) or **Ping pong** (first to last and back, without showing the end frames twice). **Speed** runs from 1 to 60 frames per second.
5. Check it with **Zoom** (Fit, or 1x to 8x), a **Checker** or **Colour** background, **Onion skin** (the previous frame faintly behind the current one) and **Smooth scaling** (off by default, so pixels stay sharp).

Keys, when no field has focus: **Space** plays or pauses, **Left** and **Right arrows** step one frame.

Frames are numbered from 0, left to right, then top to bottom.

## The settings it prints

| Card | What it says |
| --- | --- |
| Godot 4: Sprite2D | `hframes`, `vframes` and `frame`. Godot divides the texture (or its `region_rect`) into equal cells with no gaps, so with an offset the card adds `region_enabled` and a `region_rect` that covers exactly the frames, and with spacing it says to use SpriteFrames instead |
| Godot 4: SpriteFrames | The values for the "Add frames from a Sprite Sheet" dialog: Horizontal, Vertical, Size, Separation and Offset, then the frames to select and the speed |
| Unity: Sprite Editor slice | Grid By Cell Size with Pixel Size, Padding and Offset, or Grid By Cell Count with Column and Row. With an offset, check that Unity's red preview outlines sit on the frames before you slice |
| Frame rectangles | x, y, width and height of every frame in the range, in pixels from the top left |

These follow Godot's documentation and source code and Unity's manual as read on 2026-12-12.

## Download frames as PNGs

**Download frames as PNGs (zip)** saves every frame in the range as its own PNG, named `<sheet>_frame_000.png` and up, inside one zip file. The zip is written by the page itself (stored, not compressed: PNG files are already compressed). Opaque and fully transparent pixels are copied exactly from your sheet; a browser may round the colour of a half transparent pixel by one step, because canvases store colour multiplied by alpha.

## Limits

- Sheets up to 8192 pixels on each side.
- PNG is best. GIF, WebP, BMP and JPEG also open; an animated GIF shows its first frame only.

## Licence, in plain words

The frames and settings you make are yours to use in any project, free or commercial. The full text is in LICENSE.txt.

## Want sprites to animate?

- The CSAF Sprite Library holds every sprite pack we make, many with Godot 4 SpriteFrames ready, and every new pack joins it: https://csaf.itch.io/sprite-library
- The free Wildmark Sampler has four fantasy heroes to try: https://csaf.itch.io/wildmark-sampler
