# Kylix: Ancient Greek UI Kit, Three Pottery Themes — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Kylix: Ancient Greek UI Kit, Three Pottery Themes  
**Engine:** Cross-engine UI/GUI kits generated from ONE theme spec by Kernel/ui/uikit_gen.js: pixel (hard pixels, palette-closed) and HD (SVG via headless Chrome) atlases + per-cell PNGs + atlas.json, exported as a Godot 4 Theme + self-screenshotting demo, Unity .meta spriteBorder + USS, Unreal margin CSV, GameMaker nine-slice JSON, RPG Maker MZ 192x192 Window.png and a Ren'Py gui/ set; PROVEN by Wings/UIKits/Tools/uikit_gate.js (stretch test at five sizes with zero edge drift, native redraw match, the widget x state matrix counted, contrast >= 4.5:1, a headless Godot screenshot the agent then LOOKS at). See Wings/UIKits/CLAUDE.md.  
**Store page:** https://csaf.itch.io/kylix-ancient-greek-ui-kit  
**Docs published:** 2026-12-05


---

# Kylix: Ancient Greek UI Kit, Three Pottery Themes

Three Attic vases as UI, each a complete kit of its own (pixel AND HD, files for Godot 4, Unity, Unreal, GameMaker,
RPG Maker MZ and Ren'Py), sharing every widget name, state name, 9-slice margin and Godot theme type with each other. Every heavy
frame is a vase band with a palmette plaque over each corner. No Greek inscription appears anywhere in the kit.

| Folder | Vase | Widgets | Widget-state images (per mode) | Modes |
| --- | --- | --- | --- | --- |
| `blackfigure/` | **Black-Figure** | 89 | 165 | pixel + HD |
| `redfigure/` | **Red-Figure** | 89 | 165 | pixel + HD |
| `whiteground/` | **White-Ground** | 89 | 165 | pixel + HD |

- **Black-Figure:** A black-figure vase. Black glaze bands with a reserved terracotta line round terracotta panels with glaze-black text, black glaze main buttons with terracotta text, added red for danger, on a pale limestone wall. The heavy frames carry a terracotta plaque over each corner holding a black glaze palmette.
- **Red-Figure:** A red-figure vase, the inverse. Terracotta bands with a black glaze line round black glaze panels with light terracotta text, terracotta main buttons with black text, added red for danger, on a dark warm wall. The heavy frames carry a black glaze plaque over each corner holding a terracotta palmette.
- **White-Ground:** A white-ground vase. Black glaze bands with a gilt line round white-slip panels with glaze-black text, black glaze main buttons with gilt rims and gilt text, added red for danger, on a cool slate wall. The heavy frames carry a white-slip plaque over each corner holding a black glaze palmette.

Each vase folder has its own Readme_for_Users.md with the widget list, the Greek set and the import steps for all six engines,
and its own LICENSE.txt (the same licence as the one here).

## Switching vase at runtime

- **Godot 4:** `godot_theme_switch/` is a runnable project holding all three vases. Open `godot_theme_switch/project.godot`
  and press **1**, **2** or **3** (or **T** to cycle): the same controls take the Black-Figure, Red-Figure or White-Ground look.
  In your own game copy the three `uikit/<theme>/` folders and switch with one line on your root Control:
  `root.theme = load("res://uikit/redfigure/pixel/theme_pixel.tres")`. Every Button, Panel, ProgressBar, LineEdit and the
  rest restyles itself. Anything you fetched from a theme yourself (an icon from `theme.get_icon(...)`, the amphora gauge's
  textures) you fetch again; the demo shows how (its `_apply()` function).
- **Unity:** the sprite names are the same in all three vases (`panel_window__normal.png` in each), so a sprite set or
  `.uss` swap points the same widget at another vase. (Files for Unity; not run in Unity at this stage.)
- **GameMaker, Unreal, RPG Maker MZ, Ren'Py:** the same file names in every vase folder; swap the folder. (Files for these engines.)

## Licence

See LICENSE.txt. The art is AI-generated (code written by an AI drew every pixel from the theme specifications).


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
