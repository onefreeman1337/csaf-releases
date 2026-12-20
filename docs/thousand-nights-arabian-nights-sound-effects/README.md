# Thousand Nights: Arabian Nights Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Thousand Nights: Arabian Nights Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/thousand-nights-arabian-nights-sound-effects  
**Docs published:** 2026-12-20


---

# Thousand Nights: Arabian Nights Sound Effects

**237 sound effects for an Arabian Nights game: a lamp and its djinn, a flying carpet, a cave that opens, a roc overhead, sorcery, scimitars, a palace, a caravan and its riders, a bazaar from dawn to feast day, and menus to match.**

- **The lamp and the djinn:** the old lamp found, rubbed once, twice and a third time; the djinn rising, waiting (looped), gesturing, angered, set free and going back in; three wishes granted, one refused, one gone wrong; a sealed bottle that stirs, rattles (looped) and is uncorked; a magic ring.
- **Carpet, cave and roc:** the carpet taking off, drifting, cruising and racing (all three looped), banking, diving and landing; a cave door that wakes, grinds open (looped), stands open and seals shut; jewels, a statue that turns its head, a floor that gives way; the roc high above, circling and overhead, its cry, its talons, its landing.
- **Sorcery:** a spell circle drawn, held (looped) and broken; smokeless fire gathered, thrown and striking; a mirage; a staff; a curse laid and lifted; a glass eye charm; vanishing into smoke and stepping out of it.
- **The raid and the palace:** the scimitar drawn, sheathed, cut at three strengths, on steel, on mail and on a brass shield; curved daggers thrown and sticking in wood; blows, falls on sand, robes, an ambush; guard spears; the palace gate unbarred, swinging (looped) and shut; a dungeon key and grate; the great gong; an alarm beaten on brass.
- **Caravan, riders and camp:** the caravan setting out, walking (looped) and halting; camel bells at three distances; camels groaning, grunting, kneeling and rising; horses; riders spurred on, at the gallop (looped), reined in and closing on you; water skins, tents, a brass lantern.
- **The bazaar:** struck brass from a cup to a cauldron, copper pans, a coppersmith; rugs beaten, unrolled and thrown down; spice scooped, poured and weighed; glazed jars, silk, awnings, caged birds, flatbread, mint tea; a rug loom and a water pipe (both with loops); the crowd at dawn, at noon and on a feast day (looped).
- **Footfalls, the palace court, menus:** a camel, a horse and a man in slippers on sand, a packed street and palace stone; a courtyard fountain (looped), a bead curtain, lattice windows; an inlaid box, an astrolabe, a reed pen, a treasure map, a bargain struck, a tale begun and ended, victory, defeat and a save by lantern light.
- **Places:** a bazaar lane at noon, a palace fountain court, a treasure cave, a desert camp at night, the rooftops at dusk and the palace dungeon, each an eight second loop. None of the six carries a bell, a gong, an animal or the djinn, so those are always your own cue. The small sounds each one does carry are listed under "What the place loops carry".

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Footfalls** (18)
- **The bazaar** (46)
- **The lamp and the djinn** (22)
- **Carpet, cave and roc** (25)
- **Sorcery** (17)
- **The raid and the palace** (35)
- **Caravan, riders and camp** (31)
- **The palace court** (10)
- **Menus and game feel** (27)
- **Places** (6)

23 of the files are seamless loops (`*_loop`): `loom_weaving_loop`, `water_pipe_bubbling_loop`, `bazaar_crowd_at_dawn_loop`, `bazaar_crowd_at_noon_loop`, `bazaar_crowd_on_a_feast_day_loop`, `djinn_waits_loop`, `sealed_bottle_rattling_loop`, `carpet_drifting_loop`, `carpet_cruising_loop`, `carpet_racing_loop`, `cave_door_grinding_open_loop`, `spell_circle_holds_loop`, `palace_gate_swinging_loop`, `caravan_walking_loop`, `riders_galloping_loop`, `brass_lantern_burning_loop`, `courtyard_fountain_loop`, `bazaar_lane_at_noon_bed_loop`, `palace_fountain_court_bed_loop`, `treasure_cave_bed_loop`, `desert_camp_at_night_bed_loop`, `rooftops_at_dusk_bed_loop`, `palace_dungeon_bed_loop`.

## Footfalls, by ground and by who is walking

