# PSX Derelict Station Props — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** PSX Derelict Station Props  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/derelict-station-psx-space-station-props  
**Docs published:** 2026-12-20


---

# Derelict Station - PSX Sci-Fi Horror Station Props

Core Systems Asset Factory · version 1.0.2

Low poly PlayStation 1 style props for a derelict deep space station: crew bunks and lockers, cryo pods and a medbay, a reactor and
fuse walls, airlock hatches and space suits, hydroponic racks, cargo crates and a loader, terminals and monitor banks. Every prop has
one AI painted texture and a simple collider, and its doors, lids and levers are separate parts with their pivots on the hinge.

## What is inside

- **70 props** in 7 groups: 10 crew quarters, 10 medbay, 10 engineering, 10 airlock and eva, 10 hydroponics, 10 cargo hold, 10 command and terminals.
- **56 to 368 triangles** per prop, one texture each at 128 or 256 px. Use nearest filtering (no smoothing):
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
12 wall-mounted props (`ds_food_dispenser`, `ds_wall_cabinet`, `ds_conduit_box`, `ds_fuse_wall`, `ds_tool_rack`, `ds_airlock_hatch`, `ds_suit_rack`, `ds_helmet_shelf`, `ds_tether_reel`, `ds_wall_terminal`, `ds_emergency_kit`, `ds_alarm_panel`) have their back exactly on the plane through
the origin, so a prop placed at a wall's surface sits flush against it. They are modelled from the floor up: raise them to the height
you want.

## The props

### Crew quarters (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `ds_bunk` | Crew bunk bed | 96 | 256 px | 2.06 x 0.97 x 1.90 | 1 |
| `ds_locker` | Personal locker | 60 | 128 px | 0.50 x 0.49 x 1.85 | 1 |
| `ds_mess_table` | Mess table | 104 | 256 px | 1.90 x 0.80 x 0.76 | 1 |
| `ds_mess_bench` | Mess bench | 104 | 256 px | 1.84 x 0.44 x 0.47 | 1 |
| `ds_food_dispenser` | Food dispenser | 72 | 128 px | 0.70 x 0.55 x 1.80 | 1 |
| `ds_footlocker` | Crew footlocker | 72 | 128 px | 0.84 x 0.48 x 0.41 | 1 |
| `ds_sleep_pod` | Sleeping pod | 120 | 256 px | 2.16 x 1.02 x 1.50 | 1 |
| `ds_folding_chair` | Folding chair | 72 | 128 px | 0.44 x 0.42 x 0.94 | 1 |
| `ds_waste_bin` | Waste compactor bin | 60 | 128 px | 0.52 x 0.48 x 0.84 | 1 |
| `ds_wall_cabinet` | Wall storage cabinet | 60 | 128 px | 0.80 x 0.40 x 0.60 | 1 |

### Medbay (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `ds_cryo_pod` | Cryo pod | 108 | 256 px | 2.12 x 0.92 x 1.06 | 1 |
| `ds_surgery_arm` | Surgical robot arm | 184 | 128 px | 0.91 x 0.57 x 1.30 | 1 |
| `ds_med_bed` | Medbay examination bed | 72 | 256 px | 2.11 x 0.82 x 1.01 | 1 |
| `ds_med_cabinet` | Medical supply cabinet | 72 | 128 px | 0.80 x 0.44 x 1.80 | 1 |
| `ds_diag_console` | Diagnostic console | 60 | 128 px | 0.90 x 0.60 x 1.02 | 1 |
| `ds_specimen_tank` | Specimen tank | 224 | 128 px | 0.77 x 0.77 x 1.84 | 1 |
| `ds_med_scanner` | Body scanner arch | 72 | 256 px | 2.00 x 1.16 x 1.10 | 1 |
| `ds_defib_cart` | Crash cart | 184 | 128 px | 0.60 x 0.47 x 1.10 | 1 |
| `ds_gurney` | Wheeled gurney | 232 | 128 px | 1.94 x 0.65 x 0.92 | 1 |
| `ds_biohazard_bin` | Biohazard bin | 84 | 128 px | 0.46 x 0.49 x 0.75 | 1 |

