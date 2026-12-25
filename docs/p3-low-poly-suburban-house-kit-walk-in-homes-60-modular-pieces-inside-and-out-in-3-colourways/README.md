# Low Poly Suburban House Kit: 90 Modular Pieces, Inside and Out — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Low Poly Suburban House Kit: 90 Modular Pieces, Inside and Out  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Docs published:** 2026-12-25


---

# Low Poly Suburban House Kit

90 modular low poly pieces for suburban homes you can walk into: siding and brick outside, painted rooms inside, one and two storeys with gable and hip roofs, the porch, the garage and the yard, on one 2 m grid, in 3 colourways (blue, sage, cream). Flat colour from ONE shared palette image per colourway, so a whole scene recolours by swapping one texture.

## What is inside

- 90 pieces: 37 structure (walls with doors and windows, gables, floors, upper floors with the ceiling below, the stair well, the stair, fences, lawn, driveway, path and sidewalk tiles), 4 joints (outside corner board, interior post, porch post, fence post), 6 roof pieces (gable slopes, hip corners, porch roof), 18 fixtures, 20 props, 4 wall props, 1 ceiling prop.
- Every piece as GLB in each colourway (`models/<id>/<id>_<colourway>.glb`, palette embedded), plus one FBX and one OBJ + MTL per piece that use `textures/palette_blue.png`.
- `textures/`: `palette_<colourway>.png` (256 x 256, colour + alpha for glass) and `palette_<colourway>_emit.png` (the lit cells: lamp bulbs and the fireplace embers, in every colourway).
- `godot/demo_<colourway>.tscn`: the demo street of two houses built from the kit, as an editable Godot 4 scene, one per colourway. `godot/kit_catalogue.json` lists every piece.
- `blender_source/suburban_house_kit.blend`: every piece laid out by group, palettes packed.
- Triangles per piece: 12 to 1272 (all pieces together 29972).

## The grid

- Grid 2 m, wall height 3 m, walls 0.2 m thick. Axes below are Godot's (Y up, a piece faces +Z).
- A structure piece has its origin on a grid point at floor level. A wall runs 2 m along +X from its origin and its OUTSIDE faces +Z. A floor, ceiling or roof tile covers 2 x 2 m toward +X and -Z.
- Rotate structure pieces in 90 degree steps about their origin and keep origins on grid points. Ceilings and roofs share the floor origin: place them at the same point as the floor tile below.
- A joint is centred on its grid point: `corner_board` on each outside corner of the house, `post_interior` where interior walls meet, `porch_post` under the porch roof, `fence_post` between fence runs.
- `stairs_straight` runs 4 m along +X from its origin and rises one storey (3 m); its wall side is on the origin line and it is about 1 m deep toward -Z, the inside of a wall placed at the same origin. Over it, the two stair well tiles replace the upper floor tiles (below).
- A prop has its origin at its floor centre. A wall prop has its back on its origin plane (place it against a wall face at any height). A ceiling prop has its top at its origin (place it at the ceiling, y = 3).
- Doors are separate nodes inside the wall piece GLB (`<piece>_door`), with their pivot on the hinge: rotate that node about Y to open them.
- Exterior walls are 0.2 m thick on their grid line; interior walls are 0.12 m. A second storey is the same wall pieces at y = 3. Put a `floor_upper_*` tile at y = 3 over each ground floor cell: its top is the upstairs floor and its underside (0.2 m deep) is the ceiling below. `ceiling_plain` closes the top storey.
- Put `corner_board` on every outside corner, turned so its open corner points into the house (rotation 0 = the front left corner, then 90 degree steps). Put `post_interior` where two interior walls meet in an L.
- Roof pieces start at the top of the walls (y = 3 or 6) on the EAVE wall line and rise toward the ridge at 0.55 m per metre; eaves overhang 0.45 m. A house 8 m deep takes `roof_slope_eave` + `roof_slope_ridge` on each side (the back side is the same pieces turned 180 degrees); a 4 m deep wing takes `roof_slope_short`.
- Gables close the side walls under a gable roof: from the front corner to the ridge use the `_low_` then `_high_` cell, `rise` or `fall` by the direction the roof climbs along the wall (an 8 m side is low, high, high, low). A hip roof needs no gables: `roof_hip_corner_eave` on each corner, `roof_hip_corner_ridge` on the cell inside it, eave slopes between.
- `roof_porch` starts on the porch post line and rises to the house wall 2 m behind it; `porch_post` stands on the post line under it.
- Fixtures and wall props have their BACK on their origin plane and face +Z: rotate them so they face into the room and set the origin on the wall face (0.1 m in from an exterior wall line, 0.06 m from an interior one).
- The two stair well tiles go over `stairs_straight` with the same origin and rotation: `floor_upper_stairwell_end` over the first cell (the low end), `floor_upper_stairwell` over the second.
- Glass faces use a second, alpha blended material that reads the palette alpha.

