# Spellwright - PSX Spellcaster Kit + FPS Arms — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Spellwright - PSX Spellcaster Kit + FPS Arms  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Docs published:** 2026-12-16


---

# Spellwright - PSX Spellcaster Kit + FPS Arms

Core Systems Asset Factory · version 1.0.0

Low poly PlayStation 1 style spellcasting implements (wands, staves, orbs and focus stones, grimoires and a sealed scroll, holy and
ritual relics, a censer and a spirit lantern, ritual blades and potions) with AI painted textures, every one ready to drop into a
character's hand, plus a rigged pair of first-person arms in 3 sleeves that cast with them. The names are plain descriptions: no
franchise, brand, real person or real-world marking.

## What is inside

- **44 implements** in 8 classes: 8 wands, 8 staves, 6 orbs and focus stones, 5 books and scrolls, 5 holy and ritual relics, 2 censers and lanterns, 4 ritual blades, 6 potions and flasks.
- **62 to 346 triangles** per implement, one texture each at 64 or 128 px. Use nearest filtering (no
  smoothing): the square texels are the PS1 look. The gems' glow is painted into the texture.
- **Attach points**: `grip` at the origin of every implement, `cast` where a spell starts on 32 of them (the tip of the
  16 wands and staves, the middle of each orb, book and relic), and `grip_off` where the second hand goes on the 8 two-handed staves.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (robe, priest, witch) at 256 px, and
  **40 clips** in 8 styles at 30 frames per second: a wand cast and a channel, an orb raise and cast, a relic
  present and blessing, a book held up in the left hand with a page turn gesture, a potion throw and a drink, and staff, censer and blade moves.
