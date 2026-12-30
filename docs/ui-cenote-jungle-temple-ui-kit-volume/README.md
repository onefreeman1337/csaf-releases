# Cenote: Jungle Temple UI Kit, Three Mesoamerican Themes: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Cenote: Jungle Temple UI Kit, Three Mesoamerican Themes  
**Engine:** Godot 4, Unity, Unreal, GameMaker, RPG Maker MZ and Ren'Py  
**Store page:** https://csaf.itch.io/cenote-jungle-temple-ui-kit  
**Docs published:** 2026-12-30


---

# Cenote: Jungle Temple UI Kit, Three Mesoamerican Themes

Temple stonework as UI: three themes, limestone and jade, black glass and gold, red plaster and Maya blue, each a complete kit of
its own (pixel AND HD, files for Godot 4, Unity, Unreal, GameMaker, RPG Maker MZ and Ren'Py), sharing every widget name, state name,
9-slice margin and Godot theme type with each other. Every heavy frame is a carved stone band with a stepped stone block over each
corner joint. No lettering appears anywhere in the art.

Inspired by Maya and Aztec architecture and materials: no deity, calendar stone, real glyph or real site is drawn; the bar-and-dot numerals are numbers.

| Folder | Theme | Widgets | Widget-state images (per mode) | Modes |
| --- | --- | --- | --- | --- |
| `limestone/` | **Limestone** | 111 | 189 | pixel + HD |
| `obsidian/` | **Obsidian** | 111 | 189 | pixel + HD |
| `mural/` | **Mural** | 111 | 189 | pixel + HD |

- **Limestone:** Pale carved limestone and jade. Grey limestone stone bands with a painted jade stripe round pale limestone panels with near-black text, jade main buttons with cream text, cinnabar red for danger, on a dark rainforest green. The heavy frames carry a raised grey limestone block, its inner corner cut in three steps, with a round jade bead inlaid on each corner.
- **Obsidian:** Black volcanic glass and gold. Black glass stone bands with a cool sheen and a gold stripe round obsidian panels with pale gold-cream text, gold main buttons with near-black text, cinnabar red for danger, on a deep jade green. The heavy frames carry a raised black glass block, its inner corner cut in three steps, with a round gold bead inlaid on each corner.
- **Mural:** Red ochre painted stucco and Maya blue. Cream stucco bands with a painted cinnabar stripe round red ochre panels with cream text, Maya blue main buttons with near-black text, obsidian black for danger, on a dark night teal. The heavy frames carry a raised cream stucco block, its inner corner cut in three steps, with a round Maya blue bead inlaid on each corner.

Each theme folder has its own Readme_for_Users.md with the widget list, the Mesoamerican set and the import steps for all six engines,
and its own LICENSE.txt (the same licence as the one here).

## Switching theme at runtime

- **Godot 4:** `godot_theme_switch/` is a runnable project holding all three themes. Open `godot_theme_switch/project.godot`
  and press **1**, **2** or **3** (or **T** to cycle): the same controls take the Limestone, Obsidian or Mural look.
  In your own game copy the three `uikit/<theme>/` folders and switch with one line on your root Control:
  `root.theme = load("res://uikit/obsidian/pixel/theme_pixel.tres")`. Every Button, Panel, ProgressBar, LineEdit and the
  rest restyles itself. Anything you fetched from a theme yourself (an icon from `theme.get_icon(...)`, the maize gauge's
  textures) you fetch again; the demo shows how (its `_apply()` function).
- **Unity:** the sprite names are the same in all three themes (`panel_window__normal.png` in each), so a sprite set or
  `.uss` swap points the same widget at another theme. (Files for Unity; see each theme's Readme for what was run.)
- **Ren'Py 8.6:** every theme's `renpy/` set uses the same file names: copy another theme's `game/gui/` images over yours and paste
  its two value files the same way. Each theme was installed into a new Ren'Py 8.6.2 project and run (see each theme's Readme).
- **GameMaker, Unreal, RPG Maker MZ:** the same file names in every theme folder; swap the folder. (Files for these engines.)

## From the same studio, for the same world

- **Canopy: A Jungle Expedition Score** (music for the same world): https://csaf.itch.io/canopy
- **Verdant Ancient Realms** (tiles for the same world; its Jade Jungle Temple is a Mesoamerican temple tileset): https://csaf.itch.io/verdant-ancient-realms

## Licence

See LICENSE.txt. The art is AI-generated (code written by an AI drew every pixel from the theme specifications).


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
