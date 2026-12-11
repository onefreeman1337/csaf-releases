# Evocation: Generated Battle Animations for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Evocation: Generated Battle Animations for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-11


---

# Evocation for RPG Maker MZ

Every skill and item that plays a battle animation gets one drawn at runtime from its own database row. You make nothing and assign nothing, and there are no image files.

Evocation reads each skill's element, hit type, damage type, scope, repeats, cost and damage formula, and turns them into an animation. Fire rises and sheds embers. Ice gathers shards, sets into a crystal and shatters. Thunder forks down from above. Water arcs in and bursts up from the floor in a splash. Earth thrusts spikes and throws rocks. Wind lifts a spiralling funnel. Light falls in rays, darkness draws in and collapses, and physical skills cut a slash. A heal rises, a drain streams back to the user, and a status skill rains a hex on foes or raises a ward on allies in the state's own colour. A stronger skill draws a bigger, denser animation.

In a new project the stock database alone resolves to 95 different animations over its 133 drawn skills, across 14 motions: the ten element motions below plus heal, mana, hex and ward. Skills that share an element, tier and scope share a look. The same database always draws the same animations.

One file: `Evocation.js`. Everything is drawn in code.

## Install

1. Copy `Evocation.js` into your project's `js/plugins` folder.
2. Open the Plugin Manager, add Evocation and switch it ON.
3. That is all. Every skill and item that has an animation in the database now plays Evocation's animation instead, with the same sound.

## What reads what

| Database field | What it decides |
| --- | --- |
| Element | the motion and the colours. Fire, Ice, Thunder, Water, Earth, Wind, Light and Darkness each have their own motion (the Japanese stock names work too). Physical cuts a slash. An element Evocation does not know plays an arcane burst coloured from its name, so every custom element looks different and nothing crashes. |
| Hit type | a Physical Attack with an element (a fire sword, Stone Throw) cuts a slash in that element's colours and throws a little of its motion. |
| Damage type | HP and MP recover play a rising heal. HP and MP drain play the hit, then a stream back to the user. MP damage spills blue motes. |
| Effects | a skill that deals no damage and only adds states plays a hex on foes and a ward on allies, coloured by the state: poison green, sleep indigo, paralysis yellow and so on. |
| Scope | one target, random targets, or a whole side. A whole side sweeps across the side, then each target lights up in turn. |
| Repeats | one impact per hit: a skill that hits three times lands three impacts. |
| MP cost, TP cost and the damage formula | the power tier, 1 to 4: size, particle count, screen shake, and a screen flash at tier 4. The formula is read only for its plain added number (`300 + a.mat * 2` reads 300). A formula with no plain number is never guessed: the costs decide. |

The animation set in the database still supplies the sound: its sound effects play on Evocation's timeline.

Front view and side view both work. In front view, effects on the party are drawn over the battle status window, on the member's own panel.

Stock MZ plays no animation when an enemy uses its normal attack. With **Enemy attacks land too** on, Evocation cuts a slash on the party member it hits.

## Which skills

| Which skills | What Evocation draws |
| --- | --- |
| Every skill and item with an animation (the default) | every skill and item whose animation is not None. A skill set to None stays silent and still. |
| Only skills set to None or Normal Attack | only those, plus anything tagged `<Evocation>`. Your hand-made animations stay. |
| Only skills tagged `<Evocation>` | only tagged skills and items. |

## Notetags (skills and items)

| Note | What it does |
| --- | --- |
| `<Evocation>` | draw this skill with Evocation (needed in the "Only tagged" setting; also draws a skill whose animation is None) |
| `<Evocation: keep>` | keep this skill's own database animation |
| `<Evocation element: Ice>` | draw it as another element's motion and colours |
| `<Evocation power: 3>` | force the power tier, 1 to 4 |

## Element looks

The **Element looks** parameter teaches Evocation your own elements, or recolours a stock one. Each entry names an element exactly as it is written in the Database, Types tab, picks one of ten motions (fire, ice, thunder, water, earth, wind, light, dark, physical, arcane), and may give three colours from core to edge, such as `#fff4c2,#ff8a1e,#a3160c`. A malformed colour list is ignored as a whole and the motion keeps its own colours.

## Parameters

| Parameter | Default | |
| --- | --- | --- |
| Which skills | Every skill and item with an animation | see above |
| Enemy attacks land too | Yes | a slash on the party member an enemy's normal attack hits |
| Intensity % | 100 | 40 to 160: how many particles each impact throws |
| Speed % | 100 | 50 to 200: 150 plays every animation in two thirds of the time |
| Screen shake | Yes | heavy impacts shake the screen by their power tier |
| Tier 4 screen flash | Yes | a tier 4 skill flashes the screen in its own colour |
| Element looks | none | your own elements (above) |

## Plugin command

**Enable / Disable** turns Evocation on or off. The setting is saved with the game, so a scripted battle can use your own animations and the next one can use Evocation again.

## Performance

Evocation draws every particle from one texture, made once and shared by every battle, through a fixed pool of 720 sprites made when the battle starts. Nothing is created while an animation plays. In the real engine, Flame III on a whole troop of goblins (177 particles at once) adds two draw calls to the frame.

## Compatibility

Tested in the real RPG Maker MZ engine (core scripts 1.10.0) with the stock scripts unmodified, in front view and side view. Evocation needs no other plugin. Load order: place it below any plugin that replaces `Window_BattleLog.showAnimation` or `Spriteset_Base.createAnimation` outright. Evocation extends three core methods by saved-original prototype extension and replaces none: `Window_BattleLog.showAnimation`, `Spriteset_Base.createAnimation` and `Scene_Battle.createAllWindows`. When Evocation draws a skill's animation, MZ's own `showAnimation` and `createAnimation` are skipped for that one animation, because Evocation plays it instead. A skill Evocation does not draw, and every animation while Evocation is disabled, goes through MZ's own code unchanged.

The battle waits for an Evocation animation exactly as it waits for a database animation, so damage numbers pop when the impact has played.

A plugin that plays animations from its own action sequences, calling MZ's animation request directly rather than through the battle log, keeps its own animations: Evocation only replaces the animation the battle log asks for.

## Support

Questions and bug reports: the comments on the store page.

Made by Core Systems Asset Factory. Code and graphics written with AI assistance.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
