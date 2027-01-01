# Highcourt - 22 PSX Royal Court and Nobles: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Highcourt - 22 PSX Royal Court and Nobles  
**Engine:** Any 3D engine (GLB, FBX and OBJ)  
**Store page:** https://csaf.itch.io/highcourt-psx-royal-court  
**Docs published:** 2027-01-01


---

# Highcourt - 22 PSX Royal Court and Nobles

Core Systems Asset Factory - low-poly PlayStation-era 3D character pack.

**22 characters x 3 palette skins = 66 entities · 45 animation clips + a reference T-pose on every character · one 256 x 256 px texture per skin · 1492-1546 triangles per character.**

Theme: a medieval royal court: the king, the queen, the prince and the princess, the queen mother, a duke and a duchess, the king's ward, the chancellor, the royal champion, a royal guard, the jester, the court mage, the steward, the master of the hunt, the royal physician, the royal treasurer, a lady in waiting, a foreign ambassador, the bishop, the spymaster and the herald, for PlayStation era medieval and fantasy RPGs, castle levels and intrigue games.

## Characters

| name | folder | triangles | skins | clips |
| --- | --- | --- | --- | --- |
| King | `hc_king` | 1546 | 3 | 46 |
| Queen | `hc_queen` | 1545 | 3 | 46 |
| Prince | `hc_prince` | 1498 | 3 | 46 |
| Princess | `hc_princess` | 1496 | 3 | 46 |
| Chancellor | `hc_chancellor` | 1495 | 3 | 46 |
| Royal guard | `hc_royal_guard` | 1497 | 3 | 46 |
| Jester | `hc_jester` | 1498 | 3 | 46 |
| Court mage | `hc_court_mage` | 1498 | 3 | 46 |
| Steward | `hc_steward` | 1497 | 3 | 46 |
| Lady in waiting | `hc_lady_in_waiting` | 1499 | 3 | 46 |
| Ambassador | `hc_ambassador` | 1497 | 3 | 46 |
| Bishop | `hc_bishop` | 1496 | 3 | 46 |
| Spymaster | `hc_spymaster` | 1497 | 3 | 46 |
| Herald | `hc_herald` | 1497 | 3 | 46 |
| Queen mother | `hc_queen_mother` | 1497 | 3 | 46 |
| Duke | `hc_duke` | 1496 | 3 | 46 |
| Duchess | `hc_duchess` | 1495 | 3 | 46 |
| King's ward | `hc_kings_ward` | 1528 | 3 | 46 |
| Royal champion | `hc_royal_champion` | 1497 | 3 | 46 |
| Master of the hunt | `hc_master_of_the_hunt` | 1497 | 3 | 46 |
| Royal physician | `hc_royal_physician` | 1492 | 3 | 46 |
| Royal treasurer | `hc_royal_treasurer` | 1498 | 3 | 46 |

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

Characters stand 1.76-1.88 m tall (King 1.88 m, Queen 1.83 m, Prince 1.85 m, Princess 1.77 m, Chancellor 1.79 m, Royal guard 1.87 m, Jester 1.76 m, Court mage 1.81 m, Steward 1.83 m, Lady in waiting 1.79 m, Ambassador 1.87 m, Bishop 1.83 m, Spymaster 1.77 m, Herald 1.83 m, Queen mother 1.77 m, Duke 1.85 m, Duchess 1.81 m, King's ward 1.77 m, Royal champion 1.88 m, Master of the hunt 1.87 m, Royal physician 1.79 m, Royal treasurer 1.81 m); the scale sits on the armature object, so the clips scale with it, Z-up in Blender / Y-up in glTF. The look is the mid-1990s console era: low triangle counts, AI-painted 256 px textures, no normal maps. Use nearest filtering and the PSX shader for the full effect (vertex snapping, affine texture warp, dithering, fog - every parameter is a slider).

## Licence

See LICENSE.txt: use in any number of commercial and non-commercial projects, no attribution required; no resale or redistribution of the files as assets. Every character here is AI-generated (see HOW THIS WAS MADE in LICENSE.txt).

## Changes

- v1.2.0 (2027-01-01): eight new characters join the court, 22 in all: the Queen mother, the Duke, the Duchess, the King's ward, the Royal champion, the Master of the hunt, the Royal physician and the Royal treasurer, each with three skins and every clip. The first fourteen characters are unchanged.
- v1.1.2 (2026-12-15): the crowns of the King and the Queen now have an inside wall. Before, the band had only an outer side, so in Godot the far half of it was missing and the points at the back stood on nothing. Each model gained 48 triangles; the body, the textures, the skeleton and the clips are unchanged, and so is every other character.
- v1.1.1 (2026-12-11): the PSX shader (`shaders/godot_psx.gdshader`) now reduces colour in display space in every Godot renderer. The earlier version did it in linear light under Forward+ and Mobile, which turned every texel darker than about 19 % grey black and pushed orange towards red; Compatibility looked right before and looks the same now. The models, textures and clips are unchanged.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
