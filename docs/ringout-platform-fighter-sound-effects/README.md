# Ringout: Platform Fighter Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Ringout: Platform Fighter Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/ringout-platform-fighter-sound-effects  
**Docs published:** 2026-12-26


---

# Ringout: Platform Fighter Sound Effects

**152 sound effects for platform fighters, in one arcade palette: the snap of a hit and the heat that builds on it, the streak of a launch through the air, the glassy shield bubble, stone and steel stage platforms, the far twinkle of a fighter sent off the top, plastic capsules, a wooden crate, an ash bat, a fused bomb and the hum of the power orb. The pack covers damage, launches, knockouts, the shield, movement, the charged attack, items, the stage, the match, menu cues and four stage beds. Nobody speaks: no voices, no announcer, no crowd and no music.**

- **Damage:** the same hit at four percent bands (0 to 50%, 50 to 100%, 100 to 150% and 150% and up), the heat on it sizzling longer as the percent climbs. Also a multi hit flurry landing and the shudder of a fighter frozen in a hit.
- **Launches:** six knockback rungs from a nudge to a kill power launch, a tumble spinning through the air (looped), a bounce off the stage wall and off the stage floor, a tech in place, a tech roll away, and a meteor spike downward.
- **Knockouts:** one for each way a fighter leaves the stage (off the side: a blast; off the top: a far twinkle; off the bottom: a fall away; into the screen: a smack on the glass), and a close call saved at the edge.
- **Shield:** raised, held (looped) and dropped; hit light, medium and heavy; the shield shrinking, broken, the daze after a break (looped), and a perfect shield flash.
- **Movement:** a ground jump, a midair jump, an air dodge, a fast fall whistle, a wavedash slide, a ledge grab, a getup, a roll and a ledge stolen, a drop through a platform, a landing on the stage and a recovery burst upward.
- **Charged attack:** the charge beginning, held (looped), released at three charge levels, and a charged attack that whiffs.
- **Items:** an item spawning, a capsule popped open, a crate smashed open, an item picked up and thrown, the bat swung and the home run hit, a bomb's fuse lit and its blast, food eaten to heal, invincibility picked up, glowing (looped) and wearing off, the power orb floating (looped), hit and shattered, and a power burst unleashed.
- **Stage:** a stage hazard's warning and its strike, a moving platform starting, travelling (looped) and stopping, and the stage transforming.
- **Match:** a stock lost, the last stock warning, the respawn platform arriving, hovering (looped) and leaving, sudden death beginning, the sudden death bombs falling, time up and the final hit that ends the match.
- **Menu cues:** single snaps and glints: a cursor tick, confirm, cancel, a fighter picked and the match start slam.
- **Stage beds:** a stage floating in the sky, a volcano stage over the lava, a factory stage on the conveyors and a space station stage, each an eight second loop.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Damage** (12)
- **Launches** (17)
- **Knockouts** (10)
- **Shield** (16)
- **Movement** (24)
- **Charged attack** (8)
- **Items** (30)
- **Stage** (9)
- **Match** (15)
- **Menu cues** (7)
- **Stage beds** (4)

12 of the files are seamless loops (`*_loop`): `tumble_spin_loop`, `shield_held_loop`, `shield_break_daze_loop`, `charged_attack_loop`, `invincibility_glow_loop`, `power_orb_floating_loop`, `moving_platform_travelling_loop`, `respawn_platform_hovering_loop`, `floating_stage_in_the_sky_bed_loop`, `volcano_stage_over_the_lava_bed_loop`, `factory_stage_on_the_conveyors_bed_loop`, `space_station_stage_bed_loop`.

## Whole moments, in order

Play these files one after another. Where a moment holds a start file and its loop, bring the loop in at the time **Crossfade them** gives below. The length is all of them end to end, with any loop counted once.

