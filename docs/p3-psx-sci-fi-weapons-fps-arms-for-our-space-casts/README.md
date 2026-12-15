# Coilfire: 42 PSX Sci-Fi Weapons + FPS Arms — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Coilfire: 42 PSX Sci-Fi Weapons + FPS Arms  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/coilfire-psx-sci-fi-weapons-fps-arms  
**Docs published:** 2026-12-15


---

# Coilfire - PSX Sci-Fi Weapons + FPS Arms

Core Systems Asset Factory · version 1.0.1

Low poly PlayStation 1 style sci-fi weapons with AI painted textures, every one ready to drop into a character's hand, plus a rigged
pair of first-person arms in space crew sleeves that hold them.

## What is inside

- **42 weapons** in 8 classes: 7 pistols and sidearms, 4 revolvers, 6 SMGs and PDWs, 7 rifles and carbines, 5 scatter guns, 4 marksman and rail rifles, 5 heavy weapons and cutters, 4 launchers. 5 of them are a station crew's work tools (Rivet Gun, Hull Cutter, Mining Cutter, Flare Launcher, Grapple Launcher).
- **188 to 392 triangles** per weapon, one texture each at 128 px. Use nearest filtering (no
  smoothing): the square texels are the PS1 look.
- **Attach points on every weapon**: `grip` at the origin, `muzzle` at the emitter's end (42 of 42), and `grip_off` where the
  second hand goes on the 30 two-handed weapons.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (crew, marine, eva) at 256 px, and **40 clips**
  (8 weapon styles x draw, fire, idle, inspect, reload) at 30 frames per second.
