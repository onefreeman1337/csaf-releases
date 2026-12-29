# Deck Oven After Hours: Animatronic Pizzeria Horror Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Deck Oven After Hours: Animatronic Pizzeria Horror Sound Effects  
**Engine:** Any engine (WAV and OGG)  
**Store page:** https://csaf.itch.io/deck-oven-pizzeria-and-pizza-delivery-sound-effects  
**Docs published:** 2026-12-29


---

# Deck Oven After Hours: Animatronic Pizzeria Horror Sound Effects

**132 sound effects for one night shift in a closed family pizzeria whose stage robots still move, in one palette: the party stage's animatronics (a servo by joint from finger to hip, the jaw, the eye shutters, the head, the twitch, the slump and the power up and down), the security office (a steel drop door, the buttons, the power meter running out, the camera monitor and its static, the desk phone, the flashlight, the clock and the end of shift bell), the halls and the vents (the lights going out tube by tube, heavy metal steps coming closer, the duct, the dark kitchen, the party chairs and balloons, the wind up tin toy) and jumpscares by weight, with three office loops that stack as the threat rises. There are no voices and no music in it.**

- **The party stage:** one servo moving a finger, a wrist, an elbow, a shoulder and a hip, the jaw clacked, the eye shutters blinked, the costume head turned slowly and snapped round, the animatronic twitching, an arm dropped limp and the whole body slumped forward, the stage curtain drawn open and shut, the show tape deck jamming, the spotlight switched on and burnt out, and the animatronic powered up, idling on the stage (looped) and powered down.
- **The security office:** the steel drop door slammed down and raised, the door button pressed and pressed with no power, the hall light button, the power meter ticking down, the power going out and everything shutting down, the backup generator cranked, the camera monitor flipped up and down, the camera switched, the feed cut to static and the static (looped), the desk phone ringing, picked up and hung up, the flashlight clicked on and flickering out, the office chair rolled back, the wall clock's hour bell and the end of shift bell, and the desk fan switched on, running (looped) and switched off.
- **The halls and the vents:** the hall lights going out, one tube, three tubes and six tubes, heavy metal steps in the hall far, near and at the door, metal steps on tile and on carpet and running down the hall, the vent rattled, something crawling in the vent and the vent cover knocked loose, pots clattering in the dark kitchen, a party chair knocked over, a balloon slowly going down and popped in the dark, the hall door creaking open, knocking on the office window, the wind up tin toy cranked, ticking (looped) and running down, and the hall tubes buzzing (looped).
- **The jumpscares:** a jumpscare light, heavy and full, a servo overdriven past its limit, the lights flickering and it is there, a static scare burst, a lunge through the doorway, and the caught ending, where static cuts to black.
- **The beds:** the office at night with a vents layer and a servos close layer over it (three loops that stack, see below), the pizzeria after closing (the cooler's hum, the building ticking as it cools, a far drip) and the party stage in the dark (the big room's quiet, one servo idling somewhere, the frame ticking), each looped.

An animatronic is a costumed robot that performs on a stage. Here they run on electric servos over steel frames inside fibreglass shells, and every sound of theirs is a machine: none of them has a voice.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The party stage** (33)
- **The security office** (45)
- **The halls and the vents** (37)
- **The jumpscares** (12)
- **The beds** (5)

10 of the files are seamless loops (`*_loop`): `animatronic_idling_on_stage_loop`, `camera_feed_static_loop`, `desk_fan_running_loop`, `wind_up_tin_toy_ticking_loop`, `hall_tubes_buzzing_loop`, `office_at_night_bed_loop`, `vents_moving_layer_loop`, `servos_close_layer_loop`, `pizzeria_after_closing_bed_loop`, `party_stage_in_the_dark_bed_loop`.

Beside the sounds: `MANIFEST.md` lists every file with its length and whether it loops. `pack.json` is the design data the pack was built from, for a script that wires the sets into your game: `declaredSlots` (the sections), `ladders` (the four sets), `mechanisms` (the three systems), `systems` (the threat stack), `chains` (the moments) and `tones` (the design pitches); you never need it to use the sounds. `pack_proof.json` holds every measurement and check, and `series_proof.json` the comparisons with our other packs.

