# Flesh: your town grown over with living flesh for RPG Maker MZ: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Flesh: your town grown over with living flesh for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-26


---

# Flesh for RPG Maker MZ

Your own town with flesh creeping through it, or wholly grown over with living flesh, and eyes in its windows that
open as the player comes near and follow them. Part 2 of the **Nightfold** volume (horror states for your own maps,
from your own tileset).

When a map loads, Flesh reads the tileset images your project already uses and derives two states from those
pixels. Then it puts the whole map, a region or a rectangle into one of them, and can play the change on screen:
the town's face crumbles away tile by tile from where the player stands, and the flesh is under it.

Your map file is never touched. Events, cutscenes and passability stay exactly as you made them. No image files
ship with Flesh, and nothing is drawn by hand: every changed tile is made from your own art, and the veins,
growths and eyes are drawn by the plugin when the map loads.

## The two states

| State | What happens to your town |
| --- | --- |
| `creeping` | The flesh starts to come through. Everything goes grimy and sickly and the grass yellows. Purple veins creep over the ground and up the walls and roofs, small nodules of flesh push up through the lawns and the paving and gather at the foot of the walls, raw flesh comes up through the ground in patches around them and where the veins meet, the windows film over milky and the water goes murky. About half of the windows hold an eye, shut, that opens only when the player is close. Your own tiles are all still there underneath. |
| `overgrown` | The town is wholly grown over. Every brick, paving stone and roof course swells into wet flesh in its own shape, with dark creases where the joints were, and a wet film catches the light on it in patches that differ from tile to tile. Lawns and fields become dark raw meat, earth roads become pale scar tissue, the paving becomes swollen lobes, walls become flesh and roofs a stretched skin, each roof keeping its own colour. Every window becomes a red socket with an eye in it, and more eyes open in the walls themselves. Veins and boils lie across the ground, and veins across the roofs. Mounds of flesh heave up out of the open ground, and flesh spills out from the foot of every wall onto the street. The water turns to blood, a dark smooth pool, trees and hedges become dark meat, wood and stone are grown over, and flowers swell into boils. |

**The eyes are alive.** Shut, they are swollen lids, pale skin with the lashes hanging from the closed lid line. As the player comes within range they open, turn to follow
the player as they walk, and blink, each on its own clock. They shut again when the player walks away. An
overgrown town's eyes open from further off than a creeping town's (half the range).

**The flesh is yours.** It is shaped by your own tiles: each pixel is read as a height inside its own tile, so a
light stone becomes a swelling and a dark joint a crease, and the light falls on it from the upper left. Its
tones are mixed from your tileset's own wood and stone tones pulled toward flesh.

## Install

1. Copy **both** files from `js/plugins/` into your project's `js/plugins/` folder:
   - `FleshCore.js`
   - `Flesh.js`
2. In the Plugin Manager, add them **in this order** and turn both ON:
   1. `FleshCore.js`
   2. `Flesh.js`
3. Put a map into a state with a notetag or a plugin command (below).

> Nothing breaks if the two are listed the other way round: `Flesh.js` looks for `FleshCore.js` the first time it
> needs it, not when it loads.

## Map notetags

Write these in **Map Properties > Note**:

| Notetag | Effect |
| --- | --- |
| `<Flesh: overgrown>` | The whole map starts in that state. |
| `<Flesh region 5: creeping>` | Every cell painted with region 5 starts in that state. Repeat the tag for more regions. |
| `<Flesh preload: overgrown>` | Derive this state while the map loads too, so a later switch to it is instant. Separate several with commas. |

The state names are `creeping` and `overgrown`.

## Plugin commands

