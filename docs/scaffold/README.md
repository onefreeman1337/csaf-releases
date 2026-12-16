# Scaffold — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Scaffold  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-16


---

# Scaffold — Your Own Town Rebuilt in Stages, From Your Own Tileset

**For RPG Maker MZ.** Version 1.0.0 · Core Systems Asset Factory

The village rebuilt. The castle restored. The guild hall going up while the story goes on.
A rebuilding needs the same town drawn four more times, and Scaffold draws them from the town you
already made. When a map loads, it reads the tileset images your project already uses and derives
four building stages from those pixels. Then it puts the whole map, a region, or a single building
into a stage, and can play the change on screen.

Your map file is never touched. Events, cutscenes and passability stay exactly as you made them.
No image files ship with Scaffold, and nothing is drawn by hand: every changed tile is made from
your own art.

---

## The four stages

| Stage | What your town looks like |
| --- | --- |
| `cleared` | The site is cleared and the work is about to start. Roofs go dull under dust; some bays are boarded over with a nailed patch of planks, some are roped under a tarpaulin. Walls dull and gather dust, and cracks are smeared over with fresh mortar. Windows are boarded across against the work. The lawns are trodden into dull, worn patches. Earth and paving go dull under dust. On plain floor tiles (the A5 sheet) the rubble is raked into the odd heap and an old board is left lying; paving is swept, with the odd board on it. Snow is only trodden: it is never greyed or littered with rubble. Crates, doors and fences dull under dust. |
| `scaffold` | Scaffolding stands on every wall face: an upright pole in every bay, a walkway of boards on a ledger with its shadow falling on the wall below, and a guard rail above. Some bays carry a ladder, others a diagonal brace. The scaffold passes **in front of** the windows and doors on the wall, as real scaffolding does. Roofs are worked bay by bay: stripped to the battens, roped under tarpaulin, or still tiled and dusty. Window panes are taped with a pale cross. Earth and paving take a sawdust tint, and plain floor tiles get a sawdust pile or a new board here and there. |
| `timber` | The frame stands in new-cut timber: every wooden beam of a wall turns pale, fresh wood, carrying its own shading. Plaster walls are bare lime plaster, not yet painted; stone walls are newly dressed. Roofs are half re-tiled from the eaves up, with fresh battens still showing above. The brown wood of doors, fences and crates goes half way to new-cut timber and keeps its grain; clay, stone and metal objects stay as drawn. Glass is clean, paving is re-pointed with fresh mortar (the joints stay darker than the stones, so the pattern holds), lawns are new turf, and bare earth is tamped smooth. |
| `finished` | Your own tiles back, as new: fresh colour on walls and roofs, a glaze along every course of roof tiles, clean glass catching the light, and greener lawns. |

Hedges, bushes, trees and flower clumps are left alone in the three working stages (a building
site does not touch them) and freshen with everything else when the town is finished. That
includes hedges drawn as wall tops on the A4 sheet.

Scaffold does not draw the ruin itself. A town that starts burned or broken needs that drawn
first, by your own tiles or another plugin; Scaffold takes over from `cleared`.

---

## Install

1. Copy **both** files from `js/plugins/` into your project's `js/plugins/` folder:
   - `ScaffoldCore.js`
   - `Scaffold.js`
2. In the Plugin Manager, add them **in this order** and turn both ON:
   1. `ScaffoldCore.js`
   2. `Scaffold.js`
3. Put a map into a stage with a notetag, a variable or a plugin command (below).

> Nothing breaks if the two are listed the other way round: `Scaffold.js` looks for
> `ScaffoldCore.js` the first time it needs it, not when it loads.

---

## Map notetags

Write these in **Map Properties → Note**:

| Notetag | Effect |
| --- | --- |
| `<Scaffold: timber>` | The whole map starts in that stage. |
| `<Scaffold region 5: scaffold>` | Every cell painted with region 5 starts in that stage. Repeat the tag for more regions. |
| `<Scaffold variable: 12>` | Variable 12 steps the whole map through the stages (see below). |
| `<Scaffold region 5 variable: 12>` | Variable 12 steps region 5. |
| `<Scaffold preload: timber, finished>` | Derive these stages while the map loads too, so a later change to them is instant. |

The stage names are `cleared`, `scaffold`, `timber` and `finished`.

### Stepping a town with one variable

A stepping variable reads **1 cleared, 2 scaffold, 3 timber, 4 finished**. Any other value (0, 5
and up, a negative number or a fraction) gives the variable **no say**: the map shows what its
notetags say, and with no stage notetag that is the town as you drew it. So a rebuilding quest can
count 0 for "not started", 1 to 4 for the work, and 5 for "done". Change the variable with Control
Variables as the story goes on and the map follows. Bind a variable with the notetags above or with
the **Variable bindings** parameter.

