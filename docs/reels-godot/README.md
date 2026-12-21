# Reels for Godot 4: 48 Slot Machines Drawn in Code, With Checked Pay Tables and a Result for Every Spin — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Reels for Godot 4: 48 Slot Machines Drawn in Code, With Checked Pay Tables and a Result for Every Spin  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Docs published:** 2026-12-21


---

# Reels for Godot 4: 48 slot machines drawn in code

Reels is a Godot 4.7 addon with 48 playable slot machines drawn entirely by GDScript `_draw()` code: 8 symbol themes
(Fruit, Gems, Royals, Runes, Sea, Desert Relics, Candy, Space) on 6 cabinets (Upright, Slant Top, Bar Top, Tall Video,
Bell, Deluxe). Each machine has its own reel strips and pay table, and its return to player is computed EXACTLY (no
simulation); the 3-reel machines are also checked by playing every one of their 13,824 stop combinations. It runs under
Forward+ and Compatibility. The only files that are not code are two open-licence fonts.

Play money only: nothing in this pack takes, holds or pays real money, and it is not made for a real-money product.
No machine, theme or name in it is a real slot title, casino, studio or brand.

## What is inside

- `addons/reels/` - the addon. Copy this one folder into your project.
  - `reels_machine.gd` - `ReelsMachine` (Node2D): one playable machine.
  - `reels_style.gd` - `ReelsStyle` (Resource): one machine design (theme, cabinet, reels, colours, name, maths seed).
  - `reels_math.gd` - `ReelsMath`: reel strips, pay tables, the line and scatter rules, spins and the exact return.
  - `reels_symbols.gd` - `ReelsSymbols`: the symbol artwork, all 80 symbols drawn in code (8 themes x 10).
  - `reels_preview.gd` - the script every preset scene uses.
  - `reels.gd` - `Reels`: every style by id (`Reels.style(id)`, `Reels.machine(id)`, `Reels.ids()`).
  - `styles/<theme>/<id>.tres` - the 48 machine styles.
  - `presets/<theme>/<id>.tscn` - the 48 preset scenes, one machine each, shown a moment into a winning spin.
  - `fonts/` - Reels-Marquee.woff2 (Cormorant Garamond) and Reels-Label.woff2 (Alegreya Sans), SIL OFL 1.1, licence
    text beside each.
- `demo/demo.tscn` - THE GAME CORNER: every machine, one at a time, its pay table and exact return beside it.

## Install

1. Copy `addons/reels/` into your project's `addons/` folder. There is no plugin to enable.
2. Keep it at `addons/reels/` and keep it whole: the style and preset files name their scripts by that path, and the
   fonts are found beside `reels_symbols.gd`. If a style or font cannot load, the addon prints an error naming the file.

Tested on Godot 4.7.2 (Windows) under Forward+ and Compatibility. Older Godot versions were not run.

## Quick start

```gdscript
var m := Reels.machine("orchard_bells")     # or ReelsMachine.new() with m.style = Reels.style("orchard_bells")
m.position = Vector2(400, 360)
m.scale = Vector2.ONE * 600.0 / m.box_size().y   # 600 pixels tall, whatever the cabinet
add_child(m)
m.spin_finished.connect(func(result): print("won ", result.total))
m.spin()
```

Or drop any `presets/<theme>/<id>.tscn` into a scene. Run a preset on its own (F6) and press SPACE or click to spin it.

## Taking the player's input

A machine reads no keys, clicks or touches itself: when it spins is your game's decision. Call `spin()` from a Button, a key
or anything else. To make the buttons painted on the cabinet work, ask the machine which one was pressed:

```gdscript
func _unhandled_input(event):
	if event is InputEventMouseButton and event.pressed:
		match m.button_at(m.make_input_local(event).position):
			"spin": m.spin()
			"bet_up": m.line_bet += 1
			"bet_down": m.line_bet -= 1
			"lines": m.lines_played = 1
```

The preset scenes and the demo are examples of both ways.

## The rules

- Symbols 0 to 7 are the pay symbols, lowest to highest. 8 is the WILD, 9 the SCATTER.
- 3-reel machines show 3 rows and play 5 lines; 5-reel machines show 3 rows and play 20 lines (`ReelsMath.LINES_3`,
  `ReelsMath.LINES_5`).
- A line is read from the left. For each pay symbol, the run is how many reels in a row, from the left, show that symbol or
  a wild; the line pays the best of those runs (3 or more) times the line bet. A line of wilds pays as the top symbol.
- Scatters pay wherever they land: 2 or more in view pay a multiple of the total bet (line bet x lines).

## The win celebration

