# Galleria: 118 Shopping Mall and Dead Mall Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Galleria: 118 Shopping Mall and Dead Mall Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/galleria-shopping-mall-sound-effects  
**Docs published:** 2026-12-25


---

# Galleria: Shopping Mall and Dead Mall Sound Effects

**118 sound effects for a shopping mall, open and closed for good, in one palette: escalator steel and its drive chain, glass and aluminium storefronts, steel grille slats, the atrium fountain's water, food court trays on laminate and tile, one struck PA bar and one bell, and the small motors of a coin ride and a photo booth. The pack covers escalators, travelator and doors, the atrium fountain, storefronts, the food court, PA chimes, coin ride and photo booth, the dead mall, menu cues and six places. Nobody speaks: no voices, no announcements, no crowd and no music.**

- **Escalators, travelator and doors:** the escalator starting, running up and running down (each looped) and stopping, its emergency stop, stepping on and off the comb plate and the handrail squeaking; the travelator starting, running (looped) and stopping; the automatic sliding doors opening and closing, a push bar door opened and a door swinging shut.
- **The atrium fountain:** the jets coming on, running (looped) and going off, a jet surging and a coin thrown in.
- **Storefronts:** a roller grille raised and lowered by hand (light) and on a motor (heavy), a scissor gate opened and closed, a shop door bell, the security tag gate's alarm, a fitting room curtain opened and closed, a hanger hung on a hook and hangers slid along a rail.
- **The food court:** a tray set down, trays stacked one, three and six high, the order pager buzzing once, twice and four times, the fry station across the court (looped), a soda fountain pouring a cup, ice dispensed into a cup, a chair dragged on tile, a bin flap swinging and cutlery dropped on tile.
- **PA chimes:** the PA chime struck once, twice and four times, and the closing chime. One note each, never a tune, and no voice follows.
- **Coin ride and photo booth:** a coin in the ride, the ride rocking (looped) and stopping, the coin return clinking; the photo booth's curtain opened and drawn, its countdown, its flash and the print dropping out.
- **The dead mall:** the same mall closed for good, seven sounds of it as twins of the open mall's (the escalator stalled with its chain ticking, the fountain dry and dripping, a grille sticking halfway, the tag gate shrieking at nobody, the PA chime through a dying amplifier, the coin ride jamming, the sliding doors forced apart by hand), and what only the closed mall has: a relay buzzing and flickering, pigeons bursting from the atrium, water dripping into a puddle, debris kicked across terrazzo, a ceiling tile falling and glass crunching underfoot.
- **Menu cues:** short beeps of a mall directory kiosk: cursor, confirm (two beeps), cancel, open and close.
- **Places:** the mall open at midday, at closing time, the food court at lunch, rain on the atrium skylight, and the dead mall by day and by night, each an eight second loop.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Escalators, travelator and doors** (22)
- **The atrium fountain** (8)
- **Storefronts** (16)
- **The food court** (20)
- **PA chimes** (5)
- **Coin ride and photo booth** (13)
- **The dead mall** (21)
- **Menu cues** (7)
- **Places** (6)

12 of the files are seamless loops (`*_loop`): `escalator_running_up_loop`, `escalator_running_down_loop`, `travelator_running_loop`, `fountain_running_loop`, `fry_station_across_the_court_loop`, `coin_ride_rocking_loop`, `mall_open_at_midday_bed_loop`, `mall_at_closing_time_bed_loop`, `food_court_at_lunch_bed_loop`, `atrium_skylight_rain_bed_loop`, `dead_mall_by_day_bed_loop`, `dead_mall_by_night_bed_loop`.

## Open and closed for good: seven twins

| sound | the mall open | the mall closed for good |
| --- | --- | --- |
| the escalator | 885 Hz, 3.20 s | 1313 Hz, 3.76 s |
| the fountain | 3681 Hz, 3.22 s | 1123 Hz, 5.19 s |
| the roller grille | 1877 Hz, 3.37 s | 1890 Hz, 4.36 s |
| the tag gate | 4109 Hz, 1.62 s | 5903 Hz, 5.22 s |
| the PA chime | 1201 Hz, 3.17 s | 872 Hz, 5.65 s |
| the coin ride | 570 Hz, 2.71 s | 604 Hz, 3.42 s |
| the sliding doors | 775 Hz, 2.24 s | 1571 Hz, 4.61 s |

