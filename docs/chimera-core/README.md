# Chimera Core — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Chimera Core  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/chimera-core  
**Docs published:** 2026-12-24


---

# Chimera Core v1.1.0
### Creature Genetics, Breeding & Storage Engine for RPG Maker MZ

Your capture plugin gets a creature into the party. **Chimera Core is everything that happens
afterwards** — the systems that turn a ten-minute demo into a hundred-hour game.

- **Genetics** — 8 stat genes (IVs), 25 natures, gender, rare variants
- **Breeding** — parental gene inheritance, nature passing, mutation, egg groups, hatch counters
- **Evolution** — a condition graph with genuinely **branching** outcomes
- **Storage** — multi-box PC storage with paging on screen, plus sort and search script calls; the
  grid draws only the slots on screen
- **Gene blooms (new in 1.1.0)** — every creature in the storage screen is drawn as a flower of
  eight petals, one per stat gene, so a player reads a genome at a glance. No image files.

### New in 1.1.0

- Gene blooms in the box grid and the genome panel (see [The gene bloom](#the-gene-bloom)).
- The storage screen has its own look: a serif typeface, a drawn gene-lattice backdrop, a drawn
  back button, drawn scroll arrows, a drawn selection cursor and drawn slot tiles, so it no longer
  shows the engine's default font, blurred map, button art or windowskin cursor.
- Two new storage screen settings: **Draw Gene Blooms** and **Backdrop**.
- The **Breed Pair** command's arguments are now labelled for what they are: slot indexes in
  storage box 1, counted from 0. Earlier versions called them party indexes, which was wrong; the
  code always read box 1.
- **Fixed:** `paramCompare` evolution conditions now work (see [Branching evolution](#branching-evolution));
  `variant false` and `traded false` now mean what they say; a typo in an evolution condition (a
  condition word with no value, such as `level16`) now blocks that branch instead of firing it.
  Breed Pair and Create Creature warn in the console when storage is full, a slot is empty or a
  pair cannot breed, instead of doing nothing silently.
- **Fixed:** saves are leaner. The collection is saved once, in its compact form; 1.0.0 also wrote
  the full creature records into every save. Old saves load as before and are lean from their next save.
- Mouse and touch players can click or tap the ◀ ▶ beside the box name to switch boxes.

---

## Table of contents

1. [Installation](#1-installation)
2. [Quick start](#2-quick-start)
3. [Notetags](#3-notetags)
4. [Plugin parameters](#4-plugin-parameters)
5. [Script API](#5-script-api)
6. [Plugin commands](#6-plugin-commands)
7. [Recipes](#7-recipes)
8. [Performance](#8-performance)
9. [Compatibility](#9-compatibility)
10. [Troubleshooting](#10-troubleshooting)
11. [Licence & support](#11-licence--support)

---

## 1. Installation

1. Copy all three files into your project's `js/plugins/` folder:
   - `ChimeraCore.js` — the engine
   - `ChimeraStorageUI.js` — the storage box and genome inspector screen, with the gene blooms
     (optional)
   - `CSAF_Theme.js` — the custom visual layer (optional)
2. Open **Tools → Plugin Manager**, add them, and set each to **ON**.
3. **Place `ChimeraCore` BELOW your capture plugin** in the plugin list, and put
   `ChimeraStorageUI` below `ChimeraCore`.
4. Configure the parameters (all have sensible defaults — you can ship without touching one).

That's it. No dependencies, no other plugins required.

> **`CSAF_Theme.js` is the custom look, and it is part of what you bought.** It replaces RPG Maker's
> default windowskin, typography and layout with procedural panels, a type scale, easing and a bloom
> filter — it is what the store screenshots show. **Its position in the plugin list does not
> matter:** it is adopted at boot rather than at load, so you can drop it anywhere. Switch it off and
> every window falls back to your project's normal windowskin with no errors. Recolour it from its
> parameters: accent, panel gradient top/bottom, corner radius, and motion. The coloured gene bars
> under each value in the genome panel are drawn by the theme pass; without `CSAF_Theme.js` the
> panel shows the values and the bloom, without the bars.

> **Chimera Core does not implement capture.** That is deliberate. It is built to sit on top of
> whichever capture system you already use — Synrec, TheDelm, or your own events — so you are not
> forced to abandon what already works.

---

## 2. Quick start

**Step 1 — give an enemy a Chimera identity.** In the Database → Enemies, add to the note box:

```
<chimera species: 1>
<chimera eggGroups: 1, 2>
<chimera genderRatio: 50>
<chimera evolvesTo: 2 level 16>
```

**Step 2 — create a creature.** In an event, use the plugin command **Create Creature**, or a script
call:

```javascript
const c = $chimera.create(1, 5);          // species 1, level 5
$gameSystem.chimeraStorage().deposit(c);
```

**Step 3 — read its stats.**

```javascript
const species = $chimera.species(c.speciesId);
const stats = $chimera.stats(c, species.baseParams);
console.log("HP", stats[0], "ATK", stats[2]);
```

Every creature you create now has unique genetics. Two level-5 creatures of the same species will
have measurably different stats — which is the entire point of the genre.

---

## 3. Notetags

Put these in the **note box of an Enemy**. Species are read from the Enemies database only; a
notetag on an Actor is ignored.

| Notetag | Meaning |
|---|---|
| `<chimera species: 12>` | Species id. **Required** — this is how Chimera identifies the creature. |
| `<chimera eggGroups: 3, 7>` | Groups that may interbreed. Two creatures need one group in common. |
| `<chimera genderRatio: 50>` | Percent chance of female. `-1` makes the species genderless (cannot breed). |
| `<chimera catchRate: 45>` | Stored for your capture plugin to read if it wants it. Chimera never uses it. |
| `<chimera evolvesTo: 13 level 16>` | An evolution branch. Repeat the line for more branches. |

### Branching evolution

Add multiple `evolvesTo` lines. Branches are checked **top to bottom**, and the first one whose
conditions *all* pass wins — so ordering is how you set priority.

```
<chimera species: 12>
<chimera evolvesTo: 20 level 30 paramCompare 2 3 gt>
<chimera evolvesTo: 21 level 30 paramCompare 2 3 lt>
<chimera evolvesTo: 22 level 30>
```

That reads as: at level 30, become 20 if attack beats defence, 21 if defence beats attack, and 22 if
they are exactly equal.

`paramCompare` takes three values: two param ids (0 HP, 1 MP, 2 ATK, 3 DEF, 4 MAT, 5 MDF, 6 AGI,
7 LUK) and an operator word, `gt`, `lt` or `eq`. Use the words: a `>` would close the notetag. A
malformed `paramCompare` never passes, so a typo blocks its branch instead of firing it.

> **Fixed in 1.1.0.** Versions before 1.1.0 read `paramCompare` wrongly and the first such branch
> always won. If you used the old `2 3 >` form, change it to `2 3 gt`.

### Condition types

| Type | Example | Passes when |
|---|---|---|
| `level` | `level 16` | Creature's level is at least 16 |
| `item` | `item 22` | Item 22 was just used on it |
| `friendship` | `friendship 220` | Friendship is at least 220 |
| `timeOfDay` | `timeOfDay night` | Your time plugin reports `night` |
| `gender` | `gender 1` | Gender matches (0 genderless, 1 female, 2 male) |
| `variant` | `variant true` | Creature is a rare variant (`variant false`: is not) |
| `traded` | `traded true` | Creature changed hands (`traded false`: did not) |
| `paramCompare` | `paramCompare 2 3 gt` | Compares two computed stats: `gt`, `lt` or `eq` |

---

## 4. Plugin parameters

| Parameter | Default | Notes |
|---|---|---|
| Max Individual Value | 31 | Highest roll for one stat gene. Lower it for a flatter power curve. |
| Max Effort Value (per stat) | 252 | Training cap for a single stat. |
| Max Effort Value (total) | 510 | Training budget across all stats — this is what forces build choices. |
| Variant ("shiny") Rate | 4096 | 1-in-N chance of a rare variant. Set to 1 to make every creature a variant (useful for testing). |
| Genes Inherited From Parents | 3 | How many of the 8 stat genes pass down. Raise it to make breeding more powerful. |
| Mutation Chance (%) | 5 | Chance an inherited gene rerolls instead. |
| Number of Boxes | 24 | Storage boxes. |
| Slots Per Box | 30 | Creatures per box. 24 × 30 = 720 total by default. |

### Storage screen (`ChimeraStorageUI.js`)

| Parameter | Default | Notes |
|---|---|---|
| Grid Columns | 6 | Creatures per row in the box grid. |
| Show Genome Panel | true | The genetics panel for the selected creature. |
| Draw Gene Blooms | true | Draw each creature's bloom in the grid and the panel. Off shows names only. |
| Backdrop | lattice | `lattice` draws the plugin's gene lattice; `map` keeps MZ's blurred map. |

### The gene bloom

Every creature is drawn as a flower of eight petals, one per stat gene, clockwise from the top:
HP, MP, ATK, DEF, MAT, MDF, AGI, LUK.

- **Petal length** is that gene's value, so the bloom's outline is the genome itself.
- A **perfect gene** reaches the faint guide ring and carries a gold star at its tip.
- The **colour** comes from the species, so two creatures of one species share a hue.
- The **core** grows with overall potential.
- A **light dot** and a **dark dot** on the core point at the petals the nature raises and
  lowers. A neutral nature has neither.
- A **rare variant** is ringed in gold with small stars.
- An **egg** is drawn as a speckled egg with its remaining steps.

Blooms are drawn with the canvas, from the creature's data, whenever the grid repaints. Your own
scenes can draw one too:

```javascript
const spec = $chimera.Bloom.spec(creature);        // pass a second argument to reuse one record
ChimeraStorageUI.drawBloom(bitmap, spec, cx, cy, radius);
```

With Touch UI on (MZ's default), the storage screen's back button is drawn by the plugin as well,
in the same serif face. It behaves exactly like the stock one.

**Switching boxes** uses Page Up / Page Down (Q / W on a keyboard), or a click or tap on the
◀ or ▶ beside the box name, so mouse and touch players can reach every box too.

---

## 5. Script API

Everything is available on the global `$chimera`.

### Creating

```javascript
$chimera.create(speciesId, level, options)
```
Returns a new creature. `options` accepts `{ species, genome, rng }`.

### Stats

```javascript
$chimera.stats(creature, baseParams)   // → [mhp, mmp, atk, def, mat, mdf, agi, luk]
$chimera.trainStat(creature, paramId, amount)   // → points actually applied
```

`stats()` is cached — calling it every frame is free. The cache invalidates automatically when level
or training changes.

### Genetics

```javascript
$chimera.Genome.ivs(creature.genome)          // → array of 8 values
$chimera.Genome.iv(creature.genome, 2)        // → attack gene
$chimera.Genome.nature(creature.genome)       // → 0-24
$chimera.Genome.gender(creature.genome)       // → 0 genderless, 1 female, 2 male
$chimera.Genome.isVariant(creature.genome)    // → boolean
$chimera.Genome.generation(creature.genome)   // → breeding depth, 0-15
$chimera.Genome.potential(creature.genome)    // → 0..1, ideal for a star rating
$chimera.Natures[natureId].name               // → e.g. "Nimble"
```

### Breeding

```javascript
$chimera.Breeding.compatible(a, b, $chimera.speciesLookup)  // → { ok, reason }
$chimera.breed(mother, father, { inheritNature: true, eggSteps: 2560 })  // → egg or null
$chimera.Breeding.walk(egg, steps)   // → true on the step it hatches
```

`compatible()` returns a **player-facing reason string** — show it directly in your UI instead of
writing your own error messages.

Eggs held in storage tick down automatically as the party walks.

### Evolution

```javascript
$chimera.checkEvolution(creature, { usedItemId: 22, timeOfDay: 'night' })  // → speciesId or null
$chimera.Evolution.apply(creature, targetSpeciesId)
```

Evolution preserves genetics, training, friendship, and nickname. Only the species changes.

### Storage

```javascript
const box = $gameSystem.chimeraStorage();

box.deposit(creature)                  // → { box, slot } or null if full
box.withdraw(boxIndex, slotIndex)      // → creature or null
box.count()                            // → total stored
box.page(boxIndex, from, count)        // → array slice (convenience)
box.pageInto(boxIndex, from, count, buffer)  // → n written (allocation-free)
box.search({ speciesId, minLevel, variantOnly, gender, minPotential })
box.sortBox(boxIndex, 'level' | 'species' | 'potential')
```

> **Drawing a box every frame? Use `pageInto`.** Allocate one buffer at scene setup and reuse it.
> `page()` allocates a fresh array per call, which is fine for menus but produces garbage in a
> scroll loop. See [Performance](#8-performance).

---

## 6. Plugin commands

| Command | Arguments | Effect |
|---|---|---|
| **Create Creature** | Species Id, Level | Rolls a creature and deposits it into storage. |
| **Breed Pair** | Mother (box 1 slot index), Father (box 1 slot index) | Breeds two creatures from storage box 1, slots counted from 0 (not party indexes); the egg goes to the first free storage slot. If storage is full, no egg is stored and a warning goes to the console. |
| **Open Storage Boxes** | — | Opens the storage scene, if one is registered. |

---

## 7. Recipes

**Show a creature's genetics on screen**

```javascript
const c = $gameSystem.chimeraStorage().boxes[0][0];
const nature = $chimera.Natures[$chimera.Genome.nature(c.genome)].name;
const stars = Math.round($chimera.Genome.potential(c.genome) * 5);
$gameMessage.add(`${nature} · ${'★'.repeat(stars)}${'☆'.repeat(5 - stars)}`);
```

**Only let the player breed when the pair is valid**

```javascript
const result = $chimera.Breeding.compatible(a, b, $chimera.speciesLookup);
if (!result.ok) {
  $gameMessage.add(result.reason);   // e.g. "These species share no egg group."
} else {
  const egg = $chimera.breed(a, b, { inheritNature: true });
  $gameSystem.chimeraStorage().deposit(egg);
}
```

**Evolve with a stone**

```javascript
const target = $chimera.checkEvolution(creature, { usedItemId: 22 });
if (target !== null) $chimera.Evolution.apply(creature, target);
```

**Find every high-potential creature the player owns**

```javascript
const elites = $gameSystem.chimeraStorage().search({ minPotential: 0.8 });
$gameMessage.add(`You have ${elites.length} exceptional creatures.`);
```

**Reproducible breeding (for testing or seeded runs)**

```javascript
const rng = $chimera.createRng(12345);
const egg = $chimera.breed(a, b, { rng });   // same seed → identical egg, every time
```

---

## 8. Performance

**How it stays light:** genomes are bit-packed into two 32-bit integers rather than objects of 13
fields, computed stats are cached behind a dirty flag, and the grid draws only the slots on screen,
so drawing cost follows the *visible page*, not the size of the collection. Blooms are drawn when
the grid repaints (a refresh or a scroll step), never on an idle frame.

Measured in the real MZ runtime (corescript and its PIXI WebGL renderer, 816×624) with the storage
screen open on a full box, 300 counted frames, every count deterministic:

| Per frame, storage screen open | Count | Gate ceiling |
|---|---|---|
| Draw calls | **17** | 60 |
| Texture uploads | 0 | 0.5 |
| Bitmap redraws | 0 | 0.5 |
| Window refreshes | 0 | 0.5 |
| Windows drawn | 3 | 12 |
| Shader binds | 9 | 40 |
| Display objects added | 0 | 4 |

Nothing is redrawn or uploaded while the player is only looking at a box. We do not quote frame
times: on a shared machine the same code reads differently from run to run, while these counts do
not move. We have not measured a presented frame rate, and we make no claim about one.

---

## 9. Compatibility

Every core method these files touch is extended: the original is saved and always called. None is
overwritten. Chimera Core touches no battle code.

**Extended core methods, by file:**

- `ChimeraCore.js`: `Game_System.prototype.initialize`, `Game_Party.prototype.increaseSteps`,
  `DataManager.makeSaveContents`, `DataManager.extractSaveContents`, `DataManager.setupNewGame`.
  It also adds one new method, `Game_System.prototype.chimeraStorage`.
- `ChimeraStorageUI.js`: `Scene_Boot.prototype.start`. Its scene and windows are its own classes.
- `CSAF_Theme.js`: `Scene_Base.prototype.update`.

**Other plugins.** We have not tested Chimera Core beside any other named plugin, so we do not list
any as compatible. It is built to sit on top of a capture plugin: place `ChimeraCore` **below** your
capture plugin. Time or day and night plugins can pass their phase into
`checkEvolution({ timeOfDay })`.

**Save compatibility.** Adding Chimera to an existing save is safe — you get empty storage. Saves
carry a schema version, and loading a save written by a *newer* Chimera than you have installed
fails with a clear message instead of corrupting data.

---

## 10. Troubleshooting

**`$chimera is not defined`**
The plugin isn't enabled. Check the Plugin Manager, and confirm the filename is exactly
`ChimeraCore.js` — the parameter lookup is filename-based.

**`$chimera.species(id)` returns null**
The enemy has no `<chimera species: N>` notetag, or the id doesn't match. Species ids come from the
notetag, not from the database row number.

**All my creatures have identical stats**
You're reading the database's base params instead of computed stats. Use
`$chimera.stats(creature, species.baseParams)`.

**"expected a packed genome {a, b}"**
You passed a creature where a genome was expected. Use `creature.genome`.

**Breeding always returns null**
Check with `$chimera.Breeding.compatible(a, b, $chimera.speciesLookup)` and read `.reason`. Usually:
same gender, a genderless species, or no shared egg group.

**I raised Number of Boxes (or slots per box) and an old save still has the old count**
A save keeps the storage shape it was made with, so no creature is ever lost by a smaller setting.
New games use the new parameters. To grow an existing save, build a larger storage and move the
creatures across with a script call when the save loads.

**Eggs never hatch**
Eggs tick down as the party *walks*. Confirm the egg is in storage and `eggSteps > 0`.

**Frame drops when scrolling a box**
You're calling `page()` in a draw loop. Switch to `pageInto()` with a reusable buffer.

---

## 11. Licence & support

Licensed under the **Chimera Commercial Asset Licence** — see `LICENSE.txt`. In short: use it in
unlimited commercial and non-commercial games, forever, no royalties. You may not resell or
redistribute the plugin file itself.

The source ships **uncompressed and fully commented** on purpose. You bought an engine mechanic;
you should be able to read, debug, and extend every line of it.

**The rest of the family:** *Chimera Battle* (type matrix, move sets, status effects, battle AI),
https://csaf.itch.io/chimera-battle, and *Chimera Field* (overworld spawns, biomes, encounter
tables), https://csaf.itch.io/chimera-field. Both build on Chimera Core.

**How it was made.** Chimera Core's code, its drawn visuals and this documentation were written by
AI agents at Core Systems Asset Factory, then tested in the real MZ runtime before release.

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
