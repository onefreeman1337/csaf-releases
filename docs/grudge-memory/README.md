# Grudge Memory: enemies that remember the party, for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Grudge Memory: enemies that remember the party, for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-05


---

# GRUDGE MEMORY

**Enemies that remember the party, for RPG Maker MZ.** v1.0.0.

When the party loses a battle, the enemy that hurt it most is remembered. When the party runs, the enemy that hurt it
most before it ran is remembered. When an enemy escapes, it is remembered. Each one becomes a nemesis: an individual
with its own name, an epithet earned from what happened ("the Unburned" after surviving fire, "Bane of Aldren" after
putting Aldren down; see "Which epithet" below), a rank and a history. The next time the party meets that kind of enemy, the nemesis can take its
place in the troop. It enters behind a drawn plate with its name, its rank and a line about the last time. It is
stronger by its rank and worth more, and it keeps a rank badge over its head for the rest of the fight. Kill it and it
is slain, unless it cheats death and comes back stronger again.

## What is in the box

| File | What it is |
| --- | --- |
| `js/plugins/GrudgeCore.js` | The rules: who is remembered, names and epithets, ranks, the return draw, the lines. Plain data, no engine code. |
| `js/plugins/Grudge.js` | The only file that touches the engine: reads each battle, raises a returning nemesis, draws the plate and the badge, saves the record, the notetags, parameters and plugin commands. |
| `fonts/Grudge-Name.woff2` | Marcellus SC, the nemesis's name on the plate. |
| `fonts/Grudge-Epithet.woff2` | Sorts Mill Goudy Italic, its epithet and its line. |
| `fonts/OFL-MarcellusSC.txt`, `fonts/OFL-SortsMillGoudy.txt` | The SIL Open Font Licence for each face. |
| `LICENSE.txt` | The licence for the plugins (and, in section 10, the fonts). |
| `Readme_for_Users.md` | This file. |

The kobold battlers, the moonlit hall and the party names in the store images are demo art and demo data made for the
pictures; they are not in the package. The plate, the badge, the words and the two typefaces are.

## Install

1. Copy the two `.js` files into your project's `js/plugins` folder.
2. Copy the two `.woff2` files into your project's `fonts` folder.
3. Enable both plugins in the Plugin Manager, below your other battle plugins. The two Grudge files can go in either
   order: `Grudge.js` finds `GrudgeCore.js` the first time it needs it.

That is all. With the default parameters every enemy can become a nemesis. Without the fonts the plate falls back to
Georgia or a serif, and nothing breaks. If `GrudgeCore.js` is not enabled, `Grudge.js` writes one warning to the
console and stays off.

## Compatibility

Grudge Memory extends nine core methods and three `BattleManager` methods by keeping the original and calling it,
and replaces none of them. It also gives `Spriteset_Battle` its own `createUpperLayer` (the class otherwise inherits
it), which calls the inherited one first. Put both Grudge files below your other battle plugins. It was tested with
MZ's stock battle system only.

## How an enemy becomes a nemesis

Only an enemy that was on the field counts (a troop member that stayed hidden all battle never does).

| The battle ended with | Who is remembered | Its story |
| --- | --- | --- |
| the party defeated | the enemy that dealt the most damage to the party (ties: the most actors put down, then the first in the troop) | **won**, naming the last actor it put down |
| the party running away | the enemy still standing that dealt the most damage before the run, if it dealt any (or is already a nemesis) | **fled from** |
| an enemy escaping | that enemy | **escaped** |
| the party winning, with a nemesis killed | that nemesis is **slain**, unless it **cheats death** (20% by default): then it lived, ranks up, and keeps the marks of the fight | **cheated death** |

A nemesis that is already present when the party loses or runs adds the story to its own history and gains its renown
(which can raise its rank) instead of a new one being made. Every nemesis that lives through a fight keeps a record of
the two strongest hits it took (the element and how hard), up to six, the oldest healing away. Grudge Memory does not
draw scars on the battler. It uses them in words: a nemesis that lived through fire can earn "the Unburned", and its
line can name the fire ("The fire did not finish me then"). The record is kept so another plugin can read it.

**Which epithet.** A nemesis carries one epithet, taken from the strongest story in its whole history (not the
newest), in this order: cheated death; put an actor down ("Bane of" that actor); won; lived through a hit it kept as
a scar (the element names it: fire, frost, lightning, poison, a blow, a blade); fled from; escaped. The epithet is
chosen when the nemesis is made and chosen again each time it ranks up or cheats death, counting the scars of that
fight. Between those moments it keeps the one it has, so a Captain can still be "Bane of Aldren" after the party ran
from it. Its line (the taunt on the plate) speaks of its newest story instead.

**Where the words come from.** The place in a line is the map's display name (or, without one, the map's name in the
editor); with neither, the line says "our last meeting". The actor is the last one it put down. The name syllables,
epithets and lines are plain lists near the top of `GrudgeCore.js` (`NAME_A`, `NAME_B`, `NAME_C`, `EPITHETS`,
`TAUNTS`, `ELEMENT_WORD`): edit or translate them there, keeping `{place}`, `{actor}` and `{element}` where they are
filled in.

## Ranks

| Rank | Renown | Stat multiplier | EXP and gold multiplier |
| --- | --- | --- | --- |
| Marked | 0 | 1.0 | 1.5 |
| Rival | 3 | 1.15 | 2 |
| Captain | 7 | 1.3 | 2.5 |
| Warlord | 12 | 1.5 | 3 |
| Overlord | 18 | 1.75 | 4 |

