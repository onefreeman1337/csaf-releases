# Tension Stage: the Deltarune-style party battle layout for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Tension Stage: the Deltarune-style party battle layout for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-06


---

# Tension Stage for RPG Maker MZ

**Version 1.0.0 · Part 1 of the Tension volume · Core Systems Asset Factory · https://csaf.itch.io**

Tension Stage restages MZ's battle the way Deltarune stages it. Your party stands on the **left** of the screen facing
**right**, in their own side-view battlers. The troop moves to the right half, facing left. Under the field, every member
has a **panel** in a colour of their own, the member choosing gets a **strip of five drawn plates** in that colour, and every
list, target, log line and battle message types into **one drawn text box**. No MZ window is drawn. Every action still runs
through MZ's own battle rules.

Part 1 works on its own. Parts 2 and 3 of the volume (a Tension gauge filled by near misses, and a multi-member timing FIGHT)
are coming next and will build on it; they are not in this download.

---

## Install

1. Copy `js/plugins/TensionStageCore.js` and `js/plugins/TensionStage.js` into your project's `js/plugins/` folder.
2. In the Plugin Manager, add **both** and turn them ON. The order does not matter (TensionStage looks for its core the
   first time a battle starts). If the core is missing, the plugin writes one console warning and your battles stay MZ's own.
3. Start a battle.

There are no images, fonts or sounds to copy. Everything is drawn in code at run time.

---

## What you see

**The stage.** The party walks in from the left, steps right to act, and runs off to the left when it flees. The troop keeps
the formation you set in the Troops tab, mirrored and moved to the right half of the field, and is lifted so no enemy's feet
sit under the panels. Enemies are mirrored to face the party (parameter *Turn the troop to face left*). Battle animations
mirror the way they should for the swapped sides.

**Member colours.** Each member's colour is read from their own side-view battler sheet: the strongest saturated colour on
the sheet, with skin and brown hair left out. Two members never share a colour: in a party of up to five, every colour is at
least 45 degrees of hue away from every other. When two sheets want the same colour, the second member takes its sheet's
next colour, and if it has none, a free colour. Set a colour yourself with an actor note tag (it always wins):

```
<Tension Colour: #40c8ff>
```

(`<Tension Color: #4cf>` works too.) The colour is used for the member's panel frame, their name while they choose, their
HP bar, their command strip, the target arrow while they choose, and the damage numbers they deal.

**Panels.** One per battle member: a head cut from the member's own battler sheet, the name, the HP bar and the current HP.
Once a member has chosen, the head is replaced by the icon of the command they chose, so the whole party's plan is on screen.
While the turn plays, each icon turns back into the head as that member acts, so the icons left show who is still to act.
The member choosing gets the full-colour frame.

**The command strip.** Five plates over the panel of the member choosing:

| Plate | Does |
| --- | --- |
| FIGHT | MZ's Attack, then the enemy list |
| MAGIC | every skill the member has, of **every** skill type, in one list |
| ITEM | MZ's item list |
| FLEE | MZ's own Escape, as the Fight / Escape menu would run it (off when the battle forbids escape) |
| DEFEND | MZ's Guard |

**Going back.** Cancel steps back to the previous member, who can change their pick (MZ's own Previous Command). You can step
back as many members as you like. There is no Fight / Escape menu at the start of a turn.

**The text box.** While the party chooses, a flavour line types (see below). Skill, item and target lists open inside the box
with a heart as the cursor; enemy targets show an HP bar; a disabled skill is drawn stippled. While the turn plays, the
battle log types into the box. The start, victory, EXP, gold, drop, level-up, escape and defeat messages type into the box
too, a page at a time; press OK to go on. Letters the pixel type has no glyph for (accents, Japanese) are drawn in your
game's font.

**Damage numbers** are drawn in the plugin's pixel type: in the attacker's colour when a member hits an enemy, white when an
enemy hits a member, green for healing, and blue with "MP" after the number for MP.

---

## Flavour lines

One line types per turn while the party chooses. On the first turn with two or more enemies it is a group line
(`* Goblin A and Goblin B draw near!`). After that, a line about one living enemy, from its note tags:

```
<Tension Flavour: The slime wobbles nervously.>
<Tension Flavour: The slime is humming to itself.>
<Tension Flavour Low: The slime is melting.>
```

Any number of `Flavour` tags; a `Flavour Low` tag is used under 30% HP. The `<Clemency Flavour: ...>` tags of Clemency Box
(another CSAF battle plugin) are read too. An enemy with no tags uses a state's message if it has one, else one of eight built-in lines (or your own list in the
*Flavour lines* parameter, `{name}` = the enemy's name). The pick is seeded by the troop and the battle count, so it does not
change if a player saves and reloads.

Plugin command **Next flavour line** (from a troop event) sets the line for the next turn.

---

## Parameters

| Parameter | Default | |
| --- | --- | --- |
| Party on screen | ON | ON = every battle shows the party in their side-view battlers, even in a front-view project. OFF = only when the project is side view. |
| Off switch | 0 | While this switch is ON, a battle that starts is MZ's own. 0 = never. |
| Battleback | dim | `dim` your battleback darkened · `keep` as it is · `grid` a dark field with a drawn grid |
| Dim amount (%) | 45 | how dark `dim` is |
| Grid colour | #5a2a7a | the lines of `grid` |
| Turn the troop to face left | ON | mirror enemy images |
| Member colours | sheet | `sheet` read from each battler sheet · `palette` a fixed colour per slot. The note tag always wins. |
| Typing speed | 45 | characters a second; 0 = every line at once |
| Asterisk before lines | ON | the `*` before every line |
| Flavour lines | (empty) | your own default lines, one per line |
| Coloured damage numbers | ON | |
| Battle messages in the text box | ON | |
| FIGHT / MAGIC / ITEM / FLEE / DEFEND labels | | rename the plates |

---

## Compatibility

- **Made for** MZ's turn-based battles. Time Progress battles work (the party menu is skipped there too).
- **Front-view projects work.** With *Party on screen* ON, battles show the side-view battler you set on each actor
  (Database > Actors > [SV] Battler), and enemy images still load from `img/enemies`. MZ's own side-view setting is not changed.
- **Party size.** The layout fits one to six battle members. Colours are kept 45 degrees apart for up to five.
- **Not together with** plugins that replace MZ's battle windows or move the battlers themselves, such as VisuStella Battle
  Core and its battle UIs or action-sequence plugins. Run one battle screen at a time.
- **Clemency Box** (another CSAF battle plugin, also in the MZ Plugin Library) replaces the same windows. Use one or the other per battle: the *Off switch* can pick per battle.
- **Other plugins' actor commands** added to MZ's actor command window are not shown on the strip.
- Load order: either. Recommended: TensionStageCore above TensionStage.

---

## For other plugins

```js
TensionStage.colourOf(actor)   // '#rrggbb', the member's colour
TensionStage.colours()         // [{actorId, css, from, hue}] for the battle members
```

---

## Measured

In MZ's real engine (an automated battle on MZ's stock database, all four members acting every turn): **0** MZ windows
drawn, about **22** draw calls a frame against a budget of 60, and fewer than 0.1 texture uploads a frame (the panels redraw
only when a number on them changes; typing reveals text that is already drawn).

---

## Credits and licence

Copyright (c) 2026 Core Systems Asset Factory. See `LICENSE.txt`. Every line of code was written with AI assistance.
Deltarune and Undertale are trademarks of their owner; this product is not affiliated with them.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
