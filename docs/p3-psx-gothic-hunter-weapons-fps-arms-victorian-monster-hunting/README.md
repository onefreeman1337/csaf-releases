# Nightwarden - PSX Gothic Hunter Weapons + FPS Arms — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Nightwarden - PSX Gothic Hunter Weapons + FPS Arms  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Docs published:** 2026-12-21


---

# Nightwarden - PSX Gothic Hunter Weapons + FPS Arms

Core Systems Asset Factory · version 1.0.0

Low poly PlayStation 1 style weapons and holy tools of a Victorian monster hunter (a cane sword, a rapier, silver knives, ash stakes
and a mallet, a war scythe, crossbows, flintlock and pepperbox pistols, a howdah pistol, a long rifle, scatter guns, crosses, a
monstrance, prayer books, holy water, a bullseye lantern, a censer and a magnifying glass) with AI painted textures, every one ready
to drop into a character's hand, plus a rigged pair of first-person arms in 3 sleeves that fight, shoot, ward and read with them.
The names are plain descriptions: no franchise, brand, real person, church emblem or real-world marking.

## What is inside

- **40 weapons and tools** in 15 classes: 10 swords, knives, stakes and one-handed tools, 2 scythes and spears, 1 two-handed war hammer, 3 crossbows, 3 flintlock pistols, 1 pepperbox revolver, 1 double barrelled howdah pistol, 1 long rifle, 2 short scatter guns, 4 crosses and holy relics, 2 prayer books and journals, 3 flasks and vials, 3 thrown bombs and knives, 3 lanterns, censers and charms, 1 magnifying glass.
- **74 to 376 triangles** per piece, one texture each at 64 or 128 px. Use nearest filtering (no
  smoothing): the square texels are the PS1 look.
- **Attach points**: `grip` at the origin of every piece, `grip_off` where the second hand goes on the 9 two-handed
  weapons, `muzzle` at the end of the barrel on the 8 guns and `cast` where a ward or a blessing starts on the 6 crosses,
  relics and books.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (greatcoat, waistcoat, gauntlet) at 256 px, and
  **79 clips** in 15 styles at 30 frames per second: blade cuts and guards, spear thrusts, hammer
  blows, crossbow shots, pistol and rifle fire with full reloads, a cross held up and swept in a blessing, a book raised and its page
  turned, a flask drunk or thrown, a bomb lit and thrown, a lantern raised and a magnifying glass put to the eye.