| ground | a camel | a horse | a man in slippers |
| --- | --- | --- | --- |
| sand | `camel_foot_on_sand_01` / `camel_foot_on_sand_02` (1184 Hz, 0.35 s) | `horse_foot_on_sand_01` / `horse_foot_on_sand_02` (3492 Hz, 0.21 s) | `slipper_foot_on_sand_01` / `slipper_foot_on_sand_02` (5143 Hz, 0.23 s) |
| a packed street | `camel_foot_on_street_01` / `camel_foot_on_street_02` (843 Hz, 0.35 s) | `horse_foot_on_street_01` / `horse_foot_on_street_02` (3265 Hz, 0.27 s) | `slipper_foot_on_street_01` / `slipper_foot_on_street_02` (4947 Hz, 0.31 s) |
| palace stone | `camel_foot_on_stone_01` / `camel_foot_on_stone_02` (1850 Hz, 0.70 s) | `horse_foot_on_stone_01` / `horse_foot_on_stone_02` (2587 Hz, 0.68 s) | `slipper_foot_on_stone_01` / `slipper_foot_on_stone_02` (4274 Hz, 0.71 s) |

The ground changes the sound and so does the walker. Measured from the shipped files: of the 18 comparisons along the grid's rows and columns, every one differs by at least 9% in brightness or 18% in length (or both). Every cell has two takes and the figures are the mean of both, so choose the ground and the walker first, then a random take.

One file is one foot coming down, so you set the pace. A man is one file a step. A camel walks with both legs of a side together, so play two takes a few hundredths of a second apart. A horse at the gallop lands four quick beats and then a breath. Where the pace is fixed, use `caravan_walking_loop` and `riders_galloping_loop`.

**To bring something closer,** play its three files in order: `camel_bells_far_off`, `camel_bells_nearer`, `camel_bells_passing_by`; or `riders_beyond_the_dune`, `riders_closing_in`, `riders_upon_you`; or the roc, `roc_wingbeats_high_above`, `roc_wingbeats_circling`, `roc_wingbeats_overhead`. Inside each three it is one performance, and only the air between you changes. They do not climb in loudness: like the rest of the pack they are levelled to one target, and no three sit more than 0.3 dB apart. So set the distance with volume too: start the first one well down and bring each step up. The farthest riders and the highest wingbeats are mostly low end, which small phone and laptop speakers reproduce poorly, so on those start from the second file.

## 9 ladders: every scale moves in order

- **The lamp rubbed once, twice and a third time: each rub wakes it a little more.** `lamp_rub_one` (1162 Hz), `lamp_rub_two` (1955 Hz), `lamp_rub_three` (2991 Hz).
- **Three wishes: each one higher and brighter than the last.** `first_wish_granted` (1868 Hz), `second_wish_granted` (2309 Hz), `third_wish_granted` (3389 Hz).
- **The flying carpet drifting, cruising and racing: the faster, the brighter the wind.** `carpet_drifting_loop` (536 Hz), `carpet_cruising_loop` (1367 Hz), `carpet_racing_loop` (3095 Hz).
- **Struck brass: a cup, a bowl, a tray and a cauldron, each bigger and lower.** `brass_cup_struck` (2039 Hz), `brass_bowl_struck` (1286 Hz), `brass_tray_struck` (802 Hz), `brass_cauldron_struck` (494 Hz).
- **The bazaar crowd at dawn, at noon and on a feast day: each fuller and brighter.** `bazaar_crowd_at_dawn_loop` (1475 Hz), `bazaar_crowd_at_noon_loop` (2209 Hz), `bazaar_crowd_on_a_feast_day_loop` (3197 Hz).
- **A scimitar cut, light, firm and full: each faster and brighter.** `scimitar_cut_light` (1280 Hz), `scimitar_cut_firm` (2652 Hz), `scimitar_cut_full` (4933 Hz).
- **The same camel bells far off, nearer and passing by: each one clearer.** `camel_bells_far_off` (689 Hz), `camel_bells_nearer` (912 Hz), `camel_bells_passing_by` (1234 Hz).
- **Riders beyond the dune, closing in and upon you: each one clearer.** `riders_beyond_the_dune` (197 Hz), `riders_closing_in` (372 Hz), `riders_upon_you` (2331 Hz).
- **The roc high above, circling and overhead: each beat of its wings clearer.** `roc_wingbeats_high_above` (273 Hz), `roc_wingbeats_circling` (463 Hz), `roc_wingbeats_overhead` (911 Hz).

