# Black Bell: 138 Plague Town Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Black Bell: 138 Plague Town Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/black-bell-plague-town-sound-effects  
**Docs published:** 2026-12-11


---

# Black Bell — Plague Town Sound Effects

**138 sound effects for a town shut in with its plague: the dead cart with its hand bell (one stroke, a slow toll, the round rung at walking pace), a wrapped body laid on the cart (by how full it is), the tailboard and the cart tipped at the pit; a grid of the cart's iron wheels over cobbles, packed mud and through a puddle, empty and laden; the pit and the pyre, with spades in earth and lime, lime poured, timber stacked, the torch, the pyre lit, burning at two sizes, falling in and its embers; the marked house, with planks set and nailed (by two hammers, and a door nailed shut by one, two and three planks), the cross daubed, the shutter barred, the basket on its rope and knocking from inside; the plague doctor's cane, waxed coat, gloves, censer, lancet case, basin, leech jar and herb packed beak; the quarantine gate's chain, padlock, lantern, halberd and curfew rattle; coins dropped into the vinegar bowl (by count); rats in the walls and under the floor; the flagellants' scourges, clappers and drum; the fumigation braziers, herbs, sulphur and bellows; and five beds.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The dead cart** (19)
- **The cart grid** (6)
- **The pit and the pyre** (19)
- **The marked house** (22)
- **The plague doctor** (21)
- **The quarantine gate** (11)
- **The market that still trades** (8)
- **Rats** (8)
- **The flagellants** (10)
- **Fumigation** (9)
- **The beds** (5)

15 of the files are seamless loops (`*_loop`): `dead_cart_rolling_loop`, `dead_cart_axle_creak_loop`, `dead_cart_with_hand_bell_loop`, `pyre_burning_small_loop`, `pyre_burning_large_loop`, `censer_swung_loop`, `rats_in_the_wall_loop`, `rats_under_the_floorboards_loop`, `procession_drum_and_steps_loop`, `brazier_burning_loop`, `plague_street_by_day_bed_loop`, `plague_street_by_night_bed_loop`, `plague_pit_at_dawn_bed_loop`, `inside_the_sealed_house_bed_loop`, `fumigation_smoke_in_the_square_bed_loop`.

## 4 things that start, run and stop

- **The dead cart**: pulled off `dead_cart_pulled_off`, rolling `dead_cart_rolling_loop`, halts `dead_cart_halts`, wheel stuck in mud `dead_cart_wheel_stuck_in_mud`
- **The pyre**: lit with the torch `pyre_lit_with_the_torch`, burning `pyre_burning_large_loop`, falls in `pyre_falls_in`
- **The plague doctor's censer**: lit `censer_lit`, swung on its chain `censer_swung_loop`, snuffed `censer_snuffed`
- **The fumigation brazier**: lit `brazier_lit`, burning `brazier_burning_loop`, doused `brazier_doused`

Every two states of one of these sit at least 9% apart in brightness or 18% apart in length (either is enough), and every loop flag is read out of the rendered file. Play the start, loop the running state for as long as it runs, then the stop.

## The dead cart grid: three surfaces, empty and laden

| surface | empty | laden |
| --- | --- | --- |
| Cobbles | `dead_cart_over_cobbles_empty` (2.45 s) | `dead_cart_over_cobbles_laden` (3.49 s) |
| Packed mud | `dead_cart_over_packed_mud_empty` (2.44 s) | `dead_cart_over_packed_mud_laden` (3.43 s) |
| Through a puddle | `dead_cart_over_puddle_empty` (2.45 s) | `dead_cart_over_puddle_laden` (3.45 s) |

One pass of the dead cart on its iron tyres over cobbles, over packed mud and through a puddle, empty and laden. Every surface changes the sound and so does the load: across the grid, 9 pairs of cells were compared from the shipped files and every one differs by at least 9% in brightness or 18% in length. Wire it as `dead_cart_over_<surface>_<load>`.

## The ordered runs

- **The hand bell, by strokes**: `hand_bell_single_stroke` (2.86 s), `hand_bell_slow_toll` (5.75 s), `hand_bell_rung_at_walking_pace` (7.47 s). One stroke, a slow toll of three and the round rung in pairs at walking pace; each longer than the last. One cast bell, rung in an original stroke pattern: a signal, never a tune.
- **A wrapped body laid on the cart, by load**: `wrapped_body_laid_on_bare_boards` (0.96 s, 928 Hz), `wrapped_body_laid_on_a_half_load` (0.90 s, 510 Hz), `wrapped_body_laid_on_a_full_load` (0.80 s, 425 Hz). On the bare boards, on a half load and on a full load; each darker than the last.
- **A door nailed shut, by planks**: `door_nailed_shut_one_plank` (3.20 s), `door_nailed_shut_two_planks` (6.41 s), `door_nailed_shut_three_planks` (9.62 s). One, two and three planks, each set across the frame and nailed twice; each longer than the last.
- **Coins into the vinegar bowl, by count**: `vinegar_bowl_one_coin` (0.39 s), `vinegar_bowl_three_coins` (0.93 s), `vinegar_bowl_handful_of_coins` (1.91 s). One coin, three coins and a handful; each longer than the last.

