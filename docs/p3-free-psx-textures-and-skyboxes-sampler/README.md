# Free PSX Textures: 13 PS1 Horror Textures and a Skybox — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Free PSX Textures: 13 PS1 Horror Textures and a Skybox  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/free-psx-textures  
**Docs published:** 2026-12-15


---

# Free PSX Textures and Skyboxes

13 PS1-style horror textures (11 seamless tileable textures and 2 door and wall panels, each at 128 and 64 px),
2 cut-out decals and 1 cube-map skybox, with 15 ready Godot 4 materials, a PSX surface shader, a PSX sky shader and a
small demo scene. Free. Version 1.0.1. By Core Systems Asset Factory.

These files are a free cut of the paid pack **Grimewall: 132 PSX Horror Textures and 12 Skyboxes**
(https://csaf.itch.io/grimewall-psx-horror-textures): one texture from each of its 13 sets, 2 of its 24 decals and 1 of
its 12 skies. Every texture, decal, sky face, shader and material here is byte-identical to the paid pack's file of the
same name, so anything you build on these keeps working when you add the full pack.

## What is inside

| file | set | kind | what it shows |
| --- | --- | --- | --- |
| `gw_plaster_01` | Plaster and wallpaper | seamless, tiles both ways | peeling hospital green plaster |
| `gw_brick_01` | Brick and block | seamless, tiles both ways | old red brick |
| `gw_concrete_01` | Concrete | seamless, tiles both ways | bare poured concrete |
| `gw_tile_01` | Ceramic tile | seamless, tiles both ways | white bathroom tile with dark grout |
| `gw_floor_01` | Floors and carpet | seamless, tiles both ways | worn grey floor tiles |
| `gw_wood_01` | Wood | seamless, tiles both ways | dark floorboards |
| `gw_metal_01` | Metal | seamless, tiles both ways | rusted riveted sheet metal |
| `gw_ceiling_01` | Ceilings | seamless, tiles both ways | stained drop ceiling |
| `gw_grime_01` | Grime and organic | seamless, tiles both ways | dark mould and grime |
| `gw_ground_01` | Outdoor ground | seamless, tiles both ways | dead leaves and mud |
| `gw_stone_01` | Stone | seamless, tiles both ways | crypt blocks |
| `gw_door_01` | Doors | single panel (not tiling) | peeling white panel door |
| `gw_panel_01` | Signs and wall panels | single panel (not tiling) | fuse box |
| `gw_decal_01` | Decals | cut-out, 1-bit alpha | blood splatter |
| `gw_decal_02` | Decals | cut-out, 1-bit alpha | blood smear |
| `gw_sky_01` | Skyboxes | cube map, six faces | blood red sunset over a dead forest |

- `textures/128x128/<set>/<id>.png` - each texture at 128 x 128 (up to 32 colours from the 15-bit RGB555 range).
- `textures/64x64/<set>/<id>.png` - the same texture at 64 x 64 (up to 16 colours) for distant or low-budget surfaces.
- The door and the fuse box are square 128 px pictures painted to fill the frame. Map the door on a door-shaped quad
  (about 1 m x 2 m, UV 0..1) and it stretches to door proportions, the way PS1 games used square texture pages.
- `decals/128x128/<id>.png` and `decals/64x64/<id>.png` - RGBA with alpha that is fully on or fully off.
- `skyboxes/gw_sky_01/px.png nx.png py.png ny.png pz.png nz.png` - six 256 x 256 faces (+X, -X, +Y, -Y, +Z, -Z, the
  OpenGL / Godot cube-map order). Nothing here is larger than 256 px. The sky's painting covers 180 degrees and
  is shown twice around the horizon: the face ahead matches the face behind, and the left face matches the right, so a
  landmark on the horizon appears in both directions. Every sky in Grimewall is built the same way.
- `shaders/godot_psx_surface.gdshader` - vertex snapping, affine texture mapping, nearest filtering, 15-bit colour with
  ordered dither, distance fog, `uv_scale` (repeat a texture across a face) and `alpha_cutout` (decals).
- `shaders/godot_psx_sky.gdshader` - the sky shader (nearest-filtered cube map, 15-bit colour).
- `shaders/godot_psx.gdshader` - the shader our PSX character packs use, so characters and rooms match.
- `godot/materials/<set>/<id>.tres` - one ready ShaderMaterial per texture and decal (15 in all).
- `godot/grimewall_sky.gd` + `godot/grimewall_sky_node.gd` - build a Godot Sky from a skybox id.
- `project.godot` + `godot/demo.tscn` - open this folder in Godot 4 and press Play: a hospital corridor, a farmyard
  under the sky and a cellar built from these files, then every texture, both decals and the sky on their own.
  Left / Right steps through the views.

## Godot 4 (tested in Godot 4.7.2)

1. Copy `textures/`, `decals/`, `skyboxes/`, `shaders/` and `godot/` into your project (keep the folder names, the
   materials point at `res://textures/...`), or open this folder as a project to see the demo first.
2. Drag a material from `godot/materials/` onto a MeshInstance3D. Set `uv_scale` to repeat it (a 4 m wall with
   `uv_scale` (2, 1.5) shows the texture every 2 m). Decal materials have `alpha_cutout` on: put them on a quad a
   centimetre in front of a wall or floor.
   Split each floor or wall quad into cells of about 1 metre: on a QuadMesh or PlaneMesh set Subdivide Width and
   Subdivide Depth to the size in metres minus one (a 4 m x 3 m wall: 3 and 2). The PSX surface shader maps a texture
   affinely across each triangle, so one big quad seen close up or at an angle smears it.
3. Sky: add a WorldEnvironment, attach `godot/grimewall_sky_node.gd` and set `sky_id` to `gw_sky_01`.
   From code: `$WorldEnvironment.environment = GrimewallSky.make_environment("gw_sky_01")`.
4. Import settings: `project.godot` here sets Lossless compression and no mipmaps for every texture. In your own
   project select the textures and set Compress > Mode = Lossless; the shaders already sample with nearest filtering.

## Unity 6 and Unreal 5 (import notes)

- **Unity:** import the PNGs, set Filter Mode = Point (no filter), Compression = None, Generate Mip Maps off, Wrap
  Mode = Repeat. Decals: Alpha Is Transparency on and an alpha-clip (cutout) material. Sky: Assets > Create >
  Legacy > Cubemap, then put `px nx py ny pz nz` into the Right (+X), Left (-X), Top (+Y), Bottom (-Y), Front (+Z)
  and Back (-Z) slots, and use the cubemap in a Skybox/Cubemap material.
- **Unreal 5:** import the PNGs, set Filter = Nearest, Compression = UserInterface2D (RGBA), Mip Gen = NoMipmaps, and
  use Masked blend mode with an opacity mask for decals. A TextureCube in Unreal comes from one image, so either
  assemble the six faces into a cube cross in an image editor or map each face on the inside of a large cube mesh
  with an unlit material.

Only the Godot route is run by our tests; the Unity and Unreal lines are import notes.

## How the textures were made

Every texture, decal and the sky is an AI painting (OpenAI image models), turned into a game texture by scripts an AI
wrote: each tileable texture's repeat is found in the painting, its edges are cross-faded so it tiles both ways, it is
resized wrap-aware, reduced to a 15-bit palette and ordered-dithered. Every tileable texture is measured tiling at both
sizes, every sky face is measured against its neighbours, and every image was looked at in a 3 x 3 tile sheet and on
geometry in Godot before release.

## The full pack

Grimewall has 132 tileable textures, 24 panels, 24 decals and 12 skyboxes, 180 Godot materials and three demo rooms:
https://csaf.itch.io/grimewall-psx-horror-textures

Our PSX character packs (rigged, animated, under the same PSX shader) are all in one place:
https://csaf.itch.io/psx-character-library

## Changes

- 1.0.1: the Readme now says to subdivide large quads. `shaders/godot_psx.gdshader` is the current version our character
  packs ship: dark colours no longer drop to black under Forward+ and Mobile. No texture, decal, sky or material changed.

## Licence

See LICENSE.txt (use in any number of commercial or free projects; do not resell or redistribute the textures
themselves) and NOTICE.txt.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
