# Nightspire: 45 Gothic Castle Music Tracks with MIDI — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Nightspire: 45 Gothic Castle Music Tracks with MIDI  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Store page:** https://csaf.itch.io/nightspire  
**Docs published:** 2026-12-15


---

# NIGHTSPIRE — A GOTHIC CASTLE SCORE FOR METROIDVANIA GAMES
### 45 tracks, 63:46

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 45 tracks across 41 slots, written in
one musical language from one family of 7 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **3,350** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **45 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **45 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Twelve zones, two versions each: 24 of the 40 full pieces

Every one of the 12 castle zones on this record comes in two versions:

- the **EXPLORE** version, for walking the rooms;
- the **PURSUIT** version, for a chase, an ambush or a room full of enemies.

The two versions of a zone share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. They are layers
of one piece. The EXPLORE version is the lower layer: the lead, the pad, the bass, the counter-line and light percussion. The PURSUIT version holds
every note of the explore at the same time, pitch, length and velocity, part by part, and adds a guitar figure (part `colour`, an overdriven or
distortion guitar playing under the tune) and the full drums (part `kit`). Both added parts start where the loop starts. Nothing else changes.

- **The Outer Gate** (06, 07): trumpet lead; the explore version has side stick and ride cymbal; the pursuit adds the overdriven guitar and bass drum and snare.
- **The Entrance Hall** (08, 09): reed organ lead; the explore version has low floor tom and closed hi-hat; the pursuit adds the distortion guitar and bass drum and snare.
- **The Clock Tower** (10, 11): harpsichord lead; the explore version has high wood block and low wood block; the pursuit adds the overdriven guitar and bass drum, snare and closed hi-hat.
- **The Library** (12, 13): clarinet lead; the explore version has tambourine and maracas; the pursuit adds the distortion guitar and bass drum and electric snare.
- **The Chapel** (16, 17): choir aahs lead; the explore version has low floor tom and open triangle; the pursuit adds the overdriven guitar and acoustic bass drum, snare and ride cymbal.
- **The Drowned Waterway** (18, 19): flute lead; the explore version has low conga and cabasa; the pursuit adds the distortion guitar and bass drum, snare and closed hi-hat.
- **The Catacombs** (20, 21): English horn lead; the explore version has side stick and low floor tom; the pursuit adds the overdriven guitar and acoustic bass drum and snare.
- **The Alchemy Laboratory** (22, 23): violin lead; the explore version has side stick and closed hi-hat; the pursuit adds the distortion guitar and bass drum, snare and high floor tom.
- **The Armoury** (26, 27): tremolo strings lead; the explore version has low tom and ride cymbal; the pursuit adds the overdriven guitar and bass drum and snare.
- **The Observatory** (28, 29): oboe lead; the explore version has maracas and open triangle; the pursuit adds the distortion guitar and bass drum, snare and closed hi-hat.
- **The Throne Approach** (30, 31): brass section lead; the explore version has low floor tom and tambourine; the pursuit adds the overdriven guitar and acoustic bass drum, snare and high tom.
- **The Inverted Keep** (32, 33): viola lead; the explore version has closed hi-hat and claves; the pursuit adds the distortion guitar and bass drum and snare.

Counted from the .mid files: across the 12 zones, 14,944 notes of the explore versions are found note for note in the pursuit versions, which
add 3,276 guitar notes and 5,208 drum hits. Each zone's two .ogg files carry the same LOOPSTART and LOOPLENGTH sample values.

### Switching when the chase starts

Start both .ogg files of a zone together, in sync, with the pursuit silent. When enemies notice the player, fade the pursuit in over a beat or
two; when the room is clear, fade it back out. Because the shared notes are identical, the tune and the harmony carry straight on with no restart.
Or load one version at a time and switch at the same playback position. Each version is also a complete piece on its own. Layered music is an old
habit in games and is not claimed as new here; what this record adds is that the shared notes are identical in the shipped files, and checked.

In Godot 4 the folder `godot/` does this for you: attach `pursuit_music.gd` to an AudioStreamPlayer, pick the zone, and call `start_pursuit()`
when the chase starts and `end_pursuit()` when it ends (`godot/README.md`). It was run in a blank Godot 4.7.2 project on the .ogg files in this
download, for all twelve zones.

## The lord's theme

