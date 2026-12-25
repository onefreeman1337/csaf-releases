# Cashout: Crash, Mines and Peg Drop Casino Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Cashout: Crash, Mines and Peg Drop Casino Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/cashout-crash-mines-casino-game-sound-effects  
**Docs published:** 2026-12-25


---

# Cashout: Crash, Mines and Peg Drop Casino Sound Effects

**199 sound effects for the instant games of a social casino app or a play money casino game: crash, mines, peg drop, dice and limbo, hi-lo, tower, coin flip and keno, with 12 ladders that follow the game's own number.**

- **Crash:** the betting window (looped), a five to one countdown and its go, the take off, the flight as a seamless loop in five multiplier bands (1x, 2x, 5x, 10x, 50x), the band up, a 16 rung multiplier tick, cash outs in five sizes, the auto cash out, the bust, and another player cashing out.
- **Mines:** the grid appearing, tile hovers, a 12 rung safe reveal that climbs with every safe tile, a gem sparkle tail, the mine, reveal all, the unpicked tiles turning over, cash outs in five sizes and the mine count select.
- **Peg drop:** the ball released, four digital peg pings, a short and a long bounce run down the board, buckets in nine multiplier tiers from a 0.2x loss to the 1000x edge, the rows select and three risk levels.
- **Dice and limbo:** the target slider, the roll, win and lose, an exact hit, the over and under toggle, the limbo climb, and its win and loss.
- **Hi-lo:** the card flip, higher and lower picks, a 10 rung streak, the wrong call and a skipped card.
- **Tower:** a 10 rung climb, a safe pick, the trap, the fall, the top reached and the floor select.
- **Coin flip:** the spin, heads and tails landing, a 10 rung streak and the loss.
- **Keno:** picks and unpicks, clear board and quick pick, the draw starting, running (looped) and ending, a miss, and a 10 rung hit ladder from one match to ten.
- **Bets:** bet placed, raise and lower, half and double, max bet, the auto bet starting, running (looped) and stopping, and insufficient balance.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Crash** (44)
- **Mines** (32)
- **Peg drop** (23)
- **Dice and limbo** (16)
- **Hi-lo** (17)
- **Tower** (17)
- **Coin flip** (15)
- **Keno** (22)
- **Bets** (13)

8 of the files are seamless loops (`*_loop`): `crash_betting_phase_loop`, `crash_flight_1x_loop`, `crash_flight_2x_loop`, `crash_flight_5x_loop`, `crash_flight_10x_loop`, `crash_flight_50x_loop`, `keno_draw_running_loop`, `auto_bet_running_loop`.

## 12 ladders: every number the games step through climbs in order

