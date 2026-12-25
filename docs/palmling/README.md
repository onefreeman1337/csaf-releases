# Palmling — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Palmling  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-palmling  
**Docs published:** 2026-12-25


---

# Palmling for RPG Maker MZ

A pocket pet your player carries through your game, raised from your own monsters. The pet lives on a drawn handheld device with three buttons that press, and the creature on its little screen is one of the enemies in your database, reduced to an LCD figure the first time it is needed. It hatches from an egg, gets hungry, makes a mess, sleeps, sulks, gets sick, plays three button games and grows. How well the player looks after it decides which of your monsters it grows into, using one note tag on the enemy.

Two files: `Palmling.js` (the one you configure) and `PalmlingCore.js` (the drawing, the screen and the care rules).

## Install

1. Copy `Palmling.js` and `PalmlingCore.js` into your project's `js/plugins` folder.
2. Open the Plugin Manager and add both, switched ON. Put PalmlingCore above Palmling: that is the recommended order, and the Plugin Manager shows a warning otherwise. The game itself runs in either order.

## Quick start

1. In an event, add the plugin command **Give egg** and pick the egg's enemy. The baby that hatches is tinted in that enemy's colour.
2. The egg hatches after a few minutes of play. The player opens the device from the **Pocket Pet** command in the main menu, by tapping the small device in the corner of the map, or from your own event with **Open device**.
3. With no tag, the baby grows up into the egg's enemy. To let the player's care decide, put `<Palmling Grows: 14, 15, 16>` in the egg enemy's **Note** box: great, good and poor care as a baby grow it into enemy 14, 15 or 16. Put a Grows tag on those enemies too and the care of the young pet decides its adult form.

## The device

| Button | Keyboard / pad | What it does |
| --- | --- | --- |
| A (left) | left, page up | moves to the next icon |
| B (middle) | OK | chooses the lit icon |
| C (right) | right, page down, cancel | goes back; on the home screen it closes the device |

On the two devices whose buttons run down the side (`slab` and `handmirror`), A is the top button and C the bottom one. Tap or click the three drawn buttons, or tap outside the device to close it. The device rises into the screen and sinks away when closed; the buttons press down when used.

The eight icons around the screen: **meal** (a meal or a snack), **light** (lights on or off), **play** (a button game), **medicine**, **clean**, **meter** (three pages that turn on their own every two seconds, or with B: hunger, mood, cleanliness and energy; discipline, then weight and age in care hours; stage and care mistakes), **scold** and **call** (lights up while the pet wants something; choosing it shows the meter).

## The pet's life

| Stage | Care minutes | What it looks like |
| --- | --- | --- |
| egg | 4 | a spotted egg that wobbles and cracks |
| baby | 60 | a small round creature drawn in code, in the colour of the egg's enemy; its shape, ears and markings vary from egg to egg |
| young | 240 | your monster, reduced to the screen: the egg's enemy, or the one its Grows tag gives for the baby's care |
| adult | for good | the young enemy, or the one its own Grows tag gives for the young pet's care |

**Needs.** Hunger drops one heart every 45 care minutes, mood one heart every 60. A mess appears 80 minutes after a meal. Energy runs down while awake; at 20 the pet falls asleep and wants the lights off, and it wakes when rested. Every 30 minutes there is an even chance of a whim: it calls for nothing in particular. Hunger, mood and whims only move while the pet is awake.

**Calls.** When the pet needs something it calls: the call icon lights up, and on the map the small device blinks and chirps. A call left unanswered for 15 care minutes is a care mistake, and another every 15 minutes it stays unanswered. A whim that is scolded teaches discipline; an ignored whim simply passes; scolding when there is no whim costs a mood heart. One mess is drawn on the screen but does not make it call; a second one does.

**Sickness.** A mess left for 120 minutes, an empty hunger meter for 90 minutes, or more than three snacks in a row makes the pet sick. Medicine cures it (twice for the first two causes).

**Growth.** Each growth is graded:

| Grade | When |
| --- | --- |
| great | no care mistakes in the stage, and discipline taught (25 as a baby, 50 later) |
| good | two care mistakes or fewer |
| poor | more than two |

