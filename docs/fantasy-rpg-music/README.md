# Fantasy RPG Music: 178 Medieval Tracks in Four Albums — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Fantasy RPG Music: 178 Medieval Tracks in Four Albums  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-08


---

# Fantasy RPG Music: four complete high fantasy game scores, the campaign, the road, the fight and the war

Copyright (c) 2026 Core Systems Asset Factory

This download holds **4 complete game music albums** for a medieval or high fantasy RPG: the whole campaign, from the high city and the villages through the wilds and the deep places to the crowning (The Long Campaign), the road between, from the first fields to the journey's end, at a trot, by caravan, down the river and by airship (Wayfarer), every fight, from the long table and first blood through the rival and the general to the last field (Ironmarch), and one war in seven acts, from the oath sworn through the march, the siege and the field to the pyre and the road home (Oathfield).
**178 tracks** in all (159 full pieces and 19 short cues), each as an **.ogg** file and its editable
**.mid** source (178 MIDI files), about **4 h 14 min** of music. **159** of the tracks carry sample-accurate loop points in their OGG tags (`LOOPSTART` and `LOOPLENGTH`, in samples); the other
19 play once: 19 short cues.

## One oath from the campaign to the war

Oathfield is built on The Long Campaign's seed theme `banner`, the oath tune: the same scale steps (up a fourth, down a step, up a third, down a step) in both albums' `album.json`.
The Long Campaign states it in all 50 of its tracks (in its own shape in 42) and Oathfield in its own shape in all
44 of its tracks, so the war a campaign ends in carries the campaign's own oath. Wayfarer and Ironmarch each have a seed
theme of their own, stated in every one of their tracks: `road` (up a fifth, down a step, down a step, up a step) in all 42 of Wayfarer's and `ironmarch`
(up a third, the same note again, the same note again, down a step) in all 42 of Ironmarch's. So this is four voices, not one: two albums share a tune, two bring their own.

## What is in it

| folder | album | tracks | full pieces | cues | loop-tagged | running time |
| --- | --- | --- | --- | --- | --- | --- |
| `the-long-campaign/` | The Long Campaign (European High Fantasy Score) | 50 | 47 | 3 | 47 | 82:08 |
| `wayfarer/` | Wayfarer (An Overworld & Travel Score) | 42 | 38 | 4 | 38 | 50:52 |
| `ironmarch/` | Ironmarch (A Complete Combat Score) | 42 | 38 | 4 | 38 | 40:00 |
| `oathfield/` | Oathfield (A Medieval War Epic Score) | 44 | 36 | 8 | 36 | 80:50 |

- **The Long Campaign** (`the-long-campaign/`, European High Fantasy Score) scores the whole campaign, from the high city and the villages through the wilds and the deep places to the crowning: 47 full pieces and three short cues (Carried, Fallen, and The Oath Kept).
  Its seed theme `banner` (up a fourth, down a step, up a third, down a step) is stated in **all 50 tracks** (in its own shape in 42 of them; 372 statements in every form). It uses no drum kit at all (no part on MIDI channel 10 in any of its 50 tracks).
- **Wayfarer** (`wayfarer/`, An Overworld & Travel Score) scores the road between, from the first fields to the journey's end, at a trot, by caravan, down the river and by airship: 38 full pieces and four short cues (A New Region, All Aboard, Milestone, and Rest a While).
  Its seed theme `road` (up a fifth, down a step, down a step, up a step) is stated in its own shape in **all 42 tracks** (360 statements in every form). Its road changes with the sky: each of its 28 open-sky tracks is in a major mode (ionian, lydian, and mixolydian) and each of its 14 shadow tracks in a minor one (aeolian, dorian, harmonic minor, and phrygian), checked by its own prover on this download. It uses no drum kit at all (no part on MIDI channel 10 in any of its 42 tracks).
- **Ironmarch** (`ironmarch/`, A Complete Combat Score) scores every fight, from the long table and first blood through the rival and the general to the last field: 38 full pieces and four short cues (The Field Is Ours, Broken, Blooded, and Fall In).
  Its seed theme `ironmarch` (up a third, the same note again, the same note again, down a step) is stated in **all 42 tracks** (in its own shape in 37 of them; 327 statements in every form). It uses no drum kit at all (no part on MIDI channel 10 in any of its 42 tracks).
- **Oathfield** (`oathfield/`, A Medieval War Epic Score) scores one war in seven acts, from the oath sworn through the march, the siege and the field to the pyre and the road home: 36 full pieces and eight short cues (Victory, The Field Is Lost, Level Up, Rally, Retreat, A New Front, Spoils, and The Oath Kept).
  Its seed theme `banner` (up a fourth, down a step, up a third, down a step) is stated in its own shape in **all 44 tracks** (769 statements in every form). Every one of its 44 tracks carries a voice part (14,247 sung notes), it uses no brass and no timpani anywhere, and all 33,892 of its pitched notes sit in their track's mode. It is the only album here with a drum kit: a field drum on the soundfont's Orchestral kit plays in its 23 war pieces, from the muster to the field, and the drum hits per loop bar rise act by act (3.71, 6.46, 9.32, 13.1; 8,360 hits), while the oath, the pyre, the road home and every cue have none.

Each album folder is that album's own download, unchanged: its tracks, its MIDI, its own `README.md` (every track by title, and how to
use the loop tags in Godot, Unity, GameMaker and RPG Maker), its own `LICENSE.txt` and a `proofs/` folder with what was measured on
its MIDI and audio. Start with an album's `README.md`.

## Formats

Counted from the files in this download: OGG Vorbis at 44.1 kHz, stereo, and a Standard MIDI File beside every track.
The loop points are written into each looping .ogg file's Vorbis comments, so RPG Maker MV and MZ read them with no setup; the album
Readmes say how to use them in other engines.

**Godot 4 and an .ogg:** The Long Campaign's, Wayfarer's, and Ironmarch's READMEs were written before a correction and name the WAV importer's
fields (Loop Mode, Loop Begin). For an .ogg, select the file, tick **Loop** in the Import dock and set **Loop Offset** to the track's
LOOPSTART divided by 44100 (Godot counts in seconds), then Reimport. Oathfield's README already says this.

## Also in the Music Library

The Long Campaign, Wayfarer, and Ironmarch are also inside the CSAF Music Library (https://csaf.itch.io/music-library), which holds every music album the studio has made and
adds each new one; Oathfield is the newest and joins it at its next update. This volume is the four fantasy RPG albums on their own.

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