- **The crash multiplier tick, rung 1 to 16: map the round's number to a rung and each step up is a higher blip.** `crash_tick_rung01` (875 Hz), `crash_tick_rung02` (983 Hz), `crash_tick_rung03` (1096 Hz), `crash_tick_rung04` (1217 Hz), `crash_tick_rung05` (1355 Hz), `crash_tick_rung06` (1538 Hz), `crash_tick_rung07` (1755 Hz), `crash_tick_rung08` (1974 Hz), `crash_tick_rung09` (2180 Hz), `crash_tick_rung10` (2455 Hz), `crash_tick_rung11` (2788 Hz), `crash_tick_rung12` (3088 Hz), `crash_tick_rung13` (3502 Hz), `crash_tick_rung14` (3895 Hz), `crash_tick_rung15` (4391 Hz), `crash_tick_rung16` (4873 Hz).
- **The crash flight loop, 1x, 2x, 5x, 10x and 50x bands: a higher band, a brighter climb.** `crash_flight_1x_loop` (1093 Hz), `crash_flight_2x_loop` (1406 Hz), `crash_flight_5x_loop` (1805 Hz), `crash_flight_10x_loop` (2305 Hz), `crash_flight_50x_loop` (2938 Hz).
- **The countdown to launch, five to one: each tick higher than the last.** `crash_countdown_5` (1570 Hz), `crash_countdown_4` (1763 Hz), `crash_countdown_3` (1976 Hz), `crash_countdown_2` (2220 Hz), `crash_countdown_1` (2504 Hz).
- **A crash cash out, tiny to huge: a bigger win, a longer payout.** `crash_cash_out_tiny` (0.47 s), `crash_cash_out_small` (0.67 s), `crash_cash_out_medium` (0.99 s), `crash_cash_out_large` (1.49 s), `crash_cash_out_huge` (2.29 s).
- **The mines safe reveal, rung 1 to 12: every safe tile a brighter crystal than the last.** `mines_safe_reveal_rung01` (941 Hz), `mines_safe_reveal_rung02` (1107 Hz), `mines_safe_reveal_rung03` (1268 Hz), `mines_safe_reveal_rung04` (1503 Hz), `mines_safe_reveal_rung05` (1724 Hz), `mines_safe_reveal_rung06` (1982 Hz), `mines_safe_reveal_rung07` (2311 Hz), `mines_safe_reveal_rung08` (2681 Hz), `mines_safe_reveal_rung09` (3095 Hz), `mines_safe_reveal_rung10` (3595 Hz), `mines_safe_reveal_rung11` (4249 Hz), `mines_safe_reveal_rung12` (4913 Hz).
- **A mines cash out, tiny to huge: a bigger win, a longer payout.** `mines_cash_out_tiny` (0.47 s), `mines_cash_out_small` (0.65 s), `mines_cash_out_medium` (0.95 s), `mines_cash_out_large` (1.44 s), `mines_cash_out_huge` (2.25 s).
- **The peg drop bucket, from a 0.2x loss to the 1000x edge: each tier rings longer than the last.** `peg_drop_bucket_loss_0_2x` (0.22 s), `peg_drop_bucket_loss_0_5x` (0.27 s), `peg_drop_bucket_even_1x` (0.31 s), `peg_drop_bucket_win_2x` (0.38 s), `peg_drop_bucket_win_5x` (0.48 s), `peg_drop_bucket_win_10x` (0.58 s), `peg_drop_bucket_win_25x` (0.68 s), `peg_drop_bucket_win_100x` (0.85 s), `peg_drop_bucket_edge_1000x` (1.01 s).
- **The peg drop risk level, low, medium and high: a riskier board, a sharper select.** `peg_drop_risk_low` (1649 Hz), `peg_drop_risk_medium` (2464 Hz), `peg_drop_risk_high` (3682 Hz).
- **The hi-lo streak, rung 1 to 10: every right call a brighter card chime.** `hilo_streak_rung01` (1185 Hz), `hilo_streak_rung02` (1330 Hz), `hilo_streak_rung03` (1524 Hz), `hilo_streak_rung04` (1762 Hz), `hilo_streak_rung05` (2006 Hz), `hilo_streak_rung06` (2308 Hz), `hilo_streak_rung07` (2630 Hz), `hilo_streak_rung08` (3007 Hz), `hilo_streak_rung09` (3468 Hz), `hilo_streak_rung10` (3902 Hz).
- **The tower climb, floor 1 to 10: every floor a higher step.** `tower_step_up_rung01` (839 Hz), `tower_step_up_rung02` (969 Hz), `tower_step_up_rung03` (1120 Hz), `tower_step_up_rung04` (1278 Hz), `tower_step_up_rung05` (1491 Hz), `tower_step_up_rung06` (1691 Hz), `tower_step_up_rung07` (1968 Hz), `tower_step_up_rung08` (2249 Hz), `tower_step_up_rung09` (2565 Hz), `tower_step_up_rung10` (2933 Hz).
- **The coin flip streak, rung 1 to 10: every win in a row a brighter ring.** `coinflip_streak_rung01` (1283 Hz), `coinflip_streak_rung02` (1494 Hz), `coinflip_streak_rung03` (1717 Hz), `coinflip_streak_rung04` (1893 Hz), `coinflip_streak_rung05` (2252 Hz), `coinflip_streak_rung06` (2597 Hz), `coinflip_streak_rung07` (2865 Hz), `coinflip_streak_rung08` (3443 Hz), `coinflip_streak_rung09` (3769 Hz), `coinflip_streak_rung10` (4367 Hz).
- **The keno hit, 1 to 10 numbers matched: every match a brighter ball.** `keno_hit_rung01` (1291 Hz), `keno_hit_rung02` (1563 Hz), `keno_hit_rung03` (1804 Hz), `keno_hit_rung04` (2048 Hz), `keno_hit_rung05` (2403 Hz), `keno_hit_rung06` (2690 Hz), `keno_hit_rung07` (2971 Hz), `keno_hit_rung08` (3555 Hz), `keno_hit_rung09` (4094 Hz), `keno_hit_rung10` (4694 Hz).

