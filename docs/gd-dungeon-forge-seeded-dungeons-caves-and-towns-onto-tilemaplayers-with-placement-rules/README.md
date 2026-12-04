# Dungeon Forge: 48 Level Recipes for Godot 4 — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Dungeon Forge: 48 Level Recipes for Godot 4  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Store page:** https://csaf.itch.io/dungeon-forge-godot  
**Docs published:** 2026-12-04


---

# Dungeon Forge for Godot 4

48 level recipes (16 dungeons, 16 caves, 16 towns) that generate a level from a seed and paint it onto your own TileMapLayers, with spawn markers, collision and placed props. By Core Systems Asset Factory.

Made for and tested on **Godot 4.7.2** (Forward+ and Compatibility). The Inspector buttons use `@export_tool_button`, which needs Godot 4.4 or newer; versions before 4.7 were not run.

## Install

1. Copy `addons/dungeon_forge/` into your project's `addons/` folder.
2. There is no plugin to enable: the classes `DungeonForge2D`, `ForgeRecipe`, `ForgePalette`, `ForgePaintRule`, `ForgeMap`, `ForgeGenerators` and `ForgeRules` register themselves.
3. Open `godot/` as a project first if you want to see the demo browser.

## Quick start

1. Add a **DungeonForge2D** node to a 2D scene.
2. Set **recipe** to one of `addons/dungeon_forge/recipes/*.tres` and **palette** to one of `addons/dungeon_forge/palettes/*.tres` (or your own, below).
3. Press **Generate** in the Inspector. Ground, Over and Props TileMapLayers are created as children if you did not assign your own, and the cells are saved in your scene like hand-painted ones, so you can edit the result by hand.
4. Press **New seed** for another level from the same recipe.

Or instance a ready preset from `addons/dungeon_forge/presets/`: each is a DungeonForge2D with a recipe, a palette and three layers.

```gdscript
@onready var forge: DungeonForge2D = $DungeonForge2D

func new_floor(depth: int) -> void:
	forge.generate_with(depth * 7919)
	$Player.position = forge.marker_positions("start")[0]
	for p in forge.marker_positions("enemy"):
		spawn_enemy(p)
```

## DungeonForge2D

| property | what it does |
| --- | --- |
| `recipe` | the ForgeRecipe to build (what and where) |
| `palette` | the ForgePalette to paint with (your tiles); the three layers take its TileSet, so swapping the palette repaints in the new tiles |
| `map_seed` | the seed; the same recipe and seed always build the same level |
| `generate_on_ready` | build when the scene starts (in a running game) |
| `random_seed_on_ready` | pick a new seed every time the scene starts |
| `ground_layer` | TileMapLayer for floors, walls, water, roads, buildings (created as a child if empty) |
| `over_layer` | TileMapLayer for the Over roles: moss (lichen, overgrowth) and the two roof kinds (created if empty) |
| `props_layer` | TileMapLayer for placed props and doors (created if empty) |
| `collision` | NONE, TILESET (your TileSet carries physics) or BODIES (a StaticBody2D of merged rectangles over solid roles) |
| `write_markers` | write Marker2D spawns under a child named Markers |
| `show_markers` | draw the pixel marker icons over the map (editor and game) |
| `marker_pixel` | size of one icon pixel |

Inspector buttons: **Generate**, **New seed**. Signal: `generated(map: ForgeMap)`.
Methods: `generate()`, `reseed()`, `generate_with(seed) -> ForgeMap`, `cell_to_position(cell) -> Vector2`, `marker_positions(kind) -> Array[Vector2]`. The last build is in `map` (a ForgeMap: `w`, `h`, `ground`, `over`, `rooms`, `lots`, `markers`, `props`, `doors`, `regions()`, `distances(cell)`, `summary()`).

### Markers

With `write_markers` on, a child **Markers** holds a Marker2D per spawn: `start`, `exit`, `enemy_1`..., `chest_1`..., `npc_1`.... Each carries metadata `kind` and `cell`. The start is a room centre (a road at the west edge in towns); the exit is the walkable cell furthest from it by steps; enemies are placed per room, never in the start room; chests go to dead ends furthest from the start first, then quiet room corners; townsfolk stand on roads and squares.

### Collision

`BODIES` writes a StaticBody2D named **Collision** whose rectangles are merged runs of solid cells (every paint rule with `solid = true`, ground layer). `TILESET` leaves collision to physics you painted into your TileSet. `NONE` writes nothing.

## Your tiles: ForgePalette

A palette says which of your tiles draw each role. Copy one from `palettes/` and point it at your TileSet.

