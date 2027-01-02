# Cloudshadow: 5 Cloud Skies and 8 Flyovers for RPG Maker MZ: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Cloudshadow: 5 Cloud Skies and 8 Flyovers for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/cloudshadow  
**Docs published:** 2027-01-02


---

# Cloudshadow — Weather That Throws a Real Shadow

**For RPG Maker MZ.** Version 1.1.0 · Core Systems Asset Factory

Cloudshadow builds the weather above your map and draws the shadow it casts across the ground. The
clouds are generated from the map itself — its size, its surfaces, its region ids — and they drift
with a wind the plugin keeps, at three altitudes moving at three different speeds. Nothing is
authored, nothing is tinted, and no scene is replaced.

**New in 1.1.0: flyovers.** One plugin command sends a dragon, a flock of geese, an airship or any
of eight drawn flyers across the sky, or the shadow of one of your own enemy or picture images. Its
shadow crosses the map with wingbeats, lands by surface exactly like the clouds, and thins out under
a deep cloud. See **Flyovers** below.

---

## Install, in about a minute

1. Copy **both** files from `js/plugins/` into your project's `js/plugins/` folder:
   - `CloudshadowCore.js`
   - `Cloudshadow.js`
2. Open the Plugin Manager and add them **in this order**:
   1. `CloudshadowCore.js`
   2. `Cloudshadow.js`
3. Play a map. That is the whole installation — there is nothing to author and no notetag is
   required for the plugin to work.

> The order above is what reads sensibly in the Plugin Manager. Nothing actually depends on it:
> each file resolves its sibling the first time it needs it, not when it loads, so dragging the two
> files in alphabetically works too.

---

## What happens with no configuration at all

The plugin reads the map you are standing on and derives a sky from it. It looks at, in order of
authority:

1. **A map note** — `<cloudshadow: storm>` wins over everything. Valid: `clear`, `fair`,
   `scattered`, `overcast`, `storm`.
2. **A game variable**, if you name one in the parameters and put a sky name in it. This is the
   hook for your own weather system.
3. **Region ids 61–65**, painted anywhere on the map, mapping to the five skies in order.
4. **The map's own make-up** — how much open water it has, how much of it is building and cliff,
   and the screen tone a day/night plugin has left behind.

So a coastal map gets more broken weather; a town of roofs and walls gets quieter skies.

**Indoor maps opt out: no cloud shadow and no flyover shadow.** A map counts as indoors when:

- its note says `<cloudshadow: indoors>`, or
- its tileset's name contains Inside, Interior, Indoor, Dungeon or Cave (MZ's own **Inside**,
  **SF Inside** and **Dungeon** tilesets all do), or
- nothing on it is open to the sky.

`<cloudshadow: outdoors>` in a map's note marks it as outdoors whatever its tileset, for a courtyard
drawn with an inside tileset. Set the **Interiors** parameter to *Shadow every map* to turn the
reading off; the two notes still win.

## The shadow lands by surface, not as a decal

Every tile is classified against the engine's own tile tables and given three properties: how much
it changes when it loses skylight, how high it stands, and how cool the light left on it reads.

| Surface | Behaviour |
| --- | --- |
| Water | Changes most and goes coolest — it is mirroring the sky, and the sky just went grey |
| Roof | Stands two tiles up, so a cloud reaches it *before* the ground beside it |
| Wall top / cliff | Stands high, catches the shadow early |
| Wall side | A vertical face, so it takes a grazing change rather than a full one |
| Ground | The ordinary case |
| Under cover | Takes no cloud shadow at all — the cloud is above the roof, not above the floor |

Measured on the demo map that ships with this plugin, in a storm sky: the deepest point on the
water loses **59.4%** of its light, the roof **57.8%**, the grass beside it **52.9%**, and the cliff
face **33.2%**.

## Flyovers (new in 1.1.0)

Nothing is drawn on top of your map: the flyer itself is never shown, only the shadow it throws, as
if it were far above the camera. That is what makes it work on any map and any art style.

**Send one with the plugin command `Flyover`.** Pick **What flies over**, and optionally **How
many**, **Formation**, **Altitude**, **Heading**, **Passes over**, **Speed** and **Size**. Leave
everything else alone and you get a sensible pass: it crosses the centre of the screen the way the
clouds are drifting, and starts and ends off screen wherever the camera is.

**Heading** is the way the flyer travels, in degrees clockwise from east: 0 east, 90 south, 180
west, 270 north. The default, -1, flies downwind, the way the clouds drift.

