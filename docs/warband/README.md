# Warband — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Warband  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-20


---

# Warband: Auto Battler for RPG Maker MZ

**Your players recruit the actors and enemies of your own database, place them on a drawn board of hexes, and watch them
fight with their own skills.** Warband reads every unit, price and trait from what you already have. v1.0.0.

Use it as a side game in a tavern, as an arena, or for the battles of a whole game.

## What is in the box

| | |
| --- | --- |
| `js/plugins/WarbandCore.js` | The rules: the shop, the merges, the traits, the fight. |
| `js/plugins/WarbandArt.js` | The drawing: six boards, the cards, 52 marks, the effects. |
| `js/plugins/Warband.js` | The scene, the parameters and the plugin commands. |
| `Demo/img/enemies/` | Seven painted enemy battlers. |
| `Demo/img/sv_actors/` | Four side-view party sheets. |
| `Demo/img/faces/CSAF_Faces.png` | Eight portraits, for rivals. |
| `Readme_for_Users.md`, `LICENSE.txt` | This file and the licence. |

The demo art is yours to use in your own games, commercial ones included, under `LICENSE.txt`. The heroes, animals and cave
creatures in the store pictures are not in this download: they stand for your own cast.

## Install

1. Copy the three `.js` files into your project's `js/plugins` folder and turn all three on in the Plugin Manager. Any
   order works.
2. Put the plugin command **Start A Match** in an event.
3. Play.

It works with the database of a new project: its actors and enemies are units at once. No image files are needed.

Tested on RPG Maker MZ 1.10.0, the runtime the test suite runs. Earlier versions are untested.

## How a match goes

1. **Recruit.** Each round pays gold and deals five cards. A click buys one.
2. **Place.** The player drags units from the bench to the right half of the board, 4 columns of 5 hexes. Levels decide how
   many may stand there: 2 at level 1, 8 at level 7. With an empty board, **Fight!** places the
   strongest units itself.
3. **Pair up.** Three copies of a unit become one with two stars. Three of those make three stars. The dots on a card in the
   shop count the copies of it you already own; a card with a gold edge completes a star.
4. **Fight.** The fight runs by itself. Units walk, strike, charge and use their skill. The player can watch at speed 1, 2 or
   4, or skip to the end. A skipped fight ends as the watched one would have.
5. The side that lost takes away one heart. A side without hearts has lost the match.

### The numbers

| | |
| --- | --- |
| Gold each round | 5 in round 1, one more each round up to 9 from round 5 |
| Saved gold pays | 1 for every 10 held, up to 3 |
| Winning or losing in a row | 1 more gold from two, 2 more from four |
| New cards | 2 gold |
| A level | 5, 7, 9, 11, 13, 15 gold, and 2 less for each round you wait |
| Keep cards | Free. The cards that are left are there next round. When all five were bought, five new ones come. |
| Selling | The full price at one star. Above that, the price of all copies less 1 gold. |
| Copies in a match | 18, 15, 13, 11 and 9 of a unit of price 1 to 5 |
| Bench | 8 places. When it is full, the third copy of a pair can still be bought. |
| A long match | After round 30 the side with more hearts has won. With the same number the player has lost. |
| The last gold | A player who owns no unit cannot spend it on a level or new cards when none would be left for a unit. New cards always hold one such a player can pay. |

How often a price comes up in the shop:

| Level | On the board | Price 1 | Price 2 | Price 3 | Price 4 | Price 5 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2 | 100% | - | - | - | - |
| 2 | 3 | 72% | 28% | - | - | - |
| 3 | 4 | 50% | 33% | 17% | - | - |
| 4 | 5 | 36% | 33% | 24% | 7% | - |
| 5 | 6 | 25% | 30% | 29% | 14% | 2% |
| 6 | 7 | 17% | 25% | 31% | 21% | 6% |
| 7 | 8 | 11% | 19% | 30% | 27% | 13% |

When a match offers only a handful of units, such as a party of four, dearer ones come up earlier than in this table.

### Controls

| | Mouse or touch | Keys |
| --- | --- | --- |
| Buy | Click a card. With a finger, the first tap reads the card and the second buys it. | Arrows and OK |
| Place | Drag, or click the unit and then the hex; a second click on the unit lets go | OK to pick up, OK to put down |
| Sell | Drop the unit on the cards | Pick it up, go down to the cards, OK |
| Read a unit, card or trait | Point at it | Move the cursor to it |
| New cards, level up, fight | The buttons | Shift, Page Up, Page Down |
| During a fight | The buttons | OK changes the speed, Cancel skips to the end |
| Leave | Cancel (right click) | Cancel |

