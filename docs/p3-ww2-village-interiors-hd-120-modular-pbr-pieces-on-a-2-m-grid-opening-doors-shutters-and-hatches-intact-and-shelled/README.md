# WW2 Village Interiors HD - 120+ Modular PBR Pieces on a 2 m Grid, Opening Doors, Shutters and Hatches, Intact and Shelled: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** WW2 Village Interiors HD - 120+ Modular PBR Pieces on a 2 m Grid, Opening Doors, Shutters and Hatches, Intact and Shelled  
**Engine:** Godot 4, Unity and Unreal (glTF and FBX)  
**Store page:** https://csaf.itch.io/ww2-village-interiors-hd  
**Docs published:** 2026-12-29


---

# WW2 Village Interiors HD

122 modular pieces for the inside of a 1940s European village house, at the higher-resolution class: baked 2K PBR texture sets (base colour, normal, packed occlusion-roughness-metal) with 1K copies, on a 2 m grid with a 2.8 m storey, in intact and shelled states. Every door, casement, shutter, cupboard, drawer, lid and the cellar hatch is a separate node pivoted on its hinge. A Godot 4 demo house of 8 rooms is built from the kit's own pieces.

## What is inside

- 122 pieces: 35 walls, 6 corner posts, 7 floor and ceiling slabs, 3 beams, 1 stair, 12 opening units (doors, casements, shutters, hatch) and 58 furniture, props and debris pieces. 21 of them are shelled or broken states.
- 48 moving parts, each its own node with its origin on its hinge or slide line.
- Every piece as glTF 2.0 (`models/<piece>.gltf` + `.bin`), all pieces sharing ONE texture folder (`models/textures/`), and as FBX (`fbx/<piece>.fbx`, the same textures by relative path). FBX has no slot for a packed occlusion, roughness and metal map, so each FBX links its base colour and normal maps only: plug the matching `_orm` map into your material yourself (the glTF files carry all three).
- 29 texture sets at 2048 x 2048 (87 PNG files) and the same sets at 1024 x 1024 in `models/textures_1k/`.
- 21 LOD1 meshes for the pieces over 3000 triangles (`models/lod/<piece>_lod1.gltf`, the same textures).
- `godot/demo_house.tscn`: the demo house (parlour, kitchen, bedroom, cellar, field command post in a shelled room, shelled room, aftermath and extras, bare room).
- `blender_source/ww2_village_interiors_hd.blend`: every piece laid out by group, textures linked by relative path.
- Triangles per piece: 12 to 27804 (all pieces together 208515); the full list is below.

## The grid

Axes are glTF and Godot axes: Y up, and the ROOM side of a wall faces +Z.

- Grid 2 m. Storey 2.8 m floor to floor. Walls 0.3 m thick, centred on the grid line. Slabs 0.25 m thick, their top at the origin.
- A wall piece has its origin at floor level, in the middle of its 2 m run. Place walls on grid lines, rotated in 90 degree steps. The 1 m `_plain1` walls run from x = -1 to x = 0: placed at a 2 m wall's origin they fill that run's -X half, and moved 1 m along the wall they fill the other half.
- A slab (floor and ceiling in one) covers 2 x 2 m centred on its origin in X and Z, with its top surface at the origin. Place one at the floor of each storey (y = 0, y = 2.8, ...); its underside is the ceiling of the room below. `slab_planks_half` covers 2 x 1 m, from z = 0 to z = 1.
- Corner posts (`post_*`) are centred on a grid point: one on each corner closes the join of two walls.
- An opening unit sits at the SAME origin and rotation as the wall it fits: doors fit the `_door` walls (opening 0.9 x 2.1 m), casements and shutters fit the `_window` walls (opening 1.0 x 1.2 m on a 0.9 m sill). The cellar hatch fits `slab_flags_hatchwell`.
- A prop has its origin at its floor centre. A wall-standing prop (range, dresser, sink, shelf, mirror, peg rail, clock, picture) has its origin at its back bottom centre and faces +Z: place it on a wall's room face (0.15 m from the grid line).

## Opening parts

