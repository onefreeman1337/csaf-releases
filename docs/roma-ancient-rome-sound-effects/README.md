# Roma: Ancient Rome Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Roma: Ancient Rome Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/roma-ancient-rome-sound-effects  
**Docs published:** 2026-12-20


---

# Roma: Ancient Rome Sound Effects

**281 sound effects for a game set in ancient Rome: legions marching, the shield wall and the testudo, javelins, horns and siege engines, gladiators and their nets, lions and the lifts under the arena, a crowd that turns, the verdict, the baths, the tavern and a wax tablet interface.**

- **The legion:** one stride in step on road, earth and sand, by a squad, a century and a cohort; three marching loops, the order and the halt; hobnails on marble and gravel; the shield raised, grounded and bashed at three strengths; a shield wall that locks, steps forward (looped), takes a charge and opens; a testudo that forms, shuffles (looped) and breaks apart under a few stones, many or a storm; the short sword drawn, thrust, parried and stopped by a shield; iron plates put on and buckled.
- **Volleys, signals and camp:** the heavy javelin thrown, in a shield, on iron, in the earth and bending; volleys from one rank, a century and a cohort; the big curved horn blown once, twice and three times, held long, falling away and far off; the straight trumpet's attack and recall; the eagle standard raised, planted and falling; stakes, ditch, tent rope, grain mill; a ballista wound in four clicks and released; a stone thrower.
- **Gladiators:** the net gathered, whirled (looped), thrown and pulled tight; the trident, the curved sword, the wooden training sword; helm struck, visor shut and lifted; feet, slides and falls on sand; the salute, and the wooden sword that gives a gladiator freedom.
- **Beasts and arena machines:** one lion's roar at three distances, growls (one looped), a charge; bears, leopards, chains; a cage gate unbarred, hauled up (looped) and dropped; the lift under the arena, its trapdoor and the great gate.
- **The crowd and the verdict:** the arena waiting, restless and on its feet (looped), gasps, cheers, an eruption, the crowd turning on you, clapping, stamping (looped); the silence, the wait (looped), spared or condemned; five steps of the crowd's favour, and favour lost.
- **Baths, tavern, workshop and house:** cold pool, wading at three depths, steam, oil and strigil, the furnace, a fountain, the aqueduct; amphorae, wine, dice, mosaic tiles, marble chiselled and sawn (looped), an oil lamp, a door knocker, an ox cart (looped).
- **Wax tablet interface and game feel:** tablet, stylus, seal, scroll, counting board, menu sounds, a bronze decree, quests, a rank gained, a building finished, a turn begun, triumph, defeat, two omens, danger, and a save at the household shrine.
- **Places:** a legion camp at night, a forum at midday, the Colosseum before the games, the corridors under the arena, a bath house and a tavern in the evening, each an eight second loop. None of the six carries a horn, a roar, a verdict, dice, a splash or a bird, so those are always your own cue. The small sounds each one does carry are listed under "What the place loops carry".

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Legion** (66)
- **Volleys, signals and camp** (42)
- **Gladiators** (29)
- **Beasts and arena machines** (30)
- **Arena crowd and verdict** (24)
- **Baths and water** (25)
- **Tavern, workshop and house** (28)
- **Wax tablet interface and game feel** (31)
- **Places** (6)

30 of the files are seamless loops (`*_loop`): `march_squad_loop`, `march_century_loop`, `march_cohort_loop`, `shield_wall_advances_loop`, `testudo_advances_loop`, `swords_beaten_on_shields_loop`, `grain_mill_turning_loop`, `ballista_winding_loop`, `net_whirled_loop`, `lion_growling_loop`, `cage_gate_raised_loop`, `arena_lift_rising_loop`, `arena_crowd_waiting_loop`, `arena_crowd_restless_loop`, `arena_crowd_on_its_feet_loop`, `arena_crowd_stamping_loop`, `verdict_awaited_loop`, `steam_room_loop`, `bath_furnace_burning_loop`, `fountain_running_loop`, `aqueduct_channel_loop`, `marble_sawn_loop`, `oil_lamp_burning_loop`, `loaded_cart_on_a_rutted_road_loop`, `legion_camp_at_night_bed_loop`, `forum_at_midday_bed_loop`, `colosseum_before_the_games_bed_loop`, `under_the_arena_bed_loop`, `bath_house_bed_loop`, `tavern_in_the_evening_bed_loop`.

## The march, by ground and by size

