# Field Orders: A Second World War Game Score, Ten Theatres in a March, a Battle and an Aftermath Version — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Field Orders: A Second World War Game Score, Ten Theatres in a March, a Battle and an Aftermath Version  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Store page:** https://csaf.itch.io/field-orders  
**Docs published:** 2026-12-15


---

# FIELD ORDERS — A SECOND WORLD WAR GAME SCORE
### 45 tracks, 72:48

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 45 tracks across 45 slots, written in
one musical language from one family of 7 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **5,593** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **45 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **45 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Ten theatres, three versions each: 30 of the 40 full pieces

Every one of the 10 theatres of war on this record comes in three versions, one per mission state:

- the **MARCH** version, for the advance;
- the **BATTLE** version, for the fight;
- the **AFTERMATH** version, for the quiet after it.

The three versions of a theatre share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. They are
layers of one piece. The AFTERMATH is the lowest layer: the lead, the pad, the bass and the counter-line. The MARCH holds every note of the
aftermath at the same time, pitch, length and velocity, part by part, and adds the theatre's field drum (part `drum`, from the first loop
section). The BATTLE holds every note of the march and adds the battery (part `kit`) and one brass instrument (part `colour`), both from the
first loop section. Nothing else changes.

- **The Beach Landing** (06, 07, 08): trumpet lead; the march adds acoustic bass drum and snare; the battle adds low floor tom and high tom and the brass section.
- **The Hedgerows** (09, 10, 11): French horn lead; the march adds bass drum and snare; the battle adds low floor tom and low tom and the trombone.
- **The Winter Forest** (12, 13, 14): oboe lead; the march adds acoustic bass drum and snare; the battle adds low floor tom and open triangle and the brass section.
- **The Occupied Town** (15, 16, 17): tango accordion lead; the march adds bass drum and side stick; the battle adds snare and closed hi-hat and the muted trumpet.
- **The Desert** (18, 19, 20): clarinet lead; the march adds acoustic bass drum and snare; the battle adds low tom and tambourine and the brass section.
- **The Mountain Line** (21, 22, 23): violin lead; the march adds bass drum and snare; the battle adds low floor tom and low-mid tom and the trumpet.
- **The Ruined City** (24, 25, 26): viola lead; the march adds acoustic bass drum and snare; the battle adds low floor tom and high floor tom and the brass section.
- **The Atlantic Convoy** (27, 28, 29): English horn lead; the march adds acoustic bass drum and snare; the battle adds low floor tom and ride cymbal and the trombone.
- **The Air War** (30, 31, 32): piccolo lead; the march adds bass drum and snare; the battle adds low tom and high tom and the trumpet.
- **The Jungle Islands** (33, 34, 35): flute lead; the march adds acoustic bass drum and low tom; the battle adds high wood block and low wood block and the brass section.

Counted from the .mid files: across the 10 theatres, 7,406 notes of the aftermath versions are found note for note in the march
versions, which add 4,158 field drum hits; every note of the march versions is found in the battle versions, which add
3,948 battery hits and 3,504 brass notes. Each theatre's three .ogg files carry the same LOOPSTART and LOOPLENGTH sample values.

So a game can step from one state to the next at the same playback position (the advance starts, contact, the area is taken), or play all three
at once in sync and fade the upper layers in and out, and the melody and harmony carry straight on with no restart. Each version is also a
complete piece on its own. Layered music for game states is an old habit and is not claimed as new here; what this record adds is that the shared
notes are identical in the shipped files, and checked.

## One seed

Every track on the record, from the title to the last cue, states the `orders` theme in its own shape: a dotted call climbing two thirds, then the
drop back to where it started. The Western Front (the beach landing, the hedgerows, the winter forest, the occupied town) turns on `advance`; the
South and East (the desert, the mountain line, the ruined city) on `line`; Sea, Sky and Islands (the Atlantic convoy, the air war, the jungle
islands) on `tide`; the war room, the briefing, the radio room and the reinforcement cue on `signal`; the field hospital, letters home, the
memorial and the long road home on `home`; the title, the barracks, the medal ceremony and the objective and victory cues on `medal`.

