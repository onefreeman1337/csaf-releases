# Short Order: Fast Food and Drive-Thru Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Short Order: Fast Food and Drive-Thru Sound Effects  
**Engine:** Any engine (WAV and OGG)  
**Docs published:** 2026-12-30


---

# Short Order Food Truck: Street Food Sound Effects

**159 sound effects for one food truck and the night market around it, in one palette: the truck (its side door and step, the serving hatch, the awning, the order screen, the propane valve, the fridge and its compressor, the menu board, and the generator, started, run at idle, half load and full load and switched off), the wok (the burner lit, roaring and turned up to low, half and full, oil, tossing, a flare, the ladle and fritters from the oil), the grill, the pot and the block (charcoal, skewers laid by the count, the noodle pot and broth by the ladle, the cleaver on its block, the plancha and two spatulas, a tortilla, and the vertical spit), serving and paying (the paper boat, the noodle box, chopsticks, the paper sleeve, the cup sealer, notes, the cash tin and change by the coin, and the phone card reader) and the night market (canopies, the tarp and its bungee, folding tables, plastic stools, string lights, the ice cooler, a hand cart and a bicycle), with three trade loops that stack and three more beds. There are no voices and no music in it.**

- **The truck:** the side door pulled open and slammed shut, a step climbed into the truck, the serving hatch propped open and pulled shut, the awning cranked out and cranked in, the order screen tapped on the window, the propane valve opened, the truck fridge door opened and shut, the menu board set out on the pavement, the generator pull started, running at idle, half load and full load (each looped) and switched off, and the truck fridge compressor kicked on, running (looped) and cut out.
- **The wok:** the wok burner lit, roaring (looped) and shut off, the burner turned up to low, half and full, oil swirled round the hot wok, the wok tossed over a high flame, the wok flared up in a burst of flame, the wok ladle scraped round the wok and knocked on the rim, the wok rinsed with a splash of water, and fritters lowered into the wok of oil and lifted out on the spider.
- **The grill, the pot and the block:** charcoal poured into the grill, the coals fanned with a hand fan, one skewer, three skewers and six skewers laid on the coals, skewers turned on the grill, fat dripped and flared on the coals, the charcoal grill crackling (looped), noodles dropped into the boiling pot, the noodle basket shaken out, broth poured into a bowl by the ladle (one ladle, two ladles and three ladles), the stock pot at a rolling boil (looped), the cleaver chopped on the wooden block, herbs chopped fast with the cleaver, the cleaver scraped across the block, the plancha chopped with two spatulas, a tortilla warmed and flipped by hand, and the vertical spit motor switched on, the spit turning and dripping (looped), the motor switched off and meat shaved off the spit.
- **Serving and paying:** food tipped into a paper boat, a noodle box folded shut, chopsticks snapped apart, a skewer handed over in a paper sleeve, a lime squeezed over the dish, the cup sealer pressed down, a straw stabbed through the sealed lid, notes counted off the roll, the cash tin opened, coins dropped into the cash tin, change counted out by the coin (one coin, three coins and six coins), the cash tin snapped shut, and a card tapped on the phone reader, approved and declined.
- **The night market:** a canopy frame opened out, a canopy flapped in a gust, a tarp tied down with a bungee, rain tipped off the canopy edge, folding table legs snapped open, plastic stools pulled off the stack, the string lights plugged in, string light bulbs knocked in the wind, the ice cooler lid lifted, bottles pulled from the ice, a hand cart wheeled over the paving and a bicycle wheeled past, its hub ticking.
- **The beds:** the market setting up with an evening trade layer and a packed night market layer over it (three loops that stack, see below), rain on the market canopy, the market after closing and the street beyond the market, each looped.

Every sound here is an object, a material or an action of the street food trade: an aluminium truck and its hatch, a carbon steel wok over a gas jet, charcoal, a stock pot, a wooden block and a cleaver, paper boats and sleeves, coins and notes, canvas canopies, folding tables and string lights. The people are left for your game to give a voice to.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The truck** (33)
- **The wok** (24)
- **The grill, the pot and the block** (40)
- **Serving and paying** (31)
- **The night market** (25)
- **The beds** (6)