Each moving part is a direct child of the piece's root node, named `<piece>_leaf`, `_leaf_l`, `_leaf_r`, `_door_r`, `_drawer_2`, `_lid` and so on (the table below lists them). Rotate a leaf about its own Y axis to open it (a hatch and a lid about X); slide a drawer along its own Z. In Godot: `$Door/door_interior_green/door_interior_green_leaf.rotate_object_local(Vector3.UP, deg_to_rad(-75))`. The closed leaves keep a clearance to their frames (10 mm at a door's sides).

## Textures

- Each material is three PNG files: `*_basecolor.png` (sRGB), `*_normal.png` (OpenGL convention, green up, as Godot and Blender expect; flip green for DirectX tools) and `*_orm.png` (R occlusion, G roughness, B metal: the glTF and Unreal packing).
- The wall faces are whole 2 x 2.8 m sheets, not a repeat: damp and a salt line at the foot, grime at the skirting, soot under the ceiling, plaster fallen to the brick, and on the shelled sheets shrapnel pocks and blast scorch where a shell would leave them.
- For 1K: copy the files of `models/textures_1k/` over `models/textures/` (same names).

## Godot 4

1. Copy `models/` and `godot/` into your project root (they must be `res://models` and `res://godot`).
2. Let Godot import, then open `godot/demo_house.tscn` and run it: keys 1 to 8 (or Left and Right) move between the rooms.
3. Drag any `models/<piece>.gltf` into a scene. Godot also builds its own LODs at import; `models/lod/` is for engines that do not.

## Unity 6

Import `fbx/` together with `models/textures/` (keep the two folders side by side as shipped, the FBX files find their textures at `../models/textures/`), or import the glTF files with a glTF importer. Unity does not read the `_orm` packing directly: URP's Lit takes metal in R and smoothness in A of its metallic map with occlusion in its own slot, and HDRP's mask map is R metal, G occlusion, B detail mask, A smoothness. Repack the `_orm` maps for the pipeline you use (smoothness = 1 - roughness).

## Unreal Engine 5

Import the glTF files (Interchange) or the FBX files. The `_orm` maps already use Unreal's packing (R occlusion, G roughness, B metal); set them to linear (sRGB off).

## Blender

Open `blender_source/ww2_village_interiors_hd.blend`, or import any glTF or FBX.

## Every piece

### Walls and posts