**Eight flyers are drawn by the plugin itself**, each as a top-down silhouette with four animation
frames (wingbeats, or an airship's turning propellers):

| Kind | What you get |
| --- | --- |
| `dragon` | One huge shape with scalloped wings and a spade tail, slow heavy beats with long glides |
| `wyvern` | Smaller and quicker than the dragon |
| `eagle` | A single bird, fingered wingtips, mostly gliding |
| `geese` | A V of geese, necks out, steady beats |
| `crows` | A loose flock of crows with wedge tails |
| `bats` | A fast, jittery swarm |
| `airship` | A long hull with fins and turning propellers, no wingbeat |
| `skywhale` | The biggest and slowest thing in the sky, fins and flukes |

**Or use your own art.** Kind `enemy` takes any image in `img/enemies/`, kind `picture` any image
in `img/pictures/`; the plugin cuts its silhouette from the image's transparency (the nose of the
flyer is the TOP of the image). The image is loaded when the command runs and the flyover waits for
it, so nothing pops in half way. A missing file draws nothing, ends any wait at once, and says so
once on the console. (The enemy picker lists `img/enemies/`; for a side-view battler, copy it into
`img/pictures/` and use kind `picture`.)

**How many** and **Formation:** `single`, `v`, `line`, `flock`, `swarm`, or `auto` (the kind's
own: one dragon, nine geese, eleven crows, twelve bats). More than one of a kind that flies alone
(dragon, wyvern, eagle, airship, skywhale, your own image) with Formation on Auto flies them line
astern.

**Altitudes:** `low` (a smaller, crisper, darker shadow), `mid`, `high` (larger, softer and
fainter, because it is further up). **Size** is measured at mid altitude, so low draws it at 0.85×
and high at 1.3×. The shadow shifts as it crosses raised surfaces like roofs and cliffs, so it
visibly steps over a building as it passes, the same way the cloud shadows do.

**Passes over:** the screen centre, the player, an event (or "this event" with 0), or a map point.
The path always reaches off screen at both ends from wherever the target is, on looping maps too.

**Wait until it has passed** holds the event until the last shadow has left the screen, so you can
cue a line of dialogue after the dragon has gone. **Sound:** pick an SE and play it when the
flyover starts or when it passes overhead.

A flyover belongs to the map it was sent on and is dropped when the player leaves that map. A
flyover already in the air keeps its course if you change the wind with **Set wind**.

**Up to 12 shadows can be in the air at once** (a flock counts each bird). A command that would go
over sends as many as there is room for; with no room at all it sends nothing and says why on the
console. `Clear flyovers` removes them all at once.

**Script call**, for the same thing from code:

```js
CSAF.Cloudshadow.flyover({ kind: 'geese', altitude: 'high' });
CSAF.Cloudshadow.flyover({ kind: 'dragon', target: 'player', speed: 3 });
```

The script call takes the command's options by their names: `kind`, `enemyImage`, `pictureImage`,
`count`, `formation`, `altitude`, `heading`, `target` (`'screen'`, `'player'`, `'event'`,
`'point'`), `eventId`, `x`, `y`, `speed`, `span`, `se`, `seAt` (`'start'` or `'overhead'`),
`seVolume`, `sePitch`. With `target: 'event'` give an `eventId`; a script call has no "this event",
and without one the flyover crosses the screen centre. There is no `wait` in a script call: to hold
an event until the pass is over, use the plugin command. It returns a number identifying the
flyover, or `null` when nothing was sent.

Flyovers work whatever the weather: with the sky clear or the plugin's clouds switched off, the
shadows still cross. On an indoor map nothing is drawn, because the roof is in the way, but the
event still waits the flyover's time and its sound still plays, so a cutscene runs the same way
indoors and out.

## The demo map

`Demo/` contains a complete working map you can drop into a project to see the plugin running
immediately — it is the exact map every screenshot on the store page was taken on.

- `img/parallaxes/Cloudshadow_Demo.png` — the painted background
- `img/tilesets/Cloudshadow_Demo_A1..E.png` — a **fully transparent** tileset
- `data/Map_Cloudshadow_Demo.json` — the map
- `data/Tileset_Cloudshadow_Demo.json` — the tileset record

To install it: copy the two `img/` folders into your project, append the tileset record to your
`data/Tilesets.json` (it takes the next free id), set `tilesetId` in the map file to that id, and
save the map as the next free `MapXXX.json` with a matching `MapInfos.json` entry.

**Why the tileset is transparent.** The map's picture comes from the parallax; the tiles exist only
to tell the plugin which cells are water, which are roof, which are cliff and which are ground. It
is a working demonstration of a real technique — if you parallax-map, you can lay a transparent
classification layer over your art exactly like this and Cloudshadow will read it.

---

## Parameters worth knowing

