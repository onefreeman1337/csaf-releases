# Low Poly Cozy Cafe and Bakery Kit - 60+ Modular Pieces, Shopfront and Interior on One Grid, in 3 Colourways — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Low Poly Cozy Cafe and Bakery Kit - 60+ Modular Pieces, Shopfront and Interior on One Grid, in 3 Colourways  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Docs published:** 2026-12-24


---

# Low Poly Cozy Cafe and Bakery Kit

82 modular low poly pieces for a cafe and bakery you can walk into: the street front and the inside on one 2 m grid, in 3 colourways (warm, pastel, evening). Flat colour from ONE shared palette image per colourway, so a whole scene recolours by swapping one texture.

## What is inside

- 82 pieces: 22 structure (walls, shopfront, floors, ceilings, roofs, awning, sign), 3 joints (pillars, column), 6 fixtures, 42 props, 7 wall props, 2 ceiling props.
- Every piece as GLB in each colourway (`models/<id>/<id>_<colourway>.glb`, palette embedded), plus one FBX and one OBJ + MTL per piece that use `textures/palette_warm.png`.
- `textures/`: `palette_<colourway>.png` (256 x 256, colour + alpha for glass) and `palette_<colourway>_emit.png` (the lit cells: lamps; in evening also the windows).
- `godot/demo_<colourway>.tscn`: the demo cafe built from the kit, as an editable Godot 4 scene, one per colourway. `godot/kit_catalogue.json` lists every piece.
- `blender_source/cozy_cafe_kit.blend`: every piece laid out by group, palettes packed.
- Triangles per piece: 12 to 5346 (all pieces together 32238).

## The grid

- Grid 2 m, wall height 3 m, walls 0.2 m thick. Axes below are Godot's (Y up, a piece faces +Z).
- A structure piece has its origin on a grid point at floor level. A wall runs 2 m along +X from its origin and its OUTSIDE faces +Z. A floor, ceiling or roof tile covers 2 x 2 m toward +X and -Z.
- Rotate structure pieces in 90 degree steps about their origin and keep origins on grid points. Ceilings and roofs share the floor origin: place them at the same point as the floor tile below.
- A joint (pillar, column) is centred on its grid point: put one on each outside corner to close the join.
- `stairs_straight` runs 4 m along +X from its origin and rises one storey (3 m); its wall side is on the origin line and it is about 1 m deep toward -Z, the inside of a wall placed at the same origin. Cut a ceiling opening above it for a second floor.
- A prop has its origin at its floor centre. A wall prop has its back on its origin plane (place it against a wall face at any height). A ceiling prop has its top at its origin (place it at the ceiling, y = 3).
- Doors are separate nodes inside the wall piece GLB (`<piece>_door`), with their pivot on the hinge: rotate that node about Y to open them.
- Glass faces use a second, alpha blended material that reads the palette alpha.

## Colourways

- `warm`, `pastel`, `evening`. In Godot use the GLB of the colourway you want, or keep one set and swap the albedo texture of material `kit_palette` (and `kit_glass`) for another `palette_<colourway>.png`. The evening palette makes the shop windows glow through the emission map.

## Engine notes

- **Godot 4**: copy `models/`, `textures/` and `godot/` into your project root, open `godot/demo_warm.tscn`. The GLBs import with their materials. Godot also imports the FBX and OBJ files beside them, and those need `textures/` (or delete them if you only use the GLBs).
- **Unity 6**: drag the GLB files in with a glTF importer package, or use the FBX files with `textures/` copied beside the `models` folder (the FBX files look for `../../textures/`). Set the glass material to Transparent.
- **Unreal 5**: import the GLB or FBX files; set the glass material blend mode to Translucent.
- Every texture is a flat colour cell, so any filter mode works; nearest is set in the files.

## Pieces