## Whole moments, in order

Play these files one after another. A loop in a moment keeps running under the files after it, for as long as your scene needs, and the same moment stops it. Where a start file comes just before its loop, bring the loop in at the time given under **Crossfade them** below. A system's loop runs on under every file until its own ending comes, wherever that is in the moment: start the ending and fade the loop out under it. `camera_feed_static_loop` has no ending of its own: it runs until the next file starts, which cuts it off. The length is all of the files end to end, with each loop counted once at its own length.

| moment | files | length |
| --- | --- | --- |
| Closing time | `stage_curtain_drawn_shut_01`, `animatronic_idling_on_stage_loop`, `animatronic_powered_down`, `stage_spotlight_burnt_out`, `hall_lights_going_out_three`, `office_chair_rolled_back_01` | 9.9 s |
| Checking the cameras | `camera_monitor_flipped_up_01`, `camera_switched_01`, `camera_switched_02`, `camera_feed_cut_to_static_01`, `camera_feed_static_loop`, `camera_switched_03`, `camera_monitor_flipped_down_01` | 5.2 s |
| The stage show stalls | `stage_curtain_drawn_open_01`, `stage_spotlight_switched_on_01`, `animatronic_powered_up`, `animatronic_idling_on_stage_loop`, `show_tape_deck_jamming_01`, `animatronic_twitched_01`, `costume_head_snapped_round_01`, `animatronic_powered_down`, `animatronic_slumped_forward` | 15.4 s |
| Something in the vents | `vent_rattled_01`, `something_crawling_in_the_vent_01`, `vent_rattled_02`, `vent_cover_knocked_loose_01`, `security_door_slammed_down_01` | 6.7 s |
| The power fails | `power_meter_ticked_down_01`, `power_meter_ticked_down_02`, `power_out_everything_shuts_down`, `door_button_dead_with_no_power_01`, `flashlight_clicked_on_01`, `flashlight_flickering_out_01`, `backup_generator_cranked_01` | 7.7 s |
| The end of the shift | `wall_clock_hour_bell_01`, `end_of_shift_bell`, `office_chair_rolled_back_02`, `hall_door_creaking_open_01` | 9.8 s |

## Four sets that grow in order

- **One servo moving a finger, a wrist, an elbow, a shoulder and a hip, each bigger joint a darker, slower whine.** `servo_whine_finger` (3386 Hz), `servo_whine_wrist` (2334 Hz), `servo_whine_elbow` (1650 Hz), `servo_whine_shoulder` (1092 Hz), `servo_whine_hip` (706 Hz).
- **Heavy steps down the hall, far, near and at the door, each closer step brighter.** `steps_in_the_hall_far` (336 Hz), `steps_in_the_hall_near` (617 Hz), `steps_in_the_hall_at_the_door` (1110 Hz).
- **The hall lights going out, one tube, three and six, each run longer.** `hall_lights_going_out_one` (0.42 s), `hall_lights_going_out_three` (1.26 s), `hall_lights_going_out_six` (2.52 s).
- **A jumpscare light, heavy and full, each hit held longer.** `jumpscare_light` (0.69 s), `jumpscare_heavy` (1.29 s), `jumpscare_full` (2.34 s).

Measured from the shipped files: 10 steps from one file to the next; 0 failing. Two sets move in brightness: the servo grows darker with each bigger joint and the steps grow brighter as they come closer, each rung at least 8% away from the one before; brightness here and below is the spectral centroid, the balance point of the spectrum, so its Hz figure is not a pitch. The other two grow in length: each rung runs at least 12% longer than the one before. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 0.66 dB apart (the widest is the steps set). Turn the early rungs down and the late ones up in your own mixer if you want the level to climb too.

## Picking the rung

