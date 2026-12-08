# Oathfield: A Medieval War Epic Score — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Oathfield: A Medieval War Epic Score  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-08


---

# OATHFIELD — A MEDIEVAL WAR EPIC SCORE
### 44 tracks, 80:50

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 44 tracks across 44 slots, written in
one musical language from one family of 6 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **3,134** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **44 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **44 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## One oath across the campaign

The seed theme of this record, `banner`, is the seed of The Long Campaign, the high fantasy campaign album: the same shape (up a
fourth, down a step, up a third, down a step, as scale steps) and the same rhythm, in each track's own key and mode.
It is stated in its own shape in every one of the 44 tracks here (165 statements counted in the .mid files), so a
game that uses both records carries the oath of the campaign into the war it ends in.

## Voices in every track, and no brass

A choir, voice oohs or synth voice part sounds in all 44 tracks (14247 voice notes counted in the .mid files). There is no
brass anywhere on this record and no timpani: 0 notes on General MIDI programs 56 to 63 or 47. The calls are carried by pipes,
voices and strings instead. That is on purpose: the other orchestral albums from the same studio lean on brass (counted in their
own .mid files: Ironmarch 30 of 42 tracks, The Long Campaign 23 of 50, Wayfarer 16 of 42), so this one is
orchestrated differently from them.

## The field drum

The oath, the pyre and the return have no drums. From the muster to the last stand, every full piece has a drum part on the
Orchestral kit of the GeneralUser GS soundfont (bank 128, preset 48): 23 of the 36 full pieces, with the snare as the field drum.
Each act has one pattern for its camps and one heavier pattern for its fights, and the drum hits per loop bar rise act by act
through the war (counted in the .mid files):

- Act 1, The Oath: 5 full pieces, no drums.
- Act 2, The Muster: 5 full pieces, 3.71 drum hits per loop bar.
- Act 3, The March: 6 full pieces, 6.46 drum hits per loop bar.
- Act 4, The Siege: 6 full pieces, 9.32 drum hits per loop bar.
- Act 5, The Field: 6 full pieces, 13.1 drum hits per loop bar.
- Act 6, The Pyre: 4 full pieces, no drums.
- Act 7, The Return: 4 full pieces, no drums.

The low drum plays from the loop point; the rest of the kit and a crash arrive with the second section. The cues have no drums.
In your own instruments the kit is a program change on MIDI channel 10 (48), so it can be swapped for any drum map.
(None of Ironmarch, The Long Campaign or Wayfarer has a drum kit part: 0, 0 and 0 tracks.)

## Every note in its mode

Each track is in one church mode, and every pitched note sits inside it (0 of 33892 pitched notes outside their track's mode,
counted in the .mid files). No chord is borrowed from another mode.

## The war, act by act

### The Oath

- 01. Oathfield
- 02. The War Council
- 03. The Herald
- 04. The Oath Sworn
- 05. The Eve of War

### The Muster

- 06. The Levy (Orchestral kit)
- 07. The Armourer (Orchestral kit)
- 08. Banners Raised (Orchestral kit)
- 09. The Camp (Orchestral kit)
- 10. First Blood (Orchestral kit)

### The March

- 11. The Long Column (Orchestral kit)
- 12. The River Crossing (Orchestral kit)
- 13. The Burned Villages (Orchestral kit)
- 14. The Night March (Orchestral kit)
- 15. Ambush in the Pass (Orchestral kit)
- 16. The Outriders (Orchestral kit)

### The Siege

- 17. The Siege Camp (Orchestral kit)
- 18. Before the Walls (Orchestral kit)
- 19. The Sappers (Orchestral kit)
- 20. The Sortie (Orchestral kit)
- 21. The Breach (Orchestral kit)
- 22. The Gatehouse (Orchestral kit)

### The Field

- 23. The Field of Banners (Orchestral kit)
- 24. The Shieldwall (Orchestral kit)
- 25. The Charge (Orchestral kit)
- 26. The Champion (Orchestral kit)
- 27. The Turning of the Day (Orchestral kit)
- 28. The Last Stand (Orchestral kit)

### The Pyre

- 29. The Fallen
- 30. The Pyre
- 31. The Vigil
- 32. The Lament

### The Return

- 33. The Road Home
- 34. The Bells of the City
- 35. The Crowning
- 36. End Credits

### The Cues

- 37. Victory
- 38. The Field Is Lost
- 39. Level Up
- 40. Rally
- 41. Retreat
- 42. A New Front
- 43. Spoils
- 44. The Oath Kept