When a spin wins, every winning line lights behind its symbols with a frame round each winning cell; after 1.6 seconds
the lines take turns, one every 0.9 seconds. The WIN meter counts up and coins spill from the chute into the tray. A win
of 8 times the total bet or more shows a BIG WIN ribbon (40 times or more: MEGA WIN). The ribbon takes a reel row the win
does not use (the bottom row, or the top row when the win uses the bottom one) and is left out when the win touches both
the top and the bottom row; set `win_ribbon` to false to turn it off. The `win(amount)` signal fires as the
celebration starts, so your own sound or screen effect can ride on it.

## ReelsMachine

| member | what it does |
| --- | --- |
| `style: ReelsStyle` | the design; setting it rebuilds the machine and its maths. Editing the style's properties in code or in the inspector redraws the machine (a new seed, reel count or target return rebuilds its maths) |
| `credits: int` | play-money credits on the machine (500 by default) |
| `line_bet: int` | 1 to 10 |
| `lines_played: int` | 1 up to the machine's lines (5 or 20); 0, or more than it has, plays them all |
| `spin_time: float` | seconds before the first reel stops (0.7) |
| `stop_gap: float` | seconds between reel stops (0.22) |
| `win_ribbon: bool` | the BIG WIN / MEGA WIN ribbon on a big win (on by default); false turns it off |
| `topper_value: int` | the number on the Deluxe cabinet's topper: -1 (the default) counts up by itself as a decoration no spin ever pays; 0 or more shows your own figure, such as a jackpot your game keeps |
| `spin() -> bool` | charge line_bet x lines and spin; false while spinning or short of credits |
| `spin_to(stops: Array) -> bool` | spin to chosen stops (a tutorial, a cutscene, a test); charges the bet too |
| `seed_spins(value: int)` | seed the machine's random source so spins repeat |
| `is_spinning() -> bool` | true while any reel moves |
| `box_size() -> Vector2` | the machine's box at scale 1, centred on the node; scale and turn the node as you like |
| `show_win_moment(stops: Array, t: float)` | show a finished win at a fixed moment (attract modes, screenshots) |
| `button_at(point: Vector2) -> String` | the painted button under a point in the machine's own coordinates: "bet_down", "bet_up", "lines", "spin" or "" |
| `refresh()` | redraw every layer now; the machine does this itself when its style or pay table changes |
| `machine: Dictionary` | the maths: strips, pays, scatter_pays, lines, rtp, line_rtp, scatter_rtp, line_hit |
| `result: Dictionary` | the last spin: grid, wins, scatters, scatter_win, line_win, total_bet, total, stops |
| signals | `spin_started(total_bet)`, `reel_stopped(reel)`, `spin_finished(result)`, `win(amount)` |

## ReelsStyle (every preset is one; edit a copy to make your own)

| property | what it sets |
| --- | --- |
| `theme` | 0 Fruit, 1 Gems, 2 Royals, 3 Runes, 4 Sea, 5 Desert Relics, 6 Candy, 7 Space: the ten symbols, and the crest on top, the name panel's outline and the reel window's surround |
| `cabinet` | 0 Upright (lever), 1 Slant Top, 2 Bar Top, 3 Tall Video, 4 Bell (lever), 5 Deluxe (a topper with a number, see `topper_value`) |
| `reels` | 3 (5 lines) or 5 (20 lines) |
| `machine_name` | the name lettered on the marquee |
| `body_color` `trim_color` `accent_color` `reel_color` `bulb_color` `line_color` | the cabinet, the metal trim, the marquee and WILD plaque, the reel strips, the bulbs, the lit win lines |
| `math_seed` | the seed the reel strips and pay table are built from (same seed, same maths) |
| `target_rtp` | the return the pay table is tuned to, 0.5 to 1.2 |

## ReelsMath

`build(seed, reels, target)` builds a machine's maths; `rtp(m)` returns its exact return
(`{rtp, line_rtp, scatter_rtp, line_hit}`); `tune(m, target)` re-tunes the pay table in whole line bets and returns the
exact return reached; `spin(m, rng, line_bet, lines)` and `evaluate(m, grid, line_bet, lines)` play and judge;
`grid_for(m, stops)`, `line_pay(m, symbols)`, `reel_probs(m)`; `exhaust3(m)` plays every stop of a 3-reel machine;
`simulate(m, n, seed)` plays n seeded spins; `stops_showing(m, symbol, row, run)` and `stops_on_line(m, symbol, line, run)`
find stops for a scripted win (pass them to `spin_to()`).

## Preset scenes (reels_preview.gd)

| property | what it sets |
| --- | --- |
| `style` | the machine's ReelsStyle |
| `fit_height` | the machine's height on screen (300) |
| `showcase_symbol` | the symbol lined up for the preview, 0 to 7 pay symbols or 8 wild |
| `showcase_run` | how many reels from the left it runs, 3 to 5 |
| `showcase_line` | the payline it is lit on: 0 middle, 1 top, 2 bottom, 3 V, 4 inverted V (on 3 reels: 3 the diagonal from the top left down, 4 the diagonal from the bottom left up) |
| `moment` | seconds into the win celebration the preview shows |

