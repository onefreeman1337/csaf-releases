# Free Pixel Font Sampler: 2 Game Fonts, TTF + Bitmap — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Free Pixel Font Sampler: 2 Game Fonts, TTF + Bitmap  
**Engine:** Cross-engine UI/GUI kits generated from ONE theme spec by Kernel/ui/uikit_gen.js: pixel (hard pixels, palette-closed) and HD (SVG via headless Chrome) atlases + per-cell PNGs + atlas.json, exported as a Godot 4 Theme + self-screenshotting demo, Unity .meta spriteBorder + USS, Unreal margin CSV, GameMaker nine-slice JSON, RPG Maker MZ 192x192 Window.png and a Ren'Py gui/ set; PROVEN by Wings/UIKits/Tools/uikit_gate.js (stretch test at five sizes with zero edge drift, native redraw match, the widget x state matrix counted, contrast >= 4.5:1, a headless Godot screenshot the agent then LOOKS at). See Wings/UIKits/CLAUDE.md.  
**Store page:** https://csaf.itch.io/free-pixel-font-sampler  
**Docs published:** 2026-12-15


---

# Free Pixel Font Sampler

Two complete pixel fonts for game UI, free: **Slate Regular** (a square UI sans, 448 glyphs, Latin, Latin Extended-A and
Cyrillic) and **Codex Text** (a small serif book face, 229 glyphs with 18 ornaments). TrueType (.ttf), BMFont (.fnt + .png)
and Godot 4 FontFile (.tres), with files for Godot, Unity, Unreal, GameMaker, RPG Maker MZ and Ren'Py. Free for commercial and
non-commercial games.

Each face is one face of a paid pack, shipped here complete and byte for byte the same file:

| face | for | native size | glyphs | kerning pairs | cut from |
| --- | --- | --- | --- | --- | --- |
| Slate Regular | menus, settings, dialogue, HUD labels | 12 px (baseline 10) | 448 | 59 | Slate Type (1 of its 4 faces) |
| Codex Text | dialogue, book and journal text, quest entries, notes | 12 px (baseline 10) | 229 | 50 | Codex Type (1 of its 3 faces) |

- **Slate Regular** is a square, open sans: 7 px capitals and a 5 px x-height, flat-topped A and 3, serifed I, i and l (so I, l and 1
  never blur together). Tabular figures: every digit 0-9 has the same advance, so a score or a timer never shifts. UI marks: arrows,
  check and cross, hearts, stars, dots, triangles, a note and the numero sign.
- **Codex Text** is a serif book face: 7 px capitals, a 5 px x-height and small serifs at the cap line and the baseline, with curly
  quotes, ellipsis, dashes, bullet and euro, and 18 ornaments (fleurons, manicules, rules and their end curls) at U+E000 to U+E011.

## Coverage

Slate Regular:

| block | characters |
| --- | --- |
| Basic Latin (ASCII) | 95 |
| Latin-1 Supplement | 95 |
| Latin Extended-A | 128 |
| Latin Extended-B | 4 |
| Cyrillic | 98 |
| General Punctuation | 8 |
| Currency | 1 |
| Letterlike | 1 |
| Arrows | 5 |
| Geometric Shapes | 6 |
| Symbols and Dingbats | 7 |

Codex Text:

| block | characters |
| --- | --- |
| Basic Latin (ASCII) | 95 |
| Latin-1 Supplement | 95 |
| Latin Extended-A | 1 |
| General Punctuation | 10 |
| Currency | 1 |
| Geometric Shapes | 1 |
| Symbols and Dingbats | 8 |
| Private Use (ornaments) | 18 |

Every character is listed in `GLYPH_MAP.md`. Slate Regular covers the alphabets of 33 languages (the list is on the Slate Type page);
Codex Text covers English and the Western European languages of Latin-1 (French, German, Spanish, Portuguese, Italian, Dutch, the
Nordic languages). Not in either face: Greek, Vietnamese, Arabic, Hebrew, CJK.

## Use them at whole-number sizes

These are pixel fonts. Use the native size (12 px) or an exact multiple (24, 36, 48 ...), with smoothing / anti-aliasing OFF and
hinting OFF, and draw at whole-pixel positions. Any other size blurs or drops pixels.

