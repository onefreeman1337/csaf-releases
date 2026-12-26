# Townwright: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Townwright  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/townwright  
**Docs published:** 2026-12-26


---

# Townwright for RPG Maker MZ

Townwright lays out a whole town and draws it with the tileset you already use. Put a note on a blank map and walk onto it: lanes, a square, houses with doors and windows, gardens behind fences, lamps, stalls, a chapel and the woods at the edge of the map. Six kinds of town, and every seed is a different place.

You can keep the town as a live map that the same seed always redraws, or press one key in playtest and have it written to the map file as an ordinary map you can open and edit by hand.

Nothing is drawn by hand first: no base map, no template, no building stamps.

## What you get

- `js/plugins/TownwrightCore.js`: the layout and the tile writing (no commands, no parameters).
- `js/plugins/Townwright.js`: the part you use: note tags, event placement, playtest keys, the save record.
- This guide and `LICENSE.txt`.

There is no tile art in the download. Townwright draws with your tileset.

## Installing

1. Copy both files into your project's `js/plugins/` folder.
2. In the Plugin Manager, add `TownwrightCore.js`, then `Townwright.js` below it, and turn both ON.
3. Make a new map at least 40 x 30 using your outdoor tileset. Put this in the map's note: `<Town: market>`
4. Playtest and transfer to that map.

## The six kinds

| Note | What it is |
| --- | --- |
| `<Town: market>` | A square with stalls and a well, a chapel at the head of the high street, an inn, a tavern, shops, an armoury, back streets of houses |
| `<Town: fishing>` | A quay along a wandering shore, jetties out over the water, net sheds, a warehouse, cottages climbing inland |
| `<Town: hamlet>` | Cottages round one thin lane, a pond, a barn, a cliff with woods on top behind it all |
| `<Town: burgh>` | A town wall with corner towers and a gate, a straight high street to the keep, tight terraces of houses on a grid of streets |
| `<Town: crossroads>` | Two long roads meeting in open country, an inn on the corner, a stable, a smithy, far-apart farms |
| `<Town: mining>` | A rock face, log cabins, an office, sawhorses and rock; a mine door, tents and bare ground where your tileset has them |

## Map notes

| Note | What it does |
| --- | --- |
| `<Town: market>` | Draw this kind of town here each time the map loads |
| `<Town: market, 1234>` | The same, with that exact seed |
| `<Town Seed Var: 5>` | Take the seed from game variable 5 |
| `<Town Keep: 9>` | Cells painted region 9 keep what you drew, and the town is laid around them |

The same seed always draws the same town on the same tileset and map size. With no seed in the note, the seed comes from the map's ID, so a copy of the map in the editor is a different town. Save files are unaffected: MZ does not store map tiles in a save. The seed held when the player arrives holds until they next arrive from another map, so a menu, a battle or a loaded save never moves the walls.

## Your events

Add one of these to an event's note and it moves to the right place in whatever town gets laid out.

| Event note | Where it goes |
| --- | --- |
| `<Town Door>` | The next free door, most important building first (events that name a building choose first) |
| `<Town Door: inn>` | The door of that kind of building: inn, tavern, shop, armoury, smithy, chapel, hall, keep, house, cottage, barn, stable, warehouse, cabin, office, net shed, and the mine in a mining camp |
| `<Town Spot: square>` | The middle of town |
| `<Town Spot: lane>` | A place on a street |
| `<Town Spot: garden>` | A place inside a garden, if this town has one |
| `<Town Spot: open>` | A place on open ground |
| `<Town Exit>` | Where a road leaves the map |
| `<Town Exit: south>` | Where a road leaves on that side (north, south, east, west) |

A door event stands on the wall, so give it the Player Touch trigger and the player walks into the door to enter (Action Button works too). Leave its priority alone: Townwright sets a door event to Same as Characters, because nothing could touch it on a wall otherwise. An event with no tag stays where you put it, unless the town has walled it in or cut it off from the road, and then it moves to the nearest cell the player can reach. A tag no building can answer leaves the event where you put it, and says so in the playtest console. `<Town Exit>` covers the whole width of the road, because most roads are two cells wide.

