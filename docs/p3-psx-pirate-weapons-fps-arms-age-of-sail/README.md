# Grapeshot - PSX Pirate Weapons + FPS Arms — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Grapeshot - PSX Pirate Weapons + FPS Arms  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Docs published:** 2026-12-21


---

# Grapeshot - PSX Pirate Weapons + FPS Arms

Core Systems Asset Factory · version 1.0.0

Low poly PlayStation 1 style weapons and gear of the age of sail (cutlasses and other naval blades, boarding axes, pikes and hooks,
flintlock pistols, muskets, blunderbusses, a swivel gun, grenades, a ship lantern, a spyglass and a compass) with AI painted textures,
every one ready to drop into a character's hand, plus a rigged pair of first-person arms in 3 sleeves that fight with them and
reload the flintlocks with a ramrod. The names are plain descriptions: no franchise, brand, real person, national flag or real-world marking.

## What is inside

- **46 weapons and tools** in 10 classes: 11 blades and one-handed boarding tools, 4 pikes, hooks and harpoons, 4 two-handed ship tools, 7 flintlock pistols, 3 muskets and long rifles, 3 short flintlock guns, 2 hand carried deck guns, 6 thrown bombs, hooks and knives, 1 ship lantern, 5 instruments and loading tools.
- **60 to 400 triangles** per piece, one texture each at 64 or 128 px. Use nearest filtering (no
  smoothing): the square texels are the PS1 look.
- **Attach points**: `grip` at the origin of every piece, `grip_off` where the second hand goes on the 16 two-handed
  weapons and `muzzle` at the end of the barrel on the 15 guns.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (captain, sailor, marine) at 256 px, and
  **53 clips** in 10 styles at 30 frames per second: cutlass cuts and guards, pike thrusts, axe swings,
  flintlock fire, a full ramrod reload, a pistol butt strike, a bayonet thrust, a grenade lit and thrown, a lantern raised and a spyglass
  put to the eye.
