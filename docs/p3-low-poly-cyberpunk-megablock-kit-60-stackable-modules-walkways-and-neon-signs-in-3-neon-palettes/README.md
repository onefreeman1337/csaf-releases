# Low Poly Cyberpunk Megablock Kit - 60+ Stackable Modules, Walkways and Neon Signs, in 3 Neon Palettes — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Low Poly Cyberpunk Megablock Kit - 60+ Stackable Modules, Walkways and Neon Signs, in 3 Neon Palettes  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Docs published:** 2026-12-25


---

# Low Poly Cyberpunk Megablock Kit

67 modular low poly pieces for a stacked cyberpunk megablock you can climb: panel walls with lit windows, shopfronts and shutters, storeys that stack, walkways, bridges and stairs between them, neon signs, rooftop services and the street below, on one 2 m grid, in 3 colourways (neon, toxic, corporate). Flat colour from ONE shared palette image per colourway, so a whole scene recolours by swapping one texture.

## What is inside

- 67 pieces: 32 structure (walls with windows, doors, shutters and shopfronts, the roof parapet, floors, upper floors, roofs, walkways, bridges, the external stair, street, sidewalk, curb and crossing tiles), 2 joints (corner pillar, support column), 15 props, 18 wall props.
- Every piece as GLB in each colourway (`models/<id>/<id>_<colourway>.glb`, palette embedded), plus one FBX and one OBJ + MTL per piece that use `textures/palette_neon.png`.
- `textures/`: `palette_<colourway>.png` (256 x 256, colour + alpha for glass) and `palette_<colourway>_emit.png` (the lit cells: lit windows, neon, lamps, screens and beacons, in every colourway).
- `godot/demo_<colourway>.tscn`: the demo night alley between two stacked blocks built from the kit, as an editable Godot 4 scene, one per colourway. `godot/kit_catalogue.json` lists every piece.
- `blender_source/cyberpunk_megablock_kit.blend`: every piece laid out by group, palettes packed.
- Triangles per piece: 24 to 736 (all pieces together 16624).

## The grid

- Grid 2 m, wall height 3 m, walls 0.2 m thick. Axes below are Godot's (Y up, a piece faces +Z).
- A structure piece has its origin on a grid point at floor level. A wall runs 2 m along +X from its origin and its OUTSIDE faces +Z. A floor, ceiling or roof tile covers 2 x 2 m toward +X and -Z.
- Rotate structure pieces in 90 degree steps about their origin and keep origins on grid points. Ceilings and roofs share the floor origin: place them at the same point as the floor tile below.
- A joint is centred on its grid point: `corner_pillar` on each outside corner of a block (one per storey), `support_column` under bridges or along an arcade.
- A prop has its origin at its floor centre. A wall prop has its back on its origin plane (place it against a wall face at any height).
- Doors are separate nodes inside the wall piece GLB (`<piece>_door`), with their pivot on the hinge: rotate that node about Y to open them.
- Walls are 0.2 m thick on their grid line, panels outside and plaster inside. A second storey is the same wall pieces at y = 3, a third at y = 6: the protruding slab band at the top of each wall reads as the storey line. Put a `floor_upper` tile at each storey height over each cell: its top is the floor above and its underside is the ceiling below, with a lit panel. `roof_flat` closes the top storey; `wall_parapet` stands on the wall line at roof height.
- Put `corner_pillar` on every outside corner of a block, one per storey.
- A walkway piece (`walkway_*`) has its origin on the wall line at a storey floor (y = 3, 6 ...): its grate deck hangs 1 m in front of the wall with the railing on its outer edge. `walkway_opening` leaves a 1.2 m gap in the middle of its railing for a bridge or a stair; the `_end_` pieces close a run.
- Bridges (`walkway_bridge` 2 m, `walkway_bridge_long` 4 m) are centred on their line and 1.2 m wide: on two facing walls 6 m apart, each with a walkway, the 4 m bridge spans the gap between the two walkways from one `walkway_opening` to the other (origin 1 m out from the first wall line, rotated 90 degrees).
- `stair_external` runs 4 m along +X from its origin on the wall line and rises one storey (3 m), 1 m deep in front of the wall like a walkway: put the walkway of the storey above from 4 m on. Turned 180 degrees it climbs the other way along a facing wall.
- `ladder` is one storey (3 m) and stacks; `ladder_top` adds grab rails over a roof edge or parapet. Ladders, balconies, signs, AC units, pipes, cables and lamps are wall props: their BACK is on their origin plane and they face +Z, so set the origin on the wall face (0.1 m out from the wall line) at the height you want. A balcony origin is the balcony floor.
- Street tiles: sidewalk tops are at y = 0, the road top 0.15 m lower; `street_curb` has its curb on its front edge, facing the road.
- Glass faces use a second, alpha blended material that reads the palette alpha.

