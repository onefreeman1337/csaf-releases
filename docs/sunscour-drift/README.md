# Drift: your town drifted with sand or buried in it, for RPG Maker MZ: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Drift: your town drifted with sand or buried in it, for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-26


---

# Drift for RPG Maker MZ

Your own town drifted with sand, or buried in it. Part 2 of the **Sunscour** volume (desert maps from your own
tileset).

When a map loads, Drift reads the tileset images your project already uses and derives two states from those
pixels. Then it puts the whole map, a region or a rectangle into one of them, and can play the change on screen
as a front of blowing sand.

Your map file is never touched. Events, cutscenes and passability stay exactly as you made them. No image files
ship with Drift, and nothing is drawn by hand: every changed tile is made from your own art.

## The two states

| State | What happens to your town |
| --- | --- |
| `drifted` | Sand has blown in. Drifts lie across your streets and lawns in patches that cross tile borders, rippled by the wind. Grass goes dry. A low bank of sand lies along every wall foot and every eave, sand lies in the roof courses, and a small heap stands at the foot of every door, barrel and tree. |
| `buried` | The desert has taken the town. Every kind of ground goes under one body of sand; your old streets and plazas show through only faintly. Wind ripples and the light on the dunes lie across it. Sand is banked high against every wall, over the doors and the lower windows, and drifted up over every eave. Barrels, crates and tree trunks stand in mounds. Flowers and pebbles go under. Hedges stand up out of the sand, dried out, and leaves go dry. The pool survives, silted. |

**The sand is yours.** Its colour is read from your tileset's own pale warm tones (sand, dry earth, plaster) and
pulled toward dune sand, so a green village and a desert town each get a sand that belongs to their art.

## Install

1. Copy **both** files from `js/plugins/` into your project's `js/plugins/` folder:
   - `DriftCore.js`
   - `Drift.js`
2. In the Plugin Manager, add them **in this order** and turn both ON:
   1. `DriftCore.js`
   2. `Drift.js`
3. Put a map into a state with a notetag or a plugin command (below).

> Nothing breaks if the two are listed the other way round: `Drift.js` looks for `DriftCore.js` the first time it
> needs it, not when it loads.

## Map notetags

Write these in **Map Properties > Note**:

| Notetag | Effect |
| --- | --- |
| `<Drift: buried>` | The whole map starts in that state. |
| `<Drift region 5: drifted>` | Every cell painted with region 5 starts in that state. Repeat the tag for more regions. |
| `<Drift preload: buried>` | Derive this state while the map loads too, so a later switch to it is instant. Separate several with commas. |

The state names are `drifted` and `buried`.

## Plugin commands

| Command | What it does |
| --- | --- |
| **Set State** | Target `map`, `region` (a region id) or `rect` (x, y, width, height in tiles). State: `drifted`, `buried`, or `none` to restore that target. Transition: `none`, `wind`, `years` or `fade`, with a duration in frames. With **Wait for completion** on, the event pauses until the change has finished playing. |
| **Restore the map** | Removes everything Set State wrote on this map. |
| **Preload States** | Derive states now, for example during a fade, so a later Set State is instant. |

The transitions:

- `wind`: a front of blowing sand sweeps across the map from the left, wandering across tile borders. Ahead of
  it blown sand already streaks the old town; on it, a band of sand streams past and grains fly downwind; behind
  it, the new state.
- `years`: the change creeps in through ragged patches that grow across tile borders.
- `fade`: the whole change cross-fades at once.

Only the cells that change take part in a transition: everything else on the map stays live, water still
moving, while the change plays.

What you set is **saved with the game**, separately for each map.

**Order of priority, lowest first:** map notetags, then switch bindings whose switch is ON, then what Set State
commands wrote. Within each of those, a rectangle wins over a region, and a region wins over the whole map.

## Script calls

```js
Drift.set('map', 'buried');
Drift.set('region', 'drifted', { regionId: 5, transition: 'years' });
Drift.set('rect', 'buried', { x: 4, y: 3, width: 5, height: 4, transition: 'wind', duration: 180 });
Drift.clear();              // restore the map
Drift.stateAt(x, y);        // 'drifted' | 'buried' | null
Drift.isBusy();             // true while deriving or mid-transition
```

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Variants per state | 3 | how many differently-marked copies of each derived tile to make (1 to 4); each map cell uses one, so marks do not repeat every tile |
| Seed | 0 | change it for a different, still repeatable, set of drifts, banks and ripples |
| Wind ripples on the sand | ON | the ripple lines and the dune light on buried ground; OFF leaves the sand plain |
| Switch bindings | none | while a switch is ON, a map (or one map's region) is in a state; commands you run later win |

## Good to know

- Deriving takes a moment each time a map that uses a state loads (nothing is kept between maps). A map that
  starts in a state waits for it behind the fade-in. A state first used mid-scene costs a short stall unless
  you preload it (notetag or command).
- The derived tiles are packed into the three spare texture slots MZ's tile renderer already has. If one map
  uses more distinct tiles in states than fit, Drift drops to fewer variants, and then leaves the overflow
  intact and says so in the console. It never draws a wrong tile.
- **Wrack**, our town-states plugin (burned, ruined, overgrown, abandoned, flooded), uses the same three slots.
  Both can be installed; give each map its states from one of them. On a map where Wrack has a state, Drift
  stands down and says so in the console.
- Water keeps animating in both states.
- The wind transition always blows from the left of the map.
- Drift reads tile art through the image the engine loaded; a tileset served from another origin without CORS
  cannot be read and stays intact (console).
- Map scenes only; battles are not touched.

## Compatibility

- Tested against RPG Maker MZ 1.x with the stock scripts unmodified, by running the plugins in the real engine.
- Plugin Manager order: `DriftCore.js`, then `Drift.js`.
- Core methods extended, 11, every one by saved-original prototype extension, **none replaced**:
  `Tilemap.prototype._addAllSpots`, `Tilemap.prototype._addSpotTile`, `Tilemap.prototype.updateTransform`,
  `Tilemap.prototype._addSpot`, `Tilemap.CombinedLayer.prototype.addRect`, `Spriteset_Map.prototype.loadTileset`,
  `Spriteset_Map.prototype.update`, `Spriteset_Map.prototype.destroy`, `Scene_Map.prototype.isReady`,
  `Game_Switches.prototype.onChange`, `Game_Interpreter.prototype.updateWaitMode`.
- MZ's own weather (Set Weather Effect) and screen tints (Tint Screen) draw over both states as usual, checked in the
  real engine. Weather and lighting plugins by other authors have not been tested with Drift.
- Saves: one small record per map you set a state on. Saves made before you installed the plugin load normally.

## Measured

The headless suite, the in-engine probe and the frame gate that back these claims ship in the studio's records,
not in this package. In RPG Maker MZ's own runtime, a wind front crossing the whole 24 x 16 screen from clean to
buried was measured at **fewer than 20** draw calls a frame with no texture uploads and no growth in display
objects, and Drift reads no pixels at all during play (the tileset is read once, when a map that uses a state
loads).

## Credits and licence

Core Systems Asset Factory. See `LICENSE.txt`. Drift's engine glue is forked from Wrack, by the same studio.

AI disclosure: an AI agent (Claude, by Anthropic) wrote all of Drift's code. The store images are captures of it, and the cover illustration was generated
by an AI image model.


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