| moment | files | length |
| --- | --- | --- |
| A stock lost | `damage_hit_150_plus_percent_01`, `launch_rung_6_kill_power`, `knockout_off_the_side_blast_01`, `stock_lost_01`, `respawn_platform_arrives`, `respawn_platform_hovering_loop`, `respawn_platform_leaves` | 9.5 s |
| A shield broken | `shield_raised`, `shield_hit_light_01`, `shield_hit_medium_01`, `shield_hit_heavy_01`, `shield_shrinking_warning_01`, `shield_broken_01`, `shield_break_daze_loop` | 6.3 s |
| A ledge recovery | `launch_rung_3_medium`, `midair_jump_01`, `recovery_burst_upward_01`, `ledge_grab_01`, `ledge_getup_01` | 2.6 s |
| A charged attack | `charged_attack_begins_01`, `charged_attack_loop`, `charged_attack_level_3`, `launch_rung_5_severe`, `bounced_off_the_stage_wall_01` | 4.5 s |
| A home run | `capsule_popped_open_01`, `item_picked_up_01`, `bat_swung_01`, `home_run_hit_01`, `knockout_off_the_top_twinkle_01` | 4.4 s |
| Sudden death | `time_up_01`, `sudden_death_begins_01`, `sudden_death_bomb_falls_01`, `damage_hit_150_plus_percent_02`, `match_over_final_hit_01` | 10.5 s |

They are built to overlap, too: start each file a little before the one before it has rung out and the moment runs together.

## Four sets that grow in order

- **The same hit at four percent bands: the higher the damage already taken, the longer the heat sizzles on the hit.** `damage_hit_0_to_50_percent_01` to `damage_hit_0_to_50_percent_02` (0.14 s), `damage_hit_50_to_100_percent_01` to `damage_hit_50_to_100_percent_02` (0.28 s), `damage_hit_100_to_150_percent_01` to `damage_hit_100_to_150_percent_02` (0.54 s), `damage_hit_150_plus_percent_01` to `damage_hit_150_plus_percent_02` (0.94 s).
- **Six knockback rungs from a nudge to a kill power launch, each one streaking further through the air.** `launch_rung_1_nudge` (0.27 s), `launch_rung_2_light` (0.42 s), `launch_rung_3_medium` (0.62 s), `launch_rung_4_heavy` (0.91 s), `launch_rung_5_severe` (1.31 s), `launch_rung_6_kill_power` (1.86 s).
- **The shield bubble struck light, medium and heavy, the harder hit ringing longer.** `shield_hit_light_01` to `shield_hit_light_02` (0.26 s), `shield_hit_medium_01` to `shield_hit_medium_02` (0.50 s), `shield_hit_heavy_01` to `shield_hit_heavy_02` (0.90 s).
- **The charged attack let go at three charge levels, the fuller charge releasing a longer, heavier swing.** `charged_attack_level_1` (0.39 s), `charged_attack_level_2` (0.65 s), `charged_attack_level_3` (1.08 s).

Measured from the shipped files: 12 steps from one file to the next; 0 failing. All four sets grow in length: each step carries further, so each rung runs longer than the one before. Each step in length is at least 12%. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 0.38 dB apart (the widest is the damage heat set). Turn the small ones down and the big ones up in your own mixer.

## Picking the rung

Each set maps onto a number your game already keeps. **Damage:** pick the band from the percent the fighter already carries when the hit lands: `damage_hit_0_to_50_percent` for 0 to 50%, `damage_hit_50_to_100_percent` for 50 to 100%, `damage_hit_100_to_150_percent` for 100 to 150% and `damage_hit_150_plus_percent` for 150% and up. **Launches:** pick the rung from the knockback, from a nudge to a kill power launch: `launch_rung_1_nudge`, `launch_rung_2_light`, `launch_rung_3_medium`, `launch_rung_4_heavy`, `launch_rung_5_severe` and `launch_rung_6_kill_power`. **Shield hits:** pick by the strength of the attack that strikes the shield: `shield_hit_light`, `shield_hit_medium` and `shield_hit_heavy`. **The charged attack:** pick by how long the charge was held: `charged_attack_level_1`, `charged_attack_level_2` and `charged_attack_level_3`.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch or one sweep, never a tune, and the figure given is the pitch it is built on (a few carry a quieter tone beside it). The heat sweeps: its figure is where the sweep starts, it ends a quarter higher, so a measurement over the whole sweep reads above the figure:

| sound | file | pitch |
| --- | --- | --- |
| the heat glint on a 0 to 50% hit, take 01: the pitch it starts its rise from (it glides a quarter higher) | `damage_hit_0_to_50_percent_01` | 880 Hz |
| the far twinkle off the top: every take (the two takes are under 1 Hz apart) | `knockout_off_the_top_twinkle_01` | 2637 Hz |
| the shield bubble: the glassy ring when it is raised | `shield_raised` | 392 Hz |
| the power orb: the hum it floats on | `power_orb_floating_loop` | 98 Hz |
| invincibility: the shimmer it glows with | `invincibility_glow_loop` | 523 Hz |
| the respawn platform: the hum it hovers on | `respawn_platform_hovering_loop` | 147 Hz |
| the stage hazard warning: one buzzing pitch, pulsed, every take (the two takes are under 1 Hz apart) | `stage_hazard_warning_01` | 220 Hz |
| the menu confirm | `menu_pick_confirm` | 1760 Hz |

Nine loops hold a steady hum or tone under their noise: the power orb floating (`power_orb_floating_loop`, 98 Hz), the respawn platform hovering (`respawn_platform_hovering_loop`, 147 Hz), invincibility glowing (`invincibility_glow_loop`, 523 Hz), the shield held (`shield_held_loop`, 392 Hz), the charge held (`charged_attack_loop`, 110 Hz), the shield break daze (`shield_break_daze_loop`, 140 Hz), the moving platform travelling (`moving_platform_travelling_loop`, 60 Hz), the factory stage (`factory_stage_on_the_conveyors_bed_loop`, 50 Hz) and the space station stage (`space_station_stage_bed_loop`, 55 Hz).

The menu cursor changes from take to take (2200 to 2420 Hz across its three takes), so a random take never repeats one note exactly.

## Five systems, every state

- **The shield**: raised `shield_raised`, held, looped `shield_held_loop`, dropped `shield_dropped`
- **Invincibility**: picked up `invincibility_picked_up`, glowing, looped `invincibility_glow_loop`, wearing off `invincibility_wears_off`
- **A moving platform**: starting to move `moving_platform_starts`, travelling, looped `moving_platform_travelling_loop`, stopping `moving_platform_stops`
- **The respawn platform**: arriving `respawn_platform_arrives`, hovering, looped `respawn_platform_hovering_loop`, leaving `respawn_platform_leaves`
- **The knockout, by where the fighter leaves**: off the side: a blast `knockout_off_the_side_blast_01` / `knockout_off_the_side_blast_02`, off the top: a far twinkle `knockout_off_the_top_twinkle_01` / `knockout_off_the_top_twinkle_02`, off the bottom: a fall away `knockout_off_the_bottom_fall_away_01` / `knockout_off_the_bottom_fall_away_02`, into the screen: a smack on the glass `knockout_into_the_screen_01` / `knockout_into_the_screen_02`

**Crossfade them.** A start file runs on after the thing is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The exception is `shield_raised`: it is one action that is over before its loop begins, so start the loop as it ends, at the time given. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `shield_raised` | `shield_held_loop` | 0.5 s, as it ends |
| `invincibility_picked_up` | `invincibility_glow_loop` | 0.5 s |
| `moving_platform_starts` | `moving_platform_travelling_loop` | 1.0 s |
| `respawn_platform_arrives` | `respawn_platform_hovering_loop` | 1.0 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. Each ending opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.3 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the ending begins. The knockout has no loop: each of its four states plays once, whole, one for each way a fighter leaves the stage.

Inside each system, any two of its states differ by at least 9% in brightness or 18% in length, a start and an ending against their own loop included (18 pairs, system by system). Files of two different systems were not compared. One of the 18 pairs is apart on length alone, under 9% apart in brightness. We read the loop points back from the finished files.

## When the moment lands