Each set maps onto something your game already knows. **The servo:** pick by the size of the joint that moves, the finger for a small twitch and the hip for the whole body turning: `servo_whine_finger`, `servo_whine_wrist`, `servo_whine_elbow`, `servo_whine_shoulder` and `servo_whine_hip`. **The steps:** pick by how close it is, or play them in order as it comes down the hall: `steps_in_the_hall_far`, `steps_in_the_hall_near` and `steps_in_the_hall_at_the_door`. **The hall lights:** pick by how much of the hall goes dark: `hall_lights_going_out_one`, `hall_lights_going_out_three` and `hall_lights_going_out_six`. **The jumpscare:** pick by the weight of the moment, the light one for a near miss and the full one for the end of the night: `jumpscare_light`, `jumpscare_heavy` and `jumpscare_full`.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch, never a tune, and the figure given is the pitch it is built on. Where a row names take 01, the other takes of the phone ringer, the clock bell, the door button tick, the dead button buzz and the power meter hold the same pitch: a take changes the length and the sounds around the tone, never the tone.

| sound | file | pitch |
| --- | --- | --- |
| the desk phone ringer: a clapper on two small bells tuned to one pitch, in two bursts | `desk_phone_ringing_01` | 1175 Hz |
| the wall clock hour bell: one struck pitch | `wall_clock_hour_bell_01` | 660 Hz |
| the end of shift bell: one pitch, struck three times | `end_of_shift_bell` | 988 Hz |
| the door button confirm tick: one short pitch | `door_button_pressed_01` | 1568 Hz |
| the door button with no power: a weak buzz on this base | `door_button_dead_with_no_power_01` | 98 Hz |
| the power meter: one short pitch for each step down | `power_meter_ticked_down_01` | 2093 Hz |
| the wind up tin toy's tine: one plucked pitch, twice a loop (it plucks the same pitch as it runs down) | `wind_up_tin_toy_ticking_loop` | 1319 Hz |
| the hall tubes: their ballast buzz, at twice the 60 Hz mains (the animatronic idles on the mains harmonics) | `hall_tubes_buzzing_loop` | 120 Hz |

## Three systems, every state

- **The animatronic on the stage**: powered up, its servos finding their places `animatronic_powered_up`, idling on the stage, looped `animatronic_idling_on_stage_loop`, powered down `animatronic_powered_down`
- **The office desk fan**: switched on `desk_fan_switched_on`, running, looped `desk_fan_running_loop`, switched off, the blades coasting down `desk_fan_switched_off`
- **The wind up tin toy in the dining room**: cranked `wind_up_tin_toy_cranked`, ticking, looped `wind_up_tin_toy_ticking_loop`, running down `wind_up_tin_toy_running_down`

**Crossfade them.** A start file runs on after the machine is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `animatronic_powered_up` | `animatronic_idling_on_stage_loop` | 1.3 s |
| `desk_fan_switched_on` | `desk_fan_running_loop` | 1.4 s |
| `wind_up_tin_toy_cranked` | `wind_up_tin_toy_ticking_loop` | 1.7 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. Each ending opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.1 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the ending begins.

In tone, 8 of the 9 pairs of states inside a system, a start and an ending against their own loop included, are at least 9% apart in brightness. `animatronic_powered_up` and `animatronic_powered_down` are 5.9% apart in brightness and 19% apart in length: two one shots told apart by length. Every pair is at least 9% apart in brightness or 18% apart in length; files of two different systems were not compared. We read the loop points back from the finished files.

## The office by threat, three loops that stack

`office_at_night_bed_loop`, `vents_moving_layer_loop` and `servos_close_layer_loop` are three loops of one length (6.0 s each). Play the first alone for a quiet hour in the office, add the second when something is moving in the vents and the third when it is just outside the door: start every layer at the same moment and raise or lower a layer's volume to move the threat up or down, so the layers stay in step. The office at night: the monitor whine, the building hum, a far tick now and then. The vents layer: something shifting in the duct, the sheet steel flexing. The servos close layer: a servo whining just outside the door, metal feet settling.

We summed the layers from the shipped files, one tier at a time, and each sum wraps without a click or a change of level, with its crest factor at or under 22 dB (a bed, not a pile of peaks):

