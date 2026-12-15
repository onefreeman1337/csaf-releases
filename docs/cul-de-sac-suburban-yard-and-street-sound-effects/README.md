# Cul-de-sac: Suburban Yard and Street Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Cul-de-sac: Suburban Yard and Street Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/cul-de-sac-suburban-yard-and-street-sound-effects  
**Docs published:** 2026-12-15


---

# Cul-de-sac: Suburban Yard and Street Sound Effects

**168 sound effects for one house, its yard and its street: lawn mowers, yard tools, sprinklers, the garage door, the mailbox, the bins, the garbage truck and the grill, in one consistent style.**

Three lawn mowers (a push reel mower, a petrol push mower from the primer bulb to the cut out, and a riding mower). A string trimmer, a hedge trimmer and a leaf blower, each as a petrol tool and as a battery tool, with a start, the running loops and a stop. Three sprinklers that start, run and stop, a hose with three nozzle settings, a tap and a watering can. Raking, digging, snipping, a wheelbarrow, a garden gate and a stick along a picket fence. The front of the house: a garage door on its opener and by hand, a mailbox with its flag, a screen door that slaps shut at three strengths, porch boards, a porch swing, three doorbells and a knock. The curb: the wheelie bin, the recycling, a garbage truck from pulling up to pulling away, the newspaper, a bike and a car. A grill at three heats. Four seamless beds for the street, the yard, the evening and the garage.

A few words differ across the Atlantic: petrol is gas, a wheelie bin is a trash can on wheels, bin day is trash day and a tap is a spigot. The file names use the first word of each pair.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Mowing** (25)
- **Trimmers and the blower** (31)
- **Water** (19)
- **By hand** (22)
- **The house front** (28)
- **The curb** (26)
- **The grill** (13)
- **Neighbourhood beds** (4)

41 of the files are seamless loops (`*_loop`): `reel_mower_short_grass_loop`, `reel_mower_long_grass_loop`, `petrol_mower_idle_loop`, `petrol_mower_cut_loop`, `petrol_mower_thick_grass_loop`, `riding_mower_idle_loop`, `riding_mower_cut_loop`, `petrol_trimmer_idle_loop`, `petrol_trimmer_run_loop`, `petrol_trimmer_load_loop`, `battery_trimmer_run_loop`, `battery_trimmer_load_loop`, `petrol_hedge_trimmer_idle_loop`, `petrol_hedge_trimmer_run_loop`, `petrol_hedge_trimmer_load_loop`, `battery_hedge_trimmer_run_loop`, `battery_hedge_trimmer_load_loop`, `petrol_leaf_blower_idle_loop`, `petrol_leaf_blower_run_loop`, `petrol_leaf_blower_load_loop`, `battery_leaf_blower_run_loop`, `battery_leaf_blower_load_loop`, `oscillating_sprinkler_sweep_loop`, `impact_sprinkler_tick_and_return_loop`, `pop_up_sprinklers_spray_loop`, `hose_nozzle_mist_loop`, `hose_nozzle_shower_loop`, `hose_nozzle_jet_loop`, `wheelbarrow_pushed_loop`, `garage_door_opener_run_loop`, `porch_swing_loop`, `wheelie_bin_rolled_loop`, `garbage_truck_idle_loop`, `bike_coasting_loop`, `grill_sizzle_low_heat_loop`, `grill_sizzle_medium_heat_loop`, `grill_sizzle_high_heat_loop`, `saturday_morning_street_bed_loop`, `backyard_afternoon_bed_loop`, `quiet_evening_street_bed_loop`, `inside_the_garage_bed_loop`.

Not in it, on purpose: birds, dogs, any human voice, and anything musical. The evening bed holds crickets, built as pulses at set pitches. The doorbells are a buzz, two struck tones and three electronic tones, never a tune.

The four beds, and what each is built from: the saturday morning street, built from a lawn mower two houses down, a sprinkler, a breeze and a car going by; the backyard afternoon, built from leaves in a breeze, an air conditioner round the side of the house and a distant string trimmer; the quiet evening street, built from crickets at three pitches, a street lamp and the highway a long way off; the inside of the garage, built from a freezer humming, a lawn mower outside muffled through the door, and metal ticking.

