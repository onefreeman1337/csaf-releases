# Short Order: Fast Food Line and Drive-Thru Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Short Order: Fast Food Line and Drive-Thru Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/short-order-fast-food-and-drive-thru-sound-effects  
**Docs published:** 2026-12-27


---

# Short Order: Fast Food Line and Drive-Thru Sound Effects

**146 sound effects for one fast food shift, in one palette: a fryer basket lowered into hot oil by load and the oil bubbling at every load, patties laid on the griddle by size and the sear from raw to burnt, smashed, flipped and scraped, the drinks station from the cup and the ice to the fountain pour by cup size, the lid and the straw, the milkshake spindle, the pass where a burger is built, wrapped, boxed and bagged, the kitchen display's tones and the order timer as an order ages, the drive-thru from the car sensor and the speaker post to the window and the payment terminal, back of house from the walk in freezer to the hood fan, and the kitchen line in three rush layers that stack. There are no voices and no music in it.**

- **The fryer:** a basket lowered empty, half and full, the oil bubbling at a light, half and full load and recovering after a drop (each looped), the basket shaken, lifted and hung, dripping, the fryer timer, fries crackling overdone and fries salted and tossed.
- **The griddle:** a small, medium and large patty laid down, the sear raw, searing, done and burnt (each looped), a burger smashed flat with the press, a patty flipped, the plate scraped and squeegeed with water, buns toasted face down, onions tossed on and spatulas clacked on the plate.
- **The drinks station:** a small, medium and large cup set down, ice dispensed into the cup, a small, medium and large fountain pour, a lid snapped on, a straw squeaked into the lid, the milkshake spindle started, running (looped) and stopped, the coffee urn tap and cups pushed into a drink carrier.
- **The pass:** a bun split and laid, a condiment pump pressed, a squeeze bottle squirted, a cheese slice laid, pickles and lettuce dropped on, a burger wrapped in paper, a clamshell box snapped shut, fries scooped into the carton, a paper bag snapped open, the bag folded and stapled, and a tray set on the counter.
- **The orders:** the order screen's new order tone, the order timer new, aging, late and expired, the bump bar pressed, a ticket slid along the rail, the order complete tone and the wrong order buzz.
- **The drive-thru:** the car sensor chime, the headset alert, the speaker post's squawk and static and its static hiss, the window slid open and shut, the payment terminal approved and declined, and the bag handed through the window.
- **Back of house:** trays stacked, the trash bin's swing door pushed, the walk in freezer door pulled open and sealed shut and its hum (looped), a dish rack slid into the washer, the pre rinse sprayer, a mop wrung out, and the hood fan switched on, running (looped) and switched off.
- **The beds:** the kitchen line at opening, the lunch rush layer and the slammed layer (three loops that stack, see below), the dining room (a soft room tone, the drinks tower humming, trays set down and a paper cup knocked, nobody talking) and the late night shift (the hood on low over a mains hum, a fryer ticking over and the ice bin dropping a harvest), each looped.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The fryer** (21)
- **The griddle** (23)
- **The drinks station** (21)
- **The pass** (26)
- **The orders** (15)
- **The drive-thru** (18)
- **Back of house** (17)
- **The beds** (5)

16 of the files are seamless loops (`*_loop`): `fryer_oil_bubbling_light_load_loop`, `fryer_oil_bubbling_half_load_loop`, `fryer_oil_bubbling_full_load_loop`, `fryer_oil_bubbling_recovering_after_a_drop_loop`, `griddle_sear_raw_loop`, `griddle_sear_searing_loop`, `griddle_sear_done_loop`, `griddle_sear_burnt_loop`, `milkshake_spindle_running_loop`, `walk_in_freezer_hum_loop`, `hood_fan_running_loop`, `kitchen_line_at_opening_bed_loop`, `kitchen_line_lunch_rush_layer_loop`, `kitchen_line_slammed_layer_loop`, `dining_room_bed_loop`, `late_night_shift_bed_loop`.

Beside the sounds: `MANIFEST.md` lists every file with its length and whether it loops. `pack.json` is the design data the pack was built from (the slots, the six sets, the three systems, the rush layers, the moments and the design pitches), for a script that wires the sets into your game; you never need it to use the sounds. `pack_proof.json` holds every measurement and check, and `series_proof.json` the comparisons with our other packs.

## Whole moments, in order

Play these files one after another. No join time is measured for the loop in a moment (`fryer_oil_bubbling_full_load_loop`): it is counted once, at its length, and where it comes in is yours to choose. The length is all of them end to end, with any loop counted once.