- **Formats**: per piece `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 53 clips, skins 1 to 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/grapeshot_attach.gd` (puts a weapon in a hand in one call, finds its `grip_off` and its `muzzle`) and
  `shaders/godot_psx.gdshader` (vertex snap, affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<weapon id>/   <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/fps_arms/      fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/       one .blend per weapon and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                grapeshot_attach.gd
shaders/              godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The weapons and tools

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `gs_naval_cutlass` | Naval Cutlass | blade1h | 1 | 176 | 128 px | grip |
| `gs_captains_cutlass` | Captain Cutlass | blade1h | 1 | 192 | 128 px | grip |
| `gs_hanger` | Hunting Hanger | blade1h | 1 | 148 | 128 px | grip |
| `gs_smallsword` | Officer Smallsword | blade1h | 1 | 210 | 128 px | grip |
| `gs_corsair_scimitar` | Corsair Scimitar | blade1h | 1 | 166 | 128 px | grip |
| `gs_naval_dirk` | Midshipman Dirk | blade1h | 1 | 142 | 64 px | grip |
| `gs_rigging_knife` | Rigging Knife | blade1h | 1 | 132 | 64 px | grip |
| `gs_boarding_axe` | Boarding Axe | blade1h | 1 | 80 | 128 px | grip |
| `gs_belaying_pin` | Belaying Pin | blade1h | 1 | 160 | 64 px | grip |
| `gs_cargo_hook` | Cargo Hook | blade1h | 1 | 188 | 64 px | grip |
| `gs_marlinspike` | Marlinspike | blade1h | 1 | 230 | 64 px | grip |
| `gs_boarding_pike` | Boarding Pike | polearm | 2 | 118 | 128 px | grip, grip_off |
| `gs_boat_hook` | Boat Hook | polearm | 2 | 164 | 128 px | grip, grip_off |
| `gs_whaling_harpoon` | Whaling Harpoon | polearm | 2 | 144 | 128 px | grip, grip_off |
| `gs_spontoon` | Officer Spontoon | polearm | 2 | 168 | 128 px | grip, grip_off |
| `gs_shipwright_axe` | Shipwright Broadaxe | hafted2h | 2 | 82 | 128 px | grip, grip_off |
| `gs_ships_maul` | Ship Maul | hafted2h | 2 | 116 | 128 px | grip, grip_off |
| `gs_cannon_rammer` | Cannon Rammer | hafted2h | 2 | 124 | 128 px | grip, grip_off |
| `gs_boat_oar` | Boat Oar | hafted2h | 2 | 92 | 128 px | grip, grip_off |
| `gs_sea_service_pistol` | Sea Service Pistol | flintlock | 1 | 362 | 128 px | grip, muzzle |
| `gs_screw_barrel_pistol` | Screw Barrel Pistol | flintlock | 1 | 334 | 128 px | grip, muzzle |
| `gs_duelling_pistol` | Duelling Pistol | flintlock | 1 | 256 | 128 px | grip, muzzle |
| `gs_double_flintlock` | Double Barrel Flintlock | flintlock | 1 | 398 | 128 px | grip, muzzle |
| `gs_duck_foot_pistol` | Duck Foot Pistol | flintlock | 1 | 336 | 128 px | grip, muzzle |
| `gs_dragon_pistol` | Blunderbuss Pistol | flintlock | 1 | 302 | 128 px | grip, muzzle |
| `gs_pocket_flintlock` | Pocket Flintlock | flintlock | 1 | 180 | 64 px | grip, muzzle |
| `gs_sea_service_musket` | Sea Service Musket | musket | 2 | 300 | 128 px | grip, grip_off, muzzle |
| `gs_bayonet_musket` | Marine Musket and Bayonet | musket | 2 | 396 | 128 px | grip, grip_off, muzzle |
| `gs_jaeger_rifle` | Hunting Flintlock Rifle | musket | 2 | 272 | 128 px | grip, grip_off, muzzle |
| `gs_musketoon` | Short Musketoon | musketoon | 2 | 384 | 128 px | grip, grip_off, muzzle |
| `gs_blunderbuss` | Blunderbuss | musketoon | 2 | 304 | 128 px | grip, grip_off, muzzle |
| `gs_volley_gun` | Seven Barrel Volley Gun | musketoon | 2 | 396 | 128 px | grip, grip_off, muzzle |
| `gs_swivel_gun` | Swivel Gun | launcher | 2 | 400 | 128 px | grip, grip_off, muzzle |
| `gs_hand_mortar` | Hand Mortar | launcher | 2 | 388 | 128 px | grip, grip_off, muzzle |
| `gs_iron_grenado` | Iron Grenado | throw | 1 | 176 | 64 px | grip |
| `gs_stinkpot` | Stinkpot | throw | 1 | 260 | 64 px | grip |
| `gs_powder_keg` | Powder Keg Bomb | throw | 1 | 360 | 128 px | grip |
| `gs_rum_bottle` | Rum Fire Bottle | throw | 1 | 166 | 64 px | grip |
| `gs_grappling_hook` | Grappling Hook | throw | 1 | 338 | 128 px | grip |
| `gs_throwing_knife` | Throwing Knife | throw | 1 | 60 | 64 px | grip |
| `gs_ships_lantern` | Ship Lantern | lantern | 1 | 280 | 128 px | grip |
| `gs_spyglass` | Spyglass | instrument | 1 | 216 | 128 px | grip |
| `gs_powder_horn` | Powder Horn | instrument | 1 | 264 | 128 px | grip |
| `gs_brass_compass` | Brass Compass | instrument | 1 | 188 | 128 px | grip |
| `gs_watch_glass` | Watch Hourglass | instrument | 1 | 228 | 128 px | grip |
| `gs_loading_ramrod` | Loading Ramrod | instrument | 1 | 60 | 128 px | grip |

## Putting a weapon in a hand

Every piece's **origin is the centre of its main grip**, and a node named `grip` sits there. In the piece's own space (glTF, Godot,
Unity) the blade, the haft or the head points **+Y** from the fist and the cutting edge **+X** (in Blender: +Z and +X). The guns lie
with the barrel along **+X** and the grip along **+Y**, so the same mount points the barrel where the knuckles point.

**Godot 4:**

```gdscript
var Attach = load("res://godot/grapeshot_attach.gd")
var cutlass = load("res://models/gs_naval_cutlass/gs_naval_cutlass.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", cutlass, Attach.FPS_GRIP_R)   # the first-person arms below
var gun = load("res://models/gs_sea_service_pistol/gs_sea_service_pistol.glb").instantiate()
var muzzle: Node3D = Attach.point(gun, "muzzle")                    # smoke, flash or a ray from here
var second: Node3D = Attach.off_hand(musket)                        # where the left hand goes on a two-handed weapon
```

`attach()` adds a `BoneAttachment3D` on the bone and a `WeaponMount` node whose transform turns the weapon so it follows the hand's
thumb side and its knuckles, with the grip in the closed fist.

**Our PSX character packs** use the same hand bones (`DEF-hand.R` / `DEF-hand.L`): pass `Attach.CHARACTER_GRIP_R` or `_L`. The
grip offset was measured on one body, so nudge it a few millimetres if a different body's hand closes elsewhere.

**Any other rig (Unity, Unreal, your own):** make the weapon a child of the hand bone (a socket in Unreal), move it so its origin sits
in the palm, and rotate it until +Y follows the direction the fingers wrap around and +X points where the knuckles point.

## The first-person arms

`FPS_Rig` has 9 bones: `fps_camera`, and `DEF-shoulder`, `DEF-upper_arm`, `DEF-forearm`, `DEF-hand` for each side (`.L`, `.R`).
The arms were animated for a camera at the rig's origin looking forward (Godot: -Z, Blender: +Y). In Godot, instance
`fps_arms_skin0.glb` as a child of your `Camera3D` at the origin, play a clip on its `AnimationPlayer`, and attach the weapon to
`DEF-hand.R`. To change skin, use `fps_arms_skin1.glb` / `fps_arms_skin2.glb` and copy the clips across, or swap the
material's texture to `textures/fps_arms_skin1.png` / `textures/fps_arms_skin2.png` (all 3 share one UV layout).

| style | clips |
| --- | --- |
| `blade1h` | `blade1h_block`, `blade1h_draw`, `blade1h_idle`, `blade1h_inspect`, `blade1h_swing` |
| `flintlock` | `flintlock_draw`, `flintlock_fire`, `flintlock_idle`, `flintlock_inspect`, `flintlock_reload`, `flintlock_strike` |
| `hafted2h` | `hafted2h_block`, `hafted2h_draw`, `hafted2h_idle`, `hafted2h_inspect`, `hafted2h_swing` |
| `instrument` | `instrument_draw`, `instrument_idle`, `instrument_inspect`, `instrument_look`, `instrument_show` |
| `lantern` | `lantern_draw`, `lantern_idle`, `lantern_inspect`, `lantern_raise`, `lantern_swing` |
| `launcher` | `launcher_draw`, `launcher_fire`, `launcher_idle`, `launcher_inspect`, `launcher_reload` |
| `musket` | `musket_draw`, `musket_fire`, `musket_idle`, `musket_inspect`, `musket_reload`, `musket_thrust` |
| `musketoon` | `musketoon_draw`, `musketoon_fire`, `musketoon_idle`, `musketoon_inspect`, `musketoon_reload`, `musketoon_shove` |
| `polearm` | `polearm_block`, `polearm_draw`, `polearm_idle`, `polearm_inspect`, `polearm_swing` |
| `throw` | `throw_draw`, `throw_idle`, `throw_inspect`, `throw_light`, `throw_throw` |

Which weapons use which style:

- `blade1h`: Naval Cutlass, Captain Cutlass, Hunting Hanger, Officer Smallsword, Corsair Scimitar, Midshipman Dirk, Rigging Knife, Boarding Axe, Belaying Pin, Cargo Hook, Marlinspike
- `polearm`: Boarding Pike, Boat Hook, Whaling Harpoon, Officer Spontoon
- `hafted2h`: Shipwright Broadaxe, Ship Maul, Cannon Rammer, Boat Oar
- `flintlock`: Sea Service Pistol, Screw Barrel Pistol, Duelling Pistol, Double Barrel Flintlock, Duck Foot Pistol, Blunderbuss Pistol, Pocket Flintlock
- `musket`: Sea Service Musket, Marine Musket and Bayonet, Hunting Flintlock Rifle
- `musketoon`: Short Musketoon, Blunderbuss, Seven Barrel Volley Gun
- `launcher`: Swivel Gun, Hand Mortar
- `throw`: Iron Grenado, Stinkpot, Powder Keg Bomb, Rum Fire Bottle, Grappling Hook, Throwing Knife
- `lantern`: Ship Lantern
- `instrument`: Spyglass, Powder Horn, Brass Compass, Watch Hourglass, Loading Ramrod

**The ramrod reload.** `flintlock_reload`, `musketoon_reload` and `musket_reload` stand the gun on end in front of the camera, pour
powder over the muzzle from a horn and ram twice (the pistols also prime the pan first). Attach `models/gs_powder_horn` and
`models/gs_loading_ramrod` to `DEF-hand.L` with `Attach.FPS_GRIP_L` and show one at a time. The horn: frames 1 to 44 of
`flintlock_reload`, frames 10 to 36 of `musketoon_reload` and `musket_reload`. The ramrod: frames 45 to 87 of
`flintlock_reload`, frames 37 to 79 of `musketoon_reload` and `musket_reload`. The left hand is out of view on the frames where the
two change places. The rod lies along the barrel and goes into the muzzle. One clip fits each class; on the shorter pistols the rod simply
reaches deeper into the barrel.

What the other clips do: `idle` is a slow breathing sway (loop it). In the melee styles `swing` is the attack (a cut for the blades and
the axes, a forward thrust for the pikes), `block` holds the weapon across the view as a guard, `draw` brings it up from below the view
and `inspect` turns it to show each side. The gun styles have `fire` (a kick and a muzzle rise from `muzzle`); `flintlock_strike` is a
blow with the butt of the pistol, `musket_thrust` drives the bayonet forward and `musketoon_shove` pushes an enemy back with the barrel.
`launcher_reload` brings the other hand to the muzzle of the swivel gun or the hand mortar. `throw_light` brings the item to the middle
of the view and the other fist up to its fuse; `throw_throw` goes back over the shoulder and lets go at frame 13 (hide the held mesh and
spawn your projectile there; the hand comes back up from below with the next one). `lantern_raise` lifts the light to see ahead.
`instrument_look` puts the spyglass to the eye and `instrument_show` holds the compass or the watch glass up to read it. Each style was
posed on one representative weapon of its class, so on a much longer or shorter one the second hand can sit a few centimetres off its
`grip_off`.

**What is not included:** the weapons are single meshes, so the cock, the frizzen, the trigger, ropes and the compass needle do not move on
their own, and the glass of the lantern is painted, not a light source (add a light of your own). No sound, particle, smoke, fire or
projectile effect ships.

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the weapon's texture. Parameters:
`snap_resolution` (vertex snapping grid), `affine_strength` (texture warp), `colour_levels` (32 = 15-bit colour), `dither`, `fog_colour`,
`fog_start`, `fog_end`, `brightness`. In Unity or Unreal, set the textures to Point / Nearest filtering with no mipmaps for the same
crisp texels.

## Licence

Use in any number of commercial and non-commercial games and projects, no attribution, no royalty. Do not resell or redistribute the
files themselves as assets. Full text: `LICENSE.txt`.

## How this was made (AI disclosure)

Everything in this pack is AI-generated. The meshes, the arms, their rig and their clips were built by scripts an AI system wrote, in
Blender. Every texture is an AI painting made over the model's own silhouette and projected back onto the mesh: 30 by OpenAI's image model and 22 by FLUX.2 (Black Forest Labs, through Cloudflare Workers AI).
The weapons carry plain descriptive names; no franchise, brand, real person, national flag or real-world marking is used.
No third-party models, textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
