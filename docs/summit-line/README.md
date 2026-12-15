# Summit Line: A Climbing Game Score, Ten Climbs in a Low, a High and a Summit Version — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Summit Line: A Climbing Game Score, Ten Climbs in a Low, a High and a Summit Version  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Store page:** https://csaf.itch.io/summit-line  
**Docs published:** 2026-12-15


---

# SUMMIT LINE — A CLIMBING GAME SCORE
### 45 tracks, 64:54

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 45 tracks across 45 slots, written in
one musical language from one family of 7 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **5,892** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **45 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **45 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Ten climbs, three versions each: 30 of the 40 full pieces

Every one of the 10 climbs on this record comes in three versions, one for each part of the way up:

- the **LOW** version, for the first holds;
- the **HIGH** version, for the middle of the wall;
- the **SUMMIT** version, for the last stretch.

The three versions of a climb share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. They are
layers of one piece. The LOW version is the lowest layer: the lead, the pad, the bass and the counter-line. The HIGH version holds every note of
the low at the same time, pitch, length and velocity, part by part, and adds a moving figure (part `colour`) and light percussion (part
`drum`). The SUMMIT version holds every note of the high and adds the full drums (part `kit`) and an octave double (part `descant`): a second
instrument that plays the tune one octave above the lead. All four added parts start where the loop starts. Nothing else changes.

- **The Sea Cliff** (06, 07, 08): oboe lead; the high version adds acoustic bass drum and cabasa and the orchestral harp; the summit adds low floor tom and ride cymbal and the violin an octave above the tune.
- **The Granite Wall** (09, 10, 11): steel string guitar lead; the high version adds low conga and maracas and the marimba; the summit adds bass drum and snare and the whistle an octave above the tune.
- **The Ice Falls** (12, 13, 14): clarinet lead; the high version adds claves and open triangle and the celesta; the summit adds acoustic bass drum and low-mid tom and the violin an octave above the tune.
- **The Cave Shaft** (15, 16, 17): English horn lead; the high version adds high wood block and low wood block and the orchestral harp; the summit adds acoustic bass drum and low floor tom and the flute an octave above the tune.
- **The Jungle Ruin** (18, 19, 20): pan flute lead; the high version adds high bongo and low bongo and the nylon string guitar; the summit adds open high conga and low conga and the piccolo an octave above the tune.
- **The Clock Tower** (21, 22, 23): harpsichord lead; the high version adds high wood block and low wood block and the acoustic grand piano; the summit adds bass drum, snare and closed hi-hat and the music box an octave above the tune.
- **The Giant Tree** (24, 25, 26): recorder lead; the high version adds low bongo and maracas and the nylon string guitar; the summit adds high floor tom and tambourine and the whistle an octave above the tune.
- **The Volcano Chimney** (27, 28, 29): trumpet lead; the high version adds low floor tom and cabasa and the brass section; the summit adds snare and high floor tom and the flute an octave above the tune.
- **The Sky Island** (30, 31, 32): flute lead; the high version adds maracas and open triangle and the orchestral harp; the summit adds bass drum and ride cymbal and the violin an octave above the tune.
- **The Endless Tower** (33, 34, 35): viola lead; the high version adds bass drum and claves and the acoustic grand piano; the summit adds snare and closed hi-hat and the piccolo an octave above the tune.

Counted from the .mid files: across the 10 climbs, 7,330 notes of the low versions are found note for note in the high versions, which
add 2,220 notes of moving figure and 3,368 light percussion hits; every note of the high versions is found in the summit versions,
which add 1,422 octave notes and 3,680 drum hits. The highest sounding note, averaged over the loop, is 10.9 semitones higher at the summit
than low on the climb (a mean over the 10 climbs). Each climb's three .ogg files carry the same LOOPSTART and LOOPLENGTH sample values.

### Crossfading by height

Start the three .ogg files of a climb together, in sync, with the high and summit versions silent. As the player climbs, fade from low to high
and from high to summit; as the player drops, fade back. Because the shared notes are identical, the tune and the harmony carry straight on with no
restart. Or load one version at a time and switch at the same playback position. Each version is also a complete piece on its own. Layered music is
an old habit in games and is not claimed as new here; what this record adds is that the shared notes are identical in the shipped files, and checked.

