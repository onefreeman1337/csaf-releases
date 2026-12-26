# Bone: your town turned to bone and ash for RPG Maker MZ: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Bone: your town turned to bone and ash for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-26


---

# Bone for RPG Maker MZ

Your own town buried in fallen ash, or burnt down to an ossuary of skulls and bone, and embers in its empty windows
that kindle as the player comes near and follow them. Part 3 of the **Nightfold** volume (horror states for your own
maps, from your own tileset).

When a map loads, Bone reads the tileset images your project already uses and derives two states from those
pixels. Then it puts the whole map, a region or a rectangle into one of them, and can play the change on screen:
the town's face crumbles away tile by tile from where the player stands, and the ash and bone are under it.

Your map file is never touched. Events, cutscenes and passability stay exactly as you made them. No image files
ship with Bone, and nothing is drawn by hand: every changed tile is made from your own art, and the cracks,
bones and sockets are drawn by the plugin when the map loads.

## The two states

| State | What happens to your town |
| --- | --- |
| `ashen` | Ash has fallen on the town. Everything goes grey under it, the grass dies and the trees stand bare, a few dead leaves left on their branches, the hedges dead brush. The ash lies on the ground and the roofs, half burying their detail, the roofs palest, and the walls under them are dark with soot. The earth roads are trodden, the ash on them pressed darker than the ground beside them. Dark cracks with embers deep in them split the ground, a few of them climbing a wall, bones work up through the lawns and the paving and gather at the foot of the walls, ash lies in drifts around them and where the cracks meet, the windows go black with soot and the water silts grey, a still grey-brown mud with its ripples dull on it. About half of the windows hold a socket, cold, whose ember kindles only when the player is close. Your own tiles are all still there underneath. |
| `ossuary` | The town has burnt down to an ossuary. Every wall is rebuilt in courses of skulls and long bones, two skulls over two bones in every quarter tile. The paving becomes slabs of bone, laid stone for stone as you drew it, lawns and fields become ash, earth roads become ash trodden darker, and roofs become bleached bone, each roof keeping a trace of its own colour, re-laid in courses of long bones like shingles. Every window becomes a black socket with an ember in it, and more sockets open in the walls themselves. Dark cracks with embers deep in them run across the ground, some of them up the walls, never over the roofs, skulls lie in the ash, skull heaps lie on the open ground, no two piled alike, and more tumble from the foot of every wall onto the street. The water turns black and still, a few cold glints left on it, trees burn down to black branches with a little char left on them, hedges to smouldering stubble, and flowers become knobs of bone. Crates, doors, fences, stairs and signs keep their own drawing, plank for plank, carved in bone. |

**The embers are alive.** Cold, a socket is a dark hole with ash heaped in it, a few dull red grains of coal still showing in the ash.
As the player comes within range the ash sinks and the ember kindles in it, a lumpy coal hottest at one side, turns
to follow the player as they walk, and now and then chokes and rekindles, each on its own clock. It goes cold again when the player walks away. An ossuary town's embers kindle
from further off than an ashen town's (twice as far).

**The bone is yours.** It is shaped by your own tiles: a light stone stands up and a dark joint falls into shadow,
a crate keeps its planks and a stair its steps, and the light falls on them from the upper left. The tones are mixed from your tileset's own wood and stone tones pulled toward bone.

## Install

1. Copy **both** files from `js/plugins/` into your project's `js/plugins/` folder:
   - `BoneCore.js`
   - `Bone.js`
2. In the Plugin Manager, add them **in this order** and turn both ON:
   1. `BoneCore.js`
   2. `Bone.js`
3. Put a map into a state with a notetag or a plugin command (below).

> Nothing breaks if the two are listed the other way round: `Bone.js` looks for `BoneCore.js` the first time it
> needs it, not when it loads.

## Map notetags

Write these in **Map Properties > Note**:

| Notetag | Effect |
| --- | --- |
| `<Bone: ossuary>` | The whole map starts in that state. |
| `<Bone region 5: ashen>` | Every cell painted with region 5 starts in that state. Repeat the tag for more regions. |
| `<Bone preload: ossuary>` | Derive this state while the map loads too, so a later switch to it is instant. Separate several with commas. |

The state names are `ashen` and `ossuary`.

## Plugin commands