---

## Plugin commands

| Command | What it does |
| --- | --- |
| **Set Stage** | Target `map`, `region` (a region id) or `rect` (x, y, width, height in tiles; a rectangle reaching past the map edge is cut at the edge). Stage: one of the four, or `none` to show that target as drawn. Transition: `none` (the default), `build` or `fade`, with a duration in frames (default 120, two seconds). With **Wait for completion** on (the default), the event pauses until the change has finished playing. Setting the whole map replaces any regions and rectangles set before on that map. |
| **Next Stage** | Moves the map, or a region, one stage on: none, cleared, scaffold, timber, finished, then none again. On the whole map it steps from the stage most of the map shows. Its transition defaults to `build`, 120 frames. |
| **Restore the map** | Removes everything the commands set on this map. Notetags and variable bindings still apply. |
| **Preload Stages** | Derive stages now, for example during a fade, so a later Set Stage is instant. |

The transitions:

- `build`: the change spreads through ragged patches that grow across tile borders, edged in pixel
  steps, until the whole target has changed.
- `fade`: the whole change cross-fades at once.

Only the cells that change take part in a transition: everything else on the map stays live, water
still moving, while the change plays.

What the commands set is **saved with the game**, separately for each map.

**Order of priority, lowest first:** map notetags, then variable bindings, then what the commands
wrote. Within each of those, a rectangle wins over a region, and a region wins over the whole map.
A rectangle is set only by the Set Stage command or `Scaffold.set`; there is no rectangle notetag.

**"No stage" means two different things, on purpose:**

- **Set Stage `none`** is a setting. It shows its target as you drew it, over anything a notetag or
  a variable says for those cells.
- **A variable value outside 1 to 4** says nothing. The notetags decide those cells.
- To hand a map back to its notetags and variables after commands, use **Restore the map**.

---

## Parameters

| Parameter | Default | Meaning |
| --- | --- | --- |
| Variants per stage | 3 | How many differently-marked copies of each changed tile Scaffold makes. Each map cell picks one, so ladders, braces, tarpaulins and boards change from bay to bay. Use 1 to save memory. The rubble heaps, loose boards and sawdust piles on plain floor tiles live in the third copy only, so with 1 or 2 the ground is dusted but carries none. |
| Seed | 0 | Change it for a different (still repeatable) placing of ladders, braces, tarpaulins, boards and rubble. |
| Variable bindings | none | A list of rows, each a Variable, a Map id (0 means every map), a Target (`map` or `region`) and a Region id (used when the target is `region`). The variable steps its target through the stages, as above. A binding row and a variable notetag on the same map both apply. |

---

## Script calls

```js
Scaffold.set('map', 'scaffold');
Scaffold.set('region', 'timber', { regionId: 5, transition: 'build', duration: 180 });
Scaffold.set('rect', 'cleared', { x: 4, y: 3, width: 5, height: 4 });
Scaffold.set('map', 'none');          // restore the whole map
Scaffold.advance('map', { transition: 'build' });   // one stage on; returns the new stage
Scaffold.clear();                     // remove everything the commands set on this map
Scaffold.preload(['timber']);
Scaffold.stageAt(x, y);               // 'cleared' | 'scaffold' | 'timber' | 'finished' | null
Scaffold.isBusy();                    // true while deriving or mid-transition
```

---

## How Scaffold reads your tileset

Scaffold never guesses what a sheet is for, because MZ already declares it:

| Sheet | Read as |
| --- | --- |
| A1 | water |
| A2 | ground: grass, earth or paving, judged by each block's own colours |
| A3, rows 1 and 3 | building roofs |
| A3, rows 2 and 4 | building walls |
| A4 | wall tops (as ground) and wall faces (as walls) |
| A5 | floor tiles, judged like ground |
| B to E | objects: each 48×48 cell is judged by its own pixels as foliage, glass, wood, stone, a small scatter (three or more separate pieces, such as a flower clump), or other |

Two rules make the result tile cleanly:

- **Walls and roofs are marked by position inside the finished tile.** MZ builds a wall or roof
  tile from four quarters of its sheet block, and which quarter lands where is fixed. Scaffold places
  every pole, walkway, brace, batten and tarpaulin fold by its position in the tile MZ will draw, so
  whichever quarters MZ puts together, the pole runs unbroken down the wall and the walkway runs
  unbroken along the front, at any height and width.
- **Ground stays seamless.** Every mark on a ground sheet stays inside one quarter tile, with a
  margin, and every colour change is made pixel by pixel. Each changed tile is made in several
  variants (3 by default) and each map cell picks one by its position.
