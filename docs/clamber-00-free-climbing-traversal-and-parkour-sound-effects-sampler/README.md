# Clamber 00: Free Climbing, Traversal and Parkour Sound Effects Sampler — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Clamber 00: Free Climbing, Traversal and Parkour Sound Effects Sampler  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/clamber-00-free-climbing-traversal-and-parkour-sound-effects-sampler  
**Docs published:** 2026-12-09


---

# Clamber 00: Free Climbing, Traversal and Parkour Sound Effects Sampler

**48 free climbing, grappling hook, zipline, glider and parkour sound effects: a demo cut of the seven Clamber packs, in WAV and OGG, with 9 seamless loops. Free for commercial games, no credit required.**

Works in Godot 4, Unity, Unreal, GameMaker, RPG Maker MV and MZ, and on the web: every file is a plain `.wav` (16 bit,
44.1 kHz, mono) and `.ogg`. The full terms are in `LICENSE.txt`.

---

## What this is

Clamber is a line of movement sound effects for climbing, traversal and parkour games, on three paid pages: **Clamber**
(climbing: grab, climb, shimmy, slip and let go on twelve holds at three weights), **Clamber Traversal** (three packs: the grappling hook, the zipline with rope swing and
rappel, and the glider and wingsuit) and **Clamber Parkour** (three packs: vaults and wall runs, slides rolls and landings,
and rails bars and rooftops). Every pack in the line shares one loudness target and carries sounds at the same three body
weights, light, medium and heavy. This free download is a small demo cut of all seven packs, so you can hear the line in your
own game before buying.

That is 12 of the 660 sounds in Clamber; 6 of the 110 sounds in Clamber Traversal: Grappling Hook; 6 of the 109 sounds in Clamber Traversal: Zipline, Rope Swing and Rappel; 6 of the 106 sounds in Clamber Traversal: Glider and Wingsuit; 6 of the 105 sounds in Clamber Parkour: Vaults and Wall Runs; 6 of the 111 sounds in Clamber Parkour: Slides, Rolls and Landings; 6 of the 106 sounds in Clamber Parkour: Rails, Bars and Rooftops.
It is not a set to ship a whole game on: no ladder, mechanism, grid or variation set is complete here. The paid packs hold
1307 sounds between them.

Every file here is the same file as the paid file named beside it, byte for byte, at the same sample rate, length and loudness,
and every one of them is also in that page's own free demo. Nothing is watermarked, shortened or lowered in quality.
`sampler_proof.json` lists the sha256 of every file and the pack it came from.

| paid page | packs | sounds here | sounds on the page | price | page |
| --- | --- | --- | --- | --- | --- |
| Clamber | Clamber | 12 | 660 | $9.99 | https://csaf.itch.io/clamber-climbing-sound-effects |
| Clamber Traversal | Grappling Hook; Zipline, Rope Swing and Rappel; Glider and Wingsuit | 18 | 325 | $14.99 | https://csaf.itch.io/clamber-traversal |
| Clamber Parkour | Vaults and Wall Runs; Slides, Rolls and Landings; Rails, Bars and Rooftops | 18 | 322 | $14.99 | https://csaf.itch.io/clamber-parkour-sound-effects |

