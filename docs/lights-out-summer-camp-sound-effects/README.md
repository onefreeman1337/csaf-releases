# Lights Out: Summer Camp Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Lights Out: Summer Camp Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/lights-out-summer-camp-sound-effects  
**Docs published:** 2026-12-16


---

# Lights Out: Summer Camp Sound Effects

**151 sound effects for a summer camp, with six place beds.**

- **The cabins:** the screen door slapping shut, the cabin and office doors, the shutters, the porch steps, the top bunk ladder and its creaks, footlockers and padlocks, the light pull chain.
- **The mess hall:** the camp bell, the dinner triangle, trays on the rail and stacked, benches, the serving spoon, the drinks cooler and the coffee urn, tin cups.
- **The waterfront:** footsteps on the dock at three paces, the floating dock and the swimming raft, the diving board, three water entries, canoes paddled at three rates, a J stroke, the hull on the dock, a canoe tipped over, rowboat oars, life jackets, the life ring, the lifeguard's whistle, the buddy board.
- **Activities and grounds:** archery, tetherball, the flagpole, the outhouse, the office, the radio, the camp bus.
- **The machines:** the generator, the PA, the payphone, the floodlights, a flashlight.
- **After dark:** 14 ordinary camp sounds with an after dark twin, branches on the roof and a screen scratched from outside.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The cabins** (30)
- **The mess hall** (16)
- **The waterfront** (35)
- **Activities and grounds** (26)
- **Generator, PA, payphone, floodlights and flashlight** (22)
- **After dark** (16)
- **Place beds** (6)

21 of the files are seamless loops (`*_loop`): `footsteps_dock_walk_loop`, `footsteps_dock_jog_loop`, `footsteps_dock_run_loop`, `floating_dock_bobbing_loop`, `swimming_raft_rocking_on_its_drums_loop`, `canoe_paddled_drift_loop`, `canoe_paddled_cruise_loop`, `canoe_paddled_race_loop`, `rowboat_oars_in_the_locks_loop`, `flagpole_halyard_clanking_in_wind_loop`, `generator_running_loop`, `pa_open_line_hum_loop`, `floodlights_buzzing_loop`, `empty_canoe_knocking_against_the_dock_loop`, `tetherball_swinging_on_its_own_loop`, `cabin_by_day_bed_loop`, `cabin_at_night_bed_loop`, `mess_hall_at_lunch_bed_loop`, `waterfront_by_day_bed_loop`, `lake_at_night_bed_loop`, `camp_grounds_by_day_bed_loop`.

## Every camp sound and its after dark twin

| object | by day | after dark | what moved |
| --- | --- | --- | --- |
| **the cabin screen door** | `screen_door_slapped_shut_01` | `screen_door_slaps_with_no_one_there` | the spring stretching slowly by itself, then two slaps far apart |
| **the cabin door** | `cabin_door_opened` | `cabin_door_creaks_open_by_itself` | drawn open in three slow creaks with rests between, nobody on the handle |
| **the top bunk** | `bunk_creak_turning_over_01` | `bunk_creaks_above_an_empty_bed` | a long creak that moves along the frame, as if someone shifted on an empty mattress |
| **the footlocker** | `footlocker_lid_opened` | `footlocker_lid_lifts_in_the_dark` | the hinge giving a little at a time, the lid rising in stops from inside |
| **the dock planks** | `footstep_on_the_dock_01` | `dock_creaks_under_no_one` | planks creaking one after another down the dock with no footfall on them |
| **the canoe at the dock** | `canoe_hull_bumps_the_dock_01` | `empty_canoe_knocking_against_the_dock_loop` | an empty hull knocking slowly and unevenly against the pilings, the water lapping |
| **the lake** | `water_entry_clean_dive` | `something_enters_the_lake` | a heavy body sliding in slowly from the shallows, the rings lapping out |
| **the camp bell** | `camp_bell_rung_01` | `camp_bell_rings_at_midnight` | two slow, muffled clangs and a long wait, the rope creaking between |
| **the payphone** | `payphone_ringing` | `payphone_rings_in_the_empty_camp` | the ring slowed and dulled, far off across the grounds, stopping mid ring |
| **the PA** | `pa_keyed_up` | `pa_keys_up_with_no_one_on_it` | the line opened on a long hiss and a slow breath of air, nobody speaking |
| **the generator** | `generator_switched_off` | `generator_dies_and_the_lights_go_out` | the engine starving and coughing out, the relays dropping one by one |
| **the flashlight** | `flashlight_clicked_on_01` | `flashlight_flickers_and_fails` | the switch clicked again and again, the bulb buzzing and failing |
| **the tetherball** | `tetherball_hit_01` | `tetherball_swinging_on_its_own_loop` | swinging on its own, the rope creaking and the ball knocking the pole |
| **the floodlights** | `floodlights_switched_off` | `floodlights_buzz_and_die` | the ballast buzz sagging and surging, the lamps flickering out |

Use the day sound while the camp is busy, then swap in its twin once the lights go out. Measured on the shipped files: 14 day and night pairs and 182 pairs between objects, 0 too close (at least 9% apart in brightness or 18% in length).

