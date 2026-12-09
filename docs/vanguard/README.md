# Vanguard: 44 Tactics RPG Music Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Vanguard: 44 Tactics RPG Music Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-09


---

# VANGUARD — A TACTICS RPG SCORE
### 44 tracks, 63:23

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 44 tracks across 44 slots, written in
one musical language from one family of 8 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **3,354** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **44 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **44 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Player phase and enemy phase: 11 battle maps

11 battle maps on this record come in two versions (the 3 boss maps are one track each). The PLAYER PHASE version is for
the player's turn, when units are moved and orders given. The ENEMY PHASE version is for the enemy's turn. There are 11 pairs (22 of the 36 full pieces):

- The Vineyard Slopes: 06 (player phase) and 07 (enemy phase)
- The Salt Flats: 08 (player phase) and 09 (enemy phase)
- The Ruined Abbey: 10 (player phase) and 11 (enemy phase)
- The Lighthouse Cliffs: 14 (player phase) and 15 (enemy phase)
- The Old Aqueduct: 16 (player phase) and 17 (enemy phase)
- The Quarry: 18 (player phase) and 19 (enemy phase)
- The Market Square: 22 (player phase) and 23 (enemy phase)
- The Palace Gardens: 24 (player phase) and 25 (enemy phase)
- The Burning Docks: 26 (player phase) and 27 (enemy phase)
- The Outer Keep: 29 (player phase) and 30 (enemy phase)
- The Battlements: 31 (player phase) and 32 (enemy phase)

The two versions of a pair share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. The enemy phase
holds every note of the player phase at the same time, pitch and length, part by part (lead, pad, bass and counter-line), and adds two things: a
drum part (parts `drum` and `kit`, from the first loop section) and a low brass colour part (part `colour`, from the second). Nothing else changes:
the shared notes carry the same velocities too, so both versions follow one dynamic shape (each loop starts quieter in its first section and rises).

Counted from the .mid files: across the 11 pairs, 7,484 notes of the player phase versions are found note for note in the enemy phase versions,
and the enemy phases add 5,064 notes of drums and colour. Each pair's two .ogg files carry the same LOOPSTART and LOOPLENGTH sample values.

So a game can switch from one version to the other on the turn change at the same playback position, or play both at once and crossfade, and the
melody and harmony carry straight on with no restart. Each version is also a complete piece on its own. Switching music on the phase change is an
old tactics game habit and is not claimed as new here; what this record adds is that the shared notes are identical in the shipped files, and checked.

## One seed

Every track on the record, from the title to the last cue, states the `vanguard` theme in its own shape: a step back, a fourth flung forward, and
two steps home. The lowland maps walk on `road`, the highland maps on `stone`, the capital and the outer keep on `crownfall`; the battlements and
every boss map turn on `foe`, the enemy commanders' cell, and the four dialogue scenes on `scheme` (the scheme, the betrayal) and `oath` (grief, resolve).

## The war

### Act I: The Banner Raised

- 01. Vanguard
- 02. The War Map
- 03. Preparations
- 04. The Quartermaster
- 05. Camp at Dusk

### Act II: The Lowland Campaign

- 06. The Vineyard Slopes (Player Phase)
- 07. The Vineyard Slopes (Enemy Phase)
- 08. The Salt Flats (Player Phase)
- 09. The Salt Flats (Enemy Phase)
- 10. The Ruined Abbey (Player Phase)
- 11. The Ruined Abbey (Enemy Phase)
- 12. The Turncoat Knight
- 13. The Scheme

### Act III: The Highlands

- 14. The Lighthouse Cliffs (Player Phase)
- 15. The Lighthouse Cliffs (Enemy Phase)
- 16. The Old Aqueduct (Player Phase)
- 17. The Old Aqueduct (Enemy Phase)
- 18. The Quarry (Player Phase)
- 19. The Quarry (Enemy Phase)
- 20. Betrayal
- 21. The Black Marshal

### Act IV: The Burning Capital

- 22. The Market Square (Player Phase)
- 23. The Market Square (Enemy Phase)
- 24. The Palace Gardens (Player Phase)
- 25. The Palace Gardens (Enemy Phase)
- 26. The Burning Docks (Player Phase)
- 27. The Burning Docks (Enemy Phase)
- 28. Grief

### Act V: The Usurper's Keep

- 29. The Outer Keep (Player Phase)
- 30. The Outer Keep (Enemy Phase)
- 31. The Battlements (Player Phase)
- 32. The Battlements (Enemy Phase)
- 33. Resolve
- 34. The Usurper

### Act VI: After the War

- 35. A New Dawn
- 36. Roll Call

### The Cues

- 37. Chapter Title
- 38. Player Phase
- 39. Enemy Phase
- 40. Chapter Clear
- 41. Defeat
- 42. Level Up
- 43. Class Change
- 44. A Unit Falls

## Loops

All 36 full pieces loop, the shortest for 61.6 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 8 cues (Chapter Title, Player Phase, Enemy Phase, Chapter Clear, Defeat, Level Up, Class Change and A Unit Falls) play once and do not loop. They have no percussion.

