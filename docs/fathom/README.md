# Fathom — your own maps under the sea: caustic light, light shafts, swaying kelp, drifting sea life and a dive in, drawn by the plugin: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Fathom — your own maps under the sea: caustic light, light shafts, swaying kelp, drifting sea life and a dive in, drawn by the plugin  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/fathom  
**Docs published:** 2027-01-01


---

# Fathom — your own maps and battles under the sea, for RPG Maker MZ

Mark a map underwater and Fathom draws it as if seen from below the surface:
- the colours graded by depth, with the reds going first;
- your map's own rivers and ponds sinking into the water's colour, so they read as part of the seabed;
- a network of caustic light crawling over the floor;
- light shafts slanting down and wavering;
- a gentle refraction wobble;
- drifting motes of plankton;
- bubble chains rising from every character;
- your own tileset's grass and bushes swaying as sea grass;
- sea life that swims across the map, with fish schools that part around the party.

Dive and Surface commands take the party in and out with a splash. A battle that starts on an underwater map is fought under the same water (FathomBattle.js, new in 1.1.0).

Nothing is loaded from an image file: every effect and every creature is drawn by the plugin. It works over any tileset, and in battles over any battleback image.

## Install

Copy the four files into `js/plugins/` and turn them on in the Plugin Manager, in this order from the top: `FathomCore.js`, `FathomPaint.js`, `Fathom.js`, `FathomBattle.js`. Fathom.js and FathomBattle.js ask for that order, so the Plugin Manager warns about any other one. The game itself runs the same in any order. FathomBattle.js is optional: leave it off and battles are not changed.

| file | what it is |
| --- | --- |
| `FathomCore.js` | the rules: depth light, caustics, the species, schools, air (no parameters) |
| `FathomPaint.js` | draws every creature, bubble and light shaft (no parameters) |
| `Fathom.js` | the plugin: parameters, the map notetag and plugin commands |
| `FathomBattle.js` | battles under water: the battle screen takes the water of the map the battle started on |

## Make a map underwater

In **Map Properties > Note**, add:

```
<underwater>
<underwater: depth 3, murk 40>
<underwater: depth 1, murk 10, current 90 1.5, life 150, shafts 5, kelp off, caustics 120>
```

| word | range | what it does |
| --- | --- | --- |
| depth | 0-5 | How deep the map is. Reds are absorbed first, then greens, and the light falls away. Default 2. |
| murk | 0-100 | How much of the water's own colour hangs in the scene. Default 30. |
| current | degrees, speed | Which way the water flows. Kelp leans with it, motes drift with it, and jellyfish drift with it. 0 is right, 90 down, 180 left, 270 up. Speed 0-4, default 1. Without it, each map picks its own direction. |
| life | 0-300 | Percent of the usual sea life. 0 means none. |
| shafts | 0-8 | How many light shafts come down from the surface. Default 4. |
| kelp | on/off | Whether your tileset's bush tiles (grass, reeds, shrubs: any tile with the Bush flag) sway as sea grass. |
| caustics | 0-300 | Percent of the Caustic light parameter, for this map. |

## Sea life

48 species are drawn from their parts: a body plan, a body, a tail, a pattern and a palette.
- **Fish**, in schools that part around the party and close up behind it.
- **Rays**, gliding overhead.
- **Jellyfish**, drifting with the current.
- **Eels and crabs** on the floor.
- **Seahorses.**

Each map always holds the same life. Deep maps gather more jellyfish and eels, and shallow maps more crabs and seahorses.

Crabs and eels live on the floor and take the floor's colour. Fish, rays, jellyfish and seahorses swim above it, so there is less water between them and the camera: they keep more of their colour, and each one casts a soft shadow on the floor below it.

## Battles under water (FathomBattle.js)

A battle that starts on an underwater map takes that map's water. A battle from a dry map is not changed.
- Your battlebacks are graded by the map's depth and murk, the reds going first.
- The caustic light lies on the battle floor in perspective: the cells grow toward the camera and shrink toward the back, with a little of the light on the back wall.
- The battlers take a lighter share of the same water (parameter **Water on the battlers (%)**, default 45) and sway with the refraction. At 0 they are drawn untouched: no tint, no sway.
- Light shafts and drifting motes come down over the battle.
- Every living battler breathes a bubble chain from the top of its sprite. A fallen battler stops.
- The map's own sea life, the same species, swims behind the troop. Crabs and eels stay on the map's floor.
- The battle opens with a ripple out of the water's colour, and ripples away as it ends.
- Damage numbers are drawn above the water, so they stay sharp and in their own colours.

**The floor line.** The caustic light needs to know where your battleback's floor meets its back wall. Set it once with the **Battleback floor line** parameter (a row of the battleback 1 image, default 330), or per map with one more word in the same notetag:

```
<underwater: depth 2, murk 30, floor 300>
```

| word | range | what it does |
| --- | --- | --- |
| floor | 0-740 | This map's battleback floor line, in image pixels. Overrides the Battleback floor line parameter. |

**No battleback.** The floor light lies on your battleback images. A map that has none (a non-World tileset without Specify Battleback) shows MZ's own blurred picture of the map behind the battle; that picture already carries the map's water, but it gets no floor light. Set a battleback on the map to have it.

