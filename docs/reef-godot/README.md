# Reef for Godot 4: Reefs Grown on Your Own TileMapLayer, 12 Families in 4 Waters (48 Presets) — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Reef for Godot 4: Reefs Grown on Your Own TileMapLayer, 12 Families in 4 Waters (48 Presets)  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Docs published:** 2026-12-04


---

# Reef for Godot 4

**Reefs grown on your own TileMapLayer, for Godot 4.7: 12 families in 4 waters, 48 presets.**
Version 1.0.0 · Core Systems Asset Factory

Reef grows coral, sponges, kelp, sea grass, anemones and shells along the exposed edges of the level you already
painted: floors grow up, ceilings hang down, walls grow out into the water. Every growth sways on one current you set.
Nothing is an image: every form is drawn in code at runtime from a seeded recipe, and the look comes from a style
resource you can edit. Paint or erase tiles while the game runs and the reef grows again by itself.

## Install

1. Copy `addons/reef/` into your project's `addons/` folder. There is no plugin to enable.
2. Add a **ReefGrowth2D** node and set its `layer` to your TileMapLayer and its `style` to one of the files in
   `addons/reef/styles/` (or a copy you edited). It grows when it enters the tree.
3. Keep the ReefGrowth2D unrotated against the layer (a sibling of the layer, or a child of it, is right); scale is fine.

Or from code:

```gdscript
var reef := ReefGrowth2D.new()
reef.layer = $Level/Ground
reef.style = load("res://addons/reef/styles/staghorn-shallows.tres")
add_child(reef)
reef.current = Vector2(12, 0)
```

Open `demo/demo.tscn` and press F5 to see every preset on the same rock stage (LEFT / RIGHT next preset, UP / DOWN
next family in the same water, Q / E turn the current, R grow a new reef). Every scene in `addons/reef/presets/` is one
preset on that stage: run one alone (F6) and it centres and frames itself at the largest whole scale that fits the window.

## How it reads your map

Every used cell of the layer is rock. If your TileSet has a **bool custom data layer**, name it in `solid_data` and only
tiles where it is true count as rock, so water tiles painted on the same layer stay water. An edge is exposed where a rock
cell meets an open cell. Each family grows only where it belongs (the table below), and each growth is held to the open
water in front of its edge. With `clip_to_rock` on (the default) nothing the reef draws lands on a rock cell: a growth, a
kelp-water twin or a tip swaying in the current is cut at the stone.

## ReefGrowth2D

| property | what it does |
| --- | --- |
| `layer` | the TileMapLayer the reef grows on |
| `style` | what grows: a ReefStyle (a family in a water) |
| `solid_data` | optional name of a bool custom data layer; only tiles where it is true are rock (a name your TileSet does not have counts every tile as rock) |
| `growth_seed` | change it for a different reef on the same tiles |
| `current` | how far every soft tip leans, in pixels (x right, y down); the sway rides on top of it |
| `watch_layer` | grow again by itself when tiles are painted or erased at runtime (checked twice a second) |
| `clip_to_rock` | cut the reef to the open water (default on); off lets growths overhang the stone at inner corners |

| method | returns |
| --- | --- |
| `regrow()` | grows the reef again from the layer, the style and the seed |
| `growth_count()` | how many growths the last `regrow()` placed |
| `triangle_count()` | how many triangles the reef mesh holds |
| `tile_px()` | one tile of the layer measured in this node's pixels |

The whole reef is one mesh drawn once and swayed by one shader (`reef_sway.gdshader`); in kelp water the twins are a
second mesh drawn behind it.

## ReefStyle

A family in a water. Edit a copy of any file in `addons/reef/styles/`:

