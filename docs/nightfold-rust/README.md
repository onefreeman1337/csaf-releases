# Rust: your town re-struck as its rust otherworld for RPG Maker MZ: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Rust: your town re-struck as its rust otherworld for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-26


---

# Rust for RPG Maker MZ

Your own town, weeping rust, or turned into its rust otherworld. Part 1 of the **Nightfold** volume (horror
states for your own maps, from your own tileset).

When a map loads, Rust reads the tileset images your project already uses and derives two states from those
pixels. Then it puts the whole map, a region or a rectangle into one of them, and can play the change on screen:
the town peels away tile by tile from where the player stands, flakes of it falling into the dark.

Your map file is never touched. Events, cutscenes and passability stay exactly as you made them. No image files
ship with Rust, and nothing is drawn by hand: every changed tile is made from your own art.

## The two states

| State | What happens to your town |
| --- | --- |
| `weeping` | The town starts to turn. Everything goes grimy and darker and the grass dies. The grout between your paving stones darkens to soot and pools of blood lie on some of the stones. Rust runs down the walls and roofs from their joints, the roofs weather to a dull grime, a few rust stains lie on the ground, the windows darken, the water goes murky with rust and the flowers wilt brown. Your own tiles are all still there underneath. |
| `otherworld` | The other side. Paved streets and squares become riveted iron floor plate, one plate to each half tile. Earth roads (any ground your map lays as a road, whatever its colour) become iron grating over a dark drop with a red glow far below. Lawns become rotten black ground with dried blood on it. Walls become corroded riveted plate and roofs rusted iron sheet, each house keeping its own material's colour (red tile rusts red, thatch goes ochre, slate goes a cold steel). The roofs are holed through, red light coming up from the room under each hole. Windows with glass in them, and lit lamps, glow red from inside and throw red light on the ground in front (a shuttered window with no glass stays dark). The water turns to blood. Round trees stand dead, cut back to their bare branches, and hedges become dead brush. Wood rots, stone and metal rust, and flowers dry to blood. |

**The rust is yours.** It is mixed from your tileset's own wood and stone tones pulled toward rust. Light and shadow drawn into your tiles (the courses of a wall, the shading along a roof) carry
over into the plate and the grating, because each pixel is measured against its own tile.

## Install

1. Copy **both** files from `js/plugins/` into your project's `js/plugins/` folder:
   - `RustCore.js`
   - `Rust.js`
2. In the Plugin Manager, add them **in this order** and turn both ON:
   1. `RustCore.js`
   2. `Rust.js`
3. Put a map into a state with a notetag or a plugin command (below).

> Nothing breaks if the two are listed the other way round: `Rust.js` looks for `RustCore.js` the first time it
> needs it, not when it loads.

## Map notetags

Write these in **Map Properties > Note**:

| Notetag | Effect |
| --- | --- |
| `<Rust: otherworld>` | The whole map starts in that state. |
| `<Rust region 5: weeping>` | Every cell painted with region 5 starts in that state. Repeat the tag for more regions. |
| `<Rust preload: otherworld>` | Derive this state while the map loads too, so a later switch to it is instant. Separate several with commas. |

The state names are `weeping` and `otherworld`.

## Plugin commands