Measured on 1,000 pets per kind of keeper, on two different seed ranges: a keeper who answers every call and scolds the whims grows a great young pet about half the time and a great adult 96 to 97 percent of the time; answering every call but never scolding grows good; answering late or never grows poor.

**Nothing dies.** The worst neglect makes the pet sick and sulky, and it grows into the form your tag names for poor care.

**The games.** Choosing play starts one of three button games, in turn: **guess** which way the pet will look (A or C), **catch** the falling food by moving with A and C, and **high or low** (is the next number higher, A, or lower, C). Five rounds; three or more is a win and lifts the pet's mood.

## Growth by note tags

Put these in the **Note** box of the enemy the pet is now (for a baby, the egg's enemy):

| Tag | What it does |
| --- | --- |
| `<Palmling Grows: 14, 15, 16>` | great, good and poor care grow into enemies 14, 15 and 16 |
| `<Palmling Grows: 14, 15>` | good care grows into 14, poor care into 15 |
| `<Palmling Picture: name>` | draws `img/pictures/name.png` instead of the enemy's battler (as drawn: the enemy's Hue is not applied to it) |
| `<Palmling Actor: 7>` | **Hand the pet over** as party adds actor 7 |
| `<Palmling Item: 12>` | **Hand the pet over** as item gives item 12 |
| `<Palmling Troop: 4>` | **Hand the pet over** as battle starts troop 4 |
| `<Palmling Faces: right>` | the battler is drawn facing right: the figure is mirrored, because the device treats every figure as facing left, as MZ's enemy battlers are drawn |

An enemy without a Grows tag keeps its form as it grows. A tag that names an enemy that does not exist is refused by name in the console (F8) and the pet keeps its form. The baby grows into its young form by the egg enemy's tag, and the young pet into its adult form by the young enemy's tag, so one egg enemy with tags on its three young forms gives a family of up to nine adults.

A Picture tag's file must be in `img/pictures`. A name that is not there stops the game with MZ's own "Failed to load" message, as any missing picture does. MZ's "Exclude unused files" option does not read note tags, so it can leave that picture out of a deployed game: check it is there after deploying.

## Screens

| Screen id | Name in the parameter | Look |
| --- | --- | --- |
| `colour` | Backlit colour | 16 colours on dark backlit glass (the default) |
| `pocket` | Pocket colour | 16 colours on pale glass |
| `segment` | Grey segment | grey one-ink segments |
| `green` | Green | green, three shades |
| `amber` | Amber | lit amber, three shades |
| `four` | Four-shade | four shades of grey |

The commands take the screen id (the first column).

The two colour screens suit painted battlers: in a blind read of ten stock battlers reduced to the colour screen, ten of ten were recognised. On the one-colour screens a painted battler keeps mostly its outline (two of ten recognised), so use those screens with a small picture you draw for the screen, through the `<Palmling Picture: name>` tag. The icons, the egg and the baby read on every screen. The enemy's Hue from the database is applied before the shrink, as MZ applies it in battle, so a growth line made of recoloured copies of one battler shows each form in its own colours. On the Backlit colour screen (dark glass) a dark monster is lifted: any part that would land on an ink the glass swallows is drawn in the nearest ink that reads against it, keeping its hue, so a crow, a shadow or a black knight shows as a lit shape with its lines as gaps.

## Devices

24 devices, each drawn in code with lit edges, a shadow and three buttons:

| Family | Devices |
| --- | --- |
| Pocket gadgets | `pebble`, `capsule`, `brick`, `clam`, `disc`, `slab` |
| Spell mirrors and compacts | `compact`, `handmirror`, `ornate`, `locket`, `tablet`, `shield` |
| Lanterns and snow globes | `lantern`, `globe`, `jar`, `birdcage`, `paper`, `shrine` |
| Crystal balls and pocket watches | `orb`, `watch`, `astrolabe`, `amulet`, `compass`, `moon` |

Every pet keeps its own device and screen, so six pets in the bag can be six different objects.