## The power tools: three tools, petrol or battery

| tool | start | idle | running | under load | stop |
| --- | --- | --- | --- | --- | --- |
| Petrol string trimmer | `petrol_trimmer_start` (2.60 s) | `petrol_trimmer_idle_loop` (2199 Hz) | `petrol_trimmer_run_loop` (4993 Hz) | `petrol_trimmer_load_loop` (5514 Hz) | `petrol_trimmer_stop` (0.91 s) |
| Battery string trimmer | `battery_trimmer_start` (1.44 s) | none, the motor rests | `battery_trimmer_run_loop` (6106 Hz) | `battery_trimmer_load_loop` (7311 Hz) | `battery_trimmer_stop` (0.84 s) |
| Petrol hedge trimmer | `petrol_hedge_trimmer_start` (2.02 s) | `petrol_hedge_trimmer_idle_loop` (1447 Hz) | `petrol_hedge_trimmer_run_loop` (4164 Hz) | `petrol_hedge_trimmer_load_loop` (4640 Hz) | `petrol_hedge_trimmer_stop` (1.12 s) |
| Battery hedge trimmer | `battery_hedge_trimmer_start` (1.35 s) | none, the motor rests | `battery_hedge_trimmer_run_loop` (5007 Hz) | `battery_hedge_trimmer_load_loop` (5731 Hz) | `battery_hedge_trimmer_stop` (0.71 s) |
| Petrol leaf blower | `petrol_leaf_blower_start` (3.07 s) | `petrol_leaf_blower_idle_loop` (1218 Hz) | `petrol_leaf_blower_run_loop` (2218 Hz) | `petrol_leaf_blower_load_loop` (4004 Hz) | `petrol_leaf_blower_stop` (1.39 s) |
| Battery leaf blower | `battery_leaf_blower_start` (1.79 s) | none, the motor rests | `battery_leaf_blower_run_loop` (2442 Hz) | `battery_leaf_blower_load_loop` (4786 Hz) | `battery_leaf_blower_stop` (1.38 s) |

"Running" is the tool with nothing in front of it (for the leaf blower, half throttle). "Under load" means cutting grass for the string trimmer, cutting a hedge for the hedge trimmer, full throttle for the leaf blower. Every tool uses the same state names, `<power>_<tool>_start`, `<power>_<tool>_run_loop`, `<power>_<tool>_load_loop` and `<power>_<tool>_stop`, so the code for one works for all six; only the petrol tools add `_idle_loop`. Each petrol start is a whole gesture, failed pulls included: the string trimmer catches on the second pull, the hedge trimmer on the first and the leaf blower on the third.

The three petrol tools are three machines, not one engine at three pitches: each has its own muffler, its own firing rate and its own working part, which is nylon line for the trimmer, reciprocating steel blades for the hedge trimmer and a fan for the blower. The battery tools replace the engine with an electric motor and have no idle. Measured from the shipped files, running and under load, 18 pairs in all: the three petrol tools against each other, the three battery tools against each other, and each petrol tool against its battery twin. Every one of those pairs differs by at least 9% in brightness, and the battery tool is always brighter than its petrol twin.

Each figure in Hz is the file's brightness (its spectral centroid), not a pitch.

## The ordered runs