## Colourways

- `blue`, `sage`, `cream`. In Godot use the GLB of the colourway you want, or keep one set and swap the albedo texture of material `kit_palette` (and `kit_glass`) for another `palette_<colourway>.png`. Lamps and the fireplace embers glow through the emission map in every colourway.

## Engine notes

- **Godot 4**: copy `models/`, `textures/` and `godot/` into your project root, open `godot/demo_blue.tscn`. The GLBs import with their materials. Godot also imports the FBX and OBJ files beside them, and those need `textures/` (or delete them if you only use the GLBs). The demo scenes are lit for the Forward+ renderer. Under the Compatibility renderer (web and mobile) the same light reads brighter and the near white pieces (cabinets, appliances, the garage door) wash out toward white: lower the DirectionalLight3D energy and the WorldEnvironment ambient energy for that renderer.
- **Unity 6**: drag the GLB files in with a glTF importer package, or use the FBX files with `textures/` copied beside the `models` folder (the FBX files look for `../../textures/`). Set the glass material to Transparent.
- **Unreal 5**: import the GLB or FBX files; set the glass material blend mode to Translucent.
- Every texture is a flat colour cell, so any filter mode works; nearest is set in the files.

## Pieces

### Walls, doors, windows and joints

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `wall_siding` | Siding wall, painted inside | 216 | 2.00 x 3.00 x 0.24 |
| `wall_siding_window` | Siding wall, window with shutters | 824 | 2.00 x 3.00 x 0.33 |
| `wall_siding_window_wide` | Siding wall, wide picture window | 632 | 2.00 x 3.00 x 0.33 |
| `wall_siding_window_small` | Siding wall, small high window | 560 | 2.00 x 3.00 x 0.33 |
| `wall_siding_door_front` | Siding wall, front door with fanlight (opening door) | 960 | 2.00 x 3.00 x 0.42 |
| `wall_siding_door_back` | Siding wall, half glazed back door (opening door) | 928 | 2.00 x 3.00 x 0.42 |
| `wall_brick` | Brick wall, painted inside | 720 | 2.00 x 3.00 x 0.24 |
| `wall_brick_window` | Brick wall, window with shutters | 1208 | 2.00 x 3.00 x 0.33 |
| `wall_brick_window_wide` | Brick wall, wide picture window | 908 | 2.00 x 3.00 x 0.33 |
| `wall_brick_door_front` | Brick wall, front door with fanlight (opening door) | 1272 | 2.00 x 3.00 x 0.42 |
| `wall_garage_door` | Siding wall with garage door (4 m) | 804 | 4.00 x 3.00 x 0.44 |
| `wall_interior` | Interior wall | 72 | 2.00 x 3.00 x 0.16 |
| `wall_interior_door` | Interior wall with door (opening door) | 452 | 2.00 x 3.00 x 0.18 |
| `wall_interior_opening` | Interior wall, wide opening | 252 | 2.00 x 3.00 x 0.16 |
| `wall_interior_tiled` | Interior wall, bathroom tiles one side | 660 | 2.00 x 3.00 x 0.17 |
| `corner_board` | Outside corner board (L) | 36 | 0.30 x 3.00 x 0.30 |
| `post_interior` | Interior corner post | 36 | 0.16 x 3.00 x 0.16 |