| play together | crest factor | gain that brings the peak to full scale |
| --- | --- | --- |
| `office_at_night_bed_loop` | 14.3 dB | 5.7 dB |
| `office_at_night_bed_loop` + `vents_moving_layer_loop` | 17.1 dB | 0.0 dB |
| `office_at_night_bed_loop` + `vents_moving_layer_loop` + `servos_close_layer_loop` | 15.8 dB | -0.3 dB |

The layers add up, so the full stack is louder than any one layer; the last column is how much you can raise that sum before its peak reaches full scale. A negative figure means that sum, played with every layer at full level, would peak over full scale by that much: turn the layers down together by at least that much (0.3 dB for three layers).

## No voices, no music

Nobody speaks and nothing sings: the desk phone rings, is picked up and is hung up with no voice on the line, there is no scream in a jumpscare, no laugh from the stage and no breathing in the vents. The stage show has no song in it: the tape deck jams instead. No cue is a tune: the phone ringer, the clock bells, the door button, the power meter and the tin toy's tine each hold one pitch. No game, franchise or character is named anywhere in the pack, and every sound is synthesised from code.

## Beside Deck Oven and our other packs

Deck Oven, the same pizzeria by day, comes with this pack on the same page. Deck Oven After Hours leaves out Deck Oven's dough, its oven, its toppings and its scooter; Servo's drones, its reactor and its armour hits; and Dread's heartbeats, its risers and its bell tolls. Some jobs are in more than one of our packs, so we measured them.

We compared 31 pairs of files with Deck Oven and two of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Deck Oven (pizzeria and pizza delivery sound effects)**, 11 comparisons: a phone ringing, a second phone ringing, a phone picked up, a phone hung up, a knock at a door or window, steps in an empty hall, more steps in an empty hall, a light dying, a light buzzing, looped, the pizzeria with nobody in it, looped and a door found open.
- **Servo (robot and mech sound effects)**, 10 comparisons: a quick servo move, a second quick servo move, a servo sweep, a servo straining, a robot powering up, a robot shutting down, a robot collapsing, heavy metal steps, a robot going haywire and a robot idling, looped.
- **Dread (horror atmosphere sound effects)**, 10 comparisons: a small scare, a bigger scare, the biggest scare, a static burst, a second static burst, static hiss, looped, a door slammed, a door creaking, knocks and a reveal sting.