## The demo

Open the project and press Play. SPACE or a click on the machine spins (its painted BET and LINES buttons work too); LEFT / RIGHT changes
machine; UP / DOWN changes the line bet; T re-tunes the pay table to 85, 90, 92, 95 or 98% and prints the new exact return.

## The 48 machines

The exact return of every machine below is 89.78% to 97.30% with all lines played. For the 20 3-reel
machines, playing all 13,824 stop combinations gives the same figure (no difference at all).
"One line pays" is the exact chance that one given line wins on a spin.

| id | name | symbols | cabinet | reels / lines | exact return | one line pays | top line pay |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `orchard_bells` | Orchard Bells | Fruit | Upright | 3 / 5 | 89.78% | 3.77% of spins | 129 x line bet |
| `cherry_parlour` | Cherry Parlour | Fruit | Slant Top | 5 / 20 | 96.81% | 3.54% of spins | 1842 x line bet |
| `lemon_counter` | Lemon Counter | Fruit | Bar Top | 5 / 20 | 96.12% | 3.40% of spins | 1870 x line bet |
| `vine_tower` | Vine Tower | Fruit | Tall Video | 5 / 20 | 95.34% | 3.58% of spins | 1989 x line bet |
| `brass_orchard` | Brass Orchard | Fruit | Bell | 3 / 5 | 93.74% | 3.83% of spins | 142 x line bet |
| `fruit_hall_royale` | Fruit Hall Royale | Fruit | Deluxe | 5 / 20 | 92.66% | 3.46% of spins | 2080 x line bet |
| `velvet_facets` | Velvet Facets | Gems | Upright | 5 / 20 | 92.38% | 3.23% of spins | 2152 x line bet |
| `amethyst_vault` | Amethyst Vault | Gems | Slant Top | 5 / 20 | 90.81% | 3.45% of spins | 2103 x line bet |
| `cut_and_polish` | Cut and Polish | Gems | Bar Top | 3 / 5 | 90.22% | 3.75% of spins | 120 x line bet |
| `prism_tower` | Prism Tower | Gems | Tall Video | 5 / 20 | 97.30% | 3.37% of spins | 1976 x line bet |
| `jewellers_bell` | Jeweller's Bell | Gems | Bell | 3 / 5 | 95.96% | 3.80% of spins | 149 x line bet |
| `gemcutters_gallery` | Gemcutter's Gallery | Gems | Deluxe | 3 / 5 | 95.07% | 3.74% of spins | 113 x line bet |
| `gilded_court` | Gilded Court | Royals | Upright | 3 / 5 | 94.36% | 3.68% of spins | 126 x line bet |
| `knaves_table` | Knave's Table | Royals | Slant Top | 5 / 20 | 92.75% | 3.41% of spins | 1872 x line bet |
| `card_room` | Card Room | Royals | Bar Top | 5 / 20 | 91.72% | 3.32% of spins | 2242 x line bet |
| `ace_high_tower` | Ace High Tower | Royals | Tall Video | 5 / 20 | 91.02% | 3.58% of spins | 1868 x line bet |
| `old_court_bell` | Old Court Bell | Royals | Bell | 3 / 5 | 90.30% | 3.73% of spins | 135 x line bet |
| `throne_room_deluxe` | Throne Room Deluxe | Royals | Deluxe | 5 / 20 | 96.66% | 3.62% of spins | 2159 x line bet |
| `rune_hall` | Rune Hall | Runes | Upright | 5 / 20 | 95.74% | 3.53% of spins | 2304 x line bet |
| `stone_circle` | Stone Circle | Runes | Slant Top | 5 / 20 | 95.38% | 3.47% of spins | 2554 x line bet |
| `skalds_bench` | Skald's Bench | Runes | Bar Top | 3 / 5 | 93.68% | 3.78% of spins | 125 x line bet |
| `northern_lights` | Northern Lights | Runes | Tall Video | 5 / 20 | 93.35% | 3.61% of spins | 2064 x line bet |
| `carved_bell` | Carved Bell | Runes | Bell | 3 / 5 | 92.14% | 4.20% of spins | 126 x line bet |
| `elder_hall_deluxe` | Elder Hall Deluxe | Runes | Deluxe | 3 / 5 | 91.21% | 4.01% of spins | 155 x line bet |
| `tide_pool` | Tide Pool | Sea | Upright | 3 / 5 | 90.15% | 3.88% of spins | 138 x line bet |
| `harbour_lights` | Harbour Lights | Sea | Slant Top | 5 / 20 | 96.95% | 3.24% of spins | 2757 x line bet |
| `coral_bar` | Coral Bar | Sea | Bar Top | 5 / 20 | 95.61% | 3.47% of spins | 1969 x line bet |
| `deep_blue_tower` | Deep Blue Tower | Sea | Tall Video | 5 / 20 | 94.74% | 3.60% of spins | 2253 x line bet |
| `mariners_bell` | Mariner's Bell | Sea | Bell | 3 / 5 | 93.88% | 3.65% of spins | 122 x line bet |
| `sunken_gallery` | Sunken Gallery | Sea | Deluxe | 5 / 20 | 92.81% | 3.24% of spins | 2105 x line bet |
| `sand_palace` | Sand Palace | Desert Relics | Upright | 5 / 20 | 91.71% | 3.74% of spins | 2386 x line bet |
| `lapis_temple` | Lapis Temple | Desert Relics | Slant Top | 5 / 20 | 90.97% | 3.45% of spins | 2031 x line bet |
| `oasis_bar` | Oasis Bar | Desert Relics | Bar Top | 3 / 5 | 90.10% | 3.93% of spins | 148 x line bet |
| `obelisk_tower` | Obelisk Tower | Desert Relics | Tall Video | 5 / 20 | 97.05% | 3.17% of spins | 1983 x line bet |
| `scarab_bell` | Scarab Bell | Desert Relics | Bell | 3 / 5 | 96.24% | 3.75% of spins | 111 x line bet |
| `sun_court_deluxe` | Sun Court Deluxe | Desert Relics | Deluxe | 3 / 5 | 95.38% | 3.88% of spins | 135 x line bet |
| `sweet_shop` | Sweet Shop | Candy | Upright | 3 / 5 | 93.89% | 3.91% of spins | 116 x line bet |
| `gumdrop_lane` | Gumdrop Lane | Candy | Slant Top | 5 / 20 | 92.62% | 3.67% of spins | 1685 x line bet |
| `sugar_counter` | Sugar Counter | Candy | Bar Top | 5 / 20 | 91.97% | 3.21% of spins | 2195 x line bet |
| `lollipop_tower` | Lollipop Tower | Candy | Tall Video | 5 / 20 | 90.74% | 3.15% of spins | 1917 x line bet |
| `candy_bell` | Candy Bell | Candy | Bell | 3 / 5 | 89.97% | 3.71% of spins | 109 x line bet |
| `confection_hall` | Confection Hall | Candy | Deluxe | 5 / 20 | 96.80% | 3.45% of spins | 2245 x line bet |
| `orbit_lounge` | Orbit Lounge | Space | Upright | 5 / 20 | 96.15% | 3.34% of spins | 1948 x line bet |
| `comet_parlour` | Comet Parlour | Space | Slant Top | 5 / 20 | 95.31% | 3.41% of spins | 2332 x line bet |
| `star_bar` | Star Bar | Space | Bar Top | 3 / 5 | 93.88% | 3.91% of spins | 143 x line bet |
| `launch_tower` | Launch Tower | Space | Tall Video | 5 / 20 | 93.33% | 3.64% of spins | 2105 x line bet |
| `moon_bell` | Moon Bell | Space | Bell | 3 / 5 | 91.76% | 3.73% of spins | 122 x line bet |
| `galaxy_deluxe` | Galaxy Deluxe | Space | Deluxe | 3 / 5 | 90.81% | 3.63% of spins | 137 x line bet |