Every track on the record, from the title to the last cue, states the `lord` theme in its own shape: a slow fall of two steps, a fourth thrown
upward, and the step back to where it started. It is the tune of the title ("Nightspire"), the last boss ("The Lord of Nightspire"), the
"Lord's Lament" and the ending ("Dawn over Nightspire"). The Outer Castle turns on `rampart`; the clock tower, the library, the clockwork
knight and the merchant on `bell`; The Holy and the Drowned on `requiem`; the alchemy laboratory, the armoury, the bosses that run and the
escape on `chase`; The Heights and the balcony on `moon`; the save room, the map, the credits and the relic and saved cues on `relic`.

## The castle's two voices

The organ (the General MIDI reed organ) or the harpsichord sounds in every one of the 45 tracks: the organ in 35, the
harpsichord in 26. In a zone, the one that is in the explore version is in the pursuit version too. The guitar is never the tune.

## The castle, room by room

### Before the Gate

- 01. Nightspire
- 02. Dusk at the Drawbridge
- 03. The Save Room
- 04. The Castle Map
- 05. The Merchant's Alcove

### The Outer Castle

- 06. The Outer Gate (Explore)
- 07. The Outer Gate (Pursuit)
- 08. The Entrance Hall (Explore)
- 09. The Entrance Hall (Pursuit)
- 10. The Clock Tower (Explore)
- 11. The Clock Tower (Pursuit)
- 12. The Library (Explore)
- 13. The Library (Pursuit)
- 14. The Iron Gatekeeper
- 15. The Clockwork Knight

### The Holy and the Drowned

- 16. The Chapel (Explore)
- 17. The Chapel (Pursuit)
- 18. The Drowned Waterway (Explore)
- 19. The Drowned Waterway (Pursuit)
- 20. The Catacombs (Explore)
- 21. The Catacombs (Pursuit)
- 22. The Alchemy Laboratory (Explore)
- 23. The Alchemy Laboratory (Pursuit)
- 24. The Drowned Bishop
- 25. The Bone Colossus

### The Heights

- 26. The Armoury (Explore)
- 27. The Armoury (Pursuit)
- 28. The Observatory (Explore)
- 29. The Observatory (Pursuit)
- 30. The Throne Approach (Explore)
- 31. The Throne Approach (Pursuit)
- 32. The Inverted Keep (Explore)
- 33. The Inverted Keep (Pursuit)
- 34. Moonlit Balcony
- 35. The Moon Sorceress

### The Lord

- 36. The Lord of Nightspire
- 37. The Lord's Lament
- 38. The Escape
- 39. Dawn over Nightspire
- 40. The Spire Falls Silent

### The Cues

- 41. A Relic Found
- 42. The Guardian Falls
- 43. Game Over
- 44. A Hidden Room
- 45. Saved

## Loops

All 40 full pieces loop, the shortest for 63.0 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 5 cues (A Relic Found, The Guardian Falls, Game Over, A Hidden Room and Saved) play once and do not loop. They have no percussion.

### Percussion

Every explore version has light percussion and every pursuit version the full drums as well (listed above); of the other pieces,
Nightspire (bass drum, snare, low floor tom and ride cymbal); The Merchant's Alcove (bass drum, side stick, closed hi-hat and high wood block); The Iron Gatekeeper (bass drum, snare, low floor tom and ride cymbal); The Clockwork Knight (bass drum, side stick, snare and high wood block); The Drowned Bishop (acoustic bass drum, snare, low floor tom, ride cymbal and open triangle); The Bone Colossus (bass drum, snare, closed hi-hat and low tom); The Moon Sorceress (bass drum, snare, closed hi-hat, maracas and open triangle); The Lord of Nightspire (acoustic bass drum, snare, low floor tom, high tom and ride cymbal); The Escape (bass drum, side stick, snare and closed hi-hat); Dawn over Nightspire (bass drum, side stick, maracas and open triangle); The Spire Falls Silent (bass drum, snare, closed hi-hat and tambourine) have percussion,
and Dusk at the Drawbridge, The Save Room, The Castle Map, Moonlit Balcony and The Lord's Lament have none.

### Instruments

Every pitched part is one of 28 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

harpsichord, celesta, music box, tubular bells, reed organ, overdriven guitar, distortion guitar, acoustic bass, electric bass (finger), violin, viola, cello, tremolo strings, pizzicato strings, orchestral harp, timpani, string ensemble, slow strings, choir aahs, trumpet, trombone, French horn, brass section, oboe, English horn, bassoon, clarinet and flute.