### Engineering (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `ds_reactor_housing` | Reactor housing | 368 | 256 px | 1.93 x 2.06 x 2.34 | 1 |
| `ds_conduit_box` | Conduit junction box | 96 | 128 px | 0.60 x 0.28 x 2.20 | 1 |
| `ds_fuse_wall` | Fuse panel wall | 96 | 256 px | 1.60 x 0.29 x 2.00 | 1 |
| `ds_tool_rack` | Tool rack | 72 | 128 px | 1.30 x 0.25 x 1.29 | 1 |
| `ds_generator` | Backup generator | 88 | 256 px | 1.44 x 0.85 x 1.30 | 1 |
| `ds_coolant_tank` | Coolant tank | 216 | 128 px | 0.97 x 0.97 x 2.05 | 1 |
| `ds_valve_cluster` | Pipe valve cluster | 288 | 128 px | 0.84 x 0.24 x 1.80 | 1 |
| `ds_workbench` | Engineering workbench | 116 | 256 px | 1.80 x 0.76 x 1.50 | 1 |
| `ds_welding_cart` | Welding cart | 288 | 128 px | 0.60 x 0.45 x 1.25 | 1 |
| `ds_cable_spool` | Cable spool | 132 | 128 px | 0.72 x 0.97 x 0.97 | 1 |

### Airlock and EVA (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `ds_airlock_hatch` | Airlock hatch | 168 | 256 px | 1.80 x 0.22 x 2.40 | 1 |
| `ds_cycle_console` | Airlock cycle console | 70 | 128 px | 0.50 x 0.44 x 1.30 | 1 |
| `ds_suit_rack` | Space suit rack | 220 | 256 px | 0.90 x 0.50 x 2.40 | 1 |
| `ds_helmet_shelf` | Helmet shelf | 264 | 128 px | 1.20 x 0.36 x 0.73 | 1 |
| `ds_oxygen_rack` | Oxygen tank rack | 204 | 128 px | 1.00 x 0.35 x 1.42 | 1 |
| `ds_boot_bench` | Suit-up bench | 60 | 128 px | 1.40 x 0.44 x 1.05 | 1 |
| `ds_warning_beacon` | Warning beacon post | 104 | 128 px | 0.37 x 0.37 x 1.75 | 1 |
| `ds_emergency_locker` | Emergency locker | 72 | 128 px | 0.60 x 0.39 x 1.60 | 1 |
| `ds_decon_arch` | Decontamination arch | 84 | 256 px | 1.50 x 0.52 x 2.30 | 1 |
| `ds_tether_reel` | EVA tether reel | 84 | 128 px | 0.50 x 0.32 x 0.50 | 1 |

### Hydroponics (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `ds_hydro_rack` | Hydroponic tray rack | 120 | 256 px | 1.60 x 0.60 x 1.80 | 1 |
| `ds_grow_tank` | Grow tank | 96 | 128 px | 0.80 x 0.80 x 1.50 | 1 |
| `ds_nutrient_barrel` | Nutrient barrel | 152 | 128 px | 0.59 x 0.59 x 0.97 | 1 |
| `ds_planter_box` | Planter box | 120 | 128 px | 1.20 x 0.50 x 0.82 | 1 |
| `ds_irrigation_pump` | Irrigation pump | 140 | 128 px | 0.74 x 0.47 x 0.94 | 1 |
| `ds_seed_cabinet` | Seed storage cabinet | 72 | 128 px | 0.90 x 0.52 x 1.20 | 1 |
| `ds_grow_lamp` | Grow lamp stand | 56 | 128 px | 0.70 x 0.75 x 1.78 | 1 |
| `ds_compost_bin` | Compost bin | 72 | 128 px | 0.85 x 0.64 x 0.84 | 1 |
| `ds_water_purifier` | Water purifier | 92 | 128 px | 0.60 x 0.60 x 1.20 | 1 |
| `ds_potting_bench` | Potting bench | 152 | 256 px | 1.50 x 0.60 x 1.06 | 1 |

### Cargo hold (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `ds_cargo_crate` | Large cargo crate | 72 | 128 px | 1.22 x 0.92 x 0.95 | 1 |
| `ds_crate_small` | Small supply crate | 72 | 128 px | 0.60 x 0.50 x 0.50 | 1 |
| `ds_container_stack` | Container stack | 72 | 128 px | 1.02 x 0.76 x 1.12 | 1 |
| `ds_cargo_loader` | Cargo loader | 252 | 256 px | 1.12 x 2.00 x 1.60 | 1 |
| `ds_pallet_jack` | Pallet jack | 88 | 128 px | 0.52 x 1.42 x 1.16 | 1 |
| `ds_fuel_canister` | Fuel cell canister | 172 | 128 px | 0.42 x 0.40 x 0.76 | 1 |
| `ds_cargo_net` | Netted cargo pile | 60 | 128 px | 1.06 x 0.62 x 0.83 | 1 |
| `ds_strapped_drum` | Strapped drum pair | 344 | 128 px | 1.18 x 0.55 x 0.92 | 1 |
| `ds_cargo_shelf` | Cargo shelving | 132 | 256 px | 1.80 x 0.60 x 2.28 | 1 |
| `ds_hazmat_container` | Hazmat container | 60 | 128 px | 0.94 x 0.62 x 0.76 | 1 |

