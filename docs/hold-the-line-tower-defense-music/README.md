# Hold The Line: 44 Tower Defense and Strategy Music Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Hold The Line: 44 Tower Defense and Strategy Music Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Store page:** https://csaf.itch.io/music-library  
**Docs published:** 2026-12-05


---

# HOLD THE LINE — A TOWER DEFENSE & STRATEGY SCORE
### 44 tracks, 59:19

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 44 tracks across 44 slots, written in
one musical language from one family of 8 hand-authored themes. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **4,086** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **44 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **44 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Build and wave: thirteen pairs

Every battlefield on this record, and the endless mode, comes in two versions. The BUILD version is for the calm phase between waves, when the player
places and upgrades towers. The WAVE version is for the fight. There are 13 pairs (26 of the 36 full pieces):

- The Mill Road: 05 (build) and 06 (wave)
- The Ford: 07 (build) and 08 (wave)
- Watch Hill: 09 (build) and 10 (wave)
- The Fen Causeway: 12 (build) and 13 (wave)
- Willow Gate: 14 (build) and 15 (wave)
- The Reed Bridge: 16 (build) and 17 (wave)
- The Switchback: 19 (build) and 20 (wave)
- The Snowbound Fort: 21 (build) and 22 (wave)
- The Iron Gate: 23 (build) and 24 (wave)
- The Ashen Field: 26 (build) and 27 (wave)
- The Breach: 28 (build) and 29 (wave)
- The Inner Ward: 30 (build) and 31 (wave)
- The Last Stand: 33 (build) and 34 (wave)

The two versions of a pair share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. The wave holds every
note of the build at the same time, pitch and length, part by part (lead, pad, bass and counter-line), and adds two things: war drums (parts `drum` and
`kit`, from the first loop section) and a brass or bell colour part (part `colour`, from the second). Nothing else changes: the shared notes carry
the same velocities too, so both versions follow one dynamic shape (each loop starts quieter in its first section and rises).

Counted from the .mid files: across the 13 pairs, 9,796 notes of the build versions are found note for note in the wave versions, and the waves add
6,196 notes of drums and colour. Each pair's two .ogg files carry the same LOOPSTART and LOOPLENGTH sample values.

So a game can play both versions at once and crossfade between them, or switch from one to the other at the same playback position, and the
melody and harmony carry straight on. Each version is also a complete piece on its own. Crossfading two versions of one piece is an old game music
technique and is not claimed as new here; what this record adds is that the shared notes are identical in the shipped files, and checked.

## One banner

Every track on the record, from the title to the last cue, states the `banner` theme in its own shape: a fourth thrown upward, one step more, and two
thirds back down to where it started. Each region of the campaign also has its own cell, and every boss wave turns on `horde`, the enemy's cell.

## The campaign

### Act I: The Crown Calls

- 01. Hold the Line
- 02. The War Table
- 03. Council of Captains
- 04. The Armoury

### Act II: The Border Marches

- 05. The Mill Road (Build)
- 06. The Mill Road (Wave)
- 07. The Ford (Build)
- 08. The Ford (Wave)
- 09. Watch Hill (Build)
- 10. Watch Hill (Wave)
- 11. The Warlord of the Marches

### Act III: The Fenwood

- 12. The Fen Causeway (Build)
- 13. The Fen Causeway (Wave)
- 14. Willow Gate (Build)
- 15. Willow Gate (Wave)
- 16. The Reed Bridge (Build)
- 17. The Reed Bridge (Wave)
- 18. The Bog Witch

### Act IV: The Iron Pass

- 19. The Switchback (Build)
- 20. The Switchback (Wave)
- 21. The Snowbound Fort (Build)
- 22. The Snowbound Fort (Wave)
- 23. The Iron Gate (Build)
- 24. The Iron Gate (Wave)
- 25. The Mountain King

### Act V: The Black Citadel

- 26. The Ashen Field (Build)
- 27. The Ashen Field (Wave)
- 28. The Breach (Build)
- 29. The Breach (Wave)
- 30. The Inner Ward (Build)
- 31. The Inner Ward (Wave)
- 32. The Shadow Throne

### Act VI: The Last Stand

- 33. The Last Stand (Build)
- 34. The Last Stand (Wave)
- 35. The Kingdom Holds
- 36. Roll of Honour

### The Cues

- 37. Wave Incoming
- 38. Wave Cleared
- 39. The Boss Approaches
- 40. The Gate Is Breached
- 41. Tower Raised
- 42. Victory
- 43. Defeat
- 44. Three Stars

## Loops

All 36 full pieces loop, the shortest for 61.6 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the banner
once, and the loop point sits after that opening, so in a game the opening plays once.
The 8 cues (Wave Incoming, Wave Cleared, The Boss Approaches, The Gate Is Breached, Tower Raised, Victory, Defeat and Three Stars) play once and do not loop. They have no percussion.

