# Malady - Battle States Drawn Into Your Own Battlers for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Malady - Battle States Drawn Into Your Own Battlers for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-23


---

# Malady: Battle States Drawn Into Your Own Battlers, for RPG Maker MZ

**States you can see on the battler itself.** A frozen golem is sealed in a block of ice cut round its own outline, and the block
shatters when the state ends. A burning ooze carries flames along its own top edge. A golem turned to gold keeps every stone of its
own shape. Forty looks in seven families, drawn from the pixels of whatever battler you already have. v1.0.0.

Nothing to draw and nothing to set up: no new image files, no sheets of status icons. Turn the plugin on, poison an enemy in any
project, and the enemy itself shows it.

**Enemies get looks in front view and side view. Party members get looks in side view only** (Database > System 1 > Use Side-view
Battle). MZ starts new projects in front view, where the party has no battler sprite to draw into.

The tints, rims and substances are struck into the battler's own picture at its own resolution. The flames, particles and marks over
the head (Z's, hearts, the doom skull) are pixel art, scaled up with the battler, like MZ's own state icons.

## What is in the box

| | |
| --- | --- |
| `js/plugins/Malady.js` | The looks on the battle screen: parameters, plugin commands, the drawing schedule. |
| `js/plugins/MaladyCore.js` | The forty looks, how a state picks one, and the drawing itself. |
| `Demo/img/enemies/` | Seven painted enemy battlers to try it on. |
| `Readme_for_Users.md`, `LICENSE.txt` | This file and the licence. |

The demo battlers are yours to use in your own games, commercial ones included, under `LICENSE.txt`. The party and the hall in the store
pictures are not in this download: they stand for your own art.

## Install

1. Copy both `.js` files into your project's `js/plugins` folder and turn both on in the Plugin Manager. Either order works.
2. Start a battle and use **Poison** on an enemy. In a new project, 18 of MZ's own states already get a look from their names, with no
   tag written anywhere.
3. For any other state, write a tag in its Note: `<malady: freeze>`.

Tested on RPG Maker MZ 1.10.0, the runtime the test suite runs. Earlier versions are untested.

## How a state picks its look

The first of these that applies:

| | Does |
| --- | --- |
| `<malady: ice>` in the state's Note | That look, whatever the state is called. Any of the forty ids below. |
| `<malady: none>` in the state's Note | No look for this state. |
| The state's **name** | Poison, Burn, Frozen, Sleep, Blind, Silence, Doom, Gold, Haste, Regen and many more words are read (parameter **Read state names**). |
| What the state **does** | HP that drains reads as poison, cannot move as stun, attacks on its own as berserk, HP regeneration as regen, AGI down as slow and AGI up as haste (parameter **Read state traits**). |

A tag with an id Malady does not know shows nothing, and `Malady.lookFor($dataStates[n])` says why. The death state never shows a look,
and names such as **Fire Force** or **Ice Force** (an element added to attacks) are read as no look, not as burning or frozen.
There are two cold looks: a state named **Frozen** (or Encased) gets `ice`, the solid block; **Freeze**, **Frost**, **Chill** or **Cold**
gets `freeze`, rime and icicles on the battler.

In a new project these stock states get a look by name: Poison, Blind, Silence, Rage (berserk), Confusion, Charm, Sleep, Paralysis, Stun,
HP Regeneration and TP Regeneration (regen), MP Regeneration and Counter Attack (focus), Magic Reflection (reflect), Protect, Provoke
(target), Hide (shadow) and Status Ailment Block (blessing).

## The forty looks

| Family | Id | What the battler shows |
| --- | --- | --- |
| Ailments | `poison` | Deep green that pulses, bubbles rising off its top edge, drips from the hem |
| | `venom` | Magenta with a magenta rim, pink drops running off its outline |
| | `burn` | Flames along its top edges, a scorched lower half, embers rising |
| | `freeze` | Ice blue, rime along its edges, icicles hanging, snow falling |
| | `shock` | A yellow rim, white flashes through the body, now and then a bolt across it, sparks crawling the outline |
| | `bleed` | A red pulsing rim, gashes, drops falling |
| | `rot` | Drained olive with dark spots, flies circling above it |
| | `soaked` | Darker and wet, a sheen running down it, a puddle underneath, drips |
| | `sick` | Pale and sallow, a swirl over the head, puffs rising |
| Control | `sleep` | Dimmed and slumped, breathing slowly, Z's rising |
| | `stun` | A wobble and stars circling the head |
| | `paralysis` | Held still, drained to a pale blue, shivering, pale sparks crawling |
| | `confusion` | A sway, a question mark over the head, swirls |
| | `charm` | A pink rim and hearts rising |
| | `fear` | Drained grey, shivering, sweat flung from the head |
| | `berserk` | Red, a flickering red glow, an anger mark and steam |
| Senses | `blind` | A dark band across the eyes and dark puffs circling them |
| | `silence` | Greyed with a cool slate cast, a struck through speech mark over the head |
| | `mute` | Warm grey, a sealed mouth mark over the head |
| | `daze` | Faded to sepia, a doubled image, spirals at the eyes |
| Body | `mini` | Drawn at 60 per cent of its size |
| | `giant` | Drawn at 125 per cent, with a shadow on the ground |
| | `gold` | Turned to gold, with a sheen running across it |
| | `glass` | Turned to glass, a bright rim and streaks |
| | `shadow` | Turned to shadow, a violet rim, wisps rising |
| | `ghostly` | See through and pale, floating, wisps at the hem |
| Marks | `doom` | Darkened, a red glow, a skull with the number of turns left |
| | `curse` | Purple, runes circling the head, wisps |
| | `brand` | A sigil burned into the body, embers rising from it |
| | `target` | A reticle on the battler |
| Boons | `regen` | A green ring on the ground and plus signs rising |
| | `haste` | After images and speed streaks |
| | `slow` | Greyed, an hourglass over the head, a slower loop |
| | `protect` | A blue rim and a blue hex seal on the ground |
| | `focus` | A flickering violet glow, sparks drawn inward |
| | `reflect` | A pale rim and a mirror sheen sweeping across |
| | `blessing` | A halo and a warm glow |
| Substance | `ice` | Sealed in a faceted block of ice cut round its outline; the block cracks on the last turn |
| | `char` | Burnt black with embers glowing in the cracks, smoke rising |
| | `crystal` | Turned to crystal facets with spikes |

Every look is drawn round the battler's own outline and head, so the same look sits differently on a slime, a knight and a wyvern.

## Several states at once

- Up to three looks show together (parameter **Looks at once**), the states of highest **priority** first.
- **Substances** are gold, glass, shadow, ghostly, ice, char and crystal. They re-strike the whole battler: the first four are in the Body
  family and the last three are the Substance family. Only one of them shows at a time: the one of higher priority.
- A held substance (ice, gold, glass, crystal) and paralysis stop the sway, slump and wobble of the other looks.
- A state that ends after some turns draws fainter once it is past half its turns, and fainter again on its last turn. Ice cracks on its
  last turn, and doom counts its turns down under the skull.

## When a state ends

Ice, crystal and glass shatter into pieces cut from the battler's shape. Char, gold and shadow flake away. Every other look dissolves.
Turn this off with **Exit effects**.

## Plugin commands

| Command | Does |
| --- | --- |
| **Force a look** | Shows a look on an actor, or on an enemy by its place in the troop (1 is the first), whatever its states are, until cleared. On an actor it is kept in the save file. |
| **Clear forced looks** | Takes away every look forced on that battler. Its states still show theirs. |

## Parameters

| Parameter | Default | Does |
| --- | --- | --- |
| Read state names | ON | A state with no tag gets a look from its name. |
| Read state traits | ON | A state whose name matches nothing gets a look from what it does. |
| Looks at once | 3 | 1 to 3. |
| Frames per phase | 6 | 2 to 30. How long each drawn phase of a loop is held. Sleep and slow run at half that pace. |
| Phases per loop | 8 | 2 to 8. Very large battlers get fewer, to keep the loop inside a fixed amount of memory. |
| Drawing budget (ms per frame) | 4 | 1 to 16. A new look draws its first phase at once and the rest inside this budget, at least one phase a frame, then its exit the same way. |
| Exit effects | ON | The shatter, flake and dissolve when a state ends. |
| Frames per exit step | 2 | 1 to 6. An exit has 12 steps. Very large battlers get fewer (at least 4), to keep it inside a fixed amount of memory. |
| Draw on actors | ON | Side view actors get looks. Each pose is drawn the first time it is shown. |
| Draw on enemies | ON | Enemies get looks. |
| Hide the engine's state overlay | ON | While a battler shows a look, MZ's own small state animation over an actor and its state icon above an enemy are hidden. They come back when the look ends. OFF keeps both. |
| Drawn looks kept | 64 | 8 to 256. How many drawn looks stay in memory during one battle before the oldest is dropped. Up to twice as many drawn exits are kept; one that is playing is never dropped. |

## Scripts

| | |
| --- | --- |
| `Malady.force(battler, 'gold')` | Forces a look, like the plugin command |
| `Malady.clear(battler)` | Clears the forced looks |
| `Malady.lookFor($dataStates[4])` | The look a state gets and why, for example `{ id: 'poison', by: 'name' }` |

`battler` is for example `$gameActors.actor(1)` or `$gameTroop.members()[0]`.

## Good to know

- **How it draws.** The first time a battler shows a look, Malady reads that battler's picture once and draws the look's loop into a
  picture in memory, and then, while the look shows, its exit. After that, showing the look is choosing which drawn phase to show, and a
  state that ends plays its exit at once, so nothing is drawn during play. Two of the same enemy share one drawn look, and your image
  files are never changed.
- **What it costs.** With looks on seven battlers, and one of them changing its looks every half second all through the measured run,
  a frame of the battle drew 31 draw calls and uploaded a new picture to the graphics card on about one frame in a hundred.
- **Big bosses.** On a very large battler (the 531 x 552 demo boss) one phase takes longer to draw than the budget, so the frame a look
  first appears and a few of the frames after it are visible pauses while its picture is read and its loop and exit are drawn. It
  happens once for each look on each battler in a battle. When the state ends, its exit plays at once.
- The look rides on the battler's own sprite, so it moves, flashes, fades and collapses with it. An enemy with a hue keeps its hue, while
  the colours of the look itself (ice, flames, marks) stay true.
- Fallen battlers show no look. Leaving the battle frees every drawn look.
- Battle scene only. Not included: looks on the map, sounds, and looks drawn into front view party faces.

## Compatibility

Malady adds to three of MZ's own methods (the battler sprite's update, the battle spriteset's update and the end of the battle scene)
and replaces none. While a look shows, the battler's own picture is hidden and Malady draws its copy of that picture in its place, with
the look struck in. A new picture or a new pose is copied again the first time it shows. It was tested in
side view with actors and enemies and with enemies in front view, at 816 x 624. It has **not** been tested with VisuStella Battle Core or
other plugins that draw battlers their own way, or with plugins that animate the battler's picture every frame.

## Credits and licence

Written by AI (code) and published by Core Systems Asset Factory. The demo battlers were generated with AI image tools. See
`LICENSE.txt`.

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
