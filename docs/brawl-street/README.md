# Brawl Street: a side-scrolling beat 'em up from your own party and troops, for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Brawl Street: a side-scrolling beat 'em up from your own party and troops, for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-01


---

# Brawl Street for RPG Maker MZ

A side-scrolling beat 'em up scene inside your game. Your party walks right along a street drawn from your own
battlebacks, screen by screen, and each screen holds a wave from one of your troops. You play the leader; the rest of
the party fights beside you. Part 1 of the Brawl volume.

Copyright (c) 2026 Core Systems Asset Factory. Terms of use: LICENSE.txt.

## What you get

- **Your party, your troops, your battlebacks.** The party is your battle members (up to four), drawn from their
  side-view battler sheets (`img/sv_actors`) with MZ's own battle motions. The enemies are the members of the troops you
  name, drawn from their own battler images. The street is your battleback pair, laid along the walk with a shaded
  walking band. No new art and no map to lay out.
- **Three on the street, one in reserve.** Three members fight on the street at once. A fourth waits in reserve (its card
  reads RESERVE) and walks in from the left when one of the three falls; the fallen member is carried off. On a cleared
  street the reserve walks on too and the whole party lines up.
- **One screen per troop.** The screen locks while a troop's enemies are on it and GO lights when they are beaten. At most
  four enemies stand on the street at once; the rest of a big troop come in as those fall. From the second screen on,
  enemies come in from both edges.
- **A real belt brawl.** A three-hit chain that ends in a knockdown, a heavy strike, a jump kick, and a grab: walk into
  an enemy to hold it, knee it, or throw it into the others (a thrown enemy knocks down whoever it lands on).
- **Specials from your own skills.** Each member gets up to three specials from the skills it knows, then the ones its
  class will learn. The way a skill reaches its target decides the move (a rush along the lane, a rising strike, a wave
  along the ground, a shot, a burst around you, marks on the ground that strike a moment later, a draining hit), and its
  element decides the look: 9 looks for MZ's stock elements, an element you named yourself matched by its words.
- **Enemies that fight by their own numbers.** An enemy quick for its strength is a runner that lunges; one big or slow
  for its strength is a brute whose smash knocks you down and who does not flinch from light hits; the rest are grunts.
  Every enemy leans back before it strikes: that is the moment to step out of its lane. An enemy with a damaging skill in
  its action patterns uses it as a special.
- **Three strengths.** Only a few enemies may close in at once (one on Easy, two on Normal, three on Hard); the rest
  circle and wait their turn. Measured over 20 streets per setting with MZ's stock database (the stock party against
  the stock troops): a player who fights from the edge of the group, throws enemies into the others and spends specials
  on crowds kept more HP than a player who only mashes the strike button on every setting, and on Hard, on a street of
  two packs of three (goblins, gnomes, a crow) and then a Treant with a Hi_monster, cleared it 95 to 100% of the time and
  kept 70 to 72% of the party's HP, where the masher cleared it 45 to 50% of the time and kept 14 to 17% (two sets of 20
  seeds, version 1.0.1).
- **A designed face.** Party and enemy life bars, a special meter, a combo counter, hit sparks, stars circling over a
  knocked-down fighter until it gets up, a GO arrow and the result lettering (STAGE CLEAR! or DEFEATED, words that suit
  any backdrop) are drawn by the plugin. No MZ window, no font file and no image file is used.
- **A side-on street to start with.** `img/battlebacks1` and `img/battlebacks2` hold `CSAF_BrawlSideTown`, a dusk
  old-town pair made for this scene: shop fronts that face the camera, a pavement and a cobbled road lit by the windows.
  It is the street in the store images. Copy both files into the same folders of your project.

## Install

1. Copy `js/plugins/BrawlCore.js`, `js/plugins/BrawlDraw.js` and `js/plugins/BrawlStreet.js` into your project's
   `js/plugins` folder (and, if you want the side-on street, the two `img/battlebacks` files into the same folders).
2. In the Plugin Manager, add all three and turn them ON. Any order works.
3. Set the parameters you want (all optional, see Results).

## Start a street

From an event: **Plugin Command > BrawlStreet > Start Street**, then choose:

| Option | What it does |
| --- | --- |
| Troops, one per screen | The street's screens in order; each holds that troop's enemies |
| Battleback (floor) | The floor of the street. Blank = the current map's battleback |
| Battleback (walls) | The walls behind it. Blank = the current map's battleback |
| Enemy strength | Easy, Normal or Hard |
| Demo | The leader plays itself: an attract screen or a showcase |

Or a script call:

```js
BrawlStreet.start({ troops: [1, 2, 3], battleback1: 'Grassland', battleback2: 'Grassland', strength: 'normal' })
```

## Controls

| Input | Action |
| --- | --- |
| Arrows | Walk. Up and Down move along the depth of the street |
| OK (Z, Enter / gamepad A) | Strike. Press it in rhythm for the three-hit chain; the third hit knocks down |
| Shift (gamepad X) | Heavy strike: slower, knocks down |
| Cancel (X, Esc / gamepad B) | Jump. Strike in the air for a jump kick |
| Page Up / Page Down (Q, W / LB, RB) | A special from the leader's own skills, when the green meter has a full segment |
| Tab (gamepad Y) | Pass control to the next party member on the street |
| Walk into an enemy | Grab it. Strike knees it (the third knee drops it); Heavy, or Back + Strike, throws it |

A touch or a mouse click strikes. The meter fills when you land hits and when you take them. Version 1.0.1 is one player,
played with a keyboard or a gamepad.

**1.0.1:** a member no longer takes a spot one above another member around a fight, and waiting enemies stand on four
spots at four depths instead of three, so fewer bodies are drawn over each other. `BrawlCore.js` and `BrawlDraw.js` are
now shared with Brawl Ring (part 2 of the volume), byte for byte: with both scenes, keep one copy of each.

## Results

Written before the event continues:

| Parameter | Receives |
| --- | --- |
| Outcome -> variable | 1 = the street was cleared, 2 = the party was beaten |
| Cleared -> switch | ON when the street was cleared |
| Enemies beaten -> variable | How many enemies were beaten |
| Common event afterwards | Reserved when the street closes |
| HP scale | Every fighter's HP is its database HP times this (default 1.00). Raise it for longer fights |

A street started as a Demo writes no variable, switch or common event. Script call: `BrawlStreet.lastResult()`.

## Compatibility

- RPG Maker MZ. Brawl Street adds its own scene and one plugin command; it does not change the battle system, the map
  or any menu.
- Your party needs side-view battler images (`img/sv_actors`), the ones MZ's side-view battles use. A member with none
  fights as a plain drawn figure.
- The street reads best on a side-on battleback pair: a walls image whose buildings face the camera and end a little
  above the walking band (the band begins 60% of the way down a 1000 x 740 battleback), over a floor image. MZ's stock
  battlebacks are drawn in perspective; they work, but walking right along them reads as crossing them.
- An enemy is drawn from its own battler image, trimmed to the creature (empty margins in the image are ignored), and the
  street keeps your enemies' relative sizes: a small creature stays smaller than a big one.
- The fight is spaced by each fighter's drawn width, measured once from its own image as the street opens, so wide
  battlers (MZ's own heroes, a weapon in hand) and narrow ones both get room to swing and stay inside the screen.

## Questions

Store page: https://csaf.itch.io


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