The Hz figures are brightness (the spectral centroid), not pitch. Measured from the shipped files: of the 49 comparisons along the grid's rows and columns, every one differs by at least 9% in brightness or 18% in length (or both). So each dead twin is a different sound from its open twin, and the seven dead sounds differ from each other. The dead twin runs longer in seven of the seven and is darker in two. Use them to show a place you knew, after it closed.

## Whole moments, in order

Play these files one after another. Where a moment holds a start file and its loop, bring the loop in at the time **Crossfade them** gives below. The length is all of them end to end, with any loop counted once.

| moment | files | length |
| --- | --- | --- |
| The mall opens | `roller_grille_raised_heavy`, `sliding_doors_open`, `escalator_starts`, `escalator_running_up_loop`, `fountain_jets_on`, `fountain_running_loop` | 24.4 s |
| Lunch at the food court | `order_pager_2_buzzes`, `tray_set_down_01`, `soda_fountain_pours_a_cup_01`, `chair_dragged_on_tile_01`, `trays_stacked_3_trays` | 7.1 s |
| A tag at the gate | `shop_door_bell_01`, `security_tag_gate_alarm_01`, `pa_chime_2_strokes` | 7.8 s |
| A photo in the booth | `photo_booth_curtain_drawn`, `photo_booth_countdown_01`, `photo_booth_flash_01`, `photo_booth_curtain_opened`, `photo_booth_print_drops_01` | 7.2 s |
| The mall closes | `closing_chime_01`, `escalator_stops`, `fountain_jets_off`, `roller_grille_lowered_heavy`, `sliding_doors_close` | 18.9 s |
| The day it closed for good | `dead_sliding_doors_forced_apart`, `glass_crunches_underfoot_01`, `flicker_relay_buzzes_01`, `dead_escalator_stalled_chain_ticking`, `pigeons_burst_from_the_atrium_01` | 13.6 s |

They are built to overlap, too: start each file a little before the one before it has rung out and the moment runs together.

## Three sets that grow in order

- **The PA chime at one, two and four strokes of the same bar at the same pitch, each stroke left to ring into the next.** `pa_chime_1_stroke` (2.36 s), `pa_chime_2_strokes` (3.17 s), `pa_chime_4_strokes` (4.74 s).
- **One, three and six plastic trays dropped onto the stack one after another, the stack a little deeper each time.** `trays_stacked_1_tray` (0.49 s), `trays_stacked_3_trays` (1.20 s), `trays_stacked_6_trays` (2.25 s).
- **The food court pager at one, two and four buzzes, rattling on a plastic tray each time.** `order_pager_1_buzz` (0.78 s), `order_pager_2_buzzes` (1.67 s), `order_pager_4_buzzes` (3.40 s).

Use the one that matches your game: how many times the PA chime sounds, how high the trays are stacked, how many times the pager buzzes. Measured from the shipped files: 6 steps from one file to the next; 0 failing. All three grow in length, because every stroke, tray and buzz adds to the last: a stroke every 0.80 s, a tray every 0.36 s, a buzz of 0.52 s with 0.36 s between buzzes. Each step in length is at least 12%. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 0.81 dB apart (the widest is the trays stacked set). Turn the small ones down and the big ones up in your own mixer.

## The pitched sounds, in numbers

So you can set your music around them. Each holds a single pitch or one sweep, never a tune:

| sound | file | pitch |
| --- | --- | --- |
| the PA chime: every stroke of the three PA chime files, and the first stroke of the dying chime | `pa_chime_1_stroke` | 698 Hz |
| the closing chime's bell (its takes sit within under 1 Hz of it) | `closing_chime_01` | 466 Hz |
| the security tag gate's alarm (its takes sit within 3 Hz of it) | `security_tag_gate_alarm_01` | 3150 Hz |
| the photo booth's countdown beeps (its takes sit within under 1 Hz of it) | `photo_booth_countdown_01` | 1040 Hz |
| the order pager's motor buzz (a rasping buzz, not a clean tone) | `order_pager_1_buzz` | 180 Hz |
| the menu confirm beep (two beeps, one pitch) | `kiosk_ui_confirm` | 1976 Hz |
| the menu open beep | `kiosk_ui_open` | 1480 Hz |
| the menu close beep | `kiosk_ui_close` | 1319 Hz |
| the menu cancel beep | `kiosk_ui_cancel` | 988 Hz |

