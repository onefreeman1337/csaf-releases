# Deck Oven: Pizzeria and Pizza Delivery Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Deck Oven: Pizzeria and Pizza Delivery Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/deck-oven-pizzeria-and-pizza-delivery-sound-effects  
**Docs published:** 2026-12-27


---

# Deck Oven: Pizzeria and Pizza Delivery Sound Effects

**145 sound effects for a pizza shop and its delivery run, in one palette: dough slapped, tossed and caught, the sauce spiral and toppings by type, the peel and the oven door, a wood fire by heat and a pie from pale to charred, the cutter and the box, the order phone and the counter, a small scooter and the hot bag, the doorbells of a street at dinner time, and the same street at night for a delivery that goes wrong. There are no voices and no music in it.**

- **The dough:** flour scooped and dusted on the counter, a dough ball out of the tray, the dough slapped at three sizes, kneaded, pressed out, tossed at three heights and caught, dropped on the floor, a docker rolled over it and a rolling pin.
- **The toppings:** sauce ladled and spread in a spiral on three pie sizes, cheese scattered light and heavy, seven toppings each by type, a shaker shaken and oil drizzled.
- **The oven:** the deck oven door opened and shut, the peel slid in, the pie turned on it and pulled out, a conveyor oven started, running (looped) and stopped, the wood fire at three heats (each looped), a log added and the embers raked, the bake timer set and done, a pie set down at four bakes from pale to charred, and the smoke alarm chirping.
- **The counter:** the rolling cutter through a pie for four, six and eight slices, a box folded from flat, the pizza slid in, the lid shut, boxes stacked, the order phone ringing, picked up and hung up, the order ticket printed, the card reader approving, the cash drawer opened and shut, the shop door bell and the counter bell.
- **The delivery:** a small scooter kick started, idling (looped) and switched off, pulling away, riding (looped) and braking to a stop, its horn and kickstand, the hot bag unzipped, zipped and its flap unstuck, three doorbells by door, a knock, the front door opened, coins and a tip handed over, and an on time and a late chime.
- **The night delivery:** the same street at night and a delivery that goes wrong: the doorbell ringing again by itself, the porch light buzzing (looped) and dying, the door found already open, steps in the empty hall, the scooter that will not start, and the box left on the step.
- **The beds:** the shop before opening, the dinner rush and the night ride, each looped.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The dough** (24)
- **The toppings** (20)
- **The oven** (30)
- **The counter** (25)
- **The delivery** (30)
- **The night delivery** (13)
- **The beds** (3)

10 of the files are seamless loops (`*_loop`): `conveyor_oven_running_loop`, `wood_fire_low_heat_loop`, `wood_fire_medium_heat_loop`, `wood_fire_high_heat_loop`, `scooter_idling_loop`, `scooter_riding_loop`, `porch_light_buzzing_loop`, `shop_before_opening_bed_loop`, `dinner_rush_bed_loop`, `night_ride_bed_loop`.

Beside the sounds: `MANIFEST.md` lists every file with its length and whether it loops. `pack.json` is the design data the pack was built from (the slots, the five sets, the five systems, the moments and the design pitches), for a script that wires the sets into your game; you never need it to use the sounds. `pack_proof.json` holds every measurement and check, and `series_proof.json` the comparisons with our other packs.

## Whole moments, in order

Play these files one after another. Where a moment holds one of the two start files under **Crossfade them** below, bring its loop in at the time given there. No time is measured for the other loops here (`wood_fire_medium_heat_loop`, `scooter_riding_loop` and `porch_light_buzzing_loop`): start each as the file before it ends. `night_ride_bed_loop` opens its moment: start it first and let it run under the files after it. The length is all of them end to end, with any loop counted once.