## Renderers

Every preset was photographed under Forward+ and Compatibility (OpenGL 3, also the web renderer) with zero error lines.
Everything is drawn with CanvasItem draw calls; there are no shaders to compile.

## Drawing cost

A machine keeps what it drew between frames. The cabinet, the glass and the reel window are drawn once, and again only
when something on them changes (a meter, the chasing lights, the lever); while the reels spin, each reel redraws only the
symbol coming into view, and a machine standing idle never redraws its body or its reels. Each machine draws its ten
symbols once into a small texture at the size they show on screen, so a reel cell is one textured quad, and the lights
and the coin spill are quads of one shared disc. The cost grows with the number of machines on screen. Measured with
Godot 4.7.2 on the integrated AMD Radeon the pack was built on, vsync off: one machine spinning and re-spinning, under 5 ms
a frame on average under either renderer; every style at once (48 machines) spinning and re-spinning at 1920 x 1080 for 300 frames: under 250 ms a frame on average with Forward+ and under 200 with Compatibility.
To force a full redraw (after drawing code of your own changed what a layer shows), call `refresh()`.

## Licence and credits

See LICENSE.txt: use in any number of games, edit freely; the files are not resold or redistributed as a pack. The two fonts are SIL OFL 1.1 and keep their own licence (addons/reels/fonts/OFL-*.txt).
The code and symbol designs were written with AI assistance.

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
