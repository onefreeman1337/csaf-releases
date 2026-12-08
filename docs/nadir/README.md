# Nadir: An Action RPG Descent Score — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Nadir: An Action RPG Descent Score  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Store page:** https://csaf.itch.io/nadir  
**Docs published:** 2026-12-08


---

# NADIR — AN ACTION RPG DESCENT SCORE
### 44 tracks, 78:09

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 44 tracks across 44 slots, written in
one musical language from one family of 6 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **3,110** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **44 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **44 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## One tune across the dark

The seed theme of this record, `kindle`, is the seed of Ashen Realm, the soulslike album: the same shape (up a third, down a
step, up a step, up a step) and the same rhythm, in each track's own key and mode.
It is stated in its own shape in every one of the 44 tracks here (174 statements counted in the .mid files), so a
game that uses both records has one tune running from the bonfire to the bottom of the abyss.

## The modes darken level by level

The record is a descent in six levels. Each track is in one church mode, and every pitched note sits inside it
(0 of 33737 pitched notes outside their track's mode, counted in the .mid files). Score each mode by its
brightness (lydian 6, ionian 5, mixolydian 4, dorian 3, aeolian 2, phrygian 1) and every level down averages darker than the
level above it. The abyss is phrygian only. The way back up returns to the bright modes.

- Level 1, The Town Above: 6 full pieces, modes mixolydian and ionian and lydian (brightness 4.67), no drums.
- Level 2, The Catacombs: 5 full pieces, modes dorian and aeolian (brightness 2.8), 2.65 drum hits per loop bar.
- Level 3, The Caves: 5 full pieces, modes aeolian and dorian (brightness 2.2), 5.1 drum hits per loop bar.
- Level 4, The Forgotten Temple: 5 full pieces, modes aeolian and phrygian (brightness 1.4), 7.97 drum hits per loop bar.
- Level 5, The Burning Deep: 5 full pieces, modes phrygian and aeolian (brightness 1.2), 12.06 drum hits per loop bar.
- Level 6, The Abyss: 6 full pieces, modes phrygian (brightness 1), 20.71 drum hits per loop bar.

## The drums gather weight

The town has no drums. From the cellar door down, every full piece has a drum part on the Orchestral kit of the GeneralUser GS
soundfont (bank 128, preset 48): 26 of the 35 full pieces. Each level has one pattern for its halls and a
heavier one for its fights, and the drum hits per loop bar rise on every level down (the figures above, counted in the .mid
files). The low drum plays from the loop point; the rest of the kit and a crash arrive with the second section. The way back
up and the cues have no drums.
In your own instruments the kit is a program change on MIDI channel 10 (48), so it can be swapped for any drum map.

## The descent

### The Town Above

- 01. Nadir
- 02. The Burned Town
- 03. The Healer's House
- 04. The Smithy
- 05. The Well at Dusk
- 06. The Graveyard Road

### The Catacombs

- 07. The Cellar Door (Orchestral kit)
- 08. The Catacombs (Orchestral kit)
- 09. Candles in the Crypt (Orchestral kit)
- 10. The Restless Dead (Orchestral kit)
- 11. The Warden of Bones (Orchestral kit)

### The Caves

- 12. The Weeping Caves (Orchestral kit)
- 13. The Glowworm Grotto (Orchestral kit)
- 14. The Fungal Deep (Orchestral kit)
- 15. Things in the Dark (Orchestral kit)
- 16. The Broodmother (Orchestral kit)

### The Forgotten Temple

- 17. The Forgotten Temple (Orchestral kit)
- 18. The Hall of Idols (Orchestral kit)
- 19. The Flooded Vault (Orchestral kit)
- 20. The Cult (Orchestral kit)
- 21. The High Priest (Orchestral kit)

### The Burning Deep

- 22. The Burning Deep (Orchestral kit)
- 23. The Lava Bridges (Orchestral kit)
- 24. The Furnace Gate (Orchestral kit)
- 25. The Fire Below (Orchestral kit)
- 26. The Lord of Cinders (Orchestral kit)

### The Abyss

- 27. The Abyss (Orchestral kit)
- 28. The Bottomless Dark (Orchestral kit)
- 29. Voices Below (Orchestral kit)
- 30. The Maw (Orchestral kit)
- 31. The Lord Below (Orchestral kit)
- 32. Against the Dark (Orchestral kit)

### The Way Back Up

- 33. Daylight Again
- 34. The Town Rebuilt
- 35. End Credits

### The Cues

- 36. Level Up
- 37. Victory
- 38. You Have Fallen
- 39. A Waypoint
- 40. Treasure
- 41. A Rare Find
- 42. Something Stirs
- 43. Deeper Still
- 44. The Way Home

## Loops

All 35 full pieces loop, the shortest for 67.2 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
theme once, and the loop point sits after that opening, so in a game the opening plays once.
The 9 cues (Level Up, Victory, You Have Fallen, A Waypoint, Treasure, A Rare Find, Something Stirs, Deeper Still and The Way Home) play once and do not loop.

### Instruments

Every pitched part is one of 30 General MIDI programs, named here by their General MIDI names. The drums are the
General MIDI drum note numbers (second bass drum, bass drum, snare, low floor tom, high floor tom, low tom and crash cymbal) played on the Orchestral kit, which renders them as its own sounds. All of it is rendered through the GeneralUser GS soundfont.

Strings and plucked: steel-string guitar, nylon-string guitar, dulcimer, harp, violin, viola, cello, contrabass, tremolo strings, slow strings and synth strings.
Winds, brass and bells: flute, oboe, cor anglais, bassoon, clarinet, French horn, trombone, tuba, celesta and tubular bells.
Voices, pads and basses: choir aahs, voice oohs, synth voice, bowed glass, halo pad, sweep pad, space voice, acoustic bass and fretless bass.

The `.mid` files are the real sources: load them into your own instruments to replace any part. Written for action RPG
descents; no game, film or composer is imitated and no outside tune is quoted. The seed theme is Ashen Realm's own, carried over; the other five themes were composed for this record.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Nadir | Title / main theme | D mixolydian | 84 | 2:09 | 378000 / 5292000 |
|  2 | The Burned Town | Town / village | G mixolydian | 76 | 2:22 | 417789 / 5849053 |
|  3 | The Healer's House | Healer | F ionian | 70 | 2:34 | 453600 / 6350400 |
|  4 | The Smithy | Shop | C ionian | 92 | 1:57 | 345130 / 4831827 |
|  5 | The Well at Dusk | Dusk | A lydian | 66 | 2:44 | 481091 / 6735273 |
|  6 | The Graveyard Road | Road | E mixolydian | 80 | 2:15 | 396900 / 5556600 |
|  7 | The Cellar Door | Threshold | A dorian | 72 | 2:30 | 441000 / 6174000 |
|  8 | The Catacombs | Dungeon | D dorian | 78 | 2:18 | 407077 / 5699077 |
|  9 | Candles in the Crypt | Crypt | B dorian | 66 | 2:44 | 481091 / 6735273 |
| 10 | The Restless Dead | Battle | E dorian | 132 | 1:22 | 240545 / 3367637 |
| 11 | The Warden of Bones | Boss | C aeolian | 120 | 1:30 | 264600 / 3704400 |
| 12 | The Weeping Caves | Cave | F aeolian | 64 | 2:49 | 496125 / 6945750 |
| 13 | The Glowworm Grotto | Grotto | G dorian | 70 | 2:34 | 453600 / 6350400 |
| 14 | The Fungal Deep | Fungal cave | C# aeolian | 74 | 2:26 | 429081 / 6007135 |
| 15 | Things in the Dark | Ambush | A aeolian | 138 | 1:18 | 230087 / 3221217 |
| 16 | The Broodmother | Lair boss | D# aeolian | 126 | 1:30 | 252000 / 3696000 |
| 17 | The Forgotten Temple | Temple | B aeolian | 68 | 2:39 | 466941 / 6537177 |
| 18 | The Hall of Idols | Idol hall | E phrygian | 72 | 2:37 | 441000 / 6468000 |
| 19 | The Flooded Vault | Vault | G# aeolian | 62 | 2:54 | 512129 / 7169806 |
| 20 | The Cult | Cult battle | F# phrygian | 140 | 1:21 | 226800 / 3326400 |
| 21 | The High Priest | Priest boss | C phrygian | 116 | 1:37 | 273724 / 4014621 |
| 22 | The Burning Deep | Inferno | D phrygian | 76 | 2:28 | 417789 / 6127579 |
| 23 | The Lava Bridges | Bridge | A phrygian | 84 | 2:14 | 378000 / 5544000 |
| 24 | The Furnace Gate | Furnace | F aeolian | 80 | 2:21 | 396900 / 5821200 |
| 25 | The Fire Below | Fire battle | G phrygian | 144 | 1:18 | 220500 / 3234000 |
| 26 | The Lord of Cinders | Fire boss | C# phrygian | 124 | 1:31 | 256065 / 3755612 |
| 27 | The Abyss | Abyss | F phrygian | 60 | 3:08 | 529200 / 7761600 |
| 28 | The Bottomless Dark | Void | B phrygian | 66 | 2:51 | 481091 / 7056000 |
| 29 | Voices Below | Voices | D# phrygian | 70 | 2:34 | 453600 / 6350400 |
| 30 | The Maw | Abyss battle | A# phrygian | 148 | 1:16 | 214541 / 3146594 |
| 31 | The Lord Below | Final boss | E phrygian | 132 | 1:25 | 240545 / 3528000 |
| 32 | Against the Dark | Desperate battle | G# phrygian | 150 | 1:12 | 211680 / 2963520 |
| 33 | Daylight Again | Daylight | D ionian | 80 | 2:15 | 396900 / 5556600 |
| 34 | The Town Rebuilt | Ending | G ionian | 72 | 2:30 | 441000 / 6174000 |
| 35 | End Credits | Credits | A mixolydian | 88 | 2:03 | 360818 / 5051455 |
| 36 | Level Up | Level-up stinger | C ionian | 112 | 0:15 | one-shot |
| 37 | Victory | Victory stinger | D mixolydian | 104 | 0:18 | one-shot |
| 38 | You Have Fallen | Defeat stinger | E phrygian | 60 | 0:28 | one-shot |
| 39 | A Waypoint | Waypoint sting | A dorian | 84 | 0:17 | one-shot |
| 40 | Treasure | Item sting | F lydian | 112 | 0:20 | one-shot |
| 41 | A Rare Find | Rare find sting | G ionian | 96 | 0:22 | one-shot |
| 42 | Something Stirs | Alert sting | B phrygian | 120 | 0:14 | one-shot |
| 43 | Deeper Still | New region stinger | C# aeolian | 76 | 0:22 | one-shot |
| 44 | The Way Home | Return sting | F# mixolydian | 92 | 0:17 | one-shot |

## The theme family

Everything here grows from **6 themes written in code**, one seed carried from the bonfire and five themes of the descent:
`kindle` rises a third and climbs on: Ashen Realm's own bonfire, carried down.
`lantern` climbs two steps, drops a third and steps up: the town above.
`stair` walks three steps down in even eighths: the way down.
`bone` falls a third twice: the dead and the dark.
`brand` opens with a dotted leap of a fourth and falls back: the fire below.
`maw` falls a fifth over four moves: the bottom.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `kindle` | Kindle | the seed, carried from Ashen Realm: up a third, down a step, up a step, up a step; ends a fourth up | The bonfire from Ashen Realm, carried down: the healer's house, the well at dusk, the glowworm grotto, voices below, against the dark and the town rebuilt open on it, and it is stated in its own shape in every track. |
| `lantern` | Lantern | the lantern: up a step, up a step, down a third, up a step; ends a step up | The town above: the title, the burned town, the smithy, daylight again and the end credits. The only cell whose first two moves are both steps up. |
| `stair` | Stair | the stair: down a step, down a step, down a step, up a third; ends a step down | The way down: the graveyard road, the cellar door, the catacombs and the candles in the crypt. The only cell that opens with three steps down, and the only one in even eighths. |
| `bone` | Bone | the bone: down a third, up a step, down a third, up a step; ends a third down | The dead and the dark: the restless dead, the warden of bones, the weeping caves, the fungal deep, things in the dark, the forgotten temple and the flooded vault. The only cell that falls a third twice. |
| `brand` | Brand | the brand: up a fourth, down a step, down a step, down a step; ends where it began | The fire below: the hall of idols, the cult, the burning deep, the lava bridges, the furnace gate and the fire below. The only cell that opens with a leap of a fourth, and the only one that opens on a dotted note. |
| `maw` | Maw | the maw: down a fourth, down a step, up a third, down a third; ends a fifth down | The bottom: the broodmother, the high priest, the lord of cinders, the abyss, the bottomless dark, the maw and the lord below. The only cell that ends a fifth below where it began. |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point. On all 35 loops the last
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
| Theory checks | **782 passed, 0 failed** across 44 tracks |
| Audio checks | **501 passed, 0 failed** |
| Distinct keys | 35 |
| Tempo range | 60–150 BPM |
| Instrument palette | 31 instruments across the whole album |
| Slots covered | 44 |
| Theme statements | 3110 across the album |
| Development forms | prime, retrograde, head, inversion, retrogradeInversion, contraction, expansion, retrograde+expansion, prime+expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free three-track preview** — **Nadir**, **The Restless Dead** and **The Fire Below**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/nadir>

This record is sold on three things: Ashen Realm's tune in every track, modes that darken level by level, and drums that
gather weight on the way down. The three free tracks are three depths. "Nadir" is the title in the town above, in mixolydian
with no drums. "The Restless Dead" is the first fight, in the catacombs, in dorian on the lightest fight beat. "The Fire Below"
is a fight in the burning deep, in phrygian on a war beat. All three open with the seed over the pads.

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