| moment | files | length |
| --- | --- | --- |
| A drive-thru order | `car_sensor_chime_01`, `headset_alert_beep_01`, `speaker_post_squawk_and_static_01`, `order_screen_new_order_tone_01`, `window_slid_open_01`, `payment_terminal_approved_01`, `bag_handed_through_the_window_01`, `window_slid_shut_01` | 7.1 s |
| A burger built | `patty_laid_on_the_griddle_medium`, `burger_smashed_flat_with_the_press_01`, `patty_flipped_01`, `buns_toasted_face_down_01`, `cheese_slice_laid_01`, `condiment_pump_pressed_01`, `pickles_and_lettuce_dropped_on_01`, `burger_wrapped_in_paper_01` | 7.5 s |
| Fries dropped and served | `fryer_basket_lowered_full`, `fryer_oil_bubbling_full_load_loop`, `fryer_timer_beeping_01`, `fryer_basket_lifted_and_hung_01`, `fryer_basket_dripping_01`, `fries_salted_and_tossed_01`, `fries_scooped_into_the_carton_01` | 10.9 s |
| A large drink | `cup_set_down_large`, `ice_dispensed_into_the_cup_01`, `fountain_drink_poured_large`, `lid_snapped_onto_the_cup_01`, `straw_squeaked_into_the_lid_01` | 5.1 s |
| An order running late | `order_screen_new_order_tone_01`, `order_timer_new`, `order_timer_aging`, `order_timer_late`, `order_timer_expired`, `bump_bar_pressed_01` | 4.0 s |
| The bag packed | `paper_bag_snapped_open_01`, `clamshell_box_snapped_shut_01`, `fries_scooped_into_the_carton_02`, `cups_pushed_into_a_drink_carrier_01`, `bag_folded_and_stapled_01`, `order_complete_tone_01` | 3.3 s |
| Closing the line | `griddle_scraped_with_the_scraper_01`, `griddle_squeegeed_with_water_01`, `hood_fan_switched_off`, `trays_stacked_01`, `mop_wrung_out_01`, `walk_in_freezer_door_sealed_shut` | 7.6 s |

## Six sets that grow in order

- **A fryer basket lowered empty, half full and full, the oil erupting longer as the load goes in.** `fryer_basket_lowered_empty` (0.76 s), `fryer_basket_lowered_half` (1.52 s), `fryer_basket_lowered_full` (2.71 s).
- **A small, medium and large patty laid on the griddle, each sizzle burst longer than the last.** `patty_laid_on_the_griddle_small` (0.90 s), `patty_laid_on_the_griddle_medium` (1.44 s), `patty_laid_on_the_griddle_large` (2.29 s).
- **The sear in four loops, raw, searing, done and burnt, each a brighter, harder sizzle.** `griddle_sear_raw_loop` (1664 Hz), `griddle_sear_searing_loop` (2904 Hz), `griddle_sear_done_loop` (4382 Hz), `griddle_sear_burnt_loop` (6655 Hz).
- **A small, medium and large paper cup set down, each bigger cup a darker knock.** `cup_set_down_small` (1358 Hz), `cup_set_down_medium` (941 Hz), `cup_set_down_large` (637 Hz).
- **The fountain valve held for a small, medium and large cup, each pour longer.** `fountain_drink_poured_small` (1.25 s), `fountain_drink_poured_medium` (1.99 s), `fountain_drink_poured_large` (3.11 s).
- **The order timer as an order goes new, aging, late and expired, more blips each time.** `order_timer_new` (0.22 s), `order_timer_aging` (0.56 s), `order_timer_late` (0.97 s), `order_timer_expired` (1.41 s).

Measured from the shipped files: 14 steps from one file to the next; 0 failing. The sear set grows in brightness, each stage at least 8% brighter than the one before, and the cup set falls in brightness, each bigger cup at least 8% darker. The other four grow in length: each rung runs at least 12% longer than the one before. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 0.93 dB apart (the widest is the sear set). Turn the early rungs down and the late ones up in your own mixer if you want the level to climb too.

## Picking the rung