| piece | triangles | size m (x, y up, z) | moving parts |
| --- | --- | --- | --- |
| `wall_ext_door` | 244 | 2.00 x 2.80 x 0.32 |  |
| `wall_ext_plain` | 56 | 2.00 x 2.80 x 0.32 |  |
| `wall_ext_plain1` | 56 | 1.00 x 2.80 x 0.32 |  |
| `wall_ext_window` | 172 | 2.00 x 2.80 x 0.32 |  |
| `wall_limewash_door` | 244 | 2.00 x 2.80 x 0.32 |  |
| `wall_limewash_plain` | 56 | 2.00 x 2.80 x 0.32 |  |
| `wall_limewash_plain1` | 56 | 1.00 x 2.80 x 0.32 |  |
| `wall_limewash_shelled_broken` | 868 | 2.00 x 2.17 x 0.30 |  |
| `wall_limewash_shelled_doorshelled` | 3940 (LOD1 1773) | 2.00 x 2.80 x 0.32 |  |
| `wall_limewash_shelled_hole` | 1852 | 2.00 x 2.80 x 0.32 |  |
| `wall_limewash_shelled_plain` | 56 | 2.00 x 2.80 x 0.32 |  |
| `wall_limewash_shelled_window` | 172 | 2.00 x 2.80 x 0.32 |  |
| `wall_limewash_window` | 172 | 2.00 x 2.80 x 0.32 |  |
| `wall_plaster_door` | 244 | 2.00 x 2.80 x 0.32 |  |
| `wall_plaster_plain` | 56 | 2.00 x 2.80 x 0.32 |  |
| `wall_plaster_plain1` | 56 | 1.00 x 2.80 x 0.32 |  |
| `wall_plaster_shelled_broken` | 812 | 2.00 x 2.25 x 0.30 |  |
| `wall_plaster_shelled_doorshelled` | 3940 (LOD1 1773) | 2.00 x 2.80 x 0.32 |  |
| `wall_plaster_shelled_hole` | 1760 | 2.00 x 2.80 x 0.32 |  |
| `wall_plaster_shelled_plain` | 56 | 2.00 x 2.80 x 0.32 |  |
| `wall_plaster_shelled_window` | 172 | 2.00 x 2.80 x 0.32 |  |
| `wall_plaster_window` | 172 | 2.00 x 2.80 x 0.32 |  |
| `wall_plasterc_door` | 244 | 2.00 x 2.80 x 0.32 |  |
| `wall_plasterc_plain` | 56 | 2.00 x 2.80 x 0.32 |  |
| `wall_plasterc_plain1` | 56 | 1.00 x 2.80 x 0.32 |  |
| `wall_plasterc_window` | 172 | 2.00 x 2.80 x 0.32 |  |
| `wall_stone_door` | 92 | 2.00 x 2.80 x 0.30 |  |
| `wall_stone_plain` | 12 | 2.00 x 2.80 x 0.30 |  |
| `wall_stone_plain1` | 12 | 1.00 x 2.80 x 0.30 |  |
| `wall_stone_shelled_broken` | 252 | 2.00 x 2.00 x 0.30 |  |
| `wall_stone_shelled_doorshelled` | 1452 | 2.00 x 2.80 x 0.30 |  |
| `wall_stone_shelled_hole` | 576 | 2.00 x 2.80 x 0.30 |  |
| `wall_stone_shelled_plain` | 12 | 2.00 x 2.80 x 0.30 |  |
| `wall_stone_shelled_window` | 128 | 2.00 x 2.80 x 0.30 |  |
| `wall_stone_window` | 128 | 2.00 x 2.80 x 0.30 |  |
| `post_ext` | 44 | 0.30 x 2.80 x 0.30 |  |
| `post_limewash` | 44 | 0.30 x 2.80 x 0.30 |  |
| `post_plaster` | 44 | 0.30 x 2.80 x 0.30 |  |
| `post_plasterc` | 44 | 0.30 x 2.80 x 0.30 |  |
| `post_stone` | 44 | 0.30 x 2.80 x 0.30 |  |
| `post_timber` | 324 | 0.32 x 2.13 x 0.20 |  |

### Slabs, beams and stair

| piece | triangles | size m (x, y up, z) | moving parts |
| --- | --- | --- | --- |
| `slab_flags` | 12 | 2.00 x 0.25 x 2.00 |  |
| `slab_flags_hatchwell` | 128 | 2.00 x 0.25 x 2.00 |  |
| `slab_planks` | 12 | 2.00 x 0.25 x 2.00 |  |
| `slab_planks_half` | 12 | 2.00 x 0.25 x 1.00 |  |
| `slab_planks_joists` | 188 | 2.00 x 0.43 x 2.00 |  |
| `slab_planks_shellhole` | 928 | 2.00 x 0.25 x 2.00 |  |
| `slab_planks_stairwell` | 56 | 2.00 x 0.25 x 2.00 |  |
| `beam_2m` | 108 | 2.00 x 0.24 x 0.20 |  |
| `beam_4m` | 108 | 4.00 x 0.24 x 0.20 |  |
| `beam_broken` | 120 | 1.53 x 0.24 x 0.20 |  |
| `stair_wood` | 3456 (LOD1 1555) | 1.00 x 3.01 x 4.05 |  |

### Opening units