## Colourways

- `neon`, `toxic`, `corporate`. In Godot use the GLB of the colourway you want, or keep one set and swap the albedo texture of material `kit_palette` (and `kit_glass`) for another `palette_<colourway>.png`. Lit windows, neon signs, lamps and screens glow through the emission map in every colourway (the demo scenes add glow).

## Engine notes

- **Godot 4**: copy `models/`, `textures/` and `godot/` into your project root, open `godot/demo_neon.tscn`. The GLBs import with their materials. Godot also imports the FBX and OBJ files beside them, and those need `textures/` (or delete them if you only use the GLBs). The demo scenes are night scenes lit by lamps, neon and glow; under the Compatibility renderer they read a little darker and the glow is softer.
- **Unity 6**: drag the GLB files in with a glTF importer package, or use the FBX files with `textures/` copied beside the `models` folder (the FBX files look for `../../textures/`). Set the glass material to Transparent.
- **Unreal 5**: import the GLB or FBX files; set the glass material blend mode to Translucent.
- Every texture is a flat colour cell, so any filter mode works; nearest is set in the files.

## Pieces

### Walls, windows, doors and joints

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `wall_panel` | Concrete panel wall | 96 | 2.00 x 3.00 x 0.28 |
| `wall_window_lit` | Panel wall, warm lit window | 368 | 2.00 x 3.00 x 0.34 |
| `wall_window_blinds` | Panel wall, cool lit window with blinds | 452 | 2.00 x 3.00 x 0.34 |
| `wall_window_dark` | Panel wall, dark window | 368 | 2.00 x 3.00 x 0.34 |
| `wall_window_barred` | Panel wall, barred dark window | 512 | 2.00 x 3.00 x 0.34 |
| `wall_window_glass` | Panel wall, clear glass window | 368 | 2.00 x 3.00 x 0.34 |
| `wall_door` | Panel wall, steel door with keypad (opening door) | 484 | 2.00 x 3.00 x 0.67 |
| `wall_shutter` | Panel wall, shop roller shutter | 512 | 2.00 x 3.00 x 0.41 |
| `wall_shopfront` | Panel wall, shop window and glowing sign board | 388 | 2.00 x 3.00 x 0.39 |
| `wall_vent` | Panel wall, big vent grille | 464 | 2.00 x 3.00 x 0.29 |
| `wall_pipes` | Panel wall, pipes that run storey to storey | 280 | 2.00 x 3.00 x 0.43 |
| `wall_balcony_door` | Panel wall, sliding glass balcony door | 420 | 2.00 x 3.00 x 0.28 |
| `wall_interior` | Interior partition wall | 48 | 2.00 x 3.00 x 0.15 |
| `corner_pillar` | Corner pillar with slab bands | 68 | 0.40 x 3.00 x 0.40 |
| `support_column` | Round support column with neon ring | 196 | 0.56 x 3.00 x 0.56 |

### Floors, roofs and street

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `wall_parapet` | Roof parapet | 48 | 2.00 x 1.08 x 0.29 |
| `floor_concrete` | Concrete floor | 36 | 2.00 x 0.20 x 2.00 |
| `floor_tile` | Checker tile floor | 228 | 2.00 x 0.20 x 2.00 |
| `floor_grate` | See-through metal grate floor | 216 | 2.00 x 0.12 x 2.00 |
| `floor_upper` | Upper floor slab, lit ceiling below | 48 | 2.00 x 0.21 x 2.00 |
| `roof_flat` | Flat roof, tar top, lit ceiling below | 76 | 2.00 x 0.28 x 2.00 |
| `roof_flat_hatch` | Flat roof with an access hatch | 164 | 2.00 x 0.53 x 2.00 |
| `street_asphalt` | Street asphalt with a manhole | 60 | 2.00 x 0.20 x 2.00 |
| `street_asphalt_line` | Street asphalt with a centre dash | 24 | 2.00 x 0.20 x 2.00 |
| `street_sidewalk` | Sidewalk slabs | 84 | 2.00 x 0.20 x 2.00 |
| `street_curb` | Sidewalk with the curb edge | 200 | 2.00 x 0.35 x 2.00 |
| `street_crossing` | Street crossing stripes | 60 | 2.00 x 0.20 x 2.00 |