| moment | files | length |
| --- | --- | --- |
| A pie made | `flour_dusted_on_the_counter_01`, `dough_ball_out_of_the_tray_01`, `dough_slapped_medium`, `dough_pressed_out_01`, `dough_tossed_high`, `dough_caught_01`, `sauce_ladled_01`, `sauce_spiral_medium_pie`, `cheese_scattered_light_01`, `topping_pepperoni`, `topping_basil`, `oil_drizzled_01` | 8.9 s |
| A pie baked | `deck_oven_door_opened_01`, `peel_slid_in_01`, `deck_oven_door_shut_01`, `bake_timer_set_01`, `wood_fire_medium_heat_loop`, `pie_turned_on_the_peel_01`, `bake_timer_done_01`, `peel_pulled_out_01`, `pie_out_crust_golden` | 11.4 s |
| An order at the counter | `order_phone_rings_01`, `order_phone_picked_up`, `order_phone_hung_up`, `order_ticket_printed_01`, `pizza_cut_into_eight`, `box_folded_from_flat_01`, `pizza_slid_into_the_box_01`, `box_lid_shut_01`, `counter_bell_tapped_01`, `card_reader_approved_01` | 10.9 s |
| A delivery | `hot_bag_unzipped`, `hot_bag_zipped_shut`, `scooter_kick_started`, `scooter_idling_loop`, `scooter_pulls_away_01`, `scooter_riding_loop`, `scooter_brakes_to_a_stop_01`, `kickstand_down_01`, `doorbell_house_chime`, `front_door_opened_01`, `tip_note_handed_over_01`, `delivered_on_time_chime` | 18.5 s |
| The night delivery | `night_ride_bed_loop`, `scooter_brakes_to_a_stop_02`, `doorbell_house_chime`, `porch_light_buzzing_loop`, `doorbell_rings_again_by_itself_01`, `porch_light_dies`, `door_found_already_open_01`, `steps_in_the_empty_hall_01`, `box_left_on_the_step`, `scooter_will_not_start_01` | 24.7 s |

## Five sets that grow in order

- **A dough ball slapped on the counter by size, small, medium and large, the bigger ball settling longer.** `dough_slapped_small` (0.37 s), `dough_slapped_medium` (0.50 s), `dough_slapped_large` (0.69 s).
- **The dough tossed low, medium and high, a longer spin of air before the catch at each height.** `dough_tossed_low` (0.56 s), `dough_tossed_medium` (0.67 s), `dough_tossed_high` (0.95 s).
- **The sauce spread in a spiral on a small, medium and large pie, each spiral running longer.** `sauce_spiral_small_pie` (0.78 s), `sauce_spiral_medium_pie` (1.03 s), `sauce_spiral_large_pie` (1.34 s).
- **A pie set down from pale to golden to well done to charred, the crust crackling longer the further it baked.** `pie_out_crust_pale` (0.60 s), `pie_out_crust_golden` (0.79 s), `pie_out_crust_well_done` (1.04 s), `pie_out_crust_charred` (1.35 s).
- **The rolling cutter across a pie for four, six and eight slices, one more pass of the wheel each time.** `pizza_cut_into_four` (0.73 s), `pizza_cut_into_six` (1.17 s), `pizza_cut_into_eight` (1.61 s).

Measured from the shipped files: 11 steps from one file to the next; 0 failing. All five sets grow in length, so each rung runs longer than the one before, and each step is at least 12% longer. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 1.98 dB apart (the widest is the crust set). Turn the early rungs down and the late ones up in your own mixer if you want the level to climb too.

## Picking the rung

Each set maps onto something your game already knows. **The dough slap:** pick by the size of the ball: `dough_slapped_small`, `dough_slapped_medium` and `dough_slapped_large`. **The toss:** pick by how high the throw goes; each file is the throw and the spin in the air, and the catch is its own sound, `dough_caught_01` and `dough_caught_02`, played as the dough comes down: `dough_tossed_low`, `dough_tossed_medium` and `dough_tossed_high`. **The sauce spiral:** pick by the pie size on the order: `sauce_spiral_small_pie`, `sauce_spiral_medium_pie` and `sauce_spiral_large_pie`. **The crust:** pick by how long the pie stayed in, pale the shortest and charred the longest: `pie_out_crust_pale`, `pie_out_crust_golden`, `pie_out_crust_well_done` and `pie_out_crust_charred`. **The cutter:** pick by the slice count: `pizza_cut_into_four`, `pizza_cut_into_six` and `pizza_cut_into_eight`.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch, never a tune, and the figure given is the pitch it is built on (where a sound carries a second tone, its row names it). Where a row names take 01: the order phone, the shop door bell and the counter bell move with the take, and take 02 sits at ×1.12 (2.0 semitones up); the bake timer, the smoke alarm, the scooter horn and the card reader hold the same pitch in every take.

