# Hardwire - PSX Cyberpunk Weapons + FPS Arms: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Hardwire - PSX Cyberpunk Weapons + FPS Arms  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/hardwire-psx-cyberpunk-weapons-fps-arms  
**Docs published:** 2026-12-26


---

# Hardwire - PSX Cyberpunk Weapons + FPS Arms

Core Systems Asset Factory · version 1.0.0

Low poly PlayStation 1 style near-future street weapons: 20 guns (smart and street pistols, revolvers, submachine guns and PDWs, carbines and assault rifles, marksman and sniper rifles, shotguns)
and 20 close-quarters pieces (one-handed blades, batons and the bat, two-handed katana and sledge, grenades and the throwing star, hand-held devices),
painted in dark gunmetal, black polymer, worn chrome and carbon fibre with small neon accent lines, every one ready to drop into a
character's hand, plus a rigged pair of first-person arms in 3 looks (chrome, street, corporate) that fire, reload, cut, throw and
work a device with them.
The names are plain descriptions: no real maker, model name, brand, franchise or marking, and every screen shows invented shapes.

## What is inside

- **40 weapons and devices** in 10 classes: 6 smart and street pistols, 2 revolvers, 4 submachine guns and PDWs, 3 carbines and assault rifles, 2 marksman and sniper rifles, 3 shotguns, 8 one-handed blades, batons and the bat, 2 two-handed katana and sledge, 5 grenades and the throwing star, 5 hand-held devices.
- **52 to 316 triangles** per piece, one texture each at 64 or 128 px. Use nearest filtering (no
  smoothing): the square texels are the PS1 look.
- **Attach points**: `grip` at the origin of every piece, `muzzle` at the barrel's end of the 20 guns, `grip_off` where the
  second hand goes on the 14 two-handed pieces.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (chrome, street, corporate) at 256 px, and
  **50 clips** in 10 styles at 30 frames per second.