| Command | What it does |
| --- | --- |
| **Set State** | Target `map`, `region` (a region id) or `rect` (x, y, width, height in tiles). State: `creeping`, `overgrown`, or `none` to restore that target. Transition: `none`, `peel`, `years` or `fade`, with a duration in frames. For `peel`, the map cell it spreads out from (leave both at -1 for the player's cell). With **Wait for completion** on, the event pauses until the change has finished playing. |
| **Restore the map** | Removes everything Set State wrote on this map. |
| **Preload States** | Derive states now, for example during a fade, so a later Set State is instant. |

The transitions:

- `peel`: the town's face crumbles away tile by tile, outward from a point, the flesh under it showing. In its
  turn each tile crumbles away in small blocks and pieces of it lift and fall away. Cells at the same distance
  turn at slightly different moments, so open ground breaks up unevenly, but a house or a tree turns all at once
  and is never split down a seam, while the ground under a tree peels with the ground around it. The veins, growths
  and eyes arrive with their own cell, never before it.
- `years`: the flesh grows in through ragged patches that spread across tile borders.
- `fade`: the whole change cross-fades at once.

Only the cells that change take part in a transition: everything else on the map stays live, water still
moving, while the change plays.

What you set is **saved with the game**, separately for each map.

**Order of priority, lowest first:** map notetags, then switch bindings whose switch is ON, then what Set State
commands wrote. Within each of those, a rectangle wins over a region, and a region wins over the whole map.

## Script calls

```js
Flesh.set('map', 'overgrown');
Flesh.set('map', 'overgrown', { transition: 'peel' });                          // from the player
Flesh.set('map', 'overgrown', { transition: 'peel', originX: 8, originY: 6, duration: 180 });
Flesh.set('region', 'creeping', { regionId: 5, transition: 'years' });
Flesh.set('rect', 'overgrown', { x: 4, y: 3, width: 5, height: 4 });
Flesh.clear();               // restore the map
Flesh.stateAt(x, y);         // 'creeping' | 'overgrown' | null
Flesh.isBusy();              // true while deriving or while a change plays (its last flakes included)
```

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Variants per state | 3 | how many differently-marked copies of each derived tile to make (1 to 4); each map cell uses one, so the flesh does not repeat every tile |
| Seed | 0 | change it for a different, still repeatable, set of veins, growths and eyes; every map draws its own set from it |
| Flakes in the peel | ON | during a peel, pieces of the old town's face lift and fall away from the flesh under it; OFF, the tiles only crumble |
| Eyes | ON | eyes in the windows (and, overgrown, in the walls) that open as the player comes near and follow the player; OFF, no eyes |
| Eyes open within (tiles) | 4 | an overgrown town's eyes open when the player is this close (1 to 20); a creeping town's at half of it |
| Switch bindings | none | while a switch is ON, a map (or one map's region) is in a state; commands you run later win |

## Good to know

- Deriving takes a moment each time a map that uses a state loads (nothing is kept between maps). A map that
  starts in a state waits for it behind the fade-in. A state first used mid-scene costs a short stall unless
  you preload it (notetag or command).
- The derived tiles are packed into the three spare texture slots MZ's tile renderer already has. If one map
  uses more distinct tiles in states than fit, Flesh drops to fewer variants, and then leaves the overflow
  intact and says so in the console. It never draws a wrong tile.
- **Wrack**, **Drift** and **Rust**, our other town-state plugins, use the same three slots. All of them can be
  installed; give each map its states from one of them. On a map where one of them has a state, Flesh stands
  down and says so in the console.
- The veins, growths and eyes sit on their own layer above the ground and below your characters. On a looping
  map they are left out (the tiles still change). The eyes follow the player only, never events.
- Water keeps animating in both states.
- Flesh reads tile art through the image the engine loaded; a tileset served from another origin without CORS
  cannot be read and stays intact (console).
- Map scenes only; battles are not touched.

## Compatibility

- Tested against RPG Maker MZ 1.x with the stock scripts unmodified, by running the plugins in the real engine.
- Plugin Manager order: `FleshCore.js`, then `Flesh.js`.
- Core methods extended, 8, every one by saved-original prototype extension, **none replaced**:
  `Tilemap.prototype._addSpot`, `Tilemap.CombinedLayer.prototype.addRect`, `Spriteset_Map.prototype.loadTileset`,
  `Spriteset_Map.prototype.update`, `Spriteset_Map.prototype.destroy`, `Scene_Map.prototype.isReady`,
  `Game_Switches.prototype.onChange`, `Game_Interpreter.prototype.updateWaitMode`.
- MZ's own weather (Set Weather Effect) and screen tints (Tint Screen) draw over both states as usual, checked in the
  real engine. Weather and lighting plugins by other authors have not been tested with Flesh.
- Saves: one small record per map you set a state on. Saves made before you installed the plugin load normally.

## Measured

The headless suite, the in-engine probe and the frame gate that back these claims ship in the studio's records,
not in this package. In RPG Maker MZ's own runtime, Flesh reads no pixels at all during play (the tileset is read
once, when a map that uses a state loads), and the eyes, veins and growths of a whole town are drawn in one extra
draw call a frame, following the player without allocating memory.

## Credits and licence

Core Systems Asset Factory. See `LICENSE.txt`. Flesh's engine glue is forked from Rust, Drift and Wrack, by the
same studio.

AI disclosure: an AI agent (Claude, by Anthropic) wrote all of Flesh's code, including the code that draws the
veins, growths and eyes. The store images are captures of it, and the cover illustration was generated
by an AI image model.

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