| sound | file | pitch |
| --- | --- | --- |
| the bake timer going off: one bell pitch, rung twice | `bake_timer_done_01` | 2093 Hz |
| the smoke alarm: one chirp pitch | `smoke_alarm_chirps_01` | 3136 Hz |
| the order phone: one ring pitch, struck in a fast trill | `order_phone_rings_01` | 1175 Hz |
| the shop door bell, take 01 | `shop_door_bell_01` | 1568 Hz |
| the counter bell, take 01 | `counter_bell_tapped_01` | 2349 Hz |
| the house doorbell: one bar, struck twice at the same pitch (the night doorbell holds it too) | `doorbell_house_chime` | 784 Hz |
| the apartment intercom: the base its buzz sits on (the gate buzzer sits an octave under it) | `doorbell_apartment_intercom` | 220 Hz |
| the scooter horn: one pitch, tapped twice | `scooter_horn_tapped_01` | 466 Hz |
| the card reader approving: one beep pitch | `card_reader_approved_01` | 2637 Hz |
| the on time chime (the late chime glints an octave under it, over a buzz at the intercom pitch, and that buzz is the louder of its two tones) | `delivered_on_time_chime` | 1760 Hz |

## Five systems, every state

- **The conveyor oven**: started `conveyor_oven_started`, running, looped `conveyor_oven_running_loop`, stopped `conveyor_oven_stopped`
- **The scooter**: kick started `scooter_kick_started`, idling, looped `scooter_idling_loop`, switched off `scooter_switched_off`
- **The wood fire, by heat**: low heat, looped `wood_fire_low_heat_loop`, medium heat, looped `wood_fire_medium_heat_loop`, high heat, looped `wood_fire_high_heat_loop`
- **The toppings, by type**: pepperoni slices laid `topping_pepperoni`, sausage crumbled `topping_sausage`, mushroom slices dropped `topping_mushroom`, olives scattered `topping_olives`, pepper rings laid `topping_peppers`, pineapple chunks `topping_pineapple`, basil leaves torn and laid `topping_basil`
- **The doorbell, by door**: a house chime, rung twice `doorbell_house_chime`, an apartment intercom buzz `doorbell_apartment_intercom`, a gate buzzer and its lock `doorbell_gate_buzzer`

**Crossfade them.** A start file runs on after the machine is under way, so unless the row says otherwise, do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `conveyor_oven_started` | `conveyor_oven_running_loop` | 2.1 s |
| `scooter_kick_started` | `scooter_idling_loop` | 2.4 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. Each ending opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.1 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the ending begins.

The wood fire is three loops and nothing else, one per heat, each its own length (2.0 s, 2.5 s, 3.2 s): play the one for the heat the oven is at, and crossfade to another when the heat changes. The toppings and the doorbells are one shots: each plays once, whole.

Inside each system, any two of its states differ by at least 9% in brightness or 18% in length, a start and an ending against their own loop included (33 pairs, system by system). Files of two different systems were not compared. Four of the 33 pairs are apart on length alone, under 9% apart in brightness. In two of them at least one file is a loop, and a loop's length is only its period, so in tone they sit close: `scooter_kick_started` is 4.2% from `scooter_idling_loop` and `scooter_switched_off` is 1.6% from `scooter_idling_loop`. Where a one shot meets a loop, the two differ in use: the loop runs on, the one shot plays once. The others are `conveyor_oven_started` and `conveyor_oven_stopped`, two one shots, 1.0% apart in brightness and 42% apart in length; and `scooter_kick_started` and `scooter_switched_off`, two one shots, 2.7% apart in brightness and 52% apart in length. We read the loop points back from the finished files.

## No voices, no music

Nobody speaks: no customer, no cook, no order called out. That is deliberate, so that the pack sits beside the voices your game already has. No cue is a tune: the timer, the phone, the bells, the doorbell, the horn and the card reader each hold one pitch. There is no music: put your own over the beds.

## If you also own our other packs

Deck Oven leaves out stove, pans, pots, kettle and the dishes of each recipe (in Hearthlight 02), full engine sets by throttle, the start gate, the jumps and the crashes (in Holeshot) and mowers, grill, hose, garage door and yard tools (in Cul-de-sac). Some jobs are in more than one of our packs, so we measured them.

We compared 25 pairs of files with three of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Hearthlight 02 (cozy kitchen cooking sound effects)**, 12 comparisons: the oven door opened, the oven door shut, a dish into the oven, a dish out of the oven, the till drawer opened, the till drawer shut, the order bell, the kitchen timer done, a receipt or ticket printed, a ladle poured, the busy service, looped and the quiet room before service, looped.
- **Holeshot (motocross and motorbike racing sound effects)**, 6 comparisons: an engine started, an engine idling, looped, an engine stopped, pulling away, riding, looped and slowing down.
- **Cul-de-sac (suburban yard and street sound effects)**, 7 comparisons: a chime doorbell, a buzzer doorbell, a knock on the door, a second knock, a front door opened, steps on boards and the street in the evening, looped.

