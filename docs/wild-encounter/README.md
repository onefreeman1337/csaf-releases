# Wild Encounter: 51 Monster Taming RPG Music Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Wild Encounter: 51 Monster Taming RPG Music Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-11


---

# WILD ENCOUNTER — A MONSTER-TAMING RPG SCORE
### 51 tracks, 69:06

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 51 tracks across 51 slots, written in
one musical language from one family of 8 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **4,824** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **51 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **51 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Eight league leaders, two versions each: 16 of the 45 full pieces

Every one of the 8 league leaders on this record comes in two versions:

- the **BATTLE** version, for the fight;
- the **FINAL PHASE** version, for when the leader sends out the last monster.

The two versions of a leader share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. They are
layers of one piece. The FINAL PHASE holds every note of the battle at the same time, pitch, length and velocity, part by part (lead, pad,
bass, counter-line and the low drum part `drum`), and adds two parts: a high percussion part (part `kit`) and a brass part playing an
arpeggio in every bar (part `colour`), both from the first loop bar. Nothing else changes.

- **The Verdant Leader** (27, 28): flute lead; the battle's drum part is low tom; the final phase adds snare and maracas and the brass section.
- **The Tide Leader** (29, 30): violin lead; the battle's drum part is bass drum; the final phase adds snare and cabasa and the French horn.
- **The Ember Leader** (31, 32): trumpet lead; the battle's drum part is bass drum; the final phase adds snare, closed hi-hat and cowbell and the trombone.
- **The Stone Leader** (33, 34): clarinet lead; the battle's drum part is low floor tom; the final phase adds snare and high floor tom and the brass section.
- **The Storm Leader** (35, 36): square lead; the battle's drum part is bass drum; the final phase adds snare, closed hi-hat and claves and the brass section.
- **The Frost Leader** (37, 38): piccolo lead; the battle's drum part is bass drum; the final phase adds side stick and open triangle and the French horn.
- **The Shade Leader** (39, 40): celesta lead; the battle's drum part is low floor tom; the final phase adds ride cymbal and ride bell and the trombone.
- **The Dragon Leader** (41, 42): oboe lead; the battle's drum part is bass drum and low tom; the final phase adds snare and high tom and the brass section.

Counted from the .mid files: across the 8 leaders, 7,702 notes of the battle versions are found note for note in the final
phase versions, which add 3,504 percussion hits and 1,296 brass notes. Each leader's two .ogg files carry the same LOOPSTART and
LOOPLENGTH sample values.

So a game can switch from the battle to the final phase at the same playback position when the last monster comes out, or play both at once
in sync and fade the final phase in, and the melody and harmony carry straight on with no restart. Each version is also a complete piece on
its own. Changing the music for a leader's last monster is a genre habit and is not claimed as new here; what this record adds is that the
shared notes are identical in the shipped files, and checked.

## One seed

Every track on the record, from the title to the last jingle, states the `encounter` theme in its own shape: four quick notes up and back,
then a held one. Each track is also built on one of seven cells beside it:

- `route` (up a step, up a step, up a step, down a third; ends a step up): Wild Encounter, Meadow Route, Forest Route, Coast Route, The Mountain Pass, Desert Route, Marsh Route, Snowfield Route, Night Route, Wild Victory and Level Up.
- `hometown` (up a third, down a step, down a step, up a third; ends a third up): Willowmere, The Professor's Lab, The Market, Saltmeadow Harbour, Cragmoor, Sunreach, Frosthollow and The League City.
- `clash` (down a step, down a step, up a fourth, down a third; ends a step down): A Wild Monster Appears, Tamer Battle and It Broke Free.
- `leader` (down a third, up a fourth, down a step, up a step; ends a step up): The Verdant Leader (Battle), The Verdant Leader (Final Phase), The Tide Leader (Battle), The Tide Leader (Final Phase), The Ember Leader (Battle), The Ember Leader (Final Phase), The Stone Leader (Battle), The Stone Leader (Final Phase), The Storm Leader (Battle), The Storm Leader (Final Phase), The Frost Leader (Battle), The Frost Leader (Final Phase), The Shade Leader (Battle), The Shade Leader (Final Phase), The Dragon Leader (Battle), The Dragon Leader (Final Phase), The Champion, Final Battle and Badge Won.
- `rival` (up a step, down a third, up a third, down a third; ends a step down): The Rival and Rival Battle.
- `legend` (up a fifth, down a step, down a third, down a step; ends where it began): The Legendary Encounter and Evolution.
- `bond` (up a step, up a third, down a step, down a step; ends a step up): The Rest House, The Storage Box, Tamer Victory, The Long Way Home, Caught! and Fully Healed.

