# Sunscour: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Sunscour  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-sunscour  
**Docs published:** 2026-12-26


---

# Sunscour v1.0 for RPG Maker MZ

By Core Systems Asset Factory (https://csaf.itch.io).

Desert maps from your own tileset, in three parts and 6 plugin files: a sandstorm that rolls across your map with its
shadow running ahead, your own town drifted with sand or buried in it, and phantom oases built from your own water and
palms that vanish as the party walks up. No image files to install: the storm is drawn in code, and the sand and the
mirages are made from the tileset your map already uses.

| Part | What it does in your game | Files |
| --- | --- | --- |
| **Haboob** | A **wall of dust rolls across your map** from upwind. Its **shadow runs ahead of it** over the ground the dust has not reached yet. Behind the wall, sight closes to a small ring round the party and grains stream past on the wind. Three storms: `haboob`, `gale`, `haze`. | `HaboobCore.js` + `Haboob.js` |
| **Drift** | **Your town drifted with sand, or buried in it.** Drift reads your tileset and derives two states, `drifted` and `buried`, then puts the whole map, a region or a rectangle into one. The change can play as `wind` (a front of blowing sand sweeps across the map), `years` (ragged patches creep in) or `fade` (a cross-fade). A rectangle or region set to `none` keeps that spot as it was. Your map file is never touched. | `DriftCore.js` + `Drift.js` |
| **Mirage** | **Heat shimmer and phantom water.** The far side of the screen wavers in hot air. An **oasis** of your own water tiles, ringed by the palms at your own water's edge, hangs on the sand with its twin beneath it: walk up and it fades away, and the event's self switch A turns ON. A **lake**, a long sheet of your water, slides away as you chase it. | `MirageCore.js` + `Mirage.js` |

Each part works on its own. Together they make one desert.

## Install

1. Copy every file in this download's `js/plugins/` folder into your project's `js/plugins/` folder.
2. Open the Plugin Manager, add an entry for each file of the part or parts you want, and turn it ON. Any order works;
   this order reads best: HaboobCore, Haboob, DriftCore, Drift, MirageCore, Mirage.
3. Then give a map its desert. For example, in Map Properties, Note:

```
<Haboob: haboob arriving>
<Drift: drifted>
<Mirage heat: 60>
```

and an event (no image) with `<Mirage: oasis>` in its Note box where the oasis should hang.

Every part's full guide (parameters, note tags, plugin commands, script calls, limits) is in the `Guides/` folder:
`Guides/Haboob.md`, `Guides/Drift.md`, `Guides/Mirage.md`. They are the parts' own guides, unchanged; when a guide
mentions its own download, the same files are in this one. This Readme and `LICENSE.txt` cover the whole volume.

## Using the three together

Measured in the engine with all 6 files ON, every parameter at its default, on the studio's desert town (24 x 16 tiles,
four houses, a plaza and a pool ringed by palms, drawn on a tileset painted in code) with one `<Mirage: oasis>` event on
the sand and the map note `<Mirage heat: 60>` + `<Drift preload: buried>` (the preload tag only prepares the buried
tiles while the map loads; the map opens clear):

- **One storm, one burial, one mirage.** A haboob was started from the west; while its wall crossed the map, Drift's wind
  transition buried the whole town; the storm was cleared and the town stayed buried, while the phantom oasis still hung
  on the sand, drawn in clean water from the map's own pool and its own palms. The traveller walked up to it, it faded and
  vanished, and the event's self switch A turned ON.
- **The real pool and the phantom differ:** in the buried town Drift silts the real pool, while Mirage draws its phantom
  from the pool's tile ids, so the mirage shows the clear water the town has lost.
- **A mirage ahead of a burial stays in view:** while Drift's wind front crossed the map, the oasis ahead of it stayed as
  it was, and after the front passed it hung over the buried sand. (Mirage 1.0.1; in 1.0.0 it was hidden until the front
  passed.)
- **The filters chain:** MZ's own screen tint filter stays first on the map in every plugin order; Haboob's storm and
  Mirage's shimmer follow it in their Plugin Manager order, each part appending only its own filter. A screen tint run
  while the wall crosses still tints the map. At the storm's peak the dust is drawn over the tint, so the tint shows in
  the clear ring round the party.
- **Plugin order does not change it:** in the order above, in reverse order, in the Plugin Manager's alphabetical order
  and in a shuffled order, all three parts start and act on the same map.
- **Turn a part off and the others still work**, as each guide says.
- **The save file:** each part saves one small record (`_csafHaboob`, `_drift`, `_csafMirage`). A save made with all three
  loads with all three, and with every file removed it loads and the map runs.
- Five engine methods are extended by more than one file (`Spriteset_Map.prototype.update`, `destroy` and
  `createLowerLayer`, `Game_System.prototype.initialize` and `onAfterLoad`). Each file saves the original and calls it,
  so every part's addition runs.
- **Frame cost with all three acting at once:** the haboob's wall crossing with every grain flying, Drift's front burying
  the whole town under it, three mirages hanging and the heat at 100. Over 600 measured frames of that scene our in-engine
  performance check counted **25** draw calls a frame (its budget is 60), no texture uploads and no growth in display
  objects.
- **On MZ's own sample map**, with no demo data at all and every part driven only by its plugin commands from an event:
  the storm, the burial (every cell, the sand made from MZ's own tileset) and an oasis of MZ's own water all acted at
  once, and Restore the map, Clear shown mirages and heat 0 gave back the sample map's own frame.

## Compatibility

- RPG Maker MZ 1.x, map scenes only; battles are not touched. Tested with only these plugins loaded, on MZ's own runtime.
- Haboob and Mirage each **append** one filter to the map's filter list; MZ's screen tint keeps working.
- Drift uses the three spare texture slots MZ's tile renderer has. **Wrack**, our town-states plugin, uses the same slots:
  on a map where Wrack has a state, Drift stands down and says so in the console (Drift's guide). Wrack is not in this
  download.
- Weather plugins (rain, snow, particles) draw on their own layer; none was loaded in these tests.
- No part ships an image, a font or a sound file.
- The towns, villages, palms, trees, fences, signs and pools and the hooded traveller in the store images are the
  studio's own demo art and are **not included**: in your game every tile Drift and Mirage show comes from **your**
  tileset.

## Versions

Haboob 1.0.0, Drift 1.0.0, Mirage 1.0.1.

- **1.0**: first release, with Mirage 1.0.1: a mirage stays in view while Drift or Wrack plays a transition on the same
  map.

## Already own the MZ Plugin Library?

All three parts are also inside the MZ Plugin Library (https://csaf.itch.io/mz-plugin-library). If you own the Library,
you already have Sunscour's three plugins.

## Licence

See `LICENSE.txt`. AI disclosure: an AI agent (Claude, by Anthropic) wrote all of the code. Everything it draws in your
game is drawn by that code or made from your own tileset. The store images are captures of it, and the cover
illustration was generated by an AI image model.


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
