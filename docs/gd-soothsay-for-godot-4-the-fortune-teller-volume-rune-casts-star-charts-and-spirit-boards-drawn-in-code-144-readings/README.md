# Soothsay: 144 Fortune Telling Presets for Godot 4 — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Soothsay: 144 Fortune Telling Presets for Godot 4  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Docs published:** 2026-12-04


---

# Soothsay for Godot 4

**The fortune teller volume: three addons, 144 readings, one Godot 4.7 project.** Version 1.0.0 · Core Systems Asset Factory

Soothsay puts three kinds of fortune telling into a Godot 4 game. Each is drawn at runtime by code (no image files in any
addon), and each call hands your game a reading object at once, so the game can act on the answer while the player watches it
happen:

| part | folder | what it does | presets |
| --- | --- | --- | --- |
| **Runecast** | `addons/runecast/` | rune stones thrown onto a cloth and read where they fall: 12 generated alphabets, 4 spreads (norns, cross, wheel, scatter), face up or down, upright or reversed | 48 casts |
| **Starchart** | `addons/starchart/` | star charts that draw themselves: rings, houses, signs, seven bodies and their aspects, 12 styles in 4 chart kinds (natal, dome, dial, astrolabe), from a seed or a date | 48 charts |
| **Planchette** | `addons/planchette/` | spirit boards that spell any word: the planchette glides letter to letter, answers YES or NO, lets a spirit give its name, says GOODBYE; 12 styles in 4 layouts | 48 boards |

Every reading carries meaning keys that are the same in every style (24 rune meanings, 12 sign meanings, 12 spirit tempers),
so game logic written for one look works with all of them.

## Install

Copy the folder of each part you want from `godot/addons/` into your project's `addons/` folder. None needs a plugin enabled.
Then follow that part's own Readme, which ships unchanged in `docs/`:

- `docs/Runecast_Readme.md`: a RuneCast2D node, a rune set from `addons/runecast/sets/`, `cast()`.
- `docs/Starchart_Readme.md`: a StarChart2D node, a style from `addons/starchart/styles/`, `draw_chart()`.
- `docs/Planchette_Readme.md`: a SpiritBoard2D node, a style from `addons/planchette/styles/`, `spell()`, `ask()`, `consult()`.

The three addons have no name in common (no shared class, autoload or input action), so any two or all three install side by side.

## Using them together

Each call returns its reading at once; each node also signals when its animation comes to rest. A fortune teller that reads
all three in turn (`stones` and `sky` are variables of your script, so the lambdas can set them; `godot/soothsay/reading_room.gd`
is the full version):

```gdscript
var spirit: Dictionary = board.consult(seed)["spirit"]   # {"name", "temper", "seed"}
board.spell_finished.connect(func(_r): stones = runes.cast(seed), CONNECT_ONE_SHOT)
runes.cast_finished.connect(func(_r): sky = chart.draw_chart(seed), CONNECT_ONE_SHOT)
# then: stones["stones"][i]["slot"] / ["meaning"] / ["reversed"], sky["ascendant"]["meaning"], sky["dominant"]
```

## The project

Open `godot/project.godot` and press F5. The menu opens each part's own demo (every set, style, spread, kind and layout in it)
and **the Reading Room**: the three at one table. A spirit gives its name on the board, three stones fall for past, present and
future, a chart draws itself, and the scene writes one fortune from the three readings (Space a new reading, Enter ask the board
a question, Left and Right change the room between six matched sets of board, stones and chart). F10 comes back to the menu
from any demo. The menu and the Reading Room (`godot/soothsay/`) are demo code; your game does not need them.

## Renderers and versions

Every preset of the three parts was run and photographed under **Forward+** and **Compatibility** (OpenGL 3, the web
renderer) in Godot **4.7.2**, in this one project, with zero shader or script errors under either. Earlier Godot 4 versions
were not run.

**Windows and Compatibility.** This project runs Compatibility over ANGLE (Direct3D 11) on Windows:
`rendering/gl_compatibility/driver.windows="opengl3_angle"` in `godot/project.godot`. On our test machine's AMD Radeon, the menu
with all three addons' finished drawings on screen at once made the native AMD OpenGL driver time out in 4 runs of 4; over ANGLE
on the same card it ran clean. Each addon on its own ran clean on the native driver. If your game shows two or more of these
drawings at once under Compatibility on Windows, use the same setting. Forward+ and other platforms are not affected by it.

## A game prop

The readings are picked from a seed. The charts are not astronomically accurate and the readings are not real astrology or
divination; no board claims to contact anyone.

## Licence

See LICENSE.txt: use it in any number of games, edit it freely; no resale or redistribution of the files as a pack; no AI
training. The demo fonts (`godot/demos/*/fonts/`) are SIL Open Font License typefaces outside the pack licence.

This volume is AI-generated: every script, set, style and preset, the demos, the menu and the Reading Room were written by an AI.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