The `.mid` files are the real sources: load them into your own instruments to replace any part (a church organ patch for the reed organ, for
one). No traditional tune is used; every tune on this record was composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Nightspire | Title / main theme | D harmonic minor | 100 | 1:48 | 317520 / 4445280 |
|  2 | Dusk at the Drawbridge | Prologue | A aeolian | 92 | 1:57 | 345130 / 4831827 |
|  3 | The Save Room | Save room | F dorian | 72 | 2:30 | 441000 / 6174000 |
|  4 | The Castle Map | Map screen | C# aeolian | 84 | 2:09 | 378000 / 5292000 |
|  5 | The Merchant's Alcove | Shop | A# dorian | 104 | 1:44 | 305308 / 4274307 |
|  6 | The Outer Gate (Explore) | Zone, exploring | E aeolian | 132 | 1:22 | 240545 / 3367637 |
|  7 | The Outer Gate (Pursuit) | Zone, pursued | E aeolian | 132 | 1:22 | 240545 / 3367637 |
|  8 | The Entrance Hall (Explore) | Zone, exploring | D harmonic minor | 120 | 1:30 | 264600 / 3704400 |
|  9 | The Entrance Hall (Pursuit) | Zone, pursued | D harmonic minor | 120 | 1:30 | 264600 / 3704400 |
| 10 | The Clock Tower (Explore) | Zone, exploring | A harmonic minor | 138 | 1:18 | 230087 / 3221217 |
| 11 | The Clock Tower (Pursuit) | Zone, pursued | A harmonic minor | 138 | 1:18 | 230087 / 3221217 |
| 12 | The Library (Explore) | Zone, exploring | A# dorian | 112 | 1:36 | 283500 / 3969000 |
| 13 | The Library (Pursuit) | Zone, pursued | A# dorian | 112 | 1:36 | 283500 / 3969000 |
| 14 | The Iron Gatekeeper | Boss | E harmonic minor | 150 | 1:12 | 211680 / 2963520 |
| 15 | The Clockwork Knight | Boss | A phrygian | 144 | 1:15 | 220500 / 3087000 |
| 16 | The Chapel (Explore) | Zone, exploring | E phrygian | 108 | 1:40 | 294000 / 4116000 |
| 17 | The Chapel (Pursuit) | Zone, pursued | E phrygian | 108 | 1:40 | 294000 / 4116000 |
| 18 | The Drowned Waterway (Explore) | Zone, exploring | C aeolian | 116 | 1:33 | 273724 / 3832138 |
| 19 | The Drowned Waterway (Pursuit) | Zone, pursued | C aeolian | 116 | 1:33 | 273724 / 3832138 |
| 20 | The Catacombs (Explore) | Zone, exploring | B harmonic minor | 104 | 1:44 | 305308 / 4274307 |
| 21 | The Catacombs (Pursuit) | Zone, pursued | B harmonic minor | 104 | 1:44 | 305308 / 4274307 |
| 22 | The Alchemy Laboratory (Explore) | Zone, exploring | F harmonic minor | 144 | 1:15 | 220500 / 3087000 |
| 23 | The Alchemy Laboratory (Pursuit) | Zone, pursued | F harmonic minor | 144 | 1:15 | 220500 / 3087000 |
| 24 | The Drowned Bishop | Boss | C harmonic minor | 140 | 1:17 | 226800 / 3175200 |
| 25 | The Bone Colossus | Boss | F# aeolian | 156 | 1:09 | 203538 / 2849539 |
| 26 | The Armoury (Explore) | Zone, exploring | D aeolian | 140 | 1:17 | 226800 / 3175200 |
| 27 | The Armoury (Pursuit) | Zone, pursued | D aeolian | 140 | 1:17 | 226800 / 3175200 |
| 28 | The Observatory (Explore) | Zone, exploring | F# dorian | 118 | 1:32 | 269085 / 3767186 |
| 29 | The Observatory (Pursuit) | Zone, pursued | F# dorian | 118 | 1:32 | 269085 / 3767186 |
| 30 | The Throne Approach (Explore) | Zone, exploring | G harmonic minor | 126 | 1:26 | 252000 / 3528000 |
| 31 | The Throne Approach (Pursuit) | Zone, pursued | G harmonic minor | 126 | 1:26 | 252000 / 3528000 |
| 32 | The Inverted Keep (Explore) | Zone, exploring | G phrygian | 134 | 1:21 | 236955 / 3317373 |
| 33 | The Inverted Keep (Pursuit) | Zone, pursued | G phrygian | 134 | 1:21 | 236955 / 3317373 |
| 34 | Moonlit Balcony | Ambient bed | E dorian | 68 | 2:39 | 466941 / 6537177 |
| 35 | The Moon Sorceress | Boss | B dorian | 148 | 1:13 | 214541 / 3003567 |
| 36 | The Lord of Nightspire | Final boss | D harmonic minor | 152 | 1:11 | 208895 / 2924526 |
| 37 | The Lord's Lament | Sorrow / cutscene | D aeolian | 76 | 2:22 | 417789 / 5849053 |
| 38 | The Escape | Escape | C aeolian | 160 | 1:08 | 198450 / 2778300 |
| 39 | Dawn over Nightspire | Ending | D ionian | 88 | 2:03 | 360818 / 5051455 |
| 40 | The Spire Falls Silent | Credits | F lydian | 104 | 1:44 | 305308 / 4274307 |
| 41 | A Relic Found | Item get | C ionian | 120 | 0:12 | one-shot |
| 42 | The Guardian Falls | Boss defeated | D ionian | 112 | 0:14 | one-shot |
| 43 | Game Over | Game over | E aeolian | 66 | 0:18 | one-shot |
| 44 | A Hidden Room | Secret found | F# dorian | 92 | 0:17 | one-shot |
| 45 | Saved | Game saved | A lydian | 88 | 0:18 | one-shot |