## The campaign

### Orders

- 01. Field Orders
- 02. The War Room
- 03. The Briefing
- 04. The Barracks
- 05. The Radio Room

### The Western Front

- 06. The Beach Landing (March)
- 07. The Beach Landing (Battle)
- 08. The Beach Landing (Aftermath)
- 09. The Hedgerows (March)
- 10. The Hedgerows (Battle)
- 11. The Hedgerows (Aftermath)
- 12. The Winter Forest (March)
- 13. The Winter Forest (Battle)
- 14. The Winter Forest (Aftermath)
- 15. The Occupied Town (March)
- 16. The Occupied Town (Battle)
- 17. The Occupied Town (Aftermath)

### The South and East

- 18. The Desert (March)
- 19. The Desert (Battle)
- 20. The Desert (Aftermath)
- 21. The Mountain Line (March)
- 22. The Mountain Line (Battle)
- 23. The Mountain Line (Aftermath)
- 24. The Ruined City (March)
- 25. The Ruined City (Battle)
- 26. The Ruined City (Aftermath)

### Sea, Sky and Islands

- 27. The Atlantic Convoy (March)
- 28. The Atlantic Convoy (Battle)
- 29. The Atlantic Convoy (Aftermath)
- 30. The Air War (March)
- 31. The Air War (Battle)
- 32. The Air War (Aftermath)
- 33. The Jungle Islands (March)
- 34. The Jungle Islands (Battle)
- 35. The Jungle Islands (Aftermath)

### After

- 36. The Field Hospital
- 37. Letters Home
- 38. The Memorial
- 39. The Medal Ceremony
- 40. The Long Road Home

### The Cues

- 41. Objective Taken
- 42. Reinforcements
- 43. Mission Failed
- 44. Victory
- 45. Defeat

## Loops

All 40 full pieces loop, the shortest for 84.0 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 5 cues (Objective Taken, Reinforcements, Mission Failed, Victory and Defeat) play once and do not loop. They have no percussion.

### Percussion

Every aftermath version has none. The march and battle versions carry their theatre's own drums (listed above); of the other pieces,
Field Orders (bass drum, snare, low floor tom and high floor tom); The War Room (bass drum, side stick, pedal hi-hat and low wood block); The Barracks (bass drum, side stick, pedal hi-hat and ride cymbal); The Radio Room (bass drum, snare and closed hi-hat); The Medal Ceremony (bass drum, snare, low floor tom and open triangle); The Long Road Home (acoustic bass drum, side stick and ride cymbal) have percussion,
and The Briefing, The Field Hospital, Letters Home and The Memorial have none.

### Instruments

Every pitched part is one of 29 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

acoustic grand piano, marimba, harmonica, tango accordion, nylon string guitar, acoustic bass, violin, viola, cello, contrabass, tremolo strings, pizzicato strings, orchestral harp, timpani, string ensemble, slow strings, choir aahs, trumpet, trombone, tuba, muted trumpet, French horn, brass section, oboe, English horn, bassoon, clarinet, piccolo and flute.