- **The petrol string trimmer, idling, running free, cutting grass**: `petrol_trimmer_idle_loop` (2199 Hz), `petrol_trimmer_run_loop` (4993 Hz), `petrol_trimmer_load_loop` (5514 Hz). The last one is the line in the grass, not more throttle.
- **The petrol hedge trimmer, idling, blades running, cutting a hedge**: `petrol_hedge_trimmer_idle_loop` (1447 Hz), `petrol_hedge_trimmer_run_loop` (4164 Hz), `petrol_hedge_trimmer_load_loop` (4640 Hz). The last one is the blades in the hedge.
- **The petrol leaf blower by throttle, idle, half and full**: `petrol_leaf_blower_idle_loop` (1218 Hz), `petrol_leaf_blower_run_loop` (2218 Hz), `petrol_leaf_blower_load_loop` (4004 Hz).
- **The hose nozzle by setting**: `hose_nozzle_mist_loop` (10368 Hz), `hose_nozzle_shower_loop` (4808 Hz), `hose_nozzle_jet_loop` (2624 Hz). This one runs down: the spray gets darker as the stream narrows.
- **The screen door by force**: `screen_door_slap_gentle` (766 Hz), `screen_door_slap_normal` (3346 Hz), `screen_door_slap_hard` (6165 Hz).
- **The grill by heat**: `grill_sizzle_low_heat_loop` (3776 Hz), `grill_sizzle_medium_heat_loop` (5524 Hz), `grill_sizzle_high_heat_loop` (7652 Hz).

Measured from the shipped files: 12 steps across all 6 runs, each at least 8% brighter (darker, for the nozzle) than the one before; none fails.

## The chains

Twelve machines start, run and stop: the petrol mower, the riding mower, the six power tools, the three sprinklers and the garage door opener. Every two states listed for one machine (in the table above for the six tools, below for the rest) sit at least 9% apart in brightness or 18% apart in length, so no state is a copy of another. The mower's primer, bog down, stone and bag are extra one shots beside its chain.

- **Petrol push mower**: `petrol_mower_pull_fail`, `petrol_mower_pull_start`, `petrol_mower_idle_loop`, `petrol_mower_cut_loop`, `petrol_mower_thick_grass_loop`, `petrol_mower_cut_out`.
- **Riding mower**: `riding_mower_start`, `riding_mower_idle_loop`, `riding_mower_blade_engage`, `riding_mower_cut_loop`, `riding_mower_stop`.
- **Oscillating sprinkler**: `oscillating_sprinkler_start`, `oscillating_sprinkler_sweep_loop`, `oscillating_sprinkler_stop`.
- **Impact sprinkler**: `impact_sprinkler_start`, `impact_sprinkler_tick_and_return_loop`, `impact_sprinkler_stop`.
- **Pop up sprinklers**: `pop_up_sprinklers_rise`, `pop_up_sprinklers_spray_loop`, `pop_up_sprinklers_settle`.
- **Garage door opener**: `garage_door_opener_start`, `garage_door_opener_run_loop`, `garage_door_opener_stop`, `garage_door_safety_reverse`.

## If you also own our other packs

- **Haulage (our vehicles and machines pack)**: 19 roles both packs fill (engines starting, idling, working and stopping, a pull start that fails and one that catches, a truck idling and its brake, hydraulics, a vehicle door and a metal flap) were measured against each other from both packs' files. Every one differs: two loops by at least 9% in brightness, anything else by that or by 18% in length.
- **Garage (our car mechanic pack)**: 8 roles both packs fill (a garage door going up and coming down, an engine idling, revved, failing to start and shut off, a motor driven lift and the garage itself) were measured against each other from both packs' files. Every one differs: two loops by at least 9% in brightness, anything else by that or by 18% in length.
- **Hearthlight (our cozy farming pack)**: 9 roles both packs fill (a watering can filled and poured, the mailbox, a dig, grass cut by hand, a sizzle, a quiet night and a bell at the door) were measured against each other from both packs' files. Every one differs: two loops by at least 9% in brightness, anything else by that or by 18% in length.
- **Forecourt (our gas station and car wash pack)**: 13 roles both packs fill (a hose dragged and sprayed, a spray arch, a powered door going up, a rolling door coming down, a blower starting, running and stopping, a gate, and a street by day and by night) were measured against each other from both packs' files. Every one differs: two loops by at least 9% in brightness, anything else by that or by 18% in length.
- **Makeover (our home renovation pack)**: 8 roles both packs fill (a tap turned on and off, and electric motors starting, running and stopping) were measured against each other from both packs' files. Every one differs: two loops by at least 9% in brightness, anything else by that or by 18% in length.

