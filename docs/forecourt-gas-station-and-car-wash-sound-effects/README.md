# Forecourt: 138 Gas Station and Car Wash Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Forecourt: 138 Gas Station and Car Wash Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/forecourt-gas-station-and-car-wash-sound-effects  
**Docs published:** 2026-12-10


---

# Forecourt — Gas Station and Car Wash Sound Effects

**138 sound effects for the outside of a gas station and its car wash: the pump from nozzle lift to the auto shutoff click and the hang up (and the pump that will not authorise), the meter rolling at three flow rates, the driveway bell hose by axle count, pay at the pump (membrane keypad, chip reader, note acceptor, receipt), the air machine and a tyre filled to the beep at three sizes, the ice chest, the propane cage, the price sign, the tanker delivery, the tunnel car wash (conveyor, pre soak, curtains, brushes, rinse, wax and blowers), the self serve wand bay, the vacuum bay, a drop grid of three objects on three surfaces, and five beds.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The pump** (24)
- **The meter** (5)
- **The driveway** (4)
- **Pay at the pump** (12)
- **Air and water** (13)
- **The lot** (20)
- **The price sign** (4)
- **The delivery** (7)
- **The car wash** (18)
- **The self serve bay** (9)
- **The vacuum bay** (8)
- **The drop grid** (9)
- **The beds** (5)

18 of the files are seamless loops (`*_loop`): `pump_run_loop`, `fuel_into_tank_loop`, `digital_meter_tick_loop`, `air_machine_run_loop`, `tanker_drop_loop`, `conveyor_run_loop`, `pre_soak_arch_loop`, `mitter_curtain_loop`, `side_brushes_loop`, `rinse_arch_loop`, `blowers_run_loop`, `wand_spray_on_car_loop`, `vacuum_run_loop`, `forecourt_day_bed_loop`, `forecourt_night_bed_loop`, `canopy_rain_bed_loop`, `car_wash_from_the_lot_bed_loop`, `canopy_lights_ballast_hum_loop`.

## 6 machines, start to stop

- **Fuel pump**: motor start `pump_motor_start`, running `pump_run_loop`, spin down `pump_motor_spin_down`, not authorised `pump_not_authorised`
- **Air machine**: start `air_machine_start`, running `air_machine_run_loop`, stop `air_machine_stop`, time runs out `air_machine_time_runs_out`
- **Car wash conveyor**: start `conveyor_start`, running `conveyor_run_loop`, stop `conveyor_stop`
- **Car wash blowers**: start `blowers_start`, running `blowers_run_loop`, stop `blowers_stop`
- **Self serve wash wand**: trigger squeezed `wand_trigger_squeezed`, spraying `wand_spray_on_car_loop`, trigger released `wand_trigger_released`
- **Vacuum bay**: start `vacuum_start`, running `vacuum_run_loop`, stop `vacuum_stop`, hose blocked `vacuum_hose_blocked`

Every two states of one machine sit at least 9% apart in brightness or 18% apart in length (either is enough), and every loop flag is read out of the rendered file. Play the start, loop the running state for as long as the machine runs, then the stop.

## The drop grid: three objects, three surfaces

| object | forecourt concrete | car roof | drain grate |
| --- | --- | --- | --- |
| Car keys | `keys_dropped_on_concrete` (0.55 s) | `keys_dropped_on_roof` (2.26 s) | `keys_dropped_on_grate` (0.83 s) |
| Coin | `coin_dropped_on_concrete` (1.32 s) | `coin_dropped_on_roof` (1.61 s) | `coin_dropped_on_grate` (1.35 s) |
| Empty can | `can_dropped_on_concrete` (0.96 s) | `can_dropped_on_roof` (2.77 s) | `can_dropped_on_grate` (0.81 s) |

Car keys, a coin and an empty can dropped on the forecourt concrete, a car roof and the steel drain grate. Every object changes the sound and every surface changes it: across the grid, 18 pairs of cells were compared from the shipped files and every one differs by at least 9% in brightness or 18% in length. Wire it as `<object>_dropped_on_<surface>`.

## The ordered runs

