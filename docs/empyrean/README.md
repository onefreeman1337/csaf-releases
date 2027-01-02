# Empyrean: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Empyrean  
**Engine:** RPG Maker MZ  
**Docs published:** 2027-01-02


---

# Empyrean for RPG Maker MZ

Your own town turned into a heavenly realm. Walls become veined marble, gold leaf runs along every eave, ridge and
wall foot, water fills with moving light, the grass turns to a flowering meadow, light shafts slant across the map
and motes of light drift upward.

When a map loads, Empyrean reads the tileset images your project already uses and derives four heavenly looks from
those pixels. Then it puts the whole map, a region or a rectangle into one of them, and can play the change on
screen as a band of light rising up the map.

Your map file is never touched. Events, cutscenes and passability stay exactly as you made them. No image files
ship with Empyrean, and nothing is drawn by hand: every changed tile is made from your own art, and the light on top
of it is drawn live by the plugin.

## The four looks

| Look | What happens to your town |
| --- | --- |
| `dawn` | The first light. Rose-white marble walls, rose roofs, turquoise pools, and a spring-green meadow scattered with white and pink blossom. The window glass turns warm. |
| `gilded` | The temple. Ivory marble with gold veins, gold-leaf roofs, deep teal pools lit amber, and a golden-green meadow. The warmest, richest look. |
| `starlit` | The celestial night. Lapis marble with silver veins, indigo pools lit with starlight, a deep green night meadow with star flowers, and window glass that glows against the dark. The leaf turns silver, and the light shafts are at their strongest. |
| `crystal` | The clear sky. Blue-white marble, glass-blue roofs, sapphire pools, and an emerald meadow with pale blue and violet flowers. The leaf turns ice blue. |

