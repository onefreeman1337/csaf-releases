# Planchette for Godot 4: 48 Spirit Boards Drawn in Code — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Planchette for Godot 4: 48 Spirit Boards Drawn in Code  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Docs published:** 2026-11-29


---

# Planchette for Godot 4: 48 Spirit Boards Drawn in Code

Spirit boards for a Godot 4 game that spell any word in front of the player. The planchette glides from letter to letter with a
trembling hand, rests on each one while it shows through the glass, and the spelled text gathers on a plaque under the board. It
also answers questions with YES or NO (or stays silent), lets a spirit give its name and says GOODBYE. Every call hands your game
a reading at once, so the game can act on the answer before the planchette arrives.

Every board, letter, ornament and planchette is drawn by code from a style resource. No image files ship. Recolour a board with
one property; spell any string of letters A to Z and digits.

Made with Godot 4.7.2 (both renderers: Forward+ and Compatibility). Older Godot versions were not run.

## Install

1. Copy `godot/addons/planchette/` into your project's `addons/` folder. There is no plugin to enable.
2. Add a preset scene from `addons/planchette/presets/` to a scene, or create a `SpiritBoard2D` node and give it a style from
   `addons/planchette/styles/`.
3. Run. The board spells its `message` when it enters the game.

The `godot/` folder is also a complete demo project: open it in Godot 4.7 and press Play. Left and Right change the style, Up and
Down the layout; type a word and press Enter to spell it; the Ask, Consult and Goodbye buttons run the other three readings.

## The 48 presets

12 styles x 4 layouts. Preset ids are `<style>_<layout>`, for example `parlour_arch` or `neon_wheel`.

Layouts: `arch` (two arched rows of letters, a row of digits, YES and NO above, GOODBYE below), `wheel` (letters round a ring,
digits on an inner ring, YES, NO and GOODBYE in the middle), `tablet` (a tall board, letters and digits in a 6 x 6 grid), `fan`
(a half disc: three arcs of letters and digits over a base with YES, GOODBYE and NO).

Styles: `parlour` (Parlour Maple), `ebony` (Ebony and Gold Leaf), `bone` (Bone and Crimson), `slate` (Schoolroom Slate), `neon`
(Neon Seance), `pixel` (Pixel Arcade Board), `scorched` (Scorched Birch), `brass` (Engraved Brass), `glass` (Stained Glass
Chapel), `occult` (Amethyst Circle), `blood` (Scratched in Blood), `cardboard` (Cardboard and Crayon).

## Using it from code

```gdscript
var board: SpiritBoard2D = $SpiritBoard2D
var r := board.spell("BENEATH THE WILLOW")  # r["spelled"] == "BENEATH THE WILLOW", r["duration"] in seconds
board.letter_reached.connect(func(token, index): print("reached ", token))
board.spell_finished.connect(func(reading): print(reading["summary"]))

var answer := board.ask("Is the treasure under the oak?")  # answer["answer"] is "yes", "no" or "silence"
var spirit := board.consult()           # spirit["spirit"]["name"], spirit["spirit"]["temper"]
board.say_goodbye()
```

Methods: `spell(text)`, `ask(question)`, `consult(seed = -1)`, `say_goodbye()` (each returns the reading), `reading()`,
`is_moving()`, `finish_now()`, `token_position(token)` (where a letter, digit, YES, NO or GOODBYE sits, in the node's space),
`tokens()`. Signals: `spell_started(reading)`, `letter_reached(token, index)`, `spell_finished(reading)`.

Letters A to Z and digits are visited; a space rests the planchette; any other character is skipped and listed in
`reading["skipped"]`. The same `board_seed` and question always give the same answer, and the same seed always gives the same
spirit.

The reading: `style`, `layout`, `seed`, `mode` (spell, ask, consult, goodbye), `text`, `spelled`, `skipped`, `tokens` (each
`token`, `index`, `position`), `answer` (yes, no, silence, goodbye or empty), `question`, `spirit` (`name`, `temper`, `seed`),
`duration`, `summary`. A spirit's temper is one of twelve keys, the same in every style: kindly, restless, mournful,
mischievous, watchful, lost, jealous, protective, hungry, wise, playful, vengeful.

## Properties of SpiritBoard2D

`board_style` (a PlanchetteStyle), `layout` (arch, wheel, tablet, fan), `message` (spelled on ready), `board_seed`, `board_width`
(pixels at layout arch, 160 to 1200; the other layouts keep the same proportions), `speed` (0.1 to 4), `pause` (seconds on each
letter), `wobble` (the trembling hand), `show_message` (the plaque), `ink_tint` (overrides the letters' colour while its alpha is
above 0), `letter_font` (optional: write the letters with a font instead of the drawn strokes), `spell_on_ready`.

## Properties of PlanchetteStyle (duplicate a .tres to make your own board)

Board: `shape` (rect, rounded, notched, tombstone, oval, scalloped, rough), `ground_color`, `ground_edge`, `patterns` (any of
grain, marble, brushed, slate, flutes, dust, circle, vignette, panes), `pattern_color`, `panes`, `border` (none, double, gilt, dots,
frame, glowline). Letters: `ink`, `accent`, `highlight`, `letter_form` (sans, roman, gothic, deco, script, square), `weight`,
`line_mode` (ink, glow, chalk, burn, engrave, scratch, crayon, pixel, glass), `glow`, `palette`, `upright`. Ornament: `ornament`
(none, sunmoon, stars, eye, flourish, bones), `ornament_color`. Planchette: `pointer` (heart, teardrop, triangle, crystal,
arrow, coin), `pointer_color`, `pointer_edge`, `window_color`.

## Renderers and cost

Every preset was photographed under Forward+ and Compatibility on Godot 4.7.2. The board, its letters and ornaments are drawn once
onto internal layers when the board is laid out; each frame redraws only the planchette. On the test machine a single board
measured under 5 ms a frame under both renderers, and fifty boards spelling at once measured over 100 ms a frame under Forward+,
so a handful at a time is the intended use.

## Licence

See LICENSE.txt. The two demo fonts are SIL Open Font License typefaces and are not used by the boards.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
