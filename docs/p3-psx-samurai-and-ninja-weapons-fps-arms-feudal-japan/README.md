# Tamahagane - PSX Samurai and Ninja Weapons + FPS Arms — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Tamahagane - PSX Samurai and Ninja Weapons + FPS Arms  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Docs published:** 2026-12-16


---

# Tamahagane - PSX Samurai and Ninja Weapons + FPS Arms

Core Systems Asset Factory · version 1.0.0

Low poly PlayStation 1 style weapons of feudal Japan (the katana and its kin, short blades and sickles, spears and polearms, war clubs
and an axe, bows, shuriken and other ninja tools, staves and two matchlock guns) with AI painted textures, every one ready to drop into
a character's hand, plus a rigged pair of first-person arms in 3 sleeves that fight with them. The names are the plain Japanese
names of the weapon types: no franchise, brand, real person, clan crest or real-world marking.

## What is inside

- **41 weapons** in 9 classes: 6 two-handed swords, 9 one-handed blades and tools, 6 spears and polearms, 4 heavy hafted weapons, 2 bows, 10 thrown weapons and ninja tools, 2 staves, 1 matchlock long gun, 1 matchlock pistol.
- **60 to 360 triangles** per weapon, one texture each at 64 or 128 px. Use nearest filtering (no
  smoothing): the square texels are the PS1 look.
- **Attach points**: `grip` at the origin of every weapon, `grip_off` where the second hand goes on the 19 two-handed
  weapons, `nock` where the string is drawn on the 2 bows and `muzzle` at the end of the barrel on the 2 matchlocks.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (kimono, armour, shinobi) at 256 px, and
  **45 clips** in 9 styles at 30 frames per second: two-handed sword cuts and guards, one-handed
  blade cuts, spear thrusts, club swings, a bow aim and release, a throw, staff strikes and matchlock fire and reload.