### Gables, roofs and porch

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `gable_low_rise` | Gable infill, lower cell, rising to +X | 132 | 2.00 x 1.33 x 0.25 |
| `gable_low_fall` | Gable infill, lower cell, falling to +X | 132 | 2.00 x 1.33 x 0.25 |
| `gable_high_rise` | Gable infill, upper cell, rising to +X | 132 | 2.00 x 2.44 x 0.25 |
| `gable_high_fall` | Gable infill, upper cell, falling to +X | 132 | 2.00 x 2.44 x 0.25 |
| `roof_slope_eave` | Roof slope, eave cell (with gutter) | 136 | 2.00 x 1.57 x 2.61 |
| `roof_slope_ridge` | Roof slope, ridge cell (half ridge cap) | 84 | 2.00 x 1.39 x 2.00 |
| `roof_slope_short` | Roof slope, single cell eave to ridge | 148 | 2.00 x 1.72 x 2.61 |
| `roof_hip_corner_eave` | Hip roof corner, eave cell | 280 | 2.61 x 1.64 x 2.61 |
| `roof_hip_corner_ridge` | Hip roof corner, ridge cell | 152 | 2.00 x 1.31 x 2.00 |
| `roof_porch` | Porch roof (lean-to cell) | 140 | 2.00 x 0.82 x 2.33 |
| `porch_post` | Porch post | 144 | 0.20 x 2.16 x 0.20 |
| `chimney` | Chimney stack (sits on a ridge) | 180 | 0.94 x 1.92 x 0.74 |

### Floors, ceilings and the stair

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `floor_wood` | Floor, wood planks | 352 | 2.00 x 0.05 x 2.00 |
| `floor_tile` | Floor, checker tiles | 704 | 2.00 x 0.05 x 2.00 |
| `floor_carpet` | Floor, carpet | 44 | 2.00 x 0.05 x 2.00 |
| `floor_garage` | Floor, garage concrete | 48 | 2.00 x 0.06 x 2.00 |
| `floor_porch` | Porch deck | 452 | 2.00 x 0.16 x 2.00 |
| `floor_upper_wood` | Upper floor, planks (ceiling below) | 364 | 2.00 x 0.20 x 2.00 |
| `floor_upper_carpet` | Upper floor, carpet (ceiling below) | 56 | 2.00 x 0.20 x 2.00 |
| `floor_upper_tile` | Upper floor, tiles (ceiling below) | 716 | 2.00 x 0.20 x 2.00 |
| `floor_upper_stairwell` | Upper floor, stair well side (rail) | 436 | 2.00 x 1.16 x 2.00 |
| `floor_upper_stairwell_end` | Upper floor, stair well end (rail on two sides) | 576 | 2.00 x 1.16 x 2.00 |
| `ceiling_plain` | Ceiling slab (top storey) | 12 | 2.00 x 0.20 x 2.00 |
| `stairs_straight` | Straight stair, one storey (2 cells) | 756 | 4.00 x 3.95 x 1.03 |

### Kitchen

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `kitchen_base_cabinets` | Kitchen base cabinets, 1 m | 292 | 1.02 x 0.92 x 0.65 |
| `kitchen_sink_cabinet` | Kitchen sink cabinet, 1 m | 400 | 1.02 x 1.22 x 0.65 |
| `kitchen_stove` | Kitchen stove and oven | 392 | 0.76 x 1.12 x 0.67 |
| `kitchen_fridge` | Fridge freezer | 168 | 0.80 x 1.85 x 0.75 |
| `kitchen_wall_cabinets` | Kitchen wall cabinets, 1 m | 136 | 1.02 x 0.75 x 0.39 |

### Bathroom

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `bathtub` | Bathtub | 148 | 1.72 x 0.85 x 0.77 |
| `toilet` | Toilet | 224 | 0.38 x 0.78 x 0.67 |
| `vanity_sink` | Vanity unit with basin | 232 | 0.84 x 1.00 x 0.54 |
| `bathroom_mirror` | Bathroom mirror cabinet | 112 | 0.70 x 0.78 x 0.14 |

