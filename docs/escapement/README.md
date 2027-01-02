# Escapement Workshops: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Escapement Workshops  
**Engine:** RPG Maker MZ  
**Docs published:** 2027-01-02


---

# Escapement for RPG Maker MZ

**Generated clockwork puzzles, solvable by construction, in twelve workshops.** Version 1.1.0.

A locked door is usually a switch and a line of text. Escapement turns it into a mechanism the player
has to finish: a plate with fixed arbors, a tray of loose wheels, a mainspring that drives, and a
payoff that only moves when the train is right.

- Wheels mesh only when their sizes fit the gap between two arbors.
- Every wheel turns the opposite way to the one driving it.
- The payoff only turns one way. Reach it the wrong way round and **the pawl holds**.
- Close a loop of an odd number of wheels and the whole train **jams**.

Every puzzle is generated from a seed and laid around a working train, so it cannot be unsolvable.
The same event always gets the same puzzle. Nothing is loaded from an image file.

## Installing

Copy the three files into your project's `js/plugins` folder and add them in the Plugin Manager in
this order, top to bottom:

1. `EscapementCore.js`: the generator and the gear physics
2. `EscapementDraw.js`: the drawing
3. `Escapement.js`: parameters, commands, the puzzle scene

## Making a puzzle

On any event, add the plugin command **Escapement > Open Puzzle**:

| Argument | What it does |
| --- | --- |
| Grade | 1 (easy) to 5 (hard). 0 uses the plugin's Default grade. |
| What the train drives | `lock` (a strongroom bolt), `clock` (a tower clock), `orrery`, `winch` (a portcullis counterweight), or `auto`. |
| Metal | `brass`, `steel`, `bronze`, `verdigris`, `gunmetal`, `auto` (chosen by the seed) or `default` (the parameter). Used by the watchmaker workshop. |
| Workshop | One of the twelve workshops below, `auto` (chosen by the seed) or `default` (the map's notetag, else the parameter). |
| Title | The name set above the plate. Blank names it after the payoff. |
| Switch when solved | Turned ON when the player completes the train. |
| Self switch when solved | A, B, C or D of this event. |
| Seed | Blank keys the puzzle to this map and event. Any text or number gives a fixed puzzle you can reuse. |

The event **waits** while the puzzle is open. The next command runs after the player leaves, so a
Conditional Branch on the switch works straight away. A puzzle that is already solved does not open
again; it just sets its switches.

**Reset Puzzle** forgets a puzzle's progress and its solved state.

## Workshops (new in 1.1.0)

Every puzzle is drawn in one of twelve workshops. Each has its own plate, its own set of wheels and its
own way of drawing, with one of five tooth profiles. All of it is drawn in code when the puzzle opens.

| Workshop | Teeth | Plate | Drawn as |
| --- | --- | --- | --- |
| `watchmaker` | watch teeth | Geneva stripes in the puzzle's metal | the 1.0 look, in any of the five metals |
| `royal` | rounded | blue guilloche enamel in a gold ring | gold, filigree and skeleton wheels |
| `foundry` | square cogs | riveted iron panels | dark iron, brass hubs |
| `millwright` | lantern pegs | oak boards | timber wheels, iron fittings |
| `verdigris` | rounded | cracked stone with moss | green bronze |
| `copperworks` | watch teeth | perlage (overlapping polished circles) | copper, star windows |
| `arcane` | watch teeth | slate with a glowing sigil | glowing lines, no shadows |
| `crystal` | pointed | frost with feather patterns | pale crystal |
| `ossuary` | watch teeth | speckled granite with a bone band | bone |
| `blueprint` | watch teeth | a drafting grid | white ink lines, no shadows |
| `infernal` | pointed, red hot | cracked obsidian with lava | black iron with glowing tips |
| `pixel` | square cogs | a dithered pixel plate | a 3-pixel grid in five colour levels |

Choose one three ways. The first that names one wins:

1. the command's **Workshop** argument (per puzzle),
2. a notetag in the **map's** Note box (per map): `<Escapement Workshop: infernal>`,
3. the **Default workshop** parameter (the whole game). It starts as `watchmaker`.

Type the id from the first column or the display name shown in the store images: `pixel`,
`Pixel Works` and `pixel-works` all work, and so does `<EscapementWorkshop: royal>` without the space.
`auto` lets the puzzle's seed choose, so the same event always gets the same workshop. A name that is
not one of the twelve falls back to the watchmaker and prints one warning to the console.

The workshop changes only the look. The puzzle, its solution and the save record are the same in all
twelve. The Metal setting applies to the watchmaker; every other workshop brings its own materials.

In the pixel workshop the wheels turn in 48 steps per revolution, so every pixel on the plate stays on
the grid. The spare wheels in the tray are shown smaller, on a finer grid. The words (the payoff's
name, the dial's hours, SHUT and DRAWN) stay sharp.

The watchmaker opens at once. Every other workshop paints its plate and wheels as the puzzle opens:
on the test machine that took 0.2 to 1 second (the watchmaker about 0.1), and the map picture
holds still meanwhile. Painted wheels are reused by later puzzles; each new puzzle paints its own plate.

## Updating from 1.0

Replace `EscapementDraw.js` and `Escapement.js` with the new ones. `EscapementCore.js` is unchanged.
Every puzzle you already placed keeps its seed, its solution and its look: the default workshop is
the watchmaker, which draws exactly as 1.0 did. Saves made with 1.0 load as they are.
If only `Escapement.js` was replaced, no puzzle opens and the console (F8) says
`EscapementDraw.js is older than Escapement.js 1.1.0`: replace `EscapementDraw.js` too.

## What the grades mean

| Grade | Wheels in the true train | Wrong-way trap route | Dead-end arbors | Spare wheels |
| --- | --- | --- | --- | --- |
| 1 | 3 | none | 0 | 1 |
| 2 | 3 to 4 | none | 1 | 1 |
| 3 | 4 | 1 to 2 wheels | 1 | 1 |
| 4 | 4 to 5 | 1 to 2 wheels | 2 | 2 |
| 5 | 5 to 6 | 1 to 2 wheels | 2 | 2 |

From grade 3 the plate contains a second route to the payoff that reaches it turning the wrong way.
Filling both routes closes an odd loop and jams everything.

## Controls

- **Arrow keys** choose an arbor. **OK** on an empty arbor opens the tray; **left/right** choose a
  wheel; **OK** sets it. **OK** on a set wheel lifts it back into the tray.
- **Escape** leaves. The wheels stay where the player left them and are there next time.
- **Mouse / touch**: click an arbor, then click a wheel in the tray.

## Script calls

```js
Escapement.isSolved("m3e12")      // true once that puzzle is solved
Escapement.keyFor(3, 12)          // "m3e12": the key an event's puzzle is saved under
```

A puzzle opened with a seed is saved under `"s" + seed` (for example `"s4242"`).

## Parameters

| Parameter | Default | |
| --- | --- | --- |
| Default grade | 2 | |
| Default metal | auto | the watchmaker's metal |
| Default workshop | watchmaker | any of the twelve, or `auto` |
| Drive speed | 1.2 | degrees per frame |
| Allow leaving unsolved | true | if false, Escape is refused until the train is complete |
| Sounds | Equip1, Cursor2, Buzzer1, Open1, Cursor1 | set, lift, refused/jammed, solved, cursor. Any SE in your project. |

## Compatibility

Escapement adds its own scene and replaces nothing. It extends one engine method,
`Game_System.initialize`, calling the original first, to create its save record. It draws no
window and uses no Window_Base, so window skin plugins do not change it. Its save record is
versioned, and a save made with this version loads in later ones.

## Save data

`$gameSystem._csafEscapement = { v: 1, solved: {...}, placed: {...} }`: which puzzles are solved
and where the wheels of any unfinished puzzle were left.

## Terms

Commercial and non-commercial use in RPG Maker projects. See LICENSE.txt. An AI agent (Claude, by
Anthropic) wrote all of the code.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