| ground | a squad | a century | a cohort |
| --- | --- | --- | --- |
| paved road | `march_on_road_squad_01` / `march_on_road_squad_02` (5534 Hz, 0.18 s) | `march_on_road_century_01` / `march_on_road_century_02` (4807 Hz, 0.25 s) | `march_on_road_cohort_01` / `march_on_road_cohort_02` (4323 Hz, 0.39 s) |
| packed earth | `march_on_earth_squad_01` / `march_on_earth_squad_02` (575 Hz, 0.20 s) | `march_on_earth_century_01` / `march_on_earth_century_02` (523 Hz, 0.25 s) | `march_on_earth_cohort_01` / `march_on_earth_cohort_02` (444 Hz, 0.39 s) |
| sand | `march_on_sand_squad_01` / `march_on_sand_squad_02` (2468 Hz, 0.22 s) | `march_on_sand_century_01` / `march_on_sand_century_02` (2121 Hz, 0.28 s) | `march_on_sand_cohort_01` / `march_on_sand_cohort_02` (1824 Hz, 0.44 s) |

The ground changes the sound and so does the number of men. Measured from the shipped files: of the 18 comparisons along the grid's rows and columns, every one differs by at least 9% in brightness or 18% in length (or both). Every cell has two takes and the figures are the mean of both; a single take can land nearer the next size than the means do, so choose the size first, then a random take inside it.

One file is one footfall of the whole group, so you set the pace: play one on every step of your unit's walk cycle, or use `march_squad_loop`, `march_century_loop` and `march_cohort_loop` where the pace is fixed (two strides a second, on paved road). The loops are the column passing a little way off, so they are duller than the footfalls: 4324 Hz against 5534 Hz for a squad, 3465 Hz against 4807 Hz for a century, 2591 Hz against 4323 Hz for a cohort. Crossfade when you change from one to the other.

**To bring the lion closer,** play `lion_roar_behind_the_walls`, then `lion_roar_in_the_tunnel` and `lion_roar_in_the_arena`. All three are the same roar; only the air and the stone between you change. They do not climb in loudness: like the rest of the pack they are levelled to one target, and they sit within 0.2 dB of each other. So set the distance with volume too: start the first one well down and bring each step up.

## 10 ladders: every scale moves in order

- **A shield bash, light, firm and full: each harder and brighter.** `scutum_bash_light` (540 Hz), `scutum_bash_firm` (1118 Hz), `scutum_bash_full` (2295 Hz).
- **Javelins landing: one rank, a century and a cohort, each a longer fall.** `pilum_volley_one_rank` (1.08 s), `pilum_volley_a_century` (1.89 s), `pilum_volley_a_cohort` (3.15 s).
- **Stones on the testudo: a few, many and a storm, each longer.** `stones_on_the_testudo_a_few` (0.92 s), `stones_on_the_testudo_many` (2.06 s), `stones_on_the_testudo_a_storm` (3.65 s).
- **The big horn blown once, twice and three times, all on one note.** `cornu_one_blast` (0.92 s), `cornu_two_blasts` (1.70 s), `cornu_three_blasts` (2.90 s).
- **The ballista winch, four clicks: each tighter and higher.** `ballista_tension_one` (980 Hz), `ballista_tension_two` (1294 Hz), `ballista_tension_three` (1657 Hz), `ballista_tension_four` (2153 Hz).
- **A column marching, as a squad, a century and a cohort: more men, a deeper sound.** `march_squad_loop` (4324 Hz), `march_century_loop` (3465 Hz), `march_cohort_loop` (2591 Hz).
- **One lion roar behind the walls, in the tunnel and in the arena: each one clearer.** `lion_roar_behind_the_walls` (456 Hz), `lion_roar_in_the_tunnel` (764 Hz), `lion_roar_in_the_arena` (1662 Hz).
- **The arena crowd waiting, restless and on its feet: each brighter.** `arena_crowd_waiting_loop` (710 Hz), `arena_crowd_restless_loop` (1664 Hz), `arena_crowd_on_its_feet_loop` (3616 Hz).
- **Five steps of the crowd's favour: each one higher than the last.** `crowd_favour_step_one` (624 Hz), `crowd_favour_step_two` (779 Hz), `crowd_favour_step_three` (956 Hz), `crowd_favour_step_four` (1472 Hz), `crowd_favour_step_five` (1942 Hz).
- **Wading into the pool at the ankle, the knee and the chest: deeper water, a duller sound.** `wade_ankle_deep` (3161 Hz), `wade_knee_deep` (1469 Hz), `wade_chest_deep` (566 Hz).

Play the rung that matches your game's state: a crowd meter at half plays `arena_crowd_restless_loop`. Measured from the shipped files: 23 moves from one rung to the next, 7 ladders each at least 8% apart in brightness per rung (the spectral centroid, the Hz figures above) and 3 at least 12% longer per rung (the seconds above); 0 failing. Two ladders run the other way on purpose: a bigger column marches deeper, and deeper water is duller to wade through. No ladder is a ladder of loudness, so turn a light bash or a far roar down in your own mixer. Those Hz figures are brightness, not pitch. The pitches, for comparison: the big curved horn sounds at 116 Hz, the straight trumpet at 262 Hz, the four ballista clicks at 210, 268, 342, 437 Hz, the five favour steps at 196, 262, 350, 466, 622 Hz, and the bowl at the household shrine at 494 Hz. Under each favour step a drum sounds an octave below the bronze, and the horn in `defeat` starts near 87 Hz and bends down.

