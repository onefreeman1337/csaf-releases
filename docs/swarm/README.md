# Swarm — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Swarm  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-20


---

# Swarm: One Enemy As A Horde for RPG Maker MZ

**One enemy of your database, drawn as 2 to 60 copies of its own battler image.** The horde stands in formation, copies
fall as its HP falls, and the fewer are left, the less hard it hits. v1.0.0.

Write `<swarm: 24>` in the Note of an enemy and start a battle. No image files are needed.

## What is in the box

| | |
| --- | --- |
| `js/plugins/Swarm.js` | The horde: drawing, battle rules, parameters, plugin commands. |
| `js/plugins/SwarmCore.js` | The arithmetic: formations, head counts, formulas. |
| `Demo/img/enemies/` | Seven painted enemy battlers to try it on. |
| `Readme_for_Users.md`, `LICENSE.txt` | This file and the licence. |

The demo battlers are yours to use in your own games, commercial ones included, under `LICENSE.txt`. The rats, bats,
skeletons and the other small pixel creatures in the store pictures, the party and the hall are not in this download: they stand for
your own art.

## Install

1. Copy both `.js` files into your project's `js/plugins` folder and turn both on in the Plugin Manager. Either order works.
2. Write `<swarm: 24>` in the Note of an enemy.
3. Start a battle with it. A troop with **one** of that enemy is the whole horde.

Tested on RPG Maker MZ 1.10.0, the runtime the test suite runs. Earlier versions are untested.

## The tag

| In the Note of an enemy | Does |
| --- | --- |
| `<swarm: 24>` | 24 copies in the default formation. 2 to 60 are possible. |
| `<swarm: 24 ranks>` | In a formation. |
| `<swarm: 40 pack size 60>` | Drawn at 60 per cent of the battler image, 10 to 150. Without `size`, Swarm finds one that fits the screen. |
| `<swarm: 30 ranks reserve 10>` | 10 of the 30 wait behind the others and step into the gaps. |
| `<swarm: 24 each>` | The HP, EXP and gold in the database are for **one** copy. The horde has 24 times as much. |
| `<swarm: 24 fall scatter>` | How the copies go down. |

The words can be combined in any order: `<swarm: 30 ranks reserve 10 each fall scatter>`. A word Swarm does not know is named in
the console (F12 in a playtest).

### Formations

| Word | What it looks like |
| --- | --- |
| `pack` | A loose crowd on the ground |
| `ranks` | Drilled rows |
| `wedge` | An arrowhead, its point toward the party |
| `line` | One wide front, two deep |
| `column` | A file three abreast that goes back into the distance |
| `cloud` | A flock in the air (flies) |
| `swirl` | A funnel in the air that keeps turning (flies) |
| `ring` | All round the party; in front view they close in from both sides |

Side view and front view have their own version of each. In side view every copy faces the party the way your battler image
does; in front view about half of them are mirrored. Back rows are smaller and take on the colours of your battleback.

### Falls

| Word | What happens |
| --- | --- |
| `topple` | They tip over and lie there |
| `scatter` | They are thrown and tumble |
| `collapse` | They dissolve one by one, like the collapse of MZ |

Flying copies drop out of the air, whatever the word, unless it is `collapse`.

## The battle

The horde is **one enemy with one HP bar**. With 24 copies each stands for a 24th of its HP, and a copy falls the moment its share
is gone. Where they fall depends on the skill:

- A skill on **one enemy** fells the copies round the place it lands.
- A skill on **all enemies** cuts a lane through the whole body.

After a loss the copies left close ranks. With a reserve, the ones behind walk into the gaps first. When the horde is healed, copies
come back in.

**Strength.** With one copy left, a horde does 40 per cent of its damage; with the front full it does all of it, and in between it
runs evenly: 12 of 24 do 69 per cent. The parameter **Strength of the last copy** sets the 40. Copies in reserve cannot reach, so a horde
keeps its whole strength until the reserve is used up. Healing done by the horde is not changed.

### Battle tags

All optional, in the Note of the same enemy.