- **Formats**: per weapon `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 45 clips, skins 1 to 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/tamahagane_attach.gd` (puts a weapon in a hand in one call, finds its `grip_off` and its other points) and
  `shaders/godot_psx.gdshader` (vertex snap, affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<weapon id>/   <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/fps_arms/      fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/       one .blend per weapon and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                tamahagane_attach.gd
shaders/              godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The weapons

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `tg_katana` | Katana | heavy2h | 2 | 148 | 128 px | grip, grip_off |
| `tg_nodachi` | Nodachi | heavy2h | 2 | 148 | 128 px | grip, grip_off |
| `tg_tachi` | Tachi | heavy2h | 2 | 164 | 128 px | grip, grip_off |
| `tg_ninjato` | Ninjato | heavy2h | 2 | 68 | 128 px | grip, grip_off |
| `tg_nagamaki` | Nagamaki | heavy2h | 2 | 148 | 128 px | grip, grip_off |
| `tg_bokken` | Bokken | heavy2h | 2 | 100 | 128 px | grip, grip_off |
| `tg_wakizashi` | Wakizashi | blade1h | 1 | 148 | 64 px | grip |
| `tg_tanto` | Tanto | blade1h | 1 | 148 | 64 px | grip |
| `tg_kaiken` | Kaiken | blade1h | 1 | 120 | 64 px | grip |
| `tg_kama` | Kama | blade1h | 1 | 64 | 64 px | grip |
| `tg_kusarigama` | Kusarigama | blade1h | 1 | 152 | 128 px | grip |
| `tg_jutte` | Jutte | blade1h | 1 | 136 | 64 px | grip |
| `tg_tessen` | Tessen War Fan | blade1h | 1 | 104 | 128 px | grip |
| `tg_nata` | Nata | blade1h | 1 | 120 | 64 px | grip |
| `tg_kiseru` | Kiseru War Pipe | blade1h | 1 | 134 | 64 px | grip |
| `tg_yari` | Yari | polearm | 2 | 118 | 128 px | grip, grip_off |
| `tg_jumonji_yari` | Jumonji Cross Spear | polearm | 2 | 112 | 128 px | grip, grip_off |
| `tg_naginata` | Naginata | polearm | 2 | 140 | 128 px | grip, grip_off |
| `tg_bisento` | Bisento | polearm | 2 | 140 | 128 px | grip, grip_off |
| `tg_kamayari` | Kamayari Hook Spear | polearm | 2 | 100 | 128 px | grip, grip_off |
| `tg_sasumata` | Sasumata Catching Pole | polearm | 2 | 220 | 128 px | grip, grip_off |
| `tg_kanabo` | Kanabo | hafted2h | 2 | 196 | 128 px | grip, grip_off |
| `tg_tetsubo` | Tetsubo | hafted2h | 2 | 210 | 128 px | grip, grip_off |
| `tg_masakari` | Masakari War Axe | hafted2h | 2 | 100 | 128 px | grip, grip_off |
| `tg_otsuchi` | Otsuchi War Mallet | hafted2h | 2 | 88 | 128 px | grip, grip_off |
| `tg_yumi` | Yumi Longbow | bow | 1 | 172 | 128 px | grip, nock |
| `tg_hankyu` | Hankyu Half Bow | bow | 1 | 114 | 64 px | grip, nock |
| `tg_juji_shuriken` | Four Point Shuriken | throw | 1 | 64 | 64 px | grip |
| `tg_happo_shuriken` | Eight Point Shuriken | throw | 1 | 80 | 64 px | grip |
| `tg_bo_shuriken` | Bo Shuriken Spike | throw | 1 | 104 | 64 px | grip |
| `tg_kunai` | Kunai | throw | 1 | 140 | 64 px | grip |
| `tg_makibishi` | Makibishi Caltrops | throw | 1 | 180 | 64 px | grip |
| `tg_smoke_bomb` | Smoke Bomb | throw | 1 | 144 | 64 px | grip |
| `tg_horokubiya` | Horokubiya Fire Pot | throw | 1 | 212 | 64 px | grip |
| `tg_uchine` | Uchine Hand Dart | throw | 1 | 76 | 64 px | grip |
| `tg_kaginawa` | Kaginawa Grappling Hook | throw | 1 | 356 | 128 px | grip |
| `tg_manriki` | Manriki Weighted Chain | throw | 1 | 276 | 64 px | grip |
| `tg_bo_staff` | Bo Staff | staff | 2 | 60 | 128 px | grip, grip_off |
| `tg_shakujo` | Shakujo Ringed Staff | staff | 2 | 360 | 128 px | grip, grip_off |
| `tg_tanegashima` | Tanegashima Matchlock | rifle | 2 | 200 | 128 px | grip, grip_off, muzzle |
| `tg_bajo_zutsu` | Bajo-zutsu Matchlock Pistol | pistol | 1 | 176 | 64 px | grip, muzzle |

## Putting a weapon in a hand

Every weapon's **origin is the centre of its main grip**, and a node named `grip` sits there. In the weapon's own space (glTF, Godot,
Unity) the blade, the haft or the head points **+Y** from the fist and the cutting edge **+X** (in Blender: +Z and +X). The two matchlocks
lie with the barrel along **+X** and the grip along **+Y**, so the same mount points the barrel where the knuckles point.

**Godot 4:**

```gdscript
var Attach = load("res://godot/tamahagane_attach.gd")
var sword = load("res://models/tg_katana/tg_katana.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", sword, Attach.FPS_GRIP_R)   # the first-person arms below
var second: Node3D = Attach.off_hand(sword)                       # where the left hand goes
var gun = load("res://models/tg_tanegashima/tg_tanegashima.glb").instantiate()
var muzzle: Node3D = Attach.point(gun, "muzzle")                  # smoke, flash or a ray from here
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
`DEF-hand.R` (bows: `DEF-hand.L`). To change skin, use `fps_arms_skin1.glb` / `fps_arms_skin2.glb` and copy the clips across, or swap the
material's texture to `textures/fps_arms_skin1.png` / `textures/fps_arms_skin2.png` (all 3 share one UV layout).

| style | clips |
| --- | --- |
| `blade1h` | `blade1h_block`, `blade1h_draw`, `blade1h_idle`, `blade1h_inspect`, `blade1h_swing` |
| `bow` | `bow_block`, `bow_draw`, `bow_idle`, `bow_inspect`, `bow_swing` |
| `hafted2h` | `hafted2h_block`, `hafted2h_draw`, `hafted2h_idle`, `hafted2h_inspect`, `hafted2h_swing` |
| `heavy2h` | `heavy2h_block`, `heavy2h_draw`, `heavy2h_idle`, `heavy2h_inspect`, `heavy2h_swing` |
| `pistol` | `pistol_draw`, `pistol_fire`, `pistol_idle`, `pistol_inspect`, `pistol_reload` |
| `polearm` | `polearm_block`, `polearm_draw`, `polearm_idle`, `polearm_inspect`, `polearm_swing` |
| `rifle` | `rifle_draw`, `rifle_fire`, `rifle_idle`, `rifle_inspect`, `rifle_reload` |
| `staff` | `staff_block`, `staff_draw`, `staff_idle`, `staff_inspect`, `staff_swing` |
| `throw` | `throw_draw`, `throw_idle`, `throw_inspect`, `throw_light`, `throw_throw` |

Which weapons use which style:

- `heavy2h`: Katana, Nodachi, Tachi, Ninjato, Nagamaki, Bokken
- `blade1h`: Wakizashi, Tanto, Kaiken, Kama, Kusarigama, Jutte, Tessen War Fan, Nata, Kiseru War Pipe
- `polearm`: Yari, Jumonji Cross Spear, Naginata, Bisento, Kamayari Hook Spear, Sasumata Catching Pole
- `hafted2h`: Kanabo, Tetsubo, Masakari War Axe, Otsuchi War Mallet
- `bow`: Yumi Longbow, Hankyu Half Bow
- `throw`: Four Point Shuriken, Eight Point Shuriken, Bo Shuriken Spike, Kunai, Makibishi Caltrops, Smoke Bomb, Horokubiya Fire Pot, Uchine Hand Dart, Kaginawa Grappling Hook, Manriki Weighted Chain
- `staff`: Bo Staff, Shakujo Ringed Staff
- `rifle`: Tanegashima Matchlock
- `pistol`: Bajo-zutsu Matchlock Pistol

What the clips do: `idle` is a slow breathing sway (loop it). In the melee styles `swing` is the attack (a cut for the swords, the
blades and the clubs, a forward thrust for the spears and polearms, a forward strike for the staves), `block` holds the weapon across the
view as a guard, `draw` brings it up from below the view and `inspect` turns it to show each side. In `heavy2h`, `hafted2h`,
`polearm` and `staff` both hands hold the weapon (the second hand at `grip_off`); in `blade1h` and `throw` the other hand rests low.
`bow_swing` is an aim and release with the bow in the LEFT hand: it rises to eye line, holds, kicks forward on the release and settles,
while the right hand rests low; the bows are static meshes, so their string does not bend (for a full draw, add a bone to the string or
swap in a drawn-bow mesh). `throw_throw` goes back over the shoulder and lets go at frame 13 (hide the held mesh and spawn your
projectile there; the hand comes back up from below with the next one); `throw_light` brings the item to the middle of the view and the
other fist up to it (lighting the fuse of the fire pot or the smoke bomb). `rifle` and `pistol` have `fire` (a kick and a muzzle rise
from `muzzle`) and `reload` (a cant and a dip with the other hand at the lock: a short gesture, not a full muzzle-loading sequence with
a ramrod). Each style was posed on one representative weapon of its class, so on a much longer or shorter one the second hand can sit a
few centimetres off its `grip_off`.

**What is not included:** the weapons are single meshes, so chains, cords, rings and the rope do not move on their own, and the fan
does not fold. No sound, particle, smoke, fire or projectile effect ships.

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
Blender. Every texture is an AI painting made over the model's own silhouette and projected back onto the mesh: 27 by OpenAI's image model and 20 by FLUX.2 (Black Forest Labs, through Cloudflare Workers AI).
The weapons carry the plain names of their types; no franchise, brand, real person, clan crest or real-world marking is used.
No third-party models, textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