That is 57 roles in all, and their figures ship in `series_proof.json`. Separately, the build compared the audio of every file here with every file in those five packs and in Footfall (our footsteps pack) and found no identical copy.

## Using it

**Gain.** Every file is normalised to the same loudness target, so the files play at about the same volume: the middle 80% of them sit within **1.12 dB** of each other. Turn the beds down under your game and the tools up.

**Anti repetition.** 23 declared variation sets (files ending `_01`, `_02`): play a random take each time the player does the action.

**Mowing the lawn.** `petrol_mower_primer_01` to `_03` while the player primes it, a random `petrol_mower_pull_fail_01`/`_02`/`_03` for a pull that does not catch, `petrol_mower_pull_start`, then crossfade between `petrol_mower_idle_loop`, `petrol_mower_cut_loop` and `petrol_mower_thick_grass_loop` by what is under the deck. `petrol_mower_bog_down` when the grass is too long, `petrol_mower_hits_a_stone_01`/`_02`, `petrol_mower_cut_out`, and the bag: `grass_bag_clipped_on`, `grass_bag_emptied`.

**Bin day.** `wheelie_bin_rolled_loop`, `wheelie_bin_set_down`, then the truck: `garbage_truck_pulls_up`, `garbage_truck_air_brake`, `garbage_truck_idle_loop`, `garbage_truck_arm_grabs_the_bin`, `garbage_truck_lifts_the_bin`, `garbage_truck_empties_the_bin`, `garbage_truck_packer_crushes`, `garbage_truck_pulls_away`. Later, `bin_lid_flipped_shut_01`/`_02`/`_03`.

**The front door.** `porch_board_step_01`/`_02`/`_03`, `doorbell_two_tone_chime`, `doorbell_buzzer` or `doorbell_wireless`, `knock_on_the_front_door_01`/`_02`/`_03`, `screen_door_opened`, then the slap that matches how hard it was let go: `screen_door_slap_gentle`, `screen_door_slap_normal`, `screen_door_slap_hard`.

**The cookout.** `grill_lid_opened`, `grill_igniter_click_01`/`_02`/`_03`, `grill_burner_lights`, `food_laid_on_the_grill_01`/`_02`, the sizzle loop that matches the heat, `spatula_flip_on_the_grill`, `grill_burner_turned_off`, `grill_lid_closed`.

**Engines.** **Godot 4**: import the `wav` folder for the 41 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport. You need only one of the two folders: importing both gives you every sound twice.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the loops in `audio/bgs` and the rest in `audio/se`. Shipping the files inside your game like this is fine, encrypted or not, as it is in any engine build or web export: what `LICENSE.txt` forbids is offering the sound files themselves for other people to download and reuse. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. An engine is a train of muffler strokes at its own firing rate, with the working part built separately and mixed over it. Grass, leaves, soil and hot fat are clouds of very short grains. A sprinkler is shaped noise and falling drops, with its arm or its cam ticking. The garage door, the mailbox, the bins and the grill lid are struck bodies of sheet metal, plastic and wood, struck with a contact whose sharpness is derived from each body's own tone; hinges and springs are stick and slip. The beds are built so the end of each file runs straight into its start. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. AI tools also wrote the code that draws the store charts from the shipped files and the code that draws the cover illustration, so the store graphics count as AI generated too.

## Honest limits

- These are **synthesised** and **stylised** sounds, not field recordings. A mower here is a built machine, not a recording of a named model.
- There is no music and no voice: no jingle, no neighbour talking, no bird song, no dog, no announcer.
- The measurements in `pack_proof.json` (1564 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grids, the chains and the runs above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Cul-de-sac: Suburban Yard and Street Sound Effects* · Core Systems Asset Factory

More packs, guides and free tools: https://csassetfactory.com/

Credit is appreciated, never required: "SFX: Cul-de-sac by Core Systems Asset Factory" (the same line as in LICENSE.txt)


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
