# Top Shelf: Bar, Cocktail and Nightclub Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Top Shelf: Bar, Cocktail and Nightclub Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/top-shelf-bar-cocktail-and-nightclub-sound-effects  
**Docs published:** 2026-12-10


---

# Top Shelf — Bar, Cocktail and Nightclub Sound Effects

**164 sound effects for a working bar and the club next door: the cocktail shaker from the ice in the tin through the shake (by ice level), the crack and the strain; the stir, the muddle, the jigger by measure, citrus, bitters, an egg and the garnish; the blender; pours through a speed pourer by liquid, wine by fill, cans, caps, corks and champagne; the soda gun; the beer tap from the pull through the head to a kicked keg, and the keg cellar; the ice machine and ice into five kinds of glass; glasses slid, caught, toasted, washed and broken; the order printer, the till, the card reader and the tip jar; the jukebox mechanism, the neon sign, the stools and the closing shutter; the club door, the velvet rope, the coat check, the fog machine and the strobe; a set down grid of three vessels on three surfaces, and five beds.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The shaker** (14)
- **Stirred and built** (24)
- **Pours** (22)
- **The beer tap** (15)
- **Ice** (18)
- **Glass and bottle** (15)
- **Service** (12)
- **The room** (15)
- **The club** (15)
- **The set down grid** (9)
- **The beds** (5)

16 of the files are seamless loops (`*_loop`): `shaker_shake_loop`, `bar_spoon_stir_loop`, `blender_crushing_ice_loop`, `soda_gun_pour_loop`, `beer_tap_pour_loop`, `ice_machine_run_loop`, `glass_washer_run_loop`, `neon_sign_buzz_loop`, `club_bass_through_closed_door_loop`, `club_bass_through_the_floor_loop`, `strobe_relay_click_loop`, `quiet_bar_afternoon_bed_loop`, `back_bar_fridges_bed_loop`, `keg_cellar_bed_loop`, `outside_the_club_street_bed_loop`, `empty_bar_after_closing_bed_loop`.

## 7 machines, start to stop

- **Beer tap**: handle pulled `tap_handle_pulled`, pouring `beer_tap_pour_loop`, handle closed `tap_handle_closed`, keg kicked `kicked_keg_sputter`
- **Cocktail shaker**: tins seated `shaker_tins_seated`, shaking `shaker_shake_loop`, seal cracked `shaker_tin_cracked_open`, seal stuck `shaker_seal_stuck`
- **Soda gun**: button down `soda_gun_button_down`, pouring `soda_gun_pour_loop`, button up `soda_gun_button_up`, line empty `soda_gun_line_empty_sputter`
- **Bar blender**: switched on `blender_switched_on`, crushing ice `blender_crushing_ice_loop`, switched off `blender_switched_off`, jammed on ice `blender_jammed_on_ice`
- **Glass washer**: start `glass_washer_start`, washing `glass_washer_run_loop`, stop `glass_washer_stop`
- **Ice machine**: harvest start `ice_machine_harvest_start`, freezing `ice_machine_run_loop`, stop `ice_machine_stop`
- **Neon sign**: strikes on `neon_sign_strikes_on`, lit `neon_sign_buzz_loop`, switched off `neon_sign_switched_off`, flickering out `neon_sign_flicker_failing`

Every two states of one machine sit at least 9% apart in brightness or 18% apart in length (either is enough), and every loop flag is read out of the rendered file. Play the start, loop the running state for as long as the machine runs, then the stop.

## The set down grid: three vessels, three surfaces

| vessel | wooden bar top | steel drip tray | rubber bar mat |
| --- | --- | --- | --- |
| Rocks glass | `rocks_glass_set_on_bar_top` (0.42 s) | `rocks_glass_set_on_drip_tray` (0.95 s) | `rocks_glass_set_on_bar_mat` (0.24 s) |
| Pint glass | `pint_glass_set_on_bar_top` (0.72 s) | `pint_glass_set_on_drip_tray` (1.05 s) | `pint_glass_set_on_bar_mat` (0.25 s) |
| Beer bottle | `beer_bottle_set_on_bar_top` (0.88 s) | `beer_bottle_set_on_drip_tray` (1.20 s) | `beer_bottle_set_on_bar_mat` (0.24 s) |

A rocks glass, a pint glass and a beer bottle set down on the wooden bar top, the steel drip tray and the rubber bar mat. Every vessel changes the sound and every surface changes it: across the grid, 18 pairs of cells were compared from the shipped files and every one differs by at least 9% in brightness or 18% in length. Wire it as `<vessel>_set_on_<surface>`.

## The ordered runs

