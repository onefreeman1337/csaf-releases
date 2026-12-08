# Chrome Coast: An 80s Night Drive and Action Score — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Chrome Coast: An 80s Night Drive and Action Score  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-08


---

# CHROME COAST — AN 80S NIGHT DRIVE AND ACTION SCORE
### 44 tracks, 56:20

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 44 tracks across 44 slots, written in
one musical language from one family of 6 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **2,377** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **44 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **44 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## One tune across the neon night

The seed theme of this record, `nightglass`, is the seed of Nightglass, the neon city album: the same shape (a leap up a sixth
and three steps back down) and the same rhythm, in each track's own key and mode.
It is stated in its own shape in every one of the 44 tracks here (188 statements counted in the .mid files), so a
game that uses both records has one tune running from the city to the open road.

## The drive

Every one of the 36 full pieces opens with the theme over the pads, with no bass and no drums. At the loop point the
bass arrives as running eighths and stays: eight bass notes in every bar from the loop start to the loop end, on a synth or
electric bass. Counted from the .mid files: 1416 of 1416 loop bars, 11328 bass notes.

## The electronic kits

Every full piece has a drum part, and every drum part plays on one of the three electronic drum kits of the GeneralUser GS
soundfont (bank 128): Electronic on 14, 808/909 on 11, Power on 11 of the 36. None uses the standard acoustic kit. The kick plays from the loop point;
the full kit and a crash arrive with the second section. The cues have no drums.
In your own instruments the kit is a program change on MIDI channel 10 (16, 24 or 25), so it can be swapped for any drum
machine.

## One night

### Dusk

- 01. Chrome Coast (808/909 kit)
- 02. Opening Credits (Electronic kit)
- 03. Sundown (Electronic kit)

### The Drive

- 04. Midnight Interstate (808/909 kit)
- 05. The Tunnel Run (Power kit)
- 06. Headlights on the Ridge (Electronic kit)
- 07. The Coast Road at Midnight (Electronic kit)
- 08. Radio Static (808/909 kit)
- 09. The Overpass (Power kit)

### The City After Midnight

- 10. Neon Motel (808/909 kit)
- 11. The All Night Diner (Electronic kit)
- 12. Insert Coin (808/909 kit)
- 13. The Pier at Two (Electronic kit)
- 14. Payphone (Electronic kit)
- 15. The Informant (Power kit)
- 16. The Stakeout (808/909 kit)

### The Job

- 17. The Heist (Electronic kit)
- 18. The Getaway (Power kit)
- 19. Pursuit (Power kit)
- 20. The Warehouse (Power kit)
- 21. Street Fight (Electronic kit)
- 22. The Double Cross (Power kit)

### The Montage

- 23. The Training Montage (Power kit)
- 24. The Garage Rebuild (808/909 kit)
- 25. The Last Sprint (Electronic kit)
- 26. One More Round (Electronic kit)

### The Showdown

- 27. The Crime Lord (Power kit)
- 28. The Penthouse (808/909 kit)
- 29. The Rooftop Showdown (Power kit)
- 30. Helicopter Pursuit (Electronic kit)
- 31. Last Stand (Power kit)

### Dawn

- 32. After the Fire (Electronic kit)
- 33. The Coast at Dawn (808/909 kit)
- 34. The Long Way Home (Electronic kit)
- 35. Golden Hour (808/909 kit)
- 36. End Credits (808/909 kit)

### The Cues

- 37. Mission Start
- 38. Stage Clear
- 39. Game Over
- 40. New High Score
- 41. Power Up
- 42. Alarm
- 43. Checkpoint
- 44. Continue

## Loops

All 36 full pieces loop, the shortest for 58.5 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
theme once, and the loop point sits after that opening, so in a game the opening plays once.
The 8 cues (Mission Start, Stage Clear, Game Over, New High Score, Power Up, Alarm, Checkpoint and Continue) play once and do not loop.

### Instruments

Every pitched part is one of 26 General MIDI programs, named here by their General MIDI names. The drums are the
General MIDI drum sounds (bass drum, side stick, snare, hand clap, closed hi-hat, low tom, open hi-hat, crash cymbal, high tom, ride cymbal and tambourine) on the electronic kits above. All of it is rendered through the GeneralUser GS soundfont.

The leads: sawtooth lead, square lead, calliope lead, charang lead, bass and lead, alto sax, tenor sax, distortion guitar and clean electric guitar.
The keys, pads and brass: FM electric piano, tine electric piano, crystal, polysynth, warm pad, fantasia pad, halo pad, sweep pad, synth strings, space voice, synth brass and second synth brass.
The basses: synth bass, second synth bass, slap bass, finger bass and fretless bass.

