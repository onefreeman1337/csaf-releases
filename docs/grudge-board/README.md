# Grudge Board: the rival board of every nemesis, for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Grudge Board: the rival board of every nemesis, for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-05


---

# GRUDGE BOARD

**The rival board of every nemesis, for RPG Maker MZ.** v1.0.0. Part 3 of the Grudge volume.

Grudge Memory (part 1) remembers the enemy that beat the party, outlasted its escape or got away, gives it a name, an
epithet and a rank, and brings it back. Grudge Board shows all of them at once, on a war board of its own: one row per
rank with the highest at the top, every nemesis on a pinned card cut from its own battler art, red strings from each to
the nemesis it answers to, and the slain struck through. Pick a card and the panel tells its story.

## What you need

**Grudge Memory 1.0.0** (`Grudge.js` and `GrudgeCore.js`), enabled. The board shows Memory's record and keeps none of
its own. Without Memory, the board writes one warning to the console, its menu command does not appear, and if it is
opened anyway it says that Grudge Memory is not enabled.

**Grudge Marks 1.0.0** (part 2) is optional. With it, every portrait on the board wears that nemesis's healed scars and
the colours Marks gives its rank, as it will in its next fight. Without it, the portraits are the battlers as you drew them.

## What is in the box

| File | What it is |
| --- | --- |
| `js/plugins/GrudgeBoardCore.js` | The board's rules: the rows, who answers to whom, the layout, the cursor, the portrait crop, the history lines. No engine code. |
| `js/plugins/GrudgeBoard.js` | The scene that draws the board, the menu command, the parameters and the plugin command. |
| `LICENSE.txt` | The licence. |
| `Readme_for_Users.md` | This file. |

The battlers in the store images (CSAF's own ogre, golem, armour, scarab, ooze, wraith, pale ghoul and two kobolds)
are demo art made for the pictures. They are not in the package. The board cuts its portraits from the battler
images your project already has.

## Install

1. Copy the two `.js` files into your project's `js/plugins` folder.
2. Enable both in the Plugin Manager, with Grudge Memory. The Grudge files can go in any order: each one finds the
   others the first time it needs them.

That is all. The main menu now has a **Nemeses** command.

## The board

**The rows.** One row per rank, named with Memory's rank names (Marked, Rival, Captain, Warlord, Overlord by default),
the highest at the top. A rank nobody holds yet shows an empty seat. While nobody is remembered at all, the board says
so, and the panel shows how a nemesis rises: each rank and the renown it takes, from Memory's own settings.

**The cards.** Every nemesis is on a pinned card with its name (an enemy that Grudge Memory leaves under its species
name, such as a Kobold Shaman, shows that name, set smaller when it is long). The portrait is cut from its own battler image, in that
enemy's hue: for a tall figure, the top of it, where the head is (a spear or a horn above the head does not count); for
a squat one, the whole creature. The panel shows the whole figure. In a side view battle system the board uses the side
view battler.

**The slain.** A slain nemesis stays on the board, greyed and struck through in red, after the living ones of its rank.
**Show the slain** off leaves them out. A nemesis that Memory let fade, or that was forgotten with Memory's Forget
command, is not on the board.

**The strings.** Each living nemesis answers to a living one of a higher rank: one of its own kind first, then one born
in the same place, then the nearest rank above, then the most renowned. A red string runs from each card to the card it
answers to. Select a card and its strings light up, up to the top of its chain and down to the ones it commands. A
string never runs behind another card: when it has a row to cross, it goes through the gap between two cards.

**The panel.** For the selected nemesis: its rank, its portrait, its name and epithet, its renown and how far it is from
the next rank, and four facts:

| Fact | What it says |
| --- | --- |
| Returns | The chance it comes back in a battle where it can, as Grudge Memory rolls it. "never" once it is slain. |
| Answers to | The nemesis above it on the strings, or "no one". |
| Commands | How many answer to it. |
| Scars | How many hits it lived through that Memory kept, and their kinds. |

Under them is its story, newest first, as many lines as fit. Its epithet comes from its whole record, so the deed
behind a title such as "Bane of Gale" can be older than the lines that fit. The story says where it was slain, where it beat the party and whom it put
down, where it watched the party run, where it got away, where it was left for dead and walked away, and the blows it
lived through.

## Controls

| Input | Effect |
| --- | --- |
| Arrow keys | Move to the next card left, right, above or below. |
| Click or tap a card | Select it. |
| Mouse wheel | Scroll the board, when it scrolls. |
| Cancel, Escape, right click, or the drawn close mark | Leave the board. |

When more nemeses are remembered than the board can hold at its smallest card size, it scrolls to keep the selected card
in view, and the cards slide under the board's frame.

## Plugin command

| Command | Effect |
| --- | --- |
| Open the rival board | Shows the board, from an event: a war table, a wanted wall, a spy's report. |

## Parameters

| Parameter | Default | Notes |
| --- | --- | --- |
| Menu command | Add it | Adds the board to the main menu. |
| Menu command name | Nemeses | |
| Menu command switch | 0 | The command shows only while this switch is ON. 0 = always. |
| Show the slain | Show them | Living only leaves the slain off the board. |
| Board title | The Grudge | |
| Board subtitle | Every enemy that remembers you | |

## Fonts

The board uses Grudge Memory's two typefaces (`fonts/Grudge-Name.woff2` and `fonts/Grudge-Epithet.woff2`, which ship
with Memory). Without them it falls back to Georgia or another serif, and nothing breaks.

## Compatibility

Grudge Board extends two methods by keeping the original and calling it, and replaces none:
`Window_MenuCommand.prototype.addOriginalCommands` (to add its command) and `Scene_Menu.prototype.createCommandWindow`
(to give the command its handler). The board is a scene of its own, `Scene_GrudgeBoard`, and draws everything itself:
it uses no windows and no touch buttons. It was tested with MZ's stock menu only.

## Save data

Nothing of its own. The board reads Grudge Memory's record (`$gameSystem._grudge`). With Grudge Marks enabled, opening
the board gives each scar its place in that record, the same field Marks writes in battle, so a scar is drawn in the same
spot on the board and in the fight.

## How it runs

- The board is drawn once when it opens. Each battler image is read once, from a copy; your image files and RPG Maker's
  image cache are never changed.
- Choosing a card redraws the strings and the panel, once. Measured in the engine: 120 frames with no input redraw
  nothing.
- Every image the board drew is freed when it closes.

## Credits

Made by Core Systems Asset Factory. The code was written by AI, and so are the history lines the board prints. Everything
the board shows is drawn by that code from your own project's battlers and Grudge Memory's record. No image or sound
file ships with it.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