Renown: won 3, plus 1 for every actor it put down; fled from 2; escaped 1; cheated death 3. Cheating death is always
a rank up, unless it is already an Overlord: when 3 renown is not enough, its renown is raised to the next rank's
threshold. The names and both multiplier columns are parameters. The stat multiplier applies to every base parameter
of the enemy in the database, so a returning Captain Goblin with 200 max HP has 260, and starts the battle at 260.

## The return

When a troop is set up, each enemy in it whose kind has a living nemesis rolls for it: 35% for a rank 1 nemesis and 5%
more for each rank above, so 55% for an Overlord with the defaults (the cap, 75%, only binds if you raise those
numbers). The most renowned nemesis of a kind is the one that comes. One nemesis per
battle by default. A returning nemesis:

- is called by its own name in every window and in the battle log ("Yagimfang attacks!"),
- is announced by its full name in the opening messages ("Yagimfang, Bane of Aldren emerged!"),
- enters behind its plate: the battle waits until the plate has shown (150 frames by default; OK or a tap ends it),
- keeps a badge of five chevrons over its head, its rank filled in, so the player can tell it from the ordinary ones
  of its kind.

**How often, in numbers.** Measured on the rules in this file by playing whole 300-battle campaigns of a model game,
two seeds each, where a returning nemesis makes the party more likely to lose (the model is ours, not a real game):

| A game where the party | Cheat death % | A nemesis is made | Battles that open with one | Ranks reached |
| --- | --- | --- | --- | --- |
| loses 4%, runs 8% | 20 (default) | every 7.0 to 7.3 battles | 15.7% to 18.7% | up to 3 |
| loses 4%, runs 8% | 40 | every 6.3 to 7.5 battles | 24.3% to 28.0% | up to 5 |
| loses 12%, runs 15% | 20 (default) | every 3.2 to 3.7 battles | 46.7% to 47.3% | up to 5 |

So in a game the party usually wins, nemeses are mostly killed on their first return. Raise **Cheat death %** to 40 if
you want them to climb; lower **Return chance %** if they come back too often.

## Notetags (enemy note)

| Notetag | Effect |
| --- | --- |
| `<grudge>` | This enemy can become a nemesis. Needed only when **All enemies eligible** is off. |
| `<grudge: never>` | This enemy never becomes one (bosses, scripted fights). |
| `<grudge name: species>` | Keep the database name: "Kobold Shaman the Unburned". |
| `<grudge name: Grimfang>` | Every nemesis of this enemy is called Grimfang. |

## Plugin commands

| Command | Arguments | Effect |
| --- | --- | --- |
| Force a nemesis to return | Nemesis id, or an enemy | The next battle that contains its kind brings it back, whatever the chance. Battles without its kind, and battles while the suppress switch is ON, do not use it up. Leave both arguments at 0 to bring back the strongest living nemesis. |
| Make a troop member a nemesis | Troop member (1 = first) | In battle: a story beat names that enemy and remembers it from now on. |
| Raise a nemesis | Nemesis id (0 = strongest), Ranks | It climbs that many ranks at once (at most to the top rank), and its epithet is earned again for the new rank. |
| Slay a nemesis | Nemesis id (0 = strongest) | An event kills it outright (no cheat death). |
| Forget a nemesis | Nemesis id | It never returns and leaves the record. |
| Store counts in variables | Living, Slain, Highest rank, Strongest id | For events that react to the player's nemeses. |

## Parameters

| Parameter | Default | Notes |
| --- | --- | --- |
| All enemies eligible | Yes | No: only enemies with `<grudge>`. |
| Return chance % | 35 | At rank 1. |
| Return chance per rank % | 5 | |
| Return chance cap % | 75 | |
| Nemeses per battle | 1 | |
| Cheat death % | 20 | |
| Nemeses remembered | 12 | Past this many living nemeses, the least renowned fades from memory. |
| Scars kept per nemesis | 6 | |
| Rank names | Marked,Rival,Captain,Warlord,Overlord | |
| Stat multiplier per rank | 1,1.15,1.3,1.5,1.75 | |
| Reward multiplier per rank | 1.5,2,2.5,3,4 | |
| Suppress switch | none | While ON, no nemesis returns. |
| Plate hold (frames) | 150 | |
| Name typeface, Epithet typeface, Font folder | the bundled faces, `fonts/` | |
| Seed | 0 | 0 = a new seed for every new game. Any other number makes every playthrough draw the same. |

## Save data

One plain, versioned record on `$gameSystem` (`_grudge`), saved with the game. A save made before Grudge was installed
loads and simply starts with no nemeses. A battle test uses a fresh record that is never saved. Every draw comes from
the record's own seed and a counter saved with it, never from `Math.random`, so a reloaded save draws exactly what the
original would have.

## How it runs

- Nothing is written to the record during a battle: hits are tallied in memory and the record is written once, when
  the battle ends.
- The plate is one sprite, drawn once when the nemesis enters, freed when it leaves. The badge is one sprite drawn once.
  Neither allocates anything per frame.
- Each battler image is read once (to find where the figure's head is, so the badge sits on it rather than on empty
  image space) from a copy Grudge makes. Your image files and RPG Maker's image cache are never changed.
- Measured in the engine with the plate held on screen: **33** draw calls per frame and **0** texture uploads, inside
  the gate's budgets of 60 and 0.5. In the command phase, with the plate gone, the badge up and MZ's battle windows
  open, **34** draw calls. The two moments draw different MZ windows, so the pair is not a plate-against-badge
  comparison.

## Credits

Made by Core Systems Asset Factory. The code, the plate and badge drawings, and the text (the name syllables, epithets,
rank titles and every line a nemesis speaks) were written by AI. The two typefaces are third-party, under
the SIL Open Font Licence (see `LICENSE.txt`, section 10).


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