Measured from the shipped files: 8 ladder steps, the body's each at least 8% darker and the bell's, the door's and the coins' each at least 12% longer than the one before; 0 failing.

## If you also own our other packs

- **Nocturne (our gothic vampire pack: the hunter's hand bell and censer)**: the 4 roles the two packs share (a hand bell rung, a censer lit and swung) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Nocturne (our gothic vampire pack: the castle's rats, chains and door knocker)**: the 4 roles the two packs share (rats scurrying, a chain rattled, a door knocked) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Leshy (our Slavic folk horror pack: the village rites)**: the 7 roles the two packs share (a cart creaking, herbs burning, a nail driven, a fist and a staff on a door, a bell rung slowly and steadily) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Leshy (our Slavic folk horror pack: the unclean dead)**: the 3 roles the two packs share (a scurry and a lantern handled) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Sixgun (our western pack)**: the 3 roles the two packs share (a cart starting, rolling and stopping) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Longhaul (our survival crafting pack)**: the 7 roles the two packs share (a nail driven, a big and a small fire, coals glowing, a log onto a fire, a spade dug in) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Sweep (our metal detecting pack)**: the 3 roles the two packs share (a spade into earth and a spade set down) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Portcullis (our dungeon mechanisms pack)**: the 3 roles the two packs share (a padlock shut and opened, a chain hauled) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Big Top (our circus pack)**: the 3 roles the two packs share (a cane tapped and a drum struck) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Sunstone (our Aztec and Mesoamerican pack)**: the 3 roles the two packs share (a censer kindled, smoking and snuffed) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Cryptlight (our dungeon pack)**: the 3 roles the two packs share (a brazier lit, burning and put out) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 43 shared roles in all, and no file in this pack is an identical copy of any file in Nocturne, Leshy, Sixgun, Longhaul, Sweep, Portcullis or Concourse (every audio digest compared at build). The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.6 dB**.

**Anti repetition.** 29 declared variation sets (files ending `_01`, `_02`): play a random take each time the player does the action.

**The dead cart comes up the street.** Loop `plague_street_by_night_bed_loop`. Play `dead_cart_pulled_off`, then loop `dead_cart_with_hand_bell_loop` while it comes (or `dead_cart_rolling_loop` with `hand_bell_rung_at_walking_pace` on top), and `dead_cart_halts` at a marked door. `tailboard_dropped`, then `wrapped_body_laid_on_bare_boards` for the first, `wrapped_body_laid_on_a_half_load` later in the night and `wrapped_body_laid_on_a_full_load` at the end; `tailboard_raised_and_pinned`, then `hand_bell_stilled_by_hand` when it stops ringing. At the pit, `cart_tipped_at_the_pit`.

**The marked house.** `plank_set_across_the_door_01`, a random `nail_driven_light_hammer_01`/`_02`/`_03` per nail, or the whole job as `door_nailed_shut_two_planks`. `paint_brush_dipped_in_the_pot`, a random `cross_daubed_on_the_door_01`/`_02`, then `shutter_barred`. From inside, a random `knocking_from_inside_the_nailed_door_01`/`_02`/`_03` and `nailed_door_strained_from_inside`; under it loop `inside_the_sealed_house_bed_loop`. Food goes up with `basket_drawn_up_on_a_rope`.

**The doctor's rounds.** A random `cane_tap_on_cobbles_01`/`_02` per step, a random `waxed_coat_movement_01`/`_02`/`_03` as he moves, `cane_rapped_on_a_door_01` at the door. Inside, `leather_gloves_pulled_on`, `lancet_case_opened`, a random `instrument_laid_in_the_basin_01`/`_02`, `leech_jar_unstoppered`. Carry the smoke with `censer_lit`, loop `censer_swung_loop`, `censer_snuffed`.

**The pit and the pyre.** Loop `plague_pit_at_dawn_bed_loop`. A random `spade_into_earth_01`/`_02`/`_03`, `lime_sack_poured`, a random `earth_thrown_into_the_pit_01`/`_02`. For the fire: `torch_lit`, `pyre_lit_with_the_torch`, loop `pyre_burning_large_loop`, then `pyre_falls_in` and `pyre_embers_settling`.

**Engines.** **Godot 4**: import the `wav` folder for the 15 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds and the burning, swinging and rolling loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. The cart's boards, the tailboard, the planks, the doors, the shutters, the timber and the clapper boards are modal wooden bodies struck by contacts of different hardness; the iron tyres, the nails, the chains, the padlock, the lantern, the censer, the basin and the coins are metal bodies; the hand bell is one cast bell with a slight doublet in its fundamental, struck by its clapper; the frame drum is a slack membrane; the fires are a roar band under a crackle train, sized by their band and their crackle rate; the puddle, the vinegar and the douse are built from bubbles; the rats are galloping strides of tiny claws; the street, the house, the open ground and the town gate are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings. There are no voices anywhere: no coughs, no cries, no prayers, no crowd. The rats are movement only (claws, gnawing, scrabbling); there are no squeaks or animal voices.
- The hand bell, the procession drum and the clappers are signals with no melody; there are no church bells and no music.
- The scourge is knotted cords on cloth; there is no flesh and no gore in this pack.
- The measurements in `pack_proof.json` (1268 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the runs, the grid and the lifecycles above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Black Bell — Plague Town Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
