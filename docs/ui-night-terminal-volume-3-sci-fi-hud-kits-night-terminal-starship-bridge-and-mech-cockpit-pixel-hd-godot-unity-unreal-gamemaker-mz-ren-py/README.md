# Night Terminal Volume: 3 Sci-Fi HUD Kits - Night Terminal, Starship Bridge and Mech Cockpit (Pixel + HD, Godot, Unity, Unreal, GameMaker, MZ, Ren'Py): Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Night Terminal Volume: 3 Sci-Fi HUD Kits - Night Terminal, Starship Bridge and Mech Cockpit (Pixel + HD, Godot, Unity, Unreal, GameMaker, MZ, Ren'Py)  
**Engine:** Godot 4, Unity, Unreal, GameMaker, RPG Maker MZ and Ren'Py  
**Store page:** https://csaf.itch.io/night-terminal-volume-sci-fi-hud-kits  
**Docs published:** 2027-01-01


---

# Night Terminal Volume: 3 Sci-Fi HUD Kits

Three different sci-fi HUD kits in one download, each a complete UI kit with its own look, its own frame idea and its own set:

- **Night Terminal**: a dark hacker terminal: cyan-steel frames with 45 degree chamfered corners and amber corner ticks on the heavy frames, amber accents, segmented gauges.
- **Starship Bridge**: a capital-ship bridge: light hull bezels round deep indigo screens, a running-light strip in each top corner and a vent grille in each bottom corner of every heavy frame, ion-blue accents.
- **Mech Cockpit**: a battle mech cockpit: worn olive armour plates with a hazard-stripe triangle and a hex bolt in every corner of every heavy frame, phosphor-green screens.

**248 widgets and 466 widget-state images** across the three kits per mode (a widget is one element, for example a tab; a widget-state
image is that element in one state or one animation frame, for example the tab active). Each kit was rendered from its own
`theme.json` into every format.

| Folder | Kit | Theme id | Widgets | Widget-state images | Modes |
| --- | --- | --- | --- | --- | --- |
| `NightTerminal/` | **Night Terminal** | `night-terminal` | 64 | 131 | pixel + HD |
| `StarshipBridge/` | **Starship Bridge** | `starship-bridge` | 92 | 166 | pixel + HD |
| `MechCockpit/` | **Mech Cockpit** | `mech-cockpit` | 92 | 169 | pixel + HD |

- **Night Terminal** is the same kit that is sold on its own: its folder here is that kit's files, byte for byte, with its own Readme.
- **Starship Bridge** adds the bridge set (viewscreen, console, comms and sector map panels, ship bars, helm dial, throttle, power pips, map and station icons, crew rows, channel tabs, the RED ALERT banner, status lamps, the hail light).
- **Mech Cockpit** adds the cockpit set (MFD, hollow canopy and armour panels, a hollow reticle frame and reticles, a vertical heat gauge, ammo plate and pips, a radial dial at five needle positions, three mech armour silhouettes, radar scope and sweep, blips, weapon slots and icons, mode tabs, the hazard warning strip, the warning light).
- Every kit ships the full base widget set too: panels and frames, buttons, checkboxes, radios, toggles, slider, tabs, text field,
  dropdown, dialogue box with name plate, tooltip, HP / MP / XP / stamina / boss bars, inventory slot, scrollbar, cursors,
  hearts, star, coin.
- 35 of Night Terminal's widgets, 45 of Starship Bridge's widgets, 45 of Mech Cockpit's widgets are 9-slice. Every 9-slice was rendered stretched and tiled at five sizes
  and compared with the widget drawn natively at that size: 0 pixels of edge drift. Every text colour was measured against
  the fill it sits on: at least 4.5:1 contrast.
- **Pixel mode AND HD mode** in every kit: pixel is hard pixels, every pixel a theme colour; HD is the same design at 3x with
  anti-aliased curves.

## What is in the folder

| Folder | What |
| --- | --- |
| `Readme_for_Users.md`, `LICENSE.txt` | this file and the licence for the whole volume |
| `NightTerminal/` | the Night Terminal kit: `theme.json`, `pixel/`, `hd/`, `godot/`, `unity/`, `unreal/`, `gamemaker/`, `rpgmaker_mz/`, `renpy/`, its own `Readme_for_Users.md` and `LICENSE.txt` |
| `StarshipBridge/` | the Starship Bridge kit: `theme.json`, `pixel/`, `hd/`, `godot/`, `unity/`, `unreal/`, `gamemaker/`, `rpgmaker_mz/`, `renpy/`, its own `Readme_for_Users.md` and `LICENSE.txt` |
| `MechCockpit/` | the Mech Cockpit kit: `theme.json`, `pixel/`, `hd/`, `godot/`, `unity/`, `unreal/`, `gamemaker/`, `rpgmaker_mz/`, `renpy/`, its own `Readme_for_Users.md` and `LICENSE.txt` |