## Footsteps down the dock and a canoe paddled, each at three speeds

- `footsteps_dock_walk_loop` (7 steps a loop, 105 a minute, 1260 Hz), `footsteps_dock_jog_loop` (10 steps a loop, 150 a minute, 1961 Hz), `footsteps_dock_run_loop` (14 steps a loop, 210 a minute, 3232 Hz).
- `canoe_paddled_drift_loop` (3 strokes a loop, 1842 Hz), `canoe_paddled_cruise_loop` (5 strokes a loop, 2294 Hz), `canoe_paddled_race_loop` (8 strokes a loop, 2907 Hz).

Every speed is a seamless loop holding a whole number of steps or strokes, so the wrap is the steady state. Crossfade up the ladder as the camper hurries or the canoe picks up speed. Measured from the shipped files: 4 moves from one rung to the next, each at least 8% brighter (a higher spectral centroid, the Hz figures above) than the one before; 0 failing.

## 4 doors and machines, every state

- **generator**: a pull start that fails `generator_pull_start_fails`, a pull start that catches `generator_pull_start_catches`, running `generator_running_loop`, sputtering `generator_sputters`, switched off `generator_switched_off`
- **cabin screen door**: opened `screen_door_opened`, slapped shut `screen_door_slapped_shut_01`, a double bounce `screen_door_double_bounce`, eased shut `screen_door_eased_shut`
- **floodlights**: switched on `floodlights_switched_on`, buzzing `floodlights_buzzing_loop`, switched off `floodlights_switched_off`, buzzing and dying `floodlights_buzz_and_die`
- **camp PA**: keyed up `pa_keyed_up`, the open line humming `pa_open_line_hum_loop`, keyed off `pa_keyed_off`, feedback `pa_feedback_whine`

3 of them also go wrong (generator, floodlights, camp PA). No two states of one door or machine sit within 9% in brightness and 18% in length of each other, and every loop flag is read out of the rendered file.

## Nothing here is music, and nobody speaks

The camp bell is swung and clangs; it never plays a tune. The dinner triangle is struck and rattled. The two PA chimes are two tone cues left to ring out over the camp for several seconds, written for this pack, not a bugle call. The payphone ring is one bell pattern. There is no reveille, no taps, no campfire song, no voice and no scream anywhere in the pack.

## If you also own our other packs

- **Leeward (ships, sea and harbour)**: the 10 roles the two packs share (a footstep on boards over water, boards creaking with no one on them, oars in their locks, a hand bell, a whistle, a cabin door, small and big splashes, something heavy going into the water and a rope run through a block) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Wade (liquid, wet and submerged movement)**: the 4 roles the two packs share (small, medium and large splashes and a pour) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Footfall (a footstep matrix)**: the 2 roles the two packs share (a footstep on wood and walking on wood, looped) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Longhaul (survival, gathering and the camp at night)**: the 2 roles the two packs share (a camp at night and its detail) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Cellblock (prison)**: the 17 roles the two packs share (a bunk turned over on and lain on, a lock snapped shut and opened, a bell calling everyone in, a cup set down, a tray slid and served onto, the lights switched off and on, a big lamp humming and dying, a PA line left open, two PA chimes, and a night and a day bed) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Haulage (vehicles, motors and machines under load)**: the 5 roles the two packs share (a small engine started, failing, stopped and running, and an engine cranked that will not start) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 40 shared roles in all; the role figures ship in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those 6 packs and no file in this pack carries the samples of any of them.

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. No file sits 5 dB or more under the target; the quietest is `floodlights_switched_off`, 3.7 dB under. The inner 80% of the pack sits inside **1.61 dB**.

**Anti repetition.** 29 declared variation sets (files ending `_01`, `_02`, ...): play a random take.

**Rooms.** Sounds outdoors carry a short slap back off the cabins and the trees, and the lake carries a longer one across the water; inside the cabins, the office and the outhouse the rooms are small and close. The after dark sounds sit in the quiet of the camp at night.

**Engines.** **Godot 4**: import the `wav` folder for the 21 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 21 `_loop` files in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. The cabins, the dock, the bunks and the benches are modal pine and plywood models; the screen door is a wooden frame, a coil spring and a wire mesh; the trays, cups, pots, padlocks and the triangle are steel, tin and brass models struck by contacts of different hardness; the canoe is an aluminium hull; the camp bell is struck iron with a bell's own partial series; the water is bubbles and splashes; the generator is a firing engine with its valves and an alternator, built with whole number cycles so it loops; the PA is a horn speaker model; the crickets, frogs, birds and flies in the beds are small synthesised calls. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art is AI generated; the store charts are drawn from the shipped files by that same AI written code.

## Honest limits

- These are **synthesised** sounds, not recordings of a real camp, and not modelled on any particular place. There are no voices, no singing and no music.
- This is the camp as an institution, not a campsite: there are no tents, no campfire and no camp cooking.
- The measurements in `pack_proof.json` (1391 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, ladders and lifecycles above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Lights Out: Summer Camp Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Lights Out by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
