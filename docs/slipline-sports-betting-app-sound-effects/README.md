# Slipline: 151 Sports Betting App Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Slipline: 151 Sports Betting App Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/slipline-sports-betting-app-sound-effects  
**Docs published:** 2026-12-18


---

# Slipline: Sports Betting App Sound Effects

**151 sound effects for the app shell of a sportsbook or a sports prediction game: the bet slip, the odds, the cash out, settled bets and twelve live alerts for the moments of a match, from a goal to the final whistle.**

- **Bet slip:** a pick added and removed, the slip opened, closed and cleared, a parlay leg added from the second to the sixth, quick stake chips, keypad taps and backspace, the maximum stake, a single and a multi bet placed, waiting for acceptance (looped), accepted, the odds changed prompt and its accept, rejected, a bet builder add and a slip shared.
- **Odds:** odds moving up and down in three sizes, a flash tick, a boost and a super boost and a boost expiring, a market suspended, reopened and closed, the live odds drifting (looped), the in play badge and a favourite starred and unstarred.
- **Cash out:** the offer appearing, its value moving up and down and live (looped), the partial cash out slider, the confirm press, a partial and a full cash out, unavailable, suspended and an auto cash out triggered.
- **Settle:** each leg of a parlay won, lost or void, a bet won in three sizes, lost, void and pushed with the stake returned, a settled badge, the payout counting up at three speeds with three sizes of landing, every leg won and one leg short.
- **Live score alerts:** 12 notifications, one per match moment a live score screen announces (a goal, a touchdown, a basket, a home run, a try, a point, a set, match point, a red card, a penalty, overtime and the final whistle), two takes each; the big ones carry a second of shaped noise under them, a stadium texture and not a crowd recording.
- **App:** a match start countdown, kick off, half time, a score under review, lineups out, deposits and withdrawals, a free bet unlocked and applied, streaks of 2, 3, 5 and 10, a streak broken, a leaderboard up, down and top spot, a prediction locked in, right and wrong, a contest entered, three notification pings, a reminder, taps, back, tabs, pull to refresh, toggles, popups, an error and a live match pulse (looped).

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Bet slip** (31)
- **Odds** (20)
- **Cash out** (13)
- **Settle** (23)
- **Live score alerts** (24)
- **App** (40)

7 of the files are seamless loops (`*_loop`): `bet_pending_loop`, `live_odds_drift_loop`, `cash_out_value_live_loop`, `payout_count_up_slow_loop`, `payout_count_up_medium_loop`, `payout_count_up_fast_loop`, `in_play_live_pulse_loop`.

## 12 live score alerts that read as 12

| alert | files | brightness | length |
| --- | --- | --- | --- |
| a goal (soccer, hockey) | `goal_alert_01` / `goal_alert_02` | 3303 Hz | 1.51 s |
| a touchdown (American football) | `touchdown_alert_01` / `touchdown_alert_02` | 1245 Hz | 2.00 s |
| a basket (basketball) | `basket_alert_01` / `basket_alert_02` | 3594 Hz | 0.92 s |
| a home run (baseball) | `home_run_alert_01` / `home_run_alert_02` | 2000 Hz | 2.10 s |
| a try (rugby) | `try_alert_01` / `try_alert_02` | 679 Hz | 1.18 s |
| a point (tennis, volleyball, table sports) | `point_alert_01` / `point_alert_02` | 5361 Hz | 0.29 s |
| a set won | `set_alert_01` / `set_alert_02` | 4219 Hz | 0.49 s |
| match point | `match_point_alert_01` / `match_point_alert_02` | 1665 Hz | 0.79 s |
| a red card or ejection | `red_card_alert_01` / `red_card_alert_02` | 802 Hz | 0.43 s |
| a penalty or free throw awarded | `penalty_alert_01` / `penalty_alert_02` | 5195 Hz | 0.56 s |
| overtime or extra time | `overtime_alert_01` / `overtime_alert_02` | 685 Hz | 1.81 s |
| the final whistle | `final_whistle_alert_01` / `final_whistle_alert_02` | 5188 Hz | 2.38 s |

