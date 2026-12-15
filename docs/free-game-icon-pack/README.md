# Free Game Icon Pack: 117 Pixel Item and UI Icons — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Free Game Icon Pack: 117 Pixel Item and UI Icons  
**Engine:** Cross-engine UI/GUI kits generated from ONE theme spec by Kernel/ui/uikit_gen.js: pixel (hard pixels, palette-closed) and HD (SVG via headless Chrome) atlases + per-cell PNGs + atlas.json, exported as a Godot 4 Theme + self-screenshotting demo, Unity .meta spriteBorder + USS, Unreal margin CSV, GameMaker nine-slice JSON, RPG Maker MZ 192x192 Window.png and a Ren'Py gui/ set; PROVEN by Wings/UIKits/Tools/uikit_gate.js (stretch test at five sizes with zero edge drift, native redraw match, the widget x state matrix counted, contrast >= 4.5:1, a headless Godot screenshot the agent then LOOKS at). See Wings/UIKits/CLAUDE.md.  
**Store page:** https://csaf.itch.io/free-game-icon-pack  
**Docs published:** 2026-12-15


---

# Free Game Icon Pack (sampler)

117 pixel-art game icons, free: **50 fantasy RPG items**, **27 modern-day items** and **40 interface icons**,
at 32 x 32 px (62 of them also at 16 x 16 px), with atlases and files for Godot 4, Unity, Unreal, GameMaker, RPG Maker MZ
(a ready IconSet.png) and Ren'Py. Free for commercial and non-commercial games.

Every icon is cut from one of our three paid icon packs and is byte for byte the same file as in that pack, so if you upgrade, the
icons you already placed stay identical.

| from | icons here | of | at 16 px | what the pack holds |
| --- | --- | --- | --- | --- |
| Satchel | 50 | 794 | 0 | fantasy RPG item icons, 13 categories |
| Pocketful | 27 | 432 | 22 | modern-day item icons, 8 categories |
| UI Glyphs | 40 | 412 | 40 | interface icons, 21 categories |

## What is in the folder

| path | what |
| --- | --- |
| `png/32/<pack>/<category>/<id>.png` | every icon at 32 x 32 px, transparent background, hard pixels |
| `png/16/<pack>/<category>/<id>.png` | the 62 icons that also have a 16 x 16 version: UI Glyphs' 40 are drawn natively at 16 px; Pocketful's 22 were reduced from their 32 px drawing by our own code (outline re-drawn at 16 px) and looked at beside the original |
| `svg/ui_glyphs/<category>/<id>.svg` | the 40 UI Glyphs icons as flat vector versions of the same shapes (one tone per part, detail pixels as squares) |
| `atlas/atlas_32.png`, `atlas/atlas_16.png`, `atlas/atlas.json` | both atlases (16 columns); `atlas.json` gives every icon's pack, category and rectangle |
| `palettes/<pack>.json` | each pack's colour palette |
| `godot/` | a Godot 4 project: `free_game_icons/` (atlases + one AtlasTexture `.tres` per icon and size) and a demo scene |
| `unity/` | both atlases with `.meta` files: Sprite (Multiple), one named sprite per icon, Point filter |
| `unreal/icon_rects.csv` | every icon's atlas, rectangle and 0..1 UVs |
| `gamemaker/icons.json` | every icon's PNG path and atlas position |
| `rpgmaker_mz/img/system/IconSet.png` | an RPG Maker MZ IconSet (32 px cells, 16 columns): icon index 1 to 117; index 0 is left empty as MZ expects |
| `rpgmaker_mz/iconset_index.csv` | which icon index is which icon |
| `renpy/game/` | the 32 px atlas and `free_game_icons.rpy`: one `image icon_<pack>__<id>` per icon |

Icon names are `<pack>__<id>` in the atlas, engine files and Godot resources (for example `satchel__gold_ingot`), so two packs never
clash on a name like "tent".

## Engines

- **Godot 4** (tested in a blank Godot 4.7.2 project): copy `godot/free_game_icons/` into your project. Each icon is
  `res://free_game_icons/icons_32/<name>.tres` (and `icons_16/`), an AtlasTexture for a Button, TextureRect, Sprite2D or ItemList.
  Keep Project Settings > Rendering > Textures > Default Texture Filter on Nearest so the pixels stay hard. Open `godot/project.godot`
  and press F5 for the demo: an inventory with every icon, a hotbar and a tooltip.
- **RPG Maker MZ** (tested in the RPG Maker MZ runtime, blank project): back up your project's `img/system/IconSet.png`, then copy ours
  over it. Item, weapon, armour and skill icons are then picked by index in the database; `iconset_index.csv` says which index is
  which icon. This replaces MZ's stock icons; to keep yours, paste our rows under them in an image editor and add your row count x 16
  to each index.
- **Unity** (files for this engine; not run in it): drop `unity/atlas_32.png` and its `.meta` into `Assets/` together. Unity reads it
  as one Sprite (Multiple) texture with 117 named sprites, Point filter, 32 pixels per unit (`atlas_16.png`: 62 sprites, 16).