## Plugin parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Care clock | Play time | what makes time pass: **Real minutes** (the clock on the wall, including while the game is closed), **Play time** or **Steps** |
| Clock speed | 1 | care minutes per clock minute; 4 makes the pet's day four times faster |
| Steps per care minute | 20 | used only with the Steps clock |
| Away cap (care minutes) | 120 | Real minutes clock only: the most time that passes while the game is closed |
| Default device | pebble | the device a new egg comes in |
| Default screen | Backlit colour | the screen a new egg comes with |
| Menu command name | Pocket Pet | a main menu command that opens the pet while the party carries one; blank for none |
| Call icon on the map | ON | the small device in the map corner that blinks when the pet calls; tap it to open the device |
| Call chirp | Cursor3 | the sound when the pet calls; blank for silence |
| Common event on hatch | none | reserved when the carried egg hatches |
| Common event on growth | none | reserved when the carried pet grows |
| Stage variable | none | holds the carried pet's stage: 0 egg, 1 baby, 2 young, 3 adult; -1 when no pet is carried |
| Form variable | none | holds the carried pet's current enemy id; 0 when no pet is carried |
| Adult switch | none | ON while the carried pet is an adult; OFF otherwise, and when no pet is carried |

The three outputs follow the carried pet: they change when you select another slot, and they clear when the last pet is handed over or released. Read them before the hand over if an event needs the handed over pet's form.

While the game is closed (Real minutes clock), time passes up to the away cap, and nothing can go wrong in it: no care mistakes, no sickness, and hunger and mood never fall below one heart.

## Plugin commands

| Command | What it does |
| --- | --- |
| **Give egg** | Egg's enemy, Device (blank = default), Screen (blank = default). Puts a new egg in the bag, which holds six, and makes it the carried pet. An enemy that does not exist, or an unknown device or screen name, is refused by name in the console. |
| **Open device** | shows the carried pet's device; does nothing during a battle |
| **Carry slot** | Slot 1 to 6: which pet the player carries. The slots close up when a pet leaves the bag, so slot 3 can be a different pet afterwards. |
| **Change device or screen** | Device and Screen (blank = keep), for the carried pet |
| **Care action** | Action: meal, snack, clean, medicine, lights or scold, from an event (an inn that feeds the pet, a doctor) |
| **Read into variable** | Value: stage, form, hunger, mood, mess, discipline, weight, mistakes, age (in care minutes) or sick, into the Variable you pick |
| **Hand the pet over** | As: party, item, battle or release. A young or adult pet leaves the device as the actor, item or troop its enemy's tags name; release lets any pet go. Without the matching tag, with the actor already in the party, or with an egg or a baby, the command is refused by name and the pet stays. As battle the pet is fought: losing does not end the game, escaping is allowed, and either way it has left the device. Not during a battle. |

## Saves

The bag is stored in the save file with a version number, and an older save is brought up to date on load without losing anything. Pets keep their own random seed in the save, so a loaded game behaves exactly as it would have.

## Cost per frame

Measured in the real MZ runtime with the device open and a pet walking: **11** draw calls per frame, **0** windows drawn, and the screen texture updated four times a second (the LCD steps at 4 Hz). The care clock does its work once per care minute, not once per frame, and drawing a screen frame allocates nothing. Each device is drawn once per play session, the first time it is needed (a Give egg, the map after it, or opening the device), and kept: that first drawing is a brief pause, longest for the ornate devices.

## Compatibility

Palmling adds one scene of its own and extends five core methods by saved-original prototype extension, each calling the original: `Scene_Map.prototype.update`, `Scene_Map.prototype.createDisplayObjects`, `Scene_Map.prototype.isAnyButtonPressed`, `Window_MenuCommand.prototype.addOriginalCommands`, `Scene_Menu.prototype.createCommandWindow`, plus `DataManager.extractSaveContents` the same way. It has not been run together with the large plugin suites.

## What it does not do

- It does not draw new monster art: the young and adult pet are your battlers (or the picture you name), reduced to the screen. The baby is the one figure drawn by the plugin.
- In a side-view project it reads the enemy's side-view battler.
- The one-colour screens are made for small pictures you draw; a painted battler mostly keeps its outline there (see Screens).

## Credits and licence

An AI agent (Claude, by Anthropic) wrote all of the code, including the code that draws the devices, the screens, the icons, the egg and the baby. See `LICENSE.txt` for the terms of use.

Copyright (c) 2026 Core Systems Asset Factory.

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
