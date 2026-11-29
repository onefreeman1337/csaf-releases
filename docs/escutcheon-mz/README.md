# Escutcheon: Metal Party HUD Plates for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Escutcheon: Metal Party HUD Plates for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/escutcheon-mz  
**Docs published:** 2026-11-29


---

# Escutcheon — a HUD that looks made, not built

**RPG Maker MZ · five plugin files · no image assets · raw readable JavaScript**

Escutcheon draws the frame your player looks at for the whole game. Every party
member gets their own escutcheon — a plate of worked metal with a rim you can
name, rivets at its corners, a device struck in the centre, and gauges that
terminate in something rather than just stopping.

None of it is a PNG. There is no atlas, no sprite sheet and no image file in this
package at all. Every plate is drawn by code, at whatever size you ask for.

---

## What it actually does

* **10 plate forms** — slab, heater, cartouche, lozenge, tablet, banderole,
  pediment, ogee, roundel, strap. Each is a different outline, because at the
  size a HUD is read the silhouette is the whole picture.
* **11 materials** — iron, steel, blued steel, silver, pewter, brass, bronze,
  copper, gold, oak, card. Each is a different *construction* — hammered,
  brushed, cast, polished, burnished, grained — not one surface re-tinted.
* **7 worked rims** — chamfer, beading, cable, dentil, reeding, knurling,
  guilloche. The rim is what decides whether a frame reads as metal or as a
  recoloured rectangle.
* **6 gauge terminations** — boss, finial, flare, cusp, socket, spur.
* **8 devices** — stud, bolt, rosette, volute, quatrefoil, fleuron, bracket,
  trefoil. One is struck in the centre of each character's plate; the same
  shapes serve as corner fixings at small size.

**42 authored entities**, and because they combine, **36,960 distinct
escutcheons**. That second number is arithmetic — the one that matters is the
first, and every one of the 42 was authored one by one in code.

### Nothing is configured

Escutcheon reads the database you already have.

* The **plate form** comes from the class archetype, derived from that class's
  own level-1 parameters. Two characters of one class carry the same shape,
  because they hold the same office — that sharing is deliberate.
* The **material** comes from the class and the character's seniority within it,
  so two characters of one class are the same shape in different metal, and the
  first several members of any class cannot collide.
* The **device** comes from the character's own name. Adding somebody to the
  party later never re-strikes anyone else's furniture.
* The **rim, terminations and temper** are the house style — one decision for the
  whole game, so the set always looks like a single workshop made it.

On the stock RPG Maker MZ project, with no configuration at all, the starting
party of four resolves to four different plate shapes, four different metals and
four different devices.

---

## Installation

1. Copy the five files from `js/plugins/` into your project's `js/plugins/`.
2. Turn all five on in the Plugin Manager.
3. That is the whole installation. The party HUD appears on the map immediately.

**Load order does not matter.** The files resolve each other on first use, not at
load time, so dragging the folder in and letting the Plugin Manager sort them
alphabetically works. This is tested in exactly that order.

---

## Compatibility

Escutcheon touches **two** core engine methods, both by extension with the
original saved and called, and **replaces none**:

| Method | How |
| --- | --- |
| `Scene_Map.prototype.createAllWindows` | extended, original saved and called |
| `Scene_Map.prototype.update` | extended, original saved and called |
| `Scene_Map.prototype.csafCreateEscutcheonHud` | new method, added |

Nothing else in the engine is patched, so another plugin that patches the same
two methods keeps working. The HUD is mounted *below* the window layer, so a
message box covers it rather than the other way round.

Tested alongside stock RPG Maker MZ with no other plugins, in the engine, with
zero console errors.

### Performance

A HUD is on screen for the entire game, so this one does no drawing during a
frame at all.

Each character's card is rendered **twice, once**, at construction: once with the
gauges empty and once with them full. A value is then shown by moving a crop over
the full version. Changing a character's HP costs four numbers on a rectangle —
no canvas work, no allocation, no new display object.

Measured in the engine on the muster scene: **2 draw calls per frame, 0 texture
uploads, 0 bitmap redraws, 0 stock windows drawn, and 0 display-object growth
over 90 frames**, with the update half of the frame at 0.031 ms mean against a
2 ms budget.

---

## Plugin commands

| Command | What it does |
| --- | --- |
| **Show HUD** / **Hide HUD** | Show or hide the party HUD on the map. Persists in the save. |
| **Open muster** | A full-screen view of the whole party's furniture. |
| **Restyle the house** | Change the rim, terminations and temper for the whole game at once. |

## Plugin parameters

House rim · house terminations · temper · HUD visible at start · HUD corner ·
card height · gauge column width.

Blank numeric fields fall back to their default rather than to zero, and a rim or
termination name that does not exist falls back to a real one instead of silently
drawing nothing.

---

## Saves

The house style and the HUD's visibility are saved, so a game restyled at runtime
reloads restyled. Nothing else persists — every plate is rebuilt from your
database when a scene is created — so a save made before you installed this
plugin loads fine, and a save made with it loads fine in a project where it has
been removed.

---

## What this is not

* It is not a HUD *builder*. There is no drag-and-drop editor and no layout tool.
  If you already own one you like, keep it — this draws the furniture that goes
  in it.
* It ships no art. If you want a specific painted shield, paint it; this
  generates worked metal, which is a different thing.
* It draws characters' plates and gauges. It does not draw maps, battles,
  menus or windows.

---

## Support

Questions, bugs and feature requests go through the store page you bought this
from.

---

Escutcheon is written by Core Systems Asset Factory.
AI disclosure: the code and the generated graphics are AI-authored. See the store
listing for the full declaration.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
