# Spent Brass: 43 PSX Firearms + FPS Arms — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Spent Brass: 43 PSX Firearms + FPS Arms  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/spent-brass-psx-firearms-fps-arms  
**Docs published:** 2026-12-15


---

# Spent Brass - PSX Firearms + FPS Arms

Core Systems Asset Factory · version 1.0.1

Low poly PlayStation 1 style firearms with AI painted textures, every one ready to drop into a character's hand, plus a rigged pair
of first-person arms that hold them.

## What is inside

- **43 guns** in 8 classes: 8 pistols, 5 revolvers, 6 submachine guns, 7 rifles and carbines, 5 shotguns, 5 scoped, lever and bolt action rifles, 3 heavy weapons, 4 launchers.
- **128 to 316 triangles** per gun, one texture each at 128 px. Use nearest filtering (no
  smoothing): the square texels are the PS1 look.
- **Attach points on every gun**: `grip` at the origin, `muzzle` at the barrel's end (43 of 43), and `grip_off` where the
  second hand goes on the 29 two-handed guns.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (soldier, police, survivor) at 256 px, and **40 clips**
  (8 weapon styles x draw, fire, idle, inspect, reload) at 30 frames per second.
- **Formats**: per gun `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 40 clips, skins 1 and 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/spentbrass_attach.gd` (puts a gun in a hand in one call, finds its muzzle) and `shaders/godot_psx.gdshader` (vertex snap,
  affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<gun id>/      <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/fps_arms/      fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/       one .blend per gun and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                spentbrass_attach.gd
shaders/              godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The guns

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `sb_service_pistol` | Service Pistol | pistol | 1 | 144 | 128 px | grip, muzzle |
| `sb_compact_pistol` | Compact Pistol | pistol | 1 | 144 | 128 px | grip, muzzle |
| `sb_steel_pistol` | Steel Frame Pistol | pistol | 1 | 156 | 128 px | grip, muzzle |
| `sb_heavy_pistol` | Heavy Pistol | pistol | 1 | 144 | 128 px | grip, muzzle |
| `sb_target_pistol` | Long Slide Target Pistol | pistol | 1 | 168 | 128 px | grip, muzzle |
| `sb_machine_pistol` | Machine Pistol | pistol | 1 | 168 | 128 px | grip, muzzle |
| `sb_suppressed_pistol` | Suppressed Pistol | pistol | 1 | 172 | 128 px | grip, muzzle |
| `sb_police_pistol` | Police Sidearm | pistol | 1 | 156 | 128 px | grip, muzzle |
| `sb_snub_revolver` | Snub Nose Revolver | revolver | 1 | 192 | 128 px | grip, muzzle |
| `sb_service_revolver` | Service Revolver | revolver | 1 | 192 | 128 px | grip, muzzle |
| `sb_magnum_revolver` | Magnum Revolver | revolver | 1 | 204 | 128 px | grip, muzzle |
| `sb_frontier_revolver` | Frontier Revolver | revolver | 1 | 192 | 128 px | grip, muzzle |
| `sb_hunting_revolver` | Scoped Hunting Revolver | revolver | 1 | 232 | 128 px | grip, muzzle |
| `sb_stamped_smg` | Stamped Steel SMG | smg | 2 | 196 | 128 px | grip, grip_off, muzzle |
| `sb_grip_mag_smg` | Compact Grip Magazine SMG | smg | 2 | 172 | 128 px | grip, grip_off, muzzle |
| `sb_roller_smg` | Tactical SMG | smg | 2 | 208 | 128 px | grip, grip_off, muzzle |
| `sb_trench_smg` | Gangster SMG | smg | 2 | 220 | 128 px | grip, grip_off, muzzle |
| `sb_suppressed_smg` | Integrally Suppressed SMG | smg | 2 | 204 | 128 px | grip, grip_off, muzzle |
| `sb_pdw` | Personal Defence Weapon | smg | 2 | 184 | 128 px | grip, grip_off, muzzle |
| `sb_stamped_rifle` | Stamped Assault Rifle | rifle | 2 | 196 | 128 px | grip, grip_off, muzzle |
| `sb_service_rifle` | Service Rifle | rifle | 2 | 212 | 128 px | grip, grip_off, muzzle |
| `sb_carbine` | Tactical Carbine | rifle | 2 | 228 | 128 px | grip, grip_off, muzzle |
| `sb_battle_rifle` | Battle Rifle | rifle | 2 | 196 | 128 px | grip, grip_off, muzzle |
| `sb_bullpup_rifle` | Bullpup Rifle | rifle | 2 | 196 | 128 px | grip, grip_off, muzzle |
| `sb_scout_rifle` | Skeleton Stock Rifle | rifle | 2 | 212 | 128 px | grip, grip_off, muzzle |
| `sb_desert_rifle` | Desert Carbine | rifle | 2 | 192 | 128 px | grip, grip_off, muzzle |
| `sb_pump_shotgun` | Pump Shotgun | shotgun | 2 | 184 | 128 px | grip, grip_off, muzzle |
| `sb_riot_shotgun` | Riot Shotgun | shotgun | 2 | 196 | 128 px | grip, grip_off, muzzle |
| `sb_sawn_off` | Sawn Off Shotgun | shotgun | 2 | 172 | 128 px | grip, grip_off, muzzle |
| `sb_combat_shotgun` | Magazine Fed Combat Shotgun | shotgun | 2 | 196 | 128 px | grip, grip_off, muzzle |
| `sb_farm_shotgun` | Farm Shotgun | shotgun | 2 | 184 | 128 px | grip, grip_off, muzzle |
| `sb_hunting_rifle` | Scoped Hunting Rifle | sniper | 2 | 260 | 128 px | grip, grip_off, muzzle |
| `sb_sniper_rifle` | Military Sniper Rifle | sniper | 2 | 316 | 128 px | grip, grip_off, muzzle |
| `sb_lever_rifle` | Lever Action Rifle | sniper | 2 | 220 | 128 px | grip, grip_off, muzzle |
| `sb_old_bolt_rifle` | Old Bolt Action Rifle | sniper | 2 | 188 | 128 px | grip, grip_off, muzzle |
| `sb_marksman_rifle` | Designated Marksman Rifle | sniper | 2 | 240 | 128 px | grip, grip_off, muzzle |
| `sb_light_machine_gun` | Light Machine Gun | heavy | 2 | 236 | 128 px | grip, grip_off, muzzle |
| `sb_drum_rifle` | Drum Magazine Rifle | heavy | 2 | 256 | 128 px | grip, grip_off, muzzle |
| `sb_anti_materiel` | Anti-Materiel Rifle | heavy | 2 | 252 | 128 px | grip, grip_off, muzzle |
| `sb_flare_pistol` | Flare Pistol | launcher | 1 | 128 | 128 px | grip, muzzle |
| `sb_grenade_launcher` | Grenade Launcher | launcher | 2 | 160 | 128 px | grip, grip_off, muzzle |
| `sb_drum_launcher` | Revolving Grenade Launcher | launcher | 2 | 196 | 128 px | grip, grip_off, muzzle |
| `sb_rocket_launcher` | Rocket Launcher | launcher | 2 | 190 | 128 px | grip, grip_off, muzzle |

## Putting a gun in a hand

Every gun's **origin is the centre of its main grip**, and a node named `grip` sits there. In the gun's own space (glTF, Godot, Unity)
the grip points **+Y** (up) and the barrel **+X** (in Blender: +Z and +X). `muzzle` sits at the end of the barrel: spawn a flash or cast
a ray from it.

**Godot 4:**

```gdscript
var Attach = load("res://godot/spentbrass_attach.gd")
var gun = load("res://models/sb_service_pistol/sb_service_pistol.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", gun, Attach.FPS_GRIP_R)   # the first-person arms below
var muzzle: Node3D = Attach.muzzle(gun)
```

`attach()` adds a `BoneAttachment3D` on the bone and a `WeaponMount` node whose transform turns the gun so its grip follows the
hand's thumb side and its barrel the knuckles, with the grip in the closed fist.

**Our PSX character packs** use the same hand bones (`DEF-hand.R` / `DEF-hand.L`): pass `Attach.CHARACTER_GRIP_R` or `_L`. The
grip offset was measured on one body, so nudge it a few millimetres if a different body's hand closes elsewhere.

**Any other rig (Unity, Unreal, your own):** make the gun a child of the hand bone (a socket in Unreal), move it so its origin sits in
the palm, and rotate it until +Y follows the direction the fingers wrap around and +X points where the knuckles point.

## The first-person arms

`FPS_Rig` has 9 bones: `fps_camera`, and `DEF-shoulder`, `DEF-upper_arm`, `DEF-forearm`, `DEF-hand` for each side (`.L`, `.R`).
The arms were animated for a camera at the rig's origin looking forward (Godot: -Z, Blender: +Y). In Godot, instance
`fps_arms_skin0.glb` as a child of your `Camera3D` at the origin, play a clip on its `AnimationPlayer`, and attach the gun to
`DEF-hand.R`. To change skin, use `fps_arms_skin1.glb` / `skin2.glb` and copy the clips across, or swap the material's texture to
`textures/fps_arms_skin1.png` / `skin2.png` (all three share one UV layout).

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

Which guns use which style:

- pistols: pistol
- revolvers: revolver
- submachine guns: smg
- rifles and carbines: rifle
- shotguns: shotgun
- scoped, lever and bolt action rifles: sniper
- heavy weapons: heavy
- launchers: launcher (the flare pistol: pistol)

What the clips do: `idle` is a slow breathing sway (loop it). `fire` is one shot's kick and muzzle rise; in `smg_fire` and
`heavy_fire` the recoil repeats through the clip (five recoil keys, three hard and two light), so loop it for automatic fire. `reload` lifts and turns the gun and brings the other
hand to the magazine (or the loading port) and back. `draw` brings the gun up from below the view. `inspect` turns it to show
each side. In the one-handed styles (`pistol`, `revolver`) the other hand rests low and comes up only to reload; in the others it
holds the gun near its `grip_off`. Each style was posed on one representative gun of its class, so on a gun with a much longer or
shorter fore end the second hand can sit a few centimetres off its `grip_off`.

**What is not included:** the guns are single meshes, so magazines, slides, bolts, pumps, hammers and cylinders do not move on their
own and the reload does not swap a magazine. No muzzle flash, shell or sound ships; `muzzle` marks where yours should start.

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the gun's texture. Parameters:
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
Blender. Every texture is an AI painting made over the model's own silhouette and projected back onto the mesh: 17 by OpenAI's image model and 32 by FLUX.2 (Black Forest Labs, through Cloudflare Workers AI).
The guns are generic designs with descriptive names; no real maker, model name or brand mark is used. No third-party models,
textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
