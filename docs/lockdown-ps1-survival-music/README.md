# Lockdown: 132 PS1 Survival Action and Horror Music Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Lockdown: 132 PS1 Survival Action and Horror Music Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-04


---

# Lockdown: three PlayStation-era survival action scores, every area in an explore and a danger take

Copyright (c) 2026 Core Systems Asset Factory

This download holds **3 complete survival action game music albums** in the PlayStation style: **Outbreak** for a city going under,
**Station** for a station gone dark, and **Quarantine Zone** for a sealed military zone. **132 tracks** in all (108 full pieces and
24 short cues), each as an **.ogg** file and its editable **.mid** source (132 MIDI files), about **2 h 40 min** of
music. **108** of the tracks carry sample-accurate loop points in their OGG tags (`LOOPSTART` and `LOOPLENGTH`, in samples); the
other 24 are short cues that play once.

## Explore and danger: two takes of every area

**84 of the 108 full pieces** are the two takes of **42 areas** (fourteen on Outbreak, fourteen on Station, fourteen on Quarantine Zone).
The explore take is the area while nothing is hunting the player; the danger take is the same music with a colour part and percussion
added, for when the player is seen. The two takes of an area share the tempo, the metre, the key, the sections, the chord of every bar and
the loop points, so a game can start them together, one muted, and fade between them without a jump in the music. Each album's own
verifier checked the shared notes note for note in this download (each album's bullet below). Each album's own `README.md` lists both
takes of every area in its track list, explains the takes in a section of their own (and how to fade between them), and has engine notes for
Godot, Unity, GameMaker and RPG Maker. Each take is a complete mix levelled on its own, so the takes are made to be faded between, not stacked.

The other **24 full pieces** are the single pieces each album holds once: its title theme, a chase, two safe rooms, a boss, a countdown, a final boss and an ending.

## What is in it

| folder | album | tracks | full pieces | areas x takes | single pieces | cues | running time |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `outbreak/` | Outbreak (A PlayStation-Era Survival Action Score, Every Area in an Explore and a Danger Take) | 44 | 36 | 14 x 2 | 8 | 8 | 51:19 |
| `station/` | Station (A PlayStation-Era Survival Action Score for a Space Station, Every Area in an Explore and a Danger Take) | 44 | 36 | 14 x 2 | 8 | 8 | 53:57 |
| `quarantine/` | Quarantine Zone (A PlayStation-Era Survival Action Score for a Sealed Military Zone, Every Area in an Explore and a Danger Take) | 44 | 36 | 14 x 2 | 8 | 8 | 54:21 |

- **Outbreak** (`outbreak/`), for a city going under. Fourteen areas, each in two takes (explore and danger) that share the tempo, the metre, the key, the sections, the chord of every bar and the loop points: 28 of its 36 full pieces. Its own verifier checks that every one of the explore takes' 6,642 lead, pad, bass and counter-line notes is in its danger take, note for note on the same instrument; the danger takes add a colour part (4,320 notes) and an orchestral percussion part (2,044 hits). Plus eight single pieces ("Outbreak", "Safe Room: The Locker Room", "He Is Following", "Cornered by Him", "Safe Room: The Pharmacy Back Room", "Self-Destruct Sequence", "Patient Zero", and "First Light Over the City") and eight short cues ("You Died", "Item Found", "Door Unlocked", "They Saw You", "Progress Saved", "File Found", "Threat Down", and "Escaped").
  Its seed theme `strain` (it climbs a third and sinks three steps below where it began) sounds in its own shape in **all 44 tracks**.
- **Station** (`station/`), for a station gone dark. Fourteen areas, each in two takes (explore and danger) that share the tempo, the metre, the key, the sections, the chord of every bar and the loop points: 28 of its 36 full pieces. Its own verifier checks that every one of the explore takes' 6,617 lead, pad, bass and counter-line notes is in its danger take, note for note on the same instrument; the danger takes add a colour part (3,720 notes) and an orchestral percussion part (2,044 hits). Plus eight single pieces ("Station", "Safe Room: The Galley", "In the Vents", "The Creature", "Safe Room: The Quiet Module", "Reactor Overload", "The Nest", and "Earthrise") and eight short cues ("Signal Lost", "Supplies Found", "Bulkhead Open", "Motion Detected", "Log Saved", "Audio Log Found", "Creature Down", and "Pod Launched").
  Its seed theme `orbit` (it dips a step, climbs a third and a step and falls back to where it began) sounds in its own shape in **all 44 tracks**.
- **Quarantine Zone** (`quarantine/`), for a sealed military zone. Fourteen areas, each in two takes (explore and danger) that share the tempo, the metre, the key, the sections, the chord of every bar and the loop points: 28 of its 36 full pieces. Its own verifier checks that every one of the explore takes' 6,778 lead, pad, bass and counter-line notes is in its danger take, note for note on the same instrument; the danger takes add a colour part (3,952 notes) and an orchestral percussion part (2,064 hits). Plus eight single pieces ("Quarantine Zone", "Searchlights", "Safe Room: The Supply Shed", "The Standoff", "Safe Room: The Chapel Tent", "Air Strike Inbound", "The Warden", and "Extraction") and eight short cues ("Mission Failed", "Keycard Found", "Gate Unlocked", "Spotted", "Radio Check", "Field Report Found", "Warden Down", and "Chopper Inbound").
  Its seed theme `cordon` (it drops a third and climbs three steps, ending a step above where it began) sounds in its own shape in **all 44 tracks**.

Each album folder is that album's own download, unchanged: its tracks, its MIDI, its own `README.md` (every track by title, the takes, the
PlayStation render profile, and how to use the loop tags in Godot, Unity, GameMaker and RPG Maker), its own `LICENSE.txt` and a `proofs/`
folder with what was measured on its MIDI and audio. Start with an album's `README.md`.

## Formats

Counted from the files in this download: OGG Vorbis at 44.1 kHz, stereo, and a Standard MIDI File beside every track.
The loop points are written into each looping .ogg file's Vorbis comments, so RPG Maker MV and MZ read them with no setup; the album
Readmes say how to use them in other engines.

## Also in the Music Library

All three albums are also inside the CSAF Music Library (https://csaf.itch.io/music-library), which holds every music album the studio has made and
adds each new one on its launch day. This volume is the three survival action scores on their own. The studio's PSX character packs
are on the PSX Character Library page (https://csaf.itch.io/psx-character-library).

## How this download was made

Each album folder was copied from that album's own tested download, and every file was checked against that download's manifest by
sha256 before it was copied; catalogue.json records each folder's digest. Nothing was re-rendered for this volume.

## Licence

`LICENSE.txt` in this folder covers the whole download, and every album also carries its own `LICENSE.txt`. In short: use the music
in commercial games and other finished work, in as many projects as you like, no credit required; do not resell or redistribute the
music itself as music. A copy and paste credit line is in `LICENSE.txt` if you want one.

## How the music was made

Every track is composed by code: themes and chord progressions written in code, developed across each album by a composition system
written with AI assistance. The audio was rendered from the MIDI with FluidSynth on a PlayStation-style render profile: sampled orchestral
players from VSCO 2 Community Edition (CC0) reduced to 22,050 Hz mono and passed through the PlayStation's own sample codec (PS-ADPCM),
the remaining instruments from the GeneralUser GS soundfont, and the PlayStation sound chip's reverb algorithm implemented from its public
documentation. No sample, soundfont or game audio is included, and there is no generative audio model anywhere in the chain. The full
wording is in `LICENSE.txt`. The cover art and store images are AI-generated.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