### Walkways, bridges, stairs, ladders and balconies

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `walkway_straight` | Walkway along a wall, 1 m deep | 288 | 2.00 x 2.00 x 1.00 |
| `walkway_opening` | Walkway with a railing gap for a bridge or stair | 324 | 2.00 x 2.00 x 1.00 |
| `walkway_end_left` | Walkway end, railing on the left | 336 | 2.00 x 2.00 x 1.00 |
| `walkway_end_right` | Walkway end, railing on the right | 336 | 2.00 x 2.00 x 1.00 |
| `walkway_bridge` | Bridge, 2 m span, neon under the rails | 412 | 2.00 x 1.37 x 1.24 |
| `walkway_bridge_long` | Bridge, 4 m span with a truss | 736 | 4.00 x 1.95 x 1.24 |
| `stair_external` | External metal stair, one storey along a wall | 480 | 4.00 x 3.92 x 1.04 |
| `ladder` | Wall ladder, one storey (stacks) | 272 | 0.48 x 3.00 x 0.22 |
| `ladder_top` | Ladder top, grab rails over a roof edge | 144 | 0.49 x 1.25 x 0.23 |
| `balcony_parapet` | Balcony with a solid parapet and a plant | 248 | 2.04 x 1.28 x 1.22 |
| `balcony_laundry` | Balcony with railings and hanging laundry | 284 | 2.00 x 2.22 x 1.21 |

### Neon signs

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `sign_vertical` | Vertical blade sign, glowing both sides | 284 | 0.14 x 2.40 x 1.05 |
| `sign_horizontal` | Wide glowing wall sign board | 128 | 1.80 x 0.60 x 0.15 |
| `sign_round` | Round neon ring sign | 392 | 0.94 x 0.94 x 0.22 |
| `sign_arrow` | Neon arrow sign | 60 | 1.60 x 0.70 x 0.17 |
| `sign_screen` | Wall video screen | 104 | 1.70 x 1.00 x 0.13 |
| `neon_strip` | Neon strip light, 2 m | 24 | 2.00 x 0.06 x 0.09 |
| `neon_strip_vertical` | Vertical neon strip, one storey | 24 | 0.06 x 3.00 x 0.09 |
| `sign_rooftop` | Rooftop billboard with a catwalk | 596 | 3.10 x 3.60 x 1.40 |
| `lantern_string` | String of glowing lanterns, 2 m | 492 | 2.04 x 0.46 x 0.22 |

### Rooftop and wall services

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `ac_unit` | Wall AC unit on brackets | 204 | 0.84 x 1.27 x 0.45 |
| `ac_unit_stack` | Two stacked AC units on a rack | 392 | 1.22 x 1.80 x 0.46 |
| `pipe_bundle` | Horizontal pipe bundle, 2 m | 172 | 2.00 x 0.54 x 0.23 |
| `cable_bundle` | Sagging cable bundle, 2 m | 200 | 2.12 x 0.67 x 0.18 |
| `electric_box` | Utility box with conduits and status lights | 132 | 0.64 x 2.85 x 0.26 |
| `wall_lamp` | Caged wall lamp | 80 | 0.32 x 0.30 x 0.50 |
| `satellite_dish` | Satellite dish on a stand | 208 | 0.90 x 1.41 x 0.82 |
| `water_tank` | Rooftop water tank on a stand | 256 | 1.70 x 2.98 x 1.82 |
| `roof_vent` | Rooftop exhaust fan | 152 | 0.90 x 0.95 x 0.90 |
| `antenna_mast` | Antenna mast with a beacon | 200 | 1.81 x 4.24 x 2.10 |

### Street props

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `street_stall` | Noodle stall with canopy, lanterns and stools | 684 | 2.30 x 2.60 x 1.54 |
| `vending_machine` | Glowing vending machine | 284 | 0.90 x 1.90 x 0.82 |
| `street_lamp` | Street lamp on a tall pole | 152 | 0.36 x 4.75 x 1.69 |
| `bollard` | Bollard with a glowing cap | 84 | 0.21 x 0.94 x 0.21 |
| `trash_bags` | Pile of trash bags | 332 | 0.96 x 0.81 x 0.87 |
| `dumpster` | Dumpster with lid and wheels | 276 | 2.00 x 1.35 x 1.10 |
| `crates` | Stacked crates | 168 | 1.45 x 1.00 x 0.81 |
| `jersey_barrier` | Concrete road barrier, 2 m | 116 | 2.00 x 0.82 x 0.60 |
| `planter` | Planter with a neon edge | 176 | 1.20 x 1.02 x 0.60 |
| `info_kiosk` | Street info kiosk with a screen | 124 | 0.60 x 2.00 x 0.40 |

## Licence

Use the pieces in any number of commercial or non commercial projects, with no attribution and no royalty. Do not resell or redistribute the models or textures themselves as assets. See LICENSE.txt.

Made with AI: every mesh was built in Blender by scripts an AI system wrote; the colours were chosen in those scripts. No AI image model was used for this kit.

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