## The theme family

Everything here grows from **7 themes written in code**, one seed and six cells beside it:
`lord` falls two steps, throws a fourth upward and steps back home: every track.
`rampart` climbs a third and is pushed back, twice: the outer gate, the entrance hall, the drawbridge and the gatekeeper.
`bell` swings down a third and back a step, twice: the clock tower, the library, the clockwork knight and the merchant.
`requiem` sinks like a chant: the chapel, the waterway, the catacombs, the drowned bishop and the game over.
`chase` runs in short steps and leaps: the alchemy laboratory, the armoury, the bone colossus and the escape.
`moon` is thrown up a fourth and walks down: The Heights, the balcony, the moon sorceress and the hidden room.
`relic` is turned over in the hand: the save room, the map, the credits and the relic and saved cues.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `lord` | The Lord | the lord: down a step, down a step, up a fourth, down a step; ends where it began | The lord of the castle: a slow fall of two steps, a fourth thrown upward, and the step back to where it started. Stated in its own shape in every track; the title, the last boss, the lament and the ending are built on it. |
| `rampart` | The Rampart | the rampart: up a third, down a step, up a third, down a step; ends a third up | The Outer Castle (the outer gate, the entrance hall), the drawbridge and the first boss: two steps up the wall, each pushed back. |
| `bell` | The Bell | the bell: down a third, up a step, down a third, up a step; ends a third down | The clock tower, the library, the clockwork knight and the merchant: a swing that falls a little lower every stroke. |
| `requiem` | The Requiem | the requiem: down a step, up a third, down a step, down a step; ends a step down | The Holy and the Drowned (the chapel, the waterway, the catacombs), the drowned bishop and the game over cue: a chant that sinks. |
| `chase` | The Chase | the chase: up a step, down a step, up a step, up a third; ends a fourth up | Running: the alchemy laboratory, the armoury, the bone colossus, the iron gatekeeper, the escape and the boss-down cue. Short steps, then a leap. |
| `moon` | The Moon | the moon: up a fourth, down a step, down a step, down a step; ends where it began | The Heights (the observatory, the throne approach, the inverted keep), the balcony, the moon sorceress and the hidden-room cue: thrown up, then three slow steps down. |
| `relic` | The Relic | the relic: up a third, up a step, down a third, up a step; ends a third up | The save room, the castle map, the credits and the relic and saved cues: a small thing turned over in the hand. |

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
| Distinct keys | 25 |
| Tempo range | 66–160 BPM |
| Instrument palette | 29 instruments across the whole album |
| Slots covered | 41 |
| Theme statements | 3350 across the album |
| Development forms | prime, inversion, retrograde, retrogradeInversion, head, contraction, retrogradeInversion+expansion, inversion+expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free five-track preview** — **The Clock Tower (Pursuit)**, **The Clock Tower (Explore)**, **Nightspire**, **The Lord of Nightspire** and **The Guardian Falls**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/nightspire>

This record is sold on its zones: 12 castle zones in an explore and a pursuit version that share every note of the explore. The five free
tracks are "The Clock Tower" in both versions (one whole zone: open the two .mid files and compare the lead, pad, bass, counter and light
percussion parts), "Nightspire" (the title, the lord's theme), "The Lord of Nightspire" (the last boss) and "The Guardian Falls" (the boss-down cue).

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