Play the rung that matches your game's number: on a crash round, the tick rung is 1 plus how many of these 15 marks the multiplier has passed: 1.1x, 1.2x, 1.35x, 1.5x, 1.75x, 2x, 2.5x, 3x, 4x, 5x, 7.5x, 10x, 15x, 25x, 50x (so 3.47x has passed 8 and plays rung 9; set your own marks if your game's range differs), and the flight band (1x below 2x, 2x below 5x, 5x below 10x, 10x below 50x, 50x above); in mines, the safe tile count is the rung (held at 12); in hi-lo, tower, coin flip and keno, the streak or match count is the rung (held at 10). Measured from the shipped files: 88 moves from one rung to the next, 9 ladders each at least 8% brighter per rung (a higher spectral centroid, the Hz figures above) and 3 each at least 12% longer per rung (the seconds above); 0 failing. Those Hz figures are brightness, not pitch. The pitches, for comparison: the crash tick starts at 520 Hz and rises 1.125x a rung; the mines reveal starts at 620 Hz and rises 1.16x a rung; the four streak ladders rise 1.15x a rung from rung 1 at 672 Hz (hi-lo), 504 Hz (tower), 784 Hz (coin flip) and 896 Hz (keno); the countdown ticks sit at 660, 740, 830, 930, 1050 Hz; the peg pings at 1480, 1760, 2090, 2490 Hz. `pack.json` records them under `tones`.

## 4 systems, every state

- **The crash round**: the take off `crash_take_off_01` / `crash_take_off_02` / `crash_take_off_03`, the flight at the 2x band, looped `crash_flight_2x_loop`, a medium cash out `crash_cash_out_medium`
- **A crash round that busts**: the countdown's go `crash_countdown_go`, the flight at the 10x band, looped `crash_flight_10x_loop`, the bust `crash_bust_01` / `crash_bust_02` / `crash_bust_03`
- **The keno draw**: the draw starting `keno_draw_start`, the machine running, looped `keno_draw_running_loop`, the round ending `keno_round_end`
- **The auto bet**: starting `auto_bet_start`, running, looped `auto_bet_running_loop`, stopping `auto_bet_stop`

Play the start, hold the loop for as long as the state lasts, then play the stop. A crash round is the clearest case: play the take off, hold the flight loop of the current band (cross fade to the next band's loop as the multiplier passes it), tick the multiplier rung by rung over it, then play a cash out or the bust. No two states of one system sit within 9% in brightness and 18% in length of each other; where one of the pair is a loop, whose length your game sets, the two part by at least 9% in brightness alone. Every loop flag is read out of the rendered file.

### A crash round in code (Godot 4)

```gdscript
# tick rung 1..16 and flight band, both from the multiplier
var marks := [1.1, 1.2, 1.35, 1.5, 1.75, 2, 2.5, 3, 4, 5, 7.5, 10, 15, 25, 50]
var bands := [["1x", 1.0], ["2x", 2.0], ["5x", 5.0], ["10x", 10.0], ["50x", 50.0]]
func band_for(m: float) -> String:
    var b := "1x"
    for pair in bands:
        if m >= pair[1]: b = pair[0]
    return b
func tick_for(m: float) -> String:
    var passed := 0
    for x in marks:
        if m >= x: passed += 1
    return "crash_tick_rung%02d" % clampi(passed + 1, 1, 16)
```

The same two lookups work in any engine: count the marks passed, add one and pad to two digits (Unity `(passed + 1).ToString("00")`, GameMaker `string_format` or a lookup array, RPG Maker a variable as the rung).

## Nothing here is music, and nobody speaks

The multipliers, streaks and sizes are told apart by length and brightness, the two measures above. Every tick is a single blip, crystal or glass ping at one pitch; a ladder is a set of separate files, one pitch each, so a higher rung reads as more. There is no melody, no fanfare, no voice and no crowd anywhere in the pack. Two loops keep time on purpose: the betting window ticks four times a second under a soft pulse each second, and the auto bet plays a double blip each half second. They are timing cues, not a rhythm track, so the pack sits under whatever music your game plays.

## Made for play money games

This pack is made for games played for fun or for play money: social casino apps, casino style minigames and casino scenes inside other games. It is meant for play money only and makes no claim about any other use. Every sound is generic game feedback made for this pack. Nothing imitates or is named after a real casino, app, studio or game.

## If you also own our other casino packs

- **Tilt (pinball and pachinko)**: 14 of our files (our peg pings, ball releases, a bucket win and a loss, keno hits, the countdown's go, the bust, insufficient balance and the clear board) were each measured against the file in that pack a buyer of both might reach for at the same moment, and every pair differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Lucky Draw (prize wheels, scratch cards, lottery and bingo)**: 15 of our files (our bucket wins up to the 1000x edge and a loss, a mines cash out, a keno miss and hit, the hi-lo flip, a streak rung and the wrong call, a safe reveal, the keno draw start, loop and end, a ball release and the limbo loss) were each measured against the file in that pack a buyer of both might reach for at the same moment, and every pair differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Lucky Lobby (the social casino app shell)**: 24 of our files (our tile hover, insufficient balance, the dice toggles, four crash cash outs, two crash ticks and the floor select, the betting and auto bet loops, the gem sparkle, another player cashing out, the tower top, the wrong call, the exact dice hit, the hi-lo flip, the bet raise, the dice slider tick, the band up and a flight loop) were each measured against the file in that pack a buyer of both might reach for at the same moment, and every pair differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Reelhouse (the slot machine cabinet)**: 15 of our files (our bet placed and max bet, three crash ticks, a flight loop, three crash cash outs, the auto cash out, the dice and limbo losses, insufficient balance, the countdown's go and the dice slider tick) were each measured against the file in that pack a buyer of both might reach for at the same moment, and every pair differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Reelhouse Tables (its dice kit)**: 6 of our files (our dice roll, win and loss, bet placed, max bet and a mines cash out) were each measured against the file in that pack a buyer of both might reach for at the same moment, and every pair differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Reelhouse Tables (its felt kit)**: 5 of our files (our hi-lo flip and skipped card, bet placed, a crash cash out and the tower safe pick) were each measured against the file in that pack a buyer of both might reach for at the same moment, and every pair differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).