### Percussion

Only the enemy phase versions, the three boss maps and the title have percussion; every player phase version has none. The kit changes with the
region (counted from the .mid files):

- Act I, The Banner Raised: bass drum and snare.
- Act II, The Lowland Campaign: bass drum, snare, low floor tom, closed hi-hat and ride cymbal.
- Act III, The Highlands: bass drum, snare, low floor tom, closed hi-hat, low tom, open hi-hat, low-mid tom and ride cymbal.
- Act IV, The Burning Capital: bass drum, snare, low floor tom, closed hi-hat, high floor tom, high tom, ride cymbal and tambourine.
- Act V, The Usurper's Keep: bass drum, snare, low floor tom, closed hi-hat, low tom and open hi-hat.
- Act VI, After the War: none.

### Instruments

Every pitched part is one of 25 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

trumpet, trombone, tuba, French horn, brass section, oboe, English horn, bassoon, clarinet, flute, recorder, violin, viola, cello, contrabass, pizzicato strings, orchestral harp, string ensemble, slow strings, choir aahs, voice oohs, tubular bells, marimba, acoustic bass and harpsichord.

The `.mid` files are the real sources: load them into your own instruments to replace any part. No game or film cue is quoted anywhere on this record,
and no traditional tune is used; every tune on it was composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Vanguard | Title / main theme | A# ionian | 94 | 1:55 | 337787 / 4729022 |
|  2 | The War Map | World map | F mixolydian | 100 | 1:48 | 317520 / 4445280 |
|  3 | Preparations | Unit select | C dorian | 96 | 1:53 | 330750 / 4630500 |
|  4 | The Quartermaster | Shop | G ionian | 108 | 1:40 | 294000 / 4116000 |
|  5 | Camp at Dusk | Base camp | E lydian | 84 | 2:06 | 378000 / 5197500 |
|  6 | The Vineyard Slopes (Player Phase) | Player phase map | A ionian | 112 | 1:36 | 283500 / 3969000 |
|  7 | The Vineyard Slopes (Enemy Phase) | Enemy phase map | A ionian | 112 | 1:36 | 283500 / 3969000 |
|  8 | The Salt Flats (Player Phase) | Player phase map | D mixolydian | 120 | 1:30 | 264600 / 3704400 |
|  9 | The Salt Flats (Enemy Phase) | Enemy phase map | D mixolydian | 120 | 1:30 | 264600 / 3704400 |
| 10 | The Ruined Abbey (Player Phase) | Player phase map | G dorian | 104 | 1:44 | 305308 / 4274307 |
| 11 | The Ruined Abbey (Enemy Phase) | Enemy phase map | G dorian | 104 | 1:44 | 305308 / 4274307 |
| 12 | The Turncoat Knight | Boss map | E harmonic minor | 144 | 1:10 | 220500 / 2866500 |
| 13 | The Scheme | Dialogue | B phrygian | 76 | 2:28 | 417789 / 6127579 |
| 14 | The Lighthouse Cliffs (Player Phase) | Player phase map | C aeolian | 116 | 1:37 | 273724 / 4014621 |
| 15 | The Lighthouse Cliffs (Enemy Phase) | Enemy phase map | C aeolian | 116 | 1:37 | 273724 / 4014621 |
| 16 | The Old Aqueduct (Player Phase) | Player phase map | F dorian | 108 | 1:44 | 294000 / 4312000 |
| 17 | The Old Aqueduct (Enemy Phase) | Enemy phase map | F dorian | 108 | 1:44 | 294000 / 4312000 |
| 18 | The Quarry (Player Phase) | Player phase map | D aeolian | 124 | 1:27 | 256065 / 3584903 |
| 19 | The Quarry (Enemy Phase) | Enemy phase map | D aeolian | 124 | 1:27 | 256065 / 3584903 |
| 20 | Betrayal | Dialogue | F# aeolian | 72 | 2:37 | 441000 / 6468000 |
| 21 | The Black Marshal | Boss map | A harmonic minor | 146 | 1:09 | 217479 / 2827233 |
| 22 | The Market Square (Player Phase) | Player phase map | E mixolydian | 128 | 1:28 | 248063 / 3638250 |
| 23 | The Market Square (Enemy Phase) | Enemy phase map | E mixolydian | 128 | 1:28 | 248063 / 3638250 |
| 24 | The Palace Gardens (Player Phase) | Player phase map | B dorian | 100 | 1:53 | 317520 / 4656960 |
| 25 | The Palace Gardens (Enemy Phase) | Enemy phase map | B dorian | 100 | 1:53 | 317520 / 4656960 |
| 26 | The Burning Docks (Player Phase) | Player phase map | C# phrygian | 132 | 1:22 | 240545 / 3367637 |
| 27 | The Burning Docks (Enemy Phase) | Enemy phase map | C# phrygian | 132 | 1:22 | 240545 / 3367637 |
| 28 | Grief | Dialogue | D aeolian | 66 | 2:51 | 481091 / 7056000 |
| 29 | The Outer Keep (Player Phase) | Player phase map | G harmonic minor | 120 | 1:34 | 264600 / 3880800 |
| 30 | The Outer Keep (Enemy Phase) | Enemy phase map | G harmonic minor | 120 | 1:34 | 264600 / 3880800 |
| 31 | The Battlements (Player Phase) | Player phase map | F aeolian | 136 | 1:16 | 233471 / 3112941 |
| 32 | The Battlements (Enemy Phase) | Enemy phase map | F aeolian | 136 | 1:16 | 233471 / 3112941 |
| 33 | Resolve | Dialogue | F ionian | 84 | 2:14 | 378000 / 5544000 |
| 34 | The Usurper | Final boss map | D harmonic minor | 152 | 1:06 | 208895 / 2715631 |
| 35 | A New Dawn | Ending | D ionian | 88 | 2:08 | 360818 / 5292000 |
| 36 | Roll Call | Credits | G mixolydian | 100 | 1:41 | 317520 / 4127760 |
| 37 | Chapter Title | Chapter title | C ionian | 100 | 0:16 | one-shot |
| 38 | Player Phase | Player phase | A ionian | 120 | 0:14 | one-shot |
| 39 | Enemy Phase | Enemy phase | E aeolian | 120 | 0:12 | one-shot |
| 40 | Chapter Clear | Chapter clear | D ionian | 112 | 0:14 | one-shot |
| 41 | Defeat | Defeat stinger | D aeolian | 66 | 0:21 | one-shot |
| 42 | Level Up | Level up | F ionian | 120 | 0:15 | one-shot |
| 43 | Class Change | Class change | G lydian | 108 | 0:18 | one-shot |
| 44 | A Unit Falls | Unit lost | B aeolian | 60 | 0:23 | one-shot |

