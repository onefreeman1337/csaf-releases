# Barbell: Gym and Fitness Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Barbell: Gym and Fitness Sound Effects  
**Engine:** Any engine (WAV and OGG)  
**Docs published:** 2027-01-02


---

# Barbell: Gym and Fitness Sound Effects

**147 sound effects for a gym, from the weights floor to the locker room, in one palette: the free weights (a change plate, a small plate, a medium plate and a big plate each slid onto the bar and the plates slid off, the spring collars, the barbell lifted out of the rack hooks and racked back, the barbell dropped on rubber and on the wood platform with an empty bar, a light load, a heavy load and a max load, dumbbells picked up, set down, dropped and clinked, kettlebells, a barbell rolled across the floor and chalk clapped off the hands), the machines (the cable stack lifted and lowered with one plate, three plates, six plates and ten plates pinned, the stack pin, the stack let drop, the leg press sled, a seat pop pin, a pivot squeak and the bench), the cardio floor (the treadmill started, running and stopped, at a walking, jogging, running and sprinting pace, its speed button and its safety key, the rower, the exercise bike, the elliptical trainer and the stair climber), reps and sets (the rep counter ticking one rep, three reps and six reps, the set complete chime, a personal best bell, the rest timer and a workout logged), the locker room (lockers, a combination lock, a padlock, the shower, the hand dryer, the gym bag, a shaker bottle and flip flops on wet tiles), the front desk (the card reader, the access denied buzz and the turnstile) and break and repair (a cable snapping, a treadmill belt slipping and a bolt tightened), with three gym loops that stack and two more beds. There are no voices and no music in it.**

