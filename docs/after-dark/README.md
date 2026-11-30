# After Dark — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** After Dark  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-11-30


---

# After Dark v1.0.0 for RPG Maker MZ

Three tension scenes for horror games, built from your own project: a bomb with a defusal manual written to match it, a security office where your own maps play on the monitors and your own monsters creep toward the doors, and survival-horror item examination that turns any item of your database in 3D until the clue appears.

- **Tripwire**: bomb defusal. Every bomb is generated from a seed (a casing, a serial number, batteries, labelled lamps and 3 to 6 modules), and every manual edition is generated from its own seed. Before a bomb is shown, the plugin's own reader defuses it from that manual with no strikes.
- **Graveyard Shift**: a night in a security office, 12 AM to 6 AM. Two doors, two hall lights, a bank of cameras that show your own maps, hunters that are the enemies of your database, and one power meter for all of it.
- **Loupe**: examine an item, a weapon or an armour as a 3D object the plugin builds from its own database entry. Turn it, zoom in, and take the clue hidden on one face.

No image files ship with it. Every bomb, manual page, office, door, monitor, object and letter on screen is drawn by the plugins. The cast is yours: your maps on the cameras, your enemies in the halls, your items under the loupe.

## Install

1. Copy the ten files in `js/plugins` into your project's `js/plugins` folder. You can install only the scenes you want: `AfterDarkCore.js` is always needed, then each scene is three files (Tripwire: `Tripwire.js`, `TripwireCore.js`, `TripwireDraw.js`; Graveyard Shift: `GraveyardShift.js`, `GraveyardShiftCore.js`, `GraveyardShiftDraw.js`; Loupe: `Loupe.js`, `LoupeCore.js`, `LoupeDraw.js`).
2. In the Plugin Manager, add `AfterDarkCore` first, then each scene's files. If the order is wrong, each scene finds its other files when it is first used, so it still runs.
3. From any event, use a plugin command: **Tripwire: Defuse**, **Graveyard Shift: Start a night** or **Loupe: Examine**.

## Compatibility

- RPG Maker MZ 1.x. Tested in the MZ 1.10.0 runtime, headless.
- Each scene is its own scene, pushed by its plugin command and popped when it ends. After Dark extends no engine function and replaces none, so it sits beside VisuStella MZ Core Engine and the stock scripts without touching them.
- Sound effects are names from your own `audio/se` folder (and one `audio/bgs` name for the office), set in each scene's parameters; the defaults are stock MZ names.
- Loupe draws with one WebGL shader (MZ always renders with WebGL).

## Tripwire: bomb defusal