Each set maps onto something your game already knows. **The basket:** pick by how full the basket is: `fryer_basket_lowered_empty`, `fryer_basket_lowered_half` and `fryer_basket_lowered_full`. **The patty:** pick by the size of the patty: `patty_laid_on_the_griddle_small`, `patty_laid_on_the_griddle_medium` and `patty_laid_on_the_griddle_large`. **The sear:** pick by how far the cooking has gone, and crossfade to the next loop as it goes; the four loops are one length: `griddle_sear_raw_loop`, `griddle_sear_searing_loop`, `griddle_sear_done_loop` and `griddle_sear_burnt_loop`. **The cup:** pick by the cup size: `cup_set_down_small`, `cup_set_down_medium` and `cup_set_down_large`. **The pour:** pick by the cup being filled: `fountain_drink_poured_small`, `fountain_drink_poured_medium` and `fountain_drink_poured_large`. **The timer:** pick by how long the order has waited: `order_timer_new`, `order_timer_aging`, `order_timer_late` and `order_timer_expired`.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch, never a tune, and the figure given is the pitch it is built on. Where a row names take 01, the other takes of the new order tone, the order complete tone, the wrong order buzz, the fryer timer, the car sensor chime, the headset alert and the payment terminal beep hold the same pitch: a take changes the length and the sounds around the tone, never the tone.

| sound | file | pitch |
| --- | --- | --- |
| the new order tone: one pitch, sounded twice | `order_screen_new_order_tone_01` | 1175 Hz |
| the order timer: one pitch, more and faster blips as the order ages | `order_timer_new` | 1480 Hz |
| the order timer expired: a buzz on this base under the blips | `order_timer_expired` | 220 Hz |
| the order complete tone: one bright pitch | `order_complete_tone_01` | 1568 Hz |
| the wrong order buzz: a buzz on this base, sounded twice | `wrong_order_buzz_01` | 185 Hz |
| the fryer timer: one pitch, beeped four times | `fryer_timer_beeping_01` | 2093 Hz |
| the car sensor chime: one struck pitch, struck twice | `car_sensor_chime_01` | 988 Hz |
| the headset alert: one short beep | `headset_alert_beep_01` | 1760 Hz |
| the payment terminal approved: one beep | `payment_terminal_approved_01` | 2349 Hz |
| the payment terminal declined: a buzz on this base, sounded twice | `payment_terminal_declined` | 311 Hz |
| the hood fan running: its motor hum (the walk in freezer hum and the late night bed sit on the same base) | `hood_fan_running_loop` | 60 Hz |

## Three systems, every state

- **The fryer oil, by load**: a light load, looped `fryer_oil_bubbling_light_load_loop`, a half load, looped `fryer_oil_bubbling_half_load_loop`, a full load, looped `fryer_oil_bubbling_full_load_loop`, recovering after a drop, looped `fryer_oil_bubbling_recovering_after_a_drop_loop`
- **The milkshake spindle**: started `milkshake_spindle_started`, running, looped `milkshake_spindle_running_loop`, stopped `milkshake_spindle_stopped`
- **The hood fan**: switched on `hood_fan_switched_on`, running, looped `hood_fan_running_loop`, switched off `hood_fan_switched_off`

**Crossfade them.** A start file runs on after the machine is under way, so unless the row says otherwise, do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `milkshake_spindle_started` | `milkshake_spindle_running_loop` | 1.4 s |
| `hood_fan_switched_on` | `hood_fan_running_loop` | 1.8 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. Each ending opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.1 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the ending begins.

The fryer oil is four loops, one per load, each its own length (`fryer_oil_bubbling_light_load_loop` 2.0 s, `fryer_oil_bubbling_half_load_loop` 2.5 s, `fryer_oil_bubbling_full_load_loop` 3.2 s, `fryer_oil_bubbling_recovering_after_a_drop_loop` 4.0 s): play the one for the load in the vat and crossfade to another when it changes. When a basket goes in, play the basket file over the oil, run the recovering loop for a few seconds and then crossfade to the load's own loop.

