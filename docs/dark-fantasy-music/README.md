# Dark Fantasy Music: 130 Soulslike, Gothic and ARPG Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Dark Fantasy Music: 130 Soulslike, Gothic and ARPG Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-08


---

# Dark Fantasy Music: three complete dark fantasy game scores, the ruined kingdom, the sunken cathedral and the descent

Copyright (c) 2026 Core Systems Asset Factory

This download holds **3 complete game music albums** for a dark fantasy, soulslike or action RPG game: a ruined kingdom, from the bonfire to the last ember (Ashen Realm), a sunken cathedral and its catacombs, from the camp in the nave to the climb up and out (The Sunken Choir), and a burned town and the five levels under it, down to the abyss and back up to daylight (Nadir).
**130 tracks** in all (108 full pieces and 22 short cues), each as an **.ogg** file and its editable
**.mid** source (130 MIDI files), about **3 h 26 min** of music. **107** of the tracks carry sample-accurate loop points in their OGG tags (`LOOPSTART` and `LOOPLENGTH`, in samples); the other
23 play once: 22 short cues and The Sunken Choir's ending piece, "Up, and Out".

## One tune from the bonfire to the abyss

Nadir is built on Ashen Realm's seed theme `kindle`, the bonfire: the same scale steps (up a third, down a step, up a step, up a step) and the same semitones (3, down 1, 1, 2)
in both albums' `album.json`. Ashen Realm states it in 41 of its 44 tracks (in its own shape in 24) and Nadir in its own shape in all
44 of its tracks, so a game that goes down from the ruined kingdom into the dark can carry the bonfire's tune with it. The Sunken Choir has a seed
theme of its own, `kyrie` (up a fourth, down a step, down a step, up a third), stated in all 42 of its tracks.

## What is in it

| folder | album | tracks | full pieces | cues | loop-tagged | running time |
| --- | --- | --- | --- | --- | --- | --- |
| `ashen-realm/` | Ashen Realm (A Soulslike Score) | 44 | 35 | 9 | 35 | 60:06 |
| `the-sunken-choir/` | The Sunken Choir (A Gothic Dungeon Crawler Score) | 42 | 38 | 4 | 37 | 67:40 |
| `nadir/` | Nadir (An Action RPG Descent Score) | 44 | 35 | 9 | 35 | 78:09 |

- **Ashen Realm** (`ashen-realm/`, A Soulslike Score) scores a ruined kingdom, from the bonfire to the last ember: 35 full pieces and nine short cues (Foe Felled, Fallen, Kindled, Strength Returns, An Ember Claimed, Something Waits Beyond, A New Ruin, An Invader, and The Old Horn Sounds).
  Its seed theme `kindle` (up a third, down a step, up a step, up a step) is stated in **41 of its 44 tracks** (228 statements in every form); the three tracks without it (An Ember Claimed, Something Waits Beyond, and An Invader) state another of the album's themes. Every one of its 35 looping full pieces breathes inside the part that loops: measured bar by bar on the shipped .ogg between its loop tags (932 bars), its loudest bar is at least 28 dB louder than its quietest (the smallest swing 28.3 dB, the median 31.5 dB), and no bar drops below -60 dB (the quietest -53.7 dB), so the quiet is music, not a gap. It uses no drum kit at all (no part on MIDI channel 10 in any of its 44 tracks).
- **The Sunken Choir** (`the-sunken-choir/`, A Gothic Dungeon Crawler Score) scores a sunken cathedral and its catacombs, from the camp in the nave to the climb up and out: 38 full pieces and four short cues (Cleared, Unmade, Consecrated, and A Door That Opens).
  Its seed theme `kyrie` (up a fourth, down a step, down a step, up a third) is stated in **all 42 tracks** (in its own shape in 30 of them; 374 statements in every form). It uses no drum kit at all (no part on MIDI channel 10 in any of its 42 tracks). Its ending piece, "Up, and Out", plays once and carries no loop tags.
- **Nadir** (`nadir/`, An Action RPG Descent Score) scores a burned town and the five levels under it, down to the abyss and back up to daylight: 35 full pieces and nine short cues (Level Up, Victory, You Have Fallen, A Waypoint, Treasure, A Rare Find, Something Stirs, Deeper Still, and The Way Home).
  Its seed theme `kindle` (up a third, down a step, up a step, up a step) is stated in its own shape in **all 44 tracks** (823 statements in every form). Its modes darken on the way down: all 33,737 of its pitched notes sit in their track's mode, and the mean brightness of each level's modes falls level by level (4.67, 2.8, 2.2, 1.4, 1.2, 1, from the town to the abyss, which is phrygian only). Its drums gather weight: the town, the way back up and every cue have none; its 26 descent pieces play the soundfont's Orchestral kit, and the drum hits per loop bar rise on every level, from 2.65 to 20.71 (11,398 hits).

Each album folder is that album's own download, unchanged: its tracks, its MIDI, its own `README.md` (every track by title, and how to
use the loop tags in Godot, Unity, GameMaker and RPG Maker), its own `LICENSE.txt` and a `proofs/` folder with what was measured on
its MIDI and audio. Start with an album's `README.md`.

## Formats

Counted from the files in this download: OGG Vorbis at 44.1 kHz, stereo, and a Standard MIDI File beside every track.
The loop points are written into each looping .ogg file's Vorbis comments, so RPG Maker MV and MZ read them with no setup; the album
Readmes say how to use them in other engines.

**Godot 4 and an .ogg:** Ashen Realm's and The Sunken Choir's READMEs were written before a correction and name the WAV importer's
fields (Loop Mode, Loop Begin). For an .ogg, select the file, tick **Loop** in the Import dock and set **Loop Offset** to the track's
LOOPSTART divided by 44100 (Godot counts in seconds), then Reimport. The other albums' Readmes already say this.

## Also in the Music Library

Ashen Realm and The Sunken Choir are also inside the CSAF Music Library (https://csaf.itch.io/music-library), which holds every music album the studio has made and
adds each new one; Nadir is the newest and joins it at its next update. This volume is the three dark fantasy albums on their own.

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
