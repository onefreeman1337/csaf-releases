# Junkwright: 40 PSX Scrap Weapons + FPS Arms — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Junkwright: 40 PSX Scrap Weapons + FPS Arms  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/junkwright-psx-scrap-weapons-fps-arms  
**Docs published:** 2026-12-15


---

# Junkwright - PSX Scrap Weapons + FPS Arms

Core Systems Asset Factory · version 1.0.1

Low poly PlayStation 1 style post-apocalyptic weapons built from scrap (pipe guns, taped revolvers, sheet metal SMGs, nail guns,
crossbows and launchers) with AI painted textures, every one ready to drop into a character's hand, plus a rigged pair of
first-person arms in 3 survivors' sleeves that hold them. Every design is an original homemade weapon:
no real maker, model name, brand or marking.

## What is inside

- **40 weapons** in 8 classes: 6 pipe and scrap pistols, 4 revolvers, 6 submachine guns, 6 rifles, 5 shotguns, 3 scoped rifles, 4 machine guns and heavy guns, 6 launchers and crossbows.
- **152 to 328 triangles** per weapon, one texture each at 128 px. Use nearest filtering (no
  smoothing): the square texels are the PS1 look.
- **Attach points on every weapon**: `grip` at the origin, `muzzle` at the barrel's end (40 of 40), and `grip_off` where the
  second hand goes on the 30 two-handed weapons.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (wasteland, raider, worker) at 256 px, all bare handed, and
  **40 clips** (8 weapon styles x draw, fire, idle, inspect, reload) at 30 frames per second.
