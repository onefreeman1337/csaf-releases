# Tension Lanes: a Deltarune-style multi-member timing FIGHT for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Tension Lanes: a Deltarune-style multi-member timing FIGHT for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-06


---

# Tension Lanes for RPG Maker MZ

**Version 1.0.0 · Part 3 of the Tension volume · Core Systems Asset Factory · https://csaf.itch.io**

Tension Lanes turns your party's attacks into one timing FIGHT, the way Deltarune does. When the turn reaches the first
member's attack, a box opens with **one lane for every member who attacks**, each in that member's colour with their head at
its left. White bars slide in from the right of every lane **at once**, toward a target box at the left. Press OK (or tap)
as each bar crosses its target. A press on the mark is **PERFECT** and the attack deals 150% damage. A press early or a
little late deals less, down to 40%. A bar nobody presses is a **MISS** and the attack misses. Then the turn plays in MZ's
own order, through MZ's own damage formula, with each attack's damage scaled by its press.

Part 3 works on its own on MZ's own battle screen. It also works with **Tension Stage** (part 1, the Deltarune-style battle
layout) and **Tension Graze** (part 2, the party Tension gauge). Both are separate CSAF plugins, sold inside the MZ Plugin
Library (https://csaf.itch.io/mz-plugin-library) with this one; neither is in this download. The GIF on the store page
shows all three together.

---

## Install

1. Copy `js/plugins/TensionLanesCore.js` and `js/plugins/TensionLanes.js` into your project's `js/plugins/` folder.
2. In the Plugin Manager, add **both** and turn them ON. The order does not matter, and Tension Stage and Tension Graze can
   sit anywhere in the list too. TensionLanes looks for its core the first time a battle starts. If the core is missing,
   the plugin writes one console warning and your battles stay MZ's own.
3. Start a battle and choose Attack for your party.

There are no images or fonts to copy. The box, lanes, bars and type are drawn in code at run time, and each member's head is
cut from their own side-view battler sheet. The two sounds are MZ's own `Attack1` and `Chime2` from your project's
`audio/se` folder (change or clear them in the parameters).

---

## The FIGHT

**What gets a lane.** MZ's Attack (the FIGHT command), and any skill or item with `<Tension Lane>` in its note (a physical
skill, a throw). Put `<Tension No Lane>` in the Attack skill's note to keep plain attacks out. A member who cannot input
(auto battle, confused, charmed) gets no lane, and their action is MZ's own. A member with two actions (Action Times +) gets
two bars in their lane.

**The press.** Each press strikes the pending bar nearest its target. Sometimes two members' bars reach the target on the
same frame (*Chance bars line up*, 20% by default), and then one press strikes both.

| Press | Damage (default) |
| --- | --- |
| PERFECT: within 1 frame of the target (3 frames in all) | 150% |
| GREAT, GOOD, WEAK: further from the target | from 100% down to 40% at 24 frames early (GREAT at 85% or more, GOOD at 60% or more, then WEAK) |
| A press earlier than that, while the bar is on the track | 40% |
| MISS: no press until 6 frames after the target | the attack misses |

With *A struck bar always lands* ON (the default), an attack whose bar was struck cannot miss or be evaded. Its MZ hit and
evasion rates are skipped, and a critical can still happen. MZ's damage variance and elements apply as usual.

**What you see.** A burst where each bar was struck (gold and wider on a PERFECT, red on a MISS), the target box flashing,
and the member's name in the label column replaced by the grade word. When every bar is struck or missed, the grades hold
for about half a second and the box fades.

**Where it stands.** On MZ's own battle screen the box stands at the foot of the screen, over the status window. MZ's
windows step aside while the FIGHT runs and come back as it closes. Each member takes a slot colour, or the colour in
`<Tension Colour: #40c8ff>` in the actor's note. With **Tension Stage**, the box fills Stage's text box and every lane takes
the member's own Stage colour.

**With Tension Graze.** Each PERFECT press adds 3 to the party gauge (*PERFECT fills Tension*), on top of Graze's own fill
for a landed attack.

**Time Progress battles.** The box opens for each member as their attack comes up, together with every other member whose
attack is already waiting.

---

## Parameters

| Parameter | Default | |
| --- | --- | --- |
| Off switch | 0 | While this switch is ON, a battle that starts has no lanes, and attacks are MZ's own. 0 = never. |
| Bar speed | 8 | pixels a bar moves each frame; higher is harder |
| PERFECT window (frames) | 1 | a press this many frames or fewer from the target is PERFECT |
| Scoring window (frames) | 24 | frames over which the damage falls from 100% to the lowest rate |
| Late grace (frames) | 6 | frames a bar may pass the target and still be struck |
| PERFECT damage (%) | 150 | |
| Lowest damage (%) | 40 | |
| Chance bars line up (%) | 20 | 0 = never |
| A struck bar always lands | ON | OFF = MZ's own hit and evasion still roll |
| PERFECT fills Tension | 3 | with Tension Graze installed |
| Press sound | Attack1 | empty = none |
| PERFECT sound | Chime2 | empty = none |
| Sound volume | 90 | |

---

## Compatibility

- **Made for** MZ's battles, turn based and Time Progress, on MZ's own battle screen or Tension Stage's.
- **Not together with** plugins that replace MZ's battle flow or action sequence (VisuStella Battle Core, for one). Lanes
  waits on MZ's own `BattleManager.processTurn` and `isBusy`, and a plugin that replaces them runs its turn without the box.
- **Tension Stage** (part 1) and **Tension Graze** (part 2): see above. Neither is changed by Lanes.
- Load order: any. Recommended: TensionLanesCore above TensionLanes.
- **Uninstalling** leaves nothing behind in a save. The grade rides on the action only for the turn it plays.

---

## For other plugins

```js
TensionLanes.isOpen()     // true while the FIGHT box is open
TensionLanes.lastFight()  // the last FIGHT: [{actorId, grade, rate}], one row per bar, in the order the bars arrived
```

---

## Measured

In MZ's real engine, with a FIGHT box open on MZ's own screen (16 bars sliding and being struck), the whole frame came to
**0.025** bitmap redraws and **0.01** texture uploads a frame, in two runs. The box, every lane and every bar bitmap are
drawn once when the FIGHT opens, and the bars, bursts and flashes only move, scale and fade after that. The frame came to
**25** draw calls against a budget of 60.

The grading rule is one function that the engine and our test suite both call. In a real battle every grade matched what
that function gives for the frame the bar was pressed on, and every attack dealt exactly MZ's own damage times its rate
(for example, four members with the same attack: 190 became 285 on a PERFECT, 181 on a GREAT and 125 on a GOOD, and
the unpressed bar missed).

---

## Credits and licence

Copyright (c) 2026 Core Systems Asset Factory. See `LICENSE.txt`. Every line of code was written with AI assistance.
Deltarune is a trademark of its owner; this product is not affiliated with it.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
