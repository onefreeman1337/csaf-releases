# Phone Line Type: 4 Pixel Fonts + 60 Chat Pictograms — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Phone Line Type: 4 Pixel Fonts + 60 Chat Pictograms  
**Engine:** Cross-engine UI/GUI kits generated from ONE theme spec by Kernel/ui/uikit_gen.js: pixel (hard pixels, palette-closed) and HD (SVG via headless Chrome) atlases + per-cell PNGs + atlas.json, exported as a Godot 4 Theme + self-screenshotting demo, Unity .meta spriteBorder + USS, Unreal margin CSV, GameMaker nine-slice JSON, RPG Maker MZ 192x192 Window.png and a Ren'Py gui/ set; PROVEN by Wings/UIKits/Tools/uikit_gate.js (stretch test at five sizes with zero edge drift, native redraw match, the widget x state matrix counted, contrast >= 4.5:1, a headless Godot screenshot the agent then LOOKS at). See Wings/UIKits/CLAUDE.md.  
**Store page:** https://csaf.itch.io/phone-line-type-chat-pixel-fonts  
**Docs published:** 2026-12-05


---

# Phone Line Type

Four original pixel fonts and 60 chat pictograms for phone and chat screens in games: a message face, its bold, a
caps status-bar face with 18 status icons, and a lock-screen clock face. 674 glyphs in all, as TrueType (.ttf),
BMFont (.fnt + .png) and Godot 4 FontFile (.tres), with files for Godot, Unity, Unreal, GameMaker, RPG Maker MZ and Ren'Py.
Drawn to sit inside our Phone Line, Feed Line and Mutual UI kits, and plain enough for any phone UI.

## What is inside

| face | for | native size | glyphs | kerning pairs |
| --- | --- | --- | --- | --- |
| Phone Line Bubble | message text | 12 px (baseline 10) | 275 | 37 |
| Phone Line Bubble Bold | names, notifications, emphasis | 12 px (baseline 10) | 275 | 37 |
| Phone Line Status | status bar, timestamps, badges (caps only) | 7 px (baseline 6) | 105 | 0 |
| Phone Line Clock | lock-screen clock and big numbers | 20 px (baseline 20) | 19 | 0 |

- **Coverage (Bubble and Bubble Bold):** ASCII (95), the Latin-1 Supplement (95, including 62 accented and special letters
  for French, German, Spanish, Portuguese, Italian, Dutch and the Nordic languages), 9 typographic marks (curly quotes, ellipsis,
  en and em dash, bullet, euro) and the 60 pictograms. Not in this version: Latin Extended-A (Polish, Czech, Turkish ...), Cyrillic,
  Greek, CJK.
- **Status:** capitals A-Z (lowercase letters draw the capitals), digits, 24 punctuation marks and 18 icons: signal 0-4, wifi 1-3,
  battery empty / low / half / full / charging, airplane mode, location, do not disturb, locked, alarm.
- **Clock:** 0-9, colon, period, slash, hyphen, A, P, M and the degree sign, tabular (every digit the same width).
- **Pictograms:** 60 drawings, 9 x 9 pixels, on the Bubble baseline: 8 faces, hearts, thumbs, star, fire, sparkle, checks and
  the read receipt, typing and message bubbles, reply, send, attach, mic, camera, picture, edit, search, phone, video, hang up, bell,
  muted bell, locks, location, link, gear, gift, cake, coffee, music, house, car, plane, money, bag, clock, calendar, gamepad and
  weather. Every code is listed in `GLYPH_MAP.md`; each also ships as its own PNG in `pictograms/png/` and on `pictograms/sheet.png`.

## Use them at whole-number sizes

These are pixel fonts. Use the native size or an exact multiple (Bubble: 12, 24, 36 ...; Status: 7, 14, 21 ...; Clock: 20, 40,
60 ...), with smoothing / anti-aliasing OFF and hinting OFF, and draw at whole-pixel positions. Any other size blurs or drops pixels.