| Tag | Does |
| --- | --- |
| `<swarm area: 150>` | Skills that hit all enemies do 150 per cent to it. 0 to 1000. |
| `<swarm single: 2>` | Damage from a skill on one target fells at most 2 copies with each hit. Off when that many or fewer are left. A state that knocks out at once is not damage: give the enemy a State Resist for it. |
| `<swarm attack: 0.5 + 0.5 * front / most>` | Its damage as a multiple, in place of the Strength parameter. |
| `<swarm hits: ceil(count / 8)>` | How many hits its one-target attacks make, up to 12. The extra ones pick random targets. |

In both formulas `count` is the number of copies left, `front` those that can reach (not the reserve) and `most` how many fit at the
front. You can use `+ - * / %`, brackets, comparisons, `count < 5 ? 1 : 3`, and floor, ceil, round, min, max, abs. Formulas are read as
arithmetic and never run as a script. One that cannot be read is named in the console, and the default rule is used.

### In the Note of a skill or an item

| Tag | Does |
| --- | --- |
| `<swarm call: 8>` | 8 copies come back to a horde it is used on, with their share of HP, up to the number it started with. |

## Plugin commands

They work in a battle event. **Enemy** is the place in the troop: 1 is the first one.

| Command | Does |
| --- | --- |
| **Make Swarm** | Turns an enemy into a horde, or changes the horde it is. Write what you would write after "swarm:", for example `24 ranks size 60`. Battle tags stay. |
| **Add Copies** | Copies come back, as with the call tag. |
| **Set Formation** | The horde walks into another formation. |

## Parameters

| Parameter | Default | Does |
| --- | --- | --- |
| Default formation | pack | Used when a tag names none. |
| Default fall | topple | Used when a tag names none. |
| Fallen copies | fade | fade: they vanish after a moment. stay: they lie there until the battle ends. |
| Close ranks | ON | OFF leaves the gaps. `ring` and `swirl` always keep them. |
| Idle motion (%) | 100 | How much the copies move while they wait, 0 to 300. |
| Distance shade (%) | 70 | How far the back rows take on the colour of the battleback. |
| Ground shadows | ON | A soft shadow under every copy. |
| Strength of the last copy (%) | 40 | See **Strength**. 100 turns the rule off. |
| Count after the name | `x%1` | Put after the enemy's name and a space; %1 is the number left. Empty adds nothing. |

## Scripts

| | |
| --- | --- |
| `Swarm.count(enemy)` | Copies left; 1 for an ordinary enemy |
| `Swarm.isSwarm(enemy)` | true or false |
| `Swarm.add(enemy, 6)` | Copies come back |
| `Swarm.setFormation(enemy, 'ring')` | Another formation |
| `Swarm.make(enemy, '24 ranks')` | Makes a horde |

`enemy` is a battler, for example `$gameTroop.members()[0]`.

## Good to know

- Any battler image works. In side view MZ takes it from `img/sv_enemies`, in front view from `img/enemies`.
- In side view a horde stays on its own side of the party, and it is moved in from the screen edges. A large one needs room: give it
  the middle of its half in the troop editor.
- All copies share one image, so the screen needs few draw calls: three hordes with 150 copies and the battle round them took
  16 draw calls in our test, and under 40 with the windows of MZ open.
- Enemy Transform works both ways: into a horde, out of one, or into another. As always in MZ the HP number stays: an enemy with
  600 HP that becomes a horde of 24 with 2400 HP stands there as 6. Recover All in the same event fills it up.
- Nothing is written into save files. A horde is read from the Note each time.
- States, buffs and turns are those of one enemy. Two hordes in a troop are two enemies, and MZ's limit of eight enemies in a troop stays.
- Not included: animated battlers (the copies move, the image does not), hordes on the map, and armies for the party.

## Compatibility

Swarm adds to MZ's own methods and replaces none. It works with turn based and Time Progress battles, with skill animations of
both kinds, and was tested at 816 x 624 and at 1280 x 720. It has **not** been tested with VisuStella Battle Core or other plugins that draw battlers their own way. If
one replaces how enemy sprites are drawn or how they collapse, put Swarm below it and try one battle first.

## Credits and licence

Written by AI (code) and published by Core Systems Asset Factory. The demo battlers were generated with AI image tools. See
`LICENSE.txt`.

Credit is appreciated, never required: "Swarm: One Enemy As A Horde, for RPG Maker MZ"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
