# Brawl Ring: a survival round in a ring from your own party and troops, for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Brawl Ring: a survival round in a ring from your own party and troops, for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-04


---

# Brawl Ring for RPG Maker MZ

A survival round inside your game. Your party holds a ring drawn over your own battlebacks while the troops you name come
in through the ropes from both sides, one troop after another, until the clock runs out. A crowd fills the stands and
rises on every knockdown. You play the leader; the rest of the party fights beside you. Part 2 of the Brawl volume.

Copyright (c) 2026 Core Systems Asset Factory. Terms of use: LICENSE.txt.

## What you get

- **Your party, your troops, your battlebacks.** The party is your battle members (up to four), drawn from their
  side-view battler sheets (`img/sv_actors`) with MZ's own battle motions. The enemies are the members of the troops you
  name, drawn from their own battler images. The arena is your battleback pair, dimmed under the house lights, with a lit
  canvas mat over its floor. No new art and no map to lay out.
- **A ring, drawn by the plugin.** Four corner posts with padded turnbuckles, three ropes a side (the front ropes are drawn
  in front of the fighters, so they stand inside the ring), a canvas mat tinted toward your own floor's colour, an apron,
  a barrier and three beams of light. Nothing of it is an image file.
- **A crowd.** Four rows of fans in the stands, over a hundred of them, tinted by your battleback's own colours: caps,
  hoods, buns, pennants in strong colours. They sway between hits, hop in a ripple along the rows when a hit lands, and
  stand with their arms up on every knockdown and longer on every enemy beaten.
- **A clock and a bell.** Rounds of 30 to 300 seconds (90 by default). The troops in your list come in one after
  another and the list starts over when it runs out, so a round never runs dry. Hold until the clock reaches zero with a
  member standing and the round is SURVIVED: every swing stops at the bell, the enemies still standing walk out through
  the ropes and the party lines up. Lose the whole party first and it is KNOCKED OUT, with the time you held.
- **A second half that pushes.** On Normal and Hard the second half of the clock is faster: a shorter breather between
  troops and one more enemy allowed to close in at once.
- **Three on the mat, one in reserve.** Three members fight at once; a fourth waits (its card reads RESERVE) and comes in
  when one falls. At most three enemies stand in the ring at once (one screen, both ropes: with four at once, fighters were
  drawn over each other in 43 to 50% of the frames; with three, 26 to 35%).
- **The same belt brawl as Brawl Street.** A three-hit chain that ends in a knockdown, a heavy strike, a jump kick, a grab
  to knee or throw, and specials from your actors' own skills, their look from the skill's element. Enemies fight by
  their own numbers (runners lunge, brutes smash and shrug off light hits) and lean back before they strike.
- **Three strengths, measured.** Over 20 rounds of 90 seconds per setting, twice over (MZ's stock party against the stock
  troops 1, 2 and 5, and against a harder list): on Easy everyone who plays survives. On Normal a player who fights from
  the edge of the group, throws enemies into the others and spends specials on crowds kept 70 to 75% of the party's HP,
  where a player who only mashes the strike button kept 61 to 69%. On Hard a leader who stands still (the partners
  alone) was knocked out 90 to 100% of the time. Against the stock troops on Hard the masher survived 70% of the rounds
  keeping 18 to 19% of the HP, the skilled player 95 to 100% keeping 35 to 36%; against the harder list on Hard both
  survived every round, the masher keeping 31 to 34% and the skilled player 32 to 33%: there skill made no measurable
  difference.
- **A designed face.** Party and enemy life bars, a special meter, a combo counter, hit sparks, stars over a knocked-down
  fighter, a block-lettered clock that turns red in the last ten seconds, and the round's lettering (ROUND, FIGHT!,
  SURVIVED!, KNOCKED OUT) are drawn by the plugin. No MZ window, no font file and no image file is used.

## Install

1. Copy `js/plugins/BrawlCore.js`, `js/plugins/BrawlDraw.js` and `js/plugins/BrawlRing.js` into your project's
   `js/plugins` folder.
2. In the Plugin Manager, add all three and turn them ON. Any order works.
3. Set the parameters you want (all optional, see Results).

Brawl Street (part 1 of the volume) ships the same `BrawlCore.js` and `BrawlDraw.js`, byte for byte. With both scenes,
keep one copy of each file and turn on `BrawlStreet.js` and `BrawlRing.js` beside them.

## Start a round

From an event: **Plugin Command > BrawlRing > Start Ring**, then choose:

| Option | What it does |
| --- | --- |
| Troops, in order | They come in one after another; the list starts over when it runs out |
| Battleback (floor) | The floor under the mat. Blank = the current map's battleback |
| Battleback (walls) | The arena behind the stands. Blank = the current map's battleback |
| Enemy strength | Easy, Normal or Hard |
| Round length (seconds) | 30 to 300, default 90 |
| Demo | The leader plays itself: an attract screen or a showcase |

Or a script call:

```js
BrawlRing.start({ troops: [1, 2, 3], battleback1: 'Grassland', battleback2: 'Grassland', strength: 'normal', seconds: 90 })
```

## Controls

| Input | Action |
| --- | --- |
| Arrows | Walk. Up and Down move across the mat |
| OK (Z, Enter / gamepad A) | Strike. Press it in rhythm for the three-hit chain; the third hit knocks down |
| Shift (gamepad X) | Heavy strike: slower, knocks down |
| Cancel (X, Esc / gamepad B) | Jump. Strike in the air for a jump kick |
| Page Up / Page Down (Q, W / LB, RB) | A special from the leader's own skills, when the green meter has a full segment |
| Tab (gamepad Y) | Pass control to the next party member on the mat |
| Walk into an enemy | Grab it. Strike knees it (the third knee drops it); Heavy, or Back + Strike, throws it |

A touch or a mouse click strikes. The meter fills when you land hits and when you take them. Version 1.0 is one player,
played with a keyboard or a gamepad.

## Results

Written before the event continues:

| Parameter | Receives |
| --- | --- |
| Outcome -> variable | 1 = the party survived the round, 2 = it was knocked out |
| Survived -> switch | ON when the party survived |
| Enemies beaten -> variable | How many enemies were beaten |
| Seconds held -> variable | How long the party lasted (the whole round when it survived) |
| Common event afterwards | Reserved when the round closes |
| HP scale | Every fighter's HP is its database HP times this (default 1.00). Raise it for longer fights |

A round started as a Demo writes no variable, switch or common event. Script call: `BrawlRing.lastResult()`. The save
keeps how many rounds were played and survived and the longest hold.

## Compatibility

- RPG Maker MZ. Brawl Ring adds its own scene and one plugin command; it does not change the battle system, the map or
  any menu.
- Your party needs side-view battler images (`img/sv_actors`), the ones MZ's side-view battles use. A member with none
  fights as a plain drawn figure.
- Any battleback pair works: the arena dims it and the stands and the mat cover its middle and its floor, so what shows
  is its upper part, its colours in the crowd and the mat.
- An enemy is drawn from its own battler image, trimmed to the creature, and the ring keeps your enemies' relative sizes.

## Versions

- **1.0.1**: the round's words (ROUND, FIGHT!, SURVIVED!, KNOCKED OUT and the line under them) now sit on a dark band, so
  the crowd's pennants no longer show through the letters, and the knocked-out line reads `HELD 0:51. 0 BEATEN` (its dash
  read as a minus).
- **1.0.0**: first release.

## Questions

Store page: https://csaf.itch.io


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