## The theme family

Everything here grows from **8 themes written in code**, one seed and seven cells beside it:
`vanguard` takes a step back, flings a fourth forward and comes two steps home: the company that marches first, on every track.
`command` climbs two thirds, each checked by a step: the title, preparations, the quartermaster, the credits and the chapter cues.
`road` walks up and keeps going: the Lowland Campaign.
`stone` drops a long note and climbs back: the Highlands.
`crownfall` falls in four even notes: the Burning Capital and the Usurper's Keep.
`foe` drops a fourth in quick notes: the enemy commanders, in every boss map and the enemy phase cue.
`oath` lifts a held note and settles: camp, grief, resolve, the ending, the class change and a fallen unit.
`scheme` takes a short step and a long fall, twice: the scheme and the betrayal.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `vanguard` | The Vanguard | the vanguard: down a step, up a fourth, down a step, down a step; ends where it began | The company that marches first: a step back, a fourth flung forward, and two steps home. Stated in its own shape in every track, from the title to the last cue. |
| `command` | The Command | the command: up a third, down a step, up a third, down a step; ends a third up | Orders given at the map table: two climbing thirds, each checked by a step. The title, preparations, the quartermaster, the credits and the chapter cues. |
| `road` | The Road | the road: up a step, up a step, up a third, down a step; ends a fourth up | The Lowland Campaign: vineyards and salt flats, a line that walks up and keeps going. |
| `stone` | The Stone | the stone: down a third, down a step, up a fourth, down a step; ends a step down | The Highlands: cliffs, an aqueduct and a quarry, a long note dropped and a climb back. |
| `crownfall` | The Crownfall | the crownfall: down a step, down a third, down a step, up a third; ends a third down | The Burning Capital and the Usurper's Keep: an even fall of four equal notes, then a third back up. |
| `foe` | The Foe | the foe: down a fourth, up a step, up a step, down a third; ends a fourth down | The enemy commanders: a fourth dropped in quick notes. Every boss map and the enemy phase cue. |
| `oath` | The Oath | the oath: up a third, down a step, down a step, up a step; ends a step up | What the company swore: a held note lifted a third and settling. Camp, grief, resolve, the ending, the class change and a fallen unit. |
| `scheme` | The Scheme | the scheme: up a step, down a third, up a step, down a third; ends a third down | The plot behind the war: a short step and a long fall, twice. The scheme and the betrayal. |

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
| Distinct keys | 28 |
| Tempo range | 60–152 BPM |
| Instrument palette | 26 instruments across the whole album |
| Slots covered | 44 |
| Theme statements | 3354 across the album |
| Development forms | prime, inversion, contraction, head, retrogradeInversion, retrograde, expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free four-track preview** — **The Outer Keep (Enemy Phase)**, **The Outer Keep (Player Phase)**, **The Usurper** and **The War Map**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/vanguard>

This record is sold on its pairs: 11 battle maps in a player phase and an enemy phase version that share every note of the player phase. The four
free tracks are "The Outer Keep (Enemy Phase)" and "The Outer Keep (Player Phase)" (one whole pair: open both .mid files and compare the lead, pad,
bass and counter parts), "The Usurper" (the final boss map) and "The War Map" (the world map).

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