Six loops hold a steady hum or drive tone under their noise: the escalator running up (`escalator_running_up_loop`, 49 Hz), the escalator running down (`escalator_running_down_loop`, 47.5 Hz), the travelator (`travelator_running_loop`, 74 Hz), the coin ride (`coin_ride_rocking_loop`, 96 Hz), the extractor hood over the fryers (`fry_station_across_the_court_loop`, 110.5 Hz) and the escalator heard across the atrium at midday (`mall_open_at_midday_bed_loop`, 49 Hz). The escalator's start and stop sweep up to its running hum and back down from it.

Three pitched sounds change from take to take, so a random take never repeats one note exactly: the shop door bell (2380 to 2666 Hz across its two takes), the menu cursor (1480 to 1598 Hz across its three takes) and the alarm beep inside the escalator's emergency stop (880 to 986 Hz across its two takes). Two of the dead mall's sounds slide on purpose: the tag gate shrieking at nobody sags by about 14% as its supply fails, and the second stroke of the dying PA chime sags by about 6%.

## Ten systems, every state

- **The escalator**: starting up `escalator_starts`, running, looped `escalator_running_up_loop`, coming to a stop `escalator_stops`
- **The travelator**: starting up `travelator_starts`, running, looped `travelator_running_loop`, coming to a stop `travelator_stops`
- **The fountain**: jets switched on `fountain_jets_on`, running, looped `fountain_running_loop`, jets switched off `fountain_jets_off`
- **The coin ride**: a coin in, the ride starting `coin_ride_coin_in`, rocking, looped `coin_ride_rocking_loop`, winding down `coin_ride_stops`
- **The sliding doors**: opening `sliding_doors_open`, closing `sliding_doors_close`
- **The light roller grille**: raised by hand `roller_grille_raised_light`, lowered by hand `roller_grille_lowered_light`
- **The heavy roller grille**: raised on its motor `roller_grille_raised_heavy`, lowered on its motor `roller_grille_lowered_heavy`
- **The scissor gate**: folded open `scissor_gate_opened`, pulled shut and latched `scissor_gate_closed`
- **The fitting room curtain**: pulled open `fitting_room_curtain_opened`, pulled closed `fitting_room_curtain_closed`
- **The photo booth curtain**: pulled open `photo_booth_curtain_opened`, drawn `photo_booth_curtain_drawn`

**Crossfade them.** A start file runs on after the machine is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `escalator_starts` | `escalator_running_up_loop` | 2.5 s |
| `travelator_starts` | `travelator_running_loop` | 2.6 s |
| `fountain_jets_on` | `fountain_running_loop` | 2.5 s |
| `coin_ride_coin_in` | `coin_ride_rocking_loop` | 2.0 s |

Hold the loop for as long as the machine runs, then start the stop file and fade the loop out under it. Every stop opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.1 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the stop begins, and the machine winds down from the level it was running at. The sliding doors, the light roller grille, the heavy roller grille, the scissor gate, the fitting room curtain and the photo booth curtain have no loop: each of their files plays once, whole.

Inside each system, any two of its states differ by at least 9% in brightness or 18% in length, a start and a stop against their own loop included (18 pairs, system by system). Files of two different systems were not compared. Six of the 18 pairs are apart on length alone, under 9% apart in brightness. In one of them one file is a loop, and a loop's length is only its period, so in tone those files sit close to their loop: `coin_ride_stops` is 1.8% from `coin_ride_rocking_loop`. They differ in use: the loop runs on, the other file plays once. We read the loop points back from the finished files.

## When the moment lands

These files move before they land, so start them early. The time is from the start of the file to the moment, measured from the shipped files.

| file | lands at |
| --- | --- |
| `sliding_doors_open` | 1.52 s * |
| `sliding_doors_close` | 2.02 s |
| `roller_grille_lowered_light` | 2.49 s * |
| `roller_grille_lowered_heavy` | 3.90 s * |
| `escalator_stops` | 1.52 s * |
| `travelator_stops` | 1.94 s * |
| `coin_ride_stops` | 2.34 s * |
| `scissor_gate_closed` | 1.30 s * |

A star means something earlier in the file is about as loud, so go by the time and not by the loudest moment.

These land a little late too, every take:

| file | the moment | after |
| --- | --- | --- |
| `mall_door_swings_shut_` | the door meeting its frame | 0.74 to 0.90 s |
| `photo_booth_flash_` | the flash firing | 0.57 to 0.69 s |
| `photo_booth_print_drops_` | the strip dropping into the slot | 2.15 to 2.59 s |
| `coin_thrown_in_the_fountain_` | the coin hitting the water | 0.21 to 0.31 s |