### Percussion

Only the wave versions, the four boss waves and the title have percussion; every build version has none. The kit changes with the region
(counted from the .mid files):

- Act I, The Crown Calls: bass drum and snare.
- Act II, The Border Marches: bass drum, snare and closed hi-hat.
- Act III, The Fenwood: bass drum, low floor tom, high floor tom, low tom, low-mid tom, high tom and tambourine.
- Act IV, The Iron Pass: bass drum, snare, low floor tom, closed hi-hat, high floor tom, low tom and ride cymbal.
- Act V, The Black Citadel: bass drum, snare, low floor tom, closed hi-hat, low tom, open hi-hat and high tom.
- Act VI, The Last Stand: bass drum, snare, closed hi-hat and low tom.

### Instruments

Every pitched part is one of 22 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

trumpet, trombone, tuba, French horn, brass section, oboe, bassoon, clarinet, flute, violin, viola, cello, contrabass, pizzicato strings, orchestral harp, string ensemble, slow strings, choir aahs, voice oohs, tubular bells, acoustic bass and harpsichord.

The `.mid` files are the real sources: load them into your own instruments to replace any part. No game or film cue is quoted anywhere on this record,
and no traditional tune is used; every tune on it was composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Hold the Line | Title / main theme | D ionian | 96 | 1:53 | 330750 / 4630500 |
|  2 | The War Table | Campaign map | G mixolydian | 92 | 2:03 | 345130 / 5061913 |
|  3 | Council of Captains | Briefing | E dorian | 76 | 2:28 | 417789 / 6127579 |
|  4 | The Armoury | Upgrades | C ionian | 104 | 1:44 | 305308 / 4274307 |
|  5 | The Mill Road (Build) | Build phase | F ionian | 112 | 1:36 | 283500 / 3969000 |
|  6 | The Mill Road (Wave) | Wave | F ionian | 112 | 1:36 | 283500 / 3969000 |
|  7 | The Ford (Build) | Build phase | A mixolydian | 120 | 1:30 | 264600 / 3704400 |
|  8 | The Ford (Wave) | Wave | A mixolydian | 120 | 1:30 | 264600 / 3704400 |
|  9 | Watch Hill (Build) | Build phase | G ionian | 104 | 1:44 | 305308 / 4274307 |
| 10 | Watch Hill (Wave) | Wave | G ionian | 104 | 1:44 | 305308 / 4274307 |
| 11 | The Warlord of the Marches | Boss wave | D harmonic minor | 144 | 1:10 | 220500 / 2866500 |
| 12 | The Fen Causeway (Build) | Build phase | E dorian | 108 | 1:44 | 294000 / 4312000 |
| 13 | The Fen Causeway (Wave) | Wave | E dorian | 108 | 1:44 | 294000 / 4312000 |
| 14 | Willow Gate (Build) | Build phase | B aeolian | 116 | 1:37 | 273724 / 4014621 |
| 15 | Willow Gate (Wave) | Wave | B aeolian | 116 | 1:37 | 273724 / 4014621 |
| 16 | The Reed Bridge (Build) | Build phase | A dorian | 124 | 1:27 | 256065 / 3584903 |
| 17 | The Reed Bridge (Wave) | Wave | A dorian | 124 | 1:27 | 256065 / 3584903 |
| 18 | The Bog Witch | Boss wave | F# phrygian | 138 | 1:13 | 230087 / 2991130 |
| 19 | The Switchback (Build) | Build phase | C aeolian | 112 | 1:41 | 283500 / 4158000 |
| 20 | The Switchback (Wave) | Wave | C aeolian | 112 | 1:41 | 283500 / 4158000 |
| 21 | The Snowbound Fort (Build) | Build phase | D phrygian | 100 | 1:53 | 317520 / 4656960 |
| 22 | The Snowbound Fort (Wave) | Wave | D phrygian | 100 | 1:53 | 317520 / 4656960 |
| 23 | The Iron Gate (Build) | Build phase | G aeolian | 128 | 1:24 | 248063 / 3472875 |
| 24 | The Iron Gate (Wave) | Wave | G aeolian | 128 | 1:24 | 248063 / 3472875 |
| 25 | The Mountain King | Boss wave | E harmonic minor | 146 | 1:09 | 217479 / 2827233 |
| 26 | The Ashen Field (Build) | Build phase | A harmonic minor | 116 | 1:33 | 273724 / 3832138 |
| 27 | The Ashen Field (Wave) | Wave | A harmonic minor | 116 | 1:33 | 273724 / 3832138 |
| 28 | The Breach (Build) | Build phase | D phrygian | 132 | 1:22 | 240545 / 3367637 |
| 29 | The Breach (Wave) | Wave | D phrygian | 132 | 1:22 | 240545 / 3367637 |
| 30 | The Inner Ward (Build) | Build phase | F aeolian | 124 | 1:27 | 256065 / 3584903 |
| 31 | The Inner Ward (Wave) | Wave | F aeolian | 124 | 1:27 | 256065 / 3584903 |
| 32 | The Shadow Throne | Final boss wave | C harmonic minor | 152 | 1:06 | 208895 / 2715631 |
| 33 | The Last Stand (Build) | Build phase | D aeolian | 136 | 1:21 | 233471 / 3346411 |
| 34 | The Last Stand (Wave) | Wave | D aeolian | 136 | 1:21 | 233471 / 3346411 |
| 35 | The Kingdom Holds | Ending | D ionian | 88 | 2:03 | 360818 / 5051455 |
| 36 | Roll of Honour | Credits | G mixolydian | 100 | 1:44 | 317520 / 4286520 |
| 37 | Wave Incoming | Wave incoming | E aeolian | 120 | 0:12 | one-shot |
| 38 | Wave Cleared | Wave cleared | G ionian | 108 | 0:15 | one-shot |
| 39 | The Boss Approaches | Boss warning | C harmonic minor | 96 | 0:14 | one-shot |
| 40 | The Gate Is Breached | Life lost | A aeolian | 112 | 0:14 | one-shot |
| 41 | Tower Raised | Tower built | F ionian | 120 | 0:17 | one-shot |
| 42 | Victory | Victory stinger | D ionian | 112 | 0:14 | one-shot |
| 43 | Defeat | Defeat stinger | D aeolian | 66 | 0:21 | one-shot |
| 44 | Three Stars | Perfect score | A# ionian | 116 | 0:17 | one-shot |