- **Formats**: per piece `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 50 clips, skins 1 to 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/hardwire_attach.gd` (puts a piece in a hand in one call, finds its `muzzle` and `grip_off`) and
  `shaders/godot_psx.gdshader` (vertex snap, affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<weapon id>/   <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/fps_arms/      fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/       one .blend per weapon and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                hardwire_attach.gd
shaders/              godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The weapons

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `hw_smart_pistol` | Smart Pistol | pistol | 1 | 196 | 128 px | grip, muzzle |
| `hw_heavy_pistol` | Heavy Street Pistol | pistol | 1 | 156 | 128 px | grip, muzzle |
| `hw_chrome_pistol` | Chrome Duelist Pistol | pistol | 1 | 156 | 128 px | grip, muzzle |
| `hw_holdout_pistol` | Holdout Pistol | pistol | 1 | 128 | 128 px | grip, muzzle |
| `hw_machine_pistol` | Machine Pistol | pistol | 1 | 160 | 128 px | grip, muzzle |
| `hw_stun_pistol` | Stun Dart Pistol | pistol | 1 | 140 | 128 px | grip, muzzle |
| `hw_street_revolver` | Heavy Street Revolver | revolver | 1 | 204 | 128 px | grip, muzzle |
| `hw_snub_revolver` | Snub Revolver | revolver | 1 | 192 | 128 px | grip, muzzle |
| `hw_box_smg` | Boxy Street SMG | smg | 2 | 160 | 128 px | grip, grip_off, muzzle |
| `hw_security_smg` | Corporate Security SMG | smg | 2 | 224 | 128 px | grip, grip_off, muzzle |
| `hw_suppressed_smg` | Silenced SMG | smg | 2 | 200 | 128 px | grip, grip_off, muzzle |
| `hw_pdw` | Compact PDW | smg | 2 | 176 | 128 px | grip, grip_off, muzzle |
| `hw_bullpup_carbine` | Bullpup Carbine | rifle | 2 | 188 | 128 px | grip, grip_off, muzzle |
| `hw_smart_rifle` | Smart Assault Rifle | rifle | 2 | 264 | 128 px | grip, grip_off, muzzle |
| `hw_gang_rifle` | Street Gang Rifle | rifle | 2 | 196 | 128 px | grip, grip_off, muzzle |
| `hw_marksman_rifle` | Scoped Marksman Rifle | sniper | 2 | 244 | 128 px | grip, grip_off, muzzle |
| `hw_drum_shotgun` | Drum Pump Shotgun | shotgun | 2 | 220 | 128 px | grip, grip_off, muzzle |
| `hw_sawn_off` | Sawn Off Double | shotgun | 2 | 172 | 128 px | grip, grip_off, muzzle |
| `hw_auto_shotgun` | Auto Shotgun | shotgun | 2 | 208 | 128 px | grip, grip_off, muzzle |
| `hw_bolt_sniper` | Long Bolt Sniper | sniper | 2 | 316 | 128 px | grip, grip_off, muzzle |
| `hw_thermal_knife` | Thermal Knife | blade1h | 1 | 140 | 64 px | grip |
| `hw_mono_machete` | Mono Edge Machete | blade1h | 1 | 120 | 128 px | grip |
| `hw_switchblade` | Street Switchblade | blade1h | 1 | 140 | 64 px | grip |
| `hw_street_cleaver` | Street Cleaver | blade1h | 1 | 120 | 128 px | grip |
| `hw_shock_baton` | Shock Baton | blade1h | 1 | 124 | 128 px | grip |
| `hw_pipe_wrench` | Pipe Wrench | blade1h | 1 | 96 | 128 px | grip |
| `hw_neon_bat` | Neon Bat | blade1h | 1 | 88 | 128 px | grip |
| `hw_tele_baton` | Telescopic Baton | blade1h | 1 | 120 | 128 px | grip |
| `hw_thermal_katana` | Thermal Katana | heavy2h | 2 | 148 | 128 px | grip, grip_off |
| `hw_fire_axe` | Fire Axe | heavy2h | 2 | 100 | 128 px | grip, grip_off |
| `hw_tracker_puck` | Tracker Puck | throw | 1 | 96 | 64 px | grip |
| `hw_emp_grenade` | EMP Grenade | throw | 1 | 180 | 64 px | grip |
| `hw_smoke_grenade` | Smoke Grenade | throw | 1 | 96 | 64 px | grip |
| `hw_glow_marker` | Glow Marker | throw | 1 | 132 | 64 px | grip |
| `hw_throwing_star` | Throwing Star | throw | 1 | 56 | 64 px | grip |
| `hw_cyberdeck` | Cyberdeck | instrument | 1 | 88 | 128 px | grip |
| `hw_hack_tablet` | Hacking Tablet | instrument | 1 | 52 | 128 px | grip |
| `hw_drone_remote` | Drone Remote | instrument | 1 | 136 | 128 px | grip |
| `hw_scanner` | Scanner | instrument | 1 | 100 | 128 px | grip |
| `hw_stim_injector` | Stim Injector | instrument | 1 | 124 | 128 px | grip |

## Putting a weapon in a hand

Every piece's **origin is the centre of its main grip**, and a node named `grip` sits there. In the piece's own space (glTF, Godot,
Unity) a gun's grip points **+Y** (up) and its barrel **+X** (in Blender: +Z and +X). Blades, batons and the other close-quarters pieces
stand along **+Y** from the fist with the edge or face toward **+X**, so one mount fits everything. `muzzle` sits at the end of a
barrel: spawn a muzzle flash, a tracer or a projectile, or cast a ray, from it.

**Godot 4:**

```gdscript
var Attach = load("res://godot/hardwire_attach.gd")
var gun = load("res://models/hw_smart_pistol/hw_smart_pistol.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", gun, Attach.FPS_GRIP_R)       # the first-person arms below
var muzzle: Node3D = Attach.muzzle(gun)                             # where your flash and ray start
var rifle = load("res://models/hw_smart_rifle/hw_smart_rifle.glb").instantiate()
var second: Node3D = Attach.off_hand(rifle)                         # where the left hand goes on a two-handed piece
var blade = load("res://models/hw_mono_machete/hw_mono_machete.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", blade, Attach.FPS_GRIP_R)
```

`attach()` adds a `BoneAttachment3D` on the bone and a `WeaponMount` node whose transform turns the piece so its grip follows the
hand's thumb side and its barrel (or edge) the knuckles, with the grip in the closed fist.

**Our PSX character packs** use the same hand bones (`DEF-hand.R` / `DEF-hand.L`): pass `Attach.CHARACTER_GRIP_R` or `_L`. The
grip offset was measured on one body, so nudge it a few millimetres if a different body's hand closes elsewhere.

**Any other rig (Unity, Unreal, your own):** make the piece a child of the hand bone (a socket in Unreal), move it so its origin sits in
the palm, and rotate it until +Y follows the direction the fingers wrap around and +X points where the knuckles point.

## The first-person arms

`FPS_Rig` has 9 bones: `fps_camera`, and `DEF-shoulder`, `DEF-upper_arm`, `DEF-forearm`, `DEF-hand` for each side (`.L`, `.R`).
The arms were animated for a camera at the rig's origin looking forward (Godot: -Z, Blender: +Y). In Godot, instance
`fps_arms_skin0.glb` as a child of your `Camera3D` at the origin, play a clip on its `AnimationPlayer`, and attach the piece to
`DEF-hand.R`. To change skin, use `fps_arms_skin1.glb` / `fps_arms_skin2.glb` and copy the clips across, or swap the
material's texture to `textures/fps_arms_skin1.png` / `textures/fps_arms_skin2.png` (all 3 share one UV layout).

| style | clips |
| --- | --- |
| `blade1h` | `blade1h_block`, `blade1h_draw`, `blade1h_idle`, `blade1h_inspect`, `blade1h_swing` |
| `heavy2h` | `heavy2h_block`, `heavy2h_draw`, `heavy2h_idle`, `heavy2h_inspect`, `heavy2h_swing` |
| `instrument` | `instrument_draw`, `instrument_idle`, `instrument_inspect`, `instrument_look`, `instrument_show` |
| `pistol` | `pistol_draw`, `pistol_fire`, `pistol_idle`, `pistol_inspect`, `pistol_reload` |
| `revolver` | `revolver_draw`, `revolver_fire`, `revolver_idle`, `revolver_inspect`, `revolver_reload` |
| `rifle` | `rifle_draw`, `rifle_fire`, `rifle_idle`, `rifle_inspect`, `rifle_reload` |
| `shotgun` | `shotgun_draw`, `shotgun_fire`, `shotgun_idle`, `shotgun_inspect`, `shotgun_reload` |
| `smg` | `smg_draw`, `smg_fire`, `smg_idle`, `smg_inspect`, `smg_reload` |
| `sniper` | `sniper_draw`, `sniper_fire`, `sniper_idle`, `sniper_inspect`, `sniper_reload` |
| `throw` | `throw_draw`, `throw_idle`, `throw_inspect`, `throw_light`, `throw_throw` |

Which weapons use which style:

- `pistol`: Smart Pistol, Heavy Street Pistol, Chrome Duelist Pistol, Holdout Pistol, Machine Pistol, Stun Dart Pistol
- `revolver`: Heavy Street Revolver, Snub Revolver
- `smg`: Boxy Street SMG, Corporate Security SMG, Silenced SMG, Compact PDW
- `rifle`: Bullpup Carbine, Smart Assault Rifle, Street Gang Rifle
- `sniper`: Scoped Marksman Rifle, Long Bolt Sniper
- `shotgun`: Drum Pump Shotgun, Sawn Off Double, Auto Shotgun
- `blade1h`: Thermal Knife, Mono Edge Machete, Street Switchblade, Street Cleaver, Shock Baton, Pipe Wrench, Neon Bat, Telescopic Baton
- `heavy2h`: Thermal Katana, Fire Axe
- `throw`: Tracker Puck, EMP Grenade, Smoke Grenade, Glow Marker, Throwing Star
- `instrument`: Cyberdeck, Hacking Tablet, Drone Remote, Scanner, Stim Injector

What the clips do: `idle` is a slow breathing sway (loop it), `draw` brings the piece up from below the view and `inspect` turns it to
show each side.
In the gun styles `fire` is one shot's kick and muzzle rise (the `smg` fire is a short burst, loop it while the trigger is held) and
`reload` brings the other hand to the magazine, the cylinder or the loading port and back.
In `blade1h` and `heavy2h` `swing` is the attack (a cut for the blades, a blow for the batons, the bat and the sledge) and `block`
holds the weapon across the view as a guard; in `heavy2h` both hands hold the weapon (the second hand at `grip_off`).
`throw_light` brings the piece to the middle of the view and the other fist up to its top (pulling a pin), and `throw_throw`
goes back over the shoulder and lets go at frame 13 (hide the held mesh and spawn your projectile there; the hand comes back up from
below with the next one).
The `instrument` style is for the hand-held devices: `look` raises the piece toward the eye, `show` holds it up at the middle
of the view (read a screen, aim a scanner) and `inspect` turns it.
In the one-handed styles the other hand rests low and comes up only when a clip needs it. Each style was posed on one
representative piece of its class, so on a much longer or shorter one the second hand can sit a few centimetres off its `grip_off`.

**What is not included:** the pieces are single meshes, so slides, hammers, cylinders, pumps, bolts, triggers and folding parts do not
move on their own, no magazine or cartridge appears in the hand, and the screens are painted, not live. No muzzle flash, explosion,
projectile, glow, particle or sound ships; `muzzle` marks where your own flash should start.

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the piece's texture. Parameters:
`snap_resolution` (vertex snapping grid), `affine_strength` (texture warp), `colour_levels` (32 = 15-bit colour), `dither`, `fog_colour`,
`fog_start`, `fog_end`, `brightness`. In Unity or Unreal, set the textures to Point / Nearest filtering with no mipmaps for the same
crisp texels.

## Licence

Use in any number of commercial and non-commercial games and projects, no attribution, no royalty. Do not resell or redistribute the
files themselves as assets. Full text: `LICENSE.txt`.

## How this was made (AI disclosure)

Everything in this pack is AI-generated. The meshes, the arms, their rig and their clips were built by scripts an AI system wrote, in
Blender. Every texture is an AI painting made over the model's own silhouette and projected back onto the mesh: 17 by OpenAI's image model and 29 by FLUX.2 (Black Forest Labs, through Cloudflare Workers AI).
The pieces carry plain descriptive names; no real maker, model name, brand, franchise, real person or real-world marking is used.
No third-party models, textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