- **Unreal Engine** (files for this engine; not run in it): import `atlas/atlas_32.png` with Filter = Nearest and Compression =
  UserInterface2D; `unreal/icon_rects.csv` gives each icon's rectangle and UVs.
- **GameMaker** (files for this engine; not run in it): import any `png/32/...` file as a sprite, or load an atlas at run time and draw
  parts of it with the positions in `gamemaker/icons.json`. Turn off texture interpolation for crisp pixels.
- **Ren'Py** (files for this engine; not run, no Ren'Py SDK on the build machine): copy `renpy/game/` into your game folder;
  `free_game_icons.rpy` defines `image icon_<pack>__<id>` for every icon (for example `add "icon_satchel__gold_ingot"`).
- **Anything else:** the loose PNGs and `atlas.json` work in any engine that loads PNG images.

Use the icons at whole-number scales (1x, 2x, 3x ...) with filtering off, so every pixel stays square.

## The icons

**Satchel** (50, from 13 of its 13 categories): short iron sword plain cross guard, golden ceremonial sword ruby pomme, kukri knife bent blade, cleaver like executioner sword, huge executioner axe, heavy war hammer square head, pitchfork, sling stone pouch, black composite bow red trim, broadhead hunting arrow, lightning staff yellow crystal, royal sceptre crown top, hood green cloth, dark necromancer robe, pair iron greaves, plague doctor mask, quartered green gold shield, gold necklace red drop, golden tablet, monocle thin chain, golden brooch shaped like bird, candle snuffer, soldier figurine tin, heart shaped red potion, potion wooden cask, bottle rum skull, bottle ink feather, green apple, garlic bulb, bowl soup, rice ball wrapped seaweed, gold ingot, white pearl, fossil shell stone, magnet horseshoe, green herb leaf, brown truffle, snake skin, spider, stack three books, magic mirror purple glass, enchanted key glow, pickaxe, tinderbox, silver coin, clay pot, wooden signpost two arrows, hanging iron cage lantern, tent, cannon.

**Pocketful** (27, from 8 of its 8 categories): black smartphone glowing blue screen, pair white wireless earbuds open case, white wall plug charger, black webcam clip, round ring light stand, black stapler, tin watercolour paints, small whiteboard marker, passport dark blue cover, yellow banana, slice strawberry cake, mug hot coffee, metal whisk, bagel, plain white t shirt, brown leather boot, green hiking backpack, closed red umbrella, white polo shirt, bowling pin, striped beach ball, rubber duck, marshmallow stick, snowboard, inhaler, roll grey duct tape, round wall clock.

**UI Glyphs** (40, from 20 of its 21 categories): trophy, certificate, chevron down, sort, lighthouse, mine entrance, paint palette, bat, bee, mimic, wifi, clipboard, history, wand, belt, fish, fried egg, line graph, qr code, potion health, ring, rune stone, stop, volume low, dice, crystal ball, rock, paw print, cave, tent, gift, shopping basket, thumbs up, heart full, magic sparkle, burning, defense up, confirm check, key, mail.

`atlas/atlas.json` gives each icon's category folder (for example `swords_daggers` or `food_kitchen`).

The demo's labels use Slate Regular (`godot/demo/SlateRegular.tres`), a pixel face from our Slate Type font pack, same terms.

## The full packs (paid)

This sampler holds 117 of the 1,638 icons in our three icon packs. The rest are in:

- **Satchel**: 794 fantasy RPG item icons at 32 px in 13 categories (weapons, armour, potions, food, ores, materials, magic items, treasure, furniture), one 56-colour palette. https://csaf.itch.io/satchel-fantasy-rpg-item-icons
- **Pocketful**: 432 modern-day item icons at 32 px, 378 also at 16 px (phones, school, kitchen, clothing, sports, tools, money and tickets, medicine), one 55-colour palette. https://csaf.itch.io/pocketful-modern-item-icons
- **UI Glyphs**: 412 interface icons drawn at both 32 and 16 px plus SVG (settings, map, quest, social, media, status, shop), one 26-colour palette, and every icon recoloured to six of our UI kits' palettes. https://csaf.itch.io/ui-glyphs-pixel-game-icons

All three are on one page, the **Pixel Icon Library**: https://csaf.itch.io/ui-glyphs-pixel-game-icons
Every icon pack and every UI kit we make is also inside the **UI Kit Library**: https://csaf.itch.io/ui-kit-collection

## Licence and credits

Free, royalty-free in your games and apps, commercial or not; no resale or redistribution of the icon files themselves. See
`LICENSE.txt`. Credit is optional: "Icons: Free Game Icon Pack by Core Systems Asset Factory".

**AI disclosure:** the Satchel and Pocketful icons were drawn by PixelLab's AI pixel-art model from text descriptions inside a fixed
palette (Pocketful's 16 px versions were reduced from those drawings by AI-written code); the UI Glyphs icons were drawn as pixels by
code written by an AI agent. The packing code is AI-written. Every icon in this sampler was looked at before it shipped. No
third-party icon, font or image is included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