### Living and dining

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `fireplace` | Fireplace with mantel | 496 | 1.90 x 1.43 x 0.70 |
| `sofa` | Sofa, three seat | 476 | 2.00 x 0.92 x 0.90 |
| `armchair` | Armchair | 300 | 0.90 x 0.95 x 0.85 |
| `coffee_table` | Coffee table | 112 | 1.10 x 0.53 x 0.60 |
| `tv_unit` | TV unit with television | 256 | 1.60 x 1.33 x 0.42 |
| `bookshelf` | Bookshelf with books | 852 | 1.00 x 2.00 x 0.32 |
| `dining_table` | Dining table | 308 | 1.60 x 0.92 x 0.90 |
| `dining_chair` | Dining chair | 176 | 0.42 x 0.95 x 0.42 |
| `floor_lamp` | Floor lamp | 148 | 0.42 x 1.68 x 0.42 |
| `table_lamp` | Table lamp | 112 | 0.27 x 0.42 x 0.27 |
| `ceiling_light` | Ceiling light | 200 | 0.40 x 0.18 x 0.40 |
| `rug` | Rug | 36 | 2.00 x 0.02 x 1.40 |
| `potted_plant` | Potted plant | 352 | 0.50 x 0.94 x 0.43 |
| `picture_frame` | Picture frame | 96 | 0.80 x 0.55 x 0.06 |

### Bedroom and study

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `bed_double` | Double bed | 408 | 1.72 x 1.10 x 2.12 |
| `nightstand` | Nightstand | 216 | 0.50 x 0.58 x 0.43 |
| `dresser` | Dresser with mirror | 328 | 1.24 x 1.55 x 0.52 |
| `wardrobe` | Wardrobe | 212 | 1.14 x 2.10 x 0.64 |
| `desk` | Desk with lamp and laptop | 240 | 1.20 x 1.13 x 0.60 |

### Garage and laundry

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `workbench` | Garage workbench with pegboard | 620 | 1.60 x 1.80 x 0.62 |
| `garage_shelves` | Garage shelving with boxes | 636 | 1.24 x 1.86 x 0.44 |
| `washing_machine` | Washing machine | 188 | 0.60 x 0.85 x 0.63 |

### Yard and street

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `fence_picket` | Picket fence, 2 m | 232 | 2.00 x 0.94 x 0.05 |
| `fence_picket_gate` | Picket fence gate, 2 m (opening door) | 336 | 2.00 x 1.20 x 0.12 |
| `fence_post` | Fence post | 120 | 0.13 x 1.29 x 0.13 |
| `floor_lawn` | Lawn tile | 72 | 2.00 x 0.09 x 2.00 |
| `floor_driveway` | Driveway, concrete | 48 | 2.00 x 0.06 x 2.00 |
| `floor_path` | Garden path, stepping slabs | 364 | 2.00 x 0.07 x 2.00 |
| `street_sidewalk` | Sidewalk with kerb | 232 | 2.00 x 0.16 x 2.00 |
| `mailbox` | Mailbox on post | 128 | 0.24 x 1.36 x 0.50 |
| `wheelie_bin` | Wheelie bin | 140 | 0.62 x 1.05 x 0.83 |
| `tree_round` | Round tree | 418 | 2.45 x 4.00 x 2.05 |
| `tree_conifer` | Conifer tree | 136 | 1.90 x 3.50 x 1.81 |
| `shrub` | Shrub | 326 | 1.10 x 0.77 x 0.87 |
| `hedge` | Hedge, 2 m | 88 | 2.00 x 1.10 x 0.72 |
| `flower_bed` | Flower bed, 2 m | 960 | 2.00 x 0.47 x 0.60 |
| `porch_light` | Porch wall light | 92 | 0.14 x 0.34 x 0.20 |
| `porch_rocking_chair` | Porch rocking chair | 244 | 0.58 x 1.05 x 0.90 |
| `ac_unit` | Air conditioner unit | 260 | 0.84 x 0.77 x 0.84 |
| `doormat` | Doormat | 56 | 0.80 x 0.02 x 0.50 |

## Licence

Use the pieces in any number of commercial or non commercial projects, with no attribution and no royalty. Do not resell or redistribute the models or textures themselves as assets. See LICENSE.txt.

Made with AI: every mesh was built in Blender by scripts an AI system wrote; the colours were chosen in those scripts. No AI image model was used for this kit.

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
