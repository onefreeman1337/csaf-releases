# Benthic for Godot 4: The Underwater Volume (Reef, Fathom, Tidewater, 156 Presets) — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Benthic for Godot 4: The Underwater Volume (Reef, Fathom, Tidewater, 156 Presets)  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Docs published:** 2026-12-06


---

# Benthic for Godot 4

**The underwater volume: three addons, 156 presets, one Godot 4.7 project.** Version 1.0.0 · Core Systems Asset Factory

Benthic puts three underwater layers into a 2D Godot game, each drawn at runtime by code (no image files in any addon):

| part | folder | what it does | presets |
| --- | --- | --- | --- |
| **Reef** | `addons/reef/` | a reef grown along the exposed edges of your own TileMapLayer: floors grow up, ceilings hang down, walls grow out, nothing grows into rock; 12 families in 4 waters, one mesh and one draw call, swayed by one current | 48 reefs |
| **Fathom** | `addons/fathom/` | turns a scene into an underwater level from one node: a backdrop, the light grade, caustics, shafts, marine snow and 48 species that swim, school, hunt and hide, in 12 seas | 48 species + 12 seas |
| **Tidewater** | `addons/tidewater/` | 2D water shaders: top-down surfaces, side-on water that bends and mirrors and ripples where things hit it, waterfalls, and the dive below the line | 48 waters |

Each part works alone; together they share one level. Reef and Fathom read the same TileMapLayer.

## Install

Copy the folder of each part you want from `godot/addons/` into your project's `addons/` folder. None needs a plugin enabled.
Then follow that part's own Readme, which ships unchanged in `docs/`:

- `docs/Reef_Readme.md`: a ReefGrowth2D beside your TileMapLayer, a style, the current.
- `docs/Fathom_Readme.md`: a FathomSea2D in your level, a sea id, the light, the life.
- `docs/Tidewater_Readme.md`: a preset from TidewaterCatalog, its size, `splash()`.

The three addons have no class, autoload or input action in common, so any two or all three install side by side.

## Using them together

In a side-on level: your TileMapLayer of rock, then a ReefGrowth2D on it, then a FathomSea2D with `floor_layer` set to the same
layer (set `kelp_density` to 0 when the reef does the planting), then your player (in the group `fathom_watch`, so shoals
part round it), then a side-on Tidewater surface last, because it reads the screen:

```gdscript
var reef := ReefGrowth2D.new()
reef.layer = $Rock
reef.style = load("res://addons/reef/styles/staghorn-shallows.tres")
add_child(reef)
var sea := FathomSea2D.new()
sea.sea = "coral-garden"
sea.floor_layer = $Rock
sea.kelp_density = 0.0
add_child(sea)
var surface := TidewaterCatalog.instantiate("ocean_swell") as TidewaterSide
surface.position = Vector2(640, 100)
surface.size = Vector2(1280, 2400)   # deeper than the level: Fathom is the sea, Tidewater only the surface
surface.clarity = 0.9
add_child(surface)
surface.splash(player.global_position.x, 1.0)   # when the player breaks the surface
```

Give the surface a body deeper than your level, as above. Tidewater's side-on body darkens toward its own bottom edge, and
over Fathom's sea a shallow body's bottom edge reads as a straight line through open water (the Reef Room does it this way).

## The project

Open `godot/project.godot` and press F5. The menu opens each part's own demo (every preset in it) and **the Reef Room**: the
three on one level. Each card shows its part running live in a strip (Reef on four boulders, a Fathom sea, a Tidewater sea
being splashed, and the Reef Room itself). The rock is painted in code; Reef grows two reefs on it, Fathom fills it with a sea and its fish, and
Tidewater draws the surface at the top, which ripples when the diver breaks it. The diver swims a loop by itself until you
press an arrow key; R grows a different reef on the same rock. F10 comes back to the menu from any demo. The launcher
(`godot/benthic/`) is demo code; your game does not need it.

## Renderers and versions

Every preset of the three parts was run and photographed under **Forward+** and **Compatibility** (OpenGL 3, the web
renderer) in Godot **4.7.2**, in this one project, with zero shader or script errors under either. Earlier Godot 4 versions
were not run.

On Windows this project runs Compatibility through ANGLE (`rendering/gl_compatibility/driver.windows = "opengl3_angle"` in
`project.godot`), as a precaution: on one tested AMD card the native OpenGL driver timed out on another of our three-addon
projects, whose menu opens three addons in one frame, and over ANGLE the same scene ran clean. Forward+, other platforms and
the addons themselves are untouched. Each of these three addons was gated alone on the native driver, so your own project
needs no setting.

## Licence

See LICENSE.txt: use it in any number of games, edit it freely; no resale or redistribution of the files as a pack; no AI
training. The demo tiles in `godot/demos/fathom/fixture/` come from CSAF's own Verdant 09 Town tileset (the folder's
NOTICE.txt names them).

This volume is AI-generated: every shader, script and preset, the demos and the room were written by an AI.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
