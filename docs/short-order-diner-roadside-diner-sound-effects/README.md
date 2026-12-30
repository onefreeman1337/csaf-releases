# Short Order Diner: Roadside Diner Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Short Order Diner: Roadside Diner Sound Effects  
**Engine:** Any engine (WAV and OGG)  
**Docs published:** 2026-12-30


---

# Short Order Diner: Roadside Diner Sound Effects

**131 sound effects for one roadside diner, in one palette: the flat top at the counter (eggs cracked and flipped, bacon laid by the strip and pressed, hash browns spread and turned, pancakes ladled, flipped and stacked by height, toast and butter, the grill brick, and the flat top frying three ways), the counter (the coffee brewer, the glass pot and refills by amount, the thick diner mug, creamer and sugar, a milkshake poured from the steel cup and whipped cream, and the turning pie case), orders and service (the order wheel, the guest check, the pass shelf, plates stacked by count, silverware, the bus tub, china on laminate, the ketchup bottle and coins left on the table) and the booth and the jukebox (the front door and its bell, the vinyl booth, the counter stool, the napkin dispenser, the booth wallbox, the record changer, the run out groove, the tone arm and the ceiling fan), with three trade loops that stack and two more beds. There are no voices and no music in it.**

- **The flat top:** eggs cracked onto the flat top, an egg flipped over easy, bacon laid on the flat top one strip, three strips and five strips, bacon weighed down with the press, hash browns spread and turned in one piece, pancake batter ladled on, a pancake flipped, a pancake stack set down two, three and five high, toast popped up, butter spread on hot toast, the flat top scrubbed with the grill brick, and the flat top frying bacon, eggs and hash browns (each looped).
- **The counter:** the coffee brewer switched on, brewing (looped) and its last drips, the coffee pot lifted off the warmer and set back on it, coffee refilled a splash, half a mug and to the brim, a diner mug set down on the counter, a spoon clinked round a thick mug, a creamer cup peeled and tipped in, a sugar pourer tipped over a mug, a milkshake poured thick from the steel cup, whipped cream sprayed on top, the pie case turntable switched on, turning (looped) and stopped, the pie case door slid open and a slice of pie lifted with the server.
- **Orders and service:** an order ticket clipped on the wheel, the order wheel spun round, a guest check torn from the pad, a plate slid onto the pass shelf, plates stacked two, four and six high, silverware rolled in a napkin, silverware dropped into the bus tub, the bus tub set down full, a plate set down on a diner table, a knife and fork on a china plate, the ketchup bottle slapped on its bottom and coins left on the table.
- **The booth and the jukebox:** the front door opened and swung shut with its bell, a vinyl booth seat sat on, a slide along the vinyl bench, a counter stool spun on its post, a diner table wiped down, napkins pulled from the dispenser, a coin dropped into the booth wallbox, its title pages flipped and a letter and a number keyed, the jukebox record changer started, running (looped) and the record set on the platter, the run out groove at the end of a side (looped), the tone arm lifted, and the ceiling fan's pull chain on, the fan turning (looped) and the pull chain off.
- **The beds:** the diner at dawn with a breakfast service layer and a packed counter layer over it (three loops that stack, see below), the diner late at night and the highway traffic outside, each looped.

Every sound here is an object, a material or an action of the diner: a seasoned cast iron flat top, steel, heavy white china, thick mugs, glass, chrome, laminate, red vinyl, paper, coffee, batter and hot fat. The people are left for your game to give a voice to.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The flat top** (32)
- **The counter** (30)
- **Orders and service** (32)
- **The booth and the jukebox** (32)
- **The beds** (5)

13 of the files are seamless loops (`*_loop`): `flat_top_frying_bacon_loop`, `flat_top_frying_eggs_loop`, `flat_top_frying_hash_browns_loop`, `coffee_brewer_brewing_loop`, `pie_case_turntable_turning_loop`, `jukebox_record_changer_running_loop`, `jukebox_run_out_groove_loop`, `ceiling_fan_turning_loop`, `diner_at_dawn_bed_loop`, `breakfast_service_layer_loop`, `packed_counter_layer_loop`, `late_night_diner_bed_loop`, `highway_traffic_outside_bed_loop`.