- **Formats**: per piece `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 79 clips, skins 1 to 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/nightwarden_attach.gd` (puts a weapon in a hand in one call, finds its `grip_off`, its `muzzle` and its `cast` point) and
  `shaders/godot_psx.gdshader` (vertex snap, affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<weapon id>/   <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/fps_arms/      fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/       one .blend per weapon and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                nightwarden_attach.gd
shaders/              godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The weapons and tools

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `nw_cane_sword` | Sword Cane | blade1h | 1 | 150 | 128 px | grip |
| `nw_hunter_rapier` | Hunter Rapier | blade1h | 1 | 178 | 128 px | grip |
| `nw_silver_dagger` | Silver Dagger | blade1h | 1 | 150 | 64 px | grip |
| `nw_ash_stake` | Ash Stake | blade1h | 1 | 112 | 64 px | grip |
| `nw_stake_mallet` | Stake Mallet | blade1h | 1 | 118 | 128 px | grip |
| `nw_bone_saw` | Bone Saw | blade1h | 1 | 188 | 64 px | grip |
| `nw_butchers_cleaver` | Butcher Cleaver | blade1h | 1 | 76 | 64 px | grip |
| `nw_hunting_sabre` | Hunting Sabre | blade1h | 1 | 140 | 128 px | grip |
| `nw_silver_hatchet` | Silvered Hatchet | blade1h | 1 | 74 | 128 px | grip |
| `nw_pitch_torch` | Pitch Torch | blade1h | 1 | 136 | 64 px | grip |
| `nw_war_scythe` | War Scythe | polearm | 2 | 128 | 128 px | grip, grip_off |
| `nw_boar_spear` | Boar Spear | polearm | 2 | 142 | 128 px | grip, grip_off |
| `nw_silver_warhammer` | Silvered War Hammer | hafted2h | 2 | 124 | 128 px | grip, grip_off |
| `nw_hunters_crossbow` | Hunter Crossbow | crossbow | 2 | 186 | 128 px | grip, grip_off |
| `nw_repeating_crossbow` | Repeating Crossbow | crossbow | 2 | 222 | 128 px | grip, grip_off |
| `nw_stake_crossbow` | Stake Crossbow | crossbow | 2 | 354 | 128 px | grip, grip_off |
| `nw_hunters_flintlock` | Hunter Flintlock | flintlock | 1 | 296 | 128 px | grip, muzzle |
| `nw_horse_pistol` | Horse Pistol | flintlock | 1 | 326 | 128 px | grip, muzzle |
| `nw_coat_pistol` | Coat Pistol | flintlock | 1 | 286 | 128 px | grip, muzzle |
| `nw_pepperbox` | Pepperbox Pistol | sixgun | 1 | 248 | 128 px | grip, muzzle |
| `nw_howdah_pistol` | Howdah Pistol | pistol | 1 | 224 | 128 px | grip, muzzle |
| `nw_long_rifle` | Hunter Long Rifle | musket | 2 | 288 | 128 px | grip, grip_off, muzzle |
| `nw_double_coach_gun` | Double Flint Coach Gun | musketoon | 2 | 376 | 128 px | grip, grip_off, muzzle |
| `nw_spiked_blunderbuss` | Spiked Blunderbuss | musketoon | 2 | 324 | 128 px | grip, grip_off, muzzle |
| `nw_hunter_crucifix` | Hunter Crucifix | relic | 1 | 150 | 128 px | grip, cast |
| `nw_hawthorn_cross` | Hawthorn Cross | relic | 1 | 92 | 128 px | grip, cast |
| `nw_monstrance` | Sunburst Monstrance | relic | 1 | 302 | 128 px | grip, cast |
| `nw_reliquary` | Reliquary | relic | 1 | 134 | 128 px | grip, cast |
| `nw_prayer_book` | Hunter Prayer Book | tome | 1 | 108 | 128 px | grip, cast |
| `nw_bestiary_journal` | Bestiary Journal | tome | 1 | 84 | 128 px | grip, cast |
| `nw_holy_water_flask` | Holy Water Flask | potion | 1 | 114 | 64 px | grip |
| `nw_blessed_oil_vial` | Blessed Oil Vial | potion | 1 | 104 | 64 px | grip |
| `nw_tincture_bottle` | Wolfsbane Tincture | potion | 1 | 90 | 64 px | grip |
| `nw_holy_water_bomb` | Holy Water Bomb | throw | 1 | 304 | 64 px | grip |
| `nw_lamp_oil_bomb` | Lamp Oil Bomb | throw | 1 | 118 | 64 px | grip |
| `nw_silver_throwing_knife` | Silver Throwing Knife | throw | 1 | 112 | 64 px | grip |
| `nw_bullseye_lantern` | Bullseye Lantern | lantern | 1 | 208 | 128 px | grip |
| `nw_warding_censer` | Warding Censer | lantern | 1 | 268 | 128 px | grip |
| `nw_garlic_string` | Garlic String | lantern | 1 | 310 | 128 px | grip |
| `nw_magnifying_glass` | Investigator Magnifier | instrument | 1 | 162 | 128 px | grip |

## Putting a weapon in a hand

Every piece's **origin is the centre of its main grip**, and a node named `grip` sits there. In the piece's own space (glTF, Godot,
Unity) the blade, the haft or the head points **+Y** from the fist and the cutting edge **+X** (in Blender: +Z and +X). The guns lie
with the barrel along **+X** and the grip along **+Y**, so the same mount points the barrel where the knuckles point.

**Godot 4:**

```gdscript
var Attach = load("res://godot/nightwarden_attach.gd")
var sabre = load("res://models/nw_hunting_sabre/nw_hunting_sabre.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", sabre, Attach.FPS_GRIP_R)     # the first-person arms below
var rifle = load("res://models/nw_long_rifle/nw_long_rifle.glb").instantiate()
var muzzle: Node3D = Attach.point(rifle, "muzzle")                  # smoke, flash or a ray from here
var second: Node3D = Attach.off_hand(rifle)                         # where the left hand goes on a two-handed weapon
var cross = load("res://models/nw_hunter_crucifix/nw_hunter_crucifix.glb").instantiate()
var ward: Node3D = Attach.point(cross, "cast")                      # a glow, a light or a ray from here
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
| `crossbow` | `crossbow_block`, `crossbow_draw`, `crossbow_idle`, `crossbow_inspect`, `crossbow_swing` |
| `flintlock` | `flintlock_draw`, `flintlock_fire`, `flintlock_idle`, `flintlock_inspect`, `flintlock_reload`, `flintlock_strike` |
| `hafted2h` | `hafted2h_block`, `hafted2h_draw`, `hafted2h_idle`, `hafted2h_inspect`, `hafted2h_swing` |
| `instrument` | `instrument_draw`, `instrument_idle`, `instrument_inspect`, `instrument_look`, `instrument_show` |
| `lantern` | `lantern_draw`, `lantern_idle`, `lantern_inspect`, `lantern_raise`, `lantern_swing` |
| `musket` | `musket_draw`, `musket_fire`, `musket_idle`, `musket_inspect`, `musket_reload`, `musket_thrust` |
| `musketoon` | `musketoon_draw`, `musketoon_fire`, `musketoon_idle`, `musketoon_inspect`, `musketoon_reload`, `musketoon_shove` |
| `pistol` | `pistol_draw`, `pistol_fire`, `pistol_idle`, `pistol_inspect`, `pistol_reload` |
| `polearm` | `polearm_block`, `polearm_draw`, `polearm_idle`, `polearm_inspect`, `polearm_swing` |
| `potion` | `potion_draw`, `potion_drink`, `potion_idle`, `potion_inspect`, `potion_throw` |
| `relic` | `relic_bless`, `relic_draw`, `relic_idle`, `relic_inspect`, `relic_present` |
| `sixgun` | `sixgun_draw`, `sixgun_fan`, `sixgun_fire`, `sixgun_idle`, `sixgun_inspect`, `sixgun_reload` |
| `throw` | `throw_draw`, `throw_idle`, `throw_inspect`, `throw_light`, `throw_throw` |
| `tome` | `tome_draw`, `tome_idle`, `tome_inspect`, `tome_raise`, `tome_turn` |

Which weapons use which style:

- `blade1h`: Sword Cane, Hunter Rapier, Silver Dagger, Ash Stake, Stake Mallet, Bone Saw, Butcher Cleaver, Hunting Sabre, Silvered Hatchet, Pitch Torch
- `polearm`: War Scythe, Boar Spear
- `hafted2h`: Silvered War Hammer
- `crossbow`: Hunter Crossbow, Repeating Crossbow, Stake Crossbow
- `flintlock`: Hunter Flintlock, Horse Pistol, Coat Pistol
- `sixgun`: Pepperbox Pistol
- `pistol`: Howdah Pistol
- `musket`: Hunter Long Rifle
- `musketoon`: Double Flint Coach Gun, Spiked Blunderbuss
- `relic`: Hunter Crucifix, Hawthorn Cross, Sunburst Monstrance, Reliquary
- `tome`: Hunter Prayer Book, Bestiary Journal
- `potion`: Holy Water Flask, Blessed Oil Vial, Wolfsbane Tincture
- `throw`: Holy Water Bomb, Lamp Oil Bomb, Silver Throwing Knife
- `lantern`: Bullseye Lantern, Warding Censer, Garlic String
- `instrument`: Investigator Magnifier

What the clips do: `idle` is a slow breathing sway (loop it), `draw` brings the piece up from below the view and `inspect` turns it
to show each side. In the melee styles `swing` is the attack (a cut for the blades and the hatchet, a downward blow for the war hammer,
a forward thrust for the spear and the scythe) and `block` holds the weapon across the view as a guard. `crossbow_swing` is the shot:
a short kick and lift at frame 7 (loose your bolt there); `crossbow_block` turns the stock across the view as a guard.

The guns: `fire` is a kick and a muzzle rise (spawn smoke or a flash from `muzzle` at frame 3). `flintlock_reload`, `musket_reload`
and `musketoon_reload` stand the gun on end in front of the camera while the left hand pours powder over the muzzle and rams twice
(the pistols also prime the pan first). This pack ships no powder horn or ramrod piece: the left hand makes the gestures empty, so
attach a horn or a rod of your own to `DEF-hand.L` with `Attach.FPS_GRIP_L` if you want one seen. `flintlock_strike` is a blow with
the butt of the pistol, `musket_thrust` jabs the muzzle forward and `musketoon_shove` pushes an enemy back with the barrel (the spiked
blunderbuss leads with its spike). `sixgun_fan` drops the pepperbox to the hip and fires three shots while the other hand strokes the
hammer back; `sixgun_reload` tips it up and brings the other hand to the side of the barrels. `pistol_reload` lifts the howdah pistol,
turns its side to the camera and brings the left hand up under the grip and back.

The holy tools: `relic_present` holds the cross or relic up high at the centre with a small push forward (a ward or a reveal);
`relic_bless` sweeps it in an arc from right to left across the view and back. The books are held up in the LEFT hand with the front
cover toward the view: `tome_raise` brings the book to the middle of the view, `tome_turn` brings the right hand to the book's right
edge and sweeps it to the left edge (a page turn gesture over the closed book). `potion_throw` goes back over the shoulder and lets go
at frame 13 (hide the held mesh and spawn your projectile there); `potion_drink` brings the flask up under the view and tips it toward the
camera, held from frame 18 to 30. `throw_light` brings the bomb to the middle of the view and the other fist up to its top (the lamp oil bomb's rag, the holy water bomb's cork); `throw_throw` goes back over the shoulder
and lets go at frame 13. `lantern_raise` lifts the light to see ahead and `lantern_swing` swings it (the censer's sway). `instrument_look` brings the magnifying glass up close to the
eye and `instrument_show` holds it out to read through. Each style was posed on one representative piece of its class, so on a much
longer or shorter one the second hand can sit a few centimetres off its `grip_off`.

**What is not included:** the weapons are single meshes, so cocks, hammers, triggers, chains and the crossbow strings do not move on
their own, and the lantern and censer glow is painted, not a light source (add a light of your own). No sound, particle, smoke, fire,
spell effect or projectile ships; `cast` marks where your own effect starts.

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
Blender. Every texture is an AI painting made over the model's own silhouette and projected back onto the mesh: 24 by OpenAI's image model and 22 by FLUX.2 (Black Forest Labs, through Cloudflare Workers AI).
The weapons carry plain descriptive names; no franchise, brand, real person, church emblem or real-world marking is used.
No third-party models, textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