## Loops

All 36 full pieces loop, the shortest for 66.3 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
theme once, and the loop point sits after that opening, so in a game the opening plays once.
The 8 cues (Victory, The Field Is Lost, Level Up, Rally, Retreat, A New Front, Spoils and The Oath Kept) play once and do not loop.

### Instruments

Every pitched part is one of 28 General MIDI programs, named here by their General MIDI names. The drums are the
General MIDI drum note numbers (bass drum, snare, low floor tom, high floor tom and crash cymbal) played on the Orchestral kit, which renders them as its own sounds. All of it is rendered through the GeneralUser GS soundfont.

Pipes and reeds: piccolo, flute, recorder, pan flute, whistle, oboe, cor anglais, clarinet and bassoon.
Strings, plucked and struck: nylon-string guitar (the lute part), dulcimer, harpsichord, harp, tubular bells, celesta, violin, viola, cello, contrabass, tremolo strings and slow strings.
Voices, pads and basses: choir aahs, voice oohs, synth voice, bowed glass, halo pad, acoustic bass and fretless bass.

The `.mid` files are the real sources: load them into your own instruments to replace any part. Written for fantasy war
campaigns; no game, film or composer is imitated and no outside tune is quoted. The seed theme is The Long Campaign's own, carried over; the other five themes were composed for this record.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Oathfield | Title / main theme | D dorian | 80 | 2:15 | 396900 / 5556600 |
|  2 | The War Council | War council | A aeolian | 68 | 3:00 | 466941 / 7471059 |
|  3 | The Herald | Herald | G mixolydian | 88 | 2:03 | 360818 / 5051455 |
|  4 | The Oath Sworn | Final / sacred place | E dorian | 66 | 2:51 | 481091 / 7056000 |
|  5 | The Eve of War | Eve of battle | C aeolian | 64 | 3:11 | 496125 / 7938000 |
|  6 | The Levy | Levy | A mixolydian | 96 | 1:53 | 330750 / 4630500 |
|  7 | The Armourer | Shop | F dorian | 92 | 1:57 | 345130 / 4831827 |
|  8 | Banners Raised | Banners | A# mixolydian | 104 | 1:44 | 305308 / 4274307 |
|  9 | The Camp | Camp | G dorian | 76 | 2:22 | 417789 / 5849053 |
| 10 | First Blood | Skirmish | E aeolian | 132 | 1:22 | 240545 / 3367637 |
| 11 | The Long Column | Column march | C dorian | 100 | 1:48 | 317520 / 4445280 |
| 12 | The River Crossing | Crossing | F mixolydian | 92 | 1:57 | 345130 / 4831827 |
| 13 | The Burned Villages | Aftermath | D aeolian | 72 | 2:57 | 441000 / 7350000 |
| 14 | The Night March | Night march | G aeolian | 88 | 2:03 | 360818 / 5051455 |
| 15 | Ambush in the Pass | Ambush | B dorian | 138 | 1:18 | 230087 / 3221217 |
| 16 | The Outriders | Pursuit | F# aeolian | 144 | 1:15 | 220500 / 3087000 |
| 17 | The Siege Camp | Siege camp | B aeolian | 76 | 2:41 | 417789 / 6684632 |
| 18 | Before the Walls | The walls | E phrygian | 72 | 2:50 | 441000 / 7056000 |
| 19 | The Sappers | Tunnel | A phrygian | 84 | 2:26 | 378000 / 6048000 |
| 20 | The Sortie | Sortie | C# aeolian | 140 | 1:17 | 226800 / 3175200 |
| 21 | The Breach | Breach | F phrygian | 148 | 1:13 | 214541 / 3003567 |
| 22 | The Gatehouse | Boss | C phrygian | 120 | 1:42 | 264600 / 4233600 |
| 23 | The Field of Banners | Battlefield | A dorian | 96 | 1:53 | 330750 / 4630500 |
| 24 | The Shieldwall | Shieldwall | G# aeolian | 132 | 1:22 | 240545 / 3367637 |
| 25 | The Charge | Charge | E dorian | 150 | 1:12 | 211680 / 2963520 |
| 26 | The Champion | Duel | D phrygian | 128 | 1:24 | 248063 / 3472875 |
| 27 | The Turning of the Day | Turning point | C mixolydian | 84 | 2:14 | 378000 / 5544000 |
| 28 | The Last Stand | Final battle | F aeolian | 152 | 1:11 | 208895 / 2924526 |
| 29 | The Fallen | Fallen | E aeolian | 60 | 3:32 | 529200 / 8820000 |
| 30 | The Pyre | Pyre | C dorian | 58 | 3:39 | 547448 / 9124138 |
| 31 | The Vigil | Vigil | A# aeolian | 62 | 3:25 | 512129 / 8535484 |
| 32 | The Lament | Lament | F phrygian | 56 | 3:47 | 567000 / 9450000 |
| 33 | The Road Home | Homeward | D ionian | 92 | 1:57 | 345130 / 4831827 |
| 34 | The Bells of the City | Bells | F lydian | 84 | 2:09 | 378000 / 5292000 |
| 35 | The Crowning | Ceremony | G ionian | 76 | 2:28 | 417789 / 6127579 |
| 36 | End Credits | Credits | E mixolydian | 88 | 2:03 | 360818 / 5051455 |
| 37 | Victory | Victory stinger | D mixolydian | 104 | 0:18 | one-shot |
| 38 | The Field Is Lost | Defeat stinger | E phrygian | 60 | 0:27 | one-shot |
| 39 | Level Up | Level-up stinger | C ionian | 112 | 0:15 | one-shot |
| 40 | Rally | Rally sting | A dorian | 120 | 0:14 | one-shot |
| 41 | Retreat | Retreat sting | B aeolian | 84 | 0:17 | one-shot |
| 42 | A New Front | New region stinger | F# mixolydian | 92 | 0:17 | one-shot |
| 43 | Spoils | Item sting | G lydian | 112 | 0:20 | one-shot |
| 44 | The Oath Kept | Save sting | F ionian | 80 | 0:21 | one-shot |