Inside each system the gate holds any two states at least 9% apart in brightness or 18% apart in length, a start and an ending against their own loop included (12 pairs, system by system). Files of two different systems were not compared. Length only tells two one shots apart: a loop's length is its period, and your game decides how long a loop runs, so where a loop is in the pair only the brightness figure says how different the two sound (the rule our other packs are held to below). Seven of the 12 pairs are apart on length alone, under 9% apart in brightness. In five of them at least one file is a loop, and a loop's length is only its period, so in tone they sit close: `fryer_oil_bubbling_light_load_loop` and `fryer_oil_bubbling_half_load_loop` (two loops) are 6.5% apart in brightness, `fryer_oil_bubbling_light_load_loop` and `fryer_oil_bubbling_recovering_after_a_drop_loop` (two loops) are 8.5% apart in brightness, `fryer_oil_bubbling_half_load_loop` and `fryer_oil_bubbling_full_load_loop` (two loops) are 5.9% apart in brightness, `fryer_oil_bubbling_half_load_loop` and `fryer_oil_bubbling_recovering_after_a_drop_loop` (two loops) are 2.2% apart in brightness and `fryer_oil_bubbling_full_load_loop` and `fryer_oil_bubbling_recovering_after_a_drop_loop` (two loops) are 3.8% apart in brightness. The fryer oil loops are four loads of one vat, and a game plays one load at a time, so two of them are never heard side by side. The others are `milkshake_spindle_started` and `milkshake_spindle_stopped`, two one shots, 0.6% apart in brightness and 31% apart in length; and `hood_fan_switched_on` and `hood_fan_switched_off`, two one shots, 2.2% apart in brightness and 38% apart in length. We read the loop points back from the finished files.

## The rush, in three layers that stack

`kitchen_line_at_opening_bed_loop`, `kitchen_line_lunch_rush_layer_loop` and `kitchen_line_slammed_layer_loop` are three loops of one length (6.0 s each). Play the first alone for a quiet kitchen, add the second for the lunch rush and the third when the line is slammed: start every layer at the same moment and raise or lower a layer's volume to move the rush up or down, so the layers stay in step. The line at opening: the hood, the fryers ticking over, a spatula now and then. The lunch rush layer: patties down, baskets shaken, order tones. The slammed layer: timers going off, spatulas and paper bags at speed.

We summed the layers from the shipped files, one tier at a time, and each sum wraps without a click or a change of level, with its crest factor at or under 22 dB (a bed, not a pile of peaks):

| play together | crest factor | gain that brings the peak to full scale |
| --- | --- | --- |
| `kitchen_line_at_opening_bed_loop` | 18.0 dB | 2.0 dB |
| `kitchen_line_at_opening_bed_loop` + `kitchen_line_lunch_rush_layer_loop` | 17.2 dB | 0.3 dB |
| `kitchen_line_at_opening_bed_loop` + `kitchen_line_lunch_rush_layer_loop` + `kitchen_line_slammed_layer_loop` | 16.6 dB | -1.0 dB |

The layers add up, so the full stack is louder than any one layer; the last column is how much you can raise that sum before its peak reaches full scale. A negative figure means that sum, played with every layer at full level, would peak over full scale by that much: turn the layers down together by at least that much (1.0 dB for three layers).

## No voices, no music

Nobody speaks: no order taker, no cook, no customer, no order called out, and the speaker post at the drive-thru is a wordless squawk and static, never a voice. That is deliberate, so that the pack sits beside the voices your game already has. No cue is a tune: every tone of the kitchen display, the timers, the car sensor, the headset and the payment terminal holds one pitch. There is no music: put your own over the beds.

## If you also own our other packs

Short Order leaves out stove, oven, sink, kettle, counter bell, order up bell, receipt printer and till drawer (in Hearthlight 02), dough, deck oven, wood fire, pizza boxes, order phone and delivery scooter (in Deck Oven) and popcorn kettle, hot dog roller, butter pump and projection booth (in Matinee). Some jobs are in more than one of our packs, so we measured them.

We compared 36 pairs of files with three of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Hearthlight 02 (cozy kitchen cooking sound effects)**, 12 comparisons: the cooking surface at its first stage, looped, the cooking surface cooking, looped, the cooking surface ready, looped, the cooking surface burning, looped, an order complete, an order gone wrong, a kitchen timer going off, the kitchen busy, looped, a plate or tray set down, a hot drink poured, a cold store door opened and a cold store door shut.
- **Deck Oven (pizzeria and pizza delivery sound effects)**, 11 comparisons: a food box shut, a second box shut, a card payment approved, a second payment approved, boxes or trays stacked, a cooking timer done, the kitchen in a rush, looped, the shop before the doors open, looped, a shaker over food, a sauce or oil drizzled and cheese put on.
- **Matinee (movie theater and projection booth sound effects)**, 13 comparisons: a small soda poured, a medium soda poured, a large soda poured, a straw pushed through a lid, a second straw, a lid pressed onto a cup, a second lid, ice into a cup, a second cup of ice, a dispenser pump pressed, a second pump, a third pump and the room where people eat, looped.

