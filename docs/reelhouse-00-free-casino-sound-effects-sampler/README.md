# Reelhouse 00: Free Casino Sound Effects Sampler — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Reelhouse 00: Free Casino Sound Effects Sampler  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/reelhouse-00-free-casino-sound-effects-sampler  
**Docs published:** 2026-11-30


---

# Reelhouse 00: Free Casino Sound Effects Sampler

**46 free casino sound effects for slot machine, pachislot, roulette, dice and card table games: a demo cut of the seven Reelhouse packs, in WAV and OGG, with 6 seamless loops. Free for commercial games, no credit required.**

Works in Godot 4, Unity, Unreal, GameMaker, RPG Maker MV and MZ, and on the web: every file is a plain `.wav` (16 bit,
44.1 kHz, mono) and `.ogg`. The full terms are in `LICENSE.txt`.

---

## What this is

Reelhouse is a line of casino sound effects on three paid pages: **Reelhouse** (one electromechanical slot cabinet),
**Reelhouse Floor** (three more cabinets: a mechanical one armed bandit, a video slot and a pachislot) and **Reelhouse Tables**
(a roulette wheel, a craps and dice table, and chips and cards on the felt). This free download is a small demo cut of all
seven packs, so you can hear the line in your own game before buying: an electromechanical slot cabinet, a mechanical one armed bandit, a video slot, a pachislot cabinet, a roulette wheel, a craps and dice table and chips and cards on the felt.

The four slot cabinets share one set of file names in the paid packs, so the same cue (a reel start, the first reel stop, a
near miss) is here from each cabinet: you can hear how each machine answers the same action.

That is 11 of the 126 sounds in Reelhouse, 6 of the 103 sounds in Reelhouse Floor: Cast Iron, 6 of the 114 sounds in Reelhouse Floor: Video Reels, 6 of the 103 sounds in Reelhouse Floor: Three Stop, 6 of the 105 sounds in Reelhouse Tables: The Wheel, 6 of the 117 sounds in Reelhouse Tables: The Dice and 5 of the 105 sounds in Reelhouse Tables: The Felt.
It is not a set to ship a whole game on: no ladder, mechanism, grid or variation set is complete here. The paid packs hold
773 sounds between them.

Every file here is the same file as the paid file named beside it, byte for byte, at the same sample rate, length and loudness,
and every one of them is also in that page's own free demo. Nothing is watermarked, shortened or lowered in quality.
`sampler_proof.json` lists the sha256 of every file and the pack it came from.

| paid page | packs | sounds here | sounds on the page | price | page |
| --- | --- | --- | --- | --- | --- |
| Reelhouse | Reelhouse | 11 | 126 | $9.99 | https://csaf.itch.io/reelhouse-slot-machine-sound-effects |
| Reelhouse Floor | Cast Iron, Video Reels and Three Stop | 18 | 320 | $14.99 | https://csaf.itch.io/reelhouse-floor-slot-machine-sound-effects |
| Reelhouse Tables | The Wheel, The Dice and The Felt | 17 | 327 | $14.99 | https://csaf.itch.io/reelhouse-tables-roulette-dice-chip-sound-effects |

