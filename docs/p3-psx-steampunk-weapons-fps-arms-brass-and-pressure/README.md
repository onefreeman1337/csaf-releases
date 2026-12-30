# Gearlock - PSX Steampunk Weapons + FPS Arms: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Gearlock - PSX Steampunk Weapons + FPS Arms  
**Engine:** Any 3D engine (GLB, FBX and OBJ)  
**Store page:** https://csaf.itch.io/gearlock-psx-steampunk-weapons-fps-arms  
**Docs published:** 2026-12-30


---

# Gearlock - PSX Steampunk Weapons + FPS Arms

Core Systems Asset Factory · version 1.0.0

Low poly PlayStation 1 style Victorian steampunk weapons: 20 guns (coil, pressure and grapnel pistols, brass revolvers, repeaters and pneumatic carbines, pressure rifles, the harpoon gun and the saw launcher, long scoped rifles, steam shotguns)
and 20 close-quarters pieces (one-handed sabres, cleavers, spanners and the shock rod, two-handed piston hammer and boiler axe, bombs, the clockwork mine and the gear disc, hand-held instruments),
painted in polished brass, warm copper, dark iron and walnut with pressure gauges, coils and clockwork, every one ready to drop into a
character's hand, plus a rigged pair of first-person arms in 3 looks (waistcoat, flight, brass) that fire, reload, cut, throw and
work an instrument with them.
The names are plain descriptions: no real maker, model name, brand, franchise or marking, and every dial shows invented marks.

## What is inside

- **40 weapons and instruments** in 10 classes: 6 coil, pressure and grapnel pistols, 2 brass revolvers, 4 repeaters and pneumatic carbines, 3 pressure rifles, the harpoon gun and the saw launcher, 2 long scoped rifles, 3 steam shotguns, 8 one-handed sabres, cleavers, spanners and the shock rod, 2 two-handed piston hammer and boiler axe, 5 bombs, the clockwork mine and the gear disc, 5 hand-held instruments.
- **100 to 380 triangles** per piece, one texture each at 64 or 128 px. Use nearest filtering (no
  smoothing): the square texels are the PS1 look.
- **Attach points**: `grip` at the origin of every piece, `muzzle` at the barrel's end of the 20 guns, `grip_off` where the
  second hand goes on the 14 two-handed pieces.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (waistcoat, flight, brass) at 256 px, and
  **50 clips** in 10 styles at 30 frames per second.
