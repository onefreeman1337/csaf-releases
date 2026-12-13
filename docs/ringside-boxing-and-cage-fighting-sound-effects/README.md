# Ringside: Boxing and Cage Fighting Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Ringside: Boxing and Cage Fighting Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/ringside-boxing-and-cage-fighting-sound-effects  
**Docs published:** 2026-12-13


---

# Ringside — Boxing and Cage Fighting Sound Effects

**140 sound effects for a boxing or MMA game, the layer a fighting game pack does not carry: the gym (a canvas, a leather and a water bag hit with a jab, a cross, a hook and an uppercut, the bag's chain creaking, a combination, the speed bag from the first raps through three rhythms to a stop, the double-end bag, the focus mitts, the jump rope started, at three speeds and caught on the shin, a medicine ball, the timer switch); the bout (a gloved jab, cross, hook and uppercut to the head and to the body at lightweight, middleweight and heavyweight, gloved punches at air, blocks on the high guard and on the elbows, parries, the gloves touched, footwork on the canvas, bouncing on the toes, the ropes taking a lean, a body and a thrown fighter, the clinch and its break, leg kicks, body kicks and knees, the cage fence taking a shoulder, a body and a thrown fighter, the cage door, takedowns from a trip to a slam, ground and pound, a scramble on the mat, the tap, the knockdown on the canvas, a fighter dropped to one knee); the corner (the stool, the bucket, the sponge, the bottle, the enswell, an ice bag, hand wraps, tape, laces, the glove strap, gloves on and off, the mouthguard, the towel thrown in and fanned); and four beds.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The bag grid** (12)
- **The gym** (27)
- **The punch cube** (24)
- **The bout** (49)
- **The corner** (24)
- **The beds** (4)

12 of the files are seamless loops (`*_loop`): `speed_bag_slow_rhythm_loop`, `speed_bag_steady_rhythm_loop`, `speed_bag_fast_rhythm_loop`, `jump_rope_steady_loop`, `jump_rope_fast_loop`, `jump_rope_double_unders_loop`, `bouncing_on_the_toes_loop`, `grappling_scramble_on_the_mat_loop`, `boxing_gym_bed_loop`, `mma_mat_room_bed_loop`, `locker_room_bed_loop`, `empty_arena_before_the_doors_bed_loop`.

Not in it, on purpose: round bells, a knockout stinger, throws, a crowd and any voice (no referee, no count, no corner talk). Those belong to a fighting game pack; this one is the gym, the gloves and the canvas.

## The punch cube: four punches, two targets, three weight classes

| punch | lightweight | middleweight | heavyweight |
| --- | --- | --- | --- |
| A jab to the head | `glove_jab_to_the_head_lightweight` (0.23 s, 1780 Hz) | `glove_jab_to_the_head_middleweight` (0.26 s, 1300 Hz) | `glove_jab_to_the_head_heavyweight` (0.28 s, 1033 Hz) |
| A jab to the body | `glove_jab_to_the_body_lightweight` (0.32 s, 641 Hz) | `glove_jab_to_the_body_middleweight` (0.37 s, 555 Hz) | `glove_jab_to_the_body_heavyweight` (0.42 s, 273 Hz) |
| A cross to the head | `glove_cross_to_the_head_lightweight` (0.30 s, 1998 Hz) | `glove_cross_to_the_head_middleweight` (0.33 s, 1259 Hz) | `glove_cross_to_the_head_heavyweight` (0.37 s, 826 Hz) |
| A cross to the body | `glove_cross_to_the_body_lightweight` (0.42 s, 604 Hz) | `glove_cross_to_the_body_middleweight` (0.50 s, 383 Hz) | `glove_cross_to_the_body_heavyweight` (0.55 s, 308 Hz) |
| A hook to the head | `glove_hook_to_the_head_lightweight` (0.45 s, 2557 Hz) | `glove_hook_to_the_head_middleweight` (0.54 s, 1490 Hz) | `glove_hook_to_the_head_heavyweight` (0.58 s, 1097 Hz) |
| A hook to the body | `glove_hook_to_the_body_lightweight` (0.65 s, 874 Hz) | `glove_hook_to_the_body_middleweight` (0.67 s, 636 Hz) | `glove_hook_to_the_body_heavyweight` (0.85 s, 324 Hz) |
| An uppercut to the head | `glove_uppercut_to_the_head_lightweight` (0.67 s, 1782 Hz) | `glove_uppercut_to_the_head_middleweight` (0.74 s, 1179 Hz) | `glove_uppercut_to_the_head_heavyweight` (0.82 s, 923 Hz) |
| An uppercut to the body | `glove_uppercut_to_the_body_lightweight` (0.89 s, 682 Hz) | `glove_uppercut_to_the_body_middleweight` (1.00 s, 409 Hz) | `glove_uppercut_to_the_body_heavyweight` (1.09 s, 315 Hz) |

Twenty four gloved punches, each its own render. A boxing glove is leather over foam, so every hit is padded: the contact rises over about a millisecond and a half, the glove's face pops, the padding pushes out a low breath of air, and the target answers with its own body (a head rings short and high, a body thumps long and low). In each weight class the punch changes the sound and so does the target: 48 pairs of cells were compared from the shipped files and every one differs by at least 9% in brightness or 18% in length. The body shot is darker than the head shot in all 12 punch and class pairs. Along every punch the heavier class is the darker hit: 8 ladders, each step at least 8% darker. Wire it as `glove_<jab|cross|hook|uppercut>_to_the_<head|body>_<lightweight|middleweight|heavyweight>`.

## The bag grid: three bags, four punches

| bag | a jab | a cross | a hook | an uppercut |
| --- | --- | --- | --- | --- |
| A canvas bag | `canvas_bag_jab` (0.29 s) | `canvas_bag_cross` (0.39 s) | `canvas_bag_hook` (0.66 s) | `canvas_bag_uppercut` (0.88 s) |
| A leather bag | `leather_bag_jab` (0.34 s) | `leather_bag_cross` (0.42 s) | `leather_bag_hook` (0.68 s) | `leather_bag_uppercut` (0.91 s) |
| A water bag | `water_bag_jab` (0.57 s) | `water_bag_cross` (0.72 s) | `water_bag_hook` (0.96 s) | `water_bag_uppercut` (1.28 s) |

A canvas bag (bright and rough), a leather bag and a water bag (deep, with the water moving after the hit). Every bag changes the sound and so does the punch: across the grid, 30 pairs of cells were compared and every one differs by at least 9% in brightness or 18% in length. Wire it as `<canvas_bag|leather_bag|water_bag>_<jab|cross|hook|uppercut>`.

## The ordered runs

- **The cage fence, by impact**: `cage_fence_hit_by_a_shoulder` (1.00 s), `cage_fence_hit_by_a_body` (1.72 s), `cage_fence_hit_by_a_thrown_fighter` (2.42 s). A shoulder, a body pressed in and a thrown fighter; each rattles longer than the last.
- **The ropes, by impact**: `ropes_leaned_on` (0.79 s), `ropes_hit_by_a_body` (0.98 s), `ropes_hit_by_a_thrown_fighter` (1.68 s). Leaned on, hit by a body and hit by a thrown fighter; each rings longer than the last.
- **The takedown, by drop**: `takedown_trip_to_the_mat` (0.43 s), `takedown_double_leg_to_the_mat` (0.64 s), `takedown_slam_to_the_mat` (1.29 s). A trip, a double leg and a slam lifted from the shoulders; each lands longer than the last.

Measured from the shipped files: 22 ladder steps across all 11 ladders, the weight ladders' each at least 8% darker and the fence's, the ropes' and the takedown's each at least 12% longer than the one before; 0 failing.

## 3 things that start, run and stop

- **The speed bag**: started `speed_bag_first_raps`, kept in rhythm `speed_bag_steady_rhythm_loop`, let go and rolled to a stop `speed_bag_rolled_to_a_stop`
- **The jump rope**: started `jump_rope_first_swings`, skipped `jump_rope_steady_loop`, caught on the shin `jump_rope_caught_on_the_shin`
- **The cage door**: unlatched and opened `cage_door_unlatched_and_opened`, shut and locked `cage_door_shut_and_locked`

Every two states of one of these sit at least 9% apart in brightness or 18% apart in length (either is enough), and every loop flag is read out of the rendered file. Play the start, loop the running state for as long as it runs, then the stop. The speed bag also ships `speed_bag_slow_rhythm_loop` and `speed_bag_fast_rhythm_loop`, and the rope `jump_rope_fast_loop` and `jump_rope_double_unders_loop`; every rhythm loop holds a whole number of beats, so it loops on the beat.

## If you also own our other packs

- **Haymaker (our fighting game pack)**: the 27 roles the two packs share (hits to the face and body from light to launcher, kicks landing, swings at air, light and heavy blocks, parries, knockdowns, shuffle steps, a landing, a body slammed down and bounced off the ground, a body into and off a wall, and a training room and a dojo bed) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Harness (our cloth and gear movement pack)**: the 5 roles the two packs share (straps tightened, gear put on and taken off, and cloth moved fast) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 32 shared roles in all, and no file in this pack is an identical copy of any file in Haymaker, Harness, Shatterworks, Footfall, Matchday or Matinee (every audio digest compared at build). The figures ship in `series_proof.json`. The gloved punches here measure darker and longer than the bare knuckle hits of a fighting game pack, which is the difference a glove makes.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **2.96 dB**.

**Anti repetition.** 24 declared variation sets (files ending `_01`, `_02`): play a random take each time the player does the action.

**A training montage.** Loop `boxing_gym_bed_loop`. `speed_bag_first_raps` into `speed_bag_steady_rhythm_loop` (or the slow or fast rhythm), `speed_bag_rolled_to_a_stop` when the player lets go. `jump_rope_first_swings` into `jump_rope_steady_loop`, `jump_rope_caught_on_the_shin` on a missed input. On the heavy bag, `leather_bag_jab`, `leather_bag_cross`, `leather_bag_hook` and `leather_bag_uppercut` per punch (or the canvas or water bag), a random `heavy_bag_chain_creak_01`/`_02` after a big one. A random `focus_mitt_jab_01`/`_02`, `focus_mitt_cross`, `focus_mitt_hook` on pad work.

**A round of boxing.** A random `gloves_touched_before_the_round_01`/`_02`. Loop `bouncing_on_the_toes_loop` under the idle stance, a random `canvas_footwork_shuffle_01`/`_02`/`_03` per step, `canvas_footwork_plant_01` before a power punch. Each landed punch: the cube file for the punch, the target and the fighter's class. A miss: `glove_whiff_straight_01`/`_02` or `glove_whiff_hook`. A block: `block_on_the_high_guard_01`/`_02` or `block_on_the_elbows_01`/`_02`; a parry: `parry_glove_slap_01`/`_02`. On the ropes: `ropes_leaned_on`, `ropes_hit_by_a_body`. In close: `clinch_tie_up_01`/`_02` and `clinch_broken_apart`. Down: `knockdown_fall_on_the_canvas_01`/`_02` or `dropped_to_one_knee`.

**A cage fight.** `cage_door_unlatched_and_opened`, `cage_door_shut_and_locked`. Strikes as above, plus `leg_kick_to_the_thigh_01`/`_02`, `body_kick_to_the_ribs_01`/`_02` and `knee_to_the_body_in_the_clinch_01`/`_02`. Against the fence: `cage_fence_hit_by_a_shoulder`, `cage_fence_hit_by_a_body`, `cage_fence_hit_by_a_thrown_fighter`. To the ground: `takedown_trip_to_the_mat`, `takedown_double_leg_to_the_mat` or `takedown_slam_to_the_mat`, then loop `grappling_scramble_on_the_mat_loop`, a random `ground_and_pound_punch_01`/`_02`/`_03` or `ground_and_pound_elbow_01`/`_02`, and `tap_out_on_the_mat` to end it.

**The corner between rounds.** `corner_stool_set_down`, `water_bucket_set_down`, a random `sponge_squeezed_over_the_head_01`/`_02`, a random `water_bottle_squirt_01`/`_02`, `enswell_pressed_to_the_brow`, `ice_bag_pressed_on`, `mouthguard_taken_out` and `mouthguard_rinsed_and_pushed_in`, a random `towel_snapped_and_fanned_01`/`_02`, `corner_stool_lifted_out`. Before the fight: `hand_wraps_wound_on_01`/`_02`, `tape_torn_off_the_roll`, `tape_wound_around_the_wrist`, `gloves_pulled_on`, `glove_laces_pulled_tight` or `glove_strap_pressed_shut`. To stop it: `towel_thrown_in_onto_the_canvas`.

**Engines.** **Godot 4**: import the `wav` folder for the 12 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds and the rhythm, scramble and bounce loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Every gloved hit is a padded contact (a slow rising pop band limited by the target, the air squeezed out of the glove, the target's own resonant body), and the weight class scales that whole chain by one factor, so a heavyweight's hit is the same gesture darker and longer, rendered fresh from its own seed rather than pitched down from a lighter file. The bags are struck bodies of canvas, leather and water (the water bag's slosh is a cloud of bubbles low passed through the bag); the speed bag is a soft knock and three rebounds off a wooden board; the jump rope is a whoosh and a tick on the floor for every turn; the ring floor is canvas over foam over boards, so a fall booms through the platform; the ropes are tensioned cables; the cage is chain link wire on steel posts; the mat is vinyl over foam; the corner is wood, plastic, water, cotton, tape and steel. The ring, the hall, the gym, the mat room and the locker room are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings. There are no voices anywhere: no referee, no count, no corner shouting, no breathing, no crowd.
- There are no round bells and no knockout stinger in this pack, and no judo or wrestling throw on its own: a thrown fighter is heard only where the body meets the ropes or the cage fence.
- The measurements in `pack_proof.json` (1284 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the cube, the grid, the runs and the lifecycles above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Ringside — Boxing and Cage Fighting Sound Effects* · Core Systems Asset Factory

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
