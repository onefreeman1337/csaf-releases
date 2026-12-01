# Haboob: sandstorms that roll across your map for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Haboob: sandstorms that roll across your map for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-01


---

# Haboob for RPG Maker MZ

Sandstorms that roll across your own map. Part 1 of the **Sunscour** volume (desert maps from your own tileset).

A haboob arrives as a **wall of dust** that rolls across the map from upwind. Its leading edge billows. Its
**shadow runs ahead of it** over the ground the dust has not reached yet. Behind the wall the air turns to
sand: sight closes to a small ring round the party, and grains stream past on the wind. When the storm
clears, the dust thins away and the map is exactly as it was.

Nothing to paint and no image files: the plugin draws the storm over the map you already made.

## What is inside

- `HaboobCore.js`: the rules of a sandstorm (the wall, its shadow, the dust, the sight distance). No RPG Maker
  code in it.
- `Haboob.js`: the filter on your map, the flying grains, the note tag, the plugin commands, the variable,
  the switch and the save record.

Three storms, built differently:

| Storm | How it arrives | What it looks like |
| --- | --- | --- |
| `haboob` | a wall rolls in from upwind | a billowing dust wall, a shadow band running ahead of it, thick dust behind, sight closing to 3 tiles |
| `gale` | rises in place | the sand drawn out in long streamers along the wind |
| `haze` | rises in place | a pale, even dust and a dimmer sun |

## Install

1. Copy `HaboobCore.js` and `Haboob.js` into your project's `js/plugins` folder.
2. Turn both on in the Plugin Manager. Their order does not matter.

## Start a storm

**With a map note tag** (Map Properties, Note box):

| Tag | Effect |
| --- | --- |
| `<Haboob: haboob>` | the storm is already over this map when the player arrives |
| `<Haboob: haboob arriving>` | the wall starts rolling in when the map opens |
| `<Haboob: gale 135>` | a gale blowing toward 135 degrees |
| `<Haboob: off>` | never draw a storm on this map (use it on interiors) |

**With a plugin command**: *Start storm* (storm, wind direction, arrival seconds, map), *Clear storm*
(seconds, map) and *Show storms* (on or off, for a cutscene).

**With a script call**:

```js
Haboob.start('haboob', { wind: 0, seconds: 24 });  // wind = the way the sand blows: 0 east, 90 south, 180 west, 270 north
Haboob.clear(10);          // thin the dust away over 10 seconds
Haboob.visibility();       // 0..100 at the player's tile
Haboob.isActive();         // true while a storm is over this map
```

A wind of `-1` (the default) gives each map its own prevailing wind, the same on every visit.

A storm belongs to its map and keeps time while the player is somewhere else. Walk indoors while the wall
is coming, and when you step back out it will have passed.

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Visibility variable | 0 (none) | set to the visibility at the player's tile, 0 to 100 (100 = clear air). Written only when the number changes |
| Storm switch | 0 (none) | ON while a storm is over the current map |
| Dust colour | blank | a hex colour such as `#c08850` for every storm. Blank = each storm's own colour |
| Intensity % | 100 | scales the dust and the shadow. The densest dust is capped so the party can always be found |
| Flying grains | 180 | streaks of sand at a full storm. 0 turns them off |
| Sight in clear air (tiles) | 14 | how far round the party the dust is thinned once the party is inside the storm |

## Using the variable in events

The visibility variable lets your events react to the storm: a guard who cannot see you when visibility is
under 30, a road sign that cannot be read, a random encounter that only starts in the dust, a merchant who
closes his stall while the storm switch is ON.

## Compatibility

- RPG Maker MZ 1.x. Map scenes only; battles are not touched.
- The storm is one filter **appended** to the map's own filter list: MZ's screen tint and other plugins'
  filters keep working.
- Runs beside weather plugins (rain, snow and particle effects draw on their own layer).
- Saves: one small record per map with a storm. Saves made before you installed the plugin load normally.

## Measured, not promised

Every number below was measured on the shipped files in MZ's own runtime (see the store page for the test
report summary):

- The plugin reads **0 pixels** back from the screen during play (a pixel read stalls the GPU).
- The per-frame code allocates nothing (no arrays, objects or closures are made per frame).
- The storm record survives a save and load through MZ's own save format, with nothing else added.

## Credits

Code and drawing: Core Systems Asset Factory. AI disclosure: see `LICENSE.txt`.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