| piece | triangles | size m (x, y up, z) | moving parts |
| --- | --- | --- | --- |
| `door_cellar_oak` | 3000 | 1.04 x 2.17 x 0.32 | `door_cellar_oak_leaf` |
| `door_front_blue` | 3000 | 1.04 x 2.17 x 0.32 | `door_front_blue_leaf` |
| `door_front_green` | 3000 | 1.04 x 2.17 x 0.32 | `door_front_green_leaf` |
| `door_interior_blue` | 3380 (LOD1 1520) | 1.04 x 2.17 x 0.35 | `door_interior_blue_leaf` |
| `door_interior_green` | 3380 (LOD1 1520) | 1.04 x 2.17 x 0.35 | `door_interior_green_leaf` |
| `door_interior_green_shelled` | 3380 (LOD1 1520) | 1.10 x 2.17 x 0.75 | `door_interior_green_shelled_leaf` |
| `hatch_cellar` | 1548 | 0.80 x 0.26 x 0.80 | `hatch_cellar_leaf` |
| `shutters_blue` | 2112 | 1.08 x 1.24 x 0.08 | `shutters_blue_leaf_l`, `shutters_blue_leaf_r` |
| `shutters_green` | 2112 | 1.08 x 1.24 x 0.08 | `shutters_green_leaf_l`, `shutters_green_leaf_r` |
| `window_casement` | 2736 | 1.12 x 1.26 x 0.40 | `window_casement_leaf_l`, `window_casement_leaf_r` |
| `window_casement_blue` | 2736 | 1.12 x 1.26 x 0.40 | `window_casement_blue_leaf_l`, `window_casement_blue_leaf_r` |
| `window_casement_shelled` | 2623 | 1.12 x 1.26 x 0.57 | `window_casement_shelled_leaf_l`, `window_casement_shelled_leaf_r` |

### Furniture, props and debris

