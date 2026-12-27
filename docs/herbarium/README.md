# Herbarium: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Herbarium  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/herbarium  
**Docs published:** 2026-12-27


---

# Herbarium — for RPG Maker MZ

**Every herb, root and fungus in your game draws its own botanical plate.**

Keep your crafting system. Keep your foraging plugin. This is the part that makes a gathered
reagent *look* like something.

---

## What it does

In stock RPG Maker every herb in the game is the same picture: a 32×32 tile from an iconset that
ships with every project ever made. Herbarium replaces that with a **mounted specimen plate**,
composed from that plant's own properties — its humour, the part you harvest, how it must be
prepared, how potent it is.

```
14 habits × 16 leaf blades × 8 margins × 6 venations × 5 phyllotaxies
         × 12 inflorescences × 10 floral forms × 9 roots
         × 10 fruits × 7 surfaces × 8 humoral tinctures

     97 authored motifs   →   32,514,048,000 distinct plates
```

**This plugin ships no images and loads none at runtime.** Every plate is vector geometry, drawn at
whatever size it is needed — a 32 px inventory mark and a 260 px specimen sheet are the same
authored corpus, not two sets of assets.

It also adds **the Herbarium**: a specimen cabinet the player fills as they learn the flora.

---

## The plates are legible, and that is the point

Because the drawing is generated **from** the data rather than chosen from a set of pictures, the
mapping runs both ways. A player who has studied a few specimens can read an unfamiliar plate on
sight:

| What they see on the sheet | What it tells them |
| --- | --- |
| the **tincture** it is pressed in | its humour |
| which **zone** is inked heaviest | the part you harvest |
| the **root** form | how its potency behaves |
| the **margin** of the leaf | how it must be prepared |

No plugin that displays pictures *you* supply can do this, because there is no relationship between
the picture and the data. That relationship is the product.

---

## Study levels — the plate is the record of the player's own scholarship

| Level | What is on the sheet |
| --- | --- |
| **0 · Unseen** | an empty sheet, ruled and numbered but bare |
| **1 · Field sketch** | habit and foliage, in pencil line, unlabelled |
| **2 · Partly studied** | root system lifted, inflorescence drawn, name written, wash laid in |
| **3 · Fully pressed** | fragment packet, surface detail, mount straps, full label, wax seal |

A level is never lowered. Recording a specimen you already hold at a higher level leaves it alone.

---

## Installation

1. Copy the four files from `js/plugins/` into your project's `js/plugins/` folder.
2. In the Plugin Manager, add and enable them **in this order**:

```
HerbariumFlora.js      the corpus  — data only, patches nothing
Herbarium.js           the core    — specimens, study record, saves
HerbariumPlate.js      the renderer
HerbariumCabinet.js    the cabinet scene
```

> **Load order is a tidiness request, not a requirement.** Every read of the corpus is deferred to
> `Scene_Boot.prototype.start`, so the product does not depend on load order at all. If you drop
> these into a project with forty other plugins, they will still work wherever they land.

3. Open the **Herbarium** plugin's parameters and declare your specimens (or use notetags — below).

---

## ⚙️ Compatibility

**Tested alongside:** stock RPG Maker MZ 1.x scripts, and designed to coexist with
**VisuStella MZ Core Engine** (load VisuStella **first**).

**Designed to sit beside, never to replace:**

| Plugin | How they divide the work |
| --- | --- |
| **DSI Foraging System** / **Farming Engine PRO** | they decide *where* a plant grows and when — this draws *what it looks like* |
| **CGMZ Encyclopedia** / any bestiary plugin | keep it. It **lists**; this **draws** |
| **Hendrix Crafting Master**, **CGMZ Crafting**, any crafting system | keep your crafting system. This is the book, not the workbench |

**Core methods:** this plugin **extends** four core methods with the original saved and called
(`Game_System.prototype.initialize`, `Scene_Boot.prototype.start`,
`Game_Party.prototype.gainItem`, `DataManager.extractSaveContents`), and one optional presentation
hook (`Window_Base.prototype.drawItemName`, only when *Replace inventory icons* is ON).
**It clobbers none.** Every patch calls through to the original, so plugin interoperability is not
affected.

**Inventory icons are replaced per-item, never per-class.** Only an item you have declared as a
specimen, and only once the player has actually collected it, draws our mark. Everything else in
your game keeps its own icon exactly as before. A specimen is matched by its **kind and id**
together, so a weapon, an armor or a skill that happens to share a herb's id number keeps its own
icon (fixed in 1.0.2; 1.0.1 matched the number alone).