The `.mid` files are the real sources: load them into your own instruments to replace any part. Written for 80s action and night
drive games; no film, game, band or composer is imitated and no outside tune is quoted. The seed theme is Nightglass's own, carried over; the other five themes were composed for this record.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Chrome Coast | Title / main theme | A aeolian | 112 | 1:28 | 283500 / 3591000 |
|  2 | Opening Credits | Opening credits | E dorian | 104 | 1:35 | 305308 / 3867230 |
|  3 | Sundown | Dusk | D mixolydian | 96 | 1:58 | 330750 / 4851000 |
|  4 | Midnight Interstate | Highway | F# aeolian | 120 | 1:22 | 264600 / 3351600 |
|  5 | The Tunnel Run | Tunnel | E phrygian | 138 | 1:11 | 230087 / 2914435 |
|  6 | Headlights on the Ridge | Ridge road | B dorian | 116 | 1:25 | 273724 / 3467173 |
|  7 | The Coast Road at Midnight | Coast, night | F lydian | 108 | 1:31 | 294000 / 3724000 |
|  8 | Radio Static | Radio | G dorian | 100 | 1:53 | 317520 / 4656960 |
|  9 | The Overpass | Overpass | C aeolian | 124 | 1:19 | 256065 / 3243483 |
| 10 | Neon Motel | Motel | G aeolian | 92 | 2:03 | 345130 / 5061913 |
| 11 | The All Night Diner | Diner | G mixolydian | 104 | 1:48 | 305308 / 4477846 |
| 12 | Insert Coin | Arcade | C ionian | 132 | 1:15 | 240545 / 3046910 |
| 13 | The Pier at Two | Pier | F dorian | 88 | 2:08 | 360818 / 5292000 |
| 14 | Payphone | Payphone | G# aeolian | 96 | 1:58 | 330750 / 4851000 |
| 15 | The Informant | Informant | A phrygian | 100 | 1:38 | 317520 / 4021920 |
| 16 | The Stakeout | Stakeout | E aeolian | 92 | 1:47 | 345130 / 4371653 |
| 17 | The Heist | Heist | C# dorian | 120 | 1:22 | 264600 / 3351600 |
| 18 | The Getaway | Getaway | B aeolian | 144 | 1:08 | 220500 / 2793000 |
| 19 | Pursuit | Chase | F# phrygian | 150 | 1:06 | 211680 / 2681280 |
| 20 | The Warehouse | Battle | A# aeolian | 140 | 1:10 | 226800 / 2872800 |
| 21 | Street Fight | Street fight | D phrygian | 132 | 1:15 | 240545 / 3046910 |
| 22 | The Double Cross | Betrayal | F aeolian | 108 | 1:31 | 294000 / 3724000 |
| 23 | The Training Montage | Training montage | E mixolydian | 128 | 1:17 | 248063 / 3142125 |
| 24 | The Garage Rebuild | Garage | A dorian | 118 | 1:23 | 269085 / 3408407 |
| 25 | The Last Sprint | Montage run | D ionian | 136 | 1:12 | 233471 / 2957294 |
| 26 | One More Round | Sparring | A mixolydian | 124 | 1:19 | 256065 / 3243483 |
| 27 | The Crime Lord | Villain | C phrygian | 96 | 1:43 | 330750 / 4189500 |
| 28 | The Penthouse | Penthouse | D# dorian | 100 | 1:53 | 317520 / 4656960 |
| 29 | The Rooftop Showdown | Boss | C# aeolian | 148 | 1:06 | 214541 / 2717513 |
| 30 | Helicopter Pursuit | Air chase | G# dorian | 152 | 1:05 | 208895 / 2646000 |
| 31 | Last Stand | Final boss | D aeolian | 156 | 1:03 | 203538 / 2578154 |
| 32 | After the Fire | Sorrow | F aeolian | 84 | 2:14 | 378000 / 5544000 |
| 33 | The Coast at Dawn | Dawn | D lydian | 100 | 1:38 | 317520 / 4021920 |
| 34 | The Long Way Home | Homeward | A# mixolydian | 110 | 1:29 | 288655 / 3656290 |
| 35 | Golden Hour | Sunset | F ionian | 96 | 1:43 | 330750 / 4189500 |
| 36 | End Credits | Credits | A ionian | 112 | 1:28 | 283500 / 3591000 |
| 37 | Mission Start | Start sting | E aeolian | 132 | 0:12 | one-shot |
| 38 | Stage Clear | Victory stinger | C ionian | 124 | 0:13 | one-shot |
| 39 | Game Over | Defeat stinger | D aeolian | 84 | 0:20 | one-shot |
| 40 | New High Score | High score sting | G lydian | 132 | 0:12 | one-shot |
| 41 | Power Up | Item sting | F mixolydian | 120 | 0:15 | one-shot |
| 42 | Alarm | Alert sting | B phrygian | 140 | 0:12 | one-shot |
| 43 | Checkpoint | Checkpoint sting | D ionian | 120 | 0:14 | one-shot |
| 44 | Continue | Continue sting | A dorian | 100 | 0:18 | one-shot |