### Walls and joints

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `wall_brick` | Brick wall, plaster inside | 72 | 2.00 x 3.00 x 0.27 |
| `wall_brick_window` | Brick wall with window | 412 | 2.00 x 3.00 x 0.36 |
| `wall_brick_door` | Brick wall with side door (opening door) | 640 | 2.00 x 3.00 x 0.35 |
| `wall_plaster` | Interior wall, plaster | 72 | 2.00 x 3.00 x 0.26 |
| `wall_wainscot` | Interior wall, wood wainscot | 216 | 2.00 x 3.00 x 0.29 |
| `wall_plaster_doorway` | Interior wall with open doorway | 216 | 2.00 x 3.00 x 0.26 |
| `wall_kitchen_hatch` | Interior wall with serving hatch | 260 | 2.00 x 3.00 x 0.48 |
| `wall_kitchen_tiled` | Interior wall, kitchen tiles one side | 168 | 2.00 x 3.00 x 0.27 |
| `wall_half` | Half wall divider | 48 | 2.00 x 1.06 x 0.26 |
| `pillar_brick` | Brick corner pillar | 100 | 0.38 x 3.00 x 0.38 |
| `pillar_plaster` | Plaster corner pillar | 100 | 0.34 x 3.00 x 0.34 |
| `column_round` | Round column | 220 | 0.40 x 3.00 x 0.40 |

### Shopfront

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `wall_shopfront_window` | Shopfront display window | 360 | 2.00 x 3.00 x 0.71 |
| `wall_shopfront_door` | Shopfront with glazed door (opening door) | 784 | 2.00 x 3.00 x 0.35 |
| `fascia_sign` | Shop fascia sign board | 92 | 2.00 x 0.68 x 0.19 |
| `awning_striped` | Striped awning | 324 | 2.00 x 0.79 x 1.26 |

### Floors, ceilings and roofs

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `floor_planks` | Floor, wood planks | 352 | 2.00 x 0.06 x 2.00 |
| `floor_checker` | Floor, checker tiles | 704 | 2.00 x 0.04 x 2.00 |
| `floor_pavement` | Pavement slabs | 188 | 2.00 x 0.12 x 2.00 |
| `street_road_kerb` | Road with kerb | 128 | 2.00 x 0.30 x 2.00 |
| `stairs_straight` | Straight stair, one storey (2 cells) | 456 | 4.00 x 3.94 x 1.03 |
| `ceiling_plain` | Ceiling slab | 12 | 2.00 x 0.12 x 2.00 |
| `ceiling_beamed` | Ceiling with wood beam | 56 | 2.00 x 0.28 x 2.00 |
| `roof_flat` | Flat roof, plaster underside | 24 | 2.00 x 0.18 x 2.00 |
| `roof_parapet` | Flat roof with front parapet | 48 | 2.00 x 0.62 x 2.15 |

### Fixtures

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `counter_straight` | Service counter, 2 m | 212 | 2.00 x 0.97 x 0.79 |
| `counter_short` | Service counter, 1 m | 168 | 1.00 x 0.97 x 0.79 |
| `display_case` | Pastry display case, 2 m | 5346 | 2.00 x 1.40 x 0.79 |
| `booth_seat` | Booth seat, 2 m | 280 | 2.00 x 1.22 x 0.66 |
| `booth_table` | Booth table | 144 | 1.20 x 0.76 x 0.70 |
| `bread_oven` | Bread oven, brick dome | 492 | 1.50 x 2.18 x 1.51 |
| `shelf_bread_wall` | Bread shelf, wall unit | 2388 | 1.24 x 1.96 x 0.42 |
| `shelf_floating` | Floating shelves with mugs and jars | 1104 | 1.20 x 0.82 x 0.25 |
| `menu_board_wall` | Chalk menu board | 360 | 1.60 x 1.00 x 0.06 |
| `kitchen_worktable` | Steel worktable with dough | 344 | 1.40 x 1.01 x 0.70 |
| `cooling_rack` | Bakery cooling rack trolley | 2832 | 0.64 x 1.70 x 0.56 |

### Furniture

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `table_round_wood` | Cafe table, round | 132 | 0.76 x 0.76 x 0.74 |
| `table_square` | Cafe table, square | 104 | 0.70 x 0.76 x 0.70 |
| `chair_cafe` | Cafe chair, wood | 172 | 0.42 x 0.92 x 0.42 |
| `stool_bar` | Bar stool | 264 | 0.35 x 0.80 x 0.35 |

### Counter equipment

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `espresso_machine` | Espresso machine | 304 | 0.72 x 0.52 x 0.65 |
| `coffee_grinder` | Coffee grinder | 260 | 0.23 x 0.58 x 0.24 |
| `cash_register` | Vintage cash register | 304 | 0.40 x 0.33 x 0.41 |

