# Bulwark — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Bulwark  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-20


---

# Bulwark: Battle Barriers That Crack And Shatter for RPG Maker MZ

**Barriers you can see.** A shell of fire, ice, lightning, water, stone, wind, light, shadow or steel stands round the battler, takes
the damage, cracks as its pool runs down, and shatters when it breaks. v1.0.0.

Nothing to draw and nothing to set up: every shell is drawn by the plugin while the game runs. Start a battle in any project, choose
**Guard**, and a steel wall stands in front of the battler.

## What is in the box

| | |
| --- | --- |
| `js/plugins/Bulwark.js` | The shells, the battle rules, parameters and plugin commands. |
| `js/plugins/BulwarkCore.js` | The arithmetic: tags, formulas, pools, cracks. |
| `Demo/img/enemies/` | Seven painted enemy battlers to try it on. |
| `Readme_for_Users.md`, `LICENSE.txt` | This file and the licence. |

The demo battlers are yours to use in your own games, commercial ones included, under `LICENSE.txt`. The party and the hall in the store
pictures are not in this download: they stand for your own art.

## Install

1. Copy both `.js` files into your project's `js/plugins` folder and turn both on in the Plugin Manager. Either order works.
2. Make a state, for example **Barrier**, and write `<bulwark: 300>` in its Note.
3. Make a skill that adds the state. Call it **Frost Wall** and the barrier is a wall of ice.

Tested on RPG Maker MZ 1.10.0, the runtime the test suite runs. Earlier versions are untested.

## The tag

Write it in the Note of a **state**.

| In the Note | Does |
| --- | --- |
| `<bulwark: 300>` | Takes 300 damage, then shatters. The state ends with it. |
| `<bulwark: 40%>` | Takes 40 per cent of the wearer's max HP. |
| `<bulwark: a.mat * 4 + 50>` | A formula. `a` is the caster, `b` the wearer. |
| `<bulwark: ice wall 300>` | Material and form chosen by you, with a pool. |
| `<bulwark: ice wall>` | The look alone. The state does what it does; it just has a shell. |
| `<bulwark: none>` | Never a shell for this state. |

The words can be combined in any order: `<bulwark: 300 dark wards thick color #66ffcc magical>`. A word Bulwark cannot read is named in
the console (F12 in a playtest).

| Word | Does |
| --- | --- |
| `fire` `ice` `thunder` `water` `earth` `wind` `light` `dark` `steel` | The material |
| `sphere` `dome` `wall` `hex` `wards` `skin` | The form |
| `thin` `normal` `thick` | How heavy it looks. Without one, the size of the pool against the wearer's max HP decides. |
| `color #88ddff` | Your own colour |
| `physical` or `magical` | The pool takes only that kind of skill |
| `cracks 5` | For a barrier with no pool: five hits take it from whole to badly cracked. It stands until the state ends. |

Formulas can use `a` and `b` with `atk def mat mdf agi luk mhp hp mmp mp level`, `v[5]` for a game variable, numbers, `+ - * / %`, brackets,
and floor, ceil, round, min, max, abs. They are read as arithmetic and never run as a script.

### Forms

| Form | What it looks like |
| --- | --- |
| sphere | A ball closed all round the battler: half of it behind, half in front |
| dome | A bell on the ground, with the seal written on the floor |
| wall | A shield wall on the side of the enemy; in front view low and wide |
| hex | A lattice of six-sided cells |
| wards | A ring of small plaques that circles the battler. They are shot out one by one instead of cracking |
| skin | A coat that follows the outline of the battler, whatever its image is |

### Without words

If no word says it, the look comes from what is already in your database: the words in the **skill's name** (Flame Sphere, Glacier Wall,
Stone Dome), then those in the **state's name**, then the element of the skill, then an element the state protects from. A material without
a form gets the form that suits it: fire, water and wind a sphere, ice and steel a wall, lightning the lattice, stone and light a dome,
shadow the wards.

So one state called **Barrier** can serve nine barrier skills, and each of them raises its own. A tag in the Note of the **skill** or item
says it outright: `<bulwark: fire hex>`, or with its own pool, `<bulwark: wind wards 500>`.

**Every skill has its own seal,** a ring of signs on the shell. It is drawn from the skill's name and number, so it is
the same in every battle and different from that of the next skill. Wards carry one of the signs on each plaque instead, and a skin
carries none.

### States that need no tag

- A state named Barrier, Shield, Ward, Bulwark, Aegis, Protect or Shell gets a shell (the list is the parameter **Barrier words**).
- The **Guard** state gets a steel wall for the turn (the parameter **Shell for Guard**).
- The state tag of VisuStella's barrier states is recognised, and those states get a shell. Their pool is kept by that plugin, so add
  `<bulwark: cracks 5>` if the shell should crack. This reads the text of the tag; it has not been run with that plugin.