Beside the sounds: `MANIFEST.md` lists every file with its length and whether it loops. `pack.json` is the design data the pack was built from, for a script that wires the sets into your game: `declaredSlots` (the sections), `ladders` (the four sets), `mechanisms` (the four machines, a start, a loop and an ending each, and the flat top's three food loops), `systems` (the trade layers), `chains` (the moments) and `tones` (the design pitches); you never need it to use the sounds. `pack_proof.json` holds every gate measurement and check, and `series_proof.json` the comparisons with our other packs; the crossfade times, the endings' levels, the level spread inside a set, the small speaker list and the stacked loops' crest and gain figures below come from the build's own measurements of the same shipped files and are printed here, not in a file.

## Whole moments, in order

Play these files one after another. A loop in a moment keeps running under the files after it, for as long as your scene needs, and the same moment stops it. Where a start file comes just before its loop, bring the loop in at the time given under **Crossfade them** below. A lifecycle's loop runs on under every file until its own ending comes, wherever that is in the moment: start the ending and fade the loop out under it. `jukebox_run_out_groove_loop` has no ending of its own: it runs until the next file starts, which cuts it off. The length is all of the files end to end, with each loop counted once at its own length.

| moment | files | length |
| --- | --- | --- |
| A breakfast order | `order_ticket_clipped_on_the_wheel_01`, `order_wheel_spun_round_01`, `eggs_cracked_onto_the_flat_top_01`, `bacon_laid_on_the_flat_top_three_strips`, `hash_browns_turned_in_one_piece_01`, `toast_popped_up_01`, `butter_spread_on_hot_toast_01`, `plate_slid_onto_the_pass_shelf_01` | 8.5 s |
| A short stack | `pancake_batter_ladled_on_01`, `pancake_flipped_01`, `pancake_stack_set_down_three_high`, `whipped_cream_sprayed_on_top_01`, `plate_set_down_on_a_diner_table_01` | 4.7 s |
| A cup of coffee | `coffee_brewer_switched_on`, `coffee_brewer_brewing_loop`, `coffee_brewer_last_drips`, `diner_mug_set_down_on_the_counter_01`, `coffee_pot_lifted_off_the_warmer_01`, `coffee_refilled_to_the_brim`, `coffee_pot_set_back_on_the_warmer_01`, `creamer_cup_peeled_and_tipped_in_01`, `spoon_clinked_round_a_thick_mug_01` | 14.8 s |
| A seat in a booth | `front_door_opened_with_its_bell_01`, `front_door_swung_shut_with_its_bell_01`, `vinyl_booth_seat_sat_on_01`, `slide_along_the_vinyl_bench_01`, `napkins_pulled_from_the_dispenser_01` | 7.4 s |
| A record picked at the booth | `jukebox_wallbox_coin_dropped_01`, `jukebox_wallbox_title_pages_flipped_01`, `jukebox_wallbox_letter_and_number_keyed_01`, `jukebox_record_changer_started`, `jukebox_record_changer_running_loop`, `jukebox_record_set_on_the_platter` | 8.6 s |
| Pie from the case | `pie_case_turntable_switched_on`, `pie_case_turntable_turning_loop`, `pie_case_turntable_stopped`, `pie_case_door_slid_open_01`, `slice_of_pie_lifted_with_the_server_01`, `plate_set_down_on_a_diner_table_02` | 10.0 s |
| Clearing the table | `knife_and_fork_on_a_china_plate_01`, `coins_left_on_the_table_01`, `plates_stacked_four_high`, `silverware_dropped_into_the_bus_tub_01`, `bus_tub_set_down_full_01`, `diner_table_wiped_down_01` | 5.0 s |
| Closing up | `jukebox_run_out_groove_loop`, `jukebox_tone_arm_lifted_01`, `flat_top_scrubbed_with_the_grill_brick_01`, `ceiling_fan_turning_loop`, `ceiling_fan_pull_chain_off`, `front_door_swung_shut_with_its_bell_02` | 15.2 s |

## Four sets that grow in order

- **One, three and five strips of bacon laid on the flat top, each lay and its sizzle longer.** `bacon_laid_on_the_flat_top_one_strip` (0.90 s), `bacon_laid_on_the_flat_top_three_strips` (1.70 s), `bacon_laid_on_the_flat_top_five_strips` (3.00 s).
- **A stack of pancakes two, three and five high set down on the plate, each taller stack a darker thump.** `pancake_stack_set_down_two_high` (1076 Hz), `pancake_stack_set_down_three_high` (726 Hz), `pancake_stack_set_down_five_high` (419 Hz).
- **A splash, half a mug and a mug filled to the brim from the glass pot, each pour longer.** `coffee_refilled_a_splash` (0.80 s), `coffee_refilled_half_a_mug` (1.60 s), `coffee_refilled_to_the_brim` (3.00 s).
- **Dirty plates stacked two, four and six high, each stack a longer run of china.** `plates_stacked_two_high` (0.56 s), `plates_stacked_four_high` (0.98 s), `plates_stacked_six_high` (1.40 s).

Measured from the shipped files: 8 steps from one file to the next; 0 failing. One set moves in brightness: the pancake stack lands darker with each taller stack, each rung at least 8% away from the one before; brightness here and below is the spectral centroid, the balance point of the spectrum, so its Hz figure is not a pitch. The other three move in length, each rung at least 12% away from the one before: the bacon lays and sizzles longer as there are more strips, the refill pours longer as the mug takes more, and the plate stack runs longer as more plates go on it. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 0.39 dB apart (the widest is the plate stack set). Turn the early rungs down and the late ones up in your own mixer if you want the level to climb too.

## Picking the rung

Each set maps onto something your game already knows. **The bacon:** pick by the order, one strip for a side and five for a full breakfast plate: `bacon_laid_on_the_flat_top_one_strip`, `bacon_laid_on_the_flat_top_three_strips` and `bacon_laid_on_the_flat_top_five_strips`. **The pancake stack:** pick by the order, two high for a short stack and five high for a tall one: `pancake_stack_set_down_two_high`, `pancake_stack_set_down_three_high` and `pancake_stack_set_down_five_high`. **The refill:** pick by how empty the mug was, a splash to top it up and to the brim for an empty one: `coffee_refilled_a_splash`, `coffee_refilled_half_a_mug` and `coffee_refilled_to_the_brim`. **The plate stack:** pick by how many plates come off the table: `plates_stacked_two_high`, `plates_stacked_four_high` and `plates_stacked_six_high`.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch, never a tune, and the figure given is the pitch it is built on. Where a row names take 01, the other takes of the door bell hold the same pitch: a take changes the length and the sounds around the tone, never the tone.

| sound | file | pitch |
| --- | --- | --- |
| the bell over the front door: one small brass bell on a spring, struck as the door swings, each strike a shade higher (0.4%) and softer; it rings in every take of the door opened and the door swung shut, and in the packed counter layer | `front_door_opened_with_its_bell_01` | 2349 Hz |
| the pie case motor's hum: the mains base the diner's motors sit on | `pie_case_turntable_turning_loop` | 60 Hz |

While they run, the machines hum on the mains base or a whole multiple of it; the pie case and the record changer motors glide up to their hum as they start and down from it as they stop, while the brewer and the fan swell and fade on a steady hum: the pie case's gear at three times it (180 Hz), the record changer's carriage at four times it (240 Hz), and the brewer's warmer and the ceiling fan at twice it (120 Hz). The counter stool's bearing squeals near 1250 Hz with a slow wobble, moved a little by the take, and holds no single pitch. Struck things ring at resonances of their own, part of the object's sound rather than a held tone. Every figure in this section is the design figure its recipe is built on, not a measurement.

## Four machines and the flat top, every state

- **The flat top, by what is frying**: frying bacon, looped `flat_top_frying_bacon_loop`, frying eggs, looped `flat_top_frying_eggs_loop`, frying hash browns, looped `flat_top_frying_hash_browns_loop`
- **The coffee brewer**: switched on `coffee_brewer_switched_on`, brewing, looped `coffee_brewer_brewing_loop`, the last drips into the pot `coffee_brewer_last_drips`
- **The pie case turntable**: the turntable switched on `pie_case_turntable_switched_on`, turning, looped `pie_case_turntable_turning_loop`, the turntable stopped `pie_case_turntable_stopped`
- **The jukebox record changer**: started `jukebox_record_changer_started`, running as the selector travels, looped `jukebox_record_changer_running_loop`, the record set on the platter `jukebox_record_set_on_the_platter`
- **The ceiling fan**: pull chain on `ceiling_fan_pull_chain_on`, turning, looped `ceiling_fan_turning_loop`, pull chain off `ceiling_fan_pull_chain_off`

**Crossfade them.** A start file runs on after the thing is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `coffee_brewer_switched_on` | `coffee_brewer_brewing_loop` | 1.6 s |
| `pie_case_turntable_switched_on` | `pie_case_turntable_turning_loop` | 1.7 s |
| `jukebox_record_changer_started` | `jukebox_record_changer_running_loop` | 1.4 s |
| `ceiling_fan_pull_chain_on` | `ceiling_fan_turning_loop` | 1.3 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. Each ending opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.1 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the ending begins.

One start or ending, `ceiling_fan_pull_chain_on`, sits close in tone to its own loop and is told apart by use: it plays once while its loop runs on. In two machines the start and the ending are told apart by length, at least 20% apart. The flat top's three food loops are each told apart by brightness, at least 30% apart, since a loop's length is only how long it takes to come round: switch between them as the order on the flat top changes. Files of two different machines were not compared; each file's brightness and length are in `pack_proof.json`. We read the loop points back from the finished files.

## The diner by trade, three loops that stack

`diner_at_dawn_bed_loop`, `breakfast_service_layer_loop` and `packed_counter_layer_loop` are three loops of one length (6.0 s each). Play the first alone while the diner is quiet, add the second when breakfast service starts and the third when the counter is packed: start every layer at the same moment and raise or lower a layer's volume to bring the trade up or let it fall away, so the layers stay in step. The diner at dawn: the brewer gurgling, the flat top ticking as it heats, the fan turning. The breakfast service layer: mugs and plates set down, a knife and fork on china, bacon on the flat top. The packed counter layer: the order wheel spun, plates stacked and slid to the pass, the door bell, all at speed.

We summed the layers from the shipped files, one tier at a time, and measured each sum at its wrap: no click, and no change of level larger than the loop already makes inside itself, with its crest factor at or under 22 dB (a bed, not a pile of peaks):

| play together | crest factor | gain that brings the peak to full scale |
| --- | --- | --- |
| `diner_at_dawn_bed_loop` | 18.0 dB | 2.0 dB |
| `diner_at_dawn_bed_loop` + `breakfast_service_layer_loop` | 18.2 dB | -0.9 dB |
| `diner_at_dawn_bed_loop` + `breakfast_service_layer_loop` + `packed_counter_layer_loop` | 17.0 dB | -1.5 dB |

The layers add up, so the full stack is louder than any one layer; the last column is how much you can raise that sum before its peak reaches full scale. A negative figure means that sum, played with every layer at full level, would peak over full scale by that much: turn the layers down together by at least that much (0.9 dB for two layers and 1.5 dB for three layers).

## No voices, no music

Nobody speaks, sings or laughs: there are no voices, no crowd and no chatter, so the voices of your own game can sit over the scene. There is no music: the jukebox is its mechanism only (the coin, the title pages, the keys, the record changer, the run out groove and the tone arm), and no record ever plays. The bell over the front door is one small bell built on one pitch, struck as the door swings, each strike a shade higher (0.4%) and softer, and no cue is a tune. No film, show, game, painting or person is named anywhere in the pack, and every sound is synthesised from code.

## Beside our other packs

Short Order (the fast food line) comes with this pack on the same page. Short Order Diner leaves out Short Order's fryer, its soda fountain and milkshake spindle, and its drive-thru; Hearthlight 02's stove, its oven, its sink and its kettle; and Top Shelf's cocktail station, its taps and its neon. Some jobs are in more than one of our packs, so we measured them.

We compared 53 pairs of files with that pack and two more of ours, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Short Order (fast food kitchen and drive-thru sound effects)**, 21 comparisons: food laid on the griddle, food pressed on the griddle, food turned with the turner, food flipped again, the griddle cleaned, the griddle frying, looped, bread toasted, hot coffee poured, a fan switched on, a fan running, looped, a fan switched off, a milkshake made and served, an order ticket put up, an order set out at the counter, things stacked after service, a cup set down, a sauce bottle used, the place at opening, looped, the first rush layer, looped, the busiest layer, looped and late at night, looped.
- **Hearthlight 02 (cozy kitchen cooking sound effects)**, 15 comparisons: an egg into the pan, eggs frying, looped, pancake batter in, pancakes plated, a pan frying, looped, a spoon stirred in a cup, a ladle poured, a plate set down, a cup set down, cutlery on a plate, coins at the end of a meal, a hot drink poured, the morning, looped, busy service, looped and a quiet room, looped.
- **Top Shelf (bar, cocktail and nightclub sound effects)**, 17 comparisons: a coin into the jukebox, a jukebox selection keyed, the jukebox record changed, the tone arm, a stool swivelled, a seat taken, something slid along the counter, a napkin, an order ticket put up, the front door opened, the front door shut, coins left for the staff, an egg cracked, a glass or mug set on the counter, a spoon stirred, a quiet room, looped and the street outside, looped.

That is 53 comparisons over 41 different sounds of this pack (49 files: where a sound has takes, each comparison names the take it used). It is not a comparison with everything we sell: other packs of ours have impacts, motors and hisses that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs and in three more of ours, and no file in this pack carries the samples of any of them. Short Order is the other pack on the same itch page, so one purchase there gets both. Hearthlight 02 and Top Shelf have their own pages on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, 20 dB under full scale RMS, with its peak held at least 1.5 dB under full scale; 120 of the 131 files land within 2 dB of it. That loudness is measured over each file's sounding span, from its first to its last sample within 50 dB of its peak, so a quiet tail does not pull a file down; a meter that averages the whole file reads files with a long tail lower. 3 files sit 5 dB or more under the target: `jukebox_record_set_on_the_platter`, 6.5 dB under; `coffee_brewer_last_drips`, 6.2 dB under; `ceiling_fan_pull_chain_on`, 5.5 dB under. Of these, `jukebox_record_set_on_the_platter` and `coffee_brewer_last_drips` are endings turned down on purpose, so that each opens at the level of the loop it follows (see "Crossfade them" above). `ceiling_fan_pull_chain_on` is a start turned down on purpose, so that its tail meets the loop that follows at the loop's level. The inner 80% of the pack sits inside **1.69 dB**.

**Anti repetition.** 42 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. In the four ordered sets above, the word inside a name (`bacon_laid_on_the_flat_top_three_strips`, `coffee_refilled_half_a_mug`, `plates_stacked_four_high`) is the step, not a take. Anywhere else a word in a name names a different sound: `coffee_pot_lifted_off_the_warmer_01` and `coffee_pot_set_back_on_the_warmer_01` are takes of two different sounds, not steps of a measured set.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 3 files lose the most there: `pie_case_turntable_stopped`, `pie_case_turntable_switched_on`, `ketchup_bottle_slapped_on_its_bottom` (take 01 of three). Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** The one shots that are rungs of the four sets above have no room built in, so each rung's length is the sound itself and never a room's tail. Every other one shot has a little of its room's reverb built in, so it sits in the space it comes from. The one shots of the counter have the diner room, its long counter, tiled floor and plate glass windows. In the flat top, `toast_popped_up` has the small steel kitchen behind the pass; the rest of its one shots have the diner room, its long counter, tiled floor and plate glass windows. In orders and service, `guest_check_torn_from_the_pad`, `silverware_rolled_in_a_napkin`, `silverware_dropped_into_the_bus_tub` and `bus_tub_set_down_full` have the diner room, its long counter, tiled floor and plate glass windows; `order_ticket_clipped_on_the_wheel`, `order_wheel_spun_round` and `plate_slid_onto_the_pass_shelf` have the small steel kitchen behind the pass; the rest of its one shots have a booth, close between its high vinyl backs. In the booth and the jukebox, `vinyl_booth_seat_sat_on`, `slide_along_the_vinyl_bench`, `diner_table_wiped_down`, `napkins_pulled_from_the_dispenser`, `jukebox_wallbox_coin_dropped`, `jukebox_wallbox_title_pages_flipped` and `jukebox_wallbox_letter_and_number_keyed` have a booth, close between its high vinyl backs; the rest of its one shots have the diner room, its long counter, tiled floor and plate glass windows. Of the thirteen loops, `coffee_brewer_brewing_loop`, `pie_case_turntable_turning_loop`, `jukebox_record_changer_running_loop`, `jukebox_run_out_groove_loop`, `ceiling_fan_turning_loop`, `diner_at_dawn_bed_loop`, `breakfast_service_layer_loop`, `packed_counter_layer_loop`, `late_night_diner_bed_loop` and `highway_traffic_outside_bed_loop` have their room built in, and `flat_top_frying_bacon_loop`, `flat_top_frying_eggs_loop` and `flat_top_frying_hash_browns_loop` have none.

**Engines.** **Godot 4**: import the `wav` folder for the 13 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 13 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so play extra loops through a plugin that plays more than one, and the standard Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each struck material is its own body with its own partials: steel (the cutlery and the spoon, the sugar pourer's spout, the milkshake cup, the toaster's carriage inside), cast iron (the bacon press and the flat top under the grill brick), heavy white china (the plates and the pie plate), the thick walled diner mug, glass (the coffee pot, the pie case and the ketchup bottle), chrome (the order wheel and its clips, the toaster's shell and lever, the counter stools, the napkin dispenser and the wallbox), the laminate counter and tables, plastic (the switches, the creamer cup, the bus tub and the tone arm), the egg shell, the coins, the small brass bell over the front door, the pancakes and the red vinyl of the booth cushions. The sizzle of the flat top, the coffee, the shake and the cream, the paper, the vinyl's squeak, the fan's air and the traffic outside are shaped noise. Each machine's running loop holds a motor tone on the mains base or a whole multiple of it, and the pie case and record changer motors glide up to theirs as they start and down from it as they stop. Each loop is built so that its end runs straight on into its start, so it wraps without a click, and its level at the wrap moves no more than it moves inside the loop. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture, its lettering and the store charts are all drawn by AI written code; no image model made them.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video.
- Not in the pack: voices of any kind (no waitress, no cook calling an order, no crowd and no chatter), music of any kind (the jukebox plays no record), the fryer, the milkshake spindle, the soda fountain and the drive-thru window (those are in Short Order, sold with this pack on one itch page), a counter bell or an order up bell, the cash register and a receipt printer, a neon sign, a kitchen sink and a dishwasher, rain and storms, cars pulling up close (the traffic is a bed outside the glass), and the sounds of any existing game, film or show.
- There are no dry versions of the placed files: each one shot outside the dry ones named under **Places** keeps its place. Every file is mono.
- The measurements in `pack_proof.json` (1334 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and lifecycles above. They are not a judgement that the pack sounds good, and nobody has listened to it. Listen to the free demo before you buy.

---

*Short Order Diner: Roadside Diner Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Short Order Diner by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