## The theme family

Everything here grows from **8 hand-authored themes**, one seed and seven cells beside it:
`banner` throws a fourth upward, takes one step more and comes back down by thirds to where it started: the call to arms, on every track.
`rampart` holds a note in place between its neighbours, then lifts: the wall, the war table and the last stand.
`crown` climbs by thirds and bows at the top: the court, the title and the ending.
`march` takes a dotted step forward: the Border Marches.
`fen` dips a third and slowly returns: the Fenwood.
`iron` drops a half note by a fourth: the Iron Pass.
`citadel` goes three steps down and leaps a fifth out: the Black Citadel.
`horde` leaps up a fifth in quick notes: the enemy, in every boss wave.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `banner` | The Banner | the banner: up a fourth, up a step, down a third, down a third; ends where it began | The kingdom's call to arms: a fourth thrown upward, one step more, and two thirds back down to where it started. Stated in its own shape in every track, from the title to the last cue. |
| `rampart` | The Rampart | the rampart: up a step, down a step, up a step, up a third; ends a fourth up | The wall itself: a note held in place by its neighbours, then a lift. The war table, the council and the endless last stand. |
| `crown` | The Crown | the crown: up a third, up a third, up a step, down a fourth; ends a third up | The court and the realm at peace: a climb by thirds that bows at the top. The title, the armoury, the ending and the credits. |
| `march` | The March | the march: up a third, up a step, up a step, down a third; ends a third up | The Border Marches: farmland and mill roads, a dotted step forward. |
| `fen` | The Fen | the fen: down a third, up a step, down a step, up a third; ends where it began | The Fenwood: reeds and standing water, a long dip and a slow return. |
| `iron` | The Iron | the iron: down a fourth, up a third, down a step, up a step; ends a step down | The Iron Pass: a half note dropped a fourth, the hardest cell on the record. |
| `citadel` | The Citadel | the citadel: down a step, down a step, down a step, up a fifth; ends a step up | The Black Citadel: three steps down into the dark and one leap out of it. |
| `horde` | The Horde | the horde: up a fifth, down a step, down a third, down a step; ends where it began | The enemy: the only cell that opens with a leap up a fifth in quick notes. Every boss wave and the wave-incoming cue. |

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
| Distinct keys | 22 |
| Tempo range | 66–152 BPM |
| Instrument palette | 23 instruments across the whole album |
| Slots covered | 44 |
| Theme statements | 4086 across the album |
| Development forms | prime, retrograde, head, inversion, contraction, retrogradeInversion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free four-track preview** — **The Iron Gate (Wave)**, **The Iron Gate (Build)**, **The Shadow Throne** and **The War Table**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/music-library>

This record is sold on its pairs: every battlefield in a build version and a wave version that share every note of the build. The four free tracks are
"The Iron Gate (Wave)" and "The Iron Gate (Build)" (one whole pair: open both .mid files and compare the lead, pad, bass and counter parts), "The Shadow
Throne" (the final boss wave) and "The War Table" (the campaign map).

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