Every Reelhouse pack is also inside the Core Systems Asset Factory Sound Library (https://csaf.itch.io/sound-library), one
page that holds every sound effects pack of ours plus every new one.

## File names

The seven paid packs reuse names on purpose, so in this one folder every file is **`<pack folder>_<paid file name>`**: strip
the prefix and you have the name the paid pack uses. `castiron_lever_pull_01.wav` is `CastIron/wav/lever_pull_01.wav` in
Reelhouse Floor; `reelhouse_reel_1_stop.wav` is `wav/reel_1_stop.wav` in Reelhouse. Prefixes: `reelhouse_` (Reelhouse), `castiron_` (Reelhouse Floor: Cast Iron), `videoreels_` (Reelhouse Floor: Video Reels), `threestop_` (Reelhouse Floor: Three Stop), `wheel_` (Reelhouse Tables: The Wheel), `dice_` (Reelhouse Tables: The Dice) and `felt_` (Reelhouse Tables: The Felt).

## Licence, the short version

**Royalty free. Commercial use. No attribution required.** Use these sounds in any number of commercial and non commercial
games, on any platform, forever, and modify them freely. You may not resell or redistribute the sounds themselves as a sound
library or asset pack. If you would like to credit them anyway, this line is enough:

```
Sound effects: "Reelhouse 00: Free Casino Sound Effects Sampler" by Core Systems Asset Factory
```

## What is in the download

### Reelhouse: an electromechanical slot cabinet, 11 of 126 sounds (8.7%)

From the paid page **Reelhouse** ($9.99, https://csaf.itch.io/reelhouse-slot-machine-sound-effects). File prefix here: `reelhouse_`.

In this download: 1 of the 3 rungs of its `reel_spin` ladder, 3 of the 5 rungs of its `reel_stop` ladder, 2 of the 5 rungs of its `win` ladder and 1 of the 5 rungs of its `payout_cascade` ladder; 1 of the 3 states of the lever; 2 of its 25 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `reelhouse_coin_insert_01` | `wav/coin_insert_01.wav` | Controls and coin entry, coin insert | 0.709 |  |
| `reelhouse_lever_pull_01` | `wav/lever_pull_01.wav` | Controls and coin entry, lever pull | 1.392 |  |
| `reelhouse_reel_start_01` | `wav/reel_start_01.wav` | The reels, reel start | 0.411 |  |
| `reelhouse_reel_spin_medium_loop` | `wav/reel_spin_medium_loop.wav` | The reels, reel spin medium (loop) | 2.000 | yes |
| `reelhouse_reel_1_stop` | `wav/reel_1_stop.wav` | The reels, reel 1 stop | 0.304 |  |
| `reelhouse_reel_3_stop` | `wav/reel_3_stop.wav` | The reels, reel 3 stop | 0.301 |  |
| `reelhouse_reel_5_stop` | `wav/reel_5_stop.wav` | The reels, reel 5 stop | 0.298 |  |
| `reelhouse_near_miss_01` | `wav/near_miss_01.wav` | The reels, near miss | 0.801 |  |
| `reelhouse_win_1` | `wav/win_1.wav` | Wins and the payout, win 1 | 0.805 |  |
| `reelhouse_win_3` | `wav/win_3.wav` | Wins and the payout, win 3 | 1.347 |  |
| `reelhouse_payout_cascade_3_loop` | `wav/payout_cascade_3_loop.wav` | Wins and the payout, payout cascade 3 (loop) | 2.000 | yes |

What the paid pack adds: every rung of its 6 ladders, every state of its 10 mechanisms, every take of its 20 variation sets and all 25 loops: 126 sounds in all. Its page also carries a larger free demo (17 sounds of this pack).

### Reelhouse Floor: Cast Iron: a mechanical one armed bandit, 6 of 103 sounds (5.8%)

From the paid page **Reelhouse Floor** ($14.99, https://csaf.itch.io/reelhouse-floor-slot-machine-sound-effects), folder `CastIron`. File prefix here: `castiron_`.

In this download: 1 of the 3 rungs of its `reel_stop` ladder and 1 of the 5 rungs of its `win` ladder; 1 of the 3 states of the lever; 1 of the 8 cells of its grid; 0 of its 14 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `castiron_coin_penny_accept_01` | `CastIron/wav/coin_penny_accept_01.wav` | Coins by size, coin penny accept | 0.365 |  |
| `castiron_lever_pull_01` | `CastIron/wav/lever_pull_01.wav` | The lever, lever pull | 0.832 |  |
| `castiron_reel_start_01` | `CastIron/wav/reel_start_01.wav` | Reels spinning, reel start | 0.490 |  |
| `castiron_reel_1_stop` | `CastIron/wav/reel_1_stop.wav` | Reel stops, reel 1 stop | 0.095 |  |
| `castiron_near_miss_01` | `CastIron/wav/near_miss_01.wav` | Outcomes, near miss | 0.560 |  |
| `castiron_win_1` | `CastIron/wav/win_1.wav` | Win tiers, win 1 | 0.426 |  |

What the paid pack adds: every rung of its 5 ladders, every state of its 3 mechanisms, every take of its 32 variation sets and all 14 loops: 103 sounds in all. Its page also carries a larger free demo (10 sounds of this pack).

### Reelhouse Floor: Video Reels: a video slot, 6 of 114 sounds (5.3%)

From the paid page **Reelhouse Floor** ($14.99, https://csaf.itch.io/reelhouse-floor-slot-machine-sound-effects), folder `VideoReels`. File prefix here: `videoreels_`.

In this download: 1 of the 5 rungs of its `reel_stop` ladder, 1 of the 5 rungs of its `win` ladder and 1 of the 5 rungs of its `cascade_chain` ladder; 0 of its 18 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `videoreels_spin_button_01` | `VideoReels/wav/spin_button_01.wav` | Button deck, spin button | 0.174 |  |
| `videoreels_reel_start_01` | `VideoReels/wav/reel_start_01.wav` | Reels spinning, reel start | 0.412 |  |
| `videoreels_reel_1_stop` | `VideoReels/wav/reel_1_stop.wav` | Reel stops, reel 1 stop | 0.159 |  |
| `videoreels_near_miss_01` | `VideoReels/wav/near_miss_01.wav` | Outcomes, near miss | 0.747 |  |
| `videoreels_win_1` | `VideoReels/wav/win_1.wav` | Win tiers, win 1 | 0.626 |  |
| `videoreels_cascade_chain_1` | `VideoReels/wav/cascade_chain_1.wav` | Cascading reels, cascade chain 1 | 0.608 |  |

What the paid pack adds: every rung of its 10 ladders, every state of its 5 mechanisms, every take of its 22 variation sets and all 18 loops: 114 sounds in all. Its page also carries a larger free demo (11 sounds of this pack).

### Reelhouse Floor: Three Stop: a pachislot cabinet, 6 of 103 sounds (5.8%)

From the paid page **Reelhouse Floor** ($14.99, https://csaf.itch.io/reelhouse-floor-slot-machine-sound-effects), folder `ThreeStop`. File prefix here: `threestop_`.

In this download: 1 of the 3 rungs of its `reel_stop` ladder and 1 of the 5 rungs of its `payout_cascade` ladder; 1 of the 2 states of the start lever; 1 of its 17 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `threestop_lever_pull_01` | `ThreeStop/wav/lever_pull_01.wav` | The start lever, lever pull | 0.208 |  |
| `threestop_reel_start_01` | `ThreeStop/wav/reel_start_01.wav` | Reels spinning, reel start | 0.439 |  |
| `threestop_stop_button_press_01` | `ThreeStop/wav/stop_button_press_01.wav` | Stop buttons, stop button press | 0.059 |  |
| `threestop_reel_1_stop` | `ThreeStop/wav/reel_1_stop.wav` | Reel stops, reel 1 stop | 0.124 |  |
| `threestop_near_miss_01` | `ThreeStop/wav/near_miss_01.wav` | Outcomes, near miss | 0.521 |  |
| `threestop_payout_cascade_1_loop` | `ThreeStop/wav/payout_cascade_1_loop.wav` | Medal payout, payout cascade 1 (loop) | 2.000 | yes |

What the paid pack adds: every rung of its 5 ladders, every state of its 5 mechanisms, every take of its 25 variation sets and all 17 loops: 103 sounds in all. Its page also carries a larger free demo (10 sounds of this pack).

### Reelhouse Tables: The Wheel: a roulette wheel, 6 of 105 sounds (5.7%)

From the paid page **Reelhouse Tables** ($14.99, https://csaf.itch.io/reelhouse-tables-roulette-dice-chip-sound-effects), folder `Wheel`. File prefix here: `wheel_`.

In this download: 1 of the 3 rungs of its `rotor_push` ladder, 1 of the 4 rungs of its `deflector_strike` ladder and 1 of the 5 rungs of its `ball_drop_bounce` ladder; 1 of the 5 states of the one round of the wheel; 1 of the 6 cells of its grid; 1 of its 17 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `wheel_rotor_push_1` | `Wheel/wav/rotor_push_1.wav` | The rotor, rotor push 1 | 0.895 |  |
| `wheel_ball_launch_01` | `Wheel/wav/ball_launch_01.wav` | The ball, ball launch | 0.986 |  |
| `wheel_deflector_strike_1` | `Wheel/wav/deflector_strike_1.wav` | Deflectors, deflector strike 1 | 0.183 |  |
| `wheel_ball_drop_bounce_1` | `Wheel/wav/ball_drop_bounce_1.wav` | The drop, ball drop bounce 1 | 0.613 |  |
| `wheel_land_small_clean_01` | `Wheel/wav/land_small_clean_01.wav` | Ball by landing, land small clean | 0.446 |  |
| `wheel_high_limit_room_loop` | `Wheel/wav/high_limit_room_loop.wav` | Table beds, high limit room (loop) | 4.000 | yes |

What the paid pack adds: every rung of its 5 ladders, every state of its 4 mechanisms, every take of its 32 variation sets and all 17 loops: 105 sounds in all. Its page also carries a larger free demo (10 sounds of this pack).

### Reelhouse Tables: The Dice: a craps and dice table, 6 of 117 sounds (5.1%)

From the paid page **Reelhouse Tables** ($14.99, https://csaf.itch.io/reelhouse-tables-roulette-dice-chip-sound-effects), folder `Dice`. File prefix here: `dice_`.

In this download: 1 of the 3 rungs of its `shake` ladder, 1 of the 3 rungs of its `throw` ladder and 1 of the 3 rungs of its `wall_hit` ladder; 1 of the 9 cells of its grid; 1 of its 11 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `dice_shake_gentle_loop` | `Dice/wav/shake_gentle_loop.wav` | The shake, shake gentle (loop) | 2.000 | yes |
| `dice_throw_soft` | `Dice/wav/throw_soft.wav` | The throw, throw soft | 0.632 |  |
| `dice_dice_launch_01` | `Dice/wav/dice_launch_01.wav` | The throw in parts, dice launch | 0.177 |  |
| `dice_wall_hit_1` | `Dice/wav/wall_hit_1.wav` | The back wall, wall hit 1 | 0.070 |  |
| `dice_land_one_felt_01` | `Dice/wav/land_one_felt_01.wav` | Landings by count and surface, land one felt | 0.387 |  |
| `dice_stick_rake_01` | `Dice/wav/stick_rake_01.wav` | The stick, stick rake | 0.646 |  |

What the paid pack adds: every rung of its 4 ladders, every state of its 5 mechanisms, every take of its 37 variation sets and all 11 loops: 117 sounds in all. Its page also carries a larger free demo (11 sounds of this pack).

### Reelhouse Tables: The Felt: chips and cards on the felt, 5 of 105 sounds (4.8%)

From the paid page **Reelhouse Tables** ($14.99, https://csaf.itch.io/reelhouse-tables-roulette-dice-chip-sound-effects), folder `Felt`. File prefix here: `felt_`.

In this download: 1 of the 5 rungs of its `chip_place` ladder, 1 of the 4 rungs of its `chip_toss` ladder, 1 of the 5 rungs of its `payout_run` ladder and 1 of the 3 rungs of its `chip_riffle` ladder; 1 of its 9 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `felt_chip_place_single` | `Felt/wav/chip_place_single.wav` | Chips placed, chip place single | 0.129 |  |
| `felt_chip_toss_single` | `Felt/wav/chip_toss_single.wav` | Chips tossed, chip toss single | 0.206 |  |
| `felt_chip_riffle_slow_loop` | `Felt/wav/chip_riffle_slow_loop.wav` | In the hand, chip riffle slow (loop) | 2.000 | yes |
| `felt_payout_run_1` | `Felt/wav/payout_run_1.wav` | Payout runs, payout run 1 | 0.363 |  |
| `felt_colour_up_01` | `Felt/wav/colour_up_01.wav` | Colour up and cash, colour up | 0.716 |  |

What the paid pack adds: every rung of its 7 ladders, every state of its 4 mechanisms, every take of its 21 variation sets and all 9 loops: 105 sounds in all. Its page also carries a larger free demo (10 sounds of this pack).

## The loops

6 files loop: `reelhouse_reel_spin_medium_loop`, `reelhouse_payout_cascade_3_loop`, `threestop_payout_cascade_1_loop`, `wheel_high_limit_room_loop`, `dice_shake_gentle_loop` and `felt_chip_riffle_slow_loop`. Loop points are written into every one of them: a `smpl`
chunk in the `.wav` and `LOOPSTART` / `LOOPLENGTH` tags in the `.ogg`, and in every one the loop region is the **whole file**,
so ticking *Loop* in any engine is seamless. Only `_loop` files carry loop points.

## Using it

**Gain.** Every file is normalised to the same loudness target and the inner 80% of the download sits inside
**2.28 dB**, so the seven packs sit at one level side by side.

**Takes.** Ids ending `_01` are the first take of a variation set (21 sets here, one take each); the other takes are in
the paid packs under `_02`, `_03` and on, so a game wired for `_01` takes the rest without renaming a file.

**Unity**: drop the `ogg` folder into `Assets/`. Tick *Loop* on the AudioSource for the `_loop` files (the loop is the whole clip).

**Unreal**: import the `wav` folder. Tick *Looping* on the `_loop` Sound Waves.

**Godot 4**: import the `wav` folder for the 6 `_loop` files; Godot reads their `smpl` loop points on import with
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

- The measurements in `pack_proof.json` (428 checks) are **signal** measurements: no clipping, no silence, edges
  trimmed, loop seams continuous, one loudness band. They are not a judgement that the sounds are good. That is what this
  free download is for: listen to them in your game.
- No machine, maker, casino or game brand is named or imitated, and no claim is made that any sound matches a real cabinet.
- This is a demo cut: 46 sounds, 59 ms to 4.00 s each, 34 seconds of audio in all.

---

*Reelhouse 00: Free Casino Sound Effects Sampler* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
