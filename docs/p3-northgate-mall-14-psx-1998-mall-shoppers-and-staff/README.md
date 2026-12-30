# Northgate Mall - 14 PSX 1998 Mall Shoppers and Staff: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Northgate Mall - 14 PSX 1998 Mall Shoppers and Staff  
**Engine:** Any 3D engine (GLB, FBX and OBJ)  
**Store page:** https://csaf.itch.io/northgate-mall-psx-mall-shoppers-and-staff  
**Docs published:** 2026-12-30


---

# Northgate Mall - 14 PSX 1998 Mall Shoppers and Staff

Core Systems Asset Factory - low-poly PlayStation-era 3D character pack.

**14 characters x 3 palette skins = 42 entities · 45 animation clips + a reference T-pose on every character · one 256 x 256 px texture per skin · 1495-1499 triangles per character.**

Theme: the staff and shoppers of a suburban shopping mall in 1998, for liminal, mall horror, nostalgia, job-sim and survival horror games: the staff (a mall security guard, a department store cashier, a food court fry cook, a portrait studio photographer, an arcade attendant, a perfume counter clerk, an electronics store manager) and the shoppers (a morning mall walker, a skater, a mall rat, a tired dad, a bargain hunter, a retiree by the fountain, an aerobics instructor); all adults.

## Characters

| name | folder | triangles | skins | clips |
| --- | --- | --- | --- | --- |
| Mall security guard | `nm_security` | 1496 | 3 | 46 |
| Department store cashier | `nm_cashier` | 1495 | 3 | 46 |
| Food court fry cook | `nm_frycook` | 1497 | 3 | 46 |
| Portrait studio photographer | `nm_photographer` | 1496 | 3 | 46 |
| Arcade attendant | `nm_arcade` | 1499 | 3 | 46 |
| Perfume counter clerk | `nm_perfume` | 1496 | 3 | 46 |
| Electronics store manager | `nm_manager` | 1495 | 3 | 46 |
| Morning mall walker | `nm_mallwalker` | 1495 | 3 | 46 |
| Skater | `nm_skater` | 1499 | 3 | 46 |
| Mall rat | `nm_mallrat` | 1497 | 3 | 46 |
| Tired dad | `nm_dad` | 1498 | 3 | 46 |
| Bargain hunter | `nm_bargain` | 1496 | 3 | 46 |
| Retiree by the fountain | `nm_retiree` | 1498 | 3 | 46 |
| Aerobics instructor | `nm_aerobics` | 1495 | 3 | 46 |

## What is in each character's folder (`models/<id>/`)

- `<id>_skin0.glb` - mesh + skeleton + ALL 46 clips + the skin 0 texture embedded (Godot, Unity, Unreal, three.js, Blender).
- `<id>_skin1.glb`, `<id>_skin2.glb` - the same mesh + skeleton with the other skins embedded (no clips: play the clips from `_skin0`, or swap the texture).
- `<id>.fbx` - mesh + skeleton + clips (textures referenced from `textures/`).
- `<id>.obj` + `<id>.mtl` - the static mesh in rest pose.
- `textures/<id>_skinN.png` - 256 px, 15-bit (RGB555) quantised, meant for NEAREST filtering.
- `blender_source/<id>.blend` (top level, outside `models/`) - the Blender 5.2 source (rig, clips, material). Keep it out of a Godot project folder: Godot tries to import every .blend it sees.

## Engines

- **Godot 4**: drop `models/` and `shaders/godot_psx.gdshader` into the project; instance the `_skin0.glb`; put a ShaderMaterial with `godot_psx.gdshader` on the mesh and set `albedo` to the skin texture (or keep the imported material and set its texture filter to Nearest). The AnimationPlayer carries every clip. Godot's importer drops the `_Loop` suffix and marks those clips as looping (`Walk_Loop` plays as `Walk`, `Idle_Loop` as `Idle`); every other name is unchanged.
- **Unity 6**: import the FBX, set Rig > Animation Type to Humanoid (the skeleton is a standard humanoid), textures to Point filtering; or import the GLB with a glTF importer.
- **Unreal 5**: import the FBX with its animations; retarget with an IK Rig if you use the UE mannequin skeleton; set the texture to Nearest.
- **Blender**: open the .blend (skin 0 is packed inside it); every clip is an action in the file.

What we ran before release: Godot 4.7.2 (a blank project imported every GLB, the PSX shader compiled and drew on every character, the clips played) and Blender 5.2 (every FBX, OBJ and .blend re-opened, meshes, 53 bones and every clip counted). Unity and Unreal were NOT run; their notes above are the standard humanoid FBX route.

## Skeleton and clips

The rig is the open (CC0) Quaternius Universal humanoid skeleton (53 bones, Rigify-style `DEF-` names), a standard humanoid layout made for retargeting (retargeting to another skeleton was not tested here; in Godot and Blender the clips were played on this skeleton). Clips (46: 45 animations + `A_TPose`, the reference T-pose): A_TPose, Crouch_Fwd_Loop, Crouch_Idle_Loop, Dance_Loop, Death01, Driving_Loop, Fixing_Kneeling, Hit_Chest, Hit_Head, Idle_Loop, Idle_Talking_Loop, Idle_Torch_Loop, Interact, Jog_Fwd_Loop, Jump_Land, Jump_Loop, Jump_Start, PickUp_Table, Pistol_Aim_Down, Pistol_Aim_Neutral, Pistol_Aim_Up, Pistol_Idle_Loop, Pistol_Reload, Pistol_Shoot, Punch_Cross, Punch_Enter, Punch_Jab, Push_Loop, Roll, Roll_RM, Sitting_Enter, Sitting_Exit, Sitting_Idle_Loop, Sitting_Talking_Loop, Spell_Simple_Enter, Spell_Simple_Exit, Spell_Simple_Idle_Loop, Spell_Simple_Shoot, Sprint_Loop, Swim_Fwd_Loop, Swim_Idle_Loop, Sword_Attack, Sword_Attack_RM, Sword_Idle, Walk_Formal_Loop, Walk_Loop.

## Scale and style

Characters stand 1.76-1.88 m tall (Mall security guard 1.87 m, Department store cashier 1.77 m, Food court fry cook 1.88 m, Portrait studio photographer 1.79 m, Arcade attendant 1.83 m, Perfume counter clerk 1.83 m, Electronics store manager 1.85 m, Morning mall walker 1.76 m, Skater 1.81 m, Mall rat 1.79 m, Tired dad 1.87 m, Bargain hunter 1.77 m, Retiree by the fountain 1.77 m, Aerobics instructor 1.81 m); the scale sits on the armature object, so the clips scale with it, Z-up in Blender / Y-up in glTF. The look is the mid-1990s console era: low triangle counts, AI-painted 256 px textures, no normal maps. Use nearest filtering and the PSX shader for the full effect (vertex snapping, affine texture warp, dithering, fog - every parameter is a slider).

## Licence

See LICENSE.txt: use in any number of commercial and non-commercial projects, no attribution required; no resale or redistribution of the files as assets. Every character here is AI-generated (see HOW THIS WAS MADE in LICENSE.txt).

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
