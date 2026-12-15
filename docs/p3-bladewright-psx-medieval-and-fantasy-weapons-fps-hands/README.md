# Bladewright: 44 PSX Medieval Weapons + FPS Hands — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Bladewright: 44 PSX Medieval Weapons + FPS Hands  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/bladewright-psx-medieval-weapons-fps-hands  
**Docs published:** 2026-12-15


---

# Bladewright - PSX Medieval and Fantasy Weapons + FPS Hands

Core Systems Asset Factory · version 1.0.1

Low poly PlayStation 1 style weapons with AI painted textures, every one ready to drop into a character's hand, plus a rigged pair of
first-person arms that hold them.

## What is inside

- **44 weapons** in 8 classes: 9 swords, 6 daggers, 5 axes, 5 maces, hammers and clubs, 5 polearms, 2 bows and a crossbow, 6 shields, 4 staves and a wand.
- **52 to 190 triangles** per weapon, one texture each at 64 or 128 px. Use nearest filtering (no
  smoothing): the square texels are the PS1 look.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (knight, ranger, mage) at 256 px, and **40 clips**
  (8 weapon styles x idle, swing, block, draw, inspect) at 30 frames per second.
- **Formats**: per weapon `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 40 clips, skins 1 and 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/bladewright_attach.gd` (puts a weapon in a hand in one call) and `shaders/godot_psx.gdshader` (vertex snap, affine
  texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<weapon id>/   <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/fps_arms/      fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/       one .blend per weapon and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                bladewright_attach.gd
shaders/              godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The weapons

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `bw_arming_sword` | Arming Sword | sword | 1 | 134 | 128 px | grip |
| `bw_longsword` | Longsword | sword | 2 | 142 | 128 px | grip, grip_off |
| `bw_broadsword` | Broadsword | sword | 1 | 150 | 128 px | grip |
| `bw_falchion` | Falchion | sword | 1 | 140 | 128 px | grip |
| `bw_scimitar` | Scimitar | sword | 1 | 156 | 128 px | grip |
| `bw_greatsword` | Greatsword | sword | 2 | 182 | 128 px | grip, grip_off |
| `bw_rapier` | Rapier | sword | 1 | 178 | 128 px | grip |
| `bw_runeblade` | Runeblade | sword | 1 | 140 | 128 px | grip |
| `bw_flamberge` | Flamberge | sword | 2 | 190 | 128 px | grip, grip_off |
| `bw_dagger` | Dagger | dagger | 1 | 142 | 64 px | grip |
| `bw_dirk` | Dirk | dagger | 1 | 164 | 64 px | grip |
| `bw_stiletto` | Stiletto | dagger | 1 | 142 | 64 px | grip |
| `bw_kris` | Kris | dagger | 1 | 158 | 64 px | grip |
| `bw_bone_knife` | Bone Knife | dagger | 1 | 120 | 64 px | grip |
| `bw_ritual_knife` | Ritual Knife | dagger | 1 | 156 | 64 px | grip |
| `bw_hand_axe` | Hand Axe | axe | 1 | 90 | 128 px | grip |
| `bw_bearded_axe` | Bearded Axe | axe | 1 | 94 | 128 px | grip |
| `bw_battle_axe` | Battle Axe | axe | 1 | 114 | 128 px | grip |
| `bw_greataxe` | Greataxe | axe | 2 | 96 | 128 px | grip, grip_off |
| `bw_war_hatchet` | War Hatchet | axe | 1 | 94 | 128 px | grip |
| `bw_flanged_mace` | Flanged Mace | mace | 1 | 166 | 128 px | grip |
| `bw_morning_star` | Morning Star | mace | 1 | 124 | 128 px | grip |
| `bw_war_hammer` | War Hammer | mace | 1 | 56 | 128 px | grip |
| `bw_maul` | Great Maul | mace | 2 | 100 | 128 px | grip, grip_off |
| `bw_spiked_club` | Spiked Club | mace | 1 | 120 | 128 px | grip |
| `bw_spear` | Spear | polearm | 2 | 118 | 128 px | grip, grip_off |
| `bw_winged_spear` | Winged Spear | polearm | 2 | 142 | 128 px | grip, grip_off |
| `bw_halberd` | Halberd | polearm | 2 | 102 | 128 px | grip, grip_off |
| `bw_trident` | Trident | polearm | 2 | 120 | 128 px | grip, grip_off |
| `bw_war_scythe` | War Scythe | polearm | 2 | 90 | 128 px | grip, grip_off |
| `bw_short_bow` | Short Bow | bow | 1 | 114 | 128 px | grip, nock |
| `bw_longbow` | Longbow | bow | 1 | 114 | 128 px | grip, nock |
| `bw_crossbow` | Crossbow | bow | 2 | 114 | 128 px | grip, grip_off |
| `bw_round_shield` | Round Shield | shield | 1 | 146 | 128 px | grip |
| `bw_heater_shield` | Heater Shield | shield | 1 | 52 | 128 px | grip |
| `bw_kite_shield` | Kite Shield | shield | 1 | 104 | 128 px | grip |
| `bw_buckler` | Buckler | shield | 1 | 134 | 128 px | grip |
| `bw_tower_shield` | Tower Shield | shield | 1 | 88 | 128 px | grip |
| `bw_spiked_targe` | Spiked Targe | shield | 1 | 152 | 128 px | grip |
| `bw_druid_staff` | Druid Staff | staff | 2 | 130 | 128 px | grip, grip_off |
| `bw_necro_staff` | Necromancer Staff | staff | 2 | 168 | 128 px | grip, grip_off |
| `bw_pilgrim_crook` | Pilgrim's Crook | staff | 2 | 172 | 128 px | grip, grip_off |
| `bw_shaman_staff` | Shaman Staff | staff | 2 | 152 | 128 px | grip, grip_off |
| `bw_wand` | Wand | staff | 1 | 62 | 64 px | grip |

## Putting a weapon in a hand

Every weapon's **origin is the centre of its main grip**, and a node named `grip` sits there. Two-handed weapons also carry
`grip_off`, where the second hand goes; bows carry `nock`, where the string is drawn. In the weapon's own space (glTF, Godot, Unity)
the blade or haft points **+Y** and the cutting edge **+X** (in Blender: +Z and +X).

**Godot 4:**

```gdscript
var Attach = load("res://godot/bladewright_attach.gd")
var sword = load("res://models/bw_arming_sword/bw_arming_sword.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", sword, Attach.FPS_GRIP_R)   # the first-person arms below
```

`attach()` adds a `BoneAttachment3D` on the bone and a `WeaponMount` node whose transform turns the weapon so its blade follows the
hand's thumb and its edge the knuckles, with the grip in the closed fist. We measured it in Godot 4.7 on the arms of this pack: with
`blade1h_idle` playing, the sword's grip landed within a millimetre of where the clip places it, blade direction exact.

**Our PSX character packs** use the same hand bones (`DEF-hand.R` / `DEF-hand.L`): pass `Attach.CHARACTER_GRIP_R` or `_L`. For a
shield on a character's LEFT hand also pass `Attach.SHIELD_BASIS_L` as the last argument, so the painted face points away from the
body. We checked the mount in Blender on eight of our fantasy characters (one and two handed weapons, four shields in the left hand);
the grip offset was measured on one body, so nudge it a few millimetres if a different body's hand closes elsewhere.

**Any other rig (Unity, Unreal, your own):** make the weapon a child of the hand bone (a socket in Unreal), move it so its origin sits
in the palm, and rotate it until +Y follows the direction the fingers wrap around. The grip origin makes this one rotation, not a hunt
for the handle.

## The first-person arms

`FPS_Rig` has 9 bones: `fps_camera`, and `DEF-shoulder`, `DEF-upper_arm`, `DEF-forearm`, `DEF-hand` for each side (`.L`, `.R`).
The arms were animated for a camera at the rig's origin looking forward (Godot: -Z, Blender: +Y). In Godot, instance
`fps_arms_skin0.glb` as a child of your `Camera3D` at the origin, play a clip on its `AnimationPlayer`, and attach the weapon to
`DEF-hand.R` (bows and shields: `DEF-hand.L`). To change skin, use `fps_arms_skin1.glb` / `skin2.glb` and copy the clips across,
or swap the material's texture to `textures/fps_arms_skin1.png` / `skin2.png` (all three share one UV layout).

| style | clips |
| --- | --- |
| `blade1h` | `blade1h_block`, `blade1h_draw`, `blade1h_idle`, `blade1h_inspect`, `blade1h_swing` |
| `bow` | `bow_block`, `bow_draw`, `bow_idle`, `bow_inspect`, `bow_swing` |
| `crossbow` | `crossbow_block`, `crossbow_draw`, `crossbow_idle`, `crossbow_inspect`, `crossbow_swing` |
| `hafted2h` | `hafted2h_block`, `hafted2h_draw`, `hafted2h_idle`, `hafted2h_inspect`, `hafted2h_swing` |
| `heavy2h` | `heavy2h_block`, `heavy2h_draw`, `heavy2h_idle`, `heavy2h_inspect`, `heavy2h_swing` |
| `polearm` | `polearm_block`, `polearm_draw`, `polearm_idle`, `polearm_inspect`, `polearm_swing` |
| `shield` | `shield_block`, `shield_draw`, `shield_idle`, `shield_inspect`, `shield_swing` |
| `staff` | `staff_block`, `staff_draw`, `staff_idle`, `staff_inspect`, `staff_swing` |

Which weapons use which style:

- swords: blade1h (one-handed) or heavy2h (two-handed)
- daggers: blade1h
- axes: blade1h (one-handed) or hafted2h (two-handed)
- maces, hammers and clubs: blade1h (one-handed) or hafted2h (the maul)
- polearms: polearm
- bows and a crossbow: bow (the crossbow: crossbow)
- shields: shield
- staves and a wand: staff (the wand: blade1h)

In the two-handed styles both hands hold the weapon (the second hand at `grip_off`); in `blade1h` and `shield` the other hand rests
low in the view. The bows are static meshes, so their string does not bend: `bow_swing` is an aim and release with the bow alone
(it rises to eye line, holds, kicks forward on the release and settles) while the right hand rests low. For a full draw, add a bone to
the string (or swap in a drawn-bow mesh) and key the right hand to it. The `shield` clips hold the shield in the left hand only; to fight with a sword and a shield, play the shield clip on
the left arm's bones and the blade1h clip on the right arm's bones (for example with an `AnimationTree` blend with bone filters).

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the weapon's texture. Parameters:
`snap_resolution` (vertex snapping grid), `affine_strength` (texture warp), `colour_levels` (32 = 15-bit colour), `dither`, `fog_colour`,
`fog_start`, `fog_end`, `brightness`. In Unity or Unreal, set the textures to Point / Nearest filtering with no mipmaps for the same
crisp texels.

## Changes

- 1.0.1 (2026-12-15): the Readme now says plainly that the textures are AI painted, which they always were; `shaders/godot_psx.gdshader` is the current version: dark colours no longer drop to black under Forward+ and Mobile. No model or texture changed.

## Licence

Use in any number of commercial and non-commercial games and projects, no attribution, no royalty. Do not resell or redistribute the
files themselves as assets. Full text: `LICENSE.txt`.

## How this was made (AI disclosure)

Everything in this pack is AI-generated. The meshes, the arms, their rig and their clips were built by scripts an AI system wrote, in
Blender; every texture is an AI painting (OpenAI image model) made over the weapon's own silhouette and projected back onto the mesh.
No third-party models, textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