That is 31 comparisons over 25 different sounds of this pack (31 files: where a sound has takes, each comparison names the take it used). It is not a comparison with everything we sell: other packs of ours have impacts, motors and hisses that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs and in three more of ours, and no file in this pack carries the samples of any of them. Deck Oven is the other pack on this page, so one purchase gets both. Dread is inside our Sound Library (https://csaf.itch.io/sound-library), and Servo has its own page on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, 20 dB under full scale RMS, with its peak held at least 1.5 dB under full scale; 120 of the 132 files land within 2 dB of it. That loudness is measured over each file's sounding span, from its first to its last sample within 50 dB of its peak, so a quiet tail does not pull a file down; a meter that averages the whole file reads files with a long tail lower. 3 files sit 5 dB or more under the target: `wind_up_tin_toy_running_down`, 7.8 dB under; `balloon_popped_in_the_dark_01`, 5.8 dB under; `balloon_popped_in_the_dark_02`, 5.5 dB under. Of these, `wind_up_tin_toy_running_down` is an ending turned down on purpose, so that it opens at the level of the loop it follows (see "Crossfade them" above). `balloon_popped_in_the_dark_01` and `balloon_popped_in_the_dark_02` each reached the peak ceiling before their loudness reached the target, so raise them in your mixer if they sit too low. The inner 80% of the pack sits inside **1.67 dB**.

**Anti repetition.** 44 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. In the four ordered sets above, the word inside a name (`servo_whine_elbow`, `steps_in_the_hall_near`, `jumpscare_heavy`) is the step, not a take. Anywhere else a word in a name names a different sound: `stage_curtain_drawn_open_01` and `stage_curtain_drawn_shut_01` are takes of two different sounds, not steps of a measured set.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 18 files (from thirteen sounds) lose the most there: `backup_generator_cranked` (both takes), `show_tape_deck_jamming` (both takes), `hall_tubes_buzzing_loop`, `security_door_raised` (both takes), `stage_spotlight_switched_on` (both takes), `hall_lights_going_out_three`, `hall_lights_going_out_six`, `hall_lights_going_out_one`, `power_out_everything_shuts_down`, `stage_spotlight_burnt_out`, `animatronic_idling_on_stage_loop`, `hall_light_button_pressed` (both takes), `door_button_dead_with_no_power` (take 01 of two). Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** The one shots that are rungs of the four sets above have no room built in, so each rung's length is the sound itself and never a room's tail. Every other one shot has a little of its room's reverb built in, so it sits in the space it comes from. The one shots of the party stage have the stage and the big room in front of it. The one shots of the security office have the small steel security office. In the halls and the vents, `animatronic_steps_on_tile`, `animatronic_running_down_the_hall` and `hall_door_creaking_open` have the long tiled hall; `vent_cover_knocked_loose` and `knocking_on_the_office_window` have the small steel security office; `vent_rattled` and `something_crawling_in_the_vent` have the inside of the sheet steel duct; `pots_clattering_in_the_dark_kitchen` has the dark kitchen; the rest of its one shots have the dining room among the party tables. In the jumpscares, `lights_flicker_and_it_is_there` has the long tiled hall; the rest of its one shots have the small steel security office. Of the ten loops, `animatronic_idling_on_stage_loop`, `desk_fan_running_loop`, `wind_up_tin_toy_ticking_loop`, `hall_tubes_buzzing_loop`, `office_at_night_bed_loop`, `vents_moving_layer_loop`, `servos_close_layer_loop`, `pizzeria_after_closing_bed_loop` and `party_stage_in_the_dark_bed_loop` have their room built in, and `camera_feed_static_loop` has none.

**Engines.** **Godot 4**: import the `wav` folder for the 10 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 10 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so play extra loops through a plugin that plays more than one, and the standard Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each struck material is its own body with its own partials: the steel frames inside the costumes, fibreglass costume shells, an aluminium jaw, the floor tiles, the office's steel drop door, wood (the hall door, the building's timber), hard plastic (the eye shutters, the office buttons, the monitor, the camera selector), bakelite (the desk phone's handset, the fan's knob), the phone's small ringer bells, the clock's brass bell, the sheet steel air duct, steel kitchen pots, plastic party chairs, glass (the office window, the spotlight's lamp, the hall tubes), the tin toy's steel tine, small steel parts (the wall clock's works, the fan's guard, the flashlight's batteries, the grille's screws), rubber (the flashlight switch, the balloons) and the show deck's reel and the tin toy's clockwork housing. The static, the blasts inside the scares, the fan's air, the curtain's cloth, the leaking balloon and the scrapes in the duct are shaped noise; the servos, the desk fan, the tape deck's capstan, the drop door's chain motor and the backup generator are motors or an engine whose pitch follows their speed. The desk fan runs up to its running pitch and down from it, the animatronic's transformer hum comes up onto the mains and sinks from it, and the tin toy's escapement slows as it runs down. Every static in the pack is the security monitor's as its small speaker plays it, with the top of the hiss cut away: a darker static than a broadband hiss. Each loop is built so that its end runs straight on into its start, so it wraps without a seam or a change of level. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture was made by an AI image model, and its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. They name no pizzeria chain, brand, company, game or character, and imitate none.
- Not in the pack: voices of any kind, music of any kind (no stage show song and no tin toy tune), screams, laughs and breathing, the kitchen and the oven at work, the delivery run, the arcade and the prize counter, the party room by day with its guests (here only its chairs and balloons, in the dark), and the sounds of any existing game.
- There are no dry versions of the placed files: each one shot outside the dry ones named under **Places** keeps its place. Every file is mono.
- The measurements in `pack_proof.json` (1341 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and systems above. They are not a judgement that the pack sounds good, and nobody has listened to it for this document. Listen to the free demo before you buy.

---

*Deck Oven After Hours: Animatronic Pizzeria Horror Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Deck Oven After Hours by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
