# Chorograph — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Chorograph  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/chorograph  
**Docs published:** 2026-12-25


---

# Chorograph — the explored world, redrawn as an inked survey map

**For RPG Maker MZ.** As the party walks, Chorograph remembers the ground they have seen. Open the
survey and it is redrawn as an inked land document on aged paper — relief, woodland, marsh,
coastline, settlements, roads, rivers, borders, a compass rose and a lettered cartouche — composed
from the tiles they actually revealed, with everything they have not found left as bare parchment.

Nothing here ships as a PNG. Every mark on the sheet is drawn, at the size it is needed, from your
own map data.

---

## Install

Copy the four files into `js/plugins/` and enable them in the Plugin Manager:

1. `ChorographRender.js`
2. `ChorographCorpus.js`
3. `ChorographSurvey.js`
4. `Chorograph.js`

**That order is a recommendation, not a requirement.** Every file resolves its siblings the first
time it needs them rather than when it loads, so the plugin works in any order — including the one
the Plugin Manager gives you if you drag the files in backwards.

Then play. **There is no setup step.** No region painting, no terrain tags, no tileset
configuration, no data file to fill in. Walk around and open the survey.

---

## It works on an untouched project, and that is the whole design

The obvious way to build this is to read MZ's `terrainTag`. It is the "correct" signal, and it is
**0 everywhere until a developer opens that dialog and fills it in** — so a plugin built on it draws
one terrain for every project whose author never did, which is most of them. That is not a
labour-remover, it is homework.

So Chorograph classifies ground on a **ladder**, and every rung is a signal that already exists:

| rung | signal | when it applies |
| --- | --- | --- |
| 1 | an explicit **region → terrain** mapping you set | always wins; this is you overruling the plugin |
| 2 | **terrain tags** | only where this project actually uses them (`tag > 0`) |
| 3 | **the tile itself** — which tileset sheet it came off, which autotile kind it is, how high it sits | every project, every map, zero setup |

MEASURED on a project with `terrainTag 0` and `regionId 0` on every single tile — the common case:
**195 revealed tiles produced 98 marks across 12 of the 13 terrain glyphs and all 8 settlement
kinds.** If you *do* tag your tilesets or paint regions, Chorograph reads them and they win.

---

## What is on the sheet

**Twenty-eight authored marks** make up the vocabulary — every one authored as a path and drawn
by the pen, none of them an image file:

- **13 terrain glyphs** — peak, ridge, hill, rocks, cliff · broadleaf, conifer, scrub, orchard ·
  marsh, fen, moor, dune
- **8 settlement stamps** — hamlet, village, town, city, castle, abbey, tower, ruin
- **4 compass roses** — mariner, fleury, windrose, lozenge
- **3 cartouche frames** — rule, strap, cable

And on top of the vocabulary, the composer draws things no glyph table contains, solved out of the
map itself:

- **Elevation banding with hachures** — contours following the boundary between height bands, with
  the shading running down the slope the way a survey engraves relief.
- **Coastline hatching** — the water line carried as ruled hatching off the shore, not as a fill.
- **Rivers that taper.** Water is traced along its own course, filtered by length and elongation so
  a lake is not mistaken for a river, drawn **downhill** from the elevation data, and rendered as a
  filled tapering band rather than a stroke — so it is wide at the mouth and fine at the source. A
  brook is not a river drawn small: length feeds width, so the two are different objects.
- **Roads solved between the places the party found**, not read from a tile property.
- **Political borders** drawn as a surveyed line rather than a tile edge.
- **Toponyms** placed by a collision solver, with each label clearing its own ground.
- **The frontier** — the ragged edge where the surveyed world stops and the paper is simply blank.

The document is drawn in **one ink on one paper**, both of which you set. It is a survey, not a
minimap: there is no player dot, no icon layer and no UI chrome anywhere on it.

---

## Keep your minimap

This is not a navigation aid and it does not try to be one. A minimap tells a player where they are
right now. **Chorograph is the artefact they earn by exploring** — the thing they open at the end of
a long journey, look at, and screenshot. The two do not compete and there is no reason not to ship
both.

---

## Options

| parameter | what it does |
| --- | --- |
| **Survey radius** | How many tiles around the party are recorded as they walk. `0` records only the tile they stand on. Default `4`. |
| **Survey while walking** | On by default. Turn it off to record nothing until you call *Reveal Whole Map* yourself — useful if the survey is a reward rather than a habit. |
| **Default cartouche title** | Lettered into the cartouche. Leave it blank for no cartouche at all — an empty title block looks worse than none. |
| **Ink** | The single ink the whole sheet is drawn in, as `r,g,b`. |
| **Paper** | The sheet colour, as `r,g,b`. |

## Plugin commands

- **Open Survey** — open the survey for the current map.
- **Reveal Whole Map** — mark every tile of the current map as surveyed.
- **Forget Map** — clear the survey for the current map.
- **Set Title** — change the title lettered in the cartouche mid-game.
- **Name Place** — record a named settlement at a position. It is drawn once the party has actually
  surveyed that ground, so naming a city early does not leak its location.

## Script calls

```js
$gameSystem.chorograph().revealedCount(mapId)   // how much of a map is surveyed
$gameSystem.chorograph().isRevealed(mapId, x, y)
SceneManager.push(Scene_Chorograph)              // open the survey directly
```

---

## Compatibility

**Verified against a stock RPG Maker MZ project, running in the engine.** The interference surface
is stated below as a measured fact rather than as a list of plugins we happened to have installed,
because that is the thing you actually need to know before buying:

This plugin **extends** three core methods and **clobbers none** — each original is saved and
called:

```
Game_System.prototype.initialize
Game_Player.prototype.increaseSteps
Scene_Map.prototype.onMapLoaded
```

It adds one new method, `Game_System.prototype.chorograph`, and touches nothing else. The other
three files touch no core prototype at all — they are pure drawing and data.

**Three extensions and zero replacements is the whole footprint**, which is why a conflict is
unlikely: a plugin can only collide with another plugin over a method they both patch, and there
are three of them here. Anything that patches those three still runs, because Chorograph saved the
original and calls it.

- **No per-frame cost.** The survey is composed once into a `Bitmap` when the scene opens and
  blitted from there. Nothing happens in an update loop. While walking, the only work is marking
  tiles in a set.
- **Save-safe and versioned.** A save made before you added the plugin loads normally, and so does a
  save made by a *newer* version of it. Removing the plugin from a project that used it also works.
- **Deterministic.** No `Math.random()` anywhere in the drawing — the same explored map always
  produces the same sheet, so your screenshots and recordings are reproducible.
- **Its own typography.** Nothing reads `$gameSystem.mainFontFace()`, and no `Window_Base` appears
  in the survey scene, so the screen cannot look like stock RPG Maker.

If another plugin also patches `increaseSteps` or `onMapLoaded`, load order does not matter —
Chorograph calls the original in every case.

---

## Terms

Use it in unlimited games, commercial or free, forever. Keep 100% of your revenue. Modify the source
for your own projects. **Do not resell or redistribute the plugin itself.** Full terms in
`LICENSE.txt`.

---

**Core Systems Asset Factory** · <https://csaf.itch.io>

*AI disclosure: an AI agent (Claude, by Anthropic) wrote all of the code, including the generator, its marks and its rules. Code yes, graphics yes (every mark is drawn by that code at run time), sounds no, text and dialog no.*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
