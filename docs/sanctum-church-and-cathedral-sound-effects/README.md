# Sanctum: Church and Cathedral Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Sanctum: Church and Cathedral Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/sanctum-church-and-cathedral-sound-effects  
**Docs published:** 2026-12-16


---

# Sanctum: Church and Cathedral Sound Effects

**139 sound effects for the inside of a church: the doors (the great west door and its iron ring latch, a side door, the vestry door and its key), the nave (footsteps on the stone flags at three paces, a coin and keys dropped, pews sat on, slid along and creaking, hymnals dropped and racked, kneelers, the hymn board), candles (a match, a taper, candles lit, blown out and snuffed, the votive box and rack), the font, the thurible and the altar (holy water, a baptismal splash, the thurible swung at three speeds, the censer, the collection plate, the communion bell, the lectern Bible), the confessional (its door, the screen, the kneeler, the curtain), the tower (the bell rope, the great bell tolled once and its hum, the ladder, the trapdoor), the organ's mechanism with no music (stops, the blower, the key and pedal action, one stuck pipe), the crypt (the stair, the iron gate, the tomb lid, dripping water) and a vigil gone wrong (horror twins of 14 everyday sounds, every candle blown out at once and an organ key pressed in the dark), with six place beds.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The doors** (9)
- **The nave** (33)
- **Candles** (14)
- **Font, thurible and altar** (24)
- **The confessional** (7)
- **The tower** (9)
- **The organ (no music)** (14)
- **The crypt** (7)
- **The vigil gone wrong** (16)
- **Place beds** (6)

21 of the files are seamless loops (`*_loop`): `footsteps_nave_procession_loop`, `footsteps_nave_walk_loop`, `footsteps_nave_hurry_loop`, `candle_guttering_loop`, `votive_rack_burning_loop`, `thurible_swung_gentle_loop`, `thurible_swung_steady_loop`, `thurible_swung_high_loop`, `great_bell_hum_loop`, `organ_blower_run_loop`, `organ_cipher_stuck_pipe_loop`, `crypt_water_dripping_loop`, `thurible_swinging_with_no_one_holding_it_loop`, `organ_cipher_that_will_not_stop_loop`, `footsteps_in_the_empty_nave_loop`, `nave_by_day_bed_loop`, `nave_at_night_bed_loop`, `side_chapel_bed_loop`, `vestry_bed_loop`, `belfry_bed_loop`, `crypt_bed_loop`.

## Every sound and its horror twin

| object | normal | gone wrong | what moved |
| --- | --- | --- | --- |
| **the great west door** | `great_door_opened` | `great_door_opens_by_itself` | the ring latch lifting by itself and the door drawn open slowly, a hand span at a time |
| **the pew** | `pew_creak_under_weight_01` / `pew_creak_under_weight_02` / `pew_creak_under_weight_03` | `pew_creaks_with_no_one_on_it` | a slow creak travelling along the empty bench, as if someone shifted on it |
| **the candle flame** | `candle_snuffed_01` / `candle_snuffed_02` / `candle_snuffed_03` | `candles_gutter_out_one_by_one` | flames sputtering out one after another down the rack, nobody near them |
| **the confessional screen** | `confessional_screen_slid_open` | `confessional_screen_slides_open_from_the_other_side` | slid open slowly, in stops, from the empty side of the box |
| **the thurible** | `thurible_swung_steady_loop` | `thurible_swinging_with_no_one_holding_it_loop` | swinging on its own at a slow, uneven rate, the chains dragging |
| **the stuck organ pipe** | `organ_cipher_stuck_pipe_loop` | `organ_cipher_that_will_not_stop_loop` | the wind starving and surging, the stuck pipe sagging flat and climbing back |
| **the great bell** | `great_bell_tolled_once` | `great_bell_tolls_by_itself` | struck muffled, twice and late, with no one on the rope |
| **the holy water font** | `font_water_stirred` | `font_water_stirs_by_itself` | the water lapping slowly in the basin with no hand in it |
| **the hymnal** | `hymnal_dropped_01` | `hymnal_falls_from_the_rack` | sliding out of its rack by itself, then falling to the stone |
| **the kneeler** | `kneeler_lowered_01` | `kneeler_drops_by_itself` | the hinge giving slowly, then the kneeler dropping with nobody there |
| **footsteps in the nave** | `footsteps_nave_walk_loop` | `footsteps_in_the_empty_nave_loop` | slow, far off and unevenly spaced, in a church that is empty |
| **the lectern Bible** | `bible_page_turned_01` | `bible_pages_turn_by_themselves` | pages turning over one after another in a draught, faster and faster |
| **the tomb lid** | `tomb_lid_dragged_aside` | `tomb_lid_grinds_open_from_inside` | pushed from inside, grinding in short shoves with rests between |
| **the communion bell** | `communion_bell_rung_01` | `communion_bell_rings_in_the_empty_church` | one stroke, a long wait, then a stroke from somewhere else in the dark |