**Plugin command: Tripwire: Defuse.** Difficulty 1 to 4, a time limit (0 = the difficulty's), strikes allowed, casing (random, case, crate, drum, sigil), bomb seed, manual edition, manual (complete or found pages only), demo.

| Difficulty | Modules | Clock |
| --- | --- | --- |
| 1 | 3 | 5:00 |
| 2 | 4 | 4:30 |
| 3 | 5 | 4:00 |
| 4 | 6 | 3:00 |

- **The modules.** Wires (cut exactly one), the button (tap it, or hold it and release when the clock shows the digit its strip colour names), the dial (match the lamp rows, turn, press SET), signal lamps (a sequence that grows by one each stage; answer each flash with the lamp the table gives) and a maze (lead the light to the triangle; the walls are only in the manual). Every bomb carries wires.
- **The manual** opens with Tab (or Q, W, or the MANUAL tab) and the clock keeps running. Eight pages as four open spreads: the cover and how to read the bomb, the wire rules for 3 and 4 wires, for 5 and 6 wires, the button, the dial's lamp rows, the signal tables, six mazes, and notes. Every rule is printed as a sentence, in order; the first rule that applies is the one to follow.
- **Strikes.** A mistake is a strike and every strike runs the clock a quarter faster. The strike that reaches the limit sets it off, and so does the clock reaching 0:00.
- **Every bomb can be defused by reading.** The reader that certifies it reads only what a player can see: the serial number, the batteries, the lit lamps and the modules.
- **An edition across your game.** Name an edition (for example `field`) to use one manual everywhere. With "found pages only", the manual holds only the pages the player has found; the rest are drawn torn out. Give a page with **Tripwire: Give manual page** (an edition and a page 1 to 8) from a chest, a desk or a corpse, or all eight with **Give every manual page**.
- **Controls.** Arrow keys move between the parts; OK cuts, presses or turns; hold OK to hold the button. Mouse and touch: click or tap a part; hold the button. In the manual: Left and Right turn the spreads; Tab or Cancel closes it.
- **Results.** Defused turns your switch ON; strikes and seconds left go to your variables; a common event can run after.

## Graveyard Shift: a night in the office

**Plugin command: Graveyard Shift: Start a night.** Night 1 to 5 (0 = custom, with four levels 0 to 20), hunters 1 to 4, seed, demo.

- **The office.** A DOOR and a LIGHT button beside each doorway. The light shows the hall; if something is standing in the doorway, shut that door until a later look finds it gone. A shut door turns a hunter back when it tries it. The monitor on the desk raises the cameras (Tab); on the cameras, the arrow keys pick a room on the building plan and OK switches to it.
- **Power.** The office uses 1; each shut door, lit light and the raised camera add 1. At 0% the doors open, the lights and cameras die, and something comes in. A hall light goes off by itself after three seconds.
- **The clock.** Six in-game hours, 12 AM to 6 AM; "Seconds per hour" sets their length (45 = a 4:30 night). Reach 6 AM to survive.
- **The cameras are your maps.** List map ids in **Camera maps** (3 to 10, for example `3,4,5,6,7,8`): the first is where the hunters start, the rest form a left wing and a right wing ending at the two doors. Or describe the building yourself in **Cameras**: each camera's map, the tile it looks at, its label, the cameras it links to and which door it opens on. With neither set, the cameras look at six parts of the current map. Each view is drawn by the engine's own tile renderer, with the map's events as they stand on their first page. **Camera look**: night-vision green, sodium orange or plain.
- **The hunters are your enemies.** Each is a database enemy: its own battler stands in the doorway and lunges at the screen; on the cameras it appears as its battler, or as a walking sprite if you name one. Hunters stand on floor tiles of the room they are in. A hunter moves on its own seeded schedule; nights 1 to 5 raise how often.
- **Tape messages.** Each night opens with a short message on a tape label; write your own in **Night messages**.
- **Controls.** Arrow keys move between the buttons, OK presses; Tab raises and lowers the cameras. Mouse and touch: click the buttons, the monitor and the rooms on the plan.
- **Results.** Surviving turns your switch ON; the night played and the power left go to your variables; a common event can run after.

## Loupe: examine an item

**Plugin command: Loupe: Examine.** An item, a weapon, an armour, or "the item just used", and demo (with an optional loop).

- **From the item menu.** Give an item the effect "Common Event", and in that common event run **Loupe: Examine** with "the item just used". Using the item from the menu then examines it.
- **The object** is built in 3D from the item's own database entry. Seven forms: bottle, casket, book, key, ring, coin, blade. A notetag picks one: `<Loupe Form: bottle>`. Without it, the item's name decides (a Potion is a bottle, a Rusty Key a key, a Signet Ring a ring, an Old Coin a coin, a Journal a book, a Strongbox a casket, a Dagger a blade), then its kind (key items are keys, weapons blades, accessories rings, other armour coins, other items bottles).
- **Materials:** brass, iron, silver, gold, glass, leather, wood, bone. `<Loupe Material: brass>`, else the form's own.
- **No two items alike.** The item's id and name seed every proportion: a bottle's profile and label, a casket's lid and bands, a book's clasp and corners, a key's bow and teeth, a ring's band and stone, the emblem struck on a coin, a blade's guard and fuller.
- **The clue.** `<Loupe Clue: underside>` hides a mark on one face: underside, back, top, front, left or right (a ring also takes inside). The player turns the object until that face looks at them and zooms in; OK takes it. What it says and does:
  - `<Loupe Clue Text: Made in Harrowgate, 1887>` shown once it is found
  - `<Loupe Switch: 12>` turned ON when found
  - `<Loupe Give: item 7>` (or `weapon 2`, `armor 5`) given when found
  - `<Loupe Common Event: 3>` runs after the scene
  A clue is found once per item: its switch, item and event are given once.
- **Controls.** Arrow keys or drag: turn. Mouse wheel, Q and W: zoom. OK: take the clue (when it can be read). Cancel: put it down.
- **Cost.** The object is drawn into a texture only when the view changes, so a still object costs nothing. **Redraw while turning** (every 2nd frame by default) and **Render size** (240 to 480) set the work while it moves.
- **Results.** A variable reads 1 when the clue was found this time, else 0.

## Notes

- Every scene keeps a small save record of plays and results in `$gameSystem`; Loupe also remembers which clues were found.
- None of the scenes reads pixels back from the screen while it plays.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