A score alert is the sound a player hears most, so each match moment has its own motif: three fast beeps for a goal, two long ones for a touchdown, a swish for a basket, a crack and a climb for a home run, two heavy thuds for a try, a bright pop and its echo for a point, a buzz for a red card, one whistle for a penalty and three for the final whistle. Measured from the shipped files: every one of the 66 pairs of alerts differs by at least 12% in brightness or 25% in length (66 of 66 pass), and the set spans 7.89x in brightness from the darkest to the brightest. The figures above are the mean of each alert's two takes.

## 8 ladders: every scale the app steps through moves in order

- **A leg added to a parlay, the second to the sixth: each leg a higher tick than the last.** `parlay_leg_added_2` (1289 Hz), `parlay_leg_added_3` (1543 Hz), `parlay_leg_added_4` (1860 Hz), `parlay_leg_added_5` (2226 Hz), `parlay_leg_added_6` (2673 Hz).
- **Odds moving up, small, medium and large: a bigger move, a higher sweep.** `odds_up_small` (2285 Hz), `odds_up_medium` (3044 Hz), `odds_up_large` (4073 Hz).
- **Odds moving down, small, medium and large: a bigger drop, a lower sweep.** `odds_down_small` (2185 Hz), `odds_down_medium` (1617 Hz), `odds_down_large` (1111 Hz).
- **A bet won, small, medium and large: a bigger win, a longer celebration.** `bet_won_small` (0.96 s), `bet_won_medium` (1.56 s), `bet_won_large` (2.85 s).
- **The payout counting up, slow, medium and fast: a faster count, a higher tick.** `payout_count_up_slow_loop` (1739 Hz), `payout_count_up_medium_loop` (2394 Hz), `payout_count_up_fast_loop` (3262 Hz).
- **The payout landing on its total, small, medium and large: a bigger total, a longer ring.** `payout_count_up_end_small` (0.32 s), `payout_count_up_end_medium` (0.61 s), `payout_count_up_end_large` (1.25 s).
- **A winning streak, 2, 3, 5 and 10 in a row: a longer streak, a longer call.** `streak_2_in_a_row` (0.64 s), `streak_3_in_a_row` (0.94 s), `streak_5_in_a_row` (1.46 s), `streak_10_in_a_row` (2.07 s).
- **Three notification pings, low, mid and high.** `notification_ping_low` (1282 Hz), `notification_ping_mid` (1923 Hz), `notification_ping_high` (2867 Hz).

Play the rung that matches your app's state: a fourth parlay leg plays `parlay_leg_added_4`. Measured from the shipped files: 19 moves from one rung to the next, 5 ladders each at least 8% brighter per rung (a higher spectral centroid, the Hz figures above; darker per rung for the odds down ladder) and 3 each at least 12% longer per rung (the seconds above); 0 failing. The odds down ladder runs the other way on purpose: a bigger drop sounds lower. Those Hz figures are brightness, not pitch. The pitches, for comparison: a parlay leg ticks at 760 Hz on the second leg and rises 1.2x a leg; the payout ticks are pitched at 1100, 1500, 2000 Hz; the notification pings sit at 660, 990, 1480 Hz; the referee's whistle sits near 2900 Hz.

## 5 systems, every state

- **Placing a bet**: the bet placed `place_bet_single`, waiting for acceptance, looped `bet_pending_loop`, accepted `bet_accepted`
- **A cash out**: the offer appearing `cash_out_available`, its value live, looped `cash_out_value_live_loop`, cashed out in full `cash_out_full`
- **The payout count**: the count starting `payout_count_up_start`, counting at medium speed, looped `payout_count_up_medium_loop`, landing on a medium total `payout_count_up_end_medium`
- **A live market**: the market reopening `market_reopened`, its odds drifting, looped `live_odds_drift_loop`, the market closing `market_closed`
- **A match in play**: the match starting `match_started`, in play, looped `in_play_live_pulse_loop`, the final whistle `final_whistle_alert_01` / `final_whistle_alert_02`

Play the start, hold the loop for as long as the state lasts, then play the stop. A cash out is the clearest case: play `cash_out_available` when the offer appears, hold `cash_out_value_live_loop` while its value moves, then play `cash_out_full` when the player takes it. No two states of one system sit within 9% in brightness and 18% in length of each other, and every loop flag is read out of the rendered file.

## Nothing here is music, and nobody speaks