## The journey

### Home

- 01. Wild Encounter
- 02. Willowmere
- 03. The Professor's Lab
- 04. The Rival
- 05. The Rest House
- 06. The Market
- 07. The Storage Box

### The Routes

- 08. Meadow Route
- 09. Forest Route
- 10. Coast Route
- 11. The Mountain Pass
- 12. Desert Route
- 13. Marsh Route
- 14. Snowfield Route
- 15. Night Route

### The Towns

- 16. Saltmeadow Harbour
- 17. Cragmoor
- 18. Sunreach
- 19. Frosthollow
- 20. The League City

### The Battles

- 21. A Wild Monster Appears
- 22. Wild Victory
- 23. Tamer Battle
- 24. Tamer Victory
- 25. Rival Battle
- 26. The Legendary Encounter

### The League

- 27. The Verdant Leader (Battle)
- 28. The Verdant Leader (Final Phase)
- 29. The Tide Leader (Battle)
- 30. The Tide Leader (Final Phase)
- 31. The Ember Leader (Battle)
- 32. The Ember Leader (Final Phase)
- 33. The Stone Leader (Battle)
- 34. The Stone Leader (Final Phase)
- 35. The Storm Leader (Battle)
- 36. The Storm Leader (Final Phase)
- 37. The Frost Leader (Battle)
- 38. The Frost Leader (Final Phase)
- 39. The Shade Leader (Battle)
- 40. The Shade Leader (Final Phase)
- 41. The Dragon Leader (Battle)
- 42. The Dragon Leader (Final Phase)

### The Champion

- 43. The Champion
- 44. Final Battle
- 45. The Long Way Home

### The Jingles

- 46. Caught!
- 47. It Broke Free
- 48. Fully Healed
- 49. Level Up
- 50. Evolution
- 51. Badge Won

## Loops

All 45 full pieces loop, the shortest for 58.4 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 6 jingles (Caught!, It Broke Free, Fully Healed, Level Up, Evolution and Badge Won) play once and do not loop. They have no percussion.

### Percussion