Play the rung that matches your game's state: a quiet morning market plays `bazaar_crowd_at_dawn_loop`, a festival plays `bazaar_crowd_on_a_feast_day_loop`. Measured from the shipped files: 19 moves from one rung to the next, each at least 8% apart in brightness (the spectral centroid, the Hz figures above); 0 failing. One ladder falls on purpose: a bigger piece of brass rings lower. No ladder is a ladder of loudness, so turn a light cut or a far rider down in your own mixer.

Those Hz figures are brightness, not pitch. The main pitches, so you can set your music around them: the struck brass sounds at 1180, 760, 470, 270 Hz from the cup to the cauldron, the bowl under the three wishes at 392, 523, 698 Hz, the glass in the djinn at 1320, 1870, 2610, 3490 Hz, the palace gong at 148 Hz, and the bowl in `saved_by_lantern_light` at 587 Hz. One struck bowl also sits in `a_tale_begins` (440 Hz), `a_tale_ends_at_dawn` (330 Hz), `wish_goes_wrong` (523 Hz), `quest_finished` (660 Hz), `curse_lifted` (784 Hz), `level_gained` (784 Hz), `bargain_struck` (880 Hz); `victory` strikes two, at 523 and 262 Hz; `defeat` ends on a gong at 98 Hz; and `danger_close` holds a low drone that starts at 118 Hz.

## 12 systems, every state

- **The djinn of the lamp**: rising out of the lamp `djinn_rises_from_the_lamp`, waiting, looped `djinn_waits_loop`, going back in `djinn_returns_to_the_lamp`
- **The sealed bottle**: stirring `sealed_bottle_stirs`, rattling, looped `sealed_bottle_rattling_loop`, uncorked `sealed_bottle_uncorked`
- **The flying carpet**: taking off `carpet_takes_off`, cruising, looped `carpet_cruising_loop`, landing `carpet_lands`
- **The cave door**: waking `cave_door_wakes`, grinding open, looped `cave_door_grinding_open_loop`, standing open `cave_door_stands_open`, sealing shut `cave_door_seals_shut`
- **The spell circle**: drawn `spell_circle_drawn`, holding, looped `spell_circle_holds_loop`, breaking `spell_circle_breaks`
- **The rug loom**: started `loom_starts`, weaving, looped `loom_weaving_loop`, stopped `loom_stops`
- **The water pipe**: lit `water_pipe_lit`, bubbling, looped `water_pipe_bubbling_loop`, put down `water_pipe_put_down`
- **The courtyard fountain**: waking `courtyard_fountain_wakes`, running, looped `courtyard_fountain_loop`, stilled `courtyard_fountain_stills`
- **The caravan**: setting out `caravan_sets_out`, walking, looped `caravan_walking_loop`, halting `caravan_halts`
- **The riders**: spurred on `riders_spur_on`, galloping, looped `riders_galloping_loop`, reined in `riders_rein_in`
- **The palace gate**: unbarred `palace_gate_unbarred`, swinging, looped `palace_gate_swinging_loop`, shut and barred `palace_gate_shuts`
- **A brass lantern**: lit `brass_lantern_lit`, burning, looped `brass_lantern_burning_loop`, snuffed `brass_lantern_snuffed`

Play the start, hold the loop for as long as the state lasts, then play the stop. The djinn is the clearest case: `djinn_rises_from_the_lamp` when the lamp is rubbed, `djinn_waits_loop` for as long as the player takes to choose, a wish over the top of it, then `djinn_returns_to_the_lamp`. The carpet has three loops instead of one: start with `carpet_takes_off`, then crossfade between `carpet_drifting_loop`, `carpet_cruising_loop` and `carpet_racing_loop` as the speed changes. Any two states of one system differ by at least 9% in brightness or 18% in length (length counts here because a start and a stop play once, at the length they ship), and every loop flag is read out of the rendered file. `loom_starts` with `loom_weaving_loop`; `riders_spur_on` with `riders_galloping_loop`; `palace_gate_unbarred` with `palace_gate_swinging_loop`: these pairs sit close in brightness and are told apart by length, so crossfade from one to the other.

## What the place loops carry

