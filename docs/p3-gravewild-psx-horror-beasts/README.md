# Gravewild: 14 Animated PSX Horror Creatures — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Gravewild: 14 Animated PSX Horror Creatures  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/gravewild-psx-horror-beasts  
**Docs published:** 2026-12-15


---

# Gravewild - PSX Horror Beasts

Core Systems Asset Factory · version 1.0.1

Rigged and animated low poly creatures in the PlayStation 1 survival horror style: hellhound, grave wolf, plague rat, rot boar, wendigo stag, cave bear, ghoul cat, black goat, giant spider, bone crawler, flesh worm, bog serpent, ghoul hyena and blood tick.
Every creature has an AI painted texture in 3 skins, its own skeleton and 6 animations.

## What is inside

- **14 creatures** in 3 body plans: 9 four-legged beasts, 3 spiders and crawlers, 2 serpents and worms.
- **42 textured entities**: each creature in 3 skins (its painting plus two of ashen, pale, charred and slate, picked so the three differ in light and dark; the tables below name them), one 256 x 256 texture per skin,
  15-bit colour. Use nearest filtering (no smoothing): the square texels are the PS1 look.
- **464 to 860 triangles** per creature.
- **Rigged**: every creature has its own skeleton (a quadruped spine, neck, jaw, four legs and tail; a spider body, abdomen, fangs and
  eight three-part legs; a serpent spine chain with a jaw), weighted to the mesh.
- **6 animations on every creature**: Idle_Loop, Walk_Loop, Run_Loop, Attack, Hit, Death. Idle, walk and run loop; attack, hit and death play once.
- **Formats**: per creature `<id>_skin0.glb` (mesh, rig and all animations), `<id>_skin1.glb` and `<id>_skin2.glb` (mesh and rig, the
  other skins), `<id>.fbx` (mesh, rig and animations), `<id>.obj` + `.mtl` (static mesh), the textures, and a Blender source for every
  creature in `blender_source/`.
- **Godot 4**: `shaders/godot_psx.gdshader` (vertex snap, affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<id>/        <id>_skin0.glb  <id>_skin1.glb  <id>_skin2.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>_skin0..2.png
blender_source/     one .blend per creature (kept outside models/ so Godot does not try to import them)
shaders/            godot_psx.gdshader
```

Copy `models/` (and `shaders/` for Godot) into your project.

## Size, origin and facing

Real-world scale in metres. Every creature stands on the floor plane through its origin, with the origin under the middle of its
body. The head faces **+Z** in Godot and glTF (Godot's model front), which is **-Y** in Blender.

## The creatures

### Four-legged beasts (9)

| id | name | triangles | bones | skins | size W x L x H (m) |
| --- | --- | --- | --- | --- | --- |
| `hellhound` | Hellhound | 656 | 23 | painted, ashen, pale | 0.35 x 1.89 x 0.90 |
| `grave_wolf` | Grave Wolf | 656 | 23 | painted, charred, pale | 0.40 x 2.10 x 1.04 |
| `plague_rat` | Plague Rat | 656 | 23 | painted, ashen, pale | 0.26 x 1.56 x 0.41 |
| `rot_boar` | Rot Boar | 756 | 23 | painted, ashen, pale | 0.38 x 1.55 x 0.79 |
| `wendigo_stag` | Wendigo Stag | 800 | 23 | painted, charred, pale | 0.61 x 1.81 x 1.77 |
| `cave_bear` | Cave Bear | 656 | 23 | painted, ashen, pale | 0.58 x 1.91 x 1.11 |
| `ghoul_cat` | Ghoul Cat | 656 | 23 | painted, ashen, pale | 0.31 x 2.01 x 0.78 |
| `black_goat` | Black Goat | 860 | 23 | painted, ashen, pale | 0.35 x 1.33 x 0.87 |
| `ghoul_hyena` | Ghoul Hyena | 656 | 23 | painted, charred, pale | 0.35 x 1.74 x 0.93 |

### Spiders and crawlers (3)

| id | name | triangles | bones | skins | size W x L x H (m) |
| --- | --- | --- | --- | --- | --- |
| `giant_spider` | Giant Spider | 596 | 28 | painted, ashen, pale | 1.87 x 1.66 x 0.60 |
| `bone_crawler` | Bone Crawler | 596 | 28 | painted, charred, pale | 2.15 x 2.09 x 0.92 |
| `blood_tick` | Blood Tick | 596 | 28 | painted, slate, pale | 0.64 x 1.04 x 0.41 |

### Serpents and worms (2)

| id | name | triangles | bones | skins | size W x L x H (m) |
| --- | --- | --- | --- | --- | --- |
| `flesh_worm` | Flesh Worm | 464 | 11 | painted, charred, pale | 0.40 x 2.56 x 1.14 |
| `bog_serpent` | Bog Serpent | 588 | 19 | painted, ashen, pale | 0.37 x 2.76 x 0.87 |

Animation frames at 30 fps: Idle_Loop 60, Walk_Loop 30, Run_Loop 18, Attack 26, Hit 16, Death 44 (the frame counts differ a little per body plan; every creature's are in `pack.json`).

## Using them

- **Godot 4**: drop the `.glb` files in. Each imports as a scene with an `AnimationPlayer` holding the six clips; set the loop mode of
  `Idle_Loop`, `Walk_Loop` and `Run_Loop` to Linear in the import dock (or in code) if your version does not keep it. To swap skins,
  use `<id>_skin1.glb` / `<id>_skin2.glb` or set the material's albedo texture to `textures/<id>_skin1.png`.
- **Unity 6**: import the `.fbx`, set Rig to **Generic** (these are animals, not humanoids), Texture filter **Point**, no mipmaps; the six
  clips appear under the model.
- **Unreal Engine 5**: import the `.fbx` as a Skeletal Mesh with animations; set each texture's filter to Nearest and compression to
  UserInterface2D (or VectorDisplacementmap) to keep the 15-bit colours.

What we ran before release: every GLB imported into a blank Godot 4.7 project (every clip plays, and the PSX shader compiles on every
creature under Forward+, Compatibility and Mobile), and every FBX and OBJ re-imported into Blender 5.2 with its rig, clips and texture.
Unity and Unreal were NOT run; the steps above are their standard import settings.

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the creature's texture. Parameters:
`snap_resolution` (vertex snapping grid), `affine_strength` (texture warp), `colour_levels` (32 = 15-bit colour), `dither`, `fog_colour`,
`fog_start`, `fog_end`, `brightness`. In Unity or Unreal, Point / Nearest filtering with no mipmaps gives the same crisp texels.

The creatures were painted in the same palette as our PSX horror character packs, textures and props, so they sit in one scene.

## Changes

- 1.0.1 (2026-12-15): the Readme now says plainly that the textures are AI painted, which they always were; `shaders/godot_psx.gdshader` is the current version: dark colours no longer drop to black under Forward+ and Mobile. No model or texture changed.

## Licence

Use in any number of commercial and non-commercial games and projects, no attribution, no royalty. Do not resell or redistribute the
files themselves as assets. Full text: `LICENSE.txt`.

## How this was made (AI disclosure)

Everything in this pack is AI-generated. The meshes, skeletons and animations were built by scripts an AI system wrote, in Blender;
every texture is an AI painting (OpenAI image model) made over the creature's own grey model sheet and projected back onto the mesh.
No third-party models, rigs, animations or textures are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