## Godot 4

- **Easiest:** use the `.tres` files (bitmap FontFile resources, no import step, crisp at 2x and 3x). Copy `godot/free_pixel_fonts/`
  into your project and set a `.tres` as a Control's font or your Theme's default font. Font size = 12 or a multiple.
- **The .ttf:** after copying a `.ttf` in, select it, open the Import dock, set Antialiasing = None, Hinting = None, Subpixel
  Positioning = Disabled, then Reimport.
- **Demo:** open `godot/` as a project and press F5: a journal page and a dialogue box in Codex Text, a settings panel and a HUD in
  Slate Regular.
- Set Project Settings > Rendering > Textures > Default Texture Filter = Nearest, and scale with stretch mode "viewport" or
  "canvas_items" at an integer scale.

## Unity

- Drop a `.ttf` into Assets. In the Font import settings set Font Size to 12 (or a multiple), Rendering Mode = Raster (not Smooth),
  Character = Dynamic.
- TextMeshPro: Window > TextMeshPro > Font Asset Creator, Sampling Point Size = 12 (or a multiple), Render Mode = RASTER, Padding 1,
  then set the font atlas texture's Filter Mode to Point. For Codex Text's ornaments add the range E000-E011 to the character set.
- Files for Unity: the font files and these steps; we have not run this sampler inside Unity.

## Unreal Engine

- Import a `.ttf` (drag it into the Content Browser) to create a Font Face and a Font. In the Font Face set Hinting = None and
  Loading Policy = Lazy Load; in UMG use the font at 12 or a multiple.
- Files for Unreal: the font files and these steps; not run inside Unreal.

## GameMaker

- `gamemaker/free_pixel_fonts.gml` loads both faces from Included Files with `font_add` and anti-aliasing off. Or install a `.ttf`
  on your machine and make a Font asset in the IDE at 12 px with anti-aliasing off.
- Files for GameMaker: not run inside GameMaker.

## RPG Maker MZ

- Copy `rpgmaker_mz/fonts/*.ttf` into your project's `fonts/` folder. Database > System 2 > Advanced Settings: Main Font Filename =
  `SlateRegular.ttf` (or `CodexText.ttf`), Font Size = 24 (2x) or 36 (3x).
- MZ draws a dark outline around window text by default, so the letters keep their shape but gain a soft edge.
- Files for MZ: not run inside MZ.

## Ren'Py

- Copy the `.ttf` files into `game/fonts/` and `renpy/free_pixel_fonts_styles.rpy` into `game/`. It defines two text styles and an
  example screen.
- Files for Ren'Py: not run (no Ren'Py SDK on the build machine).

## Other engines

The `.fnt` + `.png` pairs are standard AngelCode BMFont text files (Phaser, LOVE, Defold, Construct, MonoGame, libGDX and others read
them). The `_metrics.json` beside each font lists every glyph's rectangle, offsets, advance and the kerning pairs.

## The rest of the family (paid)

The sampler holds 2 of the 11 faces in our three pixel font packs. The other nine, and the extras, are in:

- **Slate Type** (3.99 USD): 4 UI faces (Regular, Bold, Small Caps, Large), Latin + Cyrillic, 33 languages. https://csaf.itch.io/slate-type-pixel-ui-fonts
- **Codex Type** (5.99 USD): 3 book faces (Text, Margin italic, Chapter blackletter) + 78 colour drop-cap initials. https://csaf.itch.io/codex-type-book-pixel-fonts
- **Phone Line Type** (4.99 USD): 4 phone screen faces + 60 chat pictograms for visual novel phones. https://csaf.itch.io/phone-line-type-chat-pixel-fonts

All three, and every UI kit we make, are also inside the **UI Kit Library**: https://csaf.itch.io/ui-kit-collection

## Licence and credits

Free, royalty-free in your games and apps, commercial or not; no resale or redistribution of the font files themselves. See
`LICENSE.txt`. Credit is optional: "Type: Free Pixel Font Sampler by Core Systems Asset Factory".

**AI disclosure:** every glyph was drawn as pixels by code written by an AI agent, and the font files were built from those drawings by
AI-written code. No third-party font was used or traced.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
