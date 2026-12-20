# Sublevel - PSX Horror Facility Props — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Sublevel - PSX Horror Facility Props  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/sublevel-psx-horror-facility-props  
**Docs published:** 2026-12-20


---

# Sublevel - PSX Horror Facility Props

Core Systems Asset Factory · version 1.0.2

Low poly PlayStation 1 style props for an abandoned underground research hospital: ward beds and gurneys, lab benches and containment
tanks, terminals, lockers and filing cabinets, pipes, valves and boilers, a washroom and the doors between them. Every prop has one AI
painted texture and a simple collider.

## What is inside

- **73 props** in 7 groups: 12 storage and industrial, 14 medical ward, 11 laboratory and containment, 13 office and staff rooms, 12 maintenance and utility, 4 washroom, 7 doors and facility fixtures.
- **60 to 592 triangles** per prop, one texture each at 128 or 256 px. Use nearest filtering (no smoothing):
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
middle of the prop's base (a prop with an overhanging arm, like the surgical lamp, keeps it under its stand). The front faces
**+Z** in Godot and glTF (Godot's model front; a camera looking down -Z sees it), which is **-Y** in Blender.
10 wall-mounted props (`sl_first_aid_box`, `sl_fuse_box`, `sl_wall_clock`, `sl_pipe_run`, `sl_valve`, `sl_bulkhead_light`, `sl_sink`, `sl_mirror`, `sl_security_door`, `sl_ward_door`) have their back exactly on the plane through
the origin, so a prop placed at a wall's surface sits flush against it. They are modelled from the floor up: raise them to the height
you want.

## The props

### Storage and industrial (12)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `sl_crate_large` | Large wooden crate | 108 | 128 px | 0.80 x 0.85 x 0.80 | 1 |
| `sl_crate_small` | Small braced crate | 132 | 128 px | 0.50 x 0.54 x 0.50 | 1 |
| `sl_footlocker` | Metal footlocker | 84 | 128 px | 0.96 x 0.53 x 0.45 | 1 |
| `sl_box_stack` | Cardboard box stack | 72 | 128 px | 0.60 x 0.46 x 0.76 | 1 |
| `sl_oil_drum` | Rusty oil drum | 196 | 128 px | 0.58 x 0.58 x 0.91 | 1 |
| `sl_chem_drum` | Plastic chemical drum | 216 | 128 px | 0.55 x 0.55 x 0.92 | 1 |
| `sl_pallet` | Wooden pallet | 132 | 128 px | 1.20 x 0.80 x 0.14 | 1 |
| `sl_gas_cylinder` | Gas cylinder | 184 | 128 px | 0.23 x 0.22 x 1.32 | 1 |
| `sl_jerrycan` | Jerry can | 92 | 128 px | 0.35 x 0.17 x 0.51 | 1 |
| `sl_toolbox` | Steel toolbox | 82 | 128 px | 0.50 x 0.23 x 0.32 | 1 |
| `sl_trash_can` | Metal trash can | 168 | 128 px | 0.57 x 0.56 x 0.80 | 1 |
| `sl_wire_shelf` | Storage shelf with supplies | 212 | 256 px | 1.00 x 0.45 x 1.83 | 1 |

### Medical ward (14)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `sl_hospital_bed` | Hospital bed | 156 | 256 px | 1.98 x 0.94 x 0.96 | 1 |
| `sl_gurney` | Hospital gurney | 268 | 256 px | 1.97 x 0.62 x 0.96 | 1 |
| `sl_iv_stand` | IV drip stand | 192 | 128 px | 0.51 x 0.51 x 1.93 | 1 |
| `sl_wheelchair` | Old wheelchair | 268 | 256 px | 0.54 x 0.73 x 0.99 | 1 |
| `sl_med_cabinet` | Glass medicine cabinet | 132 | 256 px | 0.84 x 0.45 x 1.84 | 1 |
| `sl_bedside_table` | Bedside cabinet | 120 | 128 px | 0.48 x 0.43 x 0.69 | 1 |
| `sl_privacy_screen` | Folding ward screen | 156 | 256 px | 1.66 x 0.28 x 1.68 | 1 |
| `sl_surgical_lamp` | Surgical floor lamp | 160 | 128 px | 0.94 x 0.53 x 1.75 | 1 |
| `sl_operating_table` | Operating table | 84 | 256 px | 1.90 x 0.60 x 0.95 | 1 |
| `sl_instrument_cart` | Instrument trolley | 268 | 128 px | 0.72 x 0.46 x 0.92 | 1 |
| `sl_heart_monitor` | Patient monitor stand | 92 | 128 px | 0.50 x 0.50 x 1.40 | 1 |
| `sl_specimen_jar` | Specimen jar | 172 | 128 px | 0.23 x 0.22 x 0.35 | 1 |
| `sl_waste_bin` | Medical waste bin | 60 | 128 px | 0.40 x 0.44 x 0.68 | 1 |
| `sl_first_aid_box` | Wall first aid cabinet | 60 | 128 px | 0.47 x 0.17 x 0.57 | 1 |

### Laboratory and containment (11)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `sl_lab_bench` | Laboratory bench | 228 | 256 px | 1.80 x 0.75 x 1.45 | 1 |
| `sl_specimen_tank` | Containment tank | 352 | 256 px | 0.97 x 0.97 x 2.40 | 1 |
| `sl_terminal` | Computer terminal | 84 | 128 px | 0.56 x 0.74 x 1.36 | 1 |
| `sl_crt_monitor` | CRT monitor | 60 | 128 px | 0.40 x 0.36 x 0.40 | 1 |
| `sl_server_rack` | Server rack | 96 | 256 px | 0.60 x 0.92 x 2.00 | 1 |
| `sl_control_console` | Control console | 96 | 256 px | 1.60 x 0.70 x 1.50 | 1 |
| `sl_lab_fridge` | Laboratory refrigerator | 72 | 256 px | 0.72 x 0.74 x 1.87 | 1 |
| `sl_cryo_pod` | Cryo stasis pod | 124 | 256 px | 1.04 x 0.88 x 2.12 | 1 |
| `sl_generator` | Portable generator | 180 | 128 px | 0.88 x 0.57 x 0.68 | 1 |
| `sl_fuse_box` | Electrical panel | 88 | 128 px | 0.50 x 0.20 x 1.20 | 1 |
| `sl_centrifuge` | Lab centrifuge | 104 | 128 px | 0.55 x 0.56 x 0.46 | 1 |

### Office and staff rooms (13)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `sl_office_desk` | Steel office desk | 120 | 256 px | 1.40 x 0.71 x 0.76 | 1 |
| `sl_office_chair` | Swivel office chair | 140 | 128 px | 0.60 x 0.54 x 1.01 | 1 |
| `sl_filing_cabinet` | Filing cabinet | 156 | 128 px | 0.47 x 0.63 x 1.33 | 1 |
| `sl_locker` | Steel locker | 96 | 128 px | 0.42 x 0.53 x 1.84 | 1 |
| `sl_locker_bank` | Locker bank of three | 216 | 256 px | 1.22 x 0.53 x 1.84 | 1 |
| `sl_bookcase` | Bookcase with binders | 144 | 256 px | 0.90 x 0.35 x 1.80 | 1 |
| `sl_water_cooler` | Water cooler | 112 | 128 px | 0.32 x 0.34 x 1.42 | 1 |
| `sl_vending_machine` | Vending machine | 72 | 256 px | 0.90 x 0.82 x 1.86 | 1 |
| `sl_desk_lamp` | Desk lamp | 116 | 128 px | 0.45 x 0.17 x 0.40 | 1 |
| `sl_wall_clock` | Wall clock | 112 | 128 px | 0.39 x 0.07 x 0.39 | 1 |
| `sl_wooden_chair` | Wooden chair | 132 | 128 px | 0.44 x 0.42 x 0.97 | 1 |
| `sl_folding_chair` | Folding chair | 96 | 128 px | 0.43 x 0.40 x 0.85 | 1 |
| `sl_side_table` | Small wooden table | 108 | 128 px | 0.80 x 0.60 x 0.74 | 1 |

### Maintenance and utility (12)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `sl_mop_bucket` | Mop bucket | 172 | 128 px | 0.42 x 0.39 x 1.38 | 1 |
| `sl_extinguisher` | Fire extinguisher | 168 | 128 px | 0.18 x 0.17 x 0.61 | 1 |
| `sl_pipe_run` | Wall pipe run | 136 | 128 px | 2.00 x 0.22 x 0.20 | 1 |
| `sl_valve` | Pipe valve wheel | 152 | 128 px | 1.00 x 0.24 x 0.35 | 1 |
| `sl_radiator` | Cast iron radiator | 592 | 128 px | 0.97 x 0.16 x 0.66 | 1 |
| `sl_vent_duct` | Air duct segment | 84 | 128 px | 1.20 x 0.46 x 0.36 | 1 |
| `sl_ceiling_lamp` | Hanging industrial lamp | 144 | 128 px | 0.54 x 0.54 x 0.97 | 1 |
| `sl_bulkhead_light` | Caged wall light | 148 | 128 px | 0.22 x 0.14 x 0.30 | 1 |
| `sl_boiler` | Water boiler tank | 244 | 256 px | 0.60 x 0.62 x 1.90 | 1 |
| `sl_step_ladder` | Step ladder | 108 | 128 px | 0.50 x 0.54 x 1.57 | 1 |
| `sl_wet_floor_sign` | Caution floor sign | 60 | 128 px | 0.30 x 0.36 x 0.67 | 1 |
| `sl_sawhorse` | Barricade sawhorse | 72 | 128 px | 1.20 x 0.53 x 1.01 | 1 |

### Washroom (4)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `sl_sink` | Porcelain wall sink | 104 | 128 px | 0.55 x 0.43 x 0.95 | 1 |
| `sl_toilet` | Old toilet | 108 | 128 px | 0.44 x 0.64 x 0.86 | 1 |
| `sl_bathtub` | Old bathtub | 248 | 256 px | 1.60 x 0.75 x 0.69 | 1 |
| `sl_mirror` | Grimy wall mirror | 84 | 128 px | 0.50 x 0.10 x 0.70 | 1 |

### Doors and facility fixtures (7)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `sl_security_door` | Security door | 84 | 256 px | 1.34 x 0.12 x 2.20 | 1 |
| `sl_ward_door` | Ward double door | 108 | 256 px | 1.80 x 0.12 x 2.20 | 1 |
| `sl_morgue_drawers` | Morgue cooler wall | 108 | 256 px | 1.50 x 0.94 x 2.00 | 1 |
| `sl_hazard_cage` | Hazard storage cage | 144 | 256 px | 1.21 x 0.84 x 1.92 | 1 |
| `sl_shower_stall` | Corner decontamination shower | 108 | 256 px | 0.95 x 0.86 x 2.20 | 1 |
| `sl_cell_bed` | Isolation cell cot | 84 | 128 px | 1.90 x 0.78 x 0.80 | 1 |
| `sl_wheel_bin` | Laundry cart | 244 | 128 px | 0.84 x 0.54 x 0.91 | 1 |

## Colliders

Each prop carries a collision mesh made of boxes (the counts are in the tables above):

- **Godot 4**: the `.glb` holds a node named `<id>-colonly`. Godot's importer turns it into a `StaticBody3D` with a collision shape and
  removes the visible box, so a dropped-in prop is already solid.
- **Unreal Engine 5**: the `.fbx` holds a mesh named `UCX_<id>`, Unreal's convention for a custom collision mesh: import the FBX as a static
  mesh with combine meshes on and it becomes the prop's simple collision.
- **Unity 6**: Unity has no collider naming convention. In the FBX, the child named `UCX_<id>` is the collision box: add a `MeshCollider` that
  uses it and turn its `MeshRenderer` off, or delete it and add a `BoxCollider` to the prop.
- **OBJ** files carry only the visible prop.

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the prop's texture. Parameters:
`snap_resolution` (vertex snapping grid), `affine_strength` (texture warp), `colour_levels` (32 = 15-bit colour), `dither`, `fog_colour`,
`fog_start`, `fog_end`, `brightness`. In Unity or Unreal, set the textures to Point / Nearest filtering with no mipmaps for the same crisp
texels.

**The showroom**: with `models/`, `shaders/` and `godot/` copied to the root of a Godot 4 project, open `godot/showroom.tscn` and run
it (F6). It loads every prop from its own `.glb` and draws it under the PSX shader with its own texture: first the whole pack, then
one view per group; Left / Right (or A / D) step through the views. `godot/prop_showroom.gd` is a short script to copy from (the
`_psx_override` function shows how to put the shader on an imported prop).

The props were painted in the same palette as our PSX horror textures and skyboxes (Grimewall) and our PSX horror character packs, so
the three sit in one scene.

## Changes

- 1.0.2 (2026-12-20): 23 props had a part that did not touch the rest of the prop, for example the wheels of the wheelchair, the tap of the bathtub and the card reader of the security door. Those parts now sit on the prop. The wheelchair is 9 cm narrower and the cryo stasis pod 2 cm narrower, and their colliders follow. No texture, triangle count or file name changed, and the other 50 props are the same files.
- 1.0.1 (2026-12-15): the Readme now says plainly that the textures are AI painted, which they always were; `shaders/godot_psx.gdshader` is the current version: dark colours no longer drop to black under Forward+ and Mobile. No model or texture changed.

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
