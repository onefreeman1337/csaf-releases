# Plinth for Godot 4: Statues Struck From Your Own Sprites, 48 Materials — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Plinth for Godot 4: Statues Struck From Your Own Sprites, 48 Materials  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Store page:** https://csaf.itch.io/godot-collection  
**Docs published:** 2026-12-05


---

# Plinth for Godot 4

**Statues struck from your own sprites, in 48 materials. Live petrification. A base with the name cut in.**

Plinth is one canvas shader and one node for Godot 4.7. Give it any Sprite2D, AnimatedSprite2D or TextureRect and the
sprite becomes a statue: the sprite's own light and dark become the carved form, the material decides the surface, the
top edges catch the light, the eyes are blanked as on a real statue, and age adds lichen, rain streaks and moss. The
statue stands on a base generated from the sprite's width, struck in the same material, with a name cut into it. An
animated sprite keeps animating in stone unless you freeze it.

Made by Core Systems Asset Factory.

---

## Install

1. Copy the folder `addons/plinth/` into your project's `addons/` folder.
2. There is no plugin to enable. The classes `Plinth` and `PlinthMaterial` are available at once.

Open `godot/project.godot` in Godot 4.7 to run the demo first (`demo/demo.tscn`).

## Use

1. Add a **Plinth** node to your scene.
2. Make your Sprite2D, AnimatedSprite2D or TextureRect a child of it (or set `target` to point at it).
3. Set `stone` to one of `addons/plinth/materials/*.tres`.

From code:

```gdscript
var plinth := Plinth.new()
plinth.stone = load("res://addons/plinth/materials/bronze.tres")
plinth.carved_name = "The Founder"
plinth.add_child(my_sprite)
add_child(plinth)

plinth.petrify = 0.0
plinth.petrify_to(1.5)      # stone climbs from the feet to the crown in 1.5 s, then emits `petrified`
plinth.restore(1.5)         # stone falls away from the crown, then emits `restored`
```

## Plinth properties

| Property | Default | What it does |
|---|---|---|
| `stone` | none | the PlinthMaterial the statue and its base are struck in |
| `age` | 0 | weathering, 0 fresh to 1 a century out of doors: lichen on the tops, rain streaks, moss low down |
| `petrify` | 1 | how far the stone has climbed, 0 the figure as it was, 1 stone to the crown; tween it or use the methods |
| `blank_eyes` | on | small dark specks in the top of the figure (eyes, pupils) are filled |
| `show_base` | on | stand the statue on a generated base |
| `carved_name` | empty | the name cut into the base: A to Z, 0 to 9 and `! . : - '`, at most 24 letters; others are left blank |
| `target` | empty | the sprite to strike; empty = the first Sprite2D, AnimatedSprite2D or TextureRect child |
| `texel_scale` | 1 | sprite pixels per pattern pixel: 1 for pixel art, 2 to 4 for a painted sprite drawn at high resolution |
| `noise_seed` | 0 | moves the pattern, so two statues in one material are not the same block of stone |
| `freeze_animation` | off | an AnimatedSprite2D stops on its frame while fully in stone and plays again when restored |
| `base_width` | 1.15 | base width as a multiple of the figure's width |

Methods: `petrify_to(seconds)`, `restore(seconds)` (both return the Tween), `refresh()` (call after you change the
sprite's texture or frames), `get_statue_material()`, `get_base()`, `get_target()`. Signals: `petrified`, `restored`.

The base is placed under the opaque part of the sprite, measured from the texture (for an AnimatedSprite2D, over every
frame of the current animation). A TextureRect is measured as if its texture fills its rectangle (the default stretch).

## The 48 materials

Each material is a `PlinthMaterial` resource. Every one is its own surface, never a tint: 16 surface families, three
materials each.

| Family | Materials |
|---|---|
| crystals | `granite_grey` `granite_rose` `granite_black` |
| veins | `marble_carrara` `marble_nero` `marble_verde` |
| strata | `sandstone` `red_sandstone` `bluestone` |
| cast metal | `bronze` `copper` `silver` |
| leaf | `gilt` `silver_leaf` `copper_leaf` |
| glass | `obsidian` `ruby_glass` `cobalt_glass` |
| ice | `ice_blue` `glacier_teal` `ice_frosted` |
| grain | `oak` `ebony` `driftwood` |
| crackle glaze | `porcelain` `celadon` `raku` |
| facets | `amethyst` `emerald` `quartz` |
| flecks | `labradorite` `goldstone` `lapis` |
| bands | `malachite` `agate` `onyx` |
| porous | `travertine` `pumice` `limestone` |
| rust | `rusted_iron` `corten` `wrought_iron` |
| cubes | `pyrite` `galena` `halite` |
| smooth | `jade` `alabaster` `soapstone` |

Every preset scene in `addons/plinth/presets/` is one material on one of the 12 demo sprites.

## PlinthMaterial properties

`surface` (the family), `tone_deep`, `tone_shadow`, `tone_mid`, `tone_light` (the colour ramp from recess to lit top),
`tone_accent` (veins, patina, inclusions, bands, rust), `tone_glint` (sparkle), `pattern_size`, `pattern_strength`,
`pattern_warp`, `pattern_angle`, `accent_amount`, `gloss`, `sparkle`, `translucency`, `form_contrast`, `edge_light`,
`tone_levels` (0 = smooth; pixel art reads best at 5 to 8). Duplicate a `.tres` and move a slider to make your own.

## Renderers and versions

Run on Godot **4.7.2** under **Forward+** and **Compatibility** (OpenGL 3, the web renderer). Older Godot versions were
not run.

Cost: each statue is one shader pass over its sprite and one over its base; the base is drawn once, when the statue is
set up or `refresh()` is called. On our test machine (one AMD Radeon laptop GPU, vsync off), 50 statues on screen at once
averaged under 10 ms a frame on both renderers, no frame over 40 ms. Measure on your own target hardware.

## The demo sprites

`addons/plinth/demo_cast/` holds the sprites the presets strike: four adventurers and two townsfolk from our sprite packs
and six painted creatures. They are there so the presets show something; you may use them in your games under the
licence. Your own sprites are the point.

## Licence

See `LICENSE.txt`. AI-generated: the code, the materials and the demo were written by an AI, and the demo sprites were
drawn by AI image models.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