## What is read from your database

| On the board | Comes from |
| --- | --- |
| Who is a unit | Every actor with a class and every enemy with a battler image. Names that start with `--` are passed over. |
| Price 1 to 5 | How strong the unit is beside the other actors, or the other enemies. |
| HP, attack, magic, guard, speed | An actor's class at one level (parameter **Class Level Read**) with its parameter rates, or the enemy's parameters. |
| Skill | The costliest skill it knows that does something in a fight. Its damage formula is compared with a plain attack. |
| Reach | Weapons with the missile motion (bow, crossbow, gun) reach 4 hexes, units that live by magic 3, everyone else 1. |
| Traits | Its class or kind, its element, and one of six callings. |
| Picture | An actor's side-view battler, else the walking sprite. An enemy's battler image in its colour. The face, if there is one, is on the card. |

Actors are read as the save file has them: a name, a class, a weapon or a picture that an event changed counts.

A damage formula is worked out as arithmetic and never run as a script. One that needs a script counts as 1.8 plain
attacks. A unit has to charge before it uses its skill, so the skill lands 2.3 times as hard as its formula says, shared out
when it reaches several. The card shows the result. Skills hurt, drain, heal, add states and change parameters. Skills
that only damage or restore MP are passed over, because nobody has MP on the board. Of a state, the fight uses: cannot move, HP lost or
gained each turn, and changed attack, magic, defence, speed and hit rate.

## Traits

Two different units of one class, element, kind or calling give a bonus to everyone who carries that trait. More of them
give more. Copies of the same unit count once.

How many are needed depends on how many units of the match carry the trait: 2, 4 and 6 when there are six or more; 2 and 4
for four or five; 2 and 3 for three; 2 for two. A trait only one unit has gives nothing. In a skirmish the members of the party
are counted.

An element gets its bonus and mark from its name: *Fire* burns, *Ice* slows, *Thunder* jumps to more enemies, *Wind* dodges.
A class or kind gets the bonus of the parameter it is best at, and a mark from its name: a *Knight* a helm, a *Thief* a
dagger. A name Warband does not know gets a bonus
or a mark of its own, the same in every match. **Trait Changes** sets either by hand.

| Bonus | At each step | What it is |
| --- | --- | --- |
| `atk` | 20%, 45%, 80% | attack |
| `mat` | 25%, 55%, 95% | magic and skill power |
| `hp` | 20%, 45%, 80% | HP |
| `def` | 25, 60, 110 | armour, against blows and magic |
| `agi` | 15%, 35%, 60% | attack speed |
| `energy` | 20, 40, 60 | charge at the start of a fight |
| `drain` | 10%, 20%, 35% | of the damage they do comes back as HP |
| `burn` | 25%, 50%, 90% | of each attack again as burning |
| `chill` | 15%, 30%, 45% | slower for whoever they hit |
| `chain` | 1, 2, 3 | more enemies hit by every third attack |
| `shield` | 15%, 30%, 50% | of their HP as a shield at the start |
| `regen` | 1.5%, 3%, 5% | of their HP back every second |
| `crit` | 20%, 35%, 55% | critical hits |
| `dodge` | 12%, 22%, 35% | of the blows against them miss |
| `thorns` | 15%, 30%, 50% | of each blow goes back |

The six callings are Bulwark (HP), Striker (critical hits), Mystic (magic), Swift (dodging), Mender (HP every second) and Hexer
(slows).

## Big databases

Three copies of one unit are hard to find among two hundred. So a match uses 36 units, chosen anew each time: some of every
price, and rather several of one class or kind than one of each. The members of the party and recruits added by command come
first, for up to half of the places. The rival shops from the same 36; in a match that limits whom the player can recruit, the rival
still chooses from everyone. The parameter **Units In A Match** sets another number,
or 0 for everybody. A database with 36 units or fewer is always used whole.

## Notetags

For actors and enemies. All optional.