### Lights

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `pendant_lamp` | Pendant lamp | 164 | 0.39 x 0.88 x 0.39 |
| `string_lights` | String lights, 2 m | 652 | 2.02 x 0.43 x 0.07 |

### Decor

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `potted_plant_tall` | Tall potted plant | 570 | 0.63 x 1.40 x 0.63 |
| `coat_rack` | Coat rack | 284 | 0.44 x 1.84 x 0.43 |
| `wall_clock` | Wall clock | 228 | 0.39 x 0.39 x 0.07 |
| `picture_frame` | Framed picture | 124 | 0.60 x 0.45 x 0.05 |
| `rug_runner` | Rug | 116 | 1.60 x 0.02 x 1.00 |

### Street and terrace

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `a_board` | A-board sign | 168 | 0.62 x 0.99 x 0.47 |
| `bistro_table_marble` | Bistro table, marble top | 168 | 0.66 x 0.75 x 0.64 |
| `bistro_chair_metal` | Bistro chair, metal and slats | 140 | 0.45 x 0.90 x 0.48 |
| `parasol` | Patio parasol | 240 | 2.25 x 2.48 x 2.25 |
| `planter_box_shrub` | Planter box with shrubs | 508 | 1.04 x 0.83 x 0.44 |
| `flower_pot_round` | Round flower pot | 380 | 0.53 x 0.84 x 0.50 |
| `street_lamp` | Street lamp | 240 | 0.30 x 3.60 x 0.30 |
| `bench_street` | Street bench | 220 | 1.60 x 0.89 x 0.53 |
| `trash_bin` | Street bin | 216 | 0.52 x 1.00 x 0.49 |
| `blade_sign` | Hanging blade sign | 204 | 0.10 x 0.52 x 0.75 |
| `window_box_flowers` | Window box with flowers | 588 | 1.00 x 0.41 x 0.22 |
| `milk_crate_bottles` | Milk crate with bottles | 344 | 0.40 x 0.39 x 0.41 |

### Tableware and bakes

| id | name | tris | size x, y, z (m) |
| --- | --- | --- | --- |
| `coffee_cup_saucer` | Coffee cup and saucer | 260 | 0.15 x 0.08 x 0.14 |
| `coffee_mug` | Coffee mug | 252 | 0.14 x 0.11 x 0.09 |
| `takeaway_cup` | Takeaway cup | 144 | 0.10 x 0.17 x 0.09 |
| `croissant` | Croissant | 180 | 0.16 x 0.07 x 0.11 |
| `loaf_boule` | Round loaf | 88 | 0.20 x 0.13 x 0.20 |
| `baguette` | Baguette | 204 | 0.66 x 0.09 x 0.08 |
| `loaf_tin` | Tin loaf | 124 | 0.24 x 0.14 x 0.13 |
| `cupcake` | Cupcake | 186 | 0.10 x 0.16 x 0.10 |
| `donut` | Iced doughnut | 384 | 0.17 x 0.05 x 0.17 |
| `layer_cake` | Layer cake | 532 | 0.30 x 0.16 x 0.29 |
| `fruit_tart` | Fruit tart | 376 | 0.20 x 0.07 x 0.20 |
| `cake_stand_dome` | Cake stand with glass dome | 368 | 0.32 x 0.46 x 0.31 |
| `tray_pastries` | Tray of croissants | 1140 | 0.40 x 0.06 x 0.28 |
| `milk_jug` | Milk jug | 112 | 0.14 x 0.13 x 0.09 |
| `teapot` | Teapot | 268 | 0.26 x 0.16 x 0.15 |
| `cookie_jar` | Cookie jar | 304 | 0.15 x 0.26 x 0.15 |
| `tip_jar` | Tip jar | 188 | 0.11 x 0.13 x 0.11 |
| `sugar_dispenser` | Sugar dispenser | 104 | 0.07 x 0.13 x 0.07 |
| `napkin_holder` | Napkin holder | 48 | 0.16 x 0.12 x 0.10 |
| `flour_sack` | Flour sack | 160 | 0.40 x 0.63 x 0.27 |

## Licence

Use the pieces in any number of commercial or non commercial projects, with no attribution and no royalty. Do not resell or redistribute the models or textures themselves as assets. See LICENSE.txt.

Made with AI: every mesh was built in Blender by scripts an AI system wrote; the colours were chosen in those scripts. No AI image model was used for this kit.

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
