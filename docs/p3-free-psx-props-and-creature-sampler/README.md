# Free PSX Props: 21 Low Poly Props and a Rigged Hellhound — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Free PSX Props: 21 Low Poly Props and a Rigged Hellhound  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/free-psx-props  
**Docs published:** 2026-12-20


---

# Free PSX Props - 21 low poly PSX props and a rigged hellhound (free sampler)

Core Systems Asset Factory · version 1.0.2

A free sampler of our PlayStation 1 style 3D packs: 21 props, 3 settings (horror facility, derelict space station, medieval village),
and one rigged, animated creature, the hellhound, in 3 skins with 6 animations. These are the same files
the paid packs ship, byte for byte. Free for your games, commercial or not.

## What is inside

- **21 props**, 7 horror facility, 7 derelict space station, 7 medieval village. 60 to
  352 triangles each, one texture each at 128 or 256 px, a simple box collider on every prop.
- **1 creature, the hellhound**: 656 triangles, 23 bones, 3 skins (painted, ashen, pale), one 256 x 256
  texture per skin, 6 animations: Idle_Loop, Walk_Loop, Run_Loop, Attack, Hit, Death.
- **Formats**: per prop `.glb` (with a Godot collider), `.fbx` (with an Unreal collider), `.obj` + `.mtl` and its texture; for the
  hellhound `hellhound_skin0.glb` (mesh, rig and all animations), `hellhound_skin1.glb` and `hellhound_skin2.glb` (mesh and rig, the
  other skins), `hellhound.fbx` (mesh, rig and animations), `hellhound.obj` + `.mtl`; a Blender source for everything in
  `blender_source/`.
- **Godot 4**: `shaders/godot_psx.gdshader` (vertex snap, affine texture warp, 15-bit colour, dither, fog) and a prop showroom,
  `godot/showroom.tscn`, that shows every prop under that shader.

Use nearest filtering (no smoothing) everywhere: the square texels are the PS1 look.

## Folders

```
models/<prop id>/   <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/hellhound/   hellhound_skin0.glb  hellhound_skin1.glb  hellhound_skin2.glb  hellhound.fbx  hellhound.obj  hellhound.mtl  textures/hellhound_skin0..2.png
blender_source/     one .blend per model (kept outside models/ so Godot does not try to import them)
shaders/            godot_psx.gdshader
godot/              showroom.tscn  prop_showroom.gd  catalogue.json
```

Copy `models/` (and `shaders/` + `godot/` for Godot) into your project.

## Size, origin and facing

