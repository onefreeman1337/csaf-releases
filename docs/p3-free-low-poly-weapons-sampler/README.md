# Free Low Poly Weapons: 40 PSX Melee, Guns and Magic — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Free Low Poly Weapons: 40 PSX Melee, Guns and Magic  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/free-low-poly-weapons  
**Docs published:** 2026-12-21


---

# Free Low Poly Weapons - 40 PSX weapons, free

40 painted low-poly weapons in the PlayStation 1 look, four from each of our ten PSX weapon packs: medieval and fantasy (Bladewright), modern firearms (Spent Brass), sci-fi (Coilfire), western (Rimfire), WW2 (Hedgerow), post-apocalyptic scrap (Junkwright), spellcaster (Spellwright), samurai and ninja (Tamahagane), age of sail pirate (Grapeshot) and gothic monster hunter (Nightwarden). They are the same files the paid packs ship. Use them in commercial and non-commercial games, no attribution required.

| id | name | class | from | triangles | texture | nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `bw_arming_sword` | Arming Sword | sword | Bladewright | 134 | 128 px | grip |
| `bw_bearded_axe` | Bearded Axe | axe | Bladewright | 94 | 128 px | grip |
| `bw_morning_star` | Morning Star | mace | Bladewright | 124 | 128 px | grip |
| `bw_short_bow` | Short Bow | bow | Bladewright | 114 | 128 px | grip, nock |
| `sb_service_pistol` | Service Pistol | pistol | Spent Brass | 144 | 128 px | grip, muzzle |
| `sb_stamped_smg` | Stamped Steel SMG | smg | Spent Brass | 196 | 128 px | grip, grip_off, muzzle |
| `sb_pump_shotgun` | Pump Shotgun | shotgun | Spent Brass | 184 | 128 px | grip, grip_off, muzzle |
| `sb_hunting_rifle` | Scoped Hunting Rifle | sniper | Spent Brass | 260 | 128 px | grip, grip_off, muzzle |
| `cf_laser_pistol` | Laser Pistol | pistol | Coilfire | 224 | 128 px | grip, muzzle |
| `cf_pulse_smg` | Pulse SMG | smg | Coilfire | 268 | 128 px | grip, grip_off, muzzle |
| `cf_plasma_rifle` | Plasma Rifle | rifle | Coilfire | 256 | 128 px | grip, grip_off, muzzle |
| `cf_scatter_blaster` | Scatter Blaster | shotgun | Coilfire | 262 | 128 px | grip, grip_off, muzzle |
| `rf_cattle_revolver` | Cattle Trail Revolver | sixgun | Rimfire | 224 | 128 px | grip, muzzle |
| `rf_saddle_carbine` | Saddle Carbine | lever | Rimfire | 304 | 128 px | grip, grip_off, muzzle |
| `rf_coach_gun` | Coach Gun | shotgun | Rimfire | 268 | 128 px | grip, grip_off, muzzle |
| `rf_dynamite_stick` | Dynamite Stick | throw | Rimfire | 148 | 64 px | grip |
| `hr_service_automatic` | Service Automatic | pistol | Hedgerow | 208 | 128 px | grip, muzzle |
| `hr_paratrooper_smg` | Folding Stock Paratrooper SMG | smg | Hedgerow | 220 | 128 px | grip, grip_off, muzzle |
| `hr_long_bolt_rifle` | Long Bolt Service Rifle | rifle | Hedgerow | 232 | 128 px | grip, grip_off, muzzle |
| `hr_trench_shotgun` | Trench Pump Shotgun | shotgun | Hedgerow | 220 | 128 px | grip, grip_off, muzzle |
| `jw_pipe_pistol` | Pipe Zip Pistol | pistol | Junkwright | 212 | 128 px | grip, muzzle |
| `jw_sheet_smg` | Sheet Metal SMG | smg | Junkwright | 224 | 128 px | grip, grip_off, muzzle |
| `jw_cut_down_double` | Cut Down Double Barrel | shotgun | Junkwright | 208 | 128 px | grip, grip_off, muzzle |
| `jw_leaf_spring_crossbow` | Leaf Spring Crossbow | launcher | Junkwright | 200 | 128 px | grip, grip_off, muzzle |
| `sw_star_wand` | Star Wand | wand | Spellwright | 346 | 64 px | grip, cast |
| `sw_eye_staff` | Watcher Eye Staff | staff | Spellwright | 256 | 128 px | grip, grip_off, cast |
| `sw_grimoire` | Black Grimoire | tome | Spellwright | 128 | 128 px | grip, cast |
| `sw_scrying_orb` | Scrying Orb | orb | Spellwright | 210 | 128 px | grip, cast |
| `tg_tachi` | Tachi | heavy2h | Tamahagane | 164 | 128 px | grip, grip_off |
| `tg_yari` | Yari | polearm | Tamahagane | 118 | 128 px | grip, grip_off |
| `tg_kanabo` | Kanabo | hafted2h | Tamahagane | 196 | 128 px | grip, grip_off |
| `tg_juji_shuriken` | Four Point Shuriken | throw | Tamahagane | 64 | 64 px | grip |
| `gs_naval_cutlass` | Naval Cutlass | blade1h | Grapeshot | 176 | 128 px | grip |
| `gs_sea_service_pistol` | Sea Service Pistol | flintlock | Grapeshot | 362 | 128 px | grip, muzzle |
| `gs_blunderbuss` | Blunderbuss | musketoon | Grapeshot | 304 | 128 px | grip, grip_off, muzzle |
| `gs_iron_grenado` | Iron Grenado | throw | Grapeshot | 176 | 64 px | grip |
| `nw_stake_crossbow` | Stake Crossbow | crossbow | Nightwarden | 354 | 128 px | grip, grip_off |
| `nw_war_scythe` | War Scythe | polearm | Nightwarden | 128 | 128 px | grip, grip_off |
| `nw_coat_pistol` | Coat Pistol | flintlock | Nightwarden | 286 | 128 px | grip, muzzle |
| `nw_ash_stake` | Ash Stake | blade1h | Nightwarden | 112 | 64 px | grip |

