# Mirage: heat shimmer and phantom oases from your own tiles, for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Mirage: heat shimmer and phantom oases from your own tiles, for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-01


---

# Mirage for RPG Maker MZ

Heat shimmer over your own map, and phantom oases built from your own tiles that vanish as the party walks
up. Part 3 of the **Sunscour** volume (desert maps from your own tileset).

The desert lies to the traveller. On a hot map the far side of the screen wavers in rising air while the
ground round the party stays still. Out on the sand hangs an **oasis**: a pool of your own water tiles,
ringed by the palms that stand at your own water's edge, with its upside-down twin shimmering beneath it.
Walk toward it and it fades. Reach the spot and there is nothing there.

Nothing to paint and no image files: every phantom is drawn by RPG Maker's own tile code from the tileset
your map already uses.

## What is inside

- `MirageCore.js`: the rules (where a phantom pool lies and where its palms stand, how much of a mirage is
  left at a distance, how the heat shimmers). No RPG Maker code in it.
- `Mirage.js`: reading your map's water and plants, drawing the phantoms, the shimmer filter, the note
  tags, the plugin commands and the save record.

Two mirages, built differently:

| Mirage | What it is | What it does as the party comes |
| --- | --- | --- |
| `oasis` | a pool of your water ringed by your palms, its twin beneath | fades from 8.5 tiles away and is gone at 3.2 |
| `lake` | a long, low sheet of your water across the sand, its twin beneath | slides away to keep 7 tiles between it and the party, thinning, and is gone after it has been chased 6 tiles |

Every seed lays out a different oasis or lake. A mirage with no seed takes one from its spot on the map, so
it is the same mirage every time the player comes back.

**The palms come from your map.** Mirage uses the plants that stand at your own water's edge. A map with no
water and no green two-tile plant (MZ's empty sample field, for example) gets the pool alone, with no palms:
name your plant tiles in the *Plant tiles* parameter to give it some.

## Install

1. Copy `MirageCore.js` and `Mirage.js` into your project's `js/plugins` folder.
2. Turn both on in the Plugin Manager. Their order does not matter.

## Place a mirage

**With an event note tag** (the event's Note box; the event needs no image):

| Tag | Effect |
| --- | --- |
| `<Mirage: oasis>` | an oasis hangs where this event stands |
| `<Mirage: lake>` | a phantom lake |
| `<Mirage: oasis seed 7>` | a particular oasis |

When an event's mirage vanishes, that event's **self switch A** turns ON. Give the event a second page
conditioned on self switch A ("It was only a mirage.") and the player gets the moment.

**Make the air shimmer** with a map note tag (Map Properties, Note box): `<Mirage heat: 70>` (0 to 100).

**With plugin commands**: *Show mirage* (mirage, x, y, seed),
*Set heat* (0 to 100, over a number of seconds), *Clear shown mirages*, *Bring mirages back* (every vanished
mirage on the map returns and the self switch it set goes OFF) and *Show mirages* (on or off, for a
cutscene).

**With script calls**:

```js
Mirage.show('oasis', 12, 4);                     // an oasis at tile (12, 4)
Mirage.show('lake', 18, 9, { seed: 3 });         // a particular lake
Mirage.heat(70, 5);                              // the air heats to 70 over 5 seconds
Mirage.reset();                                  // vanished mirages come back
Mirage.clear();                                  // remove the mirages shown by command
Mirage.list();                                   // every mirage on this map: style, seed, opacity, vanished
```

## Where the water and the palms come from

- **Water:** the A1 water your map uses most (sea, deep sea or a pond kind). A map with no water uses the
  tileset's first A1 water.
- **Palms:** the plants standing within two tiles of your map's water, read as foot and top tiles, and
  kept only if they are green (a crate or a lamp at the water's edge is left out). A map with no green plant
  at its water uses the green two-tile objects anywhere on the map (your trees). Or name them yourself in the
  *Plant tiles* parameter, for example `9/1, 2` (a trunk 9 under a crown 1, and a one-tile bush 2).

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Shimmer % | 100 | how strongly the hot air bends the far side of the map. 0 turns the shimmer off (mirages still show) |
| Haze colour | `#e4ecf0` | the pale sky the far air and every mirage are washed toward |
| Event self switch on vanish | A | the self switch an event's mirage turns ON when it vanishes (A, B, C, D or none) |
| Vanish switch | 0 (none) | a switch that turns ON whenever a mirage vanishes on any map |
| Plant tiles | blank | blank = read from your map. Or tile ids such as `9/1, 2` |

## Compatibility

- RPG Maker MZ 1.x. Map scenes only; battles are not touched.
- The shimmer is one filter **appended** to the map's own filter list: MZ's own screen tint filter stays
  first in that list and keeps working.
- The phantoms sit above the ground and below every character.
- Saves: one small record per map with heat or a mirage. Saves made before you installed the plugin load
  normally.

## Versions

- **1.0.1**: a mirage stays in view while Drift or Wrack plays a transition on the same map. In 1.0.0 it was hidden under
  the transition's picture of the old map until the front passed.
- **1.0.0**: first release.

## Measured, not promised

Every number below was measured on the shipped files in MZ's own runtime (see the store page for the test
report summary):

- The plugin reads **0 pixels** back from the screen during play (a pixel read stalls the GPU). It reads a
  plant tile's colours once, when the map is drawn, to tell a palm from a crate.
- The per-frame code allocates nothing (no arrays, objects or closures are made per frame).
- On a map with heat 0 the shimmer filter is switched off, so a cool map costs nothing.
- The mirage record survives a save and load through MZ's own save format, with nothing else added.

## Credits

Code and drawing: Core Systems Asset Factory. AI disclosure: see `LICENSE.txt`.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