| ForgePalette | what it does |
| --- | --- |
| `id` | a short id; the forge names the palette by it in its warnings and errors |
| `display_name` | a readable name for your own menus or tools; Dungeon Forge does not show it |
| `tile_set` | your TileSet; the Ground, Over and Props layers all take it, so swapping the palette repaints the level in these tiles |
| `rules` | one ForgePaintRule per role and layer (floor, wall, water, road, roof...); see the Roles list below for what a missing rule does |
| `props` | prop kind (`wall`, `centre`, `dead_end`, `scatter`, `roadside`, `yard`, `roof`, `facade`, `door`) to an Array of atlas coords the placer may use |
| `props_source` | the TileSet source id the prop atlas coords belong to |
| `backdrop` | a colour kept with the palette for your own use (a clear colour behind the map, say); Dungeon Forge does not draw it |

Each **ForgePaintRule** draws one role on one layer:

| ForgePaintRule | what it does |
| --- | --- |
| `role` | the role this rule draws, by number (the Roles list below: 1 floor, 2 wall, 3 water...) |
| `layer` | which layer the rule paints: Ground (0) or Over (1); moss, roof and roof_b are the Over roles |
| `mode` | FILL, BLOB or TERRAIN (below) |
| `source_id` | the TileSet source the tiles come from |
| `tiles` | FILL: the atlas coords to pick from, one per cell |
| `weights` | FILL: optional weights, one per tile (a rare crack, a common plain floor) |
| `blob` | BLOB: the 8-neighbour mask to atlas coords map of a 47-tile blob sheet |
| `connect_to` | other roles that count as the same when the blob mask is built (a road joining a plaza, a wall joining a pillar) |
| `edge_connects` | outside the map counts as connected, so walls run off the edge instead of ending in a rim |
| `terrain_set` | TERRAIN: the terrain set in your TileSet |
| `terrain` | TERRAIN: the terrain this role paints |
| `solid` | this role gets collision when DungeonForge2D.collision is BODIES |

- **FILL** picks one of `tiles` per cell (stable per cell and seed; `weights` optional).
- **BLOB** reads a 47-tile blob autotile: `blob` maps the 8-neighbour mask to atlas coords, bits n=1 ne=2 e=4 se=8 s=16 sw=32 w=64 nw=128, a corner counted only when both its sides are set. Every Verdant tileset's `tiles.json` carries this mask per tile; the demo palettes were built from it.
- **TERRAIN** uses the terrains you set up in Godot's TileSet editor: for each cell it picks the tile of that `terrain` (in `source_id` and `terrain_set`) whose peering bits agree with the most neighbours, and paints every terrain of the set together in one pass, so two terrains meeting get their transition tiles. Variants that match equally are picked stably per cell.

Roles: 1 floor, 2 wall, 3 water, 4 pit, 5 moss (over), 6 road, 7 grass, 8 building, 9 roof (over), 10 field, 11 hedge, 12 plaza, 13 roof_b (over), 14 interior, 15 bridge. A Ground role your palette has no rule for is left empty and named in one warning (one per role, not per cell); an Over role with no rule is simply not drawn.

Prop kinds in `props`: `wall` (floor against a wall), `centre` (room centres), `dead_end`, `scatter` (open floor or grass), `roadside`, `yard` (grass beside a house), `roof` (inside a roof), `facade` (the front wall of a house), `door` (the door cell of every house).

## Recipes: ForgeRecipe

**General:** `id`, `display_name`, `family`, `algorithm`, `size`

**Structure:** `room_min`, `room_max`, `room_count`, `corridor_width`, `loops`, `fill`, `passes`, `walkers`, `steps`, `turn`, `braid`, `symmetric`

**Features:** `pillars`, `pools`, `chasm`, `moss`, `channel`, `lake`, `river`, `decay`, `fields`, `hedges`, `roof_mix`, `roofless`

**Placement rules:** `place_start`, `place_exit`, `enemies_per_room`, `chests`, `npcs`, `props_wall`, `props_centre`, `props_scatter`, `props_dead_end`, `props_roadside`, `props_yard`, `props_roof`, `props_facade`, `prop_spacing`

Algorithms: BSP, ROOMS (rooms joined by a spanning tree plus loops), MAZE, HALL, CELLBLOCK, RADIAL, CELLULAR, DRUNK, WORMS, CHAMBERS, GRID_TOWN, ROAD_TOWN, PLAZA_TOWN, WALLED_TOWN, FARMSTEAD, RUINED_TOWN. Dungeon and cave generators keep the level in one walkable piece: stray pockets are tunnelled into the main region or filled (a lake or chasm that splits it gets a tunnel). Towns are open ground and are not tunnelled.

## The 48 recipes