The alerts, wins and streaks are told apart by length, brightness and rhythm. Every beep is one pitch; a ladder is a set of separate files, one pitch each, so a higher rung reads as more. The stadium burst under the big alerts is a second or so of shaped noise, not a crowd recording: there is no crowd chant, no voice, no tune and no beat anywhere in the pack, so it sits under whatever music your app plays. For crowd beds and match sounds, see Home Crowd, Matchday and Kickoff, listed below.

## Not a real sportsbook

Every sound is generic app feedback, made for this pack. Nothing imitates or is named after a real team, league, competition, athlete, bookmaker or app, and the sports are named generically. Whether your product may offer betting or prizes where you sell it is your own business; this pack is sound effects and makes no claim about it.

## If you also own our other packs

- **Home Crowd (its soccer kit)**: the 5 roles the two packs share (a goal, the final, long and short whistles and a board beep) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Home Crowd (its American football kit)**: the 2 roles the two packs share (a touchdown and a dead ball whistle) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Home Crowd (its basketball kit)**: the 2 roles the two packs share (a basket and a foul whistle) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Matchday (its baseball kit)**: the 2 roles the two packs share (a home run, a run on the board) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Matchday (its ice hockey kit)**: the 2 roles the two packs share (a goal and the end of play) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Kickoff (ball sports)**: the 7 roles the two packs share (whistles short, long and triple, the start bell and three menu cues) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Interface Kits (its phone kit)**: the 23 roles the two packs share (taps, back, tabs, popups, notifications, a banner, confirm, an error, denied, a warning, toggles, a key, a delete, slider and scroll ticks, success, a reward, a level up, a star, a send and the progress bar) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).
- **Lucky Lobby (the social casino app)**: the 30 roles the two packs share (taps, back, tabs, popups, three pings, toggles, an error, the count up from start to every speed and every landing, wins big and small, a purchase, a timer, ranks up and down, first place, a streak kept and lost, a mission done, cannot afford and a ticker) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length (where either file is a loop, by brightness alone, since a loop's length is set by your game).

That is 73 shared roles in all; the role figures ship in `series_proof.json`. Separately, the build hashed the decoded samples of every file in Home Crowd, Matchday, Kickoff, Interface Kits, Lucky Lobby and Reelhouse (our slot machine pack), and no file in this pack carries the samples of any of them. Home Crowd and Matchday are the stadium and the field; this pack is the phone in the fan's hand, so they are made to be used together. Every one of these packs is on our itch page: https://csaf.itch.io/

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. No file sits 5 dB or more under the target; the quietest is `in_play_live_pulse_loop`, 1.8 dB under. The inner 80% of the pack sits inside **0.99 dB**.

**Anti repetition.** 26 declared variation sets (files ending `_01`, `_02`, ...): play a random take.

**Rooms.** The taps, keys and ticks are dry, as an app plays them. The wins and the bet accepted carry a short app room; the big alerts, the large win and the final whistle a stadium.

**Engines.** **Godot 4**: import the `wav` folder for the 7 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **Web and mobile apps**: the `.ogg` files suit a web build; for iOS use the `.wav` files (or convert them), and loop the `_loop` files in your audio player. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 7 `_loop` files in `audio/bgs` and the rest in `audio/se`. Shipping them inside your game or app that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. The LED beeps are tones built from odd partials with a short release; the ticket is band noise with a paper grain under a moving filter; the keys and the lock are struck bodies modelled from their modes; the referee's whistle is a tone whose pitch and level a pea rattles about 30 times a second; the stadium burst is three bands of noise, each swelling on its own slow envelope, with a grain layer for texture. The loops are built as circles, so each wraps as its own steady state. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover and the store charts are drawn by that same AI written code: the charts from the shipped files, the cover's ticket, board and lettering in code.

## Honest limits

- These are **synthesised** sounds, not recordings, and there is no music: the wins are effects, not jingles. If your app wants a win tune, it comes from your music.
- This is the app shell, not the match: there are no crowd beds, crowd recordings, ball strikes or player sounds here; the burst under the big alerts is shaped noise (our Home Crowd, Matchday and Kickoff packs have the crowd and the match).
- The measurements in `pack_proof.json` (1377 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the alerts, ladders and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Slipline: Sports Betting App Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Slipline by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