24 classes (sword, axe, mace, bow, pistol, smg, shotgun, sniper, rifle, sixgun, lever, throw, launcher, wand, staff, tome, orb, heavy2h, polearm, hafted2h, blade1h, flintlock, musketoon, crossbow), 64 to 362 triangles each.

## What each weapon comes as

- `models/<id>/<id>.glb` (glTF 2), `<id>.fbx`, `<id>.obj` + `<id>.mtl`, and `models/<id>/textures/<id>.png` (64 or 128 px, use nearest filtering)
- `blender_source/<id>.blend` (kept outside `models/` so Godot does not try to import it)
- the origin at the centre of the main grip, with a `grip` node there; 21 two-handed weapons add `grip_off` where the other hand goes; 22 guns and launchers add `muzzle` where a flash, a beam, a bolt or a projectile starts; the 4 spellcaster pieces add `cast` where a spell leaves the wand, staff, book or orb; the bow adds `nock` where the arrow sits

## Godot 4

Copy `models/`, `godot/` and `shaders/` into your project. `godot/csaf_weapon_attach.gd` puts a weapon in a hand bone in one call:

```gdscript
var Attach = load("res://godot/csaf_weapon_attach.gd")
var gun = load("res://models/cf_laser_pistol/cf_laser_pistol.glb").instantiate()
# a character from our PSX packs (or the free PSX Characters Sampler): its right hand bone is DEF-hand.R
Attach.attach($Character/Skeleton3D, "DEF-hand.R", gun, Attach.CHARACTER_GRIP_R)
var muzzle: Node3D = Attach.muzzle(gun)   # spawn your flash or cast your ray from muzzle.global_transform
```

`CHARACTER_GRIP_R` and `CHARACTER_GRIP_L` fit the hands of our PSX character packs; `FPS_GRIP_R` and `FPS_GRIP_L` fit the first-person arms in the paid weapon packs. `shaders/godot_psx.gdshader` gives the PS1 look (vertex snap, affine textures, 15-bit colour, dither, fog).

