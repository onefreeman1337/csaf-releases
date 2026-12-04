# Moongate: Wuxia UI Kit, Three Chinese Fantasy Themes — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Moongate: Wuxia UI Kit, Three Chinese Fantasy Themes  
**Engine:** Cross-engine UI/GUI kits generated from ONE theme spec by Kernel/ui/uikit_gen.js: pixel (hard pixels, palette-closed) and HD (SVG via headless Chrome) atlases + per-cell PNGs + atlas.json, exported as a Godot 4 Theme + self-screenshotting demo, Unity .meta spriteBorder + USS, Unreal margin CSV, GameMaker nine-slice JSON, RPG Maker MZ 192x192 Window.png and a Ren'Py gui/ set; PROVEN by Wings/UIKits/Tools/uikit_gate.js (stretch test at five sizes with zero edge drift, native redraw match, the widget x state matrix counted, contrast >= 4.5:1, a headless Godot screenshot the agent then LOOKS at). See Wings/UIKits/CLAUDE.md.  
**Store page:** https://csaf.itch.io/moongate-wuxia-ui-kit  
**Docs published:** 2026-12-04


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
  `.uss` swap points the same widget at another theme. (Files for Unity; not run in Unity at this stage.)
- **GameMaker, Unreal, RPG Maker MZ, Ren'Py:** the same file names in every theme folder; swap the folder. (Files for these engines.)

## From the same studio, for the same world

- **Jade Mountains: A Wuxia Score** (music for the same world): https://csaf.itch.io/jade-mountains
- **Jianghu: Wuxia and Xianxia Sound Suite** (sound effects for the same world): https://csaf.itch.io/jianghu-wuxia-xianxia-sound-effects
- **Verdant Ancient Realms** (tiles for the same world; its Wuxia Sect Mountain is a wuxia tileset): https://csaf.itch.io/verdant-ancient-realms
- **The Lantern Road: Eastern Fantasy Score** (music for the same world): https://csaf.itch.io/the-lantern-road

## Licence

See LICENSE.txt. The art is AI-generated (code written by an AI drew every pixel from the theme specifications).


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
