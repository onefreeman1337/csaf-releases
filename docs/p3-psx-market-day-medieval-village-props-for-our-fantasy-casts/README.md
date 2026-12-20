# PSX Market Day — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** PSX Market Day  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/market-day-psx-medieval-village-props  
**Docs published:** 2026-12-20


---

# Market Day - PSX Medieval Village Props

Core Systems Asset Factory · version 1.0.3

Low poly PlayStation 1 style props for a medieval market village: market stalls and their wares, carts, barrels and crates, the
well and the yard, a smithy, the stocks and the square, and a tavern. Every prop has one AI painted texture and a simple collider,
and its lids, doors, gate and stocks boards are separate parts with their pivots on the hinge.

## What is inside

- **70 props** in 7 groups: 10 market stalls, 10 wares, 10 carts and storage, 10 the well and the yard, 10 the smithy yard, 10 the square, 10 the tavern.
- **58 to 424 triangles** per prop, one texture each at 128 or 256 px. Use nearest filtering (no smoothing):
  the square texels are the PS1 look.
- **A simple collider on every prop** (one or more boxes, see below).
- **Formats**: per prop `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; a Blender source for every prop in `blender_source/`.
- **Godot 4**: `shaders/godot_psx.gdshader` (vertex snap, affine texture warp, 15-bit colour, dither, fog) and a showroom scene,
  `godot/showroom.tscn`, that shows every prop under that shader.

## Folders

```
models/<prop id>/   <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
blender_source/     one .blend per prop (kept outside models/ so Godot does not try to import them)
shaders/            godot_psx.gdshader
godot/              showroom.tscn  prop_showroom.gd  catalogue.json
```

Copy `models/` (and `shaders/` + `godot/` for Godot) into your project.

## Size, origin and facing

Real-world scale in metres. Every prop's lowest point is on the floor plane through its origin, and the origin sits under the
middle of the prop's base (a wall-mounted prop keeps its origin under the middle of its back edge). The front faces
**+Z** in Godot and glTF (Godot's model front; a camera looking down -Z sees it), which is **-Y** in Blender.
3 wall-mounted props (`md_tool_board`, `md_hanging_sign`, `md_hearth`) have their back exactly on the plane through
the origin, so a prop placed at a wall's surface sits flush against it. They are modelled from the floor up: raise them to the height
you want.

## The props

### Market stalls (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `md_stall_striped` | Striped awning stall | 132 | 256 px | 2.20 x 1.05 x 2.34 | 1 |
| `md_stall_peaked` | Peaked canvas stall | 144 | 256 px | 2.04 x 0.87 x 2.28 | 1 |
| `md_stall_butcher` | Butcher's stall | 84 | 256 px | 1.96 x 1.00 x 2.27 | 1 |
| `md_stall_fish` | Fishmonger's stall | 94 | 256 px | 1.96 x 0.96 x 2.14 | 1 |
| `md_stall_draper` | Draper's stall | 108 | 256 px | 1.87 x 0.70 x 2.20 | 1 |
| `md_bread_barrow` | Baker's barrow | 276 | 256 px | 2.02 x 0.97 x 0.93 | 1 |
| `md_stall_basket` | Basket weaver's stall | 156 | 256 px | 1.80 x 0.80 x 1.09 | 1 |
| `md_stall_greengrocer` | Greengrocer's table | 216 | 256 px | 1.80 x 0.80 x 1.07 | 1 |
| `md_stall_chandler` | Chandler's booth | 84 | 256 px | 1.70 x 1.54 x 2.50 | 1 |
| `md_stall_herbalist` | Herbalist's stall | 84 | 256 px | 1.70 x 0.77 x 2.04 | 1 |

### Wares (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `md_apple_basket` | Basket of apples | 148 | 128 px | 0.60 x 0.60 x 0.40 | 1 |
| `md_bread_basket` | Basket of bread | 96 | 128 px | 0.68 x 0.36 x 0.26 | 1 |
| `md_fish_crate` | Crate of fish | 72 | 128 px | 0.70 x 0.45 x 0.26 | 1 |
| `md_cheese_stack` | Cheese wheels | 176 | 128 px | 0.62 x 0.62 x 0.40 | 1 |
| `md_cloth_bolts` | Bolts of cloth | 192 | 128 px | 0.90 x 0.70 x 0.48 | 1 |
| `md_jug_group` | Terracotta jugs | 396 | 128 px | 0.79 x 0.34 x 0.60 | 1 |
| `md_balance_scale` | Merchant's scale | 140 | 128 px | 0.92 x 0.30 x 0.88 | 1 |
| `md_pumpkin_pile` | Pile of pumpkins | 400 | 128 px | 0.87 x 0.85 x 0.30 | 1 |
| `md_hamper` | Wicker hamper | 72 | 128 px | 0.64 x 0.44 x 0.39 | 1 |
| `md_spice_sacks` | Spice sacks | 228 | 128 px | 0.90 x 0.40 x 0.33 | 1 |

### Carts and storage (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `md_hand_cart` | Hand cart | 216 | 256 px | 1.95 x 0.97 x 0.80 | 1 |
| `md_ox_cart` | Ox cart | 220 | 256 px | 3.92 x 1.47 x 1.22 | 1 |
| `md_wheelbarrow` | Wheelbarrow | 104 | 128 px | 1.50 x 0.55 x 0.63 | 1 |
| `md_barrel` | Oak barrel | 288 | 128 px | 0.62 x 0.62 x 0.90 | 1 |
| `md_barrel_lying` | Barrel on chocks | 224 | 128 px | 0.90 x 0.60 x 0.63 | 1 |
| `md_crate` | Wooden crate | 72 | 128 px | 0.60 x 0.60 x 0.60 | 1 |
| `md_crate_stack` | Stacked crates | 216 | 128 px | 1.22 x 0.60 x 1.20 | 1 |
| `md_grain_sacks` | Grain sacks | 252 | 128 px | 1.08 x 0.36 x 0.62 | 1 |
| `md_sack_open` | Open grain sack | 108 | 128 px | 0.46 x 0.44 x 0.54 | 1 |
| `md_firewood` | Firewood stack | 168 | 128 px | 0.90 x 0.64 x 0.54 | 1 |

### The well and the yard (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `md_well` | Village well | 112 | 256 px | 1.50 x 1.30 x 2.19 | 1 |
| `md_well_bucket` | Well bucket | 180 | 128 px | 0.39 x 0.35 x 0.43 | 1 |
| `md_water_trough` | Water trough | 96 | 256 px | 1.66 x 0.56 x 0.51 | 1 |
| `md_fence` | Rail fence | 60 | 128 px | 1.90 x 0.10 x 1.10 | 1 |
| `md_wattle_hurdle` | Wattle hurdle | 60 | 128 px | 1.60 x 0.07 x 1.10 | 1 |
| `md_gate` | Field gate | 96 | 256 px | 1.94 x 0.14 x 1.30 | 3 |
| `md_hay_bales` | Hay bales | 104 | 128 px | 1.00 x 1.04 x 1.02 | 1 |
| `md_chicken_coop` | Chicken coop | 96 | 128 px | 1.00 x 1.11 x 1.01 | 1 |
| `md_bee_skeps` | Beehive skeps | 196 | 128 px | 1.20 x 0.40 x 0.84 | 1 |
| `md_scarecrow` | Scarecrow | 196 | 128 px | 1.20 x 0.42 x 1.87 | 1 |

### The smithy yard (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `md_anvil` | Anvil on stump | 148 | 128 px | 0.63 x 0.49 x 0.82 | 1 |
| `md_forge` | Stone forge | 76 | 256 px | 1.40 x 0.90 x 2.80 | 1 |
| `md_bloomery` | Clay bloomery furnace | 132 | 128 px | 0.81 x 0.81 x 1.14 | 1 |
| `md_quench_trough` | Quenching trough | 84 | 128 px | 1.07 x 0.49 x 0.51 | 1 |
| `md_tool_chest` | Smith's tool chest | 96 | 128 px | 0.84 x 0.56 x 0.61 | 1 |
| `md_weapon_rack` | Weapon rack (empty) | 96 | 256 px | 1.52 x 0.60 x 1.40 | 1 |
| `md_tool_board` | Smith's tool board | 72 | 128 px | 1.30 x 0.25 x 1.09 | 1 |
| `md_coal_bin` | Coal bin | 108 | 128 px | 0.81 x 0.61 x 0.69 | 1 |
| `md_smith_bench` | Smith's workbench | 72 | 256 px | 1.60 x 0.60 x 0.90 | 1 |
| `md_iron_stock` | Iron bar stock | 108 | 128 px | 0.80 x 0.50 x 0.22 | 1 |

### The square (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `md_stocks` | Stocks | 58 | 256 px | 1.60 x 0.40 x 1.00 | 1 |
| `md_pillory` | Pillory | 60 | 256 px | 1.20 x 1.50 x 1.83 | 1 |
| `md_signpost` | Crossroads signpost | 92 | 128 px | 1.30 x 0.83 x 2.20 | 1 |
| `md_hanging_sign` | Hanging tavern sign | 60 | 128 px | 0.10 x 0.80 x 0.73 | 1 |
| `md_market_cross` | Market cross | 60 | 256 px | 1.60 x 1.60 x 2.60 | 1 |
| `md_shrine` | Wayside shrine | 72 | 128 px | 0.60 x 0.68 x 1.79 | 1 |
| `md_lamp_post` | Lamp post | 120 | 128 px | 0.41 x 0.86 x 2.40 | 1 |
| `md_square_bench` | Village bench | 72 | 256 px | 1.60 x 0.43 x 0.91 | 1 |
| `md_notice_board` | Notice board | 60 | 256 px | 1.60 x 0.51 x 2.14 | 1 |
| `md_banner_pole` | Banner pole | 108 | 128 px | 0.80 x 0.46 x 3.17 | 1 |

### The tavern (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `md_tavern_table` | Tavern table | 72 | 256 px | 2.00 x 0.80 x 0.79 | 1 |
| `md_tavern_bench` | Tavern bench | 72 | 256 px | 1.80 x 0.32 x 0.47 | 1 |
| `md_stool` | Tavern stool | 84 | 128 px | 0.36 x 0.34 x 0.52 | 1 |
| `md_tankard` | Ale tankard | 172 | 128 px | 0.14 x 0.11 x 0.17 | 1 |
| `md_cask_rack` | Ale casks on a rack | 424 | 256 px | 1.30 x 0.90 x 0.74 | 1 |
| `md_bar_counter` | Bar counter | 92 | 256 px | 2.10 x 0.80 x 1.06 | 1 |
| `md_hearth` | Stone fireplace | 88 | 256 px | 2.00 x 0.70 x 2.20 | 1 |
| `md_cauldron` | Cooking cauldron | 244 | 128 px | 0.54 x 0.56 x 0.55 | 1 |
| `md_tavern_chair` | Tavern chair | 108 | 128 px | 0.42 x 0.42 x 0.95 | 1 |
| `md_crockery_shelf` | Crockery shelf | 72 | 128 px | 1.26 x 0.27 x 0.93 | 1 |

## Colliders

Each prop carries a collision mesh made of boxes (the counts are in the tables above):

- **Godot 4**: the `.glb` holds a node named `<id>-colonly`. Godot's importer turns it into a `StaticBody3D` with a collision shape and
  removes the visible box, so a dropped-in prop is already solid.
- **Unreal Engine 5**: the `.fbx` holds a mesh named `UCX_<id>`, Unreal's convention for a custom collision mesh: import the FBX as a static
  mesh with combine meshes on and it becomes the prop's simple collision.
- **Unity 6**: Unity has no collider naming convention. In the FBX, the child named `UCX_<id>` is the collision box: add a `MeshCollider` that
  uses it and turn its `MeshRenderer` off, or delete it and add a `BoxCollider` to the prop.
- **OBJ** files carry only the visible prop.
- **Field gate** (`md_gate`): the moving part has its own box (`md_gate_gate-colonly` in the `.glb`, `UCX_md_gate_gate` in the `.fbx`) that
  turns with it, so the way through is blocked when it is shut and clear when it is open. In Unreal, import this prop with combine
  meshes off if it has to open.

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the prop's texture. Parameters:
`snap_resolution` (vertex snapping grid), `affine_strength` (texture warp), `colour_levels` (32 = 15-bit colour), `dither`, `fog_colour`,
`fog_start`, `fog_end`, `brightness`. In Unity or Unreal, set the textures to Point / Nearest filtering with no mipmaps for the same crisp
texels.

**The showroom**: with `models/`, `shaders/` and `godot/` copied to the root of a Godot 4 project, open `godot/showroom.tscn` and run
it (F6). It loads every prop from its own `.glb` and draws it under the PSX shader with its own texture: first the whole pack, then
one view per group; Left / Right (or A / D) step through the views. `godot/prop_showroom.gd` is a short script to copy from (the
`_psx_override` function shows how to put the shader on an imported prop).

The props were painted in the same register as our PSX medieval and fantasy character packs (Greyhollow townsfolk, Ironvale
adventurers and their kin), so they sit in one scene with them.

## Moving parts

5 props have 5 moving parts (door, gate, lid, top). Each one is a
separate child of the prop named `<id>_<part>` whose ORIGIN is on its hinge, so rotating that child about one local axis opens it. The
prop ships closed; the texture is the same one map for the body and its parts.

The insides are not modelled on `md_hamper`, `md_chicken_coop`: opened, each shows a solid face carrying part of the closed
painting. Open them for a moment of motion, or cover that face with a dark panel of your own.

| prop | part (node) | hinge axis (Godot / glTF) | hinge axis (Blender) |
| --- | --- | --- | --- |
| `md_hamper` | `md_hamper_lid` | X | X |
| `md_gate` | `md_gate_gate` | Y | Z |
| `md_chicken_coop` | `md_chicken_coop_door` | Y | Z |
| `md_stocks` | `md_stocks_top` | Z | Y |
| `md_pillory` | `md_pillory_top` | Z | Y |

In Godot, find the child (`$Locker/ds_locker_door` style paths, or `find_child`) and tween its `rotation` about that axis; try 90 to
110 degrees for a door and the other sign if it swings into the body. In Unity and Unreal the FBX keeps the same children and pivots.
The glTF node extras carry `hinge` and `hingeAxis` for tools that read them.

## Changes

- 1.0.3 (2026-12-20): 15 props had a part that did not touch the rest of the prop, for example the wheels of the carts, the roof of the wayside shrine and the top row of the cloth bolts. Those parts now sit on the prop. The overall size of 8 props changed with them, by 6 cm at most (the table above has the new sizes), and their colliders follow. No texture, triangle count or file name changed, and the other 55 props are the same files.
- 1.0.2 (2026-12-19): the field gate had one collider box across the whole gateway, so it still blocked the player when it was open. It now has a box on each post and one on the gate itself that turns with it. No other prop, and no texture, changed.
- 1.0.1 (2026-12-15): the Readme now says plainly that the textures are AI painted, which they always were; it says the insides of the opening props are not modelled. No model, texture or shader changed.

## Licence

Use in any number of commercial and non-commercial games and projects, no attribution, no royalty. Do not resell or redistribute the
files themselves as assets. Full text: `LICENSE.txt`.

## How this was made (AI disclosure)

Everything in this pack is AI-generated. The meshes were built by scripts an AI system wrote, in Blender; every texture is an AI painting
(OpenAI image model) made over the prop's own grey three-quarter views and projected back onto the mesh. No third-party models or textures
are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