Every Clamber pack is also inside the Core Systems Asset Factory Sound Library (https://csaf.itch.io/sound-library), one
page that holds every sound effects pack of ours plus every new one.

## File names

The seven paid packs live in separate folders, so in this one folder every file is **`<pack prefix>_<paid file name>`**:
strip the prefix and you have the name the paid pack uses. `grapple_fire_light_01.wav` is `GrapplingHook/wav/fire_light_01.wav` in
Clamber Traversal; `clamber_climb_rope_loop.wav` is `wav/climb_rope_loop.wav` in Clamber. Prefixes: `clamber_` (Clamber), `grapple_` (Clamber Traversal: Grappling Hook), `zipline_` (Clamber Traversal: Zipline, Rope Swing and Rappel), `glider_` (Clamber Traversal: Glider and Wingsuit), `vaults_` (Clamber Parkour: Vaults and Wall Runs), `slides_` (Clamber Parkour: Slides, Rolls and Landings) and `rails_` (Clamber Parkour: Rails, Bars and Rooftops).

## Licence, the short version

**Royalty free. Commercial use. No attribution required.** Use these sounds in any number of commercial and non commercial
games, on any platform, forever, and modify them freely. You may not resell or redistribute the sounds themselves as a sound
library or asset pack. If you would like to credit them anyway, this line is enough:

```
Sound effects: "Clamber 00: Free Climbing, Traversal and Parkour Sound Effects Sampler" by Core Systems Asset Factory
```

## What is in the download

### Clamber: 12 of 660 sounds (1.8%)

The paid pack covers grab, climb, shimmy, slip and let go on twelve holds at three weights.

From the paid page **Clamber** ($9.99, https://csaf.itch.io/clamber-climbing-sound-effects). File prefix here: `clamber_`.

In this download: 1 of the 3 rungs of its `rope_grab` ladder, 1 of the 3 rungs of its `rope_up` ladder, 1 of the 3 rungs of its `vine_up` ladder, 1 of the 3 rungs of its `woodladder_up` ladder, 1 of the 3 rungs of its `woodladder_slip` ladder, 2 of the 3 rungs of its `rock_up` ladder, 1 of the 3 rungs of its `brick_grab` ladder, 1 of the 3 rungs of its `chain_grab` ladder and 1 of the 3 rungs of its `ice_grab` ladder; 1 of the 72 cells of its `weight_light` grid, 8 of the 72 cells of its `weight_medium` grid and 1 of the 72 cells of its `weight_heavy` grid; 2 of its 12 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `clamber_climb_rope_grab_medium_01` | `wav/climb_rope_grab_medium_01.wav` | Climbing: Rope, climb rope grab medium | 0.195 |  |
| `clamber_climb_rope_up_medium_01` | `wav/climb_rope_up_medium_01.wav` | Climbing: Rope, climb rope up medium | 0.445 |  |
| `clamber_climb_rope_loop` | `wav/climb_rope_loop.wav` | Climbing loops, climb rope (loop) | 4.000 | yes |
| `clamber_climb_woodladder_up_medium_01` | `wav/climb_woodladder_up_medium_01.wav` | Climbing: Wooden ladder, climb woodladder up medium | 0.630 |  |
| `clamber_climb_woodladder_slip_medium_01` | `wav/climb_woodladder_slip_medium_01.wav` | Climbing: Wooden ladder, climb woodladder slip medium | 0.756 |  |
| `clamber_climb_rock_up_light_01` | `wav/climb_rock_up_light_01.wav` | Climbing: Rock face, climb rock up light | 0.410 |  |
| `clamber_climb_rock_up_heavy_01` | `wav/climb_rock_up_heavy_01.wav` | Climbing: Rock face, climb rock up heavy | 0.505 |  |
| `clamber_climb_metalladder_loop` | `wav/climb_metalladder_loop.wav` | Climbing loops, climb metalladder (loop) | 4.000 | yes |
| `clamber_climb_chain_grab_medium_01` | `wav/climb_chain_grab_medium_01.wav` | Climbing: Chain, climb chain grab medium | 0.304 |  |
| `clamber_climb_ice_grab_medium_01` | `wav/climb_ice_grab_medium_01.wav` | Climbing: Ice wall, climb ice grab medium | 0.154 |  |
| `clamber_climb_brick_grab_medium_01` | `wav/climb_brick_grab_medium_01.wav` | Climbing: Brick ledge, climb brick grab medium | 0.096 |  |
| `clamber_climb_vine_up_medium_01` | `wav/climb_vine_up_medium_01.wav` | Climbing: Vine, climb vine up medium | 0.545 |  |

What the paid pack adds: every rung of its 72 ladders, every take of its 216 variation sets and all 12 loops: 660 sounds in all. Its page also carries a larger free demo (38 sounds of this pack).

### Clamber Traversal: Grappling Hook: 6 of 110 sounds (5.5%)

The paid pack covers load, fire, flight, attach, reel and retract.

From the paid page **Clamber Traversal** ($14.99, https://csaf.itch.io/clamber-traversal), folder `GrapplingHook`. File prefix here: `grapple_`.

In this download: 1 of the 3 rungs of its `fire` ladder, 1 of the 3 rungs of its `flight` ladder, 1 of the 3 rungs of its `reel` ladder and 1 of the 3 rungs of its `attach_bark` ladder; 1 of the 3 states of its `loading` mechanism and 1 of the 3 states of its `retracting` mechanism; 1 of the 18 cells of its `surface_by_weight` grid; 2 of its 8 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `grapple_launcher_load_01` | `GrapplingHook/wav/launcher_load_01.wav` | Launcher, launcher load | 0.362 |  |
| `grapple_fire_light_01` | `GrapplingHook/wav/fire_light_01.wav` | Launcher, fire light | 0.516 |  |
| `grapple_line_flight_light_loop` | `GrapplingHook/wav/line_flight_light_loop.wav` | Line in flight, line flight light (loop) | 4.000 | yes |
| `grapple_attach_bark_light_01` | `GrapplingHook/wav/attach_bark_light_01.wav` | Hook attach, attach bark light | 0.394 |  |
| `grapple_reel_slow_loop` | `GrapplingHook/wav/reel_slow_loop.wav` | Reel, reel slow (loop) | 4.000 | yes |
| `grapple_retract_start` | `GrapplingHook/wav/retract_start.wav` | Retract, retract start | 0.299 |  |

What the paid pack adds: every rung of its 11 ladders, every state of its 3 mechanisms, every take of its 45 variation sets and all 8 loops: 110 sounds in all. Its page also carries a larger free demo (11 sounds of this pack).

### Clamber Traversal: Zipline, Rope Swing and Rappel: 6 of 109 sounds (5.5%)

The paid pack covers clip in, ride, brake, rope grab and rappel.

From the paid page **Clamber Traversal** ($14.99, https://csaf.itch.io/clamber-traversal), folder `ZiplineRopeRappel`. File prefix here: `zipline_`.

In this download: 2 of the 3 rungs of its `ride` ladder and 1 of the 3 rungs of its `descent` ladder; 2 of the 4 states of its `trolley` mechanism and 1 of the 3 states of its `ropeswing` mechanism; 1 of the 9 cells of its `brake_by_speed_and_weight` grid; 3 of its 10 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `zipline_zip_clip_in_01` | `ZiplineRopeRappel/wav/zip_clip_in_01.wav` | Zipline trolley, zip clip in | 0.875 |  |
| `zipline_zip_ride_slow_loop` | `ZiplineRopeRappel/wav/zip_ride_slow_loop.wav` | Zipline ride, zip ride slow (loop) | 4.000 | yes |
| `zipline_zip_ride_cruise_loop` | `ZiplineRopeRappel/wav/zip_ride_cruise_loop.wav` | Zipline ride, zip ride cruise (loop) | 4.000 | yes |
| `zipline_zip_brake_slow_light_01` | `ZiplineRopeRappel/wav/zip_brake_slow_light_01.wav` | Zipline brakes, zip brake slow light | 1.274 |  |
| `zipline_rope_grab_01` | `ZiplineRopeRappel/wav/rope_grab_01.wav` | Rope, rope grab | 0.206 |  |
| `zipline_rappel_descent_slow_loop` | `ZiplineRopeRappel/wav/rappel_descent_slow_loop.wav` | Rappel descent, rappel descent slow (loop) | 4.000 | yes |

What the paid pack adds: every rung of its 5 ladders, every state of its 4 mechanisms, every take of its 35 variation sets and all 10 loops: 109 sounds in all. Its page also carries a larger free demo (10 sounds of this pack).

### Clamber Traversal: Glider and Wingsuit: 6 of 106 sounds (5.7%)

The paid pack covers buckle, deploy, glide, bank, updraft and flare to land.

From the paid page **Clamber Traversal** ($14.99, https://csaf.itch.io/clamber-traversal), folder `GliderWingsuit`. File prefix here: `glider_`.

In this download: 1 of the 4 rungs of its `wind_glider` ladder; 1 of the 9 cells of its `rig_by_weight` grid; 1 of its 16 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `glider_harness_buckle_01` | `GliderWingsuit/wav/harness_buckle_01.wav` | Harness and lines, harness buckle | 0.169 |  |
| `glider_deploy_glider_light_01` | `GliderWingsuit/wav/deploy_glider_light_01.wav` | Deploy by weight, deploy glider light | 1.242 |  |
| `glider_glide_glider_slow_loop` | `GliderWingsuit/wav/glide_glider_slow_loop.wav` | Wind by speed, glide glider slow (loop) | 4.000 | yes |
| `glider_bank_glider_gentle_01` | `GliderWingsuit/wav/bank_glider_gentle_01.wav` | Banks, bank glider gentle | 1.190 |  |
| `glider_updraft_glider_01` | `GliderWingsuit/wav/updraft_glider_01.wav` | Updrafts and sink, updraft glider | 1.263 |  |
| `glider_flare_land_glider_01` | `GliderWingsuit/wav/flare_land_glider_01.wav` | Flare landings, flare land glider | 0.854 |  |

What the paid pack adds: every rung of its 6 ladders, every state of its 3 mechanisms, every take of its 36 variation sets and all 16 loops: 106 sounds in all. Its page also carries a larger free demo (10 sounds of this pack).

### Clamber Parkour: Vaults and Wall Runs: 6 of 105 sounds (5.7%)

The paid pack covers vault, wall run, kick off and wall jump.

From the paid page **Clamber Parkour** ($14.99, https://csaf.itch.io/clamber-parkour-sound-effects), folder `VaultsWallRuns`. File prefix here: `vaults_`.

In this download: 1 of the 3 rungs of its `wall_jump` ladder; 2 of the 3 states of its `wall_run_brick` mechanism; 1 of the 20 cells of its `vault_by_obstacle` grid; 1 of its 6 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `vaults_vault_speed_brick_01` | `VaultsWallRuns/wav/vault_speed_brick_01.wav` | Vaults over four obstacles, vault speed brick | 0.724 |  |
| `vaults_wall_run_brick_step_on_01` | `VaultsWallRuns/wav/wall_run_brick_step_on_01.wav` | Wall run on brick, wall run brick step on | 0.951 |  |
| `vaults_wall_run_brick_run_loop` | `VaultsWallRuns/wav/wall_run_brick_run_loop.wav` | Wall run on brick, wall run brick run (loop) | 2.000 | yes |
| `vaults_wall_jump_light` | `VaultsWallRuns/wav/wall_jump_light.wav` | Moves at three weights, wall jump light | 0.985 |  |
| `vaults_wall_tap_01` | `VaultsWallRuns/wav/wall_tap_01.wav` | Wall moves, wall tap | 0.339 |  |
| `vaults_hoodie_whoosh_01` | `VaultsWallRuns/wav/hoodie_whoosh_01.wav` | Cloth, trainers and chalk, hoodie whoosh | 0.619 |  |

What the paid pack adds: every rung of its 4 ladders, every state of its 2 mechanisms, every take of its 42 variation sets and all 6 loops: 105 sounds in all. Its page also carries a larger free demo (10 sounds of this pack).

### Clamber Parkour: Slides, Rolls and Landings: 6 of 111 sounds (5.4%)

The paid pack covers land, roll out, slide and tumble.

From the paid page **Clamber Parkour** ($14.99, https://csaf.itch.io/clamber-parkour-sound-effects), folder `SlidesRollsLandings`. File prefix here: `slides_`.

In this download: 1 of the 3 rungs of its `hero_landing` ladder; 1 of the 3 states of its `slide_concrete` mechanism; 1 of the 12 cells of its `land_by_height` grid; 0 of its 6 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `slides_hero_landing_light` | `SlidesRollsLandings/wav/hero_landing_light.wav` | The hero landing, light to heavy, hero landing light | 0.575 |  |
| `slides_land_precision_light_01` | `SlidesRollsLandings/wav/land_precision_light_01.wav` | Landings, by height and weight, land precision light | 0.329 |  |
| `slides_safety_roll_concrete_01` | `SlidesRollsLandings/wav/safety_roll_concrete_01.wav` | Rolls, safety roll concrete | 0.763 |  |
| `slides_slide_concrete_start_01` | `SlidesRollsLandings/wav/slide_concrete_start_01.wav` | Sliding on concrete, slide concrete start | 0.705 |  |
| `slides_knee_slide_01` | `SlidesRollsLandings/wav/knee_slide_01.wav` | Slide moves, knee slide | 0.940 |  |
| `slides_crash_tumble_01` | `SlidesRollsLandings/wav/crash_tumble_01.wav` | Falls and recoveries, crash tumble | 1.200 |  |

What the paid pack adds: every rung of its 2 ladders, every state of its 4 mechanisms, every take of its 47 variation sets and all 6 loops: 111 sounds in all. Its page also carries a larger free demo (11 sounds of this pack).

### Clamber Parkour: Rails, Bars and Rooftops: 6 of 106 sounds (5.7%)

The paid pack covers rail land, balance, bar swing, lache and roof gap.

From the paid page **Clamber Parkour** ($14.99, https://csaf.itch.io/clamber-parkour-sound-effects), folder `RailsBarsRooftops`. File prefix here: `rails_`.

In this download: 1 of the 3 rungs of its `rail_land` ladder and 1 of the 4 rungs of its `roof_gap` ladder; 1 of the 3 states of its `rail_balance` mechanism and 1 of the 3 states of its `bar_swing` mechanism; 0 of its 10 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `rails_rail_land_light` | `RailsBarsRooftops/wav/rail_land_light.wav` | Rail landings, light to heavy, rail land light | 0.756 |  |
| `rails_rail_balance_step_on_01` | `RailsBarsRooftops/wav/rail_balance_step_on_01.wav` | The rail balance, rail balance step on | 1.045 |  |
| `rails_bar_swing_catch_01` | `RailsBarsRooftops/wav/bar_swing_catch_01.wav` | The bar swing, bar swing catch | 1.157 |  |
| `rails_lache_01` | `RailsBarsRooftops/wav/lache_01.wav` | Bars and scaffolding, lache | 1.389 |  |
| `rails_roof_gap_short` | `RailsBarsRooftops/wav/roof_gap_short.wav` | Roof gaps, short to huge, roof gap short | 0.624 |  |
| `rails_skylight_crack_01` | `RailsBarsRooftops/wav/skylight_crack_01.wav` | The roof, skylight crack | 0.864 |  |

What the paid pack adds: every rung of its 2 ladders, every state of its 5 mechanisms, every take of its 42 variation sets and all 10 loops: 106 sounds in all. Its page also carries a larger free demo (10 sounds of this pack).

## The loops

9 files loop: `clamber_climb_rope_loop`, `clamber_climb_metalladder_loop`, `grapple_line_flight_light_loop`, `grapple_reel_slow_loop`, `zipline_zip_ride_slow_loop`, `zipline_zip_ride_cruise_loop`, `zipline_rappel_descent_slow_loop`, `glider_glide_glider_slow_loop` and `vaults_wall_run_brick_run_loop`. Loop points are written into every one of them: a `smpl`
chunk in the `.wav` and `LOOPSTART` / `LOOPLENGTH` tags in the `.ogg`, and in every one the loop region is the **whole file**,
so ticking *Loop* in any engine is seamless. Only `_loop` files carry loop points.

## Using it

**Gain.** Every file is normalised to the same loudness target and the inner 80% of the download sits inside
**2.21 dB**, so the seven packs sit at one level side by side.

**Takes.** Ids ending `_01` are the first take of a variation set (34 sets here, one take each); the other takes are in
the paid packs under `_02`, `_03` and on, so a game wired for `_01` takes the rest without renaming a file.

**Unity**: drop the `ogg` folder into `Assets/`. Tick *Loop* on the AudioSource for the `_loop` files (the loop is the whole clip).

**Unreal**: import the `wav` folder. Tick *Looping* on the `_loop` Sound Waves.

**Godot 4**: import the `wav` folder for the 9 `_loop` files; Godot reads their `smpl` loop points on import with
default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and
Reimport. The one-shots import as one-shots in both formats.

**GameMaker**: import the `ogg` folder as sounds. Play the `_loop` files with `audio_play_sound(snd, priority, true)`.

**RPG Maker MV / MZ**: use the `ogg` files (one-shots in `audio/se`, loops in `audio/bgs`). The loop tags in the `_loop` files
are the ones the engine reads, so the loops loop correctly as BGS.

**Web / HTML5**: use the `ogg` files; for loops set `loop = true` on the audio element or buffer source.

## How it was made

Everything is synthesised from code: no recordings, no third-party samples, no library clips, and nothing musical: every cue
is a sound, never a jingle. There is no upstream rights holder behind these sounds and no third party who could content-ID
claim them against your project.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds
themselves are self-contained procedural synthesis (oscillators, filters, resonators, noise and envelopes evaluated in code)
and no generative audio model was used at any point. The cover art and store graphics are AI-generated.

## Honest limits

- The measurements in `pack_proof.json` (449 checks) are **signal** measurements: no clipping, no silence, edges
  trimmed, loop seams continuous, one loudness band. They are not a judgement that the sounds are good. That is what this
  free download is for: listen to them in your game.
- No game, gear maker or brand is named or imitated, and no claim is made that any sound matches a real recording of a climber.
- This is a demo cut: 48 sounds, 96 ms to 4.00 s each, 61 seconds of audio in all.

---

*Clamber 00: Free Climbing, Traversal and Parkour Sound Effects Sampler* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