## The theme family

Everything here grows from **6 themes written in code**, one seed carried from the neon city and five themes of the night:
`nightglass` leaps up a sixth and walks back down: Nightglass's own neon sign, carried to the road.
`highway` climbs two steps and a third and steps back: the open road.
`pursuit` runs in even eighths, up, down, a fourth up: the chase.
`montage` opens with a leap of a fourth: the training and the last sprint.
`afterglow` opens on a dotted note and settles down: the motel, the diner and the pier after midnight.
`kingpin` falls a fifth over four moves: the crime lord and the rooftop.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `nightglass` | Nightglass | the seed, carried from Nightglass: up a sixth, down a step, down a step, down a step; ends a third up | The neon sign from Nightglass: it snaps on a sixth above and walks back down. Stated in its own shape in every track, so the city and the night drive share one tune. |
| `highway` | Highway | the highway: up a step, up a step, up a third, down a step; ends a fourth up | The open road: the interstate, the ridge, the coast road at midnight, the overpass, the coast at dawn and the long way home. The only cell whose first two moves are both steps up. |
| `pursuit` | Pursuit | the pursuit: up a step, down a third, up a fourth, down a step; ends a step up | The chase: the tunnel run, the arcade, the heist, the getaway, the pursuit, the warehouse and the helicopter. The only cell in even eighths. |
| `montage` | Montage | the montage: up a fourth, down a step, up a third, down a step; ends a fourth up | The training: the montage, the garage rebuild, the last sprint, one more round and the golden hour. The only cell that opens with a leap of a fourth. |
| `afterglow` | Afterglow | the afterglow: down a step, up a third, down a step, down a step; ends a step down | After midnight: sundown, the radio, the motel, the diner, the pier, the payphone, the penthouse and after the fire. The only cell that opens on a dotted note. |
| `kingpin` | Kingpin | the kingpin: down a third, down a step, up a step, down a third; ends a fifth down | The other side: the informant, the stakeout, the street fight, the double cross, the crime lord, the rooftop and the last stand. The only cell that ends a fifth below where it began. |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point. On all 36 loops the last
   chord is the chord the loop restarts on.
2. **Rendered to loop.** Each track is rendered *past* its loop end, and that decay tail is summed
   back over the head of the loop. The reverb carries across the join instead of being cut at it.

## Engine notes

**RPG Maker MV / MZ** — copy the `.ogg` files into `audio/bgm/`. The loop tags are read
automatically; no plugin and no configuration. Stingers belong in `audio/me/` (victory, defeat)
or `audio/se/`.

**Godot 4** — select the `.ogg`, and in the Import dock tick **Loop** and set **Loop Offset** to the
LOOPSTART figure above divided by 44100 (Godot counts in seconds), then press **Reimport**. Each file
ends exactly at its loop end, so there is no loop-end field to fill.

**Unity** — set the clip to *Streaming* for the long tracks and *Decompress On Load* for the
stingers. Unity has no native loop-point field, so either trim to the loop region or use the
sample values above with a scripted `AudioSource.timeSamples` jump.

**GameMaker** — drop the `.ogg` in as an audio asset. Use the LOOPSTART value with
`audio_sound_loop_start()` (GameMaker counts in seconds; divide by 44100).

**Anything else** — the `.mid` files are plain Standard MIDI Format 1 and will open in any DAW
or tracker.

## How this was verified

No claim here is decorative. The pack ships with the reports that produced these numbers.

| | |
| --- | --- |
| Theory checks | **784 passed, 0 failed** across 44 tracks |
| Audio checks | **504 passed, 0 failed** |
| Distinct keys | 38 |
| Tempo range | 84–156 BPM |
| Instrument palette | 29 instruments across the whole album |
| Slots covered | 44 |
| Theme statements | 2377 across the album |
| Development forms | prime, retrograde, head, inversion, contraction, retrogradeInversion, expansion, inversion+expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free three-track preview** — **Chrome Coast**, **The Rooftop Showdown** and **Midnight Interstate**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/chrome-coast>

This record is sold on three things: Nightglass's tune in every track, the eighth-note bass drive and an electronic drum kit in
every full piece. The three free tracks carry all three. "Chrome Coast" is the title on the 808/909 kit. "The Rooftop Showdown"
is the boss fight on the Power kit. "Midnight Interstate" is the night drive on the 808/909 kit. All three open with the seed
over the pads and bring the bass in at the loop point. Open any .mid and look at the part named bass.

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