- **Formats**: per weapon `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 40 clips, skins 1 and 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/coilfire_attach.gd` (puts a weapon in a hand in one call, finds its muzzle) and `shaders/godot_psx.gdshader` (vertex snap,
  affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<weapon id>/   <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/fps_arms/      fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/       one .blend per weapon and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                coilfire_attach.gd
shaders/              godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The weapons

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `cf_laser_pistol` | Laser Pistol | pistol | 1 | 224 | 128 px | grip, muzzle |
| `cf_plasma_pistol` | Plasma Pistol | pistol | 1 | 228 | 128 px | grip, muzzle |
| `cf_pulse_pistol` | Pulse Pistol | pistol | 1 | 224 | 128 px | grip, muzzle |
| `cf_flechette_pistol` | Flechette Pistol | pistol | 1 | 248 | 128 px | grip, muzzle |
| `cf_stun_pistol` | Stun Pistol | pistol | 1 | 216 | 128 px | grip, muzzle |
| `cf_heavy_blaster` | Heavy Blaster Pistol | pistol | 1 | 268 | 128 px | grip, muzzle |
| `cf_rivet_gun` | Rivet Gun | pistol | 1 | 212 | 128 px | grip, muzzle |
| `cf_cell_revolver` | Cell Revolver | revolver | 1 | 232 | 128 px | grip, muzzle |
| `cf_snub_ion_revolver` | Snub Ion Revolver | revolver | 1 | 212 | 128 px | grip, muzzle |
| `cf_long_arc_revolver` | Long Arc Revolver | revolver | 1 | 284 | 128 px | grip, muzzle |
| `cf_hunter_revolver` | Scoped Hunter Revolver | revolver | 1 | 272 | 128 px | grip, muzzle |
| `cf_pulse_smg` | Pulse SMG | smg | 2 | 268 | 128 px | grip, grip_off, muzzle |
| `cf_compact_pdw` | Compact Energy PDW | smg | 2 | 196 | 128 px | grip, grip_off, muzzle |
| `cf_ion_smg` | Ion SMG | smg | 2 | 288 | 128 px | grip, grip_off, muzzle |
| `cf_security_smg` | Security SMG | smg | 2 | 204 | 128 px | grip, grip_off, muzzle |
| `cf_arc_smg` | Arc SMG | smg | 2 | 260 | 128 px | grip, grip_off, muzzle |
| `cf_bullpup_pulse_smg` | Bullpup Pulse SMG | smg | 2 | 248 | 128 px | grip, grip_off, muzzle |
| `cf_plasma_rifle` | Plasma Rifle | rifle | 2 | 256 | 128 px | grip, grip_off, muzzle |
| `cf_coil_rifle` | Coil Rifle | rifle | 2 | 304 | 128 px | grip, grip_off, muzzle |
| `cf_pulse_carbine` | Pulse Carbine | rifle | 2 | 280 | 128 px | grip, grip_off, muzzle |
| `cf_battle_rifle` | Marine Battle Rifle | rifle | 2 | 288 | 128 px | grip, grip_off, muzzle |
| `cf_bullpup_plasma_rifle` | Bullpup Plasma Rifle | rifle | 2 | 228 | 128 px | grip, grip_off, muzzle |
| `cf_laser_rifle` | Laser Rifle | rifle | 2 | 240 | 128 px | grip, grip_off, muzzle |
| `cf_hull_cutter` | Hull Cutter | rifle | 2 | 240 | 128 px | grip, grip_off, muzzle |
| `cf_scatter_blaster` | Scatter Blaster | shotgun | 2 | 262 | 128 px | grip, grip_off, muzzle |
| `cf_riot_stunner` | Riot Stunner | shotgun | 2 | 254 | 128 px | grip, grip_off, muzzle |
| `cf_breach_blaster` | Breach Blaster | shotgun | 2 | 242 | 128 px | grip, grip_off, muzzle |
| `cf_twin_scatter` | Twin Cell Scatter Gun | shotgun | 2 | 298 | 128 px | grip, grip_off, muzzle |
| `cf_auto_scatter` | Auto Scatter Gun | shotgun | 2 | 346 | 128 px | grip, grip_off, muzzle |
| `cf_rail_gun` | Rail Gun | sniper | 2 | 392 | 128 px | grip, grip_off, muzzle |
| `cf_lance_rifle` | Lance Rifle | sniper | 2 | 384 | 128 px | grip, grip_off, muzzle |
| `cf_marksman_laser` | Marksman Laser | sniper | 2 | 352 | 128 px | grip, grip_off, muzzle |
| `cf_ion_marksman` | Ion Marksman Rifle | sniper | 2 | 260 | 128 px | grip, grip_off, muzzle |
| `cf_rotary_laser` | Rotary Laser Cannon | heavy | 2 | 376 | 128 px | grip, grip_off, muzzle |
| `cf_plasma_cannon` | Plasma Cannon | heavy | 2 | 314 | 128 px | grip, grip_off, muzzle |
| `cf_heavy_pulse` | Heavy Pulse Gun | heavy | 2 | 296 | 128 px | grip, grip_off, muzzle |
| `cf_arc_thrower` | Arc Thrower | heavy | 2 | 240 | 128 px | grip, grip_off, muzzle |
| `cf_mining_cutter` | Mining Cutter | heavy | 2 | 256 | 128 px | grip, grip_off, muzzle |
| `cf_flare_launcher` | Flare Launcher | launcher | 1 | 192 | 128 px | grip, muzzle |
| `cf_missile_pod` | Micro Missile Pod | launcher | 2 | 188 | 128 px | grip, grip_off, muzzle |
| `cf_grenade_launcher` | Drum Grenade Launcher | launcher | 2 | 264 | 128 px | grip, grip_off, muzzle |
| `cf_grapple_launcher` | Grapple Launcher | launcher | 2 | 248 | 128 px | grip, grip_off, muzzle |

## Putting a weapon in a hand

Every weapon's **origin is the centre of its main grip**, and a node named `grip` sits there. In the weapon's own space (glTF, Godot,
Unity) the grip points **+Y** (up) and the barrel **+X** (in Blender: +Z and +X). `muzzle` sits at the end of the emitter: spawn a beam,
a bolt or a flash, or cast a ray, from it.

**Godot 4:**

```gdscript
var Attach = load("res://godot/coilfire_attach.gd")
var gun = load("res://models/cf_laser_pistol/cf_laser_pistol.glb").instantiate()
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

Which weapons use which style:

- pistols and sidearms: pistol
- revolvers: revolver
- SMGs and PDWs: smg
- rifles and carbines: rifle
- scatter guns: shotgun
- marksman and rail rifles: sniper
- heavy weapons and cutters: heavy
- launchers: launcher

What the clips do: `idle` is a slow breathing sway (loop it). `fire` is one shot's kick and muzzle rise; in `smg_fire` and
`heavy_fire` the recoil repeats through the clip (five recoil keys, three hard and two light), so loop it for automatic fire. `reload` lifts and turns the weapon and brings the other
hand to the energy cell (or the loading port) and back. `draw` brings the weapon up from below the view. `inspect` turns it to show
each side. In the one-handed styles (`pistol`, `revolver`) the other hand rests low and comes up only to reload; in the others it
holds the weapon near its `grip_off`. Each style was posed on one representative weapon of its class, so on a weapon with a much longer or
shorter fore end the second hand can sit a few centimetres off its `grip_off`.

**What is not included:** the weapons are single meshes, so cells, drums, pumps and coils do not move on their own and the reload does
not swap a cell. No beam, bolt, muzzle flash or sound ships; `muzzle` marks where yours should start.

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
Blender. Every texture is an AI painting made over the model's own silhouette and projected back onto the mesh: 6 by OpenAI's image model and 42 by FLUX.2 (Black Forest Labs, through Cloudflare Workers AI).
The weapons are original generic designs with descriptive names; no franchise weapon, real maker, model name or brand mark is used.
No third-party models, textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