The raised grilles and the opened scissor gate also end on their landing, at the end of the file. The dead mall's twins are small scenes with more than one moment, so start them where the scene should begin. Any other file starts with its moment, or has no single one to aim at.

## What some files carry

These hold more than their name says, so that you do not double a sound of your own:

- `pa_chime_1_stroke` to `pa_chime_4_strokes`: one struck bar on one pitch, a stroke every 0.80 s, the last stroke a little louder. `closing_chime_01` and `_02`: one bell struck once and left to ring, with a faint bar an octave above it. No voice follows either.
- `trays_stacked_1_tray` to `trays_stacked_6_trays`: a tray every 0.36 s, each a little higher than the last as the stack grows.
- `order_pager_1_buzz` to `order_pager_4_buzzes`: each buzz is the pager's motor and the pager rattling on its tray.
- `shop_door_bell_01` and `_02`: a jangle of four quick strokes, one every 0.10 s in `_01` and 0.08 s in `_02`, each a touch higher and quieter than the last, so they ring into one another. `security_tag_gate_alarm_01` and `_02`: four pulses of one high tone, one every 0.42 s in `_01` and 0.35 s in `_02`.
- `photo_booth_countdown_01` and `_02`: three beeps, one every 0.90 s in `_01` and 0.75 s in `_02`. `photo_booth_flash_01` and `_02`: the flash charging with a climbing whine, then firing. `photo_booth_print_drops_01` and `_02`: the printer's motor, then the print strip dropping into its slot.
- `coin_ride_coin_in`: the coin rattling down the chute, then the ride's drive starting. `coin_return_clinks_01` and `_02`: three coins dropping into the return cup.
- `fountain_jets_off`: the jets cutting out and the basin trickling on after them.
- `dead_escalator_stalled_chain_ticking`: the motor straining at a low hum, the dry chain ticking slowly and a step juddering twice. `dead_fountain_dry_and_dripping`: a valve knocks, no water comes, and drips fall into a puddle in the empty basin.
- `dead_grille_sticks_halfway`: the grille rolls, binds and grinds, is forced twice and stays. `dead_tag_gate_shrieks_at_nobody`: its one tone sagging, cutting out and back and buzzing through a bad contact.
- `dead_pa_chime_dying_amplifier`: mains hum and crackle, and the chime's two strokes clipped and dulled, the second sagging. `dead_coin_ride_jams`: a coin goes in, the motor groans, then two clicks and nothing.
- `dead_sliding_doors_forced_apart`: no motor: the rubber seals squealing, the track grinding and the glass rattling in its frame.
- `pigeons_burst_from_the_atrium_01` to `_03`: the wings of four birds, no calls. `water_drips_into_a_puddle_01` and `_02`: four drips.

The loops repeat, so anything in them comes round again:

- `escalator_running_up_loop` and `escalator_running_down_loop`: the motor's hum near 49 and 47.5 Hz, the step rumble and the chain ticking past the comb 36 and 44 times a period. `travelator_running_loop`: a flatter hum near 74 Hz, the belt's hiss and four pallet joints a period.
- `fountain_running_loop`: the jets' roar into the basin, droplets and a slow swell. `coin_ride_rocking_loop`: the drive near 96 Hz swinging two times a period, a spring creak each way and the cradle's clunk at each end of the swing.
- `fry_station_across_the_court_loop`: oil sizzling, the fryer bubbling and the extractor hood humming near 110.5 Hz.
- `mall_open_at_midday_bed_loop`: the air handling, the fountain far off, a far patter on the hard floor, the escalator's hum and the PA chime struck once far off, with no voice after it. `mall_at_closing_time_bed_loop`: emptier air, two grilles rolling down far along the arcade and the closing bell once far off.
- `food_court_at_lunch_bed_loop`: the fryers, 14 trays and pieces of cutlery set down around the court and two chairs dragged. `atrium_skylight_rain_bed_loop`: rain on the glass roof with 40 heavier drops on the glass, and the air handling under it.
- `dead_mall_by_day_bed_loop`: wind through a broken skylight, nine drips and pigeons shifting once. `dead_mall_by_night_bed_loop`: a low building tone, three drips and the structure ticking four times as it cools.

## Nobody speaks, and there is no music