- **Formats**: per piece `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 50 clips, skins 1 to 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/gearlock_attach.gd` (puts a piece in a hand in one call, finds its `muzzle` and `grip_off`) and
  `shaders/godot_psx.gdshader` (vertex snap, affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<weapon id>/   <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/fps_arms/      fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/       one .blend per weapon and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                gearlock_attach.gd
shaders/              godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The weapons

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `gl_coil_pistol` | Coil Pistol | pistol | 1 | 248 | 128 px | grip, muzzle |
| `gl_pressure_pistol` | Pressure Pistol | pistol | 1 | 196 | 128 px | grip, muzzle |
| `gl_grapnel_pistol` | Grapnel Pistol | pistol | 1 | 236 | 128 px | grip, muzzle |
| `gl_derringer` | Brass Derringer | pistol | 1 | 140 | 128 px | grip, muzzle |
| `gl_clockwork_repeater` | Clockwork Repeater | pistol | 1 | 180 | 128 px | grip, muzzle |
| `gl_spark_pistol` | Spark Pistol | pistol | 1 | 180 | 128 px | grip, muzzle |
| `gl_gear_revolver` | Gear Cylinder Revolver | revolver | 1 | 336 | 128 px | grip, muzzle |
| `gl_duellist_revolver` | Long Duellist Revolver | revolver | 1 | 256 | 128 px | grip, muzzle |
| `gl_steam_repeater` | Steam Repeater | smg | 2 | 212 | 128 px | grip, grip_off, muzzle |
| `gl_pneumatic_carbine` | Pneumatic Carbine | smg | 2 | 220 | 128 px | grip, grip_off, muzzle |
| `gl_rivet_gun` | Rivet Gun | smg | 2 | 216 | 128 px | grip, grip_off, muzzle |
| `gl_gatling_repeater` | Rotary Repeater | smg | 2 | 324 | 128 px | grip, grip_off, muzzle |
| `gl_pressure_rifle` | Pressure Rifle | rifle | 2 | 252 | 128 px | grip, grip_off, muzzle |
| `gl_harpoon_gun` | Harpoon Gun | rifle | 2 | 220 | 128 px | grip, grip_off, muzzle |
| `gl_saw_launcher` | Saw Blade Launcher | rifle | 2 | 324 | 128 px | grip, grip_off, muzzle |
| `gl_long_rifle` | Brass Scoped Long Rifle | sniper | 2 | 260 | 128 px | grip, grip_off, muzzle |
| `gl_aether_rifle` | Aether Lance Rifle | sniper | 2 | 380 | 128 px | grip, grip_off, muzzle |
| `gl_steam_double` | Steam Double Shotgun | shotgun | 2 | 248 | 128 px | grip, grip_off, muzzle |
| `gl_drum_scattergun` | Drum Scattergun | shotgun | 2 | 220 | 128 px | grip, grip_off, muzzle |
| `gl_boiler_pump` | Boiler Pump Shotgun | shotgun | 2 | 220 | 128 px | grip, grip_off, muzzle |
| `gl_clockwork_sabre` | Clockwork Sabre | blade1h | 1 | 184 | 128 px | grip |
| `gl_saw_cleaver` | Saw Cleaver | blade1h | 1 | 212 | 128 px | grip |
| `gl_cane_sword` | Cane Sword | blade1h | 1 | 106 | 128 px | grip |
| `gl_gear_dagger` | Gear Dagger | blade1h | 1 | 164 | 64 px | grip |
| `gl_spanner` | Engineer's Spanner | blade1h | 1 | 112 | 128 px | grip |
| `gl_rivet_hammer` | Rivet Hammer | blade1h | 1 | 100 | 128 px | grip |
| `gl_shock_rod` | Tesla Shock Rod | blade1h | 1 | 220 | 128 px | grip |
| `gl_brass_cutlass` | Brass Hilt Cutlass | blade1h | 1 | 156 | 128 px | grip |
| `gl_piston_hammer` | Piston Hammer | heavy2h | 2 | 180 | 128 px | grip, grip_off |
| `gl_boiler_axe` | Boiler Axe | heavy2h | 2 | 136 | 128 px | grip, grip_off |
| `gl_smoke_bomb` | Smoke Bomb | throw | 1 | 104 | 64 px | grip |
| `gl_spark_bomb` | Spark Bomb | throw | 1 | 180 | 64 px | grip |
| `gl_clockwork_mine` | Clockwork Mine | throw | 1 | 120 | 128 px | grip |
| `gl_gear_disc` | Throwing Gear | throw | 1 | 192 | 128 px | grip |
| `gl_steam_canister` | Steam Canister | throw | 1 | 132 | 64 px | grip |
| `gl_pocket_watch` | Pocket Watch | instrument | 1 | 180 | 128 px | grip |
| `gl_brass_compass` | Brass Compass | instrument | 1 | 164 | 128 px | grip |
| `gl_aether_gauge` | Aether Gauge | instrument | 1 | 132 | 128 px | grip |
| `gl_oil_can` | Oil Can | instrument | 1 | 104 | 128 px | grip |
| `gl_aether_detector` | Aether Detector | instrument | 1 | 184 | 128 px | grip |

## Putting a weapon in a hand

Every piece's **origin is the centre of its main grip**, and a node named `grip` sits there. In the piece's own space (glTF, Godot,
Unity) a gun's grip points **+Y** (up) and its barrel **+X** (in Blender: +Z and +X). Blades, batons and the other close-quarters pieces
stand along **+Y** from the fist with the edge or face toward **+X**, so one mount fits everything. `muzzle` sits at the end of a
barrel: spawn a muzzle flash, a tracer or a projectile, or cast a ray, from it.

**Godot 4:**

```gdscript
var Attach = load("res://godot/gearlock_attach.gd")
var gun = load("res://models/gl_pressure_pistol/gl_pressure_pistol.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", gun, Attach.FPS_GRIP_R)       # the first-person arms below
var muzzle: Node3D = Attach.muzzle(gun)                             # where your flash and ray start
var rifle = load("res://models/gl_pressure_rifle/gl_pressure_rifle.glb").instantiate()
var second: Node3D = Attach.off_hand(rifle)                         # where the left hand goes on a two-handed piece
var blade = load("res://models/gl_clockwork_sabre/gl_clockwork_sabre.glb").instantiate()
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

- `pistol`: Coil Pistol, Pressure Pistol, Grapnel Pistol, Brass Derringer, Clockwork Repeater, Spark Pistol
- `revolver`: Gear Cylinder Revolver, Long Duellist Revolver
- `smg`: Steam Repeater, Pneumatic Carbine, Rivet Gun, Rotary Repeater
- `rifle`: Pressure Rifle, Harpoon Gun, Saw Blade Launcher
- `sniper`: Brass Scoped Long Rifle, Aether Lance Rifle
- `shotgun`: Steam Double Shotgun, Drum Scattergun, Boiler Pump Shotgun
- `blade1h`: Clockwork Sabre, Saw Cleaver, Cane Sword, Gear Dagger, Engineer's Spanner, Rivet Hammer, Tesla Shock Rod, Brass Hilt Cutlass
- `heavy2h`: Piston Hammer, Boiler Axe
- `throw`: Smoke Bomb, Spark Bomb, Clockwork Mine, Throwing Gear, Steam Canister
- `instrument`: Pocket Watch, Brass Compass, Aether Gauge, Oil Can, Aether Detector

What the clips do: `idle` is a slow breathing sway (loop it), `draw` brings the piece up from below the view and `inspect` turns it to
show each side.
In the gun styles `fire` is one shot's kick and muzzle rise (the `smg` fire is a short burst, loop it while the trigger is held) and
`reload` brings the other hand to the magazine, the cylinder or the loading port and back.
In `blade1h` and `heavy2h` `swing` is the attack (a cut for the blades and the axe, a blow for the hammers, the spanner and the rod) and `block`
holds the weapon across the view as a guard; in `heavy2h` both hands hold the weapon (the second hand at `grip_off`, below the first).
`throw_light` brings the piece to the middle of the view and the other fist up to its top (pulling a pin), and `throw_throw`
goes back over the shoulder and lets go at frame 13 (hide the held mesh and spawn your projectile there; the hand comes back up from
below with the next one).
The `instrument` style is for the hand-held instruments: `look` raises the piece toward the eye, `show` holds it up at the middle
of the view (read a dial, aim the detector, check the time) and `inspect` turns it.
In the one-handed styles the other hand rests low and comes up only when a clip needs it. Each style was posed on one
representative piece of its class, so on a much longer or shorter one the second hand can sit a few centimetres off its `grip_off`.

**What is not included:** the pieces are single meshes, so hammers, cylinders, pumps, bolts, triggers, gears, winding keys, rotary
barrels and the saw disc do not move or turn on their own, no magazine or cartridge appears in the hand, and the dials and gauges are
painted, not live. No muzzle flash, steam, spark, explosion, projectile, glow, particle or sound ships; `muzzle` marks where your own
flash should start.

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
Blender. Every texture is an AI painting made over the model's own silhouette and projected back onto the mesh: all 46 by FLUX.2 (Black Forest Labs, through Cloudflare Workers AI).
The pieces carry plain descriptive names; no real maker, model name, brand, franchise, real person or real-world marking is used.
No third-party models, textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