- **Formats**: per implement `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 40 clips, skins 1 to 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/spellwright_attach.gd` (puts an implement in a hand in one call, finds its cast point) and `shaders/godot_psx.gdshader` (vertex snap,
  affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<implement id>/  <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/fps_arms/        fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/         one .blend per implement and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                  spellwright_attach.gd
shaders/                godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The implements

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `sw_bone_wand` | Bone Wand | wand | 1 | 190 | 64 px | grip, cast |
| `sw_briar_wand` | Briar Wand | wand | 1 | 162 | 64 px | grip, cast |
| `sw_crystal_wand` | Crystal Wand | wand | 1 | 124 | 64 px | grip, cast |
| `sw_iron_wand` | Iron Wand | wand | 1 | 254 | 64 px | grip, cast |
| `sw_forked_root_wand` | Forked Root Wand | wand | 1 | 174 | 64 px | grip, cast |
| `sw_star_wand` | Star Wand | wand | 1 | 346 | 64 px | grip, cast |
| `sw_obsidian_wand` | Obsidian Wand | wand | 1 | 102 | 64 px | grip, cast |
| `sw_ember_wand` | Ember Wand | wand | 1 | 190 | 64 px | grip, cast |
| `sw_crystal_staff` | Crystal Staff | staff | 2 | 128 | 128 px | grip, grip_off, cast |
| `sw_crescent_staff` | Crescent Moon Staff | staff | 2 | 108 | 128 px | grip, grip_off, cast |
| `sw_ring_staff` | Pilgrim Ring Staff | staff | 2 | 304 | 128 px | grip, grip_off, cast |
| `sw_serpent_staff` | Serpent Staff | staff | 2 | 316 | 128 px | grip, grip_off, cast |
| `sw_brazier_staff` | Brazier Staff | staff | 2 | 122 | 128 px | grip, grip_off, cast |
| `sw_eye_staff` | Watcher Eye Staff | staff | 2 | 256 | 128 px | grip, grip_off, cast |
| `sw_star_staff` | Starcaller Staff | staff | 2 | 152 | 128 px | grip, grip_off, cast |
| `sw_feather_staff` | Feather Totem Staff | staff | 2 | 276 | 128 px | grip, grip_off, cast |
| `sw_scrying_orb` | Scrying Orb | orb | 1 | 210 | 128 px | grip, cast |
| `sw_focus_crystal` | Focus Crystal | orb | 1 | 114 | 128 px | grip, cast |
| `sw_rune_stone` | Rune Stone | orb | 1 | 62 | 128 px | grip, cast |
| `sw_star_shard` | Star Shard | orb | 1 | 78 | 128 px | grip, cast |
| `sw_eye_orb` | Eye of the Deep | orb | 1 | 186 | 128 px | grip, cast |
| `sw_hourglass_focus` | Hourglass Focus | orb | 1 | 252 | 128 px | grip, cast |
| `sw_grimoire` | Black Grimoire | tome | 1 | 128 | 128 px | grip, cast |
| `sw_chained_tome` | Chained Tome | tome | 1 | 276 | 128 px | grip, cast |
| `sw_prayer_book` | Book of Hours | tome | 1 | 160 | 128 px | grip, cast |
| `sw_bone_codex` | Bone Codex | tome | 1 | 152 | 128 px | grip, cast |
| `sw_sealed_scroll` | Sealed Scroll | tome | 1 | 200 | 128 px | grip, cast |
| `sw_sun_disc` | Sun Disc | relic | 1 | 226 | 128 px | grip, cast |
| `sw_ritual_bell` | Ritual Bell | relic | 1 | 144 | 128 px | grip, cast |
| `sw_moon_sigil` | Moon Sigil | relic | 1 | 218 | 128 px | grip, cast |
| `sw_spirit_rattle` | Spirit Rattle | relic | 1 | 262 | 128 px | grip, cast |
| `sw_holy_water_sprinkler` | Holy Water Sprinkler | relic | 1 | 288 | 128 px | grip, cast |
| `sw_censer` | Censer | lantern | 1 | 264 | 128 px | grip |
| `sw_spirit_lantern` | Spirit Lantern | lantern | 1 | 184 | 128 px | grip |
| `sw_athame` | Athame | blade1h | 1 | 120 | 64 px | grip |
| `sw_serpent_kris` | Serpent Kris | blade1h | 1 | 130 | 128 px | grip |
| `sw_golden_sickle` | Golden Sickle | blade1h | 1 | 90 | 128 px | grip |
| `sw_bone_knife` | Bone Knife | blade1h | 1 | 136 | 64 px | grip |
| `sw_healing_flask` | Healing Flask | potion | 1 | 116 | 64 px | grip |
| `sw_mana_vial` | Mana Vial | potion | 1 | 108 | 64 px | grip |
| `sw_poison_bottle` | Poison Bottle | potion | 1 | 90 | 64 px | grip |
| `sw_fire_flask` | Fire Flask | potion | 1 | 224 | 64 px | grip |
| `sw_frost_phial` | Frost Phial | potion | 1 | 92 | 64 px | grip |
| `sw_elixir_gourd` | Elixir Gourd | potion | 1 | 192 | 64 px | grip |

## Putting an implement in a hand

Every implement's **origin is the centre of its grip**, and a node named `grip` sits there. In the implement's own space (glTF, Godot,
Unity) it stands along **+Y** from the fist (in Blender: +Z) with the knuckle side toward **+X**, so one mount fits everything. `cast`
marks where a spell starts: spawn a projectile, a beam, a particle burst or a light from it, or cast a ray from it.

**Godot 4:**

```gdscript
var Attach = load("res://godot/spellwright_attach.gd")
var wand = load("res://models/sw_bone_wand/sw_bone_wand.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", wand, Attach.FPS_GRIP_R)   # the first-person arms below
var tip: Node3D = Attach.cast_point(wand)
var book = load("res://models/sw_grimoire/sw_grimoire.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.L", book, Attach.FPS_GRIP_L)   # books are held in the left hand
```

`attach()` adds a `BoneAttachment3D` on the bone and a `WeaponMount` node whose transform turns the implement so it follows the
hand's thumb side and its knuckles, with the grip in the closed fist.

**Our PSX character packs** use the same hand bones (`DEF-hand.R` / `DEF-hand.L`): pass `Attach.CHARACTER_GRIP_R` or `_L`. The
grip offset was measured on one body, so nudge it a few millimetres if a different body's hand closes elsewhere.

**Any other rig (Unity, Unreal, your own):** make the implement a child of the hand bone (a socket in Unreal), move it so its origin sits
in the palm, and rotate it until +Y follows the direction the fingers wrap around and +X points where the knuckles point.

## The first-person arms

`FPS_Rig` has 9 bones: `fps_camera`, and `DEF-shoulder`, `DEF-upper_arm`, `DEF-forearm`, `DEF-hand` for each side (`.L`, `.R`).
The arms were animated for a camera at the rig's origin looking forward (Godot: -Z, Blender: +Y). In Godot, instance
`fps_arms_skin0.glb` as a child of your `Camera3D` at the origin, play a clip on its `AnimationPlayer`, and attach the implement to
`DEF-hand.R` (books: `DEF-hand.L`). To change skin, use `fps_arms_skin1.glb` / `fps_arms_skin2.glb` and copy the clips across, or swap the
material's texture to `textures/fps_arms_skin1.png` / `textures/fps_arms_skin2.png` (all 3 share one UV layout).

| style | clips |
| --- | --- |
| `blade1h` | `blade1h_block`, `blade1h_draw`, `blade1h_idle`, `blade1h_inspect`, `blade1h_swing` |
| `lantern` | `lantern_draw`, `lantern_idle`, `lantern_inspect`, `lantern_raise`, `lantern_swing` |
| `orb` | `orb_cast`, `orb_draw`, `orb_idle`, `orb_inspect`, `orb_raise` |
| `potion` | `potion_draw`, `potion_drink`, `potion_idle`, `potion_inspect`, `potion_throw` |
| `relic` | `relic_bless`, `relic_draw`, `relic_idle`, `relic_inspect`, `relic_present` |
| `staff` | `staff_block`, `staff_draw`, `staff_idle`, `staff_inspect`, `staff_swing` |
| `tome` | `tome_draw`, `tome_idle`, `tome_inspect`, `tome_raise`, `tome_turn` |
| `wand` | `wand_cast`, `wand_channel`, `wand_draw`, `wand_idle`, `wand_inspect` |

Which implements use which style:

- wands: wand
- staves: staff
- orbs and focus stones: orb
- books and scrolls: tome
- holy and ritual relics: relic
- censers and lanterns: lantern
- ritual blades: blade1h
- potions and flasks: potion

What the clips do: `idle` is a slow breathing sway (loop it). `wand_cast` winds up, flicks the wand forward at frame 10 (spawn your
spell from `cast` there), holds and settles; `wand_channel` holds the wand out at the centre of the view with a small tremor (loop frames 10
to 42 for a beam). `orb_raise` brings the orb up to the middle of the view and holds it; `orb_cast` draws it back and thrusts it forward at
frame 10, tipped toward the target. `relic_present` holds the relic up high at the centre with a small push forward (a ward or a reveal);
`relic_bless` sweeps it in an arc from right to left across the view and back. The books are held up in the LEFT hand with the front cover
toward the view: `tome_raise` brings the book to the middle of the view, `tome_turn` brings the right hand to the book's right edge and
sweeps it to the left edge (a page turn gesture over the closed book). `potion_throw` goes back over the shoulder and lets go at frame 13 (hide
the held mesh and spawn your projectile there; the hand comes back up from below with the next one); `potion_drink` brings the bottle up
under the view and tips it toward the camera, held from frame 18 to 30. `staff_swing` thrusts the staff's head forward, `staff_block`
holds the staff across the view. `lantern_raise` holds the censer or the lantern up, `lantern_swing` swings it. `blade1h` has `swing` and
`block`. `draw` brings the implement up from below the view. `inspect` turns it to show each side. In the one-handed styles the other hand
rests low and comes up only when a clip needs it; in the staff style it holds the staff near its `grip_off`. Each style was posed on one
representative implement of its class, so on a much longer or shorter one the second hand can sit a few centimetres off its `grip_off`.

**What is not included:** the implements are single meshes, so chains, clappers, rings, feathers and the hourglass sand do not move on
their own, and the books do not open. No spell effect, particle, light, projectile or sound ships; `cast` marks where your own effect
should start.

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the implement's texture. Parameters:
`snap_resolution` (vertex snapping grid), `affine_strength` (texture warp), `colour_levels` (32 = 15-bit colour), `dither`, `fog_colour`,
`fog_start`, `fog_end`, `brightness`. In Unity or Unreal, set the textures to Point / Nearest filtering with no mipmaps for the same
crisp texels.

## Licence

Use in any number of commercial and non-commercial games and projects, no attribution, no royalty. Do not resell or redistribute the
files themselves as assets. Full text: `LICENSE.txt`.

## How this was made (AI disclosure)

Everything in this pack is AI-generated. The meshes, the arms, their rig and their clips were built by scripts an AI system wrote, in
Blender. Every texture is an AI painting made over the model's own silhouette and projected back onto the mesh: all 50 by OpenAI's image model.
The implements have descriptive names; no franchise, brand, real person or real-world marking is used.
No third-party models, textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