These files move before they land, so start them early. The time is from the start of the file to the moment, measured from the shipped files.

| file | lands at |
| --- | --- |
| `charged_attack_level_1` | 0.05 s |
| `charged_attack_level_2` | 0.09 s |
| `charged_attack_level_3` | 0.15 s |
| `moving_platform_stops` | 0.80 s * |
| `shield_raised` | 0.13 s |

These land late too, every take:

| file | the moment | after |
| --- | --- | --- |
| `close_call_saved_at_the_edge_` | the catch at the edge | 0.74 to 0.90 s * |
| `charged_attack_whiffed_` | the swing at its fastest | 0.08 to 0.10 s |
| `knockout_off_the_top_twinkle_` | the far twinkle | 0.76 to 0.92 s |
| `home_run_hit_` | the bat meeting the fighter | 0.21 to 0.22 s |
| `power_burst_unleashed_` | the burst after the charge | 0.80 to 0.97 s |
| `sudden_death_bomb_falls_` | the bomb landing | 0.74 to 0.90 s |
| `bounced_off_the_stage_wall_` | the fighter meeting the wall | 0.12 to 0.14 s |
| `ledge_getup_` | the foot planting on the stage | 0.32 to 0.39 s |
| `ledge_roll_` | the fighter landing at the end of the roll | 0.54 to 0.65 s * |
| `bat_swung_` | the swing at its fastest | 0.09 to 0.11 s |
| `stage_transforms_` | the new stage settling | 1.85 to 2.19 s * |

A star means something earlier in the file is about as loud, so go by the time and not by the loudest moment.

Other files are not timed here.

## What some files carry

These hold more than their name says, so that you do not double a sound of your own:

- `multi_hit_flurry_lands_01` / `multi_hit_flurry_lands_02`: five quick hits in a row, landing as one flurry.
- `stage_hazard_warning_01` / `stage_hazard_warning_02`: three pulses of one buzzing pitch. The strike itself is `stage_hazard_strikes_01` / `stage_hazard_strikes_02`.
- `home_run_hit_01` / `home_run_hit_02`: the crack of the ash bat, then the fighter streaking away.
- `knockout_off_the_top_twinkle_01` / `knockout_off_the_top_twinkle_02`: the fighter streaking away upward, then the far twinkle at one pitch.

The loops repeat, so anything in them comes round again: play a stage bed under the match and let your own sounds carry the action.

## Nobody speaks, and there is no music

There are no voices: no announcer, no fighters' cries, no crowd. That is deliberate, so that you can add your own. Every pitched cue is one pitch or one sweep, never a tune (the heat on a hit rises a quarter as it sizzles): the far twinkle, the shield's ring and the power orb's hum each hold one note, and the menu cues are single snaps and glints. There is no music: put your own over the stage beds.

## If you also own our other packs

Ringout is the platform fighter layer beside Haymaker, our pack for a traditional fighter: hits by strength to body and face, guard, parry, throws, the super and the KO. It leaves out its hits graded by strength to body and face, the grab throws, projectiles, the combo counter and the round bell. Some jobs are in both packs. We measured sixteen of them (a jump off the ground, a jump in the air, a landing, a tech roll, a bounce off a wall, a bounce off the floor, a recovery in the air, a perfect block, a defence broken, a heavy hit landing, a launching hit, the knockout, time running out, a menu confirm, a move charging, held and dazed, held), and each pair of files doing the same job came out apart (below), so the two packs sit side by side.

We compared 29 pairs of files with three of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Haymaker (fighting game sound effects)**, 16 comparisons: a jump off the ground, a jump in the air, a landing, a tech roll, a bounce off a wall, a bounce off the floor, a recovery in the air, a perfect block, a defence broken, a heavy hit landing, a launching hit, the knockout, time running out, a menu confirm, a move charging, held and dazed, held.
- **Brawl (street beat em up sound effects)**, 8 comparisons: a bat swung, a bat landing on a fighter, an item picked up, food eaten, a crate smashed open, an item thrown, a blast and getting up.
- **Ringside (boxing and cage fighting sound effects)**, 5 comparisons: a body hit, a fall to the floor, a swing that misses, a blocked hit and thrown into the edge of the ring.

