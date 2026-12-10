# Sweep: Metal Detecting and Treasure Hunting Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Sweep: Metal Detecting and Treasure Hunting Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/sweep-metal-detecting-sound-effects  
**Docs published:** 2026-12-10


---

# Sweep — Metal Detecting and Treasure Hunting Sound Effects

**119 sound effects for a metal detecting or treasure hunting game, one hunt from power on to the find sold: the detector (power on and off, ground balance, the threshold hum at two settings, the coil swept over grass, target tones for five metal classes at three depths, iron notched out, trashy ground, pinpoint mode, overload, interference, low battery, and a handheld pinpointer by proximity), the dig (a pin probe, a trowel and a shovel in turf, dry sand, clay, gravel and wet beach, the turf plug lifted and replaced, the beach scoop and its sift, a garden riddle, a stone and a root struck, water seeping into the hole) and the find (pulled free at three sizes, brushed, rubbed, rinsed, dropped in the pouch by object, a reveal for five rarities from junk to hoard, logged, photographed, sold), with field, beach and woodland beds and footsteps.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The detector** (25)
- **Target tones** (15)
- **The pinpointer** (5)
- **The dig** (38)
- **The find** (20)
- **The reveal** (5)
- **The field** (11)

7 of the files are seamless loops (`*_loop`): `threshold_hum_low_loop`, `threshold_hum_high_loop`, `detector_sweep_grass_loop`, `beach_hole_water_seep_loop`, `ploughed_field_bed_loop`, `beach_low_tide_bed_loop`, `woodland_edge_bed_loop`.

## The target tones: five metals, three depths

A detector's tone tells the player what is down there before they dig. Every response swells out of the threshold hum as the coil crosses the target and falls back into it, the way a real coil pass sounds. Iron is a broken, buzzy grunt; every other metal is a clean tone that climbs with the metal.

| metal | shallow | mid depth | deep |
| --- | --- | --- | --- |
| iron | `target_iron_shallow` (833 Hz, 0.78 s) | `target_iron_mid` (1293 Hz, 0.57 s) | `target_iron_deep` (1624 Hz, 0.41 s) |
| foil and pull tab | `target_foil_shallow` (1128 Hz, 0.78 s) | `target_foil_mid` (1675 Hz, 0.57 s) | `target_foil_deep` (2000 Hz, 0.41 s) |
| gold | `target_gold_shallow` (1366 Hz, 0.78 s) | `target_gold_mid` (1899 Hz, 0.57 s) | `target_gold_deep` (2199 Hz, 0.41 s) |
| nickel | `target_nickel_shallow` (1614 Hz, 0.78 s) | `target_nickel_mid` (2111 Hz, 0.57 s) | `target_nickel_deep` (2375 Hz, 0.41 s) |
| coin and silver | `target_silver_shallow` (1897 Hz, 0.78 s) | `target_silver_mid` (2362 Hz, 0.57 s) | `target_silver_deep` (2603 Hz, 0.41 s) |

Within each depth the tone climbs from iron to coin and silver; within each metal the response shortens as the target gets deeper. Both orders are measured from the shipped files as ladders: 8 of them over these fifteen files. Wire it as `target_<metal>_<depth>`.

## The dig: three tools, five soils

| tool | turf | dry sand | clay | gravel | wet beach |
| --- | --- | --- | --- | --- | --- |
| pin probe | `probe_push_turf` | `probe_push_sand` | `probe_push_clay` | `probe_push_gravel` | `probe_push_beach` |
| trowel cut | `trowel_cut_turf` | `trowel_cut_sand` | `trowel_cut_clay` | `trowel_cut_gravel` | `trowel_cut_beach` |
| shovel | `shovel_dig_turf_01/_02` | `shovel_dig_sand_01/_02` | `shovel_dig_clay_01/_02` | `shovel_dig_gravel_01/_02` | `shovel_dig_beach_01/_02` |

Every tool changes the sound and every soil changes it: across the grid, 45 pairs of cells were compared from the shipped files and every one differs by at least 9% in brightness or 18% in length.

## More ladders

- **The handheld pinpointer**: `pinpointer_far` (1507 Hz), `pinpointer_near` (1982 Hz), `pinpointer_touching` (2598 Hz). Pulses speed up and climb as the tip closes in, then a solid tone on contact.
- **The find pulled free**: `find_pull_small` (0.58 s), `find_pull_medium` (0.80 s), `find_pull_large` (1.47 s). A bigger find takes longer to work loose.
- **The reveal**: `reveal_junk` (0.61 s), `reveal_common` (0.93 s), `reveal_uncommon` (1.62 s), `reveal_relic` (2.37 s), `reveal_hoard` (3.57 s). Junk is a dull clunk; every rarer find is a longer swell with more glints, and the hoard brings coins with it. The reveal is air and glints at random pitches, not a jingle.

Measured from the shipped files: 30 ladder steps, each at least 8% brighter (or 12% longer or shorter, for the length ladders) than the one before; 0 failing.

## 2 instruments from start to stop

- **metal detector**: switch on `detector_power_on`, threshold hum `threshold_hum_low_loop`, switch off `detector_power_off`, low battery `battery_low_warning`
- **handheld pinpointer**: switch on `pinpointer_on`, near a target `pinpointer_near`, switch off `pinpointer_off`

Every two states of one instrument sit at least 9% apart in brightness or 18% apart in length (either is enough), and every loop flag is read out of the rendered file.

## If you also own our other packs

- **Exclusion II (the Anomalies kit, a zone detector)**: the 7 roles the two packs share (a detector switched on and off, its buttons, its idle hum, its lock on and its battery failing) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Treasury (the Coin kit)**: the 4 roles the two packs share (a thumb rubbing a coin, coins counted out and a coin into a purse) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Slackwater (fishing)**: the 4 roles the two packs share (the catch reveal at four sizes against the find reveal) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 15 shared roles in all, and no file in this pack is an identical copy of any file in those packs (every audio digest compared at build). The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **0.83 dB**.

**Anti repetition.** 21 declared variation sets (files ending `_01`, `_02`, ...): play a random take each time the player does the action.

**A hunt, wired.** Loop `threshold_hum_low_loop` (or `detector_sweep_grass_loop` while the player swings) while the detector is on; on a target, play `target_<metal>_<depth>` from your own find table; `pinpoint_zoom_in_01` then `pinpoint_centred` as the player closes in; the dig file for the player's tool and the ground under them; `find_pull_<size>`; then `reveal_<rarity>`.

**Engines.** **Godot 4**: import the `wav` folder for the 7 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds and the hums in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. The detector is a voltage controlled tone through a small speaker, always over its threshold hum; iron is that tone chopped into a buzzy grunt. The soils are friction textures in their own bands with stone grit, a wet squelch or root crackle where the ground has them; steel, spade, stone, coin, ring, brass, iron, tin, glass, plastic, wood and carbon are modal material models struck by contacts of different hardness; water is bubbles; the field, the beach and the shop counter are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings of a real metal detector or of any branded model. The tones are a game convention (iron lowest, coin and silver highest), not any one detector's tone ID. There are no voices, no radio and no music.
- The measurements in `pack_proof.json` (1089 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the ladders, the grid and the instruments above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Sweep — Metal Detecting and Treasure Hunting Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
