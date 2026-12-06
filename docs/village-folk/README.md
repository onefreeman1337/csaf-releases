# Village Folk: 130 Town and Village Game Music Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Village Folk: 130 Town and Village Game Music Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-06


---

# Village Folk: three complete village game scores, a folk village, a Slavic village and a Mediterranean coast village

Copyright (c) 2026 Core Systems Asset Factory

This download holds **3 complete game music albums** for the towns and villages of a game: a folk village and its market (Hearthmoot), a Slavic folk village (Zarya), and a Mediterranean coast village (Solano).
**130 tracks** in all (114 full pieces and 16 short cues), each as an **.ogg** file and its editable
**.mid** source (130 MIDI files), about **2 h 44 min** of music. **114** of the tracks carry sample-accurate loop
points in their OGG tags (`LOOPSTART` and `LOOPLENGTH`, in samples); the other 16 are short cues that play once.

## One tune between two villages

Solano is built on the same seed theme as Hearthmoot: `hearth` (up a third, up a step, down a third, down a step), with the same degrees and intervals in both albums' `album.json`.
It is stated in all 42 Hearthmoot tracks and in its own shape in all 44 Solano tracks. A game whose road runs from
the northern village to the coast can carry one tune between them.

## What is in it

| folder | album | tracks | full pieces | cues | loop-tagged | running time |
| --- | --- | --- | --- | --- | --- | --- |
| `hearthmoot/` | Hearthmoot (A Folk Village & Market Score) | 42 | 38 | 4 | 38 | 59:44 |
| `zarya/` | Zarya (A Slavic Folk Village Score) | 44 | 38 | 6 | 38 | 55:19 |
| `solano/` | Solano (A Mediterranean Coast Village Score) | 44 | 38 | 6 | 38 | 49:18 |

- **Hearthmoot** (`hearthmoot/`, A Folk Village & Market Score) scores a folk village and its market: 38 full pieces and four short cues (A Fair Price; A Poor Bargain; Welcome, Traveller; The Road Is Open).
  Its seed theme `hearth` (up a third, up a step, down a third, down a step) is stated in **all 42 tracks** (368 statements in every form, in its own shape in 34 of them). Its 16 keys span six modes: aeolian, dorian, ionian, lydian, mixolydian, and phrygian.
- **Zarya** (`zarya/`, A Slavic Folk Village Score) scores a Slavic folk village: 38 full pieces and six short cues (A Fair Bargain, The Cart Wheel Breaks, The Harvest Is In, Bread and Salt, Warm by the Stove, and The Bells Ring Out).
  Its seed theme `zarya` (up a third, up a step, up a step, down a third) is stated in its own shape in **all 44 tracks** (668 statements in every form). Every track is in lydian or Ukrainian dorian (27 and 17), so the raised fourth is in every melody and no natural fourth sounds in any part; a drone on the key note and fifth sits under the first statement of all 38 full pieces.
- **Solano** (`solano/`, A Mediterranean Coast Village Score) scores a Mediterranean coast village: 38 full pieces and six short cues (A Good Catch, Lost at Sea, A Shell on the Sand, Sails on the Horizon, A Gift From the Sea, and The Lanterns Are Lit).
  Its seed theme `hearth` (up a third, up a step, down a third, down a step) is stated in its own shape in **all 44 tracks** (778 statements in every form). A nylon string guitar plays in all 44 tracks; all 13 full pieces in aeolian walk the Andalusian descent in their second half; ten tracks are dances in 3/4.

Each album folder is that album's own download, unchanged: its tracks, its MIDI, its own `README.md` (every track by title, and how to
use the loop tags in Godot, Unity, GameMaker and RPG Maker), its own `LICENSE.txt` and a `proofs/` folder with what was measured on
its MIDI and audio. Start with an album's `README.md`.

## Formats

Counted from the files in this download: OGG Vorbis at 44.1 kHz, stereo, and a Standard MIDI File beside every track.
The loop points are written into each looping .ogg file's Vorbis comments, so RPG Maker MV and MZ read them with no setup; the album
Readmes say how to use them in other engines.

## Also in the Music Library

Hearthmoot and Zarya are also inside the CSAF Music Library (https://csaf.itch.io/music-library), which holds every music album the studio has made and
adds each new one; Solano is the newest and joins it at its next update. This volume is the three village albums on their own.

## How this download was made

Each album folder was copied from that album's own tested download, and every file was checked against that download's manifest by
sha256 before it was copied; catalogue.json records each folder's digest. Nothing was re-rendered for this volume.

## Licence

`LICENSE.txt` in this folder covers the whole download, and every album also carries its own `LICENSE.txt`. In short: use the music
in commercial games and other finished work, in as many projects as you like, no credit required; do not resell or redistribute the
music itself as music. A copy and paste credit line is in `LICENSE.txt` if you want one.

## How the music was made

Every track is composed by code: themes and chord progressions written in code, developed across each album by a composition system
written with AI assistance, then rendered from the MIDI through FluidSynth and the GeneralUser GS soundfont. There are no recorded
samples beyond that soundfont and no generative audio model anywhere in the chain. The cover art and store images are AI-generated.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