| Tag | Does |
| --- | --- |
| `<warband: no>` | An actor is never in a match. An enemy is never in the shop; a troop can still bring it. |
| `<warband: yes>` | This enemy can be recruited although **Recruit Enemies** is off. |
| `<warband cost: 3>` | The price, 1 to 5. |
| `<warband skill: 12>` | The skill it charges, by ID. |
| `<warband kin: Beast>` | Its kind. An actor has their class otherwise. |
| `<warband element: Fire>` | Its element, by the name in the Types tab. |
| `<warband calling: Swift>` | One of the six callings. |
| `<warband range: 4>` | How many hexes it reaches, 1 to 5. |
| `<warband energy: 60>` | How much it must charge before its skill, 20 to 200. |
| `<warband level: 50>` | Reads this actor's class at another level. |
| `<warband star: 2>` | This enemy has that many stars when a troop brings it. |

## Rivals

Each entry of the **Rivals** parameter is a person: name, face, an opening line, and their line-ups.

- **Line-ups are troops.** Build them in the Troops tab: every member stands on the hex nearest to where you put it. The
  first troop is brought in round 1, the second in round 2, and so on.
- **After the last troop**, or without any, the rival plays by the player's rules: the same gold, the same shop, the same
  number of copies, from a pool of their own.
- **Difficulty** decides how well they choose. Easy also pays them 1 gold less each round, hard 1 more.

## Plugin commands

| Command | Does |
| --- | --- |
| **Start A Match** | A whole match. Choose the rival, the difficulty, who can be recruited (everyone, the party, actors only, or only those added by command, which is everyone while nobody has been added), hearts, board, a switch for the win, variables for rounds won and hearts left, and a seed. |
| **Party Skirmish** | One fight without a shop: the party against one of your troops. Up to eight members take part. Stars come from their levels. |
| **Add Or Remove A Recruit** | Changes who the shop may offer, in this save file. |

The switch is ON after a win and OFF after a loss or when the player leaves. With a **seed** other than 0, the same match is
dealt every time.

## Parameters

| Parameter | Default | Does |
| --- | --- | --- |
| Board | walnut | walnut, marble, slate, jade, ember or dune. A command can choose another. |
| Recruit Enemies | ON | OFF: only enemies with `<warband: yes>`. |
| Units In A Match | 36 | 15 to 60, or 0 for all of them. See **Big databases**. |
| Hearts | 5 | 1 to 10. A command can give another number. |
| Longest Fight (seconds) | 30 | After this everyone loses HP, faster and faster, until one side falls. |
| Class Level Read | 30 | Every actor is measured at this level, so a level 1 friend and a level 50 hero share a board. |
| First Fight Speed | 1 | 1, 2 or 4. The choice of the player is remembered. |
| Rivals | none | See above. |
| Trait Changes | none | Another bonus, mark or colour for a trait. |
| Kind For Enemies | Monster | The kind of enemies without a `kin` tag. |
| Match Music, Match Music Volume | none, 80 | Empty: the music that plays goes on. After the match the music from before it plays again. |
| Title Font | empty | A font name or a list. Empty: a heavy font from the player's system. No font ships. |
| Words, Bonus Words | English | Every word the player reads. |

## Scripts

| | |
| --- | --- |
| `Warband.last` | `{ won, rounds, hearts, round }` of the last match |
| `Warband.stats()` | `{ played, won, streak, best }` in this save file. Skirmishes count too, and a match the player leaves is a lost one. |
| `Warband.refresh()` | Reads the database again after a script changed it |

## Good to know

- A match starts from the map, not from inside a battle. The event waits and goes on after it, with the switch set.
- A match cannot be saved half way. The save file holds one small record: matches, streak, speed, recruits.
- Nobody in the party is changed by a match. It uses no HP, no items and no experience.
- The scene draws its own boards, cards, buttons and marks. No MZ window is on the screen.
- Sounds are the ones of your System tab: cursor, shop, damage, collapse.
- If an image file is missing, that unit is a plain plate and the console (F12) names it.
- Not included: online play, items for units, and a way to change the six callings beyond their names.

## Compatibility

Warband changes no engine method. It adds one scene, `Scene_Warband`, three plugin commands and one record in
`$gameSystem`, so it does not touch your battle system, and plugins that change battles do not touch it. It scales to your
screen size.

## Credits and licence

Written by AI (code and drawing logic) and published by Core Systems Asset Factory. The demo battlers, party sheets and
faces were generated with AI image tools. See `LICENSE.txt`.

Credit is appreciated, never required: "Warband: Auto Battler, for RPG Maker MZ"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
