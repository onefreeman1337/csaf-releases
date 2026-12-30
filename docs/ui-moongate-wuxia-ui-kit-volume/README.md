# Moongate: Wuxia UI Kit, Three Chinese Fantasy Themes: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Moongate: Wuxia UI Kit, Three Chinese Fantasy Themes  
**Engine:** Godot 4, Unity, Unreal, GameMaker, RPG Maker MZ and Ren'Py  
**Store page:** https://csaf.itch.io/moongate-wuxia-ui-kit  
**Docs published:** 2026-12-30


---

# Moongate: Wuxia UI Kit, Three Chinese Fantasy Themes

Wuxia and Chinese fantasy UI made of three classic craft materials: blue and white porcelain, green celadon glaze and rosewood,
black and red lacquer. Each theme is a complete kit of its own (pixel AND HD, files for Godot 4, Unity, Unreal, GameMaker, RPG Maker MZ
and Ren'Py), sharing every widget name, state name, 9-slice margin and Godot theme type with the others. Every heavy frame is a
lacquered band with a cash coin (a round coin with a square hole) over each corner joint. No lettering appears anywhere in the art.

Inspired by Chinese porcelain, celadon and lacquer craft and by wuxia fiction: no Chinese characters, no religious symbol and no real place or sect is drawn; the abacus rods are numbers.

| Folder | Theme | Widgets | Widget-state images (per mode) | Modes |
| --- | --- | --- | --- | --- |
| `porcelain/` | **Porcelain** | 101 | 179 | pixel + HD |
| `celadon/` | **Celadon** | 101 | 179 | pixel + HD |
| `lacquer/` | **Lacquer** | 101 | 179 | pixel + HD |

- **Porcelain:** Blue and white porcelain. Cobalt lacquered bands with a white glaze fillet round cool white porcelain panels with deep cobalt-black text, cobalt main buttons with white text, cinnabar red for danger, on a deep indigo. The heavy frames carry a gilt cash coin (a round coin with a square hole, a raised rim round the hole and the edge), the cobalt band showing through its dark-rimmed hole on each corner.
- **Celadon:** Green glaze and rosewood. Dark rosewood bands with a bronze-gold fillet round grey-green celadon glaze panels with near-black text, cinnabar main buttons with cream text, ink black for danger, on an ink green-black. The heavy frames carry a bronze cash coin (a round coin with a square hole, a raised rim round the hole and the edge), the rosewood band showing through its dark-rimmed hole on each corner.
- **Lacquer:** Black and red lacquer. Cinnabar red lacquer bands with a gold fillet round black lacquer panels with pale gold-cream text, Jade green main buttons with cream text, a deep red for danger, on a night indigo. The heavy frames carry a gold cash coin (a round coin with a square hole, a raised rim round the hole and the edge), the red lacquer band showing through its dark-rimmed hole on each corner.

Each theme folder has its own Readme_for_Users.md with the widget list, the wuxia set and the import steps for all six engines,
and its own LICENSE.txt (the same licence as the one here).

## Switching theme at runtime

- **Godot 4:** `godot_theme_switch/` is a runnable project holding all three themes. Open `godot_theme_switch/project.godot`
  and press **1**, **2** or **3** (or **T** to cycle): the same controls take the Porcelain, Celadon or Lacquer look.
  In your own game copy the three `uikit/<theme>/` folders and switch with one line on your root Control:
  `root.theme = load("res://uikit/lacquer/pixel/theme_pixel.tres")`. Every Button, Panel, ProgressBar, LineEdit and the
  rest restyles itself. Anything you fetched from a theme yourself (an icon from `theme.get_icon(...)`, the gourd gauge's
  textures) you fetch again; the demo shows how (its `_apply()` function).
- **Unity:** the sprite names are the same in all three themes (`panel_window__normal.png` in each), so a sprite set or
  `.uss` swap points the same widget at another theme. (Files for Unity; see each theme's Readme for what was run.)
- **Ren'Py 8.6:** every theme's `renpy/` set uses the same file names: copy another theme's `game/gui/` images over yours and paste
  its two value files the same way. Each theme was installed into a new Ren'Py 8.6.2 project and run (see each theme's Readme).
- **GameMaker, Unreal, RPG Maker MZ:** the same file names in every theme folder; swap the folder. (Files for these engines.)

## From the same studio, for the same world

- **Jade Mountains: A Wuxia Score** (music for the same world): https://csaf.itch.io/jade-mountains
- **Jianghu: Wuxia and Xianxia Sound Suite** (sound effects for the same world): https://csaf.itch.io/jianghu-wuxia-xianxia-sound-effects
- **Verdant Ancient Realms** (tiles for the same world; its Wuxia Sect Mountain is a wuxia tileset): https://csaf.itch.io/verdant-ancient-realms
- **The Lantern Road: Eastern Fantasy Score** (music for the same world): https://csaf.itch.io/the-lantern-road

## Licence

See LICENSE.txt. The art is AI-generated (code written by an AI drew every pixel from the theme specifications).


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