## The theme family

Everything here grows from **6 themes written in code**, one seed carried from the campaign and five themes of the war:
`banner` rises a fourth, steps back, rises a third and steps back: The Long Campaign's own oath, carried into its war.
`levy` climbs three steps and drops a third: the call to arms.
`column` rises a third twice, a step back each time: the army on the road.
`rampart` opens with a fall of a fourth and climbs back: the walls.
`clash` climbs a third and a step, then falls a fourth: the fighting.
`pyre` falls a fifth over four moves: the cost.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `banner` | Banner | the seed, carried from The Long Campaign: up a fourth, down a step, up a third, down a step; ends a fourth up | The oath from The Long Campaign, carried into its war: the oath sworn, the eve of war, the turning of the day and the crowning, and it is stated in its own shape in every track. |
| `levy` | Levy | the levy: up a step, up a step, up a step, down a third; ends a step up | The call to arms: the title, the herald, the levy, the armourer, banners raised, the bells of the city and the end credits. The only cell that climbs three steps in a row. |
| `column` | Column | the column: down a step, up a third, down a step, up a third; ends a third up | The army on the road: the camp, the long column, the river crossing, the night march, the outriders and the road home. The only cell that rises a third twice. |
| `rampart` | Rampart | the rampart: down a fourth, up a step, up a step, down a step; ends a third down | The walls: the war council, the siege camp, before the walls, the sappers and the gatehouse. The only cell that opens with a fall of a fourth. |
| `clash` | Clash | the clash: up a third, up a step, down a fourth, up a step; ends a step up | The fighting: first blood, the ambush in the pass, the sortie, the breach, the field of banners, the shieldwall, the charge, the champion and the last stand. The only cell whose third move falls a fourth. |
| `pyre` | Pyre | the pyre: down a step, down a third, up a step, down a third; ends a fifth down | The cost: the burned villages, the fallen, the pyre, the vigil and the lament. The only cell that ends a fifth below where it began. |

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
| Distinct keys | 37 |
| Tempo range | 56–152 BPM |
| Instrument palette | 29 instruments across the whole album |
| Slots covered | 44 |
| Theme statements | 3134 across the album |
| Development forms | prime, retrograde, head, inversion, retrogradeInversion, contraction, expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free three-track preview** — **Oathfield**, **The Long Column** and **The Charge**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/oathfield>

This record is sold on four things: The Long Campaign's oath in every track, voices in every track, no brass, and a field drum
that grows heavier act by act. The three free tracks are three points of the war. "Oathfield" is the title, from the oath, with no
drums. "The Long Column" is the march, on the march beat. "The Charge" is a fight on the field, on the heaviest beat.
All three open with the seed on the lead, and each carries a voice part.

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