In Godot 4 the folder `godot/` does this for you: attach `height_music.gd` to an AudioStreamPlayer, pick the climb, point it at the node that
climbs and set the bottom and the top of the climb (`godot/README.md`). It was run in a blank Godot 4.7.2 project on the .ogg files in this
download, for all ten climbs, with a 2D and a 3D climber.

### The fall

"The Fall" is a short cue for the moment a climber loses the height. It is written to console, not to scold: a major key, a cello over piano and
harp, and the `belay` theme, which drops and comes back to the note it left.

## One seed

Every track on the record, from the title to the last cue, states the `ascent` theme in its own shape: two short steps, one long reach held at
the top, and the drop back to where it started. Rock and Ice (the sea cliff, the granite wall, the ice falls, the cave shaft) turns on
`stoneface`, with the approach and the near-slip cue; The Old Places (the jungle ruin, the clock tower, the giant tree) on `ivy`; Fire and Sky
(the volcano chimney, the sky island, the endless tower) on `updraft`; base camp, the gear shop, the route map and the good-hold cue on `camp`;
the rest ledge, the storm, the night bivouac, the way down and the fall cue on `belay`; the title, the summit, the checkpoint and the top cues on
`pennant`.

## The way up

### Level Ground

- 01. Summit Line
- 02. Base Camp
- 03. The Gear Shop
- 04. The Route Map
- 05. The Approach

### Rock and Ice

- 06. The Sea Cliff (Low)
- 07. The Sea Cliff (High)
- 08. The Sea Cliff (Summit)
- 09. The Granite Wall (Low)
- 10. The Granite Wall (High)
- 11. The Granite Wall (Summit)
- 12. The Ice Falls (Low)
- 13. The Ice Falls (High)
- 14. The Ice Falls (Summit)
- 15. The Cave Shaft (Low)
- 16. The Cave Shaft (High)
- 17. The Cave Shaft (Summit)

### The Old Places

- 18. The Jungle Ruin (Low)
- 19. The Jungle Ruin (High)
- 20. The Jungle Ruin (Summit)
- 21. The Clock Tower (Low)
- 22. The Clock Tower (High)
- 23. The Clock Tower (Summit)
- 24. The Giant Tree (Low)
- 25. The Giant Tree (High)
- 26. The Giant Tree (Summit)

### Fire and Sky

- 27. The Volcano Chimney (Low)
- 28. The Volcano Chimney (High)
- 29. The Volcano Chimney (Summit)
- 30. The Sky Island (Low)
- 31. The Sky Island (High)
- 32. The Sky Island (Summit)
- 33. The Endless Tower (Low)
- 34. The Endless Tower (High)
- 35. The Endless Tower (Summit)

### The Top and the Way Home

- 36. The Rest Ledge
- 37. The Storm
- 38. Night Bivouac
- 39. The Summit
- 40. The Way Down

### The Cues

- 41. A Good Hold
- 42. Near Slip
- 43. The Fall
- 44. Checkpoint
- 45. The Top

## Loops

All 40 full pieces loop, the shortest for 73.5 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 5 cues (A Good Hold, Near Slip, The Fall, Checkpoint and The Top) play once and do not loop. They have no percussion kit.

### Percussion

Every low version has none. The high and summit versions carry their climb's own percussion (listed above); of the other pieces,
Summit Line (bass drum, low tom, tambourine and maracas); Base Camp (bass drum, side stick, tambourine and cabasa); The Gear Shop (bass drum, closed hi-hat, high wood block and open triangle); The Approach (bass drum, side stick, tambourine and maracas); The Storm (acoustic bass drum, snare, low floor tom and high tom); The Summit (bass drum, snare, low-mid tom and open triangle); The Way Down (bass drum, side stick, tambourine and maracas) have percussion,
and The Route Map, The Rest Ledge and Night Bivouac have none.

### Instruments

Every pitched part is one of 32 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

acoustic grand piano, harpsichord, celesta, music box, marimba, harmonica, nylon string guitar, steel string guitar, acoustic bass, violin, viola, cello, tremolo strings, pizzicato strings, orchestral harp, timpani, string ensemble, slow strings, choir aahs, trumpet, trombone, French horn, brass section, oboe, English horn, bassoon, clarinet, piccolo, flute, recorder, pan flute and whistle.