**A dry battle on a wet map.** Put a Comment that reads `<fathom dry>` on any page of the troop's battle events. It also keeps that troop dry in Battle Test.

**Front view.** MZ draws no party sprites in front view, so there only the enemies breathe bubbles.

**Battle Test.** The editor's Battle Test has no map, so it is fought dry unless you turn on **Under water in Battle Test**.

Fathom's own parameters carry over to battles: caustic light, wobble, bubbles, sea life, motes and caustics at night. FathomBattle.js adds its own: Battleback floor line, Caustic light on the battle floor (%) (default 100), Water on the battlers (%), and on/off switches for sea life behind the troop, bubbles from battlers and the ripple in and out.

## Dive and surface

Use the **Dive** and **Surface** plugin commands in place of Transfer Player:
- **Dive:** a splash ring at the party, the screen sinks into blue, and on the new map the light falls away to the water's own colour.
- **Surface:** the light rises to white, and the party breaks the surface with a splash.

## Optional rules

- **Slower movement** (default 1 step): the party wades under water. Followers follow at the same pace.
- **Air** (seconds, default 0 = off): a column of bubbles on screen shows the air that is left. When it runs out, the common event you choose runs once. If you choose none, the party loses 5% of its max HP each second, never falling below 1. Air refills above water, and the **Refill air** command fills it anywhere (an air pocket, a potion).

## Plugin commands

| command | what it does |
| --- | --- |
| Dive | transfer under water, with the dive transition |
| Surface | transfer back up, with the surface transition |
| Set this map underwater / dry | overrides this map's notetag (a flooding room, a drained cistern); kept in the save |
| Refill air | fills the air column |

## Compatibility

- Fathom **adds one filter** to the map's base sprite and never replaces the existing ones. The swimming sea life sits on Fathom's own layer just above the map, with its own copy of that filter.
- FathomBattle.js **adds one filter** to each battleback and one to the battle field (the battlers and animations), and never replaces a filter list. Battle animations play inside the water as usual.
- It reads the **live screen tone**, so a day/night plugin darkens the map and the swimming sea life alike, and the caustics, light shafts and motes dim at night (parameter **Caustics at night**).
- Menus are not changed. Battles change only with FathomBattle.js turned on.
- **Set this map underwater / dry** rebuilds the map's display at once, the same way a transfer does.
- Fathom gives the player its own move speed method, which calls the one it inherits. A plugin that changes move speed should go **above** Fathom.js.
- Patched engine methods, each calling the original:
  - `Spriteset_Map`: createLowerLayer, update, destroy
  - `Game_System`: initialize, onAfterLoad
  - `Game_Player`: realMoveSpeed
  - `Scene_Map`: update
  - `Spriteset_Battle`: createLowerLayer, update, destroy
  - `Sprite_Battler`: createDamageSprite
- The save keeps one small record, which is repaired if it is damaged. FathomBattle.js adds nothing to the save. Saves made before Fathom was installed load normally.

## How it was tested

Every check below ran against the files in this zip, extracted fresh.
- **In RPG Maker MZ's own runtime**, on our own reef and town test maps: the filter added after the engine's own, the sea life, shafts, motes and swaying sea grass built; Set dry and back; the party wading; Dive into the town and Surface back out; a save and load; the air running out and Refill air; a night screen tone shrinking the caustics and reaching the swimmers and motes; bubbles rising; the notetag words; 1,200 frames with no error.
- **Battles in MZ's own runtime**, side view and front view: the three battle shaders link; the floor line lands where MZ placed the battleback; the map's own species behind the troop; bubbles from every living battler's head and none from a fallen one; a damage number above the water and removed as usual; the ripple in and out; a `<fathom dry>` troop and a battle from a dry map untouched; a battle animation running the same number of frames under water as on dry land; Battle Test with the parameter off and on; nothing added to the save.
- **Installed into a blank MZ project** with the stock data and tileset, nothing changed but `<underwater>` on the first map: the same checks except Dive, Surface and the sea grass sway (the stock project has one map), the way you will first see it.
- **The rules, in Node:** the notetag, the depth grade, the caustic sheet tiling without a seam, 48 distinct species, schools that part around the party and keep each fish its own room, air, the dive timeline, the floor line and the battle ripple.
- **The plugin in a browser with the real PIXI:** the shader compiles and links, every load order runs, a missing file is reported instead of crashing (Dive and Surface then transfer without the effect), a damaged save record is repaired, and the per-frame update makes no allocations.
- **This Readme:** every claim in it is re-checked against the plugin files, and junk notetags and junk plugin parameters are fed in on purpose.
- **Frame cost:** MZ's frame gate, on the busiest test map and on an underwater battle with four heroes and three foes, reports the draw calls, texture uploads and display objects per frame, all inside its limits (38 draw calls per frame in the battle, against a ceiling of 60).

## AI disclosure

An AI agent (Claude, by Anthropic) wrote all of the code. Every effect and creature is drawn by that code at run time. No image model and no third-party art was used.

Copyright (c) 2026 Core Systems Asset Factory. Licence: see LICENSE.txt (commercial use permitted).

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