### Command and terminals (10)

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `ds_terminal_desk` | Terminal desk | 72 | 256 px | 1.60 x 0.70 x 1.21 | 1 |
| `ds_wall_terminal` | Wall terminal | 72 | 128 px | 0.77 x 0.21 x 0.66 | 1 |
| `ds_command_chair` | Command chair | 124 | 128 px | 0.75 x 0.61 x 1.35 | 1 |
| `ds_nav_table` | Navigation table | 72 | 256 px | 1.30 x 1.30 x 0.96 | 1 |
| `ds_comms_rack` | Comms rack | 112 | 128 px | 1.10 x 0.63 x 1.75 | 1 |
| `ds_server_tower` | Server tower | 60 | 128 px | 0.60 x 0.82 x 2.00 | 1 |
| `ds_monitor_bank` | Monitor bank | 108 | 256 px | 1.80 x 0.60 x 1.61 | 1 |
| `ds_emergency_kit` | Emergency kit box | 60 | 128 px | 0.58 x 0.22 x 0.48 | 1 |
| `ds_extinguisher` | Fire extinguisher | 132 | 128 px | 0.22 x 0.18 x 0.68 | 1 |
| `ds_alarm_panel` | Alarm panel | 72 | 128 px | 0.40 x 0.11 x 0.50 | 1 |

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

The props were painted in the same register as our PSX sci-fi horror character packs (Deep Station and its crew), so they
sit in one scene with them.

## Moving parts

17 props have 19 moving parts (canopy, door, hatch, lever, lid). Each one is a
separate child of the prop named `<id>_<part>` whose ORIGIN is on its hinge, so rotating that child about one local axis opens it. The
prop ships closed; the texture is the same one map for the body and its parts.

The insides are not modelled on `ds_locker`, `ds_footlocker`, `ds_waste_bin`, `ds_wall_cabinet`, `ds_cryo_pod`, `ds_med_cabinet`, `ds_biohazard_bin`, `ds_conduit_box`, `ds_emergency_locker`, `ds_seed_cabinet`, `ds_compost_bin`, `ds_cargo_crate`, `ds_hazmat_container`, `ds_emergency_kit`: opened, each shows a solid face carrying part of the closed
painting. Open them for a moment of motion, or cover that face with a dark panel of your own.

| prop | part (node) | hinge axis (Godot / glTF) | hinge axis (Blender) |
| --- | --- | --- | --- |
| `ds_locker` | `ds_locker_door` | Y | Z |
| `ds_footlocker` | `ds_footlocker_lid` | X | X |
| `ds_waste_bin` | `ds_waste_bin_lid` | X | X |
| `ds_wall_cabinet` | `ds_wall_cabinet_door_l` | Y | Z |
| `ds_wall_cabinet` | `ds_wall_cabinet_door_r` | Y | Z |
| `ds_cryo_pod` | `ds_cryo_pod_canopy` | X | X |
| `ds_med_cabinet` | `ds_med_cabinet_door` | Y | Z |
| `ds_biohazard_bin` | `ds_biohazard_bin_lid` | X | X |
| `ds_conduit_box` | `ds_conduit_box_door` | Y | Z |
| `ds_fuse_wall` | `ds_fuse_wall_lever` | X | X |
| `ds_airlock_hatch` | `ds_airlock_hatch_hatch` | Y | Z |
| `ds_cycle_console` | `ds_cycle_console_lever` | X | X |
| `ds_emergency_locker` | `ds_emergency_locker_door` | Y | Z |
| `ds_seed_cabinet` | `ds_seed_cabinet_door_l` | Y | Z |
| `ds_seed_cabinet` | `ds_seed_cabinet_door_r` | Y | Z |
| `ds_compost_bin` | `ds_compost_bin_lid` | X | X |
| `ds_cargo_crate` | `ds_cargo_crate_lid` | X | X |
| `ds_hazmat_container` | `ds_hazmat_container_lid` | X | X |
| `ds_emergency_kit` | `ds_emergency_kit_door` | Y | Z |

In Godot, find the child (`$Locker/ds_locker_door` style paths, or `find_child`) and tween its `rotation` about that axis; try 90 to
110 degrees for a door and the other sign if it swings into the body. In Unity and Unreal the FBX keeps the same children and pivots.
The glTF node extras carry `hinge` and `hingeAxis` for tools that read them.

## Changes

- 1.0.2 (2026-12-20): 16 props had a part that did not touch the rest of the prop, for example the monitor of the terminal desk, the casters of the crash cart and the helmets on the helmet shelf. Those parts now sit on the prop. The overall size of 5 props changed with them, by 6 cm at most (the table above has the new sizes), and their colliders follow. No texture, triangle count or file name changed, and the other 54 props are the same files.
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