The `.mid` files are the real sources: load them into your own instruments to replace any part. No traditional tune is used; every tune on this
record was composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Summit Line | Title screen | C ionian | 108 | 1:31 | 294000 / 3724000 |
|  2 | Base Camp | Base camp / hub | G mixolydian | 96 | 1:43 | 330750 / 4189500 |
|  3 | The Gear Shop | Gear shop | F ionian | 116 | 1:25 | 273724 / 3467173 |
|  4 | The Route Map | Route map / menu | D dorian | 92 | 1:47 | 345130 / 4371653 |
|  5 | The Approach | Approach walk | A mixolydian | 104 | 1:35 | 305308 / 3867230 |
|  6 | The Sea Cliff (Low) | Lower climb | D ionian | 104 | 1:35 | 305308 / 3867230 |
|  7 | The Sea Cliff (High) | Upper climb | D ionian | 104 | 1:35 | 305308 / 3867230 |
|  8 | The Sea Cliff (Summit) | Near the summit | D ionian | 104 | 1:35 | 305308 / 3867230 |
|  9 | The Granite Wall (Low) | Lower climb | G mixolydian | 108 | 1:31 | 294000 / 3724000 |
| 10 | The Granite Wall (High) | Upper climb | G mixolydian | 108 | 1:31 | 294000 / 3724000 |
| 11 | The Granite Wall (Summit) | Near the summit | G mixolydian | 108 | 1:31 | 294000 / 3724000 |
| 12 | The Ice Falls (Low) | Lower climb | F# lydian | 96 | 1:53 | 330750 / 4630500 |
| 13 | The Ice Falls (High) | Upper climb | F# lydian | 96 | 1:53 | 330750 / 4630500 |
| 14 | The Ice Falls (Summit) | Near the summit | F# lydian | 96 | 1:53 | 330750 / 4630500 |
| 15 | The Cave Shaft (Low) | Lower climb | C harmonic minor | 92 | 1:47 | 345130 / 4371653 |
| 16 | The Cave Shaft (High) | Upper climb | C harmonic minor | 92 | 1:47 | 345130 / 4371653 |
| 17 | The Cave Shaft (Summit) | Near the summit | C harmonic minor | 92 | 1:47 | 345130 / 4371653 |
| 18 | The Jungle Ruin (Low) | Lower climb | E dorian | 112 | 1:28 | 283500 / 3591000 |
| 19 | The Jungle Ruin (High) | Upper climb | E dorian | 112 | 1:28 | 283500 / 3591000 |
| 20 | The Jungle Ruin (Summit) | Near the summit | E dorian | 112 | 1:28 | 283500 / 3591000 |
| 21 | The Clock Tower (Low) | Lower climb | A harmonic minor | 120 | 1:22 | 264600 / 3351600 |
| 22 | The Clock Tower (High) | Upper climb | A harmonic minor | 120 | 1:22 | 264600 / 3351600 |
| 23 | The Clock Tower (Summit) | Near the summit | A harmonic minor | 120 | 1:22 | 264600 / 3351600 |
| 24 | The Giant Tree (Low) | Lower climb | F ionian | 100 | 1:38 | 317520 / 4021920 |
| 25 | The Giant Tree (High) | Upper climb | F ionian | 100 | 1:38 | 317520 / 4021920 |
| 26 | The Giant Tree (Summit) | Near the summit | F ionian | 100 | 1:38 | 317520 / 4021920 |
| 27 | The Volcano Chimney (Low) | Lower climb | D phrygian | 116 | 1:25 | 273724 / 3467173 |
| 28 | The Volcano Chimney (High) | Upper climb | D phrygian | 116 | 1:25 | 273724 / 3467173 |
| 29 | The Volcano Chimney (Summit) | Near the summit | D phrygian | 116 | 1:25 | 273724 / 3467173 |
| 30 | The Sky Island (Low) | Lower climb | A# lydian | 112 | 1:28 | 283500 / 3591000 |
| 31 | The Sky Island (High) | Upper climb | A# lydian | 112 | 1:28 | 283500 / 3591000 |
| 32 | The Sky Island (Summit) | Near the summit | A# lydian | 112 | 1:28 | 283500 / 3591000 |
| 33 | The Endless Tower (Low) | Lower climb | D aeolian | 124 | 1:19 | 256065 / 3243483 |
| 34 | The Endless Tower (High) | Upper climb | D aeolian | 124 | 1:19 | 256065 / 3243483 |
| 35 | The Endless Tower (Summit) | Near the summit | D aeolian | 124 | 1:19 | 256065 / 3243483 |
| 36 | The Rest Ledge | Rest ledge | A# ionian | 76 | 2:22 | 417789 / 5849053 |
| 37 | The Storm | Storm | C harmonic minor | 126 | 1:26 | 252000 / 3528000 |
| 38 | Night Bivouac | Night camp | E aeolian | 84 | 2:00 | 378000 / 4914000 |
| 39 | The Summit | Summit reached | D lydian | 100 | 1:38 | 317520 / 4021920 |
| 40 | The Way Down | Credits | G ionian | 92 | 1:57 | 345130 / 4831827 |
| 41 | A Good Hold | Good hold | C ionian | 120 | 0:15 | one-shot |
| 42 | Near Slip | Near slip | A harmonic minor | 132 | 0:11 | one-shot |
| 43 | The Fall | Fall | F ionian | 80 | 0:19 | one-shot |
| 44 | Checkpoint | Checkpoint | G mixolydian | 116 | 0:13 | one-shot |
| 45 | The Top | Top reached | D ionian | 112 | 0:15 | one-shot |