Each place loop is eight seconds, so anything in it comes round again. So that you do not double a cue of your own:

- `bazaar_lane_at_noon_bed_loop`: slippers on a packed street and six slow gusts through the awnings.
- `palace_fountain_court_bed_loop`: the fountain heard from across the arcade, and a light wind.
- `treasure_cave_bed_loop`: the air of a very large space, eight drips a long way down and fifteen small falls of grit.
- `desert_camp_at_night_bed_loop`: a cold wind, one small fire, five stirs of tent cloth and five creaks of rope.
- `rooftops_at_dusk_bed_loop`: a warm wind, washing moving on a line eighteen times, and the city as a low floor.
- `palace_dungeon_bed_loop`: a torch, air in a long passage and six drips.

## What some other files carry

These hold more than their name says, for the same reason:

- `caravan_walking_loop`: camel bells and creaking loads all the way through. `caravan_sets_out` and `caravan_halts`: camel bells and a groan. `camel_rises`: one bell.
- `riders_galloping_loop`: mail jingling as they ride, which the three files of riders by distance leave out. `riders_spur_on` and `riders_rein_in`: a horse's snort and mail.
- `ambush_sprung`: robes, scimitars drawn, running steps on sand and one low boom.
- `bargain_struck`: hands meet, then a brass bowl rings.
- `victory`: drum beats, mail and robes around the two bowls. `defeat`: a dropped sword, then the gong.
- `danger_close`: two drum beats, a rattle and the drone. `djinn_angered`: falling rubble at the end.

## Nobody speaks, and nothing here is a tune

There is no speech, no shouting and no singing in the pack. The bazaar crowd is bands of filtered noise with slippers and cloth: no recorded people, and no words. The djinn has no voice, so the words are yours. The camels, the horses and the roc are synthesised too, and the caged birds only flutter. A struck bowl is one note per sound, never a melody; `victory` strikes two bowls an octave apart. So the pack sits under your own voice acting and your own music.

There is no call to prayer and no religious sound of any kind.

## If you also own our other packs

Where this pack fills a role one of our other packs already fills, the two files were measured against each other. Every comparison below differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Duat (ancient Egypt)**, 15 comparisons: a curved sword drawn, curved swords meeting, a curved sword cutting, a spear thrust, a gong, a clay jar broken, a stone door waking, a stone door shutting, a secret way found, treasure found, a curse, a flame lit, a flame put out, a desert camp at night and a courtyard bed.
- **Roma (ancient Rome)**, 18 comparisons: a sword drawn, a sword sheathed, swords meeting, a curved cut, a fall on sand, a step on sand, a jar set down, a jar smashed, a fountain starting, a fountain running, a fountain stopping, a lamp lit, a lamp burning, a lamp put out, a busy crowd, a camp at night, a public square and stone corridors.
- **Sengoku (shinobi and samurai)**, 11 comparisons: a curved sword drawn, a curved sword sheathed, curved swords meeting, a blade on armour, a small blade thrown, a small blade sticking, vanishing in smoke, a great gate opening, a great gate closing, a gong and a war camp bed.
- **Jianghu (martial arts and cultivation)**, 16 comparisons: a curved sword drawn, blades meeting, a curved cut, a spear thrust, taking off, flying, landing, robes moving, fire gathered, fire striking, a magic circle drawn, a magic circle holding, a magic circle breaking, tea poured, a pot smashed and a pen writing.
- **Hellas (its heroes pack, Bronze Age Greece)**, 7 comparisons: a sword drawn, a sword sheathed, swords meeting, a sword on a shield, a sword on armour, a fall on sand and a war camp bed.
- **Trail, Ranch and Fort (the Western)**, 8 comparisons: animals running, animals walking, tent canvas, scales settling, a gate slammed, a gate swinging, an alarm and a drink poured.
- **Treasury (its market pack, shops and trade)**, 10 comparisons: a deal made, a deal refused, an awning, a stall shut, scales, a sack set down, a pen writing, a cloth pulled, a market in the morning and a market lane.
- **Clamber Traversal (its glider and wingsuit pack)**, 6 comparisons: slow flight, steady flight, fast flight, a turn in the air, a landing and taking to the air.
- **Portcullis (dungeon mechanisms)**, 7 comparisons: a stone door waking, a stone door moving, a stone door stopping, a stone door seating, a lock turned, an iron grate slammed and a secret door.

