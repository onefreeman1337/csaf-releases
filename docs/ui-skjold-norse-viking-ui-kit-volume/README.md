# Skjold: Norse UI Kit, Three Viking Themes — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Skjold: Norse UI Kit, Three Viking Themes  
**Engine:** Cross-engine UI/GUI kits generated from ONE theme spec by Kernel/ui/uikit_gen.js: pixel (hard pixels, palette-closed) and HD (SVG via headless Chrome) atlases + per-cell PNGs + atlas.json, exported as a Godot 4 Theme + self-screenshotting demo, Unity .meta spriteBorder + USS, Unreal margin CSV, GameMaker nine-slice JSON, RPG Maker MZ 192x192 Window.png and a Ren'Py gui/ set; PROVEN by Wings/UIKits/Tools/uikit_gate.js (stretch test at five sizes with zero edge drift, native redraw match, the widget x state matrix counted, contrast >= 4.5:1, a headless Godot screenshot the agent then LOOKS at). See Wings/UIKits/CLAUDE.md.  
**Store page:** https://csaf.itch.io/skjold-norse-viking-ui-kit  
**Docs published:** 2026-12-05


---

# Skjold: Norse UI Kit, Three Viking Themes

Viking-age carving as UI: three themes, carved wood, painted stone and gilt metal, each a complete kit of its own (pixel AND
HD, files for Godot 4, Unity, Unreal, GameMaker, RPG Maker MZ and Ren'Py), sharing every widget name, state name, 9-slice margin and
Godot theme type with each other. Every heavy frame is a carved two-strand ribbon woven through a carved ring on each corner. No
runes appear anywhere in the kit.

| Folder | Theme | Widgets | Widget-state images (per mode) | Modes |
| --- | --- | --- | --- | --- |
| `longhouse/` | **Longhouse** | 89 | 165 | pixel + HD |
| `runestone/` | **Runestone** | 89 | 165 | pixel + HD |
| `hoard/` | **Hoard** | 89 | 165 | pixel + HD |

- **Longhouse:** Carved dark oak and iron. Dark oak ribbons round mid-oak panels with pale birch text, ember main buttons, blood red for danger, on a dark smoky hall. The heavy frames carry dark oak strands, each lit along its upper edge, with a cut groove between.
- **Runestone:** Painted stone. A red ochre ribbon edged in black round grey granite panels with near-black text, black-painted main buttons with pale text, ochre red for danger, on a heath green ground. The heavy frames carry red ochre strands edged in black, each lit along its upper edge, with a grey cut groove between.
- **Hoard:** Treasure. A gilt-bronze ribbon round niello-black panels with silver text, silver main buttons with dark text, garnet red for danger, on dark wool red cloth. The heavy frames carry gilt-bronze strands, each lit along its upper edge, with a dark cut groove between.

Each theme folder has its own Readme_for_Users.md with the widget list, the Norse set and the import steps for all six engines,
and its own LICENSE.txt (the same licence as the one here).

## Switching theme at runtime

- **Godot 4:** `godot_theme_switch/` is a runnable project holding all three themes. Open `godot_theme_switch/project.godot`
  and press **1**, **2** or **3** (or **T** to cycle): the same controls take the Longhouse, Runestone or Hoard look.
  In your own game copy the three `uikit/<theme>/` folders and switch with one line on your root Control:
  `root.theme = load("res://uikit/runestone/pixel/theme_pixel.tres")`. Every Button, Panel, ProgressBar, LineEdit and the
  rest restyles itself. Anything you fetched from a theme yourself (an icon from `theme.get_icon(...)`, the horn gauge's
  textures) you fetch again; the demo shows how (its `_apply()` function).
- **Unity:** the sprite names are the same in all three themes (`panel_window__normal.png` in each), so a sprite set or
  `.uss` swap points the same widget at another theme. (Files for Unity; not run in Unity at this stage.)
- **GameMaker, Unreal, RPG Maker MZ, Ren'Py:** the same file names in every theme folder; swap the folder. (Files for these engines.)

## From the same studio, for the same world

- **Longships, A Norse Saga Score** (music for the same world): https://csaf.itch.io/longships
- **Skald: Norse and Viking Sound Effects**: https://csaf.itch.io/skald-norse-viking-sound-effects

## Licence

See LICENSE.txt. The art is AI-generated (code written by an AI drew every pixel from the theme specifications).


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