- **The shaker by ice level**: `shake_few_cubes` (2.29 s, 1880 Hz), `shake_half_tin_of_ice` (2.50 s, 4270 Hz), `shake_full_tin_of_ice` (2.54 s, 6094 Hz). A few big cubes knock the tin; a full tin grinds ice on ice. Each step is brighter than the last.
- **The jigger by measure**: `jigger_fill_half_ounce` (0.75 s), `jigger_fill_one_ounce` (1.15 s), `jigger_fill_two_ounces` (1.91 s). Half an ounce, one ounce and two ounces; each fill longer than the last.
- **The speed pourer by liquid**: `speed_pour_spirit` (0.94 s), `speed_pour_syrup` (1.47 s), `speed_pour_cream` (2.30 s). One measure of a thin spirit, a syrup and cream; the thicker the liquid, the slower and longer the pour.
- **Beer by glass**: `beer_pour_half_pint` (3.09 s), `beer_pour_pint` (4.71 s), `beer_pour_pitcher` (7.49 s). A half pint, a pint and a pitcher from the tap, handle to handle.
- **Wine by fill**: `wine_pour_taster` (1.08 s), `wine_pour_glass` (1.85 s), `wine_pour_large_glass` (2.97 s). A taster, a glass and a large glass, the bottle neck glugging.
- **The toast by group**: `toast_two_glasses` (1.39 s), `toast_four_glasses` (1.86 s), `toast_eight_glasses` (3.06 s). Two, four and eight glasses; more glasses, a longer run of clinks.

Measured from the shipped files: 12 ladder steps, the shaker's each at least 8% brighter and the rest each at least 12% longer than the one before; 0 failing.

## If you also own our other packs

- **Wade (our liquid, wet and submerged movement pack)**: the 6 roles the two packs share (a pour running, starting and stopping, a vessel filling, a liquid bubbling, a stream running) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Shatterworks (our breakables pack)**: the 2 roles the two packs share (a glass breaking and a bottle coming to rest) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Shelf Life (our store simulator pack, the checkout)**: the 7 roles the two packs share (a payment approved and declined, a till drawer opened and shut, a slip printing, a service bell, coins dropped) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Shelf Life (our store simulator pack, the shop floor)**: the 2 roles the two packs share (a fridge running and a coin into a mechanism) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Shelf Life (our store simulator pack, the stockroom)**: the 2 roles the two packs share (a bottle set down and a bottle knocked) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Hearthlight 02 (our cozy kitchen pack)**: the 4 roles the two packs share (a counter bell, a small measure poured, a tap opened and closed) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Posy (our flower shop pack, in Homecraft)**: the 2 roles the two packs share (a pour running and a glass vessel set down) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Forecourt (our gas station pack)**: the 3 roles the two packs share (a payment approved and declined and a slip printing) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 28 shared roles in all, and no file in this pack is an identical copy of any file in Wade, Shatterworks, Shelf Life, Forecourt, Homecraft or Hearthlight 02 (every audio digest compared at build). The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.2 dB**.

**Anti repetition.** 29 declared variation sets (files ending `_01`, `_02`): play a random take each time the player does the action.

**One cocktail, wired.** Loop `quiet_bar_afternoon_bed_loop` under the scene. A random `ice_into_shaker_tin_01`/`_02`, a `jigger_fill_one_ounce` and a random `jigger_tipped_in_01`/`_02`, then `shaker_tins_seated`; loop `shaker_shake_loop` for as long as the bartender shakes (or play `shake_half_tin_of_ice` once), then `shaker_tin_cracked_open` and a random `hawthorne_strain_pour_01`/`_02`. Finish with `garnish_pick_through_cherry`, `napkin_set_down` and `rocks_glass_set_on_bar_top`, and take the payment with `card_reader_accepted` (or `card_reader_declined`). If the seal will not break, `shaker_seal_stuck`.

**One beer, wired.** `tap_handle_pulled`, loop `beer_tap_pour_loop` while the glass fills, `tap_handle_closed`, a random `foam_scraped_off_01`/`_02`, then `pint_glass_set_on_bar_mat`. Or play a whole pour at once: `beer_pour_half_pint`, `beer_pour_pint` or `beer_pour_pitcher`. When the keg runs out, `kicked_keg_sputter`.

**The club.** Outside, loop `outside_the_club_street_bed_loop`; at the door, `velvet_rope_unhooked`, a random `hand_stamp_01`/`_02`, then `club_door_opened_onto_the_bass`. Behind a wall, loop `club_bass_through_closed_door_loop`; upstairs, `club_bass_through_the_floor_loop`.

**Engines.** **Godot 4**: import the `wav` folder for the 16 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds and the machine loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. The shaker tins, glasses, bottles, ice, the bar top, the drip tray, the keg, coins, caps and the bells are modal material models struck by contacts of different hardness; every pour runs through a resonator that rises as the glass fills, a bottle pours in glugs, and carbonation is a dense train of tiny bubbles; the blender, the washer, the ice machine and the neon sign are motors, pumps and transformers with their own hums; the bar, the keg cellar, the club lobby, the street and the club are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings of a real bar or club. There are no voices, no crowd and no music: the jukebox stops at the needle drop with nothing after it, and the club's bass is an unpitched kick heard through a wall or a floor, a pulse and never a tune.
- The card reader, the washer and the beeps are plain electronic cues; the service bell and the last call bell are single strokes on one pitch.
- The measurements in `pack_proof.json` (1503 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the runs, the grid and the machines above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Top Shelf — Bar, Cocktail and Nightclub Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