**Why hinting off matters (measured):** in Godot 4.7.2 with an imported .ttf, hinting None reproduces every glyph of all four faces
exactly at 1x, 2x and 3x (2,022 renders compared pixel for pixel with the drawn glyph). With Godot's default Light hinting, or
Normal, the font auto-hinter lifts the accent of 40 accented letters and the two ordinal marks (ª º) by one pixel in both Bubble
faces, and the top bar of the Status face's lowercase i. The `.tres` files below never go through a hinter at all.

## Godot 4

- **Easiest:** use the `.tres` files (bitmap FontFile resources, no import step, crisp at 2x and 3x). Copy `godot/phone_line_type/`
  into your project and set a `.tres` as a Control's font or your Theme's default font. Font size = the native size or a multiple.
- **The .ttf:** after copying a `.ttf` in, select it, open the Import dock, set Antialiasing = None, Hinting = None, Subpixel
  Positioning = Disabled, then Reimport.
- **Demo:** open `godot/` as a project and press F5: a chat screen and a lock screen set entirely in these faces.
- Set Project Settings > Rendering > Textures > Default Texture Filter = Nearest, and scale with stretch mode "viewport" or
  "canvas_items" at an integer scale.

## Unity

- Drop a `.ttf` into Assets. In the Font import settings set Font Size to the native size (or a multiple), Rendering Mode =
  Raster (not Smooth), Character = Dynamic.
- TextMeshPro: Window > TextMeshPro > Font Asset Creator, Sampling Point Size = the native size (or a multiple), Render Mode = RASTER,
  Padding 1, then set the font atlas texture's Filter Mode to Point. Add the pictogram range E000-E03B to the character set.
- Files for Unity: the font files and these steps; we have not run this pack inside Unity.

## Unreal Engine

- Import a `.ttf` (drag it into the Content Browser) to create a Font Face and a Font. In the Font Face set Hinting = None and
  Loading Policy = Lazy Load; in UMG use the font at the native size or a multiple.
- Files for Unreal: the font files and these steps; not run inside Unreal.

## GameMaker

- `gamemaker/phone_line_type.gml` loads all four faces from Included Files with `font_add` and anti-aliasing off. Or install a
  `.ttf` on your machine and make a Font asset in the IDE at the native size with anti-aliasing off.
- Files for GameMaker: not run inside GameMaker.

## RPG Maker MZ

- Copy `rpgmaker_mz/fonts/*.ttf` into your project's `fonts/` folder. Database > System 2 > Advanced Settings: Main Font Filename =
  `PhoneLineBubble.ttf`, Number Font Filename = `PhoneLineBubble.ttf`, Font Size = 24 (2x) or 36 (3x).
- MZ draws a dark outline around window text by default, so the letters keep their shape but gain a soft edge. Files for MZ: not
  run inside MZ.

## Ren'Py

- Copy the `.ttf` files into `game/fonts/` and `renpy/phone_line_type_styles.rpy` into `game/`. Use the styles (for example
  `text "Save me a seat \uE008" style "phone_bubble_text"`). `renpy/gui_font_lines.rpy.txt` holds the gui.rpy lines that make
  Bubble the whole game's font (replace those lines, do not add them twice).
- Files for Ren'Py: not run (no Ren'Py SDK on the build machine).

## Other engines

The `.fnt` + `.png` pairs are standard AngelCode BMFont text files (Phaser, LOVE, Defold, Construct, MonoGame, libGDX and others read
them). The `_metrics.json` beside each font lists every glyph's rectangle, offsets, advance and the kerning pairs.

## Licence and credits

Royalty-free in your games and apps; no resale of the fonts themselves. See `LICENSE.txt`. Credit is optional:
"Type: Phone Line Type by Core Systems Asset Factory".

**AI disclosure:** every glyph and pictogram was drawn as rows of pixels in code written by an AI agent, and the font files were
built from those drawings by AI-written code. No third-party font was used or traced.

More from the same studio: the Phone Line, Feed Line and Mutual phone UI kits and the UI Kit Collection at https://csaf.itch.io


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