**Saves:** the study record is plain data on `$gameSystem` and persists with no help. The live
runtime slot is deliberately **non-enumerable**, so it is invisible to `JsonEx.stringify` and
`JsonEx.makeDeepCopy` as well as to `makeSaveContents` — a third-party plugin deep-copying
`$gameSystem` cannot corrupt it.

---

## Declaring a specimen — two ways, and you can mix them

**1. In the Specimens plugin parameter**, which is where the properties live:

| Field | What it drives |
| --- | --- |
| Humour | the tincture the plate is pressed in |
| Part used | which zone of the sheet is inked heaviest |
| Preparation | the leaf margin |
| Potency 1–5 | the root form, and the degree marks on the label |
| Habitat · Season · Toxic | the label, and the mark in the seal |
| Habit · Blade · Inflorescence | *optional* — leave blank and they are derived |

**2. On the item itself, with a notetag**, which is enough on its own:

```
<herbarium: moonwort>
```

If no Specimens entry exists for that key, a complete specimen is derived from it and its
morphology is stable forever after.

The tag works on **items, weapons and armors**. Each is matched by its kind and id, so weapon 13 is
never mistaken for item 13, and skills are never specimens. The same key may sit on several
objects (a fresh leaf and a dried leaf, say); picking up any of them records the specimen.

---

## Determinism — a plate never changes once a player has seen it

Any axis you leave blank is derived from a seeded hash of the specimen **key**, never from
`Math.random`. The same key always produces the same plate, in every playthrough, on every machine,
forever.

That is a hard requirement rather than a nicety: a plant that looks different after a reload is a
bug the player can see. The headless suite asserts it, and asserts that every one of the 97 motifs
is actually reachable — a hash that quietly addressed only half the corpus would halve the variety
your players see, with nothing on screen to say so.

---

## Plugin commands

| Command | What it does |
| --- | --- |
| **Open the Herbarium** | opens the specimen cabinet |
| **Record a specimen** | mounts or advances a plate |
| **Advance study** | +1 study level |
| **Is it fully pressed?** | → a switch, for gating a reward on completing a plate |
| **Count pressed plates** | → a variable |

## Script calls

```js
CSAF.Herbarium.record('moonwort', 1);   // mount at a level
CSAF.Herbarium.study('moonwort');       // advance by one
CSAF.Herbarium.level('moonwort');       // 0..3
CSAF.Herbarium.pressedCount();          // how many are finished
CSAF.Herbarium.mountedCount();          // how many are started
CSAF.Herbarium.keys();                  // every declared key
CSAF.Herbarium.keyForItem($dataWeapons[4]); // the key on that object, or null
```

---

## Parameters worth knowing

| Parameter | Default | Note |
| --- | --- | --- |
| **Plate size** | 260 | pixel height of a full sheet in the cabinet |
| **Replace inventory icons** | ON | per-item, and only for collected specimens |
| **Study level on first gather** | 1 | what a specimen is known at when first picked up |
| **Record on item gain** | ON | off if you would rather drive it from events |
| **Display font stack** | Georgia, … serif | **proportional**, deliberately not the engine's face |
| **Accession font stack** | Consolas, … monospace | for collection numbers and measurements |

> **A note on the fonts.** RPG Maker's own `rmmz-mainfont` is a monospace face, and it is the single
> loudest visual signal that a game was made in RPG Maker. Herbarium never uses it. Both stacks are
> parameters, so if your game has its own typography you can point them at it.

---

## Performance

A plate is hundreds of path operations, so it is rendered **once** into a cached bitmap and the
cabinet blits that. The grid is virtualised: a cabinet with four hundred specimens blits exactly as
many plates as a cabinet with twenty — only what is on screen.

Measured in the real engine over 120 stepped frames: **0 texture uploads, 0 bitmap dirties and 11
draw calls per frame**, with the scene's update half well inside its 2.0 ms budget. Sixty idle
frames trigger zero redraws.

---

## Support

Questions, bug reports and feature requests through the original point of purchase.

**Herbarium** — Core Systems Asset Factory · <https://csaf.itch.io>

## AI disclosure

An AI agent (Claude, by Anthropic) wrote all of the code in this product and this guide.

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
