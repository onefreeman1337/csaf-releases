# Body Shop Salvage: Scrapyard Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Body Shop Salvage: Scrapyard Sound Effects  
**Engine:** Any engine (WAV and OGG)  
**Docs published:** 2026-12-30


---

# Body Shop Salvage: Scrapyard Sound Effects

**138 sound effects for a scrapyard and the tow truck that brings the wrecks in, in one palette: the tow truck (its cab door, the amber beacon, the winch cable, the hook and the chain on the axle, the winch started, hauling and stopped, the wreck dragged onto the flatbed, the flatbed tilted and levelled, and the wheel strap ratcheted by the click), the yard (gravel, the junk piles, a hubcap, the tyre stack, the yard gate and its padlock, the crane and its lifting magnet, a car dropped by the metre, the grapple and the skip), parts pulling (rusted bolts freed, split, squealed out and snapped, bolts dropped in the can by the count, a door, a bonnet, a wheel, a tail light, the wiring and the radiator pulled, the engine out on the hoist, the exhaust cut off and the tag tied on), the crusher, the baler and the shear (the crusher's power pack started, run at idle, pressing and full pressure and stopped, the lid dropped and raised, a car crushed by the stage, glass and a tyre bursting, the baler, its bale tied and dropped, and the shear) and the scale house (the weighbridge, its beeps, the weight ticket, the cash tray and the window), with three yard loops that stack and three more beds. There are no voices and no music in it.**

- **The tow truck:** the tow truck door opened and slammed, the amber beacon switched on, the winch cable pulled off the drum, the hook latched onto the axle, a chain wrapped round the axle, the winch started, hauling (looped) and stopped, the wreck dragged up onto the flatbed, the flatbed tilted back and levelled and locked, a wheel strap ratcheted three clicks, six clicks and ten clicks, and the wheel strap released.
- **The yard:** tyres crawling over gravel, a junk pile shifted, a hubcap spun out on concrete, a tyre dropped on the tyre stack, the yard gate dragged open and dragged shut and padlocked, the crane slewed round, the magnet lowered onto a car roof, switched on, holding a car (looped) and switched off with the car dropped, a car dropped from the magnet from one metre, four metres and nine metres, the grapple closed on loose scrap, and scrap tipped into the skip.
- **Parts pulling:** penetrating oil sprayed on a rusted bolt, a seized nut split with a chisel, a rusted bolt squealed out and a rusted bolt snapped off, bolts dropped into the can (one bolt, three bolts and six bolts), the door hinge pins driven out, the door lifted off and dropped, the bonnet unbolted and lifted off, a rusted wheel kicked off the hub, a tail light prised out, the wiring loom yanked out, the radiator pulled and drained, the engine hoist pumped, the engine lifted out on the hoist and lowered onto a pallet, the exhaust cut off with a reciprocating saw, and a parts tag zip tied on.
- **The crusher, the baler and the shear:** the crusher's power pack started, running at idle, pressing and at full pressure (each looped) and stopped, the crusher lid dropped onto the car and raised, a car crushed to three quarters, half and flat, glass and a tyre burst under the press, the baler door slammed, the baler ram stroke, a bale tied off with wire and pushed out and dropped, and the shear biting through a beam.
- **The scale house:** a truck rolled onto the weighbridge, the display beeping once as the weight locks and twice at the same pitch for a fault, the weight ticket printed, cash slid through the window tray, and the scale house window slid open and slid shut.
- **The beds:** the yard opening up with a working layer and a flat out layer over it (three loops that stack, see below), rain on the wrecks, wind through the wrecks and the yard at night, each looped.

Every sound here is an object, a material or an action of the salvage trade: a flatbed tow truck, its winch cable, hooks and chains, a tilting steel bed, gravel and concrete, a lifting magnet on a crane, rusted bolts and the hand tools that free them, a hand engine hoist, a car crusher, a baler, a shear and a steel weighbridge. The people are left for your game to give a voice to.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The tow truck** (28)
- **The yard** (28)
- **Parts pulling** (36)
- **The crusher, the baler and the shear** (27)
- **The scale house** (13)
- **The beds** (6)

11 of the files are seamless loops (`*_loop`): `winch_hauling_loop`, `magnet_holding_a_car_loop`, `crusher_at_idle_loop`, `crusher_pressing_loop`, `crusher_at_full_pressure_loop`, `yard_opening_up_bed_loop`, `yard_working_layer_loop`, `yard_flat_out_layer_loop`, `rain_on_the_wrecks_bed_loop`, `wind_through_the_wrecks_bed_loop`, `yard_at_night_bed_loop`.

Beside the sounds: `MANIFEST.md` lists every file with its length and whether it loops. `pack.json` is the design data the pack was built from, for a script that wires the sets into your game: `declaredSlots` (the sections), `ladders` (the four sets), `mechanisms` (the three machines, a start, a loop and an ending each, and the crusher's three load loops), `systems` (the yard layers), `chains` (the moments) and `tones` (the design pitches); you never need it to use the sounds. `pack_proof.json` holds every gate measurement and check, and `series_proof.json` the comparisons with our other packs; the crossfade times, the endings' levels, the level spread inside a set, the small speaker list and the stacked loops' crest and gain figures below come from the build's own measurements of the same shipped files and are printed here, not in a file.

## Whole moments, in order

Play these files one after another. A loop in a moment keeps running under the files after it, for as long as your scene needs, and the same moment stops it. Where a start file comes just before its loop, bring the loop in at the time given under **Crossfade them** below. A lifecycle's loop runs on under every file until its own ending comes, wherever that is in the moment: start the ending and fade the loop out under it. `yard_at_night_bed_loop` has no ending of its own: it runs until the next file starts: fade it out under that file, never cut it off. The length is all of the files end to end, with each loop counted once at its own length.

| moment | files | length |
| --- | --- | --- |
| A tow in | `tow_truck_door_opened_01`, `amber_beacon_switched_on_01`, `winch_cable_pulled_off_the_drum_01`, `hook_latched_onto_the_axle_01`, `winch_started`, `winch_hauling_loop`, `wreck_dragged_up_onto_the_flatbed_01`, `winch_stopped`, `wheel_strap_ratcheted_six_clicks`, `tow_truck_door_slammed_01` | 14.6 s |
| The flatbed down and up | `flatbed_tilted_back_01`, `chain_wrapped_round_the_axle_01`, `wreck_dragged_up_onto_the_flatbed_02`, `flatbed_levelled_and_locked_01`, `wheel_strap_ratcheted_ten_clicks` | 10.5 s |
| The magnet moves a car | `crane_slewed_round_01`, `magnet_lowered_onto_a_car_roof_01`, `magnet_switched_on`, `magnet_holding_a_car_loop`, `crane_slewed_round_02`, `magnet_switched_off_and_the_car_dropped` | 11.6 s |
| A door pulled | `penetrating_oil_sprayed_on_a_rusted_bolt_01`, `rusted_bolt_squealed_out_01`, `door_hinge_pins_driven_out_01`, `door_lifted_off_and_dropped_01`, `parts_tag_zip_tied_on_01` | 7.5 s |
| An engine pulled | `seized_nut_split_with_a_chisel_01`, `bolts_dropped_into_the_can_three_bolts`, `engine_hoist_pumped_01`, `engine_lifted_out_on_the_hoist_01`, `engine_lowered_onto_a_pallet_01`, `parts_tag_zip_tied_on_02` | 8.7 s |
| A car crushed | `crusher_power_pack_started`, `crusher_at_idle_loop`, `crusher_lid_dropped_onto_the_car_01`, `crusher_pressing_loop`, `glass_burst_under_the_press_01`, `crusher_at_full_pressure_loop`, `car_crushed_to_flat`, `crusher_at_idle_loop`, `crusher_lid_raised_01`, `crusher_power_pack_stopped` | 22.7 s |
| A bale made | `grapple_closed_on_loose_scrap_01`, `baler_door_slammed_01`, `baler_ram_stroke_01`, `baler_ram_stroke_02`, `bale_tied_off_with_wire_01`, `bale_pushed_out_and_dropped_01` | 12.1 s |
| Weighing in | `truck_rolled_onto_the_weighbridge_01`, `weight_locked_beep_01`, `weight_ticket_printed_01`, `scale_house_window_slid_open_01`, `cash_slid_through_the_window_tray_01`, `scale_house_window_slid_shut_01` | 7.5 s |
| Locking up | `yard_at_night_bed_loop`, `yard_gate_dragged_shut_and_padlocked_01` | 8.8 s |

## Four sets that grow in order

- **A wheel strap ratcheted three, six and ten clicks, each strap pulled longer.** `wheel_strap_ratcheted_three_clicks` (0.56 s), `wheel_strap_ratcheted_six_clicks` (0.92 s), `wheel_strap_ratcheted_ten_clicks` (1.40 s).
- **A car let go by the magnet from one, four and nine metres, each fall longer.** `car_dropped_from_the_magnet_one_metre` (1.32 s), `car_dropped_from_the_magnet_four_metres` (1.83 s), `car_dropped_from_the_magnet_nine_metres` (2.41 s).
- **One, three and six rusted bolts dropped into the can, each handful longer.** `bolts_dropped_into_the_can_one_bolt` (0.37 s), `bolts_dropped_into_the_can_three_bolts` (0.67 s), `bolts_dropped_into_the_can_six_bolts` (1.11 s).
- **A car crushed to three quarters, half and flat, each press longer.** `car_crushed_to_three_quarters` (1.88 s), `car_crushed_to_half` (2.38 s), `car_crushed_to_flat` (3.62 s).

Measured from the shipped files: 8 steps from one file to the next; 0 failing. All four move in length, each rung at least 12% longer than the one before: the wheel strap ratchets for longer with every click, a car dropped from higher falls for longer before it lands, the bolt can rattles for longer with every bolt, and the crusher runs on for longer the further it presses the car. Where this Readme says brighter or darker it means the spectral centroid, the balance point of the spectrum; `pack_proof.json` gives it for each file in Hz, and that figure is not a pitch. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 0.88 dB apart (the widest is the bolt can set). Turn the early rungs down and the late ones up in your own mixer if you want the level to climb too.

## Picking the rung

Each set maps onto something your game already knows. **The wheel strap:** pick by how hard the load is tied, three clicks to take up the slack and ten to tie a wreck down for the road: `wheel_strap_ratcheted_three_clicks`, `wheel_strap_ratcheted_six_clicks` and `wheel_strap_ratcheted_ten_clicks`. **The magnet drop:** pick by how high the crane holds the car when it lets go, one metre onto a stack and nine metres from the top of its reach: `car_dropped_from_the_magnet_one_metre`, `car_dropped_from_the_magnet_four_metres` and `car_dropped_from_the_magnet_nine_metres`. **The bolt can:** pick by how many bolts come off the part: `bolts_dropped_into_the_can_one_bolt`, `bolts_dropped_into_the_can_three_bolts` and `bolts_dropped_into_the_can_six_bolts`. **The crusher:** play the stages in order as the lid comes down, or pick one, three quarters for a light press and flat for the last: `car_crushed_to_three_quarters`, `car_crushed_to_half` and `car_crushed_to_flat`.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch, never a tune, and the figure given is the pitch it is built on. Where a row names take 01, the other takes of the weighbridge beep hold the same pitch: a take changes the length and the sounds around the tone, never the tone. The table holds the pitches the pack is built on; it does not list every steady tone. The winch motor, the hydraulic pumps, a rusted thread squealing, the wind's whistle through a broken window and struck steel carry tones of their own, and are left out of the table.

| sound | file | pitch |
| --- | --- | --- |
| the weighbridge display: one beep when the weight locks, two short beeps at the same pitch when it reads a fault | `weight_locked_beep_01` | 1850 Hz |
| the lifting magnet's hum while it holds a car, on its rectified supply | `magnet_holding_a_car_loop` | 100 Hz |

While it holds a car, the lifting magnet hums on its supply base of 100 Hz and its whole multiples. The crusher's diesel power pack fires 22 times a second at idle, 26 times a second at pressing and 30 times a second at full pressure; those are firing rates, counts of strokes per second set in the recipe, and each of its loops holds a whole number of firings so the strokes land in the same place every time round. Struck steel, glass and chain ring at resonances of their own, part of the object's sound rather than a held tone. Every figure in this section is the design figure its recipe is built on, not a measurement.

## Three machines and the crusher by load, every state

- **The tow winch**: clutch engaged, the motor taking up the cable `winch_started`, hauling under load, looped `winch_hauling_loop`, stopped, the brake set `winch_stopped`
- **The lifting magnet**: switched on, the car pulled up against the face `magnet_switched_on`, holding a car, looped `magnet_holding_a_car_loop`, switched off, the car let go and landing `magnet_switched_off_and_the_car_dropped`
- **The crusher's power pack**: the diesel started, the pump coming up `crusher_power_pack_started`, at idle, looped `crusher_at_idle_loop`, shut down, coasting to a stop `crusher_power_pack_stopped`
- **The crusher, by load**: at idle, looped `crusher_at_idle_loop`, pressing, looped `crusher_pressing_loop`, at full pressure, looped `crusher_at_full_pressure_loop`

**Crossfade them.** A start file runs on after the thing is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `winch_started` | `winch_hauling_loop` | 1.6 s |
| `magnet_switched_on` | `magnet_holding_a_car_loop` | 1.1 s |
| `crusher_power_pack_started` | `crusher_at_idle_loop` | 2.2 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. Each ending opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.1 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the ending begins.

Every start and ending differs in tone from its own loop. In two machines the start and the ending are told apart by length, at least 38% apart. The crusher's three load loops are each told apart by brightness, at least 16% apart, since a loop's length is only how long it takes to come round: switch between them as the lid starts to press and as it works at full pressure. Files of two different machines were not compared; each file's brightness and length are in `pack_proof.json`. We read the loop points back from the finished files.

## The yard at work, three loops that stack

`yard_opening_up_bed_loop`, `yard_working_layer_loop` and `yard_flat_out_layer_loop` are three loops of one length (6.0 s each). Play the first alone while the yard opens up, add the second when the work is under way and the third when the yard is flat out. The layers are machines, steel, chains and gravel, never talk. Start every layer at the same moment and raise or lower a layer's volume to bring the work up or let it fall away, so the layers stay in step. The yard opening up: the gate chain, a pile settling in the cold, a low rumble far off, gravel under one slow truck. The working layer: bolts dropped in cans, a chisel on rusted steel, scrap tipped into a skip, footsteps on the gravel, the magnet humming across the yard. The flat out layer: the crusher pump under load, cars crumpling in the press, the shear biting through steel, chains running, everything at once.

We summed the layers from the shipped files, one tier at a time, and measured each sum at its wrap: no click, and no change of level larger than the loop already makes inside itself, with its crest factor at or under 22 dB (a bed, not a pile of peaks):

| play together | crest factor | gain that brings the peak to full scale |
| --- | --- | --- |
| `yard_opening_up_bed_loop` | 18.0 dB | 2.0 dB |
| `yard_opening_up_bed_loop` + `yard_working_layer_loop` | 17.7 dB | 0.0 dB |
| `yard_opening_up_bed_loop` + `yard_working_layer_loop` + `yard_flat_out_layer_loop` | 16.0 dB | -0.3 dB |

The layers add up, so the full stack is louder than any one layer; the last column is how much you can raise that sum before its peak reaches full scale. A negative figure means that sum, played with every layer at full level, would peak over full scale by that much: turn the layers down together by at least that much (0.3 dB for three layers). These figures are measured on the WAV files. The OGG copies were not summed, and a lossy decode can peak a little higher than its WAV, so when you stack the OGGs leave 1 dB more than the table gives.

## No voices, no music

Nobody speaks, shouts or laughs: there are no voices, no crowd and no radio, so the voices of your own game can sit over the scene. The yard layers are machines, steel, chains and gravel, never talk. There is no music. The weighbridge display beeps on one pitch, once when the weight locks and twice at that same pitch when it reads a fault, and no cue is a tune. The weight ticket printer is its mechanism alone, with no tones. There is no animal in the yard. No film, show, game, real yard, brand or person is named in any file name or document of the pack, and every sound is synthesised from code.

## Beside our other packs

Body Shop (the body and paint half of car repair) comes with this pack on the same page. Body Shop Salvage leaves out Body Shop's dent tools, its frame rack, its spray booth and its polisher; Garage's car lift, its floor jack, its impact wrench and its car engine; and Dockside's container crane, its spreader and its mooring winches. The closest pair to Body Shop is a pulling machine stopped: `winch_stopped` measures 35% darker and 9% shorter than the Body Shop file for that job. Some jobs are in more than one of our packs, so we measured them.

We compared 30 pairs of files with that pack and two more of ours, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs. Two of those pairs are apart on length alone, under 9% in brightness, so an owner of both packs gets near relatives there, told apart by length: `weight_ticket_printed_01` beside Garage's file for a printed slip (8% in brightness, 42% in length); `winch_stopped` beside Dockside's file for a winch stopped (6% in brightness, 32% in length).

- **Body Shop (car paint, dent repair and detailing sound effects)**, 8 comparisons: a chain made fast to pull a car, a pulling machine started, a pulling machine pulling, looped, a pulling machine stopped, a large part taken off the car, a plastic part prised out, a power tool cutting through steel and the place at work, looped.
- **Garage (car mechanic workshop sound effects)**, 12 comparisons: a stuck nut or bolt freed, a bolt backed out, a bolt dropped into a tray or can, a hydraulic pump worked by hand, fluid let out of the car, a part prised free, an engine at idle, looped, the big door opened, the big door shut, a printed slip, money taken and the place after hours, looped.
- **Dockside (container port and freighter sound effects)**, 10 comparisons: a crane slewing round, a heavy load landing, a lighter load landing, a winch started, a winch heaving, looped, a winch stopped, a heavy load dragged, the place opening up, looped, rain on the place, looped and the place at night, looped.

That is 30 comparisons over 25 different sounds of this pack (26 files: where a sound has takes, each comparison names the take it used). It is not a comparison with everything we sell: other packs of ours have impacts, motors and hisses that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs and in three more of ours, and no file in this pack carries the samples of any of them. Body Shop is the other pack on the same itch page, so one purchase there gets both. Garage and Dockside have their own pages on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, 20 dB under full scale RMS, with its peak held at least 1.5 dB under full scale; 134 of the 138 files land within 2 dB of it. The four outside it: `magnet_switched_off_and_the_car_dropped`, 4.8 dB under (an ending turned down to open at its loop's level); `crusher_power_pack_started`, 4.0 dB under (a start turned down so its tail meets its loop at the loop's level); `winch_stopped`, 3.9 dB under (an ending turned down to open at its loop's level); `crusher_power_pack_stopped`, 2.9 dB under (an ending turned down to open at its loop's level). That loudness is measured over each file's sounding span, from its first to its last sample within 50 dB of its peak, so a quiet tail does not pull a file down; a meter that averages the whole file reads files with a long tail lower. No file sits 5 dB or more under the target; the quietest is `magnet_switched_off_and_the_car_dropped`, 4.8 dB under. The inner 80% of the pack sits inside **1.12 dB**.

**Anti repetition.** 51 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. In the four ordered sets above, the word inside a name (`wheel_strap_ratcheted_six_clicks`, `car_dropped_from_the_magnet_four_metres`, `bolts_dropped_into_the_can_three_bolts`) is the step, not a take. Anywhere else a word in a name names a different sound: `scale_house_window_slid_open_01` and `scale_house_window_slid_shut_01` are takes of two different sounds, not steps of a measured set.

**Searching.** The file names use British words, so search for these if the American word finds nothing: tyre (tire), bonnet (hood), skip (dumpster), prised (pried), weighbridge (truck scale), metre (meter), metres (meters), levelled (leveled).

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 19 files (from thirteen sounds) lose the most there: `tyre_dropped_on_the_tyre_stack` (both takes), `magnet_switched_on`, `winch_stopped`, `winch_started`, `magnet_lowered_onto_a_car_roof` (both takes), `rusted_wheel_kicked_off_the_hub` (both takes), `magnet_holding_a_car_loop`, `truck_rolled_onto_the_weighbridge` (both takes), `amber_beacon_switched_on` (both takes), `tow_truck_door_slammed` (both takes), `engine_lowered_onto_a_pallet` (take 01 of two), `crusher_at_idle_loop`, `magnet_switched_off_and_the_car_dropped`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** The one shots that are rungs of the four sets above have no room built in, so each rung's length is the sound itself and never a room's tail. Every other one shot has a little of its room's reverb built in, so it sits in the space it comes from. The one shots of the tow truck, the yard, parts pulling and the crusher, the baler and the shear have the open scrapyard, between the piles of wrecks. In the scale house, `truck_rolled_onto_the_weighbridge` has the open scrapyard, between the piles of wrecks; the rest of its one shots have the inside of the scale house, small and close behind its window. Every loop has its room built in.

**Engines.** **Godot 4**: import the `wav` folder for the 11 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 11 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so play extra loops through a plugin that plays more than one, and the standard Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each struck material is its own body with its own partials: rusted car steel (a wreck under the magnet, the axle the hook latches onto, a door dropped flat, a wheel kicked off and the bonnet laid down), heavy steel plate (the magnet face, the skip and the strap's tail on the deck), forged steel (the hook, the chisel on a seized nut, the hinge pins, the shear and the baler door), chain links, cast iron (the engine block and a wheel hub), glass (the scale house window and the glass bursting under the press), plastic (the tail light, the wiring loom clips, the zip tie and the weighbridge display's relay), tyre rubber, the wooden pallet and thin sheet tin (the hubcap, the radiator core, the exhaust pipe, the bolt can and the cash tray). The gravel, the scrape of steel dragged on steel, the hiss of the penetrating oil, the rain on the wrecks and the gusts of wind through them are shaped noise; the wind also carries one whistle through a broken window. The lifting magnet hums on its rectified supply while it holds a car, and the crusher's diesel power pack beats at its firing rate. Each loop is built so that its end runs straight on into its start, so it wraps without a click, and its level at the wrap moves no more than it moves inside the loop. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture was made by an AI image model, and its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video.
- Not in the pack: voices of any kind (no yard hand calling out, no radio), music of any kind, animals (no yard dog), the dent tools, the frame rack, the spray booth and the polisher (those are in Body Shop, sold with this pack on one itch page), the car lift, the floor jack, the impact wrench and a car engine (in Garage; the crusher here has its own diesel power pack, and the engine hoist its own hand pump, each measured against Garage's nearest file in series_proof.json), a car shredder, a forklift, a car driving or crashing, and the sounds of any existing game, film or show.
- There are no dry versions of the placed files: each one shot outside the dry ones named under **Places** keeps its place. Every file is mono.
- The measurements in `pack_proof.json` (1402 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and lifecycles above. They are not a judgement that the pack sounds good, and nobody has listened to it. Listen to the free demo before you buy.

---

*Body Shop Salvage: Scrapyard Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Body Shop Salvage by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