| field | what it does |
| --- | --- |
| `family` | which of the families grows |
| `water` | a ReefWater: how every growth is lit |
| `base_color`, `tip_color` | the body, blended to the tips |
| `accent_color` | details (rims, lips, polyps) |
| `glow_color` | the glowing spots, in waters that glow |
| `density` | chance per exposed tile edge that this family grows there (before the water's own density) |
| `size` | size of one growth, 1 = about its family's natural size in tiles |
| `twins` | in waters that draw twins, draw one behind each growth of this family |
| `sway_px`, `sway_speed` | how far and how fast the soft parts sway |
| `flex` | how much of the family moves at all: 0 stone hard, 1 all of it |

## ReefWater

The water decides how a reef is LIT, not only its colour:

| field | what it does |
| --- | --- |
| `saturation`, `darken` | how much of a growth's colour survives, and how far it is darkened |
| `fog_color`, `fog_mix` | the water's own colour mixed into every growth |
| `top_light` | how much brighter the side facing the light is |
| `caustics`, `caustic_color` | moving caustic light on every growth |
| `rim_px`, `rim_color` | a back-lit rim behind every growth, in screen pixels |
| `twins` | a paler fogged twin grown behind each growth |
| `glow`, `pulse` | glowing spots at tips, rims and polyps, and how much they pulse |
| `density`, `size` | multiply every family's density and size in this water |
| `backdrop_top`, `backdrop_bottom`, `rock_color`, `backdrop_style` | only the preview stage (ReefShowcase2D) uses these |

## The 12 families

| family | form | grows on |
| --- | --- | --- |
| Staghorn coral | forking branches with pale tips, three levels deep | floors |
| Sea fan | a flat lattice fan on forked branches, a translucent web between them | floors and walls |
| Plate coral | stacked tables on a stalk; on a wall, thick brackets that jut out with a rounded lip | floors and walls |
| Brain coral | a dome cut by meandering valleys that run side by side | floors |
| Tube sponge | clustered open tubes; on a wall they leave the rock and bend up | floors and walls |
| Barrel sponge | a rough ribbed vase with a jagged dark mouth, pitted | floors |
| Anemone | a column under a crown of curling tentacles | floors, walls and ceilings |
| Giant kelp | tall wavy stipes with ruffled blades and float bulbs | floors |
| Sea grass meadow | a dense meadow of ribbons | floors |
| Bubble algae | glossy spheres packed against the rock | floors, walls and ceilings |
| Mussel bed | overlapping shells with growth lines and pearly lips | floors, walls and ceilings |
| Sea whip | long single whips lined with polyps | floors and ceilings |

## The 4 waters

- **Sunlit shallows** (`shallows`): bright, with moving caustic light on every growth and sun rays behind.
- **Cold kelp water** (`kelp`): muted and cold, with a paler fogged twin of each growth behind it, so the reef reads in layers.
- **Twilight water** (`twilight`): dark bodies under a pale back-lit rim, against a dusk gradient.
- **The abyss** (`abyss`): near-black bodies under a faint cold rim, lit by pulsing bioluminescent spots, in marine snow.

## The 48 presets

Each is `addons/reef/styles/<id>.tres` with its preview scene `addons/reef/presets/<id>.tscn`:

- `staghorn-shallows` **Staghorn coral in sunlit shallows**
- `staghorn-kelp` **Staghorn coral in cold kelp water**
- `staghorn-twilight` **Staghorn coral in twilight water**
- `staghorn-abyss` **Staghorn coral in the abyss**
- `sea-fan-shallows` **Sea fan in sunlit shallows**
- `sea-fan-kelp` **Sea fan in cold kelp water**
- `sea-fan-twilight` **Sea fan in twilight water**
- `sea-fan-abyss` **Sea fan in the abyss**
- `plate-shallows` **Plate coral in sunlit shallows**
- `plate-kelp` **Plate coral in cold kelp water**
- `plate-twilight` **Plate coral in twilight water**
- `plate-abyss` **Plate coral in the abyss**
- `brain-shallows` **Brain coral in sunlit shallows**
- `brain-kelp` **Brain coral in cold kelp water**
- `brain-twilight` **Brain coral in twilight water**
- `brain-abyss` **Brain coral in the abyss**
- `tube-sponge-shallows` **Tube sponge in sunlit shallows**
- `tube-sponge-kelp` **Tube sponge in cold kelp water**
- `tube-sponge-twilight` **Tube sponge in twilight water**
- `tube-sponge-abyss` **Tube sponge in the abyss**
- `barrel-sponge-shallows` **Barrel sponge in sunlit shallows**
- `barrel-sponge-kelp` **Barrel sponge in cold kelp water**
- `barrel-sponge-twilight` **Barrel sponge in twilight water**
- `barrel-sponge-abyss` **Barrel sponge in the abyss**
- `anemone-shallows` **Anemone in sunlit shallows**
- `anemone-kelp` **Anemone in cold kelp water**
- `anemone-twilight` **Anemone in twilight water**
- `anemone-abyss` **Anemone in the abyss**
- `giant-kelp-shallows` **Giant kelp in sunlit shallows**
- `giant-kelp-kelp` **Giant kelp in cold kelp water**
- `giant-kelp-twilight` **Giant kelp in twilight water**
- `giant-kelp-abyss` **Giant kelp in the abyss**
- `sea-grass-shallows` **Sea grass meadow in sunlit shallows**
- `sea-grass-kelp` **Sea grass meadow in cold kelp water**
- `sea-grass-twilight` **Sea grass meadow in twilight water**
- `sea-grass-abyss` **Sea grass meadow in the abyss**
- `bubble-algae-shallows` **Bubble algae in sunlit shallows**
- `bubble-algae-kelp` **Bubble algae in cold kelp water**
- `bubble-algae-twilight` **Bubble algae in twilight water**
- `bubble-algae-abyss` **Bubble algae in the abyss**
- `mussel-bed-shallows` **Mussel bed in sunlit shallows**
- `mussel-bed-kelp` **Mussel bed in cold kelp water**
- `mussel-bed-twilight` **Mussel bed in twilight water**
- `mussel-bed-abyss` **Mussel bed in the abyss**
- `sea-whip-shallows` **Sea whip in sunlit shallows**
- `sea-whip-kelp` **Sea whip in cold kelp water**
- `sea-whip-twilight` **Sea whip in twilight water**
- `sea-whip-abyss` **Sea whip in the abyss**

## Renderers and versions

Run on Godot **4.7.2** under **Forward+** and **Compatibility**: every preset photographed under both and compared,
with no engine error line under either. Earlier Godot 4 versions were not run. The preview stage (ReefShowcase2D) paints its
rock in code; in your game the reef grows on your own tiles.

## Licence

See LICENSE.txt: use it in any number of games; do not resell or redistribute the files as a pack, addon or template.
This pack is AI-generated: every script, shader, style and water in it was written by an AI.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