## Unity and Unreal

Import the `.fbx` (or the `.glb` with a glTF importer). Set each texture to Point (Unity) or Nearest (Unreal) filtering and no mipmaps. Parent the weapon to your character's hand bone: the weapon's origin is already the grip, so it needs only a rotation to sit in the hand.

## The full packs

- **Bladewright** (medieval and fantasy, $7.99): all 44 weapons plus rigged first-person arms in 3 sleeve skins with 40 clips. https://csaf.itch.io/bladewright-psx-medieval-weapons-fps-hands
- **Spent Brass** (modern firearms, $7.99): all 43 weapons plus rigged first-person arms in 3 sleeve skins with 40 clips. https://csaf.itch.io/spent-brass-psx-firearms-fps-arms
- **Coilfire** (sci-fi, $7.99): all 42 weapons plus rigged first-person arms in 3 sleeve skins with 40 clips. https://csaf.itch.io/coilfire-psx-sci-fi-weapons-fps-arms
- **Rimfire** (western, $7.99): all 45 weapons plus rigged first-person arms in 3 sleeve skins with 57 clips. https://csaf.itch.io/rimfire-psx-western-weapons-fps-arms
- **Hedgerow** (WW2, $7.99): all 40 weapons plus rigged first-person arms in 4 sleeve skins with 40 clips. https://csaf.itch.io/hedgerow-psx-ww2-weapons-fps-arms
- **Junkwright** (post-apocalyptic scrap, $7.99): all 40 weapons plus rigged first-person arms in 3 sleeve skins with 40 clips. https://csaf.itch.io/junkwright-psx-scrap-weapons-fps-arms
- **Spellwright** (spellcaster, $7.99): all 44 weapons plus rigged first-person arms in 3 sleeve skins with 40 clips. https://csaf.itch.io/spellwright-psx-spellcaster-kit-fps-arms
- **Tamahagane** (samurai and ninja, $7.99): all 41 weapons plus rigged first-person arms in 3 sleeve skins with 45 clips. https://csaf.itch.io/tamahagane-psx-samurai-ninja-weapons-fps-arms
- **Grapeshot** (age of sail pirate, $7.99): all 46 weapons plus rigged first-person arms in 3 sleeve skins with 53 clips. https://csaf.itch.io/grapeshot-psx-pirate-weapons-fps-arms
- **Nightwarden** (gothic monster hunter, $7.99): all 40 weapons plus rigged first-person arms in 3 sleeve skins with 79 clips. https://csaf.itch.io/nightwarden-psx-gothic-hunter-weapons-fps-arms
- **PSX Characters Sampler** (free): rigged, animated PSX characters these weapons mount on. https://csaf.itch.io/psx-characters-sampler
- **PSX Character Library**: every PSX character pack on one page. https://csaf.itch.io/psx-character-library

## Licence and how it was made

Free to use in any number of commercial and non-commercial projects; not to be resold or redistributed as assets. Full text: `LICENSE.txt`.
Everything here is AI-generated: the meshes were built in Blender by scripts an AI system wrote, and every texture is an AI painting made over the weapon's own silhouette and projected back onto the mesh.

## Changes

- 1.3.0 (2026-12-21): four weapons from Nightwarden joined: stake crossbow, war scythe, coat pistol and ash stake. The other 36 weapons, every texture and every attach node are unchanged.
- 1.2.0 (2026-12-21): four weapons from Grapeshot joined: naval cutlass, sea service pistol, blunderbuss and iron grenado. The other 32 weapons, every texture and every attach node are unchanged.
- 1.1.2 (2026-12-20): the front sight of the long bolt rifle, the bayonet lug of the trench shotgun and two studs of the kanabo did not touch the weapon; they are seated now. The other 29 weapons, every texture and every attach node are unchanged.
- 1.1.1 (2026-12-20): the cut down double barrel's front sight floated above its barrels; it is now a low block seated in both of them. The other 31 weapons, every texture and every attach node are unchanged.

More packs, guides and free tools: https://csassetfactory.com/

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