Real-world scale in metres. Every model stands on the floor plane through its origin, with the origin under the middle of its base.
The front (the hellhound's head) faces **+Z** in Godot and glTF, which is **-Y** in Blender.

## The props

### Horror facility (7, from Sublevel)

7 of the 73 props of the paid pack, Sublevel: 73 PSX Horror Facility Props: https://csaf.itch.io/sublevel-psx-horror-facility-props

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `sl_specimen_tank` | Containment tank | 352 | 256 px | 0.97 x 0.97 x 2.40 | 1 |
| `sl_vending_machine` | Vending machine | 72 | 256 px | 0.90 x 0.82 x 1.86 | 1 |
| `sl_wet_floor_sign` | Caution floor sign | 60 | 128 px | 0.30 x 0.36 x 0.67 | 1 |
| `sl_gurney` | Hospital gurney | 268 | 256 px | 1.97 x 0.62 x 0.96 | 1 |
| `sl_oil_drum` | Rusty oil drum | 196 | 128 px | 0.58 x 0.58 x 0.91 | 1 |
| `sl_filing_cabinet` | Filing cabinet | 156 | 128 px | 0.47 x 0.63 x 1.33 | 1 |
| `sl_mop_bucket` | Mop bucket | 172 | 128 px | 0.42 x 0.39 x 1.38 | 1 |

### Derelict space station (7, from Derelict Station)

7 of the 70 props of the paid pack, Derelict Station: 70 PSX Space Station Props: https://csaf.itch.io/derelict-station-psx-space-station-props

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `ds_cargo_crate` | Large cargo crate | 72 | 128 px | 1.22 x 0.92 x 0.95 | 1 |
| `ds_cryo_pod` | Cryo pod | 108 | 256 px | 2.12 x 0.92 x 1.06 | 1 |
| `ds_locker` | Personal locker | 60 | 128 px | 0.50 x 0.49 x 1.85 | 1 |
| `ds_command_chair` | Command chair | 124 | 128 px | 0.75 x 0.61 x 1.35 | 1 |
| `ds_fuel_canister` | Fuel cell canister | 172 | 128 px | 0.42 x 0.40 x 0.76 | 1 |
| `ds_grow_tank` | Grow tank | 96 | 128 px | 0.80 x 0.80 x 1.50 | 1 |
| `ds_tool_rack` | Tool rack | 72 | 128 px | 1.30 x 0.25 x 1.29 | 1 |

### Medieval village (7, from Market Day)

7 of the 70 props of the paid pack, Market Day: 70 PSX Medieval Village Props: https://csaf.itch.io/market-day-psx-medieval-village-props

| id | name | triangles | texture | size W x D x H (m) | collider boxes |
| --- | --- | --- | --- | --- | --- |
| `md_anvil` | Anvil on stump | 148 | 128 px | 0.63 x 0.49 x 0.82 | 1 |
| `md_hamper` | Wicker hamper | 72 | 128 px | 0.64 x 0.44 x 0.39 | 1 |
| `md_stall_striped` | Striped awning stall | 132 | 256 px | 2.20 x 1.05 x 2.34 | 1 |
| `md_barrel` | Oak barrel | 288 | 128 px | 0.62 x 0.62 x 0.90 | 1 |
| `md_well` | Village well | 112 | 256 px | 1.50 x 1.30 x 2.19 | 1 |
| `md_tavern_table` | Tavern table | 72 | 256 px | 2.00 x 0.80 x 0.79 | 1 |
| `md_signpost` | Crossroads signpost | 92 | 128 px | 1.30 x 0.83 x 2.20 | 1 |

## Moving parts

4 of the props have 4 moving parts. Each is a separate child of the prop named `<id>_<part>` whose ORIGIN is on
its hinge, so rotating that child about one local axis opens it. The prop ships closed.

The insides are not modelled: opened, each of these props shows a solid face carrying part of the closed painting. Open them for a
moment of motion, or cover that face with a dark panel of your own.

| prop | part (node) | hinge axis (Godot / glTF) | hinge axis (Blender) |
| --- | --- | --- | --- |
| `ds_cargo_crate` | `ds_cargo_crate_lid` | X | X |
| `ds_cryo_pod` | `ds_cryo_pod_canopy` | X | X |
| `ds_locker` | `ds_locker_door` | Y | Z |
| `md_hamper` | `md_hamper_lid` | X | X |

In Godot, find the child (`find_child`) and tween its `rotation` about that axis; try 90 to 110 degrees and the other sign if it swings
into the body. The FBX keeps the same children and pivots.

## Colliders (props)

- **Godot 4**: the `.glb` holds a node named `<id>-colonly`. Godot's importer turns it into a `StaticBody3D` with a collision shape and
  removes the visible box, so a dropped-in prop is already solid.
- **Unreal Engine 5**: the `.fbx` holds a mesh named `UCX_<id>`, Unreal's convention for a custom collision mesh: import the FBX as a static
  mesh with combine meshes on and it becomes the prop's simple collision.
- **Unity 6**: the FBX child named `UCX_<id>` is the collision box: add a `MeshCollider` that uses it and turn its `MeshRenderer` off, or
  delete it and add a `BoxCollider`.
- **OBJ** files carry only the visible prop.

## The hellhound

One of the 14 creatures of the paid pack Gravewild: 14 Animated PSX Horror Creatures: https://csaf.itch.io/gravewild-psx-horror-beasts

| id | triangles | bones | skins | size W x L x H (m) |
| --- | --- | --- | --- | --- |
| `hellhound` | 656 | 23 | painted, ashen, pale | 0.35 x 1.89 x 0.90 |

Animation frames at 30 fps: Idle_Loop 60, Walk_Loop 30, Run_Loop 18, Attack 26, Hit 16, Death 44. Idle_Loop, Walk_Loop, Run_Loop loop; Attack, Hit, Death play once.

- **Godot 4**: drop the `.glb` files in. Each imports as a scene with an `AnimationPlayer`; `hellhound_skin0.glb` holds the 6
  clips. Godot's importer drops the `_Loop` suffix and marks those clips as looping, so in Godot they are named
  Idle, Walk, Run (looping) and Attack, Hit, Death (once); the FBX keeps the full names. To swap skins, use
  `hellhound_skin1.glb` / `hellhound_skin2.glb` or set the material's albedo texture to `textures/hellhound_skin1.png`.
- **Unity 6**: import the `.fbx`, set Rig to **Generic** (an animal, not a humanoid), Texture filter **Point**, no mipmaps.
- **Unreal Engine 5**: import the `.fbx` as a Skeletal Mesh with animations; set each texture's filter to Nearest.

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the model's texture. Parameters:
`snap_resolution` (vertex snapping grid), `affine_strength` (texture warp), `colour_levels` (32 = 15-bit colour), `dither`, `fog_colour`,
`fog_start`, `fog_end`, `brightness`. In Unity or Unreal, Point / Nearest filtering with no mipmaps gives the same crisp texels.

**The showroom**: with `models/`, `shaders/` and `godot/` copied to the root of a Godot 4 project, open `godot/showroom.tscn` and run
it (F6). It loads every prop from its own `.glb` and draws it under the PSX shader: first all 21, then one view per setting;
Left / Right (or A / D) step through the views. The hellhound is not in the showroom: drop its `.glb` into any scene.

What we ran before release: every GLB imported into a blank Godot 4.7 project, every prop counted in Godot (mesh, collider, nearest
filtered texture, size), the showroom scene run (headless, so it was loaded, not photographed), and the hellhound's three skins loaded with their
skeleton and every clip played; every FBX and OBJ re-imported into Blender 5.2 (colliders, hinged parts, the hellhound's rig and clips).
Unity and Unreal were NOT run; the steps above are their standard import settings.

## The full packs

- Sublevel: 73 PSX Horror Facility Props, https://csaf.itch.io/sublevel-psx-horror-facility-props
- Derelict Station: 70 PSX Space Station Props, https://csaf.itch.io/derelict-station-psx-space-station-props
- Market Day: 70 PSX Medieval Village Props, https://csaf.itch.io/market-day-psx-medieval-village-props
- Gravewild: 14 Animated PSX Horror Creatures, https://csaf.itch.io/gravewild-psx-horror-beasts
- For characters to stand among them: PSX Character Library: 40 Low Poly Packs + Every New One, https://csaf.itch.io/psx-character-library

## Changes

- 1.0.2 (2026-12-20): small parts of the containment tank, the vending machine and the hospital gurney did not touch the rest of the prop; now they do. Textures,
  triangle counts and file names are the same, and so are the other 18 props and the hellhound.
- 1.0.1 (2026-12-15): it says the insides of the opening props are not modelled. No model, texture or shader changed.

## Licence

Use in any number of commercial and non-commercial games and projects, no attribution, no royalty. Do not resell or redistribute the
files themselves as assets. Full text: `LICENSE.txt`.

## How this was made (AI disclosure)

Everything here is AI-generated. The meshes, the hellhound's skeleton and its animations were built by scripts an AI system wrote, in
Blender; every texture is an AI painting (OpenAI image model) made over the model's own grey views and projected back onto the mesh.
No third-party models, rigs, animations or textures are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
