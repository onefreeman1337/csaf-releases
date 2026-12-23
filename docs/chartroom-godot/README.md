# Chartroom: 144 Map Styles for Godot 4 — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Chartroom: 144 Map Styles for Godot 4  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Store page:** https://csaf.itch.io/chartroom-godot  
**Docs published:** 2026-12-23


---

# Chartroom for Godot 4

**The map volume: three addons, 144 map styles, one Godot 4.7 project.** Version 1.0.1 · Core Systems Asset Factory

Chartroom puts three kinds of map into a 2D Godot game. Each is generated or recorded at runtime and drawn by code (no
image files in any addon):

| part | folder | what it does | styles |
| --- | --- | --- | --- |
| **Worlds** | `addons/worlds/` | a whole fantasy world generated from one number (land, rivers, kingdoms, cities, roads and every name), drawn as a finished map and handed to your game as data: which kingdom a cell belongs to, the road between two cities, how far it is | 48 |
| **Overworlds** | `addons/overworlds/` | the map your player picks the next stage from: a platformer world map, a roguelike run chart, an island hop or a world select hub, generated from one number; beaten stages ink in their paths and a token walks them | 48 |
| **Cartography** | `addons/cartography/` | a journey map that draws itself while your player explores: a recorder remembers every cell seen, the road walked and the places found, and the map turns that into a finished sheet with the unexplored part left blank | 48 |

Each part works alone; together they share one world (see below).

## Install

Copy the folder of each part you want from `godot/addons/` into your project's `addons/` folder, keeping its name. None
needs a plugin enabled. Then follow that part's own Readme, which ships unchanged in `docs/`:

- `docs/Worlds_Readme.md`: `WorldsGenerator.generate(seed)`, a `WorldsMap`, a style from `Worlds.style(id)`.
- `docs/Overworlds_Readme.md`: `OverworldsGenerator.generate(seed, layout)`, an `OverworldsMap`, `clear_stage()`, `move_token()`.
- `docs/Cartography_Readme.md`: a `CartographyRecorder` on your player, a `CartographyMap` anywhere in your UI.

In this volume each part's demo lives in `godot/demos/<part>/demo.tscn` (the part Readmes say `demo/demo.tscn`, the path
in each part's own project). The three addons have no class, autoload or input action in common, so any two or all three
install side by side.

## Using them together

Worlds' cell kinds are the same numbers Cartography records (ground, water, deep water, forest, mountain, sand, snow), so a
recorder can chart a generated world directly, and the kingdom at the end of a road can name a level select:

```gdscript
const CELL := 8.0                                         # world px per world cell

var world := WorldsGenerator.generate(1234)
var home: int = world.regions[0]["capital"]                # city ids
var dest := 5
var atlas := WorldsMap.new()
atlas.size = Vector2(760, 500)
atlas.world = world
atlas.style = Worlds.style("victorian_atlas")
atlas.highlight_route = world.route(home, dest)            # the road, inked over the world
add_child(atlas)

var rec := CartographyRecorder.new()                       # on the traveller who walks that road
rec.journey = CartographyJourney.new()
rec.journey.cell_size = CELL
rec.terrain_callable = func(cell: Vector2i) -> int:
	return world.kind_at(cell) if world.in_bounds(cell) else CartographyJourney.Kind.DEEP
$Traveller.add_child(rec)
var chart := CartographyMap.new()
chart.size = Vector2(448, 324)
chart.journey = rec.journey
chart.style = Cartography.style("explorers_parchment")
add_child(chart)

var levels := OverworldsMap.new()
levels.size = Vector2(448, 330)
var r := OverworldsGenerator.generate(1234, OverworldsGenerator.TRAIL)
r.title = world.regions[int(world.cities[dest]["region"])]["name"]   # set the title BEFORE the map takes the route
levels.route = r
levels.style = Overworlds.style("campaign_scroll")
add_child(levels)
```

Move `$Traveller` along `world.route(home, dest)` (each point times `CELL`) and the chart fills in as it goes. The Chart
Table (`godot/chartroom/table.gd`) does all of this, with eight matched sets of styles.

**Two maps with a finish on one screen.** Some styles end with a finish over the whole sheet (glow, scanlines or pixelate:
`finish_mode` above 0, as on the Neon set). A finish reads the screen texture, and Godot copies a viewport's screen once a
frame, for the first reader, so a second finished map in the same viewport paints that copy instead of itself and shows as
an empty panel. Give each map after the first its own `SubViewportContainer` (`stretch` on) holding a `SubViewport`
(`transparent_bg` on), as the Chart Table's `_host()` does.

## The project

Open `godot/project.godot` and press F5. The menu opens each part's own demo (every style in it) and **the Chart Table**:
the three on one generated world. Each card shows its part running live in a strip. On the Chart Table, Worlds draws the
world with the road inked in, a traveller walks it, Cartography charts what the traveller has seen, and Overworlds turns the
kingdom at the end of the road into a level select whose stages clear as the road is walked. LEFT / RIGHT change the chart
set (eight: Parchment, Picture Book, Sea Chart, Illuminated, Sixteen Bit, War Room, Neon, Crayon), N generates a new world,
SPACE pauses, R sets out again. Keys 1 to 4 or a click open a card; F10 comes back to the menu from any demo. The launcher
(`godot/chartroom/`) is demo code; your game does not need it.

## Renderers and versions

Every style of the three parts was run and photographed under **Forward+** and **Compatibility** (OpenGL 3, the web
renderer) in Godot **4.7.2**, in this one project, with zero shader or script errors under either. Earlier Godot 4
versions were not run.

On Windows this project runs Compatibility through ANGLE (`rendering/gl_compatibility/driver.windows = "opengl3_angle"` in
`project.godot`), as a precaution: on one tested AMD card the native OpenGL driver timed out on one of our three-addon
projects, whose menu opens three addons in one frame, and over ANGLE the same scene ran clean. Forward+, other platforms and
the addons themselves are untouched. Each of these three addons was gated alone on the native driver, so your own project
needs no setting.

## Changes

- **1.0.1:** the Overworlds and Worlds demos answer a click. A click on an open stage walks the token there, and two clicks
  on two cities plan the route between them, as each demo's hint says. In 1.0.0 each demo and its map were Controls that
  stopped the mouse, so the demo never saw the click. Only those two demos changed (Overworlds 1.1.1 and Worlds 1.1.1); the
  three addons, the menu and the Chart Table are the same as 1.0.0. A map in your own scene stops clicks too, as any Control
  does: the two parts' Readmes in `docs/` say what to set.

## Licence

See LICENSE.txt: use it in any number of games, edit it freely; no resale or redistribution of the files as a pack; no AI
training.

This volume is AI-generated: every shader, script and style, the place names, the demos and the Chart Table were written
by an AI.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