The `.mid` files are the real sources: load them into your own instruments to replace any part. No anthem, hymn, bugle call, march or song of the
period is quoted anywhere on this record, and no traditional tune is used; every tune on it was composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Field Orders | Title screen | A# ionian | 108 | 1:40 | 294000 / 4116000 |
|  2 | The War Room | Menu / war room map | D dorian | 96 | 1:53 | 330750 / 4630500 |
|  3 | The Briefing | Mission briefing | A aeolian | 92 | 1:57 | 345130 / 4831827 |
|  4 | The Barracks | Barracks / rest | G mixolydian | 112 | 1:36 | 283500 / 3969000 |
|  5 | The Radio Room | Radio room | E dorian | 104 | 1:44 | 305308 / 4274307 |
|  6 | The Beach Landing (March) | March | D dorian | 112 | 1:36 | 283500 / 3969000 |
|  7 | The Beach Landing (Battle) | Battle | D dorian | 112 | 1:36 | 283500 / 3969000 |
|  8 | The Beach Landing (Aftermath) | Aftermath | D dorian | 112 | 1:36 | 283500 / 3969000 |
|  9 | The Hedgerows (March) | March | A aeolian | 104 | 1:44 | 305308 / 4274307 |
| 10 | The Hedgerows (Battle) | Battle | A aeolian | 104 | 1:44 | 305308 / 4274307 |
| 11 | The Hedgerows (Aftermath) | Aftermath | A aeolian | 104 | 1:44 | 305308 / 4274307 |
| 12 | The Winter Forest (March) | March | E harmonic minor | 96 | 1:53 | 330750 / 4630500 |
| 13 | The Winter Forest (Battle) | Battle | E harmonic minor | 96 | 1:53 | 330750 / 4630500 |
| 14 | The Winter Forest (Aftermath) | Aftermath | E harmonic minor | 96 | 1:53 | 330750 / 4630500 |
| 15 | The Occupied Town (March) | March | G aeolian | 108 | 1:40 | 294000 / 4116000 |
| 16 | The Occupied Town (Battle) | Battle | G aeolian | 108 | 1:40 | 294000 / 4116000 |
| 17 | The Occupied Town (Aftermath) | Aftermath | G aeolian | 108 | 1:40 | 294000 / 4116000 |
| 18 | The Desert (March) | March | E phrygian | 108 | 1:40 | 294000 / 4116000 |
| 19 | The Desert (Battle) | Battle | E phrygian | 108 | 1:40 | 294000 / 4116000 |
| 20 | The Desert (Aftermath) | Aftermath | E phrygian | 108 | 1:40 | 294000 / 4116000 |
| 21 | The Mountain Line (March) | March | G mixolydian | 100 | 1:48 | 317520 / 4445280 |
| 22 | The Mountain Line (Battle) | Battle | G mixolydian | 100 | 1:48 | 317520 / 4445280 |
| 23 | The Mountain Line (Aftermath) | Aftermath | G mixolydian | 100 | 1:48 | 317520 / 4445280 |
| 24 | The Ruined City (March) | March | C harmonic minor | 92 | 1:57 | 345130 / 4831827 |
| 25 | The Ruined City (Battle) | Battle | C harmonic minor | 92 | 1:57 | 345130 / 4831827 |
| 26 | The Ruined City (Aftermath) | Aftermath | C harmonic minor | 92 | 1:57 | 345130 / 4831827 |
| 27 | The Atlantic Convoy (March) | March | B aeolian | 96 | 1:53 | 330750 / 4630500 |
| 28 | The Atlantic Convoy (Battle) | Battle | B aeolian | 96 | 1:53 | 330750 / 4630500 |
| 29 | The Atlantic Convoy (Aftermath) | Aftermath | B aeolian | 96 | 1:53 | 330750 / 4630500 |
| 30 | The Air War (March) | March | A# lydian | 120 | 1:30 | 264600 / 3704400 |
| 31 | The Air War (Battle) | Battle | A# lydian | 120 | 1:30 | 264600 / 3704400 |
| 32 | The Air War (Aftermath) | Aftermath | A# lydian | 120 | 1:30 | 264600 / 3704400 |
| 33 | The Jungle Islands (March) | March | C# dorian | 104 | 1:44 | 305308 / 4274307 |
| 34 | The Jungle Islands (Battle) | Battle | C# dorian | 104 | 1:44 | 305308 / 4274307 |
| 35 | The Jungle Islands (Aftermath) | Aftermath | C# dorian | 104 | 1:44 | 305308 / 4274307 |
| 36 | The Field Hospital | Field hospital | F aeolian | 80 | 2:21 | 396900 / 5821200 |
| 37 | Letters Home | Letters home | F ionian | 96 | 1:51 | 330750 / 4547813 |
| 38 | The Memorial | Memorial | D aeolian | 76 | 2:28 | 417789 / 6127579 |
| 39 | The Medal Ceremony | Medal ceremony | D# ionian | 104 | 1:44 | 305308 / 4274307 |
| 40 | The Long Road Home | Credits | C ionian | 96 | 1:58 | 330750 / 4851000 |
| 41 | Objective Taken | Objective taken | C ionian | 120 | 0:14 | one-shot |
| 42 | Reinforcements | Reinforcements | G mixolydian | 116 | 0:12 | one-shot |
| 43 | Mission Failed | Mission failed | D aeolian | 72 | 0:20 | one-shot |
| 44 | Victory | Victory | D# ionian | 112 | 0:15 | one-shot |
| 45 | Defeat | Defeat | C harmonic minor | 76 | 0:22 | one-shot |