## 11 systems, every state

- **A column on the march**: two taps of a staff and the first stride `march_order_given`, a century marching, looped `march_century_loop`, the halt `march_halts`
- **The shield wall**: the shields locking `shield_wall_locks`, the wall stepping forward, looped `shield_wall_advances_loop`, the wall opening `shield_wall_opens`
- **The testudo**: the shields going up and over `testudo_forms`, shuffling forward under them, looped `testudo_advances_loop`, breaking apart `testudo_breaks_apart`
- **The ballista**: the winch taking the strain `ballista_winding_starts`, winding, looped `ballista_winding_loop`, the release `ballista_released`
- **The net**: gathered in `net_gathered`, whirled overhead, looped `net_whirled_loop`, thrown `net_thrown_01` / `net_thrown_02`
- **The lift under the arena**: the capstan starting `arena_lift_starts`, the platform rising, looped `arena_lift_rising_loop`, arriving under the trapdoor `arena_lift_arrives`, jamming `arena_lift_jams`
- **The beast cage**: unbarred `cage_gate_unbarred`, the gate hauled up, looped `cage_gate_raised_loop`, the gate dropping `cage_gate_drops`
- **The verdict**: the arena falling silent `verdict_the_arena_falls_silent`, the wait, looped `verdict_awaited_loop`, spared `verdict_spared`, condemned `verdict_condemned`
- **The furnace under the baths**: stoked `bath_furnace_stoked`, burning, looped `bath_furnace_burning_loop`, damped `bath_furnace_damped`
- **A courtyard fountain**: the valve opened `fountain_valve_opened`, running, looped `fountain_running_loop`, the valve closed `fountain_valve_closed`
- **An oil lamp**: lit `oil_lamp_lit`, burning, looped `oil_lamp_burning_loop`, pinched out `oil_lamp_pinched_out`

Play the start, hold the loop for as long as the state lasts, then play the stop. The testudo is the clearest case: `testudo_forms` as the order is given, `testudo_advances_loop` while it holds, `stones_on_the_testudo_many` over the top when it is hit, then `testudo_breaks_apart`. The verdict has two endings: play `verdict_the_arena_falls_silent`, loop `verdict_awaited_loop` for as long as you want the player to sweat, then `verdict_spared` or `verdict_condemned`. Any two states of one system differ by at least 9% in brightness or 18% in length (length counts here because a start and a stop play once, at the length they ship), and every loop flag is read out of the rendered file. `shield_wall_locks` with `shield_wall_advances_loop`; `arena_lift_arrives` with `arena_lift_rising_loop`; `bath_furnace_stoked` with `bath_furnace_burning_loop`; `oil_lamp_lit` with `oil_lamp_burning_loop`: these pairs sit close in brightness and are told apart by length, so crossfade from one to the other.

Three of these sounds carry a detail worth knowing before you place them. `verdict_awaited_loop` has two low drum strokes in its four seconds, so fade your music under it or keep the two in time. `verdict_the_arena_falls_silent` ends with one small wooden knock in the quiet. Outside the systems, `lion_charges` ends with the lion landing on somebody: if your player can dodge, stop the file before its last half second and play `slide_on_arena_sand_01`.

## What the place loops carry

Each place loop is eight seconds, so anything in it comes round again. So that you do not double a cue of your own:

- `legion_camp_at_night_bed_loop`: wind, small fires, night insects, tent canvas and a sentry's twelve steps on gravel.
- `forum_at_midday_bed_loop`: many sandals on stone and a mason's eleven taps far off.
- `colosseum_before_the_games_bed_loop`: the stands filling, the sand raked six times, the awning creaking on its masts three times.
- `under_the_arena_bed_loop`: the crowd as a weight overhead, torches, drips and three soft rattles of chain.
- `bath_house_bed_loop`: water lapping stone, steam and six wet steps.
- `tavern_in_the_evening_bed_loop`: coals, a jar simmering and nine clay cups put down.

## Nobody speaks, and nothing here is a tune

There is no speech, no shouting, no chanting and no singing in the pack. The arena crowd is bands of filtered noise with claps and stamping feet: no recorded people, and no words. The lions, bears and leopards are synthesised too. The horns hold, repeat or bend one note per call, never a melody; in `triumph` and `games_opened_by_the_horn` two horns hold that note an octave apart. So the pack sits under your own voice acting and your own music.