- **The free weights:** a change plate, a small plate, a medium plate and a big plate each slid onto the bar, the plates slid off the bar, a spring collar squeezed on and pulled off, the barbell lifted out of the rack hooks and racked back in the hooks, the barbell dropped on rubber and on the wood platform (an empty bar, a light load, a heavy load and a max load), a dumbbell picked up off the rack and set down on rubber, dumbbells dropped after a set, dumbbell heads clinked together, a kettlebell set down and a kettlebell swung and parked, a barbell rolled across the floor, and chalk clapped off the hands.
- **The machines:** the cable stack lifted and lowered with one plate, three plates, six plates and ten plates pinned, the weight stack pin pulled and set, the weight stack let drop, the leg press sled released and racked, a machine seat pop pin adjusted, a machine pivot squeaked, a bench backrest raised a notch, and a weight bench dragged on rubber.
- **The cardio floor:** the treadmill started, its belt running (looped) and stopped, the treadmill at a walking, jogging, running and sprinting pace (each looped), the speed button pressed, the safety key pulled (a longer console beep as the belt runs down from its running speed), the rower at an easy and a race stroke rate (each looped) and a single stroke pulled, the exercise bike at an easy and a sprint cadence (each looped) and its resistance knob turned, the elliptical trainer striding (looped), and the stair climber stepping (looped).
- **Reps and sets:** the rep counter ticking one rep, three reps and six reps, the set complete chime (struck twice at one pitch), a personal best bell struck, the rest timer ending on one long beep, and a workout logged with a tap.
- **The locker room:** a locker door opened and slammed shut, a combination lock spun and opened, a padlock snapped shut, the shower turned on, running (looped) and turned off, the hand dryer started, running (looped) and stopped, a gym bag dropped on the bench and zipped shut, a shaker bottle shaken, and flip flops on wet tiles.
- **The front desk:** a membership card scanned (one beep when it is accepted), the access denied buzz, and the turnstile pushed through.
- **Break and repair:** a cable frayed and snapped, a treadmill belt slipping, and a machine bolt tightened.
- **The beds:** the quiet gym with a busy layer and a peak hour layer over it (three loops that stack, see below), the locker room with its showers running, and the gym after hours (the air handling low, a vending machine's hum, a locker ticking as it cools and a machine settling), each looped.

Every sound here is an object, a material or an action of a gym: cast iron plates and a steel bar, a rubber floor and a wood lifting platform, a cable stack and its pin, the cardio machines and their consoles, thin steel lockers and wet tiles, and a front desk with a card reader and a turnstile. The people are left for your game to give a voice to.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The free weights** (51)
- **The machines** (23)
- **The cardio floor** (23)
- **Reps and sets** (8)
- **The locker room** (25)
- **The front desk** (6)
- **Break and repair** (6)
- **The beds** (5)

18 of the files are seamless loops (`*_loop`): `treadmill_belt_running_loop`, `treadmill_walking_pace_loop`, `treadmill_jogging_pace_loop`, `treadmill_running_pace_loop`, `treadmill_sprinting_pace_loop`, `rower_easy_stroke_rate_loop`, `rower_race_stroke_rate_loop`, `exercise_bike_easy_cadence_loop`, `exercise_bike_sprint_cadence_loop`, `elliptical_trainer_striding_loop`, `stair_climber_stepping_loop`, `shower_running_loop`, `hand_dryer_running_loop`, `gym_quiet_bed_loop`, `gym_busy_layer_loop`, `gym_peak_hour_layer_loop`, `locker_room_showers_bed_loop`, `gym_after_hours_bed_loop`.

Beside the sounds: `MANIFEST.md` lists every file with its length and whether it loops. `pack.json` is the design data the pack was built from, for a script that wires the sets into your game: `declaredSlots` (the sections), `ladders` (the four sets), `mechanisms` (the three lifecycles, a start, a loop and an ending each, the four plate sizes, the four treadmill paces, the two rower stroke rates and the two bike cadences), `systems` (the gym layers), `chains` (the moments) and `tones` (the design pitches); you never need it to use the sounds. `pack_proof.json` holds every gate measurement and check, and `series_proof.json` the comparisons with our other packs; the crossfade times, the endings' levels, the level spread inside a set, the small speaker list and the stacked loops' crest and gain figures below come from the build's own measurements of the same shipped files and are printed here, not in a file.

## Whole moments, in order

Play these files one after another. A loop in a moment keeps running under the files after it, for as long as your scene needs, and the same moment stops it. Where a start file comes just before its loop, bring the loop in at the time given under **Crossfade them** below. A lifecycle's loop runs on under every file until its own ending comes, wherever that is in the moment: start the ending and fade the loop out under it. `locker_room_showers_bed_loop` has no ending of its own: it sits under the whole of its moment as the bed: fade it out when the moment ends, never cut it off. The length is all of the files end to end, with each loop counted once at its own length.

| moment | files | length |
| --- | --- | --- |
| Checking in | `membership_card_scanned_01`, `turnstile_pushed_through_01`, `locker_door_opened_01`, `gym_bag_dropped_on_the_bench_01`, `locker_door_slammed_shut_01`, `padlock_snapped_shut_01` | 3.7 s |
| Loading the bar | `big_plate_slid_onto_the_bar_01`, `big_plate_slid_onto_the_bar_02`, `small_plate_slid_onto_the_bar_01`, `spring_collar_squeezed_on_01`, `spring_collar_squeezed_on_02`, `chalk_clapped_off_the_hands_01` | 6.8 s |
| A set of squats | `barbell_lifted_out_of_the_rack_hooks_01`, `rep_counter_ticked_six_reps`, `barbell_racked_back_in_the_hooks_01`, `set_complete_double_chime`, `plates_slid_off_the_bar_01` | 7.7 s |
| The heavy single | `chalk_clapped_off_the_hands_02`, `barbell_dropped_on_the_wood_platform_max_load`, `personal_best_bell_struck`, `workout_logged_tap_01` | 6.0 s |
| The cable station | `weight_stack_pin_pulled_and_set_01`, `cable_stack_lifted_and_lowered_three_plates`, `cable_stack_lifted_and_lowered_six_plates`, `weight_stack_let_drop_01`, `machine_seat_pop_pin_adjusted_01` | 5.2 s |
| A treadmill run | `treadmill_started`, `treadmill_belt_running_loop`, `treadmill_speed_button_pressed_01`, `treadmill_speed_button_pressed_02`, `treadmill_stopped` | 11.1 s |
| After the workout | `locker_room_showers_bed_loop`, `combination_lock_spun_and_opened_01`, `shower_turned_on`, `shower_running_loop`, `shower_turned_off`, `flip_flops_on_wet_tiles_01`, `hand_dryer_started`, `hand_dryer_running_loop`, `hand_dryer_stopped`, `gym_bag_zipped_shut_01` | 26.4 s |
| The machine breaks | `machine_pivot_squeaked_01`, `cable_frayed_and_snapped_01`, `machine_bolt_tightened_01`, `machine_bolt_tightened_02` | 4.4 s |

## Four sets that grow in order

- **A barbell dropped on rubber with an empty bar, a light, a heavy and a max load: the empty bar bounces and rings, and each heavier load rattles its plates for longer.** `barbell_dropped_on_rubber_empty_bar` (0.91 s), `barbell_dropped_on_rubber_light_load` (1.08 s), `barbell_dropped_on_rubber_heavy_load` (1.64 s), `barbell_dropped_on_rubber_max_load` (2.50 s).
- **The same four loads dropped on the wood lifting platform, which booms under the bar as it bounces once; each drop longer.** `barbell_dropped_on_the_wood_platform_empty_bar` (0.85 s), `barbell_dropped_on_the_wood_platform_light_load` (1.06 s), `barbell_dropped_on_the_wood_platform_heavy_load` (1.63 s), `barbell_dropped_on_the_wood_platform_max_load` (2.48 s).
- **The cable stack lifted and lowered with one, three, six and ten plates, each rep slower and longer.** `cable_stack_lifted_and_lowered_one_plate` (0.84 s), `cable_stack_lifted_and_lowered_three_plates` (1.14 s), `cable_stack_lifted_and_lowered_six_plates` (1.61 s), `cable_stack_lifted_and_lowered_ten_plates` (2.28 s).
- **The rep counter ticking one, three and six reps, each count longer.** `rep_counter_ticked_one_rep` (0.20 s), `rep_counter_ticked_three_reps` (1.05 s), `rep_counter_ticked_six_reps` (2.31 s).

Measured from the shipped files: 11 steps from one file to the next; 0 failing. All four move in length, each rung at least 12% longer than the one before: a dropped bar settles for longer the heavier it is loaded, on the rubber and on the wood platform alike, the cable stack takes longer to travel and land the more plates are pinned, and the rep counter ticks for longer the more reps it counts. Where this Readme says brighter or darker it means the spectral centroid, the balance point of the spectrum; `pack_proof.json` gives it for each file in Hz, and that figure is not a pitch. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 2.38 dB apart (the widest is the rubber drop set). Turn the early rungs down and the late ones up in your own mixer if you want the level to climb too.

## Picking the rung

Each set maps onto something your game already knows. **The drop on rubber:** pick by how much is on the bar, an empty bar for a warm up and a max load for the lift that ends the session: `barbell_dropped_on_rubber_empty_bar`, `barbell_dropped_on_rubber_light_load`, `barbell_dropped_on_rubber_heavy_load` and `barbell_dropped_on_rubber_max_load`. **The drop on the platform:** the same four loads, for a lift done on the wood lifting platform: `barbell_dropped_on_the_wood_platform_empty_bar`, `barbell_dropped_on_the_wood_platform_light_load`, `barbell_dropped_on_the_wood_platform_heavy_load` and `barbell_dropped_on_the_wood_platform_max_load`. **The cable stack:** pick by how many plates are pinned, one for a light rep and ten for the heaviest: `cable_stack_lifted_and_lowered_one_plate`, `cable_stack_lifted_and_lowered_three_plates`, `cable_stack_lifted_and_lowered_six_plates` and `cable_stack_lifted_and_lowered_ten_plates`. **The rep counter:** pick by how many reps were counted: `rep_counter_ticked_one_rep`, `rep_counter_ticked_three_reps` and `rep_counter_ticked_six_reps`.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch, never a tune, and the figure given is the pitch it is built on. Where a row names take 01, the other takes of the console beep and the card reader beep hold the same pitch: a take changes the length and the sounds around the tone, never the tone. The table holds the pitches the pack is built on; it does not list every steady tone. The treadmill belt motor and its whine, the exercise bike's flywheel, the elliptical trainer's flywheel, the hand dryer's motor and whine, the hum of the air handling, the treadmills' motors in the peak hour layer, the vending machine's hum in the gym after hours bed, and a cable whipping as it snaps carry tones of their own, and are left out of the table.

| sound | file | pitch |
| --- | --- | --- |
| the treadmill console: one short beep per button press, the same pitch it beeps as the treadmill starts and stops and, longer, when the safety key is pulled | `treadmill_speed_button_pressed_01` | 2100 Hz |
| the front desk card reader: one beep when a membership card is accepted | `membership_card_scanned_01` | 2400 Hz |
| the access denied buzz: one low buzz | `access_denied_buzz` | 180 Hz |
| set complete: the same chime struck twice at one pitch | `set_complete_double_chime` | 1320 Hz |
| a personal best: one bell strike, left to ring | `personal_best_bell_struck` | 880 Hz |
| the rest timer running out: one long beep | `rest_timer_ended_beep` | 1850 Hz |

On the treadmill the footfalls land 1.8 times a second at a walking pace, 2.5 times a second at a jogging pace, 3.125 times a second at a running pace and 3.6 times a second at a sprinting pace, and the belt motor runs faster at each pace. The rower pulls 20 and 30 strokes a minute, and the exercise bike's pedals turn 60 and 100 times a minute. Those are rates, counts set in the recipe, not pitches, and each loop holds a whole number of footfalls, strokes or pedal turns so they land in the same place every time round. Struck iron, the steel bar and the lockers ring at resonances of their own, part of the object's sound rather than a held tone. Every figure in this section is the design figure its recipe is built on, not a measurement.

## Three lifecycles and four sets by size, pace, rate and cadence, every state

- **The treadmill**: the motor started, the belt taking up speed `treadmill_started`, the belt running, looped `treadmill_belt_running_loop`, stopped, the belt coasting down `treadmill_stopped`
- **The shower**: the valve opened, the spray arriving `shower_turned_on`, running, looped `shower_running_loop`, the valve shut, the last drips `shower_turned_off`
- **The hand dryer**: started, the blower spinning up `hand_dryer_started`, running, looped `hand_dryer_running_loop`, stopped, the blower spinning down `hand_dryer_stopped`
- **A plate slid onto the bar, by size**: a change plate, small and bright `change_plate_slid_onto_the_bar_01` / `change_plate_slid_onto_the_bar_02`, a small plate `small_plate_slid_onto_the_bar_01` / `small_plate_slid_onto_the_bar_02`, a medium plate `medium_plate_slid_onto_the_bar_01` / `medium_plate_slid_onto_the_bar_02`, a big plate, the longest ring `big_plate_slid_onto_the_bar_01` / `big_plate_slid_onto_the_bar_02`
- **The treadmill, by pace**: at a walk, looped `treadmill_walking_pace_loop`, at a jog, looped `treadmill_jogging_pace_loop`, at a run, looped `treadmill_running_pace_loop`, at a sprint, looped `treadmill_sprinting_pace_loop`
- **The rower, by stroke rate**: at an easy stroke rate, looped `rower_easy_stroke_rate_loop`, at a race stroke rate, looped `rower_race_stroke_rate_loop`
- **The exercise bike, by cadence**: at an easy cadence, looped `exercise_bike_easy_cadence_loop`, at a sprint cadence, looped `exercise_bike_sprint_cadence_loop`

**Crossfade them.** A start file runs on after the thing is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `treadmill_started` | `treadmill_belt_running_loop` | 2.4 s |
| `shower_turned_on` | `shower_running_loop` | 1.5 s |
| `hand_dryer_started` | `hand_dryer_running_loop` | 1.2 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. Each ending opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.1 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the ending begins.

Four of the starts and endings sit close in tone to their own loops and are told apart by use: each plays once while its loop runs on. In each lifecycle the start and the ending are told apart by length, at least 31% apart. The four plate sizes are each told apart by brightness, at least 16% apart on the average of each size's takes. The treadmill paces, the rower's stroke rates and the bike's cadences are each told apart by brightness within their set, at least 13% apart, since a loop's length is only how long it takes to come round. Files of two different lifecycles or sets were not compared; each file's brightness and length are in `pack_proof.json`. We read the loop points back from the finished files.

## The gym by business, three loops that stack

`gym_quiet_bed_loop`, `gym_busy_layer_loop` and `gym_peak_hour_layer_loop` are three loops of one length (6.0 s each). Play the first alone while the gym is quiet, add the second when it gets busy and the third at peak hour. The layers are the air handling, the machines, plates, dumbbells, the cable stack, console beeps and the turnstile, never talk. Start every layer at the same moment and raise or lower a layer's volume to bring the business up or let it fall away, so the layers stay in step. The quiet gym: the air handling, the ceiling fans, a far treadmill belt, one plate set down far away each time round. The busy layer: plates slid onto bars, dumbbells set down on rubber, a cable stack lifted and lowered. The peak hour layer: the treadmills' motors, bars racked and dropped, dumbbells dropped after a set, cardio console beeps, the turnstile turning.

We summed the layers from the shipped files, one tier at a time, and measured each sum at its wrap: no click, and no change of level larger than the loop already makes inside itself, with its crest factor at or under 22 dB (a bed, not a pile of peaks):

| play together | crest factor | gain that brings the peak to full scale |
| --- | --- | --- |
| `gym_quiet_bed_loop` | 13.4 dB | 6.6 dB |
| `gym_quiet_bed_loop` + `gym_busy_layer_loop` | 17.3 dB | 0.3 dB |
| `gym_quiet_bed_loop` + `gym_busy_layer_loop` + `gym_peak_hour_layer_loop` | 17.0 dB | -1.0 dB |

The layers add up, so the full stack is louder than any one layer; the last column is how much you can raise that sum before its peak reaches full scale. A negative figure means that sum, played with every layer at full level, would peak over full scale by that much: turn the layers down together by at least that much (1.0 dB for three layers). These figures are measured on the WAV files. The OGG copies were not summed, and a lossy decode can peak a little higher than its WAV, so when you stack the OGGs leave 1 dB more than the table gives.

## No voices, no music

Nobody speaks, grunts or breathes: there are no voices, no crowd and no coach, so the voices of your own game can sit over the scene. The gym layers are the air handling, the machines, plates, dumbbells, the cable stack, console beeps and the turnstile, never talk. There is no music. The set complete chime strikes one pitch twice; the personal best bell strikes its own pitch once; the treadmill console, the card reader and the rest timer each beep on one pitch of their own; the access denied buzz is one low buzz; and no cue is a tune. The rep counter is a mechanical tick, with no beep. No film, show, game, real gym, gym chain, equipment maker or person is named in any file name or document of the pack (the import notes and the licence name only engines, tools and stores), and every sound is synthesised from code.

## Beside our other packs

Barbell leaves out Ringside's punching bags, its jump rope and its medicine ball slam; Dojo's striking posts, its breakfalls and its tournament signals; and Kickoff's balls, its whistles and its crowd. The closest pair of all is a door shut: `locker_door_slammed_shut_01` measures 5% brighter and 26% shorter than the Dojo file for that job. Some jobs are in more than one of our packs, so we measured them.

We compared 22 pairs of files with three of our packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs. Three of those pairs are apart on length alone, under 9% in brightness, so an owner of both packs gets near relatives there, told apart by length: `locker_door_opened_01` beside Dojo's file for a door opened (2% in brightness, 43% in length); `locker_door_slammed_shut_01` beside Dojo's file for a door shut (5% in brightness, 26% in length); `access_denied_buzz` beside Kickoff's file for a buzzer (1% in brightness, 53% in length).

- **Ringside (boxing and cage fighting sound effects)**, 7 comparisons: the locker room, looped, the training gym, looped, the place before anyone arrives, looped, the training room at its busiest, looped, a heavy weight slammed on the gym floor, a heavy object set down and a switch pressed on gym equipment.
- **Dojo (martial arts training and tournament sound effects)**, 8 comparisons: the training room at work, looped, the training room empty, looped, the hall at its busiest, looped, a door opened, a door shut, a chime for a success, a signal that time is up and a refusal signal.
- **Kickoff (ball sports sound effects)**, 7 comparisons: the locker room, looped, the training place, looped, the place at its busiest, looped, a buzzer, a beep when something is accepted, a button pressed and a bell struck.

That is 22 comparisons over 15 different sounds of this pack. It is not a comparison with everything we sell: other packs of ours have impacts, motors and hisses that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs and in three more of ours, and no file in this pack carries the samples of any of them. Ringside, Dojo and Kickoff have their own pages on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, 20 dB under full scale RMS, with its peak held at least 1.5 dB under full scale; 126 of the 147 files land within 2 dB of it. The 21 outside it: `shower_turned_off`, 8.3 dB under (an ending turned down to open at its loop's level); `flip_flops_on_wet_tiles_01`, 6.5 dB under (its peak reached the ceiling before its loudness reached the target); `flip_flops_on_wet_tiles_02`, 4.9 dB under (its peak reached the ceiling before its loudness reached the target); `hand_dryer_stopped`, 4.7 dB under (an ending turned down to open at its loop's level); `treadmill_stopped`, 4.1 dB under (an ending turned down to open at its loop's level); `padlock_snapped_shut_02`, 3.7 dB under (its peak reached the ceiling before its loudness reached the target); `bench_backrest_raised_a_notch_01`, 3.6 dB under (its peak reached the ceiling before its loudness reached the target); `workout_logged_tap_02`, 3.6 dB under (its peak reached the ceiling before its loudness reached the target); `combination_lock_spun_and_opened_01`, 3.5 dB under (its peak reached the ceiling before its loudness reached the target); `combination_lock_spun_and_opened_02`, 3.3 dB under (its peak reached the ceiling before its loudness reached the target); `rep_counter_ticked_six_reps`, 2.9 dB under (its peak reached the ceiling before its loudness reached the target); `rep_counter_ticked_three_reps`, 2.9 dB under (its peak reached the ceiling before its loudness reached the target); `bench_backrest_raised_a_notch_02`, 2.7 dB under (its peak reached the ceiling before its loudness reached the target); `barbell_dropped_on_rubber_max_load`, 2.5 dB under (its peak reached the ceiling before its loudness reached the target); `padlock_snapped_shut_01`, 2.5 dB under (its peak reached the ceiling before its loudness reached the target); `chalk_clapped_off_the_hands_01`, 2.4 dB under (its peak reached the ceiling before its loudness reached the target); `shower_turned_on`, 2.4 dB under (a start turned down so its tail meets its loop at the loop's level); `treadmill_started`, 2.1 dB under (a start turned down so its tail meets its loop at the loop's level); `chalk_clapped_off_the_hands_02`, 2.1 dB under (its peak reached the ceiling before its loudness reached the target); `workout_logged_tap_01`, 2.1 dB under (its peak reached the ceiling before its loudness reached the target); `kettlebell_set_down_01`, 2.0 dB under (its peak reached the ceiling before its loudness reached the target). That loudness is measured over each file's sounding span, from its first to its last sample within 50 dB of its peak, so a quiet tail does not pull a file down; a meter that averages the whole file reads files with a long tail lower. 2 files sit 5 dB or more under the target: `shower_turned_off`, 8.3 dB under; `flip_flops_on_wet_tiles_01`, 6.5 dB under. Of these, `shower_turned_off` is an ending turned down on purpose, so that it opens at the level of the loop it follows (see "Crossfade them" above). `flip_flops_on_wet_tiles_01` reached the peak ceiling before its loudness reached the target, so raise it in your mixer if it sits too low. The inner 80% of the pack sits inside **2.3 dB**.

**Anti repetition.** 43 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. In the four ordered sets above, the word inside a name (`barbell_dropped_on_rubber_heavy_load`, `cable_stack_lifted_and_lowered_six_plates`, `rep_counter_ticked_three_reps`) is the step, not a take. Anywhere else a word in a name names a different sound: `spring_collar_squeezed_on_01` and `spring_collar_pulled_off_01` are takes of two different sounds, not steps of a measured set.

**Searching.** The file names use words British and American English share. If a word finds nothing, try these: a stationary bike is the exercise bike, a cross trainer is the elliptical trainer, and a changing room is the locker room.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 17 files (from twelve sounds) lose the most there: `dumbbell_set_down_on_rubber` (all three takes), `barbell_dropped_on_the_wood_platform_light_load`, `dumbbells_dropped_after_a_set` (all three takes), `treadmill_jogging_pace_loop`, `kettlebell_set_down` (takes 01 and 03 of three), `treadmill_sprinting_pace_loop`, `barbell_dropped_on_the_wood_platform_empty_bar`, `treadmill_running_pace_loop`, `treadmill_walking_pace_loop`, `barbell_dropped_on_the_wood_platform_max_load`, `access_denied_buzz`, `barbell_dropped_on_the_wood_platform_heavy_load`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** These one shots have no room built in: the rungs of the four sets above (so each rung's length is the sound itself and never a room's tail), and `set_complete_double_chime`, `personal_best_bell_struck`, `rest_timer_ended_beep` and `workout_logged_tap_01` and `workout_logged_tap_02`. The shower turned on and off and the hand dryer started and stopped, `shower_turned_on`, `shower_turned_off`, `hand_dryer_started` and `hand_dryer_stopped`, have the tiled locker room built in by their recipe, the same room their running loops carry. Every other one shot has a little of its room's reverb built in, so it sits in the space it comes from. The one shots of the free weights, the machines, the cardio floor and break and repair have the reverb of the gym floor, a big room whose rubber floor and padded walls eat the high reflections. The one shots of the locker room have the reverb of the locker room, tiles on every wall, short bright reflections and a ringing tail. The one shots of the front desk have the reverb of the front desk lobby, carpet tiles and glass. Every loop has its room built in.

**Engines.** **Godot 4**: import the `wav` folder for the 18 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 18 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so play extra loops through a plugin that plays more than one, and the standard Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each struck material is its own body with its own partials: cast iron (the plates, the dumbbell heads, the kettlebells and the weight stack), the steel bar (the barbell in the rack hooks, the leg press sled and the turnstile arm), chrome (the spring collars, the stack pin, the seat pop pin, the locker latches, the padlock and the combination lock), hard plastic (the treadmill's speed button and safety key, the bike's resistance knob, the card reader and the shaker bottle), wood (the lifting platform, the bench backrest and the locker room bench a gym bag lands on), the rubber floor (under a dropped barbell, a dumbbell and a kettlebell set down), glass (the screen a workout is logged on), bell metal (the set complete chime and the personal best bell), thin sheet steel (the locker doors) and wet tiles (under flip flops). The chalk clapped off the hands and the shower running are shaped noise with no pitch of their own. Each loop is built so that its end runs straight on into its start, so it wraps without a click, and its level at the wrap moves no more than it moves inside the loop. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture was made by an AI image model, and its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video.
- Not in the pack: voices of any kind (no grunts, no breathing and no coach counting the reps), music of any kind, a crowd, animals, the punching bags, the jump rope and the medicine ball slam (those are in Ringside), the striking posts, the breakfalls and the tournament signals (in Dojo), the balls and the whistles (in Kickoff), and the sounds of any existing game, film or show.
- One way only: the bench backrest is raised a notch and never lowered, the gym bag is zipped shut and never opened, the treadmill safety key is pulled and never put back, the padlock snaps shut and is never opened, and the combination lock is spun and opened and never locked.
- There are no dry versions of the placed files: each one shot outside the dry ones named under **Places** keeps its place. Every file is mono.
- The measurements in `pack_proof.json` (1499 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and lifecycles above. They are not a judgement that the pack sounds good, and nobody has listened to it. Listen to the free demo before you buy.

---

*Barbell: Gym and Fitness Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Barbell by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