That is 98 comparisons over 65 different sounds of this pack; every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs, and no file in this pack carries the samples of any of them. Trail, Ranch and Fort and Portcullis are sold inside our Sound Library (https://csaf.itch.io/sound-library); the others have pages of their own on https://csaf.itch.io/

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. No file sits 5 dB or more under the target; the quietest is `flatbread_slapped_in_the_oven_01`, 4.5 dB under. The inner 80% of the pack sits inside **1.53 dB**.

**Anti repetition.** 47 declared variation sets (files ending `_01`, `_02`, `_03`): play a random take.

**Rooms.** The room is part of each file, so this is where every one shot sounds:

- **Footfalls:** open desert, except in a narrow street: camel foot on street, horse foot on street, slipper foot on street; in an open courtyard: camel foot on stone, horse foot on stone, slipper foot on stone.
- **The bazaar:** a small stall, except in a narrow street: brass cup struck, brass bowl struck, brass tray struck, brass cauldron struck, copper pans stacked, brass tray dropped, coppersmith hammer, rug beaten, rug unrolled, rug rolled up, rug thrown down, glazed jar smashed, awning drawn out, awning drawn in, stall shutter dropped.
- **The lamp and the djinn:** a large stone cave, except in a small stall: sealed bottle stirs, sealed bottle uncorked, magic ring turned; in a narrow street: old lamp found.
- **Carpet, cave and roc:** open air, except in a large stone cave: cave door wakes, cave door stands open, cave door seals shut, cave jewels shift, cave statue turns its head, cave floor gives way.
- **Sorcery:** a large stone cave, except in open desert: mirage appears, mirage fades; in a small stall: glass eye charm wards, glass eye charm cracks; in a narrow street: vanish in smoke, appear from smoke.
- **The raid and the palace:** a narrow street, except in an open courtyard: guard spear thrust, guard spears crossed, guard spear grounded, palace gate unbarred, palace gate shuts, palace gong struck, alarm beaten on brass; in open desert: fall on sand, ambush sprung; in a dungeon: dungeon key turned, dungeon grate slammed.
- **Caravan, riders and camp:** open desert, except in their own air, set by distance: camel bells far off, camel bells nearer, camel bells passing by, riders beyond the dune, riders closing in, riders upon you; in a small stall: brass lantern lit, brass lantern snuffed.
- **The palace court:** an open courtyard.
- **Menus and game feel:** a very small room, except in an open courtyard: a tale begins, a tale ends at dawn, quest finished, level gained, victory; no room at all (dry): reed pen writes a line, treasure map unfolded, treasure map folded; in a small stall: bargain struck, bargain refused, saved by lantern light; in a large stone cave: treasure found, secret revealed; in open desert: danger close, defeat.

The large cave rings on the longest, and it is under the lamp rubs, the djinn, the wishes and most of the spells: if your djinn appears somewhere small, try the free demo in your game first. The open desert and the open air add almost nothing. These loops are dry: `carpet_drifting_loop`, `carpet_cruising_loop`, `carpet_racing_loop`, `brass_lantern_burning_loop`. If the sounds that start and stop one of them need to match it, send the loop to your own room reverb.

**Engines.** **Godot 4**: import the `wav` folder for the 23 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 23 `_loop` files in `audio/bgs` and the rest in `audio/se`. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Brass, copper, lamp glass, curved steel, cedar, glazed clay and stone are struck bodies modelled from their modes. The djinn is a wide band of air that climbs as it turns over on itself, with glass partials swelling inside it. A camel's groan is a rough low tone pushed through a long moving throat. Cloth is noise shaped by how fast it moves. Ropes, hinges and looms creak by sticking and slipping. The loops are built as circles, so each wraps as its own steady state. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The night sky on the cover was painted by an AI image model; the carpet, the lamp and the city in front of it, and the store charts, are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings, and they are made for a story world, not a historical place. No real person, film or game is imitated or named.
- There are no coins, no sandstorm and no tomb: the money sounds live in our Treasury packs, the weather in Squall, and the tomb in Duat.
- There are no voices and no melodies. The seller's cry, the djinn's bargain and the theme are yours to record.
- The measurements in `pack_proof.json` (2167 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the footfall grid, ladders and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Thousand Nights: Arabian Nights Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Thousand Nights by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