That is 29 comparisons over 27 different sounds of this pack. It is not a comparison with everything we sell: other packs of ours have hits, whooshes and impacts that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs, and no file in this pack carries the samples of any of them. Haymaker, Brawl and Ringside have their own pages on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, -20 dB RMS, with its peak held at or under -1.5 dBFS; 145 of the 152 files land within 2 dB of it. 1 file sits 5 dB or more under the target: `invincibility_wears_off`, 5.4 dB under. It is a stop turned down on purpose, so that it opens at the level of the loop it follows and winds down from there (see "Crossfade them" above). The inner 80% of the pack sits inside **1.14 dB**.

**Anti repetition.** 59 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. A number inside a name (`launch_rung_3_medium`, `charged_attack_level_2`, the percent band of `damage_hit_50_to_100_percent`) is a step in an ordered set, not a take.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 27 files (from seventeen sounds) lose the most there: `sudden_death_begins` (both takes), `landing_on_the_stage` (both takes), `moving_platform_stops`, `bounced_off_the_stage_floor` (both takes), `moving_platform_starts`, `match_over_final_hit` (both takes), `respawn_platform_hovering_loop`, `match_start_slam`, `charged_attack_begins` (both takes), `respawn_platform_arrives`, `bounced_off_the_stage_wall` (both takes), `last_stock_warning` (both takes), `time_up` (both takes), `respawn_platform_leaves`, `stage_hazard_warning` (both takes), `stage_transforms` (both takes), `power_orb_floating_loop`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** Every one shot carries the arena, quietly, so the match is heard in one place, except these, which are dry: the menu cues, the rungs of the four sets above (so each rung's length is its own and never the room's tail), and three match cues (a stock lost, the last stock warning and time up). The loops carry rooms too: `tumble_spin_loop`, `shield_held_loop`, `shield_break_daze_loop`, `charged_attack_loop`, `invincibility_glow_loop`, `power_orb_floating_loop` and `respawn_platform_hovering_loop` take no room at all (dry); `moving_platform_travelling_loop`, `floating_stage_in_the_sky_bed_loop` and `volcano_stage_over_the_lava_bed_loop` take an open air space; `factory_stage_on_the_conveyors_bed_loop` and `space_station_stage_bed_loop` take a big indoor hall.

**Engines.** **Godot 4**: import the `wav` folder for the 12 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 12 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so a loop started as a BGS stops the stage bed that was playing: keep the bed as the BGS and play the other loops through a plugin that plays more than one loop, or let one of them take the BGS while no bed runs. The stock Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. RPG Maker MV plays `.m4a` instead of `.ogg` on phones and tablets, and this pack ships no `.m4a`, so convert the files for a mobile MV build. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each material is its own struck body with its own partials: stage stone, steel platforms, glass, plastic capsules, wood, the ash bat and the power orb's shell. Air, streaks, blasts and the stages' hum are shaped noise and tones. Each loop is built so that its end runs straight on into its start, so it wraps without a seam or a change of level. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture was made by an AI image model, and its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. They are inspired by platform fighters in general and name no game, company, character or stage of any game.
- Not in the pack: voices of any kind (no announcer, no fighters' cries, no crowd), music of any kind, footsteps as files of their own, and from our Haymaker: its hits graded by strength to body and face, the grab throws, projectiles, the combo counter and the round bell.
- There are no dry versions of the placed files: each one shot outside the dry ones named under **Places** keeps the arena. Every file is mono, the four stage beds included.
- The stage beds are eight seconds long and mono, and they repeat. For a long match on one stage, play the bed under an ambience of your own, or let it rest between rounds.
- The measurements in `pack_proof.json` (1390 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and systems above. They are not a judgement that the pack sounds good, and nobody has listened to it for this document. Listen to the free demo before you buy.

---

*Ringout: Platform Fighter Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Ringout by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
