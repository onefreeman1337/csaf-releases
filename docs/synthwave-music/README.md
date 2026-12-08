# Synthwave Music: 130 Cyberpunk and 80s Night Drive Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Synthwave Music: 130 Cyberpunk and 80s Night Drive Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-08


---

# Synthwave Music: three complete synthwave game scores, the neon city, the megacorp tower and the 80s night drive

Copyright (c) 2026 Core Systems Asset Factory

This download holds **3 complete game music albums** for a synthwave or cyberpunk game: a neon city at night, from the street to the top of its tower (Nightglass), one corporate building, from the welcome video to the fire exit (Compliance), and an 80s night drive, from the interstate at dusk to the coast at dawn (Chrome Coast).
**130 tracks** in all (112 full pieces and 18 short cues), each as an **.ogg** file and its editable
**.mid** source (130 MIDI files), about **2 h 42 min** of music. **112** of the tracks carry sample-accurate loop
points in their OGG tags (`LOOPSTART` and `LOOPLENGTH`, in samples); the other 18 are short cues that play once.

## One tune from the neon city to the coast road

Chrome Coast is built on Nightglass's seed theme `nightglass`: the same scale steps (up a sixth, down a step, down a step, down a step) and the same semitones (8, down 1, down 2, down 2)
in both albums' `album.json`. It is stated in its own shape in all 42 Nightglass tracks and in all 44 Chrome Coast tracks, so a game
that leaves the city for the road can carry one tune between them. Compliance has a seed theme of its own, `chime` (up a third, up a third, down a step, down a fourth),
stated in its own shape in all 44 of its tracks.

## What is in it

| folder | album | tracks | full pieces | cues | loop-tagged | running time |
| --- | --- | --- | --- | --- | --- | --- |
| `nightglass/` | Nightglass (A Complete Neon City Score) | 42 | 38 | 4 | 38 | 47:58 |
| `compliance/` | Compliance (A Megacorp Dystopia Score) | 44 | 38 | 6 | 38 | 58:07 |
| `chrome-coast/` | Chrome Coast (An 80s Night Drive and Action Score) | 44 | 36 | 8 | 36 | 56:20 |

- **Nightglass** (`nightglass/`, A Complete Neon City Score) scores a neon city at night, from the street to the top of its tower: 38 full pieces and four short cues (Uplink, Clear, Flatline, and Contact).
  Its seed theme `nightglass` (up a sixth, down a step, down a step, down a step) is stated in its own shape in **all 42 tracks** (345 statements in every form). It uses no drum kit at all (no part on MIDI channel 10 in any of its 42 tracks); its own `proofs/one_theme_proof.json` lists the seed's statements track by track.
- **Compliance** (`compliance/`, A Megacorp Dystopia Score) scores one corporate building, from the welcome video to the fire exit: 38 full pieces and six short cues (Access Granted, Access Denied, Incident Logged, Quota Met, Terminated, and Security Alert).
  Its seed theme `chime` (up a third, up a third, down a step, down a fourth) is stated in its own shape in **all 44 tracks** (1,655 statements in every form). A clock ticks: one side stick on every beat of every bar of its first 39 tracks (4,564 ticks), and the last five tracks, outside the building, hold no percussion at all; voices (GM choir and voice oohs) sound only in those five (749 notes). Inside the building its chords slow act by act, one change every 1, 2, 4 and then 8 bars: 569 chord changes across 38 full pieces, read back out of the MIDI. All 38 full pieces loop for 60 seconds or more (the shortest 62.22 s).
- **Chrome Coast** (`chrome-coast/`, An 80s Night Drive and Action Score) scores an 80s night drive, from the interstate at dusk to the coast at dawn: 36 full pieces and eight short cues (Mission Start, Stage Clear, Game Over, New High Score, Power Up, Alarm, Checkpoint, and Continue).
  Its seed theme `nightglass` (up a sixth, down a step, down a step, down a step) is stated in its own shape in **all 44 tracks** (680 statements in every form). Its bass drives: eight bass notes on the eighth-note grid in every one of the 1,416 loop bars of its 36 full pieces (11,328 notes). Every full piece plays on one of three drum kits from the soundfont, never the standard kit (808/909 11, Electronic 14, Power 11; 15,872 hits), and its eight cues have no drums.

Each album folder is that album's own download, unchanged: its tracks, its MIDI, its own `README.md` (every track by title, and how to
use the loop tags in Godot, Unity, GameMaker and RPG Maker), its own `LICENSE.txt` and a `proofs/` folder with what was measured on
its MIDI and audio. Start with an album's `README.md`.

## Formats

Counted from the files in this download: OGG Vorbis at 44.1 kHz, stereo, and a Standard MIDI File beside every track.
The loop points are written into each looping .ogg file's Vorbis comments, so RPG Maker MV and MZ read them with no setup; the album
Readmes say how to use them in other engines.

**Godot 4 and an .ogg:** Nightglass's README was written before a correction and names the WAV importer's
fields (Loop Mode, Loop Begin). For an .ogg, select the file, tick **Loop** in the Import dock and set **Loop Offset** to the track's
LOOPSTART divided by 44100 (Godot counts in seconds), then Reimport. The other albums' Readmes already say this.

## Also in the Music Library

Nightglass and Compliance are also inside the CSAF Music Library (https://csaf.itch.io/music-library), which holds every music album the studio has made and
adds each new one; Chrome Coast is the newest and joins it at its next update. This volume is the three synthwave albums on their own.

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