## The theme family

Everything here grows from **7 themes written in code**, one seed and six cells beside it:
`orders` climbs two thirds on a dotted call and drops home: every track.
`signal` taps, steps back and climbs: the war room, the briefing, the radio room and the reinforcement cue.
`advance` steps forward evenly and gains a third: the Western Front.
`line` gives ground a step at a time and wins a third back: the South and East.
`tide` swells a third and settles a step, twice: Sea, Sky and Islands.
`home` falls a third and climbs back slowly: the field hospital, letters home, the memorial and the long road home.
`medal` climbs and rises again on a held note: the title, the barracks, the ceremony and the objective and victory cues.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `orders` | The Orders | the orders: up a third, up a third, down a fourth, down a step; ends where it began | A dotted call climbing two thirds, then the drop back to where it started. Stated in its own shape in every track, from the title to the last cue. |
| `signal` | The Signal | the signal: up a step, down a step, up a third, up a step; ends a fourth up | Short taps and a climb, like a message coming through. The war room, the briefing, the radio room and the reinforcement cues. |
| `advance` | The Advance | the advance: up a step, up a step, up a third, down a step; ends a fourth up | The Western Front (the beach landing, the hedgerows, the winter forest, the occupied town): even steps forward and a third gained. |
| `line` | The Line | the line: down a step, down a step, down a step, up a third; ends a step down | The South and East (the desert, the mountain line, the ruined city): a held note giving ground, then a third won back. |
| `tide` | The Tide | the tide: up a third, down a step, up a third, down a step; ends a third up | Sea, Sky and Islands (the Atlantic convoy, the air war, the jungle islands): two swells, each one settling a step. |
| `home` | The Way Home | the way home: down a third, up a step, up a step, down a step; ends a step down | After (the field hospital, letters home, the memorial, the long road home): slow even notes, a fall and a climb back. |
| `medal` | The Medal | the medal: up a third, up a step, down a step, up a third; ends a fifth up | The honours: a third, a step and a held rise. The barracks, the medal ceremony, the objective and victory cues. |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point. On all 40 loops the last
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
| Theory checks | **808 passed, 0 failed** across 45 tracks |
| Audio checks | **525 passed, 0 failed** |
| Distinct keys | 17 |
| Tempo range | 72–120 BPM |
| Instrument palette | 29 instruments across the whole album |
| Slots covered | 45 |
| Theme statements | 5593 across the album |
| Development forms | head, prime, inversion, retrograde, contraction, retrogradeInversion, expansion, prime+expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free five-track preview** — **The Beach Landing (Battle)**, **The Beach Landing (March)**, **The Beach Landing (Aftermath)**, **Field Orders** and **The Memorial**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/field-orders>

This record is sold on its theatres: 10 theatres of war in a march, a battle and an aftermath version that share every note of the layer
below. The five free tracks are "The Beach Landing" in all three versions (one whole theatre: open the three .mid files and compare the lead,
pad, bass and counter parts), "Field Orders" (the title) and "The Memorial".

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