- **Formats**: per weapon `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 40 clips, skins 1 to 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/junkwright_attach.gd` (puts a weapon in a hand in one call, finds its muzzle) and `shaders/godot_psx.gdshader` (vertex snap,
  affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<weapon id>/   <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/fps_arms/      fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/       one .blend per weapon and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                junkwright_attach.gd
shaders/              godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The weapons

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `jw_pipe_pistol` | Pipe Zip Pistol | pistol | 1 | 212 | 128 px | grip, muzzle |
| `jw_twin_pipe_derringer` | Twin Pipe Derringer | pistol | 1 | 196 | 128 px | grip, muzzle |
| `jw_nail_gun_pistol` | Nail Gun Pistol | pistol | 1 | 176 | 128 px | grip, muzzle |
| `jw_scrap_automatic` | Scrap Automatic | pistol | 1 | 188 | 128 px | grip, muzzle |
| `jw_welded_long_pistol` | Welded Long Slide Pistol | pistol | 1 | 152 | 128 px | grip, muzzle |
| `jw_flare_conversion` | Flare Gun Conversion | pistol | 1 | 184 | 128 px | grip, muzzle |
| `jw_scrap_revolver` | Scrap Revolver | revolver | 1 | 220 | 128 px | grip, muzzle |
| `jw_long_pipe_revolver` | Long Pipe Revolver | revolver | 1 | 236 | 128 px | grip, muzzle |
| `jw_snub_tape_revolver` | Taped Snub Revolver | revolver | 1 | 192 | 128 px | grip, muzzle |
| `jw_topbreak_scrap_revolver` | Top Break Scrap Revolver | revolver | 1 | 216 | 128 px | grip, muzzle |
| `jw_pipe_smg` | Pipe Tube SMG | smg | 2 | 292 | 128 px | grip, grip_off, muzzle |
| `jw_sheet_smg` | Sheet Metal SMG | smg | 2 | 224 | 128 px | grip, grip_off, muzzle |
| `jw_can_drum_smg` | Can Drum SMG | smg | 2 | 248 | 128 px | grip, grip_off, muzzle |
| `jw_stubby_scrap_smg` | Stubby Scrap SMG | smg | 2 | 220 | 128 px | grip, grip_off, muzzle |
| `jw_rivet_smg` | Rivet Plank SMG | smg | 2 | 192 | 128 px | grip, grip_off, muzzle |
| `jw_underfold_scrap_smg` | Underfold Scrap SMG | smg | 2 | 260 | 128 px | grip, grip_off, muzzle |
| `jw_bolt_pipe_rifle` | Bolt Pipe Rifle | rifle | 2 | 240 | 128 px | grip, grip_off, muzzle |
| `jw_plank_stock_rifle` | Plank Stock Rifle | rifle | 2 | 224 | 128 px | grip, grip_off, muzzle |
| `jw_revolver_rifle` | Revolver Rifle | rifle | 2 | 220 | 128 px | grip, grip_off, muzzle |
| `jw_scrap_assault_rifle` | Scrap Assault Rifle | rifle | 2 | 256 | 128 px | grip, grip_off, muzzle |
| `jw_salvaged_service_rifle` | Salvaged Service Rifle | rifle | 2 | 268 | 128 px | grip, grip_off, muzzle |
| `jw_lever_scrap_rifle` | Lever Scrap Rifle | rifle | 2 | 208 | 128 px | grip, grip_off, muzzle |
| `jw_cut_down_double` | Cut Down Double Barrel | shotgun | 2 | 208 | 128 px | grip, grip_off, muzzle |
| `jw_slam_pipe_shotgun` | Slam Fire Pipe Shotgun | shotgun | 2 | 252 | 128 px | grip, grip_off, muzzle |
| `jw_four_pipe_shotgun` | Four Pipe Shotgun | shotgun | 2 | 228 | 128 px | grip, grip_off, muzzle |
| `jw_scrap_pump_shotgun` | Scrap Pump Shotgun | shotgun | 2 | 212 | 128 px | grip, grip_off, muzzle |
| `jw_box_mag_shotgun` | Box Magazine Scrap Shotgun | shotgun | 2 | 192 | 128 px | grip, grip_off, muzzle |
| `jw_scoped_pipe_rifle` | Scoped Pipe Rifle | sniper | 2 | 284 | 128 px | grip, grip_off, muzzle |
| `jw_marksman_scrap_rifle` | Scrap Marksman Rifle | sniper | 2 | 328 | 128 px | grip, grip_off, muzzle |
| `jw_scoped_frame_rifle` | Scoped Frame Rifle | sniper | 2 | 284 | 128 px | grip, grip_off, muzzle |
| `jw_paint_can_lmg` | Paint Can LMG | heavy | 2 | 276 | 128 px | grip, grip_off, muzzle |
| `jw_belt_box_mg` | Belt Box Scrap MG | heavy | 2 | 272 | 128 px | grip, grip_off, muzzle |
| `jw_six_pipe_bundle_gun` | Six Pipe Bundle Gun | heavy | 2 | 284 | 128 px | grip, grip_off, muzzle |
| `jw_pipe_cannon_rifle` | Pipe Cannon Rifle | heavy | 2 | 252 | 128 px | grip, grip_off, muzzle |
| `jw_harpoon_gun` | Harpoon Gun | launcher | 2 | 184 | 128 px | grip, grip_off, muzzle |
| `jw_leaf_spring_crossbow` | Leaf Spring Crossbow | launcher | 2 | 200 | 128 px | grip, grip_off, muzzle |
| `jw_pipe_prod_crossbow` | Pipe Prod Crossbow | launcher | 2 | 276 | 128 px | grip, grip_off, muzzle |
| `jw_pipe_rocket_tube` | Pipe Rocket Tube | launcher | 2 | 224 | 128 px | grip, grip_off, muzzle |
| `jw_pipe_grenade_launcher` | Pipe Grenade Launcher | launcher | 2 | 220 | 128 px | grip, grip_off, muzzle |
| `jw_rebar_launcher` | Rebar Launcher | launcher | 2 | 182 | 128 px | grip, grip_off, muzzle |

## Putting a weapon in a hand

Every weapon's **origin is the centre of its main grip**, and a node named `grip` sits there. In the weapon's own space (glTF, Godot,
Unity) the grip points **+Y** (up) and the barrel **+X** (in Blender: +Z and +X). `muzzle` sits at the end of the barrel: spawn a
muzzle flash, a tracer or a projectile, or cast a ray, from it.

**Godot 4:**

```gdscript
var Attach = load("res://godot/junkwright_attach.gd")
var gun = load("res://models/jw_pipe_pistol/jw_pipe_pistol.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", gun, Attach.FPS_GRIP_R)   # the first-person arms below
var muzzle: Node3D = Attach.muzzle(gun)
```

`attach()` adds a `BoneAttachment3D` on the bone and a `WeaponMount` node whose transform turns the weapon so its grip follows the
hand's thumb side and its barrel the knuckles, with the grip in the closed fist.

**Our PSX character packs** use the same hand bones (`DEF-hand.R` / `DEF-hand.L`): pass `Attach.CHARACTER_GRIP_R` or `_L`. The
grip offset was measured on one body, so nudge it a few millimetres if a different body's hand closes elsewhere.

**Any other rig (Unity, Unreal, your own):** make the weapon a child of the hand bone (a socket in Unreal), move it so its origin sits in
the palm, and rotate it until +Y follows the direction the fingers wrap around and +X points where the knuckles point.

## The first-person arms

`FPS_Rig` has 9 bones: `fps_camera`, and `DEF-shoulder`, `DEF-upper_arm`, `DEF-forearm`, `DEF-hand` for each side (`.L`, `.R`).
The arms were animated for a camera at the rig's origin looking forward (Godot: -Z, Blender: +Y). In Godot, instance
`fps_arms_skin0.glb` as a child of your `Camera3D` at the origin, play a clip on its `AnimationPlayer`, and attach the weapon to
`DEF-hand.R`. To change skin, use `fps_arms_skin1.glb` / `fps_arms_skin2.glb` and copy the clips across, or swap the
material's texture to `textures/fps_arms_skin1.png` / `textures/fps_arms_skin2.png` (all 3 share one UV layout).

| style | clips |
| --- | --- |
| `heavy` | `heavy_draw`, `heavy_fire`, `heavy_idle`, `heavy_inspect`, `heavy_reload` |
| `launcher` | `launcher_draw`, `launcher_fire`, `launcher_idle`, `launcher_inspect`, `launcher_reload` |
| `pistol` | `pistol_draw`, `pistol_fire`, `pistol_idle`, `pistol_inspect`, `pistol_reload` |
| `revolver` | `revolver_draw`, `revolver_fire`, `revolver_idle`, `revolver_inspect`, `revolver_reload` |
| `rifle` | `rifle_draw`, `rifle_fire`, `rifle_idle`, `rifle_inspect`, `rifle_reload` |
| `shotgun` | `shotgun_draw`, `shotgun_fire`, `shotgun_idle`, `shotgun_inspect`, `shotgun_reload` |
| `smg` | `smg_draw`, `smg_fire`, `smg_idle`, `smg_inspect`, `smg_reload` |
| `sniper` | `sniper_draw`, `sniper_fire`, `sniper_idle`, `sniper_inspect`, `sniper_reload` |

Which weapons use which style:

- pipe and scrap pistols: pistol
- revolvers: revolver
- submachine guns: smg
- rifles: rifle
- shotguns: shotgun
- scoped rifles: sniper
- machine guns and heavy guns: heavy
- launchers and crossbows: launcher

What the clips do: `idle` is a slow breathing sway (loop it). `fire` is one shot's kick and muzzle rise; in `smg_fire` and
`heavy_fire` the recoil repeats through the clip (five recoil keys, three hard and two light), so loop it for automatic fire. `reload` lifts and turns the weapon and brings the other
hand to the magazine (or the loading port) and back. `draw` brings the weapon up from below the view. `inspect` turns it to show
each side. In the one-handed styles (`pistol`, `revolver`) the other hand rests low and comes up only to reload; in the others it
holds the weapon near its `grip_off`. Each style was posed on one representative weapon of its class, so on a weapon with a much longer or
shorter fore end the second hand can sit a few centimetres off its `grip_off`.

**What is not included:** the weapons are single meshes, so bolts, magazines, drums, cylinders and pumps do not move on their own and
the reload does not swap a magazine. No muzzle flash, projectile, grenade, knife or sound ships; `muzzle` marks where yours should start.

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the weapon's texture. Parameters:
`snap_resolution` (vertex snapping grid), `affine_strength` (texture warp), `colour_levels` (32 = 15-bit colour), `dither`, `fog_colour`,
`fog_start`, `fog_end`, `brightness`. In Unity or Unreal, set the textures to Point / Nearest filtering with no mipmaps for the same
crisp texels.

## Changes

- 1.0.1 (2026-12-15): the Readme now says plainly that the textures are AI painted, which they always were. No model, texture or shader changed.

## Licence

Use in any number of commercial and non-commercial games and projects, no attribution, no royalty. Do not resell or redistribute the
files themselves as assets. Full text: `LICENSE.txt`.

## How this was made (AI disclosure)

Everything in this pack is AI-generated. The meshes, the arms, their rig and their clips were built by scripts an AI system wrote, in
Blender. Every texture is an AI painting made over the model's own silhouette and projected back onto the mesh: 6 by OpenAI's image model and 40 by FLUX.2 (Black Forest Labs, through Cloudflare Workers AI). On 7 of the weapons our own scripts then adjusted the painting: a part recoloured to one colour while keeping its painted grain, or a painting drawn slightly off its outline fitted back onto it.
The weapons are original homemade designs with descriptive names; no real maker, model name, stamp, brand mark or insignia is
used.
No third-party models, textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