| Parameter | What it does |
| --- | --- |
| **Surface responses** | How much each kind of surface changes when it loses skylight. The defaults are the designed look; override per project. |
| **Wind direction** | Where the wind blows FROM, in degrees clockwise from east (0 is an east wind, so the clouds drift west), or −1 to let each map keep its own. |
| **Shadow strength** | Scales the whole effect. Raise it for a stylised look, lower it for subtlety. |
| **Interiors** | `Auto (skip indoor maps)` gives an indoor map no shadow (see *Indoor maps opt out* above); `Shadow every map` turns that reading off. The map notes `<cloudshadow: indoors>` and `<cloudshadow: outdoors>` win either way. A project saved with 1.0.0's old third choice gets the automatic reading. |
| **Sky variable** | The id of a variable you drive from your own weather system. Blank or 0 means unused. |
| **Terrain tag: under cover** | Mark tiles that are under cover but are not roof tiles. |
| **Flyover shadow strength** | How dark a flyover's shadow is, as a percentage of the designed look. 0 turns flyover shadows off. |

## Plugin commands

Set the sky, hold it, release it back to derivation, and set the wind. Send a flyover
(`Flyover`) and clear every flyover in the air (`Clear flyovers`). Everything is optional — the
plugin runs with no commands at all.

---

## Performance

Measured with the factory's frame gate over 600 frames × 3 runs, on the heaviest scene the plugin
can draw: a storm sky with the full load of 12 flyover shadows crossing it:

- The update half of the frame stays **well inside its 2 ms budget** on every run measured, and its
  p99 well inside the 4 ms one — a storm and a flock cost a handful of uniform writes, not a redraw
- The flyovers are drawn inside the same single filter pass as the clouds, so they add **no** draw
  call: the count below is the same with 12 flyers in the air as with none
- **10** draw calls per frame · **0** texture uploads · **0** bitmap dirties
- **0** display-object growth — the per-frame path allocates nothing
- **0 of 600** frames over the 16.67 ms frame budget, on all three runs

The counts above are exact and deterministic. The timings are quoted as the budget they clear rather
than as one run's mean, because the mean of that half moves several percent run to run on shared
hardware: a number printed to three decimals here would be stale the next time anyone measured it.

The cloud field is baked once per sky into a small tiling sheet and scrolled; the surface data is
baked once per map; the eight flyer silhouettes are drawn once per session into one sheet, the first
time a flyover is sent. Nothing reads pixels back from the GPU while you play.

## Saving

The weather is saved and resumes where you left it, and so is any flyover still in the air: load
the save and the flock carries on from the same point. Save files made before installing the
plugin, and saves made with version 1.0.0, load normally.

---

## ⚠️ Compatibility — the question you actually have

**Tested against RPG Maker MZ with the stock scripts unmodified**, verified by running the plugin
in the real engine rather than only in tests.

**Plugin Manager order:**

1. `CloudshadowCore.js` — [CSAF] Cloudshadow core: the sky field and the shadow it throws. Install with Cloudshadow.js.
2. `Cloudshadow.js` — [CSAF] Cloudshadow: weather that throws a real shadow across your map, derived from the map itself.

**Core methods extended — 6 by saved-original prototype extension:**
`Game_System.prototype.initialize`, `Game_System.prototype.onAfterLoad`,
`Spriteset_Map.prototype.createLowerLayer`, `Spriteset_Map.prototype.update`,
`Game_Interpreter.prototype.updateWaitMode`, `Spriteset_Map.prototype.destroy`.

Five of them call the original on every path. The sixth, `Game_Interpreter.prototype.updateWaitMode`,
answers one wait mode of its own (an event waiting on a `Flyover` command with *Wait until it has
passed* on) and calls the original for every other wait, so a plugin that patches it keeps running for
messages, movement and MZ's own waits. Outside that one wait nothing is clobbered, so another
plugin that patches the same seams keeps its own code running. Cloudshadow has not been run
together with large plugin suites such as VisuStella MZ Core Engine.

**It appends one filter** to the map's existing filter chain rather than replacing it, so overlay,
fog and lighting plugins that add their own filters keep working. If another plugin takes the
filter array over wholesale rather than appending to it, load Cloudshadow after it.

---

## AI disclosure

An AI agent (Claude, by Anthropic) wrote all of the code in this product, including the generator
that paints the demo background and the code that draws the eight flyer silhouettes. No sounds and
no authored narrative text ship with it.

## Licence

See `LICENSE.txt`. Short version: use it in unlimited games, commercial or free, keep all your
revenue, modify it freely — just do not resell or republish the plugin itself.

Copyright © 2026 Core Systems Asset Factory.

More packs, guides and free tools: https://csassetfactory.com/

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