35 of the full pieces have percussion, every sound from the General MIDI drum kit; 10 have none (Willowmere, The Professor's Lab, The Rest House, The Storage Box, Saltmeadow Harbour, Cragmoor, Sunreach, Frosthollow, The Champion and The Long Way Home).
The league leaders are listed above; the others:

- Wild Encounter: bass drum, snare and closed hi-hat.
- The Rival: bass drum, snare and closed hi-hat.
- The Market: bass drum, side stick and maracas.
- Meadow Route: bass drum, side stick and tambourine.
- Forest Route: low tom, high wood block and low wood block.
- Coast Route: bass drum, open high conga and cabasa.
- The Mountain Pass: snare, low floor tom and ride cymbal.
- Desert Route: tambourine, high bongo and low conga.
- Marsh Route: bass drum, cabasa and low wood block.
- Snowfield Route: bass drum, ride bell and open triangle.
- Night Route: side stick, low floor tom and ride cymbal.
- The League City: bass drum, snare, closed hi-hat and open hi-hat.
- A Wild Monster Appears: bass drum, snare and closed hi-hat.
- Wild Victory: bass drum and snare.
- Tamer Battle: bass drum, snare, closed hi-hat and cowbell.
- Tamer Victory: bass drum, snare and tambourine.
- Rival Battle: bass drum, snare and ride cymbal.
- The Legendary Encounter: bass drum, low floor tom and high floor tom.
- Final Battle: bass drum, snare, low floor tom and closed hi-hat.

### Instruments

Every pitched part is one of 30 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

acoustic grand piano, celesta, vibraphone, marimba, tubular bells, nylon string guitar, steel string guitar, acoustic bass, violin, viola, cello, pizzicato strings, orchestral harp, string ensemble, slow strings, choir aahs, trumpet, trombone, tuba, French horn, brass section, oboe, bassoon, clarinet, piccolo, flute, recorder, whistle, ocarina and square lead.

The `.mid` files are the real sources: load them into your own instruments to replace any part. No game, film or series theme is quoted
anywhere on this record, and no traditional tune is used; every tune on it was composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Wild Encounter | Title | D ionian | 120 | 1:30 | 264600 / 3704400 |
|  2 | Willowmere | Hometown | G ionian | 92 | 1:57 | 345130 / 4831827 |
|  3 | The Professor's Lab | Lab | F mixolydian | 104 | 1:44 | 305308 / 4274307 |
|  4 | The Rival | Rival | A dorian | 128 | 1:24 | 248063 / 3472875 |
|  5 | The Rest House | Healing house | F ionian | 84 | 2:02 | 378000 / 5008500 |
|  6 | The Market | Shop | A# ionian | 112 | 1:36 | 283500 / 3969000 |
|  7 | The Storage Box | Storage box | E lydian | 96 | 1:58 | 330750 / 4851000 |
|  8 | Meadow Route | Route | D ionian | 120 | 1:30 | 264600 / 3704400 |
|  9 | Forest Route | Route | E dorian | 108 | 1:40 | 294000 / 4116000 |
| 10 | Coast Route | Route | A mixolydian | 116 | 1:33 | 273724 / 3832138 |
| 11 | The Mountain Pass | Route | F ionian | 112 | 1:36 | 283500 / 3969000 |
| 12 | Desert Route | Route | E harmonic minor | 112 | 1:36 | 283500 / 3969000 |
| 13 | Marsh Route | Route | C aeolian | 100 | 1:48 | 317520 / 4445280 |
| 14 | Snowfield Route | Route | A# lydian | 104 | 1:44 | 305308 / 4274307 |
| 15 | Night Route | Route | D dorian | 96 | 1:53 | 330750 / 4630500 |
| 16 | Saltmeadow Harbour | Town | D mixolydian | 100 | 1:48 | 317520 / 4445280 |
| 17 | Cragmoor | Town | A# ionian | 88 | 1:59 | 360818 / 4871046 |
| 18 | Sunreach | Town | A dorian | 96 | 1:53 | 330750 / 4630500 |
| 19 | Frosthollow | Town | E lydian | 80 | 2:06 | 396900 / 5159700 |
| 20 | The League City | League city | F ionian | 116 | 1:33 | 273724 / 3832138 |
| 21 | A Wild Monster Appears | Wild battle | E aeolian | 152 | 1:03 | 208895 / 2576368 |
| 22 | Wild Victory | Wild victory | C ionian | 124 | 1:27 | 256065 / 3584903 |
| 23 | Tamer Battle | Tamer battle | B dorian | 156 | 1:05 | 203538 / 2646000 |
| 24 | Tamer Victory | Tamer victory | G mixolydian | 120 | 1:34 | 264600 / 3880800 |
| 25 | Rival Battle | Rival battle | D aeolian | 160 | 1:05 | 198450 / 2646000 |
| 26 | The Legendary Encounter | Legendary battle | C harmonic minor | 132 | 1:25 | 240545 / 3528000 |
| 27 | The Verdant Leader (Battle) | Leader battle | G mixolydian | 136 | 1:16 | 233471 / 3112941 |
| 28 | The Verdant Leader (Final Phase) | Leader final phase | G mixolydian | 136 | 1:16 | 233471 / 3112941 |
| 29 | The Tide Leader (Battle) | Leader battle | D ionian | 140 | 1:14 | 226800 / 3024000 |
| 30 | The Tide Leader (Final Phase) | Leader final phase | D ionian | 140 | 1:14 | 226800 / 3024000 |
| 31 | The Ember Leader (Battle) | Leader battle | E dorian | 148 | 1:10 | 214541 / 2860540 |
| 32 | The Ember Leader (Final Phase) | Leader final phase | E dorian | 148 | 1:10 | 214541 / 2860540 |
| 33 | The Stone Leader (Battle) | Leader battle | C aeolian | 132 | 1:22 | 240545 / 3367637 |
| 34 | The Stone Leader (Final Phase) | Leader final phase | C aeolian | 132 | 1:22 | 240545 / 3367637 |
| 35 | The Storm Leader (Battle) | Leader battle | A lydian | 152 | 1:08 | 208895 / 2785263 |
| 36 | The Storm Leader (Final Phase) | Leader final phase | A lydian | 152 | 1:08 | 208895 / 2785263 |
| 37 | The Frost Leader (Battle) | Leader battle | B dorian | 138 | 1:15 | 230087 / 3067826 |
| 38 | The Frost Leader (Final Phase) | Leader final phase | B dorian | 138 | 1:15 | 230087 / 3067826 |
| 39 | The Shade Leader (Battle) | Leader battle | D harmonic minor | 136 | 1:16 | 233471 / 3112941 |
| 40 | The Shade Leader (Final Phase) | Leader final phase | D harmonic minor | 136 | 1:16 | 233471 / 3112941 |
| 41 | The Dragon Leader (Battle) | Leader battle | C# phrygian | 148 | 1:13 | 214541 / 3003567 |
| 42 | The Dragon Leader (Final Phase) | Leader final phase | C# phrygian | 148 | 1:13 | 214541 / 3003567 |
| 43 | The Champion | Champion | D ionian | 84 | 2:09 | 378000 / 5292000 |
| 44 | Final Battle | Final battle | A harmonic minor | 160 | 1:05 | 198450 / 2646000 |
| 45 | The Long Way Home | Ending | C ionian | 88 | 2:08 | 360818 / 5292000 |
| 46 | Caught! | Caught | C ionian | 132 | 0:16 | one-shot |
| 47 | It Broke Free | Broke free | E aeolian | 120 | 0:12 | one-shot |
| 48 | Fully Healed | Healed | F ionian | 96 | 0:19 | one-shot |
| 49 | Level Up | Level up | G ionian | 132 | 0:13 | one-shot |
| 50 | Evolution | Evolution | D lydian | 100 | 0:19 | one-shot |
| 51 | Badge Won | Badge won | A# ionian | 116 | 0:12 | one-shot |

## The theme family

Everything here grows from **8 themes written in code**, one seed and 7 cells beside it:
`encounter` goes up a third and a step and back: every track.
`route` up a step, up a step, up a step, down a third; ends a step up: The road out of town.
`hometown` up a third, down a step, down a step, up a third; ends a third up: Where the journey starts and every town after it.
`clash` down a step, down a step, up a fourth, down a third; ends a step down: A battle starting.
`leader` down a third, up a fourth, down a step, up a step; ends a step up: A league leader stepping onto the field.
`rival` up a step, down a third, up a third, down a third; ends a step down: The other tamer from your hometown.
`legend` up a fifth, down a step, down a third, down a step; ends where it began: The monster in the old stories.
`bond` up a step, up a third, down a step, down a step; ends a step up: You and your first partner.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `encounter` | The Encounter | the encounter: up a third, up a step, down a step, down a third; ends where it began | Something moving in the tall grass: four quick notes up and back, and a held one. Stated in its own shape in every track, from the title to the last jingle. |
| `route` | The Route | the route: up a step, up a step, up a step, down a third; ends a step up | The road out of town: three steps walked up and a third let go. The eight routes, the title, the victories and the ending. |
| `hometown` | The Hometown | the hometown: up a third, down a step, down a step, up a third; ends a third up | Where the journey starts and every town after it: a third up, two steps settling, a third up again. The six towns, the lab and the market. |
| `clash` | The Clash | the clash: down a step, down a step, up a fourth, down a third; ends a step down | A battle starting: two quick steps down and a fourth thrown up. The wild battle, the tamer battle, the rival battle and the final battle. |
| `leader` | The Leader | the leader: down a third, up a fourth, down a step, up a step; ends a step up | A league leader stepping onto the field: a third dropped, a fourth climbed, a turn. All eight league leaders and the champion. |
| `rival` | The Rival | the rival: up a step, down a third, up a third, down a third; ends a step down | The other tamer from your hometown: a step forward and a third back, twice. The rival's theme and the rival battle. |
| `legend` | The Legend | the legend: up a fifth, down a step, down a third, down a step; ends where it began | The monster in the old stories: a slow fifth climbed and a long way down. The legendary encounter, the mountain pass and the champion's hall. |
| `bond` | The Bond | the bond: up a step, up a third, down a step, down a step; ends a step up | You and your first partner: a step, a third, and two steps home. The rest house, the storage box, the victories, the ending and two of the jingles. |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point. On all 45 loops the last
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
| Theory checks | **914 passed, 0 failed** across 51 tracks |
| Audio checks | **594 passed, 0 failed** |
| Distinct keys | 25 |
| Tempo range | 80–160 BPM |
| Instrument palette | 30 instruments across the whole album |
| Slots covered | 51 |
| Theme statements | 4824 across the album |
| Development forms | prime, retrogradeInversion, contraction, head, inversion, retrograde, expansion, retrogradeInversion+expansion, inversion+expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free five-track preview** — **The Ember Leader (Final Phase)**, **The Ember Leader (Battle)**, **Meadow Route**, **A Wild Monster Appears** and **Wild Encounter**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/wild-encounter>

This record is sold on its journey and its leaders: 8 league leaders in a battle and a final phase version that share every note of the battle.
The five free tracks are "The Ember Leader" in both versions (one whole leader: open the two .mid files and compare the lead, pad, bass,
counter and drum parts), "Meadow Route", "A Wild Monster Appears" (the wild battle) and "Wild Encounter" (the title).

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
