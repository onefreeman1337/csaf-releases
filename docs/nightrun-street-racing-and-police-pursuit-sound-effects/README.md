# Nightrun: Street Racing and Police Pursuit Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Nightrun: Street Racing and Police Pursuit Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/nightrun-street-racing-and-police-pursuit-sound-effects  
**Docs published:** 2026-12-16


---

# Nightrun: Street Racing and Police Pursuit Sound Effects

**123 sound effects for street racing and the police chase, with six night beds.**

- **Nitro:** armed, purged, hit, burning (looped), running out, the bottle dry, a refill gauge that climbs from a quarter to full, ready.
- **The street car:** launch control and the two step limiter, a burnout start to finish, exhaust crackle at three intensities, backfires, compressor flutter, four kinds of shift (perfect, good, early, late) and a tyre chirp on the shift.
- **The drift chain:** the handbrake, the drift kicked in, held at three angles (looped), the grip coming back, a chain counter that climbs six rungs, the chain banked and the chain broken on a wall tap.
- **Traffic:** near misses at three distances, close call score ticks, horns leaned on, a truck's air horn, swerves.
- **The pass by grid:** an oncoming car, an overtaken car and a police cruiser with its siren on, each passing close and far.
- **The drag strip:** the pre stage and stage beams, the tree's three ambers and the green, a red light foul, the finish line trap, the win light, the time slip.
- **The pursuit:** the chase starting, five heat levels, units joining, the pull over chirp, a roadblock warning, the spike strip and the flat that follows, the evade meter, the search, escaped, busted, a takedown, wrecked, the police helicopter.
- **The meet and the mods:** the underglow, hydraulic hops at three heights, the car let down, a vinyl wrap, the spray can, a dyno pull, a part fitted, the car select.
- **The beds:** six night places to race through, each a seamless loop.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Nitro** (12)
- **The street car** (20)
- **The drift chain** (16)
- **The pass by grid** (6)
- **Traffic** (11)
- **The drag strip** (10)
- **The pursuit** (26)
- **The meet and the mods** (16)
- **The beds** (6)

17 of the files are seamless loops (`*_loop`): `nitro_burning_loop`, `two_step_launch_control_loop`, `burnout_loop`, `drift_shallow_angle_loop`, `drift_mid_angle_loop`, `drift_full_lock_angle_loop`, `flat_tyre_rolling_loop`, `search_mode_pulse_loop`, `police_helicopter_overhead_loop`, `underglow_hum_loop`, `dyno_pull_loop`, `night_highway_bed_loop`, `downtown_at_night_bed_loop`, `tunnel_bed_loop`, `docks_meet_bed_loop`, `mountain_pass_bed_loop`, `rain_slick_street_bed_loop`.

## 9 ladders: every escalating system climbs in order

- **The police heat ladder, level one to five: each sting higher and longer than the last.** `heat_level_one` (695 Hz), `heat_level_two` (896 Hz), `heat_level_three` (1179 Hz), `heat_level_four` (1512 Hz), `heat_level_five` (1917 Hz).
- **The drift chain extended, rung one to six: each tick brighter than the last.** `drift_chain_extended_one` (886 Hz), `drift_chain_extended_two` (1069 Hz), `drift_chain_extended_three` (1226 Hz), `drift_chain_extended_four` (1415 Hz), `drift_chain_extended_five` (1675 Hz), `drift_chain_extended_six` (1960 Hz).
- **The nitro bottle refilling from a quarter to full: a fuller bottle, a brighter tick.** `nitro_refill_tick_quarter` (1720 Hz), `nitro_refill_tick_half` (2193 Hz), `nitro_refill_tick_three_quarters` (2768 Hz), `nitro_refill_tick_full` (3455 Hz).
- **A near miss through traffic, wide, close and a hair's breadth: the closer it passes, the brighter the rush.** `near_miss_wide` (1905 Hz), `near_miss_close` (3586 Hz), `near_miss_hairs_breadth` (6381 Hz).
- **Exhaust crackle as the throttle lifts, light, medium and heavy: more pops, a longer crackle.** `exhaust_crackle_light` (0.77 s), `exhaust_crackle_medium` (1.17 s), `exhaust_crackle_heavy` (1.91 s).
- **A hydraulic hop, low, mid and high: the higher the hop, the longer before it lands.** `hydraulic_hop_low` (0.88 s), `hydraulic_hop_mid` (1.18 s), `hydraulic_hop_high` (1.74 s).
- **A held drift, shallow, mid and full lock: the steeper the angle, the higher the tyres sing.** `drift_shallow_angle_loop` (1716 Hz), `drift_mid_angle_loop` (2802 Hz), `drift_full_lock_angle_loop` (4070 Hz).
- **The evade meter filling, low, mid and high: closer to escape, a brighter tick.** `evade_meter_tick_low` (677 Hz), `evade_meter_tick_mid` (874 Hz), `evade_meter_tick_high` (1137 Hz).
- **The drag tree in order, three ambers and the green: each light higher than the last.** `drag_tree_amber_one` (918 Hz), `drag_tree_amber_two` (1112 Hz), `drag_tree_amber_three` (1279 Hz), `drag_tree_green` (1979 Hz).

Play the rung that matches your game's state: heat level three plays `heat_level_three`. Measured from the shipped files: 25 moves from one rung to the next, 7 ladders each at least 8% brighter per rung (a higher spectral centroid, the Hz figures above) and 2 each at least 12% longer per rung (the seconds above); 0 failing. Those Hz figures are brightness, not pitch. The pitches, for comparison: the heat alert's tone starts at 470 Hz and rises 1.3x a level; the drag tree's ambers are pitched at 610, 720, 850 Hz and the green at 1340 Hz.