- **No mark lines up along a road.** MZ builds a road or a field drawn from an autotile (A1, A2,
  the A4 tops) out of the same few pieces of its sheet, cell after cell, so any heap or board drawn
  on them would repeat down the road in a line. Autotile ground is only dusted, trodden or tinted.
  Heaps, boards and sawdust piles go on plain A5 floor tiles, and in one variant only: at most one
  cell in three carries one.

Scaffold poles are your own wood weathered grey, walkway boards are your own wood, new-cut timber is
your wood lifted pale, plaster and mortar come from your stone, and new turf from your greens.
Canvas, rope and sawdust use their own colours.

---

## What Scaffold cannot change

- **Parallax maps.** A map drawn as one big picture has no tiles to derive. Scaffold leaves the
  picture as it is.
- **Buildings drawn only with B to E object tiles.** The scaffold, the stripped roofs and the new
  plaster belong to the A3 and A4 wall and roof sheets. Object tiles get the object treatment
  (dust, boarded windows, new wood, polished glass), never a scaffold of their own unless they hang
  on an A3 or A4 wall face.
- **Pictures, events and characters.** Scaffold changes the tilemap only.

## Compatibility

Scaffold works with plugins that leave MZ's tile renderer alone, which is most of them. A plugin
that replaces how the tilemap draws (a custom tile renderer, or one that takes over the three spare
tileset texture slots) is likely to conflict. The engine methods Scaffold extends are listed under
"What Scaffold changes in the engine" below. Tested in MZ's own runtime (version 1.10.0) on two of
our own tilesets and on MZ's stock Outside, Inside and Dungeon tilesets.

## Good to know

- **Deriving takes a moment each time a map that uses a stage loads** (Scaffold keeps nothing
  between maps, so memory is freed when you leave). A map that starts in a stage waits for it behind
  the fade-in, so it never flashes the town as drawn. A stage first used in the middle of a scene
  causes a short stall unless you preload it (with the notetag or the command).
- **Memory.** Each stage keeps one changed copy of each tileset image per variant; the scaffold
  stage keeps one more for the windows and doors it passes in front of. Set Variants to 1 or 2 on
  very large tilesets.
- **The derived tiles use texture slots MZ already has.** MZ's tile renderer keeps room for twelve
  tileset images and uses nine. Scaffold packs the changed tiles a map needs into the three spare
  slots. If a single map needs more changed tiles than fit, Scaffold first uses fewer variants on
  that map. If they still don't fit, it leaves the overflow intact and says so in the browser
  console. It never draws a wrong tile.
- **The scaffold is drawn into the wall tiles.** It never blocks movement and has no events of its
  own; passability is exactly what you set in the editor.
- **Which objects take the scaffold in front of them:** every object standing in a wall-face cell
  (a cell whose wall tile MZ itself calls a wall side), so windows, doors and signs. Objects marked ☆
  in the tileset, such as a tree crown leaning over a wall, are drawn above the characters and never
  take the scaffold.
- **Water and waterfalls keep animating** in every stage.
- **A tileset served from another website without CORS** cannot be read by any plugin. Scaffold
  leaves it intact and says so in the console.
- **Tile size** must be even. MZ assembles autotiles from half-tiles; 48×48 is the default.

### What Scaffold changes in the engine

Every change wraps the original method and calls it. Nothing is replaced. The one method that
sometimes answers without the original is `updateWaitMode`, and only for Scaffold's own wait: every
other wait goes to the original.

- `Tilemap.prototype._addSpot` and `Tilemap.CombinedLayer.prototype.addRect`: while a cell that is
  in a stage is drawn, each tile rect is redirected to the changed copy in a spare texture slot.
  Cells that are not in a stage draw exactly as before.
- `Spriteset_Map.prototype.loadTileset`, `update` and `destroy`: attach, run and remove Scaffold's
  layer for the map.
- `Scene_Map.prototype.isReady`: wait for a starting stage to be derived.
- `Game_Variables.prototype.onChange`: re-read the stepping variables.
- `Game_Interpreter.prototype.updateWaitMode`: the **Wait for completion** option.

Its record is saved in `$gameSystem._scaffold`, with a schema version. It stores stage names, not
numbers.

---

## Version history

- **1.0.0**: cleared, scaffold, timber and finished; build and fade transitions; variable stepping.

---

## AI disclosure

The code was written with AI assistance. Scaffold's output is graphics, derived from your own
tileset by that code. No sounds and no authored narrative text ship with it.

## Licence

See `LICENSE.txt`. In short: use it in as many games as you like, commercial or free, with no
royalties. Do not resell or redistribute the plugin files.

Core Systems Asset Factory · https://csaf.itch.io

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