In every look: each wall keeps its own masonry, re-struck as **marble veins**. Paving turns to marble with **gilded
joints**. Roofs keep their courses in the look's own colour. **Gold leaf** (silver under starlit, ice blue under
crystal) runs along every eave and roof ridge, along the foot of every wall and up the ends of every wall. Window
glass takes a warm light (where your tileset's windows have glass), doorways glow, trees and hedges take the look's
leaf colour, and flowers open in the meadow.

**The light is alive.** Light moves across the water (which still runs on MZ's own water animation), slanting light
shafts and a soft halo lie over every cell in a look, and motes of light drift slowly upward. Each can be switched
off or turned down.

**The marble is yours.** The marble is pulled toward the stone colours read from your own tileset, so two different
tilesets get two slightly different marbles.

## Install

1. Copy **both** files from `js/plugins/` into your project's `js/plugins/` folder:
   - `EmpyreanCore.js`
   - `Empyrean.js`
2. In the Plugin Manager, add them **in this order** and turn both ON:
   1. `EmpyreanCore.js`
   2. `Empyrean.js`
3. Put a map into a look with a notetag or a plugin command (below).

> Nothing breaks if the two are listed the other way round: `Empyrean.js` looks for `EmpyreanCore.js` the first time
> it needs it, not when it loads.

## Map notetags

Write these in **Map Properties > Note**:

| Notetag | Effect |
| --- | --- |
| `<Empyrean: dawn>` | The whole map starts in that look. |
| `<Empyrean region 5: starlit>` | Every cell painted with region 5 starts in that look. Repeat the tag for more regions. |
| `<Empyrean preload: gilded>` | Derive this look while the map loads too, so a later switch to it is instant. Separate several with commas. |

The look names are `dawn`, `gilded`, `starlit` and `crystal`.

## Plugin commands

| Command | What it does |
| --- | --- |
| **Set Look** | Target `map`, `region` (a region id) or `rect` (x, y, width, height in tiles). Look: `dawn`, `gilded`, `starlit`, `crystal`, or `none` to restore that target. Transition: `none`, `ascend`, `blossom` or `fade`, with a duration in frames. With **Wait for completion** on, the event pauses until the change has finished playing. |
| **Restore the map** | Removes everything Set Look wrote on this map. A map notetag, and a switch binding whose switch is ON, still apply afterwards: to turn such a map clean, use Set Look with the look `none`. |
| **Preload Looks** | Derive looks now, for example during a fade, so a later Set Look is instant. |

The transitions:

- `ascend`: a band of light rises from the bottom of the map to the top. Gold light and a swarm of motes ride the
  front; below it, the new look; above it, the town as it was. The light shafts and halo rise with the front.
- `blossom`: the change opens through soft patches that spread across tile borders.
- `fade`: the whole change cross-fades at once.

Only the cells that change take part in a transition: everything else on the map stays live while the change plays.

What you set is **saved with the game**, separately for each map.

**Order of priority, lowest first:** map notetags, then switch bindings whose switch is ON, then what Set Look
commands wrote. Within each of those, a rectangle wins over a region, and a region wins over the whole map. So a
command beats a binding whenever it ran, even if the binding's switch turns ON later; Restore the map hands the
map back to its notetags and bindings.

## Script calls

```js
Empyrean.set('map', 'dawn');
Empyrean.set('region', 'starlit', { regionId: 5, transition: 'blossom' });
Empyrean.set('rect', 'gilded', { x: 4, y: 3, width: 5, height: 4 });
Empyrean.set('map', 'dawn', { transition: 'ascend', duration: 180 });
Empyrean.clear();              // restore the map
Empyrean.preload('gilded');    // derive a look now; a list works too: 'dawn, starlit' or ['dawn', 'starlit']
Empyrean.stateAt(x, y);        // 'dawn' | 'gilded' | 'starlit' | 'crystal' | null
Empyrean.isBusy();             // true while deriving or mid-transition
```

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Gold leaf and water light | ON | the gold leaf on eaves, ridges, wall feet and wall ends, the light moving in the water and the meadow flowers; OFF turns all of these off (the light shafts and the motes have their own settings below) |
| Light shafts and halo | ON | slanting light shafts and a soft halo of light over every cell in a look |
| Rising motes | 80 | how many motes of light drift up over the cells in a look, 0 to 160 (0 = none) |
| Seed | 0 | change it for a different, still repeatable, set of flowers, water light, shafts and motes |
| Switch bindings | none | while a switch is ON, a map (or one map's region) is in a look; a Set Look command on that map wins over it until Restore the map |

## Good to know

- Deriving takes a moment the first time a map that uses a look loads, and a map that starts in a look waits for it
  behind the fade-in. Empyrean then keeps the last tileset's reading and looks in memory, so closing a menu, battle,
  shop or save screen back onto that map does not derive them again.
- A look first used mid-scene costs a short stall while it is derived. Preload it with the notetag or the Preload
  Looks command so that work happens while the map loads or during a fade.
- The derived tiles are packed into the three spare texture slots MZ's tile renderer already has. If one map uses
  more distinct tiles in looks than fit (most likely with all four looks on one map at once), the overflow stays as
  you drew it and Empyrean says so in the console. It never draws a wrong tile.
- **Wrack**, **Drift**, **Rust**, **Bone**, **Flesh** and **Cinderfall**, our other map-state plugins, use the same
  three slots. Any of them can be installed beside Empyrean, in either order; give each map its looks from one of
  them. On a map where one of them has a state, Empyrean stands down and says so in the console.
- The water keeps moving: MZ's own water animation drives it, and the light moves over it.
- The ascend transition always rises from the bottom of the map.
- A bright look can make the stock message window harder to read on some maps; any windowskin you already use is
  untouched.
- Empyrean reads tile art through the image the engine loaded; a tileset served from another origin without CORS
  cannot be read and stays intact (console).
- Map scenes only; battles are not touched. Passability does not change: a pool is exactly as walkable as the water
  it was.

## Compatibility

- Tested against the RPG Maker MZ 1.10.0 engine scripts, unmodified, by running the plugins in the real engine in a
  browser (a blank project and our test village); not tested on older 1.x versions or in a deployed build.
- Plugin Manager order: `EmpyreanCore.js`, then `Empyrean.js`.
- Core methods extended, 11, every one by saved-original prototype extension, **none replaced outside a map in an
  Empyrean look or an Empyrean wait**: `Tilemap.prototype._addAllSpots`, `Tilemap.prototype._addSpotTile`,
  `Tilemap.prototype.updateTransform`, `Tilemap.prototype._addSpot`, `Tilemap.CombinedLayer.prototype.addRect`,
  `Spriteset_Map.prototype.loadTileset`, `Spriteset_Map.prototype.update`, `Spriteset_Map.prototype.destroy`,
  `Scene_Map.prototype.isReady`, `Game_Switches.prototype.onChange`, `Game_Interpreter.prototype.updateWaitMode`.
- While a map has a look in use or a change playing, `Tilemap.prototype._addSpotTile` puts the lower object tiles on
  Empyrean's own layer, and while an event waits on a change, `Game_Interpreter.prototype.updateWaitMode` answers that
  wait itself; neither calls the original there. Every other map and wait calls the original. `_addSpot` and
  `addRect` call the original on every path.
- MZ's own weather (Set Weather Effect) and screen tints (Tint Screen) draw over the looks as usual, checked in the
  real engine. Weather and lighting plugins by other authors have not been tested with Empyrean.
- Saves: one small record per map you set a look on. Saves made before you installed the plugin load normally.

## Measured

The headless suite, the in-engine probe and the frame gate that back these claims ship in the studio's records, not
in this package. In RPG Maker MZ's own runtime, a band of light rising across the whole 24 x 16 screen from clean to
dawn, with 140 motes in the air, was measured at about **21** draw calls a frame (the gate's budget is 60) with no
texture uploads and no growth in display objects. Empyrean reads the tileset's pixels once per tileset: when a map
that uses a look loads, or at the first look set on a map that started without one.

## Credits and licence

Core Systems Asset Factory. See `LICENSE.txt`. Empyrean's engine glue is forked from Cinderfall, Drift and Wrack, by
the same studio.

AI disclosure: an AI agent (Claude, by Anthropic) wrote all of Empyrean's code. The store images are captures of it,
and the cover illustration was generated by an AI image model.

Credit is appreciated, never required: "Plugins: Core Systems Asset Factory, csassetfactory.com"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