## The theme family

Everything here grows from **7 themes written in code**, one seed and six cells beside it:
`ascent` steps twice, reaches, holds, and drops home: every track.
`camp` turns on level ground: base camp, the gear shop, the route map and the good-hold cue.
`stoneface` leans down once and then climbs: Rock and Ice, the approach and the near slip.
`ivy` reaches, turns back twice and reaches again: The Old Places.
`updraft` is lifted a third and hovers: Fire and Sky.
`belay` drops and comes back to the note it left: the rest ledge, the storm, the night bivouac, the way down and the fall.
`pennant` climbs two thirds and waves: the title, the summit, the checkpoint and the top.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `ascent` | The Ascent | the ascent: up a step, up a step, up a third, down a fifth; ends where it began | Hand over hand: two short steps, one long reach held at the top, and the rope back to where it started. Stated in its own shape in every track. |
| `camp` | The Camp | the camp: up a step, down a step, up a third, down a step; ends a step up | Small unhurried turns on level ground. Base camp, the gear shop, the route map and the good-hold cue. |
| `stoneface` | The Stone Face | the stone face: down a step, up a third, up a step, up a step; ends a fourth up | Rock and Ice (the sea cliff, the granite wall, the ice falls, the cave shaft), the approach and the near-slip cue: weight down first, then up. |
| `ivy` | The Ivy | the ivy: up a third, down a step, down a step, up a third; ends a third up | The Old Places (the jungle ruin, the clock tower, the giant tree): a reach, two turns back round the stone, a reach again. |
| `updraft` | The Updraft | the updraft: up a third, up a step, down a step, up a step; ends a fourth up | Fire and Sky (the volcano chimney, the sky island, the endless tower): lifted at once, then held there on moving air. |
| `belay` | The Belay | the belay: down a third, down a step, up a third, up a step; ends where it began | The fall that is caught: down, and back to where you stood. The rest ledge, the storm, the night bivouac, the way down and the fall cue. |
| `pennant` | The Pennant | the pennant: up a third, up a third, down a step, up a step; ends a fifth up | The flag at the top: two thirds up and a wave of the cloth. The title, the summit, the checkpoint and the top cues. |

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
| Tempo range | 76–132 BPM |
| Instrument palette | 32 instruments across the whole album |
| Slots covered | 45 |
| Theme statements | 5892 across the album |
| Development forms | prime, inversion, retrograde, contraction, head, retrogradeInversion, expansion, retrograde+expansion, prime+expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free five-track preview** — **The Sea Cliff (Summit)**, **The Sea Cliff (Low)**, **The Sea Cliff (High)**, **Summit Line** and **The Fall**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/summit-line>

This record is sold on its climbs: 10 climbs in a low, a high and a summit version that share every note of the layer below. The five free
tracks are "The Sea Cliff" in all three versions (one whole climb: open the three .mid files and compare the lead, pad, bass and counter parts),
"Summit Line" (the title) and "The Fall" (the cue for a lost hold).

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