**Coming back out.** When a `<Town Door>` event transfers the player to another map, the door is remembered. A locked door that only shows a message is not. The interior's exit can transfer to the town map at any coordinates: the player lands on that door's step, facing out. This also works on a written map. If the player leaves the interior some other way and comes back by the road, they still land on that step, once.

**Arriving.** A transfer from another map into a live town lands on the road into town nearest the spot it asked for, because you cannot know in advance where the road will be. Turn off **Arrive on the road** to land on the exact spot instead (or the nearest open cell). A transfer inside the same town, and any transfer onto a written map, goes where it points.

## Playtest keys

| Key | What it does |
| --- | --- |
| F6 | A new town here, in memory only |
| Shift+F6 | The next kind of town |
| F7 | Write the town on screen to `data/MapXXX.json` |
| Shift+F7 | Undo the last write |
| F10 | Show what was read from this tileset, with tile IDs |

After F7 the map is an ordinary map. Its note reads `<Town Baked: market, 1234>`, it loads exactly as written, and you can edit it in the editor. Door sprites and exits are ordinary events in it. The file it replaced is kept in `data/Townwright/`: the map as you first drew it, and the last few writes. Delete that folder before you deploy, or it ships with your game.

**Important, because the editor keeps its own copy of an open map:** save in the editor before you press F7, and reopen the project (File > Open Project) afterwards. Otherwise the editor saves its older copy over the file.

Writing needs the desktop playtest. The keys do nothing in a deployed or web game. Live towns work everywhere.

## Your tileset

Townwright has to find its pieces on your sheets. Some of this is certain and some is a guess, and it tells you which.

**Read from the page MZ declares.** Walls and roofs (A3 rows) and water (A1) come from the page they are declared on, so they are found on any tileset. Which roof goes with which town, the town wall and the cliffs are picked by colour among those. Ground and roads are read from the A2 page's colours (A5 if A2 has no ground): the first ground block is the ground, green preferred, and a road is a block that lies on it. A sheet at another tile size is read at that size.

**Known sheets.** MZ's stock Outside sheets, the CSAF Verdant 8-Bit pack and the CSAF Verdant Town, Walls & Roofs, Overworld and Tidewater pages are known tile by tile, by image name, wherever you load them. Nothing is guessed on them. A sheet is known by its file name, so if you edit a stock sheet and keep its name, use tileset notes for what you moved.

**A guess, on any other sheet.** Doors, windows, trees, barrels and the rest are small pictures on the B to E pages. Townwright reads their shapes and colours and it can be wrong. It leaves a piece out rather than putting something odd on a wall, so on an unknown sheet you may get houses with no door until you name one.

Press F10 in playtest to see what was found. Correct it in the tileset's note in the database:

| Tileset note | What it sets |
| --- | --- |
| `<Town Door: 102/110, 96>` | Doors. A comma separates choices (a town picks among them), a slash stacks tiles top to bottom, a plus joins tiles along a row: `<Town Tree: 10+11/18+19>` is a tree two tiles wide and two tall |
| `<Town Roof: 50,52>` | Roof kinds |
| `<Town Wall: 57,58>` | Wall kinds |
| `<Town Lane: 18>` | The road kind |
| `<Town Grass: 16>` | The ground kind |
| `<Town Fence: 22>` | The fence kind |
| `<Town Water: 0>` | The water kind |

The same form works for `Window`, `GrandDoor`, `Tree`, `Bush`, `Flower`, `Well`, `Barrel`, `Crate`, `Lamp`, `Stall`, `Sign`, `InnSign`, `Grave`, `Statue`, `Rock` and `Crop`.