14 of the files are seamless loops (`*_loop`): `generator_running_at_idle_loop`, `generator_running_at_half_load_loop`, `generator_running_at_full_load_loop`, `truck_fridge_compressor_running_loop`, `wok_burner_roaring_loop`, `charcoal_grill_crackling_loop`, `stock_pot_at_a_rolling_boil_loop`, `vertical_spit_turning_and_dripping_loop`, `market_setting_up_bed_loop`, `evening_trade_layer_loop`, `packed_night_market_layer_loop`, `rain_on_the_market_canopy_bed_loop`, `market_after_closing_bed_loop`, `the_street_beyond_the_market_bed_loop`.

Beside the sounds: `MANIFEST.md` lists every file with its length and whether it loops. `pack.json` is the design data the pack was built from, for a script that wires the sets into your game: `declaredSlots` (the sections), `ladders` (the four sets), `mechanisms` (the four machines, a start, a loop and an ending each, and the generator's three load loops), `systems` (the trade layers), `chains` (the moments) and `tones` (the design pitches); you never need it to use the sounds. `pack_proof.json` holds every gate measurement and check, and `series_proof.json` the comparisons with our other packs; the crossfade times, the endings' levels, the level spread inside a set, the small speaker list and the stacked loops' crest and gain figures below come from the build's own measurements of the same shipped files and are printed here, not in a file.

## Whole moments, in order

Play these files one after another. A loop in a moment keeps running under the files after it, for as long as your scene needs, and the same moment stops it. Where a start file comes just before its loop, bring the loop in at the time given under **Crossfade them** below. A lifecycle's loop runs on under every file until its own ending comes, wherever that is in the moment: start the ending and fade the loop out under it. `rain_on_the_market_canopy_bed_loop` has no ending of its own: it runs until the next file starts: fade it out under that file, never cut it off. The length is all of the files end to end, with each loop counted once at its own length.

| moment | files | length |
| --- | --- | --- |
| Opening the truck | `side_door_pulled_open_01`, `step_climbed_into_the_truck_01`, `propane_valve_opened_01`, `serving_hatch_propped_open_01`, `awning_cranked_out_01`, `menu_board_set_out_on_the_pavement_01` | 9.4 s |
| A wok order | `order_screen_tapped_on_the_window_01`, `wok_burner_lit`, `wok_burner_roaring_loop`, `oil_swirled_round_the_hot_wok_01`, `wok_tossed_over_a_high_flame_01`, `wok_flared_up_in_a_burst_of_flame_01`, `wok_ladle_scraped_round_the_wok_01`, `wok_burner_shut_off`, `food_tipped_into_a_paper_boat_01` | 11.9 s |
| Skewers off the coals | `charcoal_poured_into_the_grill_01`, `coals_fanned_with_a_hand_fan_01`, `skewers_laid_on_the_coals_three_skewers`, `fat_dripped_and_flared_on_the_coals_01`, `skewers_turned_on_the_grill_01`, `skewer_handed_over_in_a_paper_sleeve_01` | 7.4 s |
| A bowl of noodles | `noodles_dropped_into_the_boiling_pot_01`, `noodle_basket_shaken_out_01`, `broth_poured_into_a_bowl_two_ladles`, `lime_squeezed_over_the_dish_01`, `chopsticks_snapped_apart_01` | 6.1 s |
| A wrap from the spit | `vertical_spit_motor_switched_on`, `vertical_spit_turning_and_dripping_loop`, `meat_shaved_off_the_vertical_spit_01`, `tortilla_warmed_and_flipped_by_hand_01`, `plancha_chopped_with_two_spatulas_01`, `vertical_spit_motor_switched_off`, `food_tipped_into_a_paper_boat_02` | 10.4 s |
| Paying cash | `notes_counted_off_the_roll_01`, `cash_tin_opened_01`, `coins_dropped_into_the_cash_tin_01`, `change_counted_out_three_coins`, `cash_tin_snapped_shut_01` | 4.6 s |
| Paying by card | `order_screen_tapped_on_the_window_02`, `card_tapped_on_the_phone_reader_approved_01`, `cup_sealer_pressed_down_01`, `straw_stabbed_through_the_sealed_lid_01` | 2.7 s |
| Rain at the market | `canopy_flapped_in_a_gust_01`, `tarp_tied_down_with_a_bungee_01`, `rain_on_the_market_canopy_bed_loop`, `rain_tipped_off_the_canopy_edge_01` | 9.3 s |
| Closing up | `generator_running_at_idle_loop`, `serving_hatch_pulled_shut_01`, `awning_cranked_in_01`, `generator_switched_off`, `side_door_slammed_shut_01` | 9.7 s |

## Four sets that grow in order

- **The wok burner turned up to low, half and full, each setting a brighter roar.** `wok_burner_turned_up_to_low` (1208 Hz), `wok_burner_turned_up_to_half` (2693 Hz), `wok_burner_turned_up_to_full` (5768 Hz).
- **One, three and six skewers laid on the charcoal, each a longer sizzle.** `skewers_laid_on_the_coals_one_skewer` (1.15 s), `skewers_laid_on_the_coals_three_skewers` (2.15 s), `skewers_laid_on_the_coals_six_skewers` (3.80 s).
- **One, two and three ladles of broth poured into a bowl, each pour longer.** `broth_poured_into_a_bowl_one_ladle` (0.88 s), `broth_poured_into_a_bowl_two_ladles` (1.87 s), `broth_poured_into_a_bowl_three_ladles` (3.38 s).
- **One, three and six coins of change counted out of the tin, each count longer.** `change_counted_out_one_coin` (0.41 s), `change_counted_out_three_coins` (0.93 s), `change_counted_out_six_coins` (1.71 s).

Measured from the shipped files: 8 steps from one file to the next; 0 failing. One set moves in brightness: the wok burner roars brighter at each higher setting, each rung at least 8% away from the one before; brightness here and below is the spectral centroid, the balance point of the spectrum, so its Hz figure is not a pitch. The other three move in length, each rung at least 12% away from the one before: the skewers lay and sizzle longer as there are more of them, the broth pours longer with each ladle, and the change counts out longer with each coin. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 0.84 dB apart (the widest is the change set). Turn the early rungs down and the late ones up in your own mixer if you want the level to climb too.

## Picking the rung

Each set maps onto something your game already knows. **The wok flame:** each is one turn of the valve, the roar swelling to that setting and easing off, so play it as the cook turns the knob (low for a sauce, full for a fast stir fry) and hold the burner itself on `wok_burner_roaring_loop`: `wok_burner_turned_up_to_low`, `wok_burner_turned_up_to_half` and `wok_burner_turned_up_to_full`. **The skewers:** pick by the order, one skewer for a snack and six for a full plate: `skewers_laid_on_the_coals_one_skewer`, `skewers_laid_on_the_coals_three_skewers` and `skewers_laid_on_the_coals_six_skewers`. **The broth:** pick by the bowl, one ladle for a small cup and three for a full bowl of noodles: `broth_poured_into_a_bowl_one_ladle`, `broth_poured_into_a_bowl_two_ladles` and `broth_poured_into_a_bowl_three_ladles`. **The change:** pick by how much change is owed: `change_counted_out_one_coin`, `change_counted_out_three_coins` and `change_counted_out_six_coins`.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch, never a tune, and the figure given is the pitch it is built on. Where a row names take 01, the other takes of the card reader beep hold the same pitch: a take changes the length and the sounds around the tone, never the tone. The table holds the pitches the pack is built on; it does not list every steady tone. The string lights' buzz, the vertical spit's motor whine, the generator's fan and the rising note of the broth as it pours are tones too, and are left out of the table.

| sound | file | pitch |
| --- | --- | --- |
| the phone card reader: one short beep when a card is approved, three short beeps at the same pitch when it is declined | `card_tapped_on_the_phone_reader_approved_01` | 2150 Hz |
| the fridge compressor's hum, on the mains base | `truck_fridge_compressor_running_loop` | 60 Hz |

While they run, the fridge compressor hums on the mains base of 60 Hz and its whole multiples, and the vertical spit carries that same mains hum under the higher whine of its gear motor. The generator's engine fires 25 times a second at idle, 28 times a second at half load and 30 times a second at full load; that is a firing rate you hear as a beat, not a pitch, and each of its loops holds a whole number of firings so the beat lands in the same place every time round; its cooling fan hums quietly under the beat. The wok burner is a jet of gas and holds no pitch. Struck things ring at resonances of their own, part of the object's sound rather than a held tone. Every figure in this section is the design figure its recipe is built on, not a measurement.

## Four machines and the generator by load, every state

- **The generator**: pull started, catching on the second pull `generator_pull_started`, running at idle, looped `generator_running_at_idle_loop`, switched off, coasting down `generator_switched_off`
- **The generator, by load**: at idle, looped `generator_running_at_idle_loop`, under half load, looped `generator_running_at_half_load_loop`, under full load, looped `generator_running_at_full_load_loop`
- **The truck fridge compressor**: kicked on `truck_fridge_compressor_kicked_on`, running, looped `truck_fridge_compressor_running_loop`, cut out `truck_fridge_compressor_cut_out`
- **The wok burner**: lit with the igniter `wok_burner_lit`, roaring, looped `wok_burner_roaring_loop`, shut off at the valve `wok_burner_shut_off`
- **The vertical spit**: the motor switched on `vertical_spit_motor_switched_on`, turning and dripping, looped `vertical_spit_turning_and_dripping_loop`, the motor switched off `vertical_spit_motor_switched_off`

**Crossfade them.** A start file runs on after the thing is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `generator_pull_started` | `generator_running_at_idle_loop` | 2.7 s |
| `truck_fridge_compressor_kicked_on` | `truck_fridge_compressor_running_loop` | 1.3 s |
| `wok_burner_lit` | `wok_burner_roaring_loop` | 1.2 s |
| `vertical_spit_motor_switched_on` | `vertical_spit_turning_and_dripping_loop` | 1.1 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. Each ending opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.1 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the ending begins.

One start or ending, `wok_burner_lit`, sits close in tone to its own loop and is told apart by use: it plays once while its loop runs on. In one machine the start and the ending are told apart by length, at least 32% apart. The generator's three load loops are each told apart by brightness, at least 29% apart, since a loop's length is only how long it takes to come round: switch between them as the truck draws more power. Files of two different machines were not compared; each file's brightness and length are in `pack_proof.json`. We read the loop points back from the finished files.

## The night market by trade, three loops that stack

`market_setting_up_bed_loop`, `evening_trade_layer_loop` and `packed_night_market_layer_loop` are three loops of one length (6.0 s each). Play the first alone while the market sets up, add the second for the evening trade and the third when the market is packed. The layers are footsteps, cooking, paper and coins, never talk. Start every layer at the same moment and raise or lower a layer's volume to bring the trade up or let it fall away, so the layers stay in step. The market setting up: canopies and tables opened, generators idling along the row, the first coals ticking. The evening trade layer: woks and grills sizzling at the stalls, paper boats and coins, footsteps on the paving. The packed night market layer: cleavers on blocks, ladles on woks, cash tins and card beeps, many more feet, all at speed.

We summed the layers from the shipped files, one tier at a time, and measured each sum at its wrap: no click, and no change of level larger than the loop already makes inside itself, with its crest factor at or under 22 dB (a bed, not a pile of peaks):

| play together | crest factor | gain that brings the peak to full scale |
| --- | --- | --- |
| `market_setting_up_bed_loop` | 18.0 dB | 2.0 dB |
| `market_setting_up_bed_loop` + `evening_trade_layer_loop` | 16.9 dB | 0.1 dB |
| `market_setting_up_bed_loop` + `evening_trade_layer_loop` + `packed_night_market_layer_loop` | 16.4 dB | -1.2 dB |

The layers add up, so the full stack is louder than any one layer; the last column is how much you can raise that sum before its peak reaches full scale. A negative figure means that sum, played with every layer at full level, would peak over full scale by that much: turn the layers down together by at least that much (1.2 dB for three layers). These figures are measured on the WAV files. The OGG copies were not summed, and a lossy decode can peak a little higher than its WAV, so when you stack the OGGs leave 1 dB more than the table gives.

## No voices, no music

Nobody speaks, sings or laughs: there are no voices, no crowd and no chatter, so the voices of your own game can sit over the scene. The market's trade layers are footsteps, cooking, paper and coins, never talk. There is no music: no radio, no speaker and no busker. The phone card reader beeps on one pitch, once when a card is approved and three times at that same pitch when it is declined, and no cue is a tune. The order screen on the window is taps only, with no tones. No film, show, game, real market, brand or person is named anywhere in the pack's sounds, and every sound is synthesised from code.

## Beside our other packs

Short Order (the fast food line) and Short Order Diner (the roadside diner) come with this pack on the same page. Short Order Food Truck leaves out Short Order Diner's flat top, its coffee brewer, its booths and its jukebox; Short Order's fryer, its griddle, its soda fountain and its drive-thru; and Golmok's delivery scooter, its tent bar and its karaoke room. The one hot plate in this pack is the street cook's plancha, chopped with two spatulas and used to warm a tortilla; against Short Order's spatulas clacked on its griddle it measures 48% brighter and 86% longer. Some jobs are in more than one of our packs, so we measured them.

We compared 60 pairs of files with those two packs and one more of ours, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Short Order Diner (roadside diner sound effects)**, 17 comparisons: meat laid on to cook, food turned over as it cooks, the cooking surface frying, looped, a steel tool worked over the hot metal, a hot pour into a vessel, a sauce or juice added to the plate, coins handed over, the way in opened, the way in shut, a small motor switched on, a small motor turning, looped, a small motor switched off, the place at opening, looped, the first trade layer, looped, the busiest layer, looped, late at night, looped and the road outside, looped.
- **Short Order (fast food kitchen and drive-thru sound effects)**, 27 comparisons: food laid on to cook, food turned as it cooks, the cooking surface searing, looped, food tossed as it cooks, spatulas worked on the hot steel, the cooking surface cleaned with water, food lowered into hot oil, food lifted out of hot oil, food put into paper, food boxed, food handed over, a cup closed, a straw into the lid, an order keyed in, a card payment approved, a card payment declined, the serving window opened, the serving window shut, the cold store opened, the cold store shut, the cold store running, looped, a motor switched on, a motor switched off, the place at opening, looped, the first rush layer, looped, the busiest layer, looped and late at night, looped.
- **Golmok (modern Korean city sound effects)**, 16 comparisons: a card tapped and accepted, a card tapped and refused, a plastic stool handled, rain on an awning, looped, the shop front opened, the shop front shut, a small engine started, a small engine idling, looped, a small engine switched off, something passing on the street, the street at night, looped, a tent flap or canopy moved, noodles into hot water, chopsticks handled, a cold box lid lifted and a cold drink taken.

That is 60 comparisons over 49 different sounds of this pack (53 files: where a sound has takes, each comparison names the take it used). It is not a comparison with everything we sell: other packs of ours have impacts, motors and hisses that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs and in three more of ours, and no file in this pack carries the samples of any of them. Short Order and Short Order Diner are the other packs on the same itch page, so one purchase there gets all three. Golmok has its own page on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, 20 dB under full scale RMS, with its peak held at least 1.5 dB under full scale; 146 of the 159 files land within 2 dB of it. That loudness is measured over each file's sounding span, from its first to its last sample within 50 dB of its peak, so a quiet tail does not pull a file down; a meter that averages the whole file reads files with a long tail lower. 3 files sit 5 dB or more under the target: `order_screen_tapped_on_the_window_02`, 6.6 dB under; `truck_fridge_compressor_cut_out`, 6.6 dB under; `order_screen_tapped_on_the_window_03`, 6.6 dB under. Of these, `truck_fridge_compressor_cut_out` is an ending turned down on purpose, so that it opens at the level of the loop it follows (see "Crossfade them" above). `order_screen_tapped_on_the_window_02` and `order_screen_tapped_on_the_window_03` each reached the peak ceiling before their loudness reached the target, so raise them in your mixer if they sit too low. The inner 80% of the pack sits inside **1.56 dB**.

**Anti repetition.** 56 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. In the four ordered sets above, the word inside a name (`skewers_laid_on_the_coals_three_skewers`, `broth_poured_into_a_bowl_two_ladles`, `change_counted_out_three_coins`) is the step, not a take. Anywhere else a word in a name names a different sound: `cash_tin_opened_01` and `cash_tin_snapped_shut_01` are takes of two different sounds, not steps of a measured set.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 6 files (from five sounds) lose the most there: `vertical_spit_motor_switched_off`, `truck_fridge_compressor_kicked_on`, `vertical_spit_motor_switched_on`, `cleaver_chopped_on_the_wooden_block` (takes 01 and 03 of three), `truck_fridge_compressor_cut_out`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** The one shots that are rungs of the four sets above have no room built in, so each rung's length is the sound itself and never a room's tail. Every other one shot has a little of its room's reverb built in, so it sits in the space it comes from. The one shots of the wok, the grill, the pot and the block and serving and paying have the open street at night, between the stalls. In the truck, `truck_fridge_door_opened`, `truck_fridge_door_shut`, `truck_fridge_compressor_kicked_on` and `truck_fridge_compressor_cut_out` have the inside of the truck, close between its steel walls; the rest of its one shots have the open street at night, between the stalls. In the night market, `canopy_flapped_in_a_gust` has the space under a market canopy, the cloth close overhead; the rest of its one shots have the open street at night, between the stalls. Every loop has its room built in.

**Engines.** **Godot 4**: import the `wav` folder for the 14 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 14 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so play extra loops through a plugin that plays more than one, and the standard Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each struck material is its own body with its own partials: aluminium (the side door, the serving hatch, the awning and the folding table), steel (the latches, the propane valve, the cleaver, the noodle basket, the cash tin's lid catch and the canopy frame), the carbon steel wok, cast iron (the grill grate and the plancha), wood (the chopping block and the menu board), bamboo (the skewers and the chopsticks), lump charcoal, the cash tin, the coins, glass (the order screen, the string light bulbs and the bottles), the ceramic bowl, plastic (the switches, the card reader, the ice cooler and the stools), the paving (under the menu board, the table and the stools) and the canopy canvas. The roar of the wok burner, the sizzle of oil and fat, the crackle of the charcoal, the boil, the paper, the canvas of the canopies, the rain and the street beyond are shaped noise. The fridge compressor holds a motor tone on the mains base and its whole multiples, the vertical spit carries that same mains hum under the higher whine of its gear motor, and the generator's engine beats at its firing rate. Each loop is built so that its end runs straight on into its start, so it wraps without a click, and its level at the wrap moves no more than it moves inside the loop. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture, its lettering and the store charts are all drawn by AI written code; no image model made them.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video.
- Not in the pack: voices of any kind (no vendor calling out, no crowd and no chatter), music of any kind, the griddle, the fryer basket and the order tones (those are in Short Order, sold with this pack on one itch page), the flat top and the jukebox (in Short Order Diner, on the same page; the one hot plate in this pack is the street cook's plancha, named under the same page above), a delivery scooter and cars pulling up close (the street beyond the market is a bed), a cash register and a receipt printer, fireworks, and the sounds of any existing game, film or show.
- There are no dry versions of the placed files: each one shot outside the dry ones named under **Places** keeps its place. Every file is mono.
- The measurements in `pack_proof.json` (1615 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and lifecycles above. They are not a judgement that the pack sounds good, and nobody has listened to it. Listen to the free demo before you buy.

---

*Short Order Food Truck: Street Food Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Short Order Food Truck by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
