# Saddlebag: Western UI Kit, Three Frontier Themes — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Saddlebag: Western UI Kit, Three Frontier Themes  
**Engine:** Cross-engine UI/GUI kits generated from ONE theme spec by Kernel/ui/uikit_gen.js: pixel (hard pixels, palette-closed) and HD (SVG via headless Chrome) atlases + per-cell PNGs + atlas.json, exported as a Godot 4 Theme + self-screenshotting demo, Unity .meta spriteBorder + USS, Unreal margin CSV, GameMaker nine-slice JSON, RPG Maker MZ 192x192 Window.png and a Ren'Py gui/ set; PROVEN by Wings/UIKits/Tools/uikit_gate.js (stretch test at five sizes with zero edge drift, native redraw match, the widget x state matrix counted, contrast >= 4.5:1, a headless Godot screenshot the agent then LOOKS at). See Wings/UIKits/CLAUDE.md.  
**Store page:** https://csaf.itch.io/saddlebag-western-ui-kit  
**Docs published:** 2026-12-05


---

# Saddlebag: Western UI Kit, Three Frontier Themes

Frontier hardware as UI: three themes, walnut and brass, barn board and rust, silver and turquoise, each a complete kit of its own
(pixel AND HD, files for Godot 4, Unity, Unreal, GameMaker, RPG Maker MZ and Ren'Py), sharing every widget name, state name, 9-slice
margin and Godot theme type with each other. Every heavy frame is a nailed board frame with a horseshoe nailed over each corner joint.
No lettering appears anywhere in the art.

| Folder | Theme | Widgets | Widget-state images (per mode) | Modes |
| --- | --- | --- | --- | --- |
| `saloon/` | **Saloon** | 98 | 177 | pixel + HD |
| `barnwood/` | **Barnwood** | 98 | 177 | pixel + HD |
| `mesa/` | **Mesa** | 98 | 177 | pixel + HD |

- **Saloon:** Dark varnished walnut and polished brass. Walnut board frames round reddish walnut panels with pale cream text, brass main buttons with near-black text, blood red for danger, on oxblood velvet. The heavy frames carry a polished brass horseshoe on each corner.
- **Barnwood:** Sun-bleached barn boards and rusted iron. Weathered grey board frames round pale grey board panels with near-black text, barn red main buttons with cream text, a darker oxide red for danger, on a sage prairie dusk. The heavy frames carry a rusted iron horseshoe on each corner.
- **Mesa:** Hammered silver and turquoise at night. Silver board frames round midnight blue panels with pale sand text, turquoise main buttons with near-black text, canyon red for danger, on red canyon rock. The heavy frames carry a silver horseshoe with turquoise nail heads on each corner.

Each theme folder has its own Readme_for_Users.md with the widget list, the Western set and the import steps for all six engines,
and its own LICENSE.txt (the same licence as the one here).

## Switching theme at runtime

- **Godot 4:** `godot_theme_switch/` is a runnable project holding all three themes. Open `godot_theme_switch/project.godot`
  and press **1**, **2** or **3** (or **T** to cycle): the same controls take the Saloon, Barnwood or Mesa look.
  In your own game copy the three `uikit/<theme>/` folders and switch with one line on your root Control:
  `root.theme = load("res://uikit/barnwood/pixel/theme_pixel.tres")`. Every Button, Panel, ProgressBar, LineEdit and the
  rest restyles itself. Anything you fetched from a theme yourself (an icon from `theme.get_icon(...)`, the canteen gauge's
  textures) you fetch again; the demo shows how (its `_apply()` function).
- **Unity:** the sprite names are the same in all three themes (`panel_window__normal.png` in each), so a sprite set or
  `.uss` swap points the same widget at another theme. (Files for Unity; not run in Unity at this stage.)
- **GameMaker, Unreal, RPG Maker MZ, Ren'Py:** the same file names in every theme folder; swap the folder. (Files for these engines.)

## From the same studio, for the same world

- **Four Riders, A Western Score** (music for the same world): https://csaf.itch.io/four-riders
- **Sixgun: The Western Frontier SFX**: https://csaf.itch.io/sixgun-western-sound-effects
- **Trail, Ranch and Fort: Western Sound Effects**: https://csaf.itch.io/trail-ranch-and-fort-western-sound-effects
- **Verdant 55 Frontier** (tiles for the same world): https://csaf.itch.io/verdant-55-frontier

## Licence

See LICENSE.txt. The art is AI-generated (code written by an AI drew every pixel from the theme specifications).


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