## If you also own our other packs

Where this pack fills a role one of our other packs already fills, the two files were measured against each other. Every comparison below differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Hellas Heroes (Bronze Age Greece)**, 19 comparisons: a shield raised, bashed, locked into a wall and braced, a sword drawn, sheathed, parried, on a shield and on armour, a helmet, a javelin thrown and landing, a net, a trident, the arena gate, a slide and a fall on sand, an arena bed and a war camp.
- **Home Crowd Soccer (a modern stadium)**, 8 comparisons: a crowd erupting, roaring, clapping, gasping and let down, and the quiet, building and waiting loops.
- **Skald (Norse and Viking)**, 9 comparisons: a shield wall locked and braced, a shield bash, one horn blast, a long call and a far one, the signals to attack and fall back, and an army camp.
- **Sengoku (shinobi and samurai)**, 6 comparisons: a sword parried, a step on gravel, a great gate opening and closing, a scroll and a war camp.
- **Trail, Ranch and Fort (the Western)**, 5 comparisons: two marching loops, a stake driven, a gate unbarred and a gate slammed.
- **Duat (ancient Egypt)**, 6 comparisons: a tablet opened and closed, a scroll opened and rolled up, a clay jar broken and a camp at night.
- **Portcullis (dungeon mechanisms)**, 6 comparisons: a gate hauled up and dropped, and a machine starting, turning, stopping and jammed.
- **Leshy Village Rites (Slavic folk horror)**, 4 comparisons: a steam room, a burst of steam, a clay pot set down and a ring knocker.

That is 63 comparisons over 53 different sounds of this pack; every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in Hellas, Home Crowd, Skald, Sengoku, Trail, Ranch and Fort, Duat, Portcullis, Leshy and Joss (Chinese folk horror, which shares no role with this pack), and no file in this pack carries the samples of any of them. Hellas is Bronze Age Greece, with the chariots; this one is imperial Rome, with the legions and the Colosseum. Every one of them is on our itch page: https://csaf.itch.io/

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. 7 files sit 5 dB or more under the target; the quietest is `wet_sandal_on_tile_02`, 6.8 dB under. Raise them in your mixer if they sit too low beside your other sounds. The inner 80% of the pack sits inside **2 dB**.

**Anti repetition.** 59 declared variation sets (files ending `_01`, `_02`, `_03`): play a random take.

**Rooms.** The legion, the signals, the camp, the fountain, the workshop, the quest sounds and the five favour steps carry a little open yard (the march footfalls a shorter one). Gladiators, beasts, the gate and the crowd sit in the stone bowl of an arena; chains, the cage, the lift and the bath furnace in the corridors underneath; hobnails on marble in a hall; the baths in a tiled hall; the tavern, the oil lamp and the shrine in a small room; the tablet, the menu and a mosaic tile in a very small one. The far horn and the three lion roars carry their own distance. These one shots are dry: `iron_plates_put_on`, `iron_plates_buckled_01`, `iron_plates_buckled_02`, `crested_helmet_put_on`, `mosaic_tiles_poured_out`, `stylus_writes_a_line_01`, `stylus_writes_a_line_02`, `wax_rubbed_smooth`, `seal_pressed_in_clay_01`, `seal_pressed_in_clay_02`, `scroll_opened`, `scroll_rolled_up`. These loops are dry: `net_whirled_loop`, `oil_lamp_burning_loop`. If the sounds that start and stop one of them need to match it, send the loop to your own room reverb.

**Engines.** **Godot 4**: import the `wav` folder for the 30 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 30 `_loop` files in `audio/bgs` and the rest in `audio/se`. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. A marching stride is many separate soles landing a few thousandths of a second apart: a leather slap and a few iron nails on stone, weight and loose ground on earth and sand. Limewood, iron, bronze, marble, fired clay and bone are struck bodies modelled from their modes. Ropes and old timber creak by sticking and slipping. A roar is a rough low tone pushed through a moving throat. Distance takes the top end off a sound and gives its echo back late. The loops are built as circles, so each wraps as its own steady state. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover painting was made with an AI image model. The store charts are drawn by that same AI written code, from the shipped files.

## Honest limits

- These are **synthesised** sounds, not field recordings and not a reconstruction: nobody alive has heard a cohort march or a cornu in battle. They are made for games set in Rome, and no real person, film or game is imitated or named.
- There are no chariots, no racing, no ships and no coins: our Hellas pack has chariots, and the money sounds live in our other packs.
- There are no voices and no melodies. The orders, the shouts and the crowd's words are yours to record.
- The measurements in `pack_proof.json` (2570 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the march grid, ladders and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Roma: Ancient Rome Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Roma by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
