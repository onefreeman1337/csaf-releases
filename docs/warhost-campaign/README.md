# Warhost Campaign — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Warhost Campaign  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-11-30


---

# Warhost Campaign v1.0 for RPG Maker MZ

By Core Systems Asset Factory (https://csaf.itch.io).

Three war scenes for RPG Maker MZ in one download, 8 plugin files: a siege against a fortress the plugin draws, a war camp
where your regiments muster under their banners, and a campaign map where banner tokens march between strongholds and
each meeting is fought. A meeting at the walls opens Warhost Siege on screen. A meeting in the open opens a field battle
on screen only if you also have **Warhost 1.1, a separate plugin that is not in this download**; without it, it is fought
off screen by the rules in the included `WarhostCore.js` and the map shows the outcome. Every soldier, banner, wall, tent
and map is drawn by the plugins in code: no image files.

| Part | What it does in your game | Files |
| --- | --- | --- |
| **Warhost Siege** | A **curtain wall with towers and a gate**, painted from a seed. One host storms it with **ladders, a battering ram or a siege tower**; the other holds it by **pushing the ladders down, pouring oil at the gate or shooting fire arrows** at the tower. Then the siege plays out soldier by soldier, a war record closes it, and the survivors go back into your variables. Your army can attack or defend. | `WarhostSiegeCore.js` + `WarhostSiege.js` |
| **Warhost Muster** | A **war camp**: each regiment has its own tent and banner, the recruits wait at a table, and every man you send walks from the table to his banner. The player chooses who **marches** and who **stays in camp** and sets the **order of battle** on a drawn map of the field. Breaking camp writes every regiment's soldiers to its own variable. | `WarhostMusterCore.js` + `WarhostMuster.js` |
| **Warhost March** | A **campaign map**: the land (coast, hills, woods, rivers), the roads, every castle, town, fort and village, and the ground each side holds, washed in its banner's colour. Your host and every enemy host is a banner token. Each day you march one road, then the enemy marches. When two hosts meet at walls, Warhost Siege opens; in the open, Warhost 1.1 opens if you have it, else the battle is fought off screen. | `WarhostMarchCore.js` + `WarhostMarch.js` |

All three use **`WarhostCore.js` and `WarhostDraw.js`**, the soldiers' rules and the soldier painter. This download carries
them once; they are byte for byte the files Warhost 1.1 ships, so if you own Warhost, install them once. Every part works on
its own.

## Install

1. Copy every file in this download's `js/plugins/` folder into your project's `js/plugins/` folder.
2. Open the Plugin Manager, add an entry for each file and turn it ON. Any order works (each file finds the others when its
   scene first opens); this order reads best: WarhostCore, WarhostDraw, WarhostSiegeCore, WarhostSiege, WarhostMusterCore,
   WarhostMuster, WarhostMarchCore, WarhostMarch.
3. Call the commands from any event: **Warhost Muster > Open War Camp**, **Warhost March > Open the Campaign Map**,
   **Warhost Siege > Start Siege**. Each event waits while its scene is on screen.
4. To carry soldiers between the three, give each regiment a **variable** (the variable must exist in your database). The
   camp writes it, the map and the siege read it and write the survivors back.

Every part's full guide (commands, arguments, parameters, script calls, limits) is in the `Guides/` folder:
`Guides/Warhost_Siege.md`, `Guides/Warhost_Muster.md`, `Guides/Warhost_March.md`. They are the parts' own guides,
unchanged: where a guide says "this download" or "the four files", it means that part's own single download (its two
files plus the two shared ones). This volume carries all three parts, and this Readme and `LICENSE.txt` cover all of it.

## Using the three together

Measured in the engine with all 8 files ON, in a blank RPG Maker MZ project, every parameter at its default, the commands
run from MZ's own map interpreter:

- **One campaign, all three parts.** The war camp opened with four regiments on variables; three recruits were sent to the
  first with the keyboard; breaking camp wrote every regiment's variable. The campaign map opened with **"Your army" left
  at its default (auto)**, and its host was the army that marched out of the camp, regiment for regiment. The host marched
  on a fort held by an enemy host and a garrison, and the meeting opened **Warhost Siege** with that army. The siege was
  played to its war record; the map took back exactly the survivors it recorded and wrote them to the same variables. A
  meeting in the open was fought off screen (see below). Back in camp, every regiment stood at its survivors and no
  soldier had been made anywhere. (The store images come from a second run of the same kind, with six regiments.)
- **Plugin order does not change it:** in the order above, in reverse order and in a shuffled order, the camp marches out
  its army, the map's host is that army, and the meeting at the walls opens the siege with it.
- **Turn a part off and the others still work, as each guide says.** Without Warhost Siege, a meeting at the walls is
  fought off screen as a battle in the open, the defenders at half again their strength. Without Warhost Muster, the
  map's host is the command's own regiments. Without Warhost March, the camp's **March Out to Battle** opens the siege
  with the mustered army when its "Battle" argument is set to **siege**. Its default is a field battle, which needs
  Warhost 1.1: without it nothing opens and the console says why, as Muster's guide states.
- **Field battles on screen need Warhost 1.1**, which is a separate product and is **not in this download**
  (https://csaf.itch.io/warhost). Without it, every meeting in the open is fought off screen by the rules in the included
  `WarhostCore.js`, a little each frame so the game never stalls, and the map shows the outcome. With Warhost 1.1 added beside the 8 files,
  the meeting in the open opened Warhost 1.1's own battle with the camp's army.
- **The save file:** only the parts' own records are saved, kept under their own names. With every file removed, a save
  made after the campaign loads, the map runs, and your variables keep their values.
- **No RPG Maker method is changed.** The 8 files add three scenes and their commands; none replaces or patches anything
  in MZ's own code, and no two files define the same name.
- **Frame cost of the heaviest map:** 16 strongholds, 8 marching hosts, the player marching every turn and every meeting
  fought off screen, with Warhost Siege's rules fighting the sieges: over the measured frames our in-engine performance
  check counted about **3** draw calls a frame (its budget is 60) and no MZ window drawn.

## Compatibility

- RPG Maker MZ. Tested on the MZ 1.10.0 runtime only, with its default 816 x 624 screen; other screen sizes are not
  supported in this version.
- Tested with only these plugins loaded (and Warhost 1.1). Each part adds its own scene and patches no MZ method; no other
  plugin has been tested with them.
- No part ships an image, a font or a sound file. Every drawing is built in code when its scene opens. The sounds the
  parts play are named from MZ's own RTP.
- The type is set in the first of Palatino Linotype, Book Antiqua, Palatino and Georgia that the player's system has,
  else its serif font; the store images were taken where Palatino Linotype exists. A system without these shows another
  serif.
- All three scenes take the keyboard and the mouse, as each guide describes.

## Versions

Warhost Siege 1.0.0, Warhost Muster 1.0.0, Warhost March 1.0.0, with WarhostCore.js and WarhostDraw.js as in Warhost 1.1.

- **1.0**: first release.

## Already own the MZ Plugin Library?

All three parts are also inside the MZ Plugin Library (https://csaf.itch.io/mz-plugin-library), byte for byte the same
files. If you own the Library, you already have Warhost Campaign. The Library also carries Warhost 1.1, the open-field
battle this download does not include.

## Licence

See `LICENSE.txt`. This product was made with AI tools: the code was produced with AI assistance, everything it draws in
your game is drawn by that AI-written code, and the store images were made with AI tools too.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
