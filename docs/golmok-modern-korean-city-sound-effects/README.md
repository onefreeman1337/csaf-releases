# Golmok: Modern Korean City Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Golmok: Modern Korean City Sound Effects  
**Engine:** Any engine (WAV and OGG)  
**Store page:** https://csaf.itch.io/golmok-modern-korean-city-sound-effects  
**Docs published:** 2026-12-28


---

# Golmok: Modern Korean City Sound Effects

**162 sound effects for one evening in a Korean city today, in one palette: a PC bang's keyboards by intensity, mice, chairs, kiosk tones and fans, a karaoke room's door, keypad, tambourine, microphone feedback as it builds and the score counter by score, the city bus from the card reader and the doors to the pull away by effort, the crosswalk, the delivery scooter and the shop shutters, a tent bar's plastic stools and green bottles set down full, half and empty, an apartment's floor heating, rice cooker, kimchi fridge and balcony washer, and a dry alley at night with two rain layers that stack over it. There are no voices and no music in it.**

- **The PC bang:** a mechanical keyboard typed calm, fast and frantic, a mouse clicked and flicked across the pad, a headset set down on the desk, the seat time kiosk's keys, its accepted tone and its refusal, the snack order call and the time left warning, a cup of noodles peeled open and filled with hot water, a drink can opened, a gaming chair swivelled and leaned back, and the PC switched on, its fans running (looped) and switched off.
- **The karaoke room:** the padded room's door pulled open and latched shut, a song number keyed in, the song book's pages flipped, a tambourine shaken and struck, the microphone picked up and tapped to test, the microphone feeding back brief, building and howling, the score counter and reveal for a low, good and perfect score, the extra time tone, and the disco light switched on, its motor turning (looped) and switched off.
- **The bus and the street:** a transit card tapped on the reader, accepted and refused, the stop bell pressed, the bus doors hissing open and shut, the bus kneeling at the stop, a gentle, a normal and a hard pull away from the stop, the bus idling at the stop (looped), the crosswalk button, the walk signal chirping and the waiting tick (looped), a delivery scooter started, idling (looped), switched off and passing by, its top box opened and shut, and a shop shutter rolled up and pulled down.
- **The tent bar:** the tent's plastic flap pushed aside, a plastic stool dragged and sat on, a green bottle slapped on its base, twisted open and set down full, half and empty, a shot poured, shot glasses clinked, steel chopsticks set down and a steel bowl set on the table.
- **The apartment:** the floor heating panel switched on and its pipes ticking as they warm, the rice cooker's lid locked shut, its steam released and its done tone (no voice), the kimchi fridge's lid lifted and dropped shut, the balcony washing machine started and filling, its drum turning (looped), stopped and drained, and its end tone, the window's insect screen slid, the shoe cabinet opened and shut, slippers shuffling and kicked off at the door, and the floor bedding rolled out.
- **The beds:** the alley at night with a rain layer and a downpour layer over it (three loops that stack, see below), the PC bang at 3am (rows of fans, a keyboard and a mouse down the row), the karaoke corridor (the ventilation, doors along the hall, a tambourine through a wall, nobody singing), the bus stop in the rain (rain on the shelter, tyres hissing past on the wet road) and the apartment in the morning (the room's own quiet, far traffic, the floor pipes ticking), each looped.

A PC bang is a Korean gaming cafe where players rent a seat by the hour; golmok means a side street or alley.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The PC bang** (32)
- **The karaoke room** (30)
- **The bus and the street** (35)
- **The tent bar** (24)
- **The apartment** (34)
- **The beds** (7)

13 of the files are seamless loops (`*_loop`): `pc_fans_running_loop`, `disco_light_motor_turning_loop`, `bus_idling_at_the_stop_loop`, `crosswalk_waiting_tick_loop`, `delivery_scooter_idling_loop`, `washing_machine_drum_turning_loop`, `alley_at_night_bed_loop`, `rain_on_the_plastic_awning_layer_loop`, `downpour_layer_loop`, `pc_bang_at_3am_bed_loop`, `karaoke_corridor_bed_loop`, `bus_stop_in_the_rain_bed_loop`, `apartment_morning_bed_loop`.

Beside the sounds: `MANIFEST.md` lists every file with its length and whether it loops. `pack.json` is the design data the pack was built from, for a script that wires the sets into your game: `declaredSlots` (the sections), `ladders` (the five sets), `mechanisms` (the four systems), `systems` (the rain stack), `chains` (the moments) and `tones` (the design pitches); you never need it to use the sounds. `pack_proof.json` holds every measurement and check, and `series_proof.json` the comparisons with our other packs.

## Whole moments, in order

Play these files one after another. Where a moment holds one of the four start files under **Crossfade them** below, bring its loop in at the time given there. No join time is measured for the other loop in a moment (`crosswalk_waiting_tick_loop`): it is counted once, at its length, and where it comes in is yours to choose. The length is all of them end to end, with any loop counted once.

| moment | files | length |
| --- | --- | --- |
| The bus ride | `bus_doors_hissed_open_01`, `transit_card_tapped_accepted_01`, `bus_doors_hissed_shut_01`, `bus_pulling_away_normal`, `bus_stop_bell_pressed_01`, `bus_kneeling_air_hiss_01`, `bus_doors_hissed_open_02` | 10.3 s |
| Crossing the road | `crosswalk_button_pressed_01`, `crosswalk_waiting_tick_loop`, `crosswalk_walk_signal_chirping_01`, `delivery_scooter_passing_by_01` | 8.8 s |
| A night at the tent bar | `tent_bar_flap_pushed_aside_01`, `plastic_stool_dragged_01`, `plastic_stool_sat_on_01`, `soju_bottle_slapped_on_the_base_01`, `soju_bottle_twisted_open_01`, `soju_poured_into_a_shot_glass_01`, `shot_glasses_clinked_01`, `soju_bottle_set_down_half` | 4.7 s |
| One song at karaoke | `karaoke_room_door_pulled_open_01`, `karaoke_room_door_latched_shut_01`, `song_book_pages_flipped_01`, `song_number_keyed_in_01`, `disco_light_switched_on`, `microphone_tapped_to_test_01`, `tambourine_shaken_01`, `score_counter_and_reveal_good` | 8.6 s |
| A PC bang session | `seat_time_kiosk_key_pressed_01`, `seat_time_kiosk_accepted_01`, `pc_switched_on_fans_spinning_up`, `gaming_chair_swivelled_01`, `mechanical_keyboard_typing_fast`, `mouse_clicked_01`, `time_left_warning_tone_01`, `pc_switched_off_fans_winding_down` | 7.6 s |
| A late snack at the desk | `snack_order_call_tone_01`, `cup_noodle_lid_peeled_back_01`, `hot_water_poured_into_cup_noodles_01`, `drink_can_opened_at_the_desk_01`, `gaming_chair_leaned_back_01` | 5.2 s |
| Home for the night | `slippers_kicked_off_at_the_door_01`, `shoe_cabinet_shut_01`, `floor_heating_panel_switched_on_01`, `floor_heating_pipes_ticking_as_they_warm_01`, `rice_cooker_steam_released_01`, `rice_cooker_done_tone_01`, `floor_bedding_rolled_out_01` | 8.0 s |

## Five sets that grow in order

- **A mechanical keyboard typed calm, fast and frantic, each burst longer and denser than the last.** `mechanical_keyboard_typing_calm` (0.84 s), `mechanical_keyboard_typing_fast` (1.50 s), `mechanical_keyboard_typing_frantic` (2.64 s).
- **The microphone feeding back brief, building and howling, each ring held longer.** `microphone_feedback_brief` (0.51 s), `microphone_feedback_building` (1.28 s), `microphone_feedback_howling` (2.88 s).
- **The score counter for a low, a good and a perfect score, each count running longer before the reveal.** `score_counter_and_reveal_low` (1.26 s), `score_counter_and_reveal_good` (1.94 s), `score_counter_and_reveal_perfect` (3.04 s).
- **The bus pulling away gently, normally and hard, each run up the gears longer.** `bus_pulling_away_gentle` (1.55 s), `bus_pulling_away_normal` (2.55 s), `bus_pulling_away_hard` (4.25 s).
- **A green glass bottle set down full, half and empty, each emptier bottle a brighter knock.** `soju_bottle_set_down_full` (821 Hz), `soju_bottle_set_down_half` (1159 Hz), `soju_bottle_set_down_empty` (1803 Hz).

Measured from the shipped files: 10 steps from one file to the next; 0 failing. The bottle set grows in brightness, each emptier bottle at least 8% brighter than the one before; brightness here and below is the spectral centroid, the balance point of the spectrum, so its Hz figure is not a pitch. The other four grow in length: each rung runs at least 12% longer than the one before. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 1.07 dB apart (the widest is the keyboard set). Turn the early rungs down and the late ones up in your own mixer if you want the level to climb too.

## Picking the rung

Each set maps onto something your game already knows. **The keyboard:** pick by how hard the player is typing: `mechanical_keyboard_typing_calm`, `mechanical_keyboard_typing_fast` and `mechanical_keyboard_typing_frantic`. **The feedback:** pick by how long the microphone is left too near the speaker: `microphone_feedback_brief`, `microphone_feedback_building` and `microphone_feedback_howling`. **The score:** pick by the score the song earned: `score_counter_and_reveal_low`, `score_counter_and_reveal_good` and `score_counter_and_reveal_perfect`. **The pull away:** pick by how hard the bus pulls off, the hard one for a full bus or a driver in a hurry: `bus_pulling_away_gentle`, `bus_pulling_away_normal` and `bus_pulling_away_hard`. **The bottle:** pick by how much is left in it: `soju_bottle_set_down_full`, `soju_bottle_set_down_half` and `soju_bottle_set_down_empty`.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch, never a tune, and the figure given is the pitch it is built on. Where a row names take 01, the other takes of the kiosk tone, the snack call, the time left warning, the keypad, the extra time tone, the stop bell, the card reader beep, the walk signal, the rice cooker tone, the washer tone and the heating panel key hold the same pitch: a take changes the length and the sounds around the tone, never the tone.

| sound | file | pitch |
| --- | --- | --- |
| the seat time kiosk accepted: one pitch, two beeps (its keys beep on the same pitch) | `seat_time_kiosk_accepted_01` | 1319 Hz |
| the seat time kiosk refused: a buzz on this base, sounded twice | `seat_time_kiosk_refused` | 196 Hz |
| the snack order call: one pitch, sounded twice | `snack_order_call_tone_01` | 880 Hz |
| the time left warning: one pitch, three soft blips | `time_left_warning_tone_01` | 1047 Hz |
| the song number keypad: one pitch for every key | `song_number_keyed_in_01` | 1397 Hz |
| the extra time tone: one pitch, sounded twice | `extra_time_added_tone_01` | 1175 Hz |
| the score counter: one pitch, one tick for every step of the count | `score_counter_and_reveal_good` | 2093 Hz |
| the score reveal: one bright pitch over a burst of noise | `score_counter_and_reveal_good` | 1568 Hz |
| the bus stop bell: one struck pitch | `bus_stop_bell_pressed_01` | 932 Hz |
| the transit card reader accepted: one beep | `transit_card_tapped_accepted_01` | 1760 Hz |
| the transit card reader refused: a buzz on this base, sounded twice | `transit_card_tapped_refused` | 247 Hz |
| the crosswalk walk signal: short chirps at one pitch, in pairs | `crosswalk_walk_signal_chirping_01` | 2794 Hz |
| the crosswalk waiting tick: one pitch, once a second | `crosswalk_waiting_tick_loop` | 880 Hz |
| the rice cooker done tone: one pitch, three beeps, no voice | `rice_cooker_done_tone_01` | 1245 Hz |
| the washing machine end tone: one pitch, three beeps (its start key beeps on the same pitch) | `washing_machine_end_tone_01` | 1661 Hz |
| the floor heating panel key: one short pitch | `floor_heating_panel_switched_on_01` | 2637 Hz |
| the washer drum turning: its motor hum on the mains (the PC fans hum on its second harmonic) | `washing_machine_drum_turning_loop` | 60 Hz |

## Four systems, every state

- **The PC at the desk**: switched on, the fans spinning up `pc_switched_on_fans_spinning_up`, the fans running, looped `pc_fans_running_loop`, switched off, the fans winding down `pc_switched_off_fans_winding_down`
- **The karaoke disco light**: switched on `disco_light_switched_on`, the motor turning, looped `disco_light_motor_turning_loop`, switched off `disco_light_switched_off`
- **The delivery scooter**: started `delivery_scooter_started`, idling, looped `delivery_scooter_idling_loop`, switched off `delivery_scooter_switched_off`
- **The balcony washing machine**: started and filling `washing_machine_started_and_filling`, the drum turning, looped `washing_machine_drum_turning_loop`, stopped and drained `washing_machine_stopped_and_drained`

**Crossfade them.** A start file runs on after the machine is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `pc_switched_on_fans_spinning_up` | `pc_fans_running_loop` | 1.7 s |
| `disco_light_switched_on` | `disco_light_motor_turning_loop` | 1.3 s |
| `delivery_scooter_started` | `delivery_scooter_idling_loop` | 2.3 s |
| `washing_machine_started_and_filling` | `washing_machine_drum_turning_loop` | 2.1 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. Each ending opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.1 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the ending begins.

In tone, 8 of the 12 pairs of states inside a system, a start and an ending against their own loop included, are at least 9% apart in brightness. `delivery_scooter_started` is 6.2% from `delivery_scooter_idling_loop` and `washing_machine_stopped_and_drained` is 5.7% from `washing_machine_drum_turning_loop` in brightness, so those pairs sit close in tone: a loop's length is only its period, and the two differ in use, the loop running on and the one shot playing once. `pc_switched_on_fans_spinning_up` and `pc_switched_off_fans_winding_down` are 1.2% apart in brightness and 36% apart in length; and `disco_light_switched_on` and `disco_light_switched_off` are 0.3% apart in brightness and 32% apart in length: one shots told apart by length. Every pair is at least 9% apart in brightness or 18% apart in length; files of two different systems were not compared. We read the loop points back from the finished files.

## The alley and the rain, three loops that stack

`alley_at_night_bed_loop`, `rain_on_the_plastic_awning_layer_loop` and `downpour_layer_loop` are three loops of one length (6.0 s each). Play the first alone for a dry night in the alley, add the second when it starts to rain and the third for a downpour: start every layer at the same moment and raise or lower a layer's volume to move the rain up or down, so the layers stay in step. The alley at night: a far road, a shop sign buzzing, a scooter now and then. The rain layer: drops drumming on a plastic awning, a gutter running. The downpour layer: heavy rain on the street and the awning sheeting over.

We summed the layers from the shipped files, one tier at a time, and each sum wraps without a click or a change of level, with its crest factor at or under 22 dB (a bed, not a pile of peaks):

| play together | crest factor | gain that brings the peak to full scale |
| --- | --- | --- |
| `alley_at_night_bed_loop` | 12.9 dB | 7.1 dB |
| `alley_at_night_bed_loop` + `rain_on_the_plastic_awning_layer_loop` | 15.5 dB | 1.5 dB |
| `alley_at_night_bed_loop` + `rain_on_the_plastic_awning_layer_loop` + `downpour_layer_loop` | 16.0 dB | -0.8 dB |

The layers add up, so the full stack is louder than any one layer; the last column is how much you can raise that sum before its peak reaches full scale. A negative figure means that sum, played with every layer at full level, would peak over full scale by that much: turn the layers down together by at least that much (0.8 dB for three layers).

## No voices, no music

Nobody speaks: no announcer on the bus, no voice from the rice cooker or the kiosk, no singer in the karaoke room and no crowd at the tent bar. That is deliberate, so that the pack sits beside the voices your game already has. No cue is a tune: every tone of the kiosk, the card reader, the crosswalk, the karaoke remote and the appliances holds one pitch, and none is the real signal of any city, transit operator or maker. There is no music: the karaoke room has no song in it, so put your own over the beds.

## If you also own our other packs

Golmok leaves out Top Shelf's cocktail shakers, beer taps, soda gun and nightclub; Galleria's escalators, fountain, tag gate, coin ride and photo booth; and Short Order's fryer, griddle, drinks tower and drive through window. Some jobs are in more than one of our packs, so we measured them.

We compared 23 pairs of files with three of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Top Shelf (bar, cocktail and nightclub sound effects)**, 8 comparisons: a bottle opened, a second bottle opened, two glasses toasted, four glasses toasted, a stool dragged, a second stool dragged, a bottle set down and a spirit poured into a small glass.
- **Galleria (shopping mall and dead mall sound effects)**, 7 comparisons: a heavy shutter raised, a lighter shutter raised, a heavy shutter lowered, a lighter shutter lowered, rain on a roof overhead, looped, the place at night, looped and a two note call chime.
- **Short Order (fast food line and drive-thru sound effects)**, 8 comparisons: a card payment accepted, a second card accepted, a card payment refused, an order accepted, an order refused, a machine fan running, looped, the place late at night, looped and a short alert beep.

That is 23 comparisons over 17 different sounds of this pack (23 files: where a sound has takes, each comparison names the take it used). It is not a comparison with everything we sell: other packs of ours have impacts, motors and hisses that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs and in three more of ours, and no file in this pack carries the samples of any of them. Top Shelf, Galleria and Short Order have their own pages on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, 20 dB under full scale RMS, with its peak held at least 1.5 dB under full scale; 145 of the 162 files land within 2 dB of it. That loudness is measured over each file's sounding span, from its first to its last sample within 50 dB of its peak, so a quiet tail does not pull a file down; a meter that averages the whole file reads files with a long tail lower. 1 file sits 5 dB or more under the target: `floor_heating_pipes_ticking_as_they_warm_01`, 5.2 dB under. `floor_heating_pipes_ticking_as_they_warm_01` reached the peak ceiling before its loudness reached the target, so raise it in your mixer if it sits too low. The inner 80% of the pack sits inside **2.07 dB**.

**Anti repetition.** 56 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. In the five ordered sets above, the word inside a name (`mechanical_keyboard_typing_fast`, `soju_bottle_set_down_half`, `bus_pulling_away_hard`) is the step, not a take. Anywhere else a word in a name names a different sound: `shoe_cabinet_opened_01` and `shoe_cabinet_shut_01` are takes of two different sounds, not steps of a measured set.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 16 files (from fourteen sounds) lose the most there: `disco_light_switched_off`, `disco_light_switched_on`, `delivery_scooter_switched_off`, `bus_pulling_away_gentle`, `delivery_scooter_started`, `bus_pulling_away_hard`, `bus_pulling_away_normal`, `microphone_tapped_to_test` (both takes), `bus_idling_at_the_stop_loop`, `delivery_scooter_idling_loop`, `slippers_kicked_off_at_the_door` (both takes), `disco_light_motor_turning_loop`, `delivery_scooter_passing_by` (take 03 of three), `kimchi_fridge_lid_dropped_shut` (take 02 of two). Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** The one shots of the PC bang carry the PC bang's long low room; those of the karaoke room carry the small padded karaoke booth; those of the tent bar carry the plastic tent, quietly. In the bus and the street, the files made there carry the street between the buildings, and `transit_card_tapped_accepted`, `transit_card_tapped_refused` and `bus_stop_bell_pressed` carry the inside of the bus, where they are done. In the apartment, the files made there carry the apartment's rooms, and `washing_machine_started_and_filling`, `washing_machine_stopped_and_drained`, `washing_machine_end_tone` and `window_insect_screen_slid` carry the enclosed balcony, where they are done. Only the rungs of the five sets above are dry, so each rung's length is its own and never a room's tail. Every loop carries its place.

**Engines.** **Godot 4**: import the `wav` folder for the 13 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 13 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so play extra loops through a plugin that plays more than one, and the standard Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each struck material is its own body with its own partials: hard ABS keycaps, the switch springs under them, a laminate desk (under the mouse) and floor, small plastic shells (the mouse, the headset), a foam noodle cup, thin aluminium (a drink can, a bottle cap, the bus door leaves, the insect screen's track), steel (the chair's tilt lock, the karaoke door's handle, the bus stop bell, the crosswalk button, the shutter's bottom rail, the rice cooker's latch, the washer's door lock), the karaoke room's heavy door, the glass panel in that door, a tambourine's brass jingles, the tambourine's skin, hard plastic (the kiosk keys, the card readers, the keypad remote, the top box, the panels and switches), hollow plastic stools, rubber (the bus door edges, the kimchi fridge seal, the slipper soles), corrugated steel shutter slats, green glass bottles, small shot glasses, flat steel chopsticks, a steel bowl, the floor heating's pipes, hard lids (the scooter's top box, the rice cooker, the kimchi fridge), the shoe cabinet's door, the entry tiles and a plastic awning under the rain. The rain, the steam, the air brakes and the bus doors, the poured water and the poured shot, the foil and the paper, the fans' air and the street's far noise are shaped noise; the PC fans, the disco light, the scooter, the bus and the washer are motors or engines whose pitch follows their speed. Each loop is built so that its end runs straight on into its start, so it wraps without a seam or a change of level. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture was made by an AI image model, and its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video, and name no city's transit operator, no chain, brand or company.
- Not in the pack: voices of any kind, music of any kind, a convenience store, a school and a street market, a subway, an elevator, a digital door lock and an intercom, cars and traffic up close, the real chimes, jingles or announcements of any city, transit operator or maker, and a crowd.
- There are no dry versions of the placed files: each one shot outside the dry ones named under **Places** keeps its place. Every file is mono.
- The measurements in `pack_proof.json` (1644 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and systems above. They are not a judgement that the pack sounds good, and nobody has listened to it for this document. Listen to the free demo before you buy.

---

*Golmok: Modern Korean City Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Golmok by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