That is 79 pairs in all; every pair, both file names and the figures ship in `series_proof.json`. Separately, the build hashed the decoded samples of every file in Reelhouse, Reelhouse Floor, Reelhouse Tables, Lucky Draw, Lucky Lobby, Tilt and Tally, and no file in this pack carries the samples of any of them. Reelhouse is the slot machine and Lucky Lobby the app around it; this pack is the instant games beside them, so the three are made to be used together.

## Using it

**Gain.** Every file is normalised toward one loudness target, -20 dB RMS, with its peaks held under -1.5 dBFS. Measured on the shipped files, 183 of the 199 land a little under that target. No file sits 5 dB or more under the target; the quietest is `dice_target_slider_tick_02`, 1.3 dB under. The inner 80% of the pack sits inside **0.97 dB**.

**Anti repetition.** 23 declared variation sets (files ending `_01`, `_02`, ...): play a random take. Ladder rungs end in `rung01` to `rung16` with no underscore before the number, so they are never mistaken for takes.

**Rooms.** The ticks, picks and selects are dry, as a game screen plays them. The busts, the mine, the fall and the top of the tower carry a short arena room; the betting window and the keno machine a small screen room.

**Engines.** **Godot 4**: import the `wav` folder for the 8 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 8 `_loop` files in `audio/bgs` and the rest in `audio/se`. Shipping them inside your game that way, or as the separate audio files of a web build, is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. The ticks and selects are band limited pulse tones; the mines and keno balls are struck crystal bodies modelled from their modes; the peg drop board is a two partial digital glass ping, not a physical pin; the busts and the mine are a low sine drop under filtered noise and a scatter of shards; the risers, whooshes and the flight are filtered noise whose filter opens and closes over a steady drone. The loops are built as circles, so each wraps as its own steady state. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by an AI agent. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point; nothing was sampled or recorded. The store charts are drawn by that same AI written code from the shipped files; the cover image is AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings, and there is no music: a cash out is an effect, not a jingle. If your game wants a win tune, it comes from your music.
- These are the instant games, not the slot machine or the app shell: there are no reel spins, levers or hoppers (Reelhouse has them) and no big win tiers, VIP or store sounds (Lucky Lobby has them).
- Cash outs in five sizes ship for crash and mines only; they are plain payouts, so use them for the collect button in hi-lo, tower and coin flip too. The mines safe reveal has 12 rungs: on a board with more safe tiles, hold the top rung after the twelfth. Beyond the bet controls there are no general menu clicks.
- The measurements in `pack_proof.json` (1809 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the ladders and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Cashout: Crash, Mines and Peg Drop Casino Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required. The suggested line, as `LICENSE.txt` gives it: `Sound effects: "Cashout: Crash, Mines and Peg Drop Casino Sound Effects" by Core Systems Asset Factory.` or the short form `SFX: Cashout by Core Systems Asset Factory`

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