- **The meter**: `meter_roll_trickle` (4.08 s), `meter_roll_normal` (2.54 s), `meter_roll_fast` (1.64 s). The same twenty four counter steps at trickle, normal and fast flow; the faster the flow, the shorter the roll.
- **The driveway bell hose**: `bell_hose_one_wheel` (1.52 s), `bell_hose_car_two_axles` (2.13 s), `bell_hose_truck_four_axles` (3.16 s). One ding per axle: one wheel, a car's two axles, a truck's four.
- **A tyre filled to the beep**: `tyre_fill_bicycle_to_beep` (1.90 s), `tyre_fill_car_to_beep` (2.81 s), `tyre_fill_van_to_beep` (4.21 s). A bicycle, a car and a van tyre; each fill longer than the last, each ending on the set pressure beep.
- **The price sign**: `price_sign_one_digit` (0.58 s), `price_sign_two_digits` (0.87 s), `price_sign_three_digits` (1.18 s), `price_sign_four_digits` (1.48 s). One, two, three and four digits flipping in turn.

Measured from the shipped files: 9 ladder steps, each at least 12% longer or shorter than the one before, in the declared direction; 0 failing.

## If you also own our other packs

- **Garage (our car mechanic workshop pack)**: the 5 roles the two packs share (a compressor starting, running and stopping, an air chuck onto a valve, a tyre inflated) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Haulage (our trucks and heavy vehicles pack)**: the 5 roles the two packs share (a compressor starting, running and stopping, a fuel cap, a hose coupling released) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Shelf Life (our store simulator pack, the checkout)**: the 6 roles the two packs share (a card in and out of a reader, a payment approved and declined, a receipt printed and torn) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Shelf Life (our store simulator pack, the shop floor)**: the 2 roles the two packs share (a freezer door opened and the signal that a customer arrived) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Pit Lane (our racing pack)**: the 2 roles the two packs share (fuel flowing from a pump and rain over the place) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Squall (our weather pack)**: the 2 roles the two packs share (rain drumming on a roof and drips on hard ground) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Concrete (our urban places pack)**: the 2 roles the two packs share (a lighting ballast humming and a card or keypad beep) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 24 shared roles in all, and no file in this pack is an identical copy of any file in Garage, Haulage, Shelf Life, Pit Lane, Squall or Concrete (every audio digest compared at build). The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.15 dB**.

**Anti repetition.** 18 declared variation sets (files ending `_01`, `_02`, ...): play a random take each time the player does the action.

**One fill, wired.** Loop `forecourt_night_bed_loop` (or `canopy_rain_bed_loop`) under the scene; the car arrives over `bell_hose_car_two_axles`. At the pump: `chip_reader_card_in`, a few `pump_keypad_press_01`/`_02`/`_03`, `pump_keypad_accept`, `chip_reader_card_out`; `filler_flap_open`, `fuel_cap_unscrew`, a random `nozzle_lift_01`/`_02`, `nozzle_into_filler_neck`, `pump_motor_start`, then loop `pump_run_loop` with `fuel_into_tank_loop` over it while the meter rolls (`meter_roll_normal`, or loop `digital_meter_tick_loop` for a digital pump). End on a random `pump_auto_shutoff_01`/`_02`, `pump_motor_spin_down`, `nozzle_hang_up_01`, `fuel_cap_tighten_clicks`, `filler_flap_close` and `pump_receipt_print`. If the card is refused, `pump_keypad_decline` or `pump_not_authorised`.

**Engines.** **Godot 4**: import the `wav` folder for the 18 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds and the machine loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. The nozzle, caps, flaps, coins, keys, cans, the canopy roof, the drain grate, the propane cylinder, the driveway bell and the price sign's flaps are modal material models struck by contacts of different hardness; the dispenser is a small motor driving a gear pump whose tick rate follows its speed, and the meter is a counter whose click rate is the flow; the beeps and the buzzer are electrical tones through small speakers; water, jets, brushes and air are noise textures in their own bands with bubbles for the liquid; the forecourt, the lot, the wash tunnel and the self serve bay are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings of a real gas station, pump or car wash. There are no voices and no music: the payphone is its handset and coins only, and the pump, payment and wash tones are plain electronic cues, never a tune.
- No vehicle engines are included (cars arrive on the bell hose and the beds); pair it with an engine pack for driving.
- The measurements in `pack_proof.json` (1271 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the runs, the grid and the machines above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Forecourt — Gas Station and Car Wash Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