| Command | What it does |
| --- | --- |
| **Set State** | Target `map`, `region` (a region id) or `rect` (x, y, width, height in tiles). State: `weeping`, `otherworld`, or `none` to restore that target. Transition: `none`, `peel`, `years` or `fade`, with a duration in frames. For `peel`, the map cell it spreads out from (leave both at -1 for the player's cell). With **Wait for completion** on, the event pauses until the change has finished playing. |
| **Restore the map** | Removes everything Set State wrote on this map. |
| **Preload States** | Derive states now, for example during a fade, so a later Set State is instant. |

The transitions:

- `peel`: the town peels away tile by tile, outward from a point. In its turn each tile crumbles away in small
  blocks and pieces of it lift and fall into the dark. Cells at the same distance turn at slightly
  different moments, so open ground breaks up unevenly, but a house or a tree turns all at once and is
  never split down a seam.
- `years`: the change creeps in through ragged patches that grow across tile borders, the old town rusting just
  ahead of the edge.
- `fade`: the whole change cross-fades at once.

Only the cells that change take part in a transition: everything else on the map stays live, water still
moving, while the change plays.

What you set is **saved with the game**, separately for each map.

**Order of priority, lowest first:** map notetags, then switch bindings whose switch is ON, then what Set State
commands wrote. Within each of those, a rectangle wins over a region, and a region wins over the whole map.

## Script calls

```js
Rust.set('map', 'otherworld');
Rust.set('map', 'otherworld', { transition: 'peel' });                          // from the player
Rust.set('map', 'otherworld', { transition: 'peel', originX: 8, originY: 6, duration: 180 });
Rust.set('region', 'weeping', { regionId: 5, transition: 'years' });
Rust.set('rect', 'otherworld', { x: 4, y: 3, width: 5, height: 4 });
Rust.clear();               // restore the map
Rust.stateAt(x, y);         // 'weeping' | 'otherworld' | null
Rust.isBusy();              // true while deriving or while a change plays (its last flakes included)
```

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Variants per state | 3 | how many differently-marked copies of each derived tile to make (1 to 4); each map cell uses one, so rivets, rust runs and wear do not repeat every tile |
| Seed | 0 | change it for a different, still repeatable, set of stains, runs, holes and plates |
| Flakes in the peel | ON | during a peel, pieces of the old tiles lift and fall away into the dark; OFF, the tiles only crumble |
| Switch bindings | none | while a switch is ON, a map (or one map's region) is in a state; commands you run later win |

## Good to know

- Deriving takes a moment each time a map that uses a state loads (nothing is kept between maps). A map that
  starts in a state waits for it behind the fade-in. A state first used mid-scene costs a short stall unless
  you preload it (notetag or command).
- The derived tiles are packed into the three spare texture slots MZ's tile renderer already has. If one map
  uses more distinct tiles in states than fit, Rust drops to fewer variants, and then leaves the overflow
  intact and says so in the console. It never draws a wrong tile.
- **Wrack** and **Drift**, our other town-state plugins, use the same three slots. All of them can be installed;
  give each map its states from one of them. On a map where Wrack or Drift has a state, Rust stands down and
  says so in the console.
- Water keeps animating in both states.
- On a looping map the stains, the pools, the holes in the roofs and the red light of windows and lamps are left
  out (the tiles still change).
- Rust reads tile art through the image the engine loaded; a tileset served from another origin without CORS
  cannot be read and stays intact (console).
- Map scenes only; battles are not touched.

## Compatibility

- Tested against RPG Maker MZ 1.x with the stock scripts unmodified, by running the plugins in the real engine.
- Plugin Manager order: `RustCore.js`, then `Rust.js`.
- Core methods extended, 8, every one by saved-original prototype extension, **none replaced**:
  `Tilemap.prototype._addSpot`, `Tilemap.CombinedLayer.prototype.addRect`, `Spriteset_Map.prototype.loadTileset`,
  `Spriteset_Map.prototype.update`, `Spriteset_Map.prototype.destroy`, `Scene_Map.prototype.isReady`,
  `Game_Switches.prototype.onChange`, `Game_Interpreter.prototype.updateWaitMode`.
- MZ's own weather (Set Weather Effect) and screen tints (Tint Screen) draw over both states as usual, checked in the
  real engine. Weather and lighting plugins by other authors have not been tested with Rust.
- Saves: one small record per map you set a state on. Saves made before you installed the plugin load normally.

## Measured

The headless suite, the in-engine probe and the frame gate that back these claims ship in the studio's records,
not in this package. In RPG Maker MZ's own runtime, Rust reads no pixels at all during play (the tileset is read
once, when a map that uses a state loads). A peel crossing the whole 24 x 16 screen with its flakes in the air
renders in fewer than 20 draw calls a frame, with no texture uploads and no growth in display objects.

## Credits and licence

Core Systems Asset Factory. See `LICENSE.txt`. Rust's engine glue is forked from Drift and Wrack, by the same
studio.

AI disclosure: an AI agent (Claude, by Anthropic) wrote all of Rust's code. The store images are captures of it, and the cover illustration was generated
by an AI image model.

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