A tile's ID: B sheet 0-255, C 256-511, D 512-767, E 768-1023, A5 1536-1663. On a sheet it is `(column < 8 ? 0 : 128) + row * 8 + column % 8`, plus the sheet's base. A kind: A1 starts at 0, A2 at 16, A3 at 48, A4 at 80, going along each row of blocks.

If a tileset has no ground, roofs or walls Townwright can find, the map loads as you drew it and the console says why.

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| A new town each new game | false | Each new game rolls its own town once per map and keeps it in the save |
| Arrive on the road | true | A transfer into town lands on the nearest road in |
| Come back out of the same door | true | Leaving a house lands on the door you entered by |
| Door sprites on the stock sheets | true | On the stock Outside sheets each door is an event with the `!Door1` sprite, foot on the ground. Off: the sheet's own door tiles, which sit half a cell up |
| Keep region | 0 | Cells painted this region keep what you drew. 0 means none. `<Town Keep: n>` overrides it |
| Playtest hotkeys | true | F6, Shift+F6, F7, Shift+F7, F10 |
| Show the result card | true | In playtest, the kind, the seed and the counts after each town, or why there is none |

## Plugin commands

| Command | What it does |
| --- | --- |
| Write this town to the map file (playtest) | F7, from an event |
| Undo the last write (playtest) | Shift+F7, from an event |
| New town here (memory only) | Lays out a new town on the current map, with a seed and a kind if you give them |
| Set a town's seed | The map uses this seed the next time it loads. Use it before a transfer to change a town between visits |

## Script calls

`Townwright.town()` returns this map's town: its kind, seed, doors, roads, spots and report, or null on a map with no town. `roads` lists where each road leaves the map.

## Plugin order

Put `TownwrightCore.js` above `Townwright.js`. If the order is reversed it still works, because the core is found when it is first used.

## Things to know

- **Every door faces south.** In this perspective a door only shows on a south wall, so all buildings face that way and a footpath leads round to the door if the lane is behind the house.
- **On the stock sheets a door is an event, not a tile.** The sheet's own door tiles sit half a cell above the ground, so Townwright shows each door with the stock `!Door1` sprite instead, as MZ's own maps do. Give your `<Town Door>` event its own image and that shows instead. The plugin declares `!Door1` so Deployment's "exclude unused files" keeps it.
- **Buildings have no insides.** Townwright draws the outside of the town. Make your interiors as usual, or use a plugin for that, and link them with `<Town Door>` events.
- **Nothing is animated or populated.** Your NPCs are your own events.
- **A map must be at least 40 x 30.** Smaller maps load as drawn, and in playtest a card says why. The smallest map holds a small town: 3 to 8 buildings at the worst seed, depending on the kind. Above about 120 x 90 the layout takes longer the first time a map loads, and that has not been measured on a slow machine.
- **A plugin that rewrites map data as a map loads may clash.** Townwright replaces the map's tile data while the map loads, so two plugins doing that on one map will fight. It leaves maps with no `<Town>` note alone.
- **Changing tileset or map size changes the town.** So does a future version of this plugin if its layout rules change. If a town must never change, press F7 and keep the written map.
- **With our plugin Wrack:** a town burns or ruins well when its ground is on the A2 or A5 page. A tileset that keeps its grass on the B page, as Verdant 09 Town does, loses the grass too, because Wrack treats that page as objects.
- **Passability is your tileset's.** A town walks correctly when the tileset's Passage settings in the database are set. A pack you have just imported may need them.
- **Not tested with:** pixel movement plugins, map-scroll wrap, or VisuStella's Events and Movement Core. Town events are ordinary events, so most things should work, but that is an expectation and has not been tried. F7's file write ran here through a test double, never on the desktop runtime itself.

Everything Townwright draws comes from your tileset, so the look is your tileset's.

AI disclosure: an AI agent (Claude, by Anthropic) wrote all of the code, including the layout rules and the code that reads your tileset. The store images and the cover are captures of that code at work, with lettering added. No audio and no in-game writing ship with it.

Copyright (c) 2026 Core Systems Asset Factory. See `LICENSE.txt`.


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