Use the normal sound through the day, then swap in its twin when the vigil goes wrong. Measured on the shipped files: 14 normal and twin pairs and 182 pairs between objects, 0 too close (at least 9% apart in brightness or 18% in length).

## Footsteps down the nave and the thurible, each at three speeds

- `footsteps_nave_procession_loop` (4 steps a loop, 60 a minute, 1509 Hz), `footsteps_nave_walk_loop` (7 steps a loop, 105 a minute, 2307 Hz), `footsteps_nave_hurry_loop` (11 steps a loop, 165 a minute, 3083 Hz).
- `thurible_swung_gentle_loop` (2 swings a loop, 2739 Hz), `thurible_swung_steady_loop` (3 swings a loop, 4007 Hz), `thurible_swung_high_loop` (4 swings a loop, 5467 Hz).

Every speed is a seamless loop holding a whole number of steps or swings, so the wrap is the steady state. Crossfade up the ladder as the walker hurries or the thurible swings higher. Measured from the shipped files: 4 moves from one rung to the next, each at least 8% brighter (a higher spectral centroid, the Hz figures above) than the one before; 0 failing.

## 4 doors and machines, every state

- **great west door**: ring latch turned `great_door_ring_latch_turned`, open `great_door_opened`, close `great_door_closed`, opens by itself `great_door_opens_by_itself`
- **vestry door**: unlock `vestry_door_unlocked`, open `vestry_door_opened`, close `vestry_door_closed`, lock `vestry_door_locked`
- **confessional screen**: slid open `confessional_screen_slid_open`, slid shut `confessional_screen_slid_shut`, slides open from the other side `confessional_screen_slides_open_from_the_other_side`
- **organ blower**: start `organ_blower_start`, run `organ_blower_run_loop`, stop `organ_blower_stop`, the stuck pipe that will not stop `organ_cipher_that_will_not_stop_loop`

3 of them also go wrong (great west door, confessional screen, organ blower). No two states of one door or machine sit within 9% in brightness and 18% in length of each other, and every loop flag is read out of the rendered file.

## Nothing here is music

The great bell is tolled once, never rung as a peal. The communion bell is one small bell struck three times. The organ is its machinery: the stops, the blower, the trackers and pedals clattering with the wind off, and one stuck pipe (a cipher) holding a single tone. There is no hymn, no chant, no choir and no voice anywhere in the pack.

## If you also own our other packs

- **Repose (morgue, funeral home and crematorium)**: the 7 roles the two packs share (a pew creaking, church doors opened, closed and opening by themselves, a candle lit, the empty chapel at night and a lid pushed from inside) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Nocturne: The Castle (a gothic vampire castle)**: the 17 roles the two packs share (the great door opened, shut and unfastened, a bell tolled, candles lit, snuffed and guttering, the crypt gate, the drip, the crypt and the chapel at rest, a page, keys, a stone slab, a book slammed and the tower wind) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Mainspring: The Great Clock (a clock tower)**: the 5 roles the two packs share (the tower ladder, the trapdoor lifted and dropped, one stroke of a great bell and the bell chamber wind) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Portcullis (dungeon doors and traps)**: the 4 roles the two packs share (an oak door opened, slammed and its handle, and stone grinding on stone) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 33 shared roles in all; the role figures ship in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those four packs (and in two more of ours) and no file in this pack carries the samples of any of them.

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. 17 files sit 5 dB or more under the target, sharp one shots such as the stone footsteps (6.7 to 8.9 dB under) and the dropped hymnals; the quietest is `footstep_stone_run_02`, 8.9 dB under. Raise them in your mixer if they sit too low beside your other sounds. The inner 80% of the pack sits inside **5.09 dB**.

**Anti repetition.** 30 declared variation sets (files ending `_01`, `_02`, ...): play a random take.

**The long tail.** Sounds in the nave carry the nave's reverberation, several seconds of it, because that is what a stone nave does. If your scene is smaller, fade a one shot early or use the vestry, confessional and tower sounds, which sit in smaller rooms.

**Engines.** **Godot 4**: import the `wav` folder for the 21 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 21 `_loop` files in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Oak doors, pews, kneelers and organ stops are modal wood models; the ring latch, the gate, the snuffer, the coins and the thurible are iron, brass and steel models struck by contacts of different hardness; the great bell and the communion bell are struck bronze with a bell's own partial series; candles are flame flutter and crackle; the font is water bubbles; the organ's wind is a motor and turbulent air with whole number cycles so it loops; the porch, the nave, the side chapel, the vestry, the confessional, the tower, the organ loft, the crypt and the nave at night are reverberation models fed from the same sources. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art is AI generated; the store charts are drawn from the shipped files by that same AI written code.

## Honest limits

- These are **synthesised** sounds, not recordings of a real church, and not modelled on any particular building, bell foundry or organ builder. There are no voices, no singing and no music.
- There is no bell peal, no carillon, no organ playing and no service: the pack is the building and the things in it.
- The measurements in `pack_proof.json` (1283 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, ladders and lifecycles above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Sanctum: Church and Cathedral Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