That is 25 comparisons over 24 different sounds of this pack (25 files: where a sound has takes, each comparison names the take it used). It is not a comparison with everything we sell: other packs of ours have impacts, doors and bells that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs and in two more of ours, and no file in this pack carries the samples of any of them. Hearthlight 02, Holeshot and Cul-de-sac have their own pages on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, 20 dB under full scale RMS, with its peak held at least 1.5 dB under full scale; 135 of the 145 files land within 2 dB of it. That loudness is measured over each file's sounding span, from its first to its last sample within 50 dB of its peak, so a quiet tail does not pull a file down; a meter that averages the whole file reads files with a long tail lower. 1 file sits 5 dB or more under the target: `topping_mushroom`, 5.4 dB under. `topping_mushroom` reached the peak ceiling before its loudness reached the target, so raise it in your mixer if it sits too low. The inner 80% of the pack sits inside **1.43 dB**.

**Anti repetition.** 45 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. In the five ordered sets above, the word inside a name (`dough_slapped_large`, `pie_out_crust_charred`, `pizza_cut_into_six`) is the step, not a take. Anywhere else a word in a name names a different sound: `cheese_scattered_light_01` and `cheese_scattered_heavy_01` are takes of two different sounds, not steps of a measured set.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 23 files (from fifteen sounds) lose the most there: `dough_caught` (both takes), `dough_slapped_large`, `steps_in_the_empty_hall` (all three takes), `dough_slapped_medium`, `sauce_ladled` (both takes), `knock_on_the_door` (all three takes), `boxes_stacked` (both takes), `deck_oven_door_shut` (both takes), `conveyor_oven_started`, `conveyor_oven_stopped`, `box_lid_shut` (take 01 of two), `dough_slapped_small`, `doorbell_gate_buzzer`, `box_left_on_the_step`, `porch_light_dies`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** The one shots of the dough, the toppings, the oven and the counter carry the shop, quietly; the delivery carries the street and a front porch; the night delivery carries the street at night. These are dry: the rungs of the five sets above (so each rung's length is its own and never a room's tail), the seven toppings, and `bake_timer_set_01` and `bake_timer_set_02`, `card_reader_approved_01` and `card_reader_approved_02`, `delivered_on_time_chime` and `delivered_late_chime`. Of the loops, `conveyor_oven_running_loop`, `scooter_idling_loop`, `porch_light_buzzing_loop`, `shop_before_opening_bed_loop`, `dinner_rush_bed_loop` and `night_ride_bed_loop` carry their place; `wood_fire_low_heat_loop`, `wood_fire_medium_heat_loop`, `wood_fire_high_heat_loop` and `scooter_riding_loop` are dry.

**Engines.** **Godot 4**: import the `wav` folder for the 10 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 10 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so play extra loops through a plugin that plays more than one, and the standard Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each struck material is its own body with its own partials: steel (the counter under the dough, the ladle, the peel blade on the deck, the oven door, the conveyor, the cash drawer, the kickstand, door latches), stone (the oven deck, the embers, a front step), brass (the timer bell, the phone bell, the counter bell, the doorbells), bell metal (the shop door bell), solid wood (the rolling pin, the peel handle, logs, a front door knocked on), thin wooden boards (the cutting board under the cutter, the hall floor), plastic (the dough tray,the docker, the shaker, the timer, the phone, the card reader, switches and buttons), corrugated card (the boxes), dough (slapped, caught, and under the toppings) and thin sheet metal (the flour scoop, coins, the porch lamp). Flour, sauce, cheese, oil, fire, paper and the scooter's engine are shaped noise and pulses. Each loop is built so that its end runs straight on into its start, so it wraps without a seam or a change of level. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture was made by an AI image model, and its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video, and name no restaurant, brand or company.
- Not in the pack: voices of any kind, music of any kind, a kitchen stove and its pans, a full motorbike engine set by throttle, and yard or garden sounds. Our other packs above cover some of these.
- There are no dry versions of the placed files: each one shot outside the dry ones named under **Places** keeps its place. Every file is mono.
- The measurements in `pack_proof.json` (1325 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and systems above. They are not a judgement that the pack sounds good, and nobody has listened to it for this document. Listen to the free demo before you buy.

---

*Deck Oven: Pizzeria and Pizza Delivery Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Deck Oven by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