That is 36 comparisons over 28 different sounds of this pack (36 files: where a sound has takes, each comparison names the take it used). It is not a comparison with everything we sell: other packs of ours have impacts, motors and hisses that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs and in two more of ours, and no file in this pack carries the samples of any of them. Hearthlight 02, Deck Oven and Matinee have their own pages on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, 20 dB under full scale RMS, with its peak held at least 1.5 dB under full scale; 143 of the 146 files land within 2 dB of it. That loudness is measured over each file's sounding span, from its first to its last sample within 50 dB of its peak, so a quiet tail does not pull a file down; a meter that averages the whole file reads files with a long tail lower. No file sits 5 dB or more under the target; the quietest is `milkshake_spindle_stopped`, 4.1 dB under. The inner 80% of the pack sits inside **1.04 dB**.

**Anti repetition.** 47 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. In the six ordered sets above, the word inside a name (`fryer_basket_lowered_half`, `cup_set_down_large`, `order_timer_late`) is the step, not a take. Anywhere else a word in a name names a different sound: `window_slid_open_01` and `window_slid_shut_01` are takes of two different sounds, not steps of a measured set.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 2 files lose the most there: `milkshake_spindle_started`, `milkshake_spindle_stopped`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** The one shots of the fryer, the griddle, the drinks station, the pass, the orders and back of house carry the kitchen line under its hood; those of the drive-thru carry the small drive-thru booth at its window, quietly. These are dry: the rungs of the six sets above (so each rung's length is its own and never a room's tail), and `fryer_timer_beeping_01` and `fryer_timer_beeping_02`, `order_screen_new_order_tone_01` and `order_screen_new_order_tone_02`, `order_complete_tone_01` and `order_complete_tone_02`, `wrong_order_buzz_01` and `wrong_order_buzz_02`, `headset_alert_beep_01` and `headset_alert_beep_02`, `speaker_post_squawk_and_static_01`, `speaker_post_squawk_and_static_02` and `speaker_post_squawk_and_static_03` and `speaker_post_static_hiss_01` and `speaker_post_static_hiss_02`. Of the loops, `fryer_oil_bubbling_light_load_loop`, `fryer_oil_bubbling_half_load_loop`, `fryer_oil_bubbling_full_load_loop`, `fryer_oil_bubbling_recovering_after_a_drop_loop`, `milkshake_spindle_running_loop`, `walk_in_freezer_hum_loop`, `hood_fan_running_loop`, `kitchen_line_at_opening_bed_loop`, `kitchen_line_lunch_rush_layer_loop`, `kitchen_line_slammed_layer_loop`, `dining_room_bed_loop` and `late_night_shift_bed_loop` carry their place; `griddle_sear_raw_loop`, `griddle_sear_searing_loop`, `griddle_sear_done_loop` and `griddle_sear_burnt_loop` are dry.

**Engines.** **Godot 4**: import the `wav` folder for the 16 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 16 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so play extra loops through a plugin that plays more than one, and the standard Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each struck material is its own body with its own partials: stainless steel (the line, the fryer hooks, the fry scoop, the stapler, the ticket rail, the urn tap, the walk in door, the car sensor chime), a wire fryer basket, the thick steel griddle plate, spatula and scraper blades, paper cups, card (clamshell boxes, fry cartons, the drink carrier), hard plastic (cup lids, straws, pumps, the bump bar, the payment terminal, the bin door), plastic serving trays and the dish rack itself, glass (the drive-thru window pane, the glasses in the dish rack), the aluminium window frame, ice cubes and the rubber seal of the walk in door. The oil, the sear and every sizzle, the fountain and the urn, the sprayer, the hood's air, the speaker post's static and the paper's crinkle are shaped noise; the spindle and the hood fan are motors whose pitch follows their speed. Each loop is built so that its end runs straight on into its start, so it wraps without a seam or a change of level. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture was made by an AI image model, and its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video, and name no restaurant, chain, brand or company.
- Not in the pack: voices of any kind, music of any kind, a home kitchen's stove, oven, sink and kettle, a counter bell, a receipt printer and a till drawer, a bar's soda gun, popcorn and hot dog rollers, chimes or jingles of any real restaurant, cars and engines, and a dining room crowd. Our other packs above cover some of these.
- There are no dry versions of the placed files: each one shot outside the dry ones named under **Places** keeps its place. Every file is mono.
- The measurements in `pack_proof.json` (1341 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and systems above. They are not a judgement that the pack sounds good, and nobody has listened to it for this document. Listen to the free demo before you buy.

---

*Short Order: Fast Food Line and Drive-Thru Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Short Order by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