Each kit folder is complete on its own: copy one kit into your game, or two, or all three. The kit's own
`Readme_for_Users.md` lists every widget of that kit and has the full step by step notes for every engine.

## Engine notes (where each engine's files are)

- **Godot 4**: each kit's `godot/` is a runnable project (open `<kit>/godot/project.godot`). Copy `godot/uikit/<theme id>/` into your project and set a Control's Theme to `theme_pixel.tres` or `theme_hd.tres`: `NightTerminal/godot/uikit/night-terminal/`, `StarshipBridge/godot/uikit/starship-bridge/`, `MechCockpit/godot/uikit/mech-cockpit/`.
- **Unity**: copy `pixel/sprites/` or `hd/sprites/` WITH the `.meta` files (9-slice borders set) and the `.uss` from `unity/`: `NightTerminal/unity/`, `StarshipBridge/unity/`, `MechCockpit/unity/`.
- **Unreal Engine 5**: Draw As Box margins in `unreal/brush_margins.csv`: `NightTerminal/unreal/brush_margins.csv`, `StarshipBridge/unreal/brush_margins.csv`, `MechCockpit/unreal/brush_margins.csv`.
- **GameMaker**: nine-slice values in `gamemaker/nineslice.json`: `NightTerminal/gamemaker/nineslice.json`, `StarshipBridge/gamemaker/nineslice.json`, `MechCockpit/gamemaker/nineslice.json`.
- **RPG Maker MZ**: copy `rpgmaker_mz/img/system/Window.png` over your project's `img/system/Window.png` (no plugin): `NightTerminal/rpgmaker_mz/img/system/Window.png`, `StarshipBridge/rpgmaker_mz/img/system/Window.png`, `MechCockpit/rpgmaker_mz/img/system/Window.png`.
- **Ren'Py** (made for a new Ren'Py 8.6 project): copy `renpy/game/gui/` (desktop and `phone/`) over your `game/gui/`, paste the lines of `renpy/gui_values.rpy.txt` over the same lines of `gui.rpy` and add the lines of `renpy/gui_add.rpy.txt` once at its end (`KEPT.txt` names the images left as the engine's own): `NightTerminal/renpy/`, `StarshipBridge/renpy/`, `MechCockpit/renpy/`. Each kit's set was installed into a new Ren'Py 8.6.2 project and run (see "What was run").

## What was run, and in which engine

The files for every engine are generated from each kit's atlas and checked against it. They were RUN in these engines:

- **Godot 4.7.2**: each kit's own demo project in its godot/ folder was imported into a fresh folder and run windowed, every themed control resolved to that kit's textures, 0 errors, the screenshot looked at (Night Terminal 2026-10-17; Starship Bridge and Mech Cockpit 2026-12-01). Night Terminal's pixel theme was also assigned in a blank Godot project to a Button, a ProgressBar (HpBar) and a PanelContainer (DialogueBox).
- **RPG Maker MZ**: all three kits: a blank MZ project loaded each kit's img/system/Window.png pixel for pixel, its 32 text colours, and a message window with a name box paused on it; the drawn frame corners equal the shipped frame (7 of 7 checks per kit; a run without the skin installed goes red on the windowskin, colour and corner checks; Night Terminal 2026-10-17, all three again 2026-12-01, and all three again on the 1.1.0 files 2027-01-01).
- **Unity 6000.5.7f1**: Night Terminal only (2026-10-17): a blank Unity 6 project imported its pixel and HD sprites with their .meta files and both .uss stylesheets, read back the 9-slice border, filter, pixels per unit and size of every sprite and rendered sliced uGUI Images (21 of 21 checks). Starship Bridge and Mech Cockpit ship the same kind of files for Unity, not run in Unity by us.
- **Ren'Py 8.6.2**: for each of the 3 kits (Night Terminal, Starship Bridge, Mech Cockpit), one at a time, a new 1920x1080 project was made with the SDK's own generate_gui (80 gui images, desktop and phone); that theme's renpy/game/gui/ was copied in, gui_values.rpy.txt pasted over gui.rpy and gui_add.rpy.txt added at its end, exactly as the notes say: 101 images in place byte for byte, 76 of the 80 template images replaced, 38 value lines applied and 2 to 4 lines added, lint and compile clean; then the game was run windowed in desktop and phone layout and photographed on ten screens each (main menu, preferences, narration, a named line, a choice, save, load, history, a confirm, the NVL page): 0 of the 60 screenshots show the template's teal, the NVL lines and names read at 15.3:1 or better on the NVL page, the quick menu labels over that page pass the same measure (idle and hover 4.5:1, selected and insensitive 3:1), and every one was looked at (13 of 13 checks per theme). Run 2027-01-01.

Unity, Unreal and GameMaker: the files are provided for these engines and checked for consistency with each kit's `atlas.json`
(same regions, same 9-slice margins); where a line above does not name an engine for a kit, that engine was not run by us for that
kit, so treat the kit's notes as the documented way to import them.


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