| piece | triangles | size m (x, y up, z) | moving parts |
| --- | --- | --- | --- |
| `ammo_crate_long` | 1048 | 0.92 x 0.30 x 0.34 | `ammo_crate_long_lid` |
| `ammo_crate_small` | 1048 | 0.48 x 0.22 x 0.28 | `ammo_crate_small_lid` |
| `armchair` | 772 | 0.78 x 0.98 x 0.80 |  |
| `barrel` | 3120 (LOD1 1404) | 0.55 x 0.80 x 0.55 |  |
| `bed_iron` | 4076 (LOD1 1834) | 1.11 x 1.15 x 2.06 |  |
| `bench_kitchen` | 432 | 1.40 x 0.45 x 0.30 |  |
| `bricks_loose` | 1512 | 1.37 x 0.15 x 1.09 |  |
| `bucket_wood` | 504 | 0.31 x 0.30 x 0.31 |  |
| `candle` | 424 | 0.18 x 0.20 x 0.14 |  |
| `chair_kitchen` | 1188 | 0.42 x 0.92 x 0.42 |  |
| `chair_kitchen_broken` | 1512 | 0.98 x 0.60 x 0.55 |  |
| `chest_drawers` | 3144 (LOD1 1414) | 0.94 x 0.85 x 0.48 | `chest_drawers_drawer_3`, `chest_drawers_drawer_2`, `chest_drawers_drawer_1` |
| `coal_scuttle` | 776 | 0.37 x 0.47 x 0.37 |  |
| `coat_rail` | 876 | 0.90 x 0.11 x 0.09 |  |
| `crate` | 2376 | 0.60 x 0.42 x 0.45 | `crate_lid` |
| `crock_large` | 324 | 0.32 x 0.42 x 0.32 |  |
| `dresser_blue` | 4024 (LOD1 1809) | 1.36 x 2.00 x 0.52 | `dresser_blue_drawer_1`, `dresser_blue_drawer_2`, `dresser_blue_drawer_3`, `dresser_blue_door_l`, `dresser_blue_door_r` |
| `dresser_green` | 4024 (LOD1 1809) | 1.36 x 2.00 x 0.52 | `dresser_green_drawer_1`, `dresser_green_drawer_2`, `dresser_green_drawer_3`, `dresser_green_door_l`, `dresser_green_door_r` |
| `field_chest` | 524 | 0.81 x 0.36 x 0.46 | `field_chest_lid` |
| `field_radio` | 724 | 0.42 x 1.26 x 0.45 |  |
| `field_telephone` | 364 | 0.30 x 0.24 x 0.18 | `field_telephone_crank`, `field_telephone_lid` |
| `fireplace` | 1500 | 1.60 x 1.14 x 0.66 |  |
| `folding_chair` | 1620 | 0.42 x 0.87 x 0.35 |  |
| `helmet` | 788 | 0.30 x 0.17 x 0.34 |  |
| `jerrycan` | 1356 | 0.34 x 0.48 x 0.17 |  |
| `lantern` | 616 | 0.16 x 0.38 x 0.16 |  |
| `log_basket` | 924 | 0.60 x 0.34 x 0.40 |  |
| `map_table` | 996 | 1.80 x 0.77 x 0.90 |  |
| `nightstand` | 1388 | 0.44 x 0.62 x 0.41 | `nightstand_drawer` |
| `oil_lamp` | 480 | 0.14 x 0.46 x 0.14 |  |
| `pendant_bulb` | 612 | 0.34 x 0.74 x 0.34 |  |
| `picture_frame` | 444 | 0.50 x 0.40 x 0.03 |  |
| `planks_splintered` | 180 | 1.19 x 0.16 x 2.27 |  |
| `radio_set` | 492 | 0.50 x 0.38 x 0.29 |  |
| `range_cast_iron` | 3160 (LOD1 1418) | 1.05 x 2.07 x 0.63 | `range_cast_iron_oven_door`, `range_cast_iron_firebox_door` |
| `rubble_pile_a` | 16272 (LOD1 7320) | 1.71 x 0.68 x 1.36 |  |
| `rubble_pile_b` | 27804 (LOD1 12509) | 2.22 x 0.96 x 1.95 |  |
| `rubble_pile_c` | 8256 (LOD1 3714) | 1.06 x 0.37 x 0.90 |  |
| `rug` | 108 | 2.00 x 0.01 x 1.40 |  |
| `sack` | 576 | 0.47 x 0.52 x 0.39 |  |
| `sandbag_corner` | 12192 (LOD1 5485) | 1.17 x 0.57 x 1.17 |  |
| `sandbag_wall` | 9144 (LOD1 4113) | 2.00 x 0.57 x 0.35 |  |
| `shelf_crocks` | 1704 | 1.00 x 0.47 x 0.24 |  |
| `shelving_cellar` | 6372 (LOD1 2866) | 1.20 x 1.80 x 0.40 |  |
| `side_table` | 512 | 0.60 x 0.66 x 0.60 |  |
| `sideboard` | 3160 (LOD1 1421) | 1.44 x 0.88 x 0.49 | `sideboard_drawer_1`, `sideboard_drawer_2`, `sideboard_door_l`, `sideboard_door_r` |
| `sink_stone_pump` | 812 | 0.90 x 1.37 x 0.50 | `sink_stone_pump_pump_handle` |
| `stool` | 228 | 0.34 x 0.38 x 0.32 |  |
| `stretcher` | 704 | 2.20 x 0.15 x 0.60 |  |
| `table_kitchen` | 3312 (LOD1 1489) | 1.60 x 0.76 x 0.80 | `table_kitchen_drawer` |
| `table_kitchen_broken` | 2132 | 1.68 x 0.96 x 1.08 |  |
| `typewriter` | 1808 | 0.46 x 0.37 x 0.35 |  |
| `wall_clock` | 744 | 0.42 x 0.99 x 0.14 | `wall_clock_pendulum` |
| `wall_mirror` | 444 | 0.40 x 0.55 x 0.03 |  |
| `wardrobe` | 1372 | 1.08 x 1.95 x 0.59 | `wardrobe_door_l`, `wardrobe_door_r` |
| `wash_tub` | 656 | 0.66 x 0.30 x 0.63 |  |
| `washstand` | 1452 | 0.80 x 1.08 x 0.45 |  |
| `wine_rack` | 4320 (LOD1 1944) | 1.00 x 1.20 x 0.32 |  |

## Licence

Use the models and textures in any number of commercial and non-commercial projects, no attribution required; do not resell or redistribute the files themselves. The full terms are in LICENSE.txt. Every model was built by code an AI system wrote; the textures combine CC0 photo materials with our own generated wear (NOTICE.txt names each source).

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