| id | name | family | generator | demo tiles |
| --- | --- | --- | --- | --- |
| `keep_dungeon` | Keep Dungeon | dungeon | bsp | depths |
| `crypt` | Crypt | dungeon | rooms | depths_brick |
| `catacomb_maze` | Catacomb Maze | dungeon | maze | depths |
| `great_hall` | Great Hall | dungeon | hall | depths |
| `prison_block` | Prison Block | dungeon | cellblock | depths_brick |
| `shrine_of_spokes` | Shrine of Spokes | dungeon | radial | depths |
| `chasm_halls` | Chasm Halls | dungeon | bsp | depths |
| `ossuary` | Ossuary | dungeon | rooms | depths_brick |
| `wide_labyrinth` | Wide Labyrinth | dungeon | maze | depths_brick |
| `treasure_vault` | Treasure Vault | dungeon | radial | depths_brick |
| `sewer_mains` | Sewer Mains | dungeon | bsp | sewers |
| `cisterns` | Cisterns | dungeon | rooms | sewers |
| `drain_maze` | Drain Maze | dungeon | maze | sewers |
| `outfall_hall` | Outfall Hall | dungeon | hall | sewers |
| `sluice_gates` | Sluice Gates | dungeon | cellblock | sewers |
| `undercroft` | Undercroft | dungeon | radial | sewers |
| `open_cavern` | Open Cavern | cave | cellular | caverns |
| `twisting_tunnels` | Twisting Tunnels | cave | drunk | caverns |
| `underground_lake` | Underground Lake | cave | chambers | caverns |
| `river_cave` | River Cave | cave | cellular | caverns |
| `worm_burrows` | Worm Burrows | cave | worms | caverns |
| `grottoes` | Grottoes | cave | chambers | caverns |
| `flowstone_gallery` | Flowstone Gallery | cave | cellular | caverns |
| `silted_caves` | Silted Caves | cave | drunk | caverns |
| `geode_chambers` | Geode Chambers | cave | chambers | crystal |
| `crystal_vein` | Crystal Vein | cave | worms | crystal |
| `lichen_hollows` | Lichen Hollows | cave | cellular | crystal |
| `mine_shafts` | Mine Shafts | cave | drunk | crystal |
| `crystal_lake` | Quartz Pools | cave | cellular | crystal |
| `great_geode` | Great Geode | cave | chambers | crystal |
| `quartz_seam` | Quartz Seam | cave | cellular | crystal |
| `crystal_warren` | Crystal Warren | cave | worms | crystal |
| `market_town` | Market Town | town | grid_town | town |
| `roadside_hamlet` | Roadside Hamlet | town | road_town | town |
| `village_green` | Village Green | town | plaza_town | town |
| `walled_town` | Walled Town | town | walled_town | town |
| `farmstead` | Farmstead | town | farmstead | town |
| `crofts` | Crofts | town | road_town | town |
| `row_houses` | Row Houses | town | grid_town | town |
| `hedge_lanes` | Hedge Lanes | town | grid_town | town |
| `square_and_cross` | Square and Cross | town | plaza_town | town |
| `smallholding` | Smallholding | town | farmstead | town |
| `ruined_city` | Ruined City | town | ruined_town | ruins |
| `forum_ruins` | Forum Ruins | town | plaza_town | ruins |
| `overgrown_road` | Overgrown Road | town | road_town | ruins |
| `walled_ruin` | Walled Ruin | town | walled_town | ruins |
| `cistern_quarter` | Cistern Quarter | town | grid_town | ruins |
| `abandoned_farm` | Abandoned Farm | town | farmstead | ruins |

Each recipe is its own generator and parameter set; none differs from another by seed or palette alone. The same recipe draws in any palette: swap the palette and it is the same level in other tiles.

## Demo tiles

`addons/dungeon_forge/demo_tiles/` holds the tiles the presets paint with, cut from six Verdant tilesets by Core Systems Asset Factory, each sold separately with every tile and prop (`demo_tiles/NOTICE.txt` names them). Delete them with `presets/` once your own palette is in.

## Demo

Open `godot/project.godot` and run it. LEFT / RIGHT recipe, UP / DOWN family, SPACE new seed, M markers on or off.

## Renderers

Every preset was photographed under Forward+ and Compatibility (OpenGL 3, the web renderer) on Godot 4.7.2 with zero engine error lines. Dungeon Forge draws only TileMapLayer cells and a few rectangles, so it has no renderer-specific code.

## Version history

- **1.0.1** (2026-11-07): the ForgePalette and ForgePaintRule tables describe every property (1.0.0 shipped them with an empty description column); the palette's Inspector notes for `props` and `backdrop` corrected. No recipe, generator or level changed.
- **1.0.0** (2026-11-06): first release.

## Licence

See `LICENSE.txt`: use in any number of your games, commercial or free; no redistribution of the files as a pack; no AI training. The pack is AI-generated and says so.

Copyright (c) 2026 Core Systems Asset Factory. https://csaf.itch.io


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