## The pass by grid

| car | close | far |
| --- | --- | --- |
| **an oncoming car** | `passby_oncoming_car_close` (1.67 s) | `passby_oncoming_car_far` (2.86 s) |
| **an overtaken car** | `passby_overtaken_car_close` (3.53 s) | `passby_overtaken_car_far` (5.15 s) |
| **a police cruiser, siren on** | `passby_police_cruiser_close` (2.34 s) | `passby_police_cruiser_far` (4.35 s) |

Each pass by is built from the geometry: the car's speed and how far from the line it passes set the Doppler shift and the swell, so a close pass bends harder and sooner than a far one. The cruiser's siren sweeps in pitch from 590 to 1080 Hz, 1.6 times a second, and bends with the car. Measured on the shipped files: 3 pairs between distances and 6 pairs between cars, 0 too close (at least 9% apart in brightness or 18% in length).

## 9 systems, every state

- **Nitro**: hit `nitro_engaged`, burning, looped `nitro_burning_loop`, running out of push `nitro_tail_off`
- **Launch control**: armed `launch_control_armed`, held on the limiter with pops, looped `two_step_launch_control_loop`, released off the line `launch_control_released`
- **A burnout**: started `burnout_start`, held, looped `burnout_loop`, stopped, the smoke hissing off `burnout_stop`
- **A drift**: kicked in `drift_start_01` / `drift_start_02`, held at mid angle, looped `drift_mid_angle_loop`, the grip coming back `drift_end_grip_back`
- **A flat tyre after the spikes**: over the spikes `spike_strip_hit`, the flat rolling, looped `flat_tyre_rolling_loop`, rolled to a stop `flat_tyre_rolled_to_a_stop`
- **The police search**: the search begins `search_mode_entered`, the search pulse, looped `search_mode_pulse_loop`, escaped `escaped_sting`
- **The police helicopter**: the spotlight on you `helicopter_spotlight_on`, overhead, looped `police_helicopter_overhead_loop`, peeling away `police_helicopter_peels_away`
- **The underglow**: switched on `underglow_switched_on`, humming, looped `underglow_hum_loop`, switched off `underglow_switched_off`
- **A dyno pull**: spooling up `dyno_pull_spool_up`, the pull at full load, looped `dyno_pull_loop`, cut `dyno_pull_cut`

Play the start, hold the loop for as long as the state lasts, then play the stop. No two states of one system sit within 9% in brightness and 18% in length of each other, and every loop flag is read out of the rendered file.

## Nothing here is music, and nobody speaks

The heat levels, the evade meter, the refill gauge, the chain counter and the drag tree are single alert tones and ticks, one pitch per rung, so a higher rung reads as more. The stings are effects, not phrases: escaped is a release of air, a rising sweep and one high ping; busted is a slam, a clank and the siren falling away; a takedown is a body hit and a sweep up; wrecked is a crash, glass, the engine dying and a falling tone. The horns are horns, sounding the pitches real horns sound together, and the siren is a sweep. There is no melody, no beat, no voice and no radio chatter anywhere in the pack.

## If you also own our other packs

- **Pit Lane (circuit racing)**: the 20 roles the two packs share (a nitro hit, a limiter held, a turbo letting go, exhaust pops, a tyre slide, locked tyres, gear changes, cars passing, start lights and the go, the finish line, a night street and a rain bed, a light knock and a wreck) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Precinct (police patrol)**: the 12 roles the two packs share (car horns, a siren burst, rising and running, a spike strip, a night car and a roadside bed, a dispatch tone, a light switched on and off and a small printer) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Garage (the car workshop)**: the 7 roles the two packs share (revs climbing, an engine held high, a part fitted, a small printer, two air hisses and a shop bed) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Slipstream (arcade racing; its kart kit)**: the 14 roles the two packs share (a boost and a big boost, a drift slide held and banked, a spike puncture, a horn, a countdown beep and the go, a spin out, a good start, streak ticks, a rank gained and a win) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).

That is 53 shared roles in all; the role figures ship in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those 4 packs and no file in this pack carries the samples of any of them.

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. No file sits 5 dB or more under the target; the quietest is `hydraulic_hop_high`, 2.4 dB under. The inner 80% of the pack sits inside **0.7 dB**.

**Anti repetition.** 11 declared variation sets (files ending `_01`, `_02`, ...): play a random take.

**Rooms.** Sounds made out on the street carry a short slap back off the buildings; the garage sounds sit in a small hard room; the drag strip is open, with a little slap off the stands; the switches inside the car are close. The loops, the ladders and the game feedback are dry so they sit on top of your mix wherever the car is.

**Engines.** **Godot 4**: import the `wav` folder for the 17 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 17 `_loop` files in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. The engines are firing models, one pulse per cylinder firing with an intake roar and a turbo's whistle, built with whole number cycles so the held states loop; the tyres are a friction model whose pitch follows the slip; the pass bys are computed from a car moving past a listener, so the Doppler shift and the swell come from speed and distance; the siren is a swept horn speaker; the helicopter is blade slap, a turbine and downwash; the panels, barriers, rims, pawls and springs are modal models struck by contacts of different hardness; the nitro purge and the hydraulic valves are jets of filtered noise. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art is AI generated; the store charts are drawn from the shipped files by that same AI written code.

## Honest limits

- These are **synthesised** sounds, not recordings of real cars, and not modelled on any make or model. There are no voices, no radio chatter and no music.
- This is the street racing game: nitro, drifts, traffic, the drag strip, the chase. It is not a full engine pack: there are no idle to redline RPM layers to drive a car's engine continuously.
- The measurements in `pack_proof.json` (1135 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, ladders and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Nightrun: Street Racing and Police Pursuit Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Nightrun by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