A name like Shield Break would get a shell too. Give such a state `<bulwark: none>`.

## The battle

- **The pool takes the damage first.** What it cannot take goes through to the HP (parameter **Damage past the pool**).
- **The shell shows what is left.** The cracks start on the side of the foe and run on as the pool goes down. Stone and steel lose
  plates as well. A ring of wards loses a plaque for each share of the pool.
- **When the pool is empty it shatters** and the state ends. Ice breaks into splinters, fire burns away upward, stone falls, shadow folds in.
- **Using the skill again** fills the pool.
- **Several barriers** stand inside each other. The one raised last is hit first.
- **A state that runs out** lets its shell fade. One that is taken away by a skill, or ends by damage, shatters.
- Barriers take HP damage and HP drain. They do not touch healing or MP damage, and poison goes past them.

When a barrier takes the whole blow, the battle log says so. When a part goes through, the log shows MZ's line for that part. What the
barrier took pops up as a number in its colour, and a thin bar over the HP gauge shows what is left of the pool.

### In the Note of a skill or an item

| Tag | Does |
| --- | --- |
| `<bulwark pierce>` | Goes past every barrier and leaves it whole. |
| `<bulwark shatter>` | When it hits, breaks the target's barriers first, then does its damage. Guard is not a barrier it can break. |
| `<bulwark: fire hex>` | The look of the barrier this skill raises. Add a number for its own pool. |

## Plugin commands

They work in a battle event. **Place** 1 is the first member of the party or the troop, 0 is everybody on that side.

| Command | Does |
| --- | --- |
| **Mend Barriers** | Gives pool back: a number, or a share such as `50%`. The cracks close. |
| **Shatter Barriers** | Breaks every barrier of a battler at once. |

## Parameters

| Parameter | Default | Does |
| --- | --- | --- |
| Shell for Guard | steel wall | Written as in a tag. Empty draws nothing. |
| Barrier words | barrier, shield, ward, bulwark, aegis, protect, shell, バリア, 盾, 結界 | A state with one of these in its name gets a shell without a tag. Empty turns that off. |
| Default material | light | Used when nothing else says one. |
| Default form | by material | Or one form for all. |
| Opacity (%) | 100 | 10 to 100. |
| Seals | ON | OFF draws the shells without their signs. |
| Shells over the party's faces | front view | In front view the party has no figures, so its shells stand over the faces. Also `always` or `never`. |
| Damage past the pool | through | `stopped`: the blow that breaks the barrier does no more. |
| Pool on the HP gauge | ON | The thin bar. |
| Battle log line | `%1's %2 took %3 damage!` | %1 the battler, %2 the state, %3 the damage. Empty leaves the log to MZ. |
| Sound when hit | none | A sound effect of your project. |
| Sound when broken | none | A sound effect of your project. |

## Scripts

| | |
| --- | --- |
| `Bulwark.left(battler)` | What its barriers can still take |
| `Bulwark.max(battler)` | What they could take when they were raised |
| `Bulwark.mend(battler, 100)` | Gives pool back; also `'50%'` |
| `Bulwark.shatter(battler)` | Breaks them all |

`battler` is for example `$gameParty.members()[0]` or `$gameTroop.members()[0]`.

## Good to know

- The shells fit the drawn part of any battler: actors from `img/sv_actors`, enemies of every size, in side view and in front view.
- A pool that outlives the battle (a state without Remove at Battle End) is kept in the save file as plain numbers.
- The smaller the battler, the fewer and larger the pieces, so a barrier stays readable on a small figure.
- The shells a battle can need are made ready while its screen is still black, so the first barrier does not stutter.
- With a barrier on every one of eight enemies and four party members, about 70 draw calls went into a frame, 29 of them MZ's own.
- Not included: barriers on the map, sounds, and barriers that stand in front of a whole party at once.

## Compatibility

Bulwark adds to MZ's own methods and replaces none. It works with turn based and Time Progress battles and was tested at 816 x 624 and at
1280 x 720. It has **not** been tested with VisuStella Battle Core or other plugins that draw battlers their own way, or with another
plugin that gives states a damage pool: use one of the two for the pool. Put Bulwark below plugins that change how damage is done.

## Credits and licence

Written by AI (code) and published by Core Systems Asset Factory. The demo battlers were generated with AI image tools. See
`LICENSE.txt`.

Credit is appreciated, never required: "Bulwark: Battle Barriers That Crack And Shatter, for RPG Maker MZ"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