There are no voices: no PA announcements, no shoppers, no crowd. That is deliberate, so that you can add your own. The PA chime is a chime and no voice follows it. Each chime is one note and each alarm one tone; the menu cues are short beeps at fixed pitches. There is no mall music: put your own over the places.

## If you also own our other packs

We compared 12 pairs of files with two of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Concrete (urban and liminal place beds, with a Mall After Hours place)**, 5 comparisons: an escalator running, a shutter rolled down, a fountain switched off, the mall after hours and the empty atrium's air.
- **Shelf Life (store simulator: the Shop Floor pack)**, 7 comparisons: an automatic door opens, an automatic door closes, a door bell, a security alarm, a shutter raised, a shutter lowered and a PA tone before an announcement.

That is 12 comparisons over 12 different sounds of this pack. It is not a comparison with everything we sell: other packs of ours have doors, alarms and machines that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs, and no file in this pack carries the samples of any of them. Both are inside our Sound Library (https://csaf.itch.io/sound-library), and both also have a page on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, -20 dB RMS, with its peak held at or under -1.5 dBFS; 109 of the 118 files land within 2 dB of it. 1 file sits 5 dB or more under the target: `fountain_jets_off`, 5.4 dB under. It is a stop turned down on purpose, so that it opens at the level of the loop it follows and winds down from there (see "Crossfade them" below). The inner 80% of the pack sits inside **1.58 dB**.

**Anti repetition.** 30 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. A single digit with no leading zero (`pa_chime_2_strokes`, `trays_stacked_3_trays`) is a step in an ordered set, not a take.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 13 files lose the most there: `escalator_starts`, `escalator_stops`, `dead_escalator_stalled_chain_ticking`, `coin_ride_rocking_loop`, `travelator_starts`, `coin_ride_stops`, `dead_coin_ride_jams`, `coin_ride_coin_in`, `travelator_stops`, `sliding_doors_close`, `travelator_running_loop`, `dead_mall_by_night_bed_loop`, `sliding_doors_open`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** Every one shot except the menu cues carries one of five places, quietly, so the mall is heard as one building. The grilles, the scissor gate, the shop door bell and the tag gate carry the shop arcade. The fitting room, the hangers and the inside of the photo booth carry a small shop. The food court carries its own hall, and every sound of the dead mall carries a longer, darker room. Everything else carries the open atrium. The menu cues are dry. Of the loops, the escalators, the travelator, the fountain, the coin ride and three of the place beds (the mall open at midday, the mall at closing time and rain on the skylight) sit in the atrium, the fry station and the food court at lunch sit in the court, and the two dead mall beds sit in the dead mall.

**Engines.** **Godot 4**: import the `wav` folder for the 12 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 12 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so a machine loop started as a BGS stops the place bed that was playing: keep the bed as the BGS and play the machine loops through a plugin that plays more than one loop, or let one of them take the BGS while no bed runs. The stock Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. RPG Maker MV plays `.m4a` instead of `.ogg` on phones and tablets, and this pack ships no `.m4a`, so convert the files for a mobile MV build. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each material is its own struck body with its own partials: the escalator's aluminium steps and the links of its chain, glass in an aluminium frame, thin grille slats rolling over a drum, laminate trays, floor tile, cutlery, a stone basin, one struck bar for the PA and one bell for closing time. The escalator, the travelator, the sliding doors and the coin ride are an electric drive, a motor hum with its gear whine following a speed curve; the fountain is a jet's roar with droplets over it; the dead mall is the same materials with nothing running, heard in a longer, darker room. Each loop is built so that its end runs straight on into its start, so it wraps without a seam or a change of level. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture, its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. They are inspired by shopping malls in general and imitate no real mall, store, brand or maker of escalators, doors, rides or booths.
- Not in the pack: voices of any kind (no announcements, no shoppers, no crowd), music of any kind (no mall music), animal calls (the pigeons are only their wings), footsteps as files of their own, lifts, tills and checkouts, cars and parking, and storms (rain falls on the skylight in one place loop, with no thunder).
- The grid is seven sounds, open and dead. There are no dry versions: each one shot but the menu cues keeps its place. Every file is mono, the six place loops included.
- The place loops are eight seconds long and mono, and they repeat: the midday bed strikes its far chime once every eight seconds, and the closing time bed rings its far bell once in the same span. For a long stay in one place, play it under an ambience of your own, or let it rest between scenes.
- The measurements in `pack_proof.json` (1085 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, sets and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Galleria: Shopping Mall and Dead Mall Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Galleria by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