| Command | What it does |
| --- | --- |
| **Set State** | Target `map`, `region` (a region id) or `rect` (x, y, width, height in tiles). State: `ashen`, `ossuary`, or `none` to restore that target. Transition: `none`, `peel`, `years` or `fade`, with a duration in frames. For `peel`, the map cell it spreads out from (leave both at -1 for the player's cell). With **Wait for completion** on, the event pauses until the change has finished playing. |
| **Restore the map** | Removes everything Set State wrote on this map. |
| **Preload States** | Derive states now, for example during a fade, so a later Set State is instant. |

The transitions:

- `peel`: the town's face crumbles away tile by tile, outward from a point, the ash and bone under it showing. In
  its turn each tile crumbles away from the side facing that point, in ragged pieces, and some of them lift and fall. Cells at the same
  distance turn at slightly different moments, so open ground breaks up unevenly, but a house or a tree turns all
  at once and is never split down a seam, while the ground under a tree peels with the ground around it. The
  cracks, bones and sockets arrive with their own cell, never before it.
- `years`: the ash and bone come in through ragged patches that spread across tile borders.
- `fade`: the whole change cross-fades at once.

Only the cells that change take part in a transition: everything else on the map stays live, water still
moving, while the change plays.

What you set is **saved with the game**, separately for each map.

**Order of priority, lowest first:** map notetags, then switch bindings whose switch is ON, then what Set State
commands wrote. Within each of those, a rectangle wins over a region, and a region wins over the whole map.

## Script calls

```js
Bone.set('map', 'ossuary');
Bone.set('map', 'ossuary', { transition: 'peel' });                          // from the player
Bone.set('map', 'ossuary', { transition: 'peel', originX: 8, originY: 6, duration: 180 });
Bone.set('region', 'ashen', { regionId: 5, transition: 'years' });
Bone.set('rect', 'ossuary', { x: 4, y: 3, width: 5, height: 4 });
Bone.clear();               // restore the map
Bone.stateAt(x, y);         // 'ashen' | 'ossuary' | null
Bone.isBusy();              // true while deriving or while a change plays (its last flakes included)
```

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Variants per state | 3 | how many differently-marked copies of each derived tile to make (1 to 4); each map cell uses one, so the bone does not repeat every tile |
| Seed | 0 | change it for a different, still repeatable, set of cracks, bones and sockets; every map draws its own set from it |
| Flakes in the peel | ON | during a peel, pieces of the old town's face lift and fall away; OFF, the tiles only crumble |
| Embers | ON | the embers in the windows (and, ossuary, the sockets in the walls) that kindle as the player comes near and follow the player; OFF, none |
| Embers kindle within (tiles) | 4 | an ossuary town's embers kindle when the player is this close (1 to 20); an ashen town's at half of it |
| Switch bindings | none | while a switch is ON, a map (or one map's region) is in a state; commands you run later win |

## Good to know

- Deriving takes a moment each time a map that uses a state loads (nothing is kept between maps). A map that
  starts in a state waits for it behind the fade-in. A state first used mid-scene costs a short stall unless
  you preload it (notetag or command).
- The derived tiles are packed into the three spare texture slots MZ's tile renderer already has. If one map
  uses more distinct tiles in states than fit, Bone drops to fewer variants, and then leaves the overflow
  intact and says so in the console. It never draws a wrong tile.
- **Wrack**, **Drift**, **Rust** and **Flesh**, our other town-state plugins, use the same three slots. All of
  them can be installed; give each map its states from one of them. On a map where one of them has a state, Bone
  stands down and says so in the console.
- The cracks, bones and sockets sit on their own layer above the ground and below your characters. On a looping
  map they are left out (the tiles still change). The embers follow the player only, never events.
- Water keeps animating in both states.
- Bone reads tile art through the image the engine loaded; a tileset served from another origin without CORS
  cannot be read and stays intact (console).
- Map scenes only; battles are not touched.

## Compatibility

- Tested against RPG Maker MZ 1.x with the stock scripts unmodified, by running the plugins in the real engine.
- Plugin Manager order: `BoneCore.js`, then `Bone.js`.
- Core methods extended, 8, every one by saved-original prototype extension, **none replaced**:
  `Tilemap.prototype._addSpot`, `Tilemap.CombinedLayer.prototype.addRect`, `Spriteset_Map.prototype.loadTileset`,
  `Spriteset_Map.prototype.update`, `Spriteset_Map.prototype.destroy`, `Scene_Map.prototype.isReady`,
  `Game_Switches.prototype.onChange`, `Game_Interpreter.prototype.updateWaitMode`.
- MZ's own weather (Set Weather Effect) and screen tints (Tint Screen) draw over both states as usual, checked in the
  real engine. Weather and lighting plugins by other authors have not been tested with Bone.
- Saves: one small record per map you set a state on. Saves made before you installed the plugin load normally.

## Measured

The headless suite, the in-engine probe and the frame gate that back these claims ship in the studio's records,
not in this package. In RPG Maker MZ's own runtime, Bone reads no pixels at all during play (the tileset is read
once, when a map that uses a state loads), and the cracks, bones and sockets of a whole town are drawn in one extra
draw call a frame, following the player without allocating memory.

## Credits and licence

Core Systems Asset Factory. See `LICENSE.txt`. Bone's engine glue is forked from Flesh, Rust, Drift and Wrack, by
the same studio.

AI disclosure: an AI agent (Claude, by Anthropic) wrote all of Bone's code, including the code that draws the
cracks, bones and sockets. The store images are captures of it, and the cover illustration was generated
by an AI image model.

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
