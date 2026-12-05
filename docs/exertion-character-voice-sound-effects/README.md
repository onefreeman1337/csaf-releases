# Exertion: 420 Character Voice Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Exertion: 420 Character Voice Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/sound-library  
**Docs published:** 2026-12-05


---

# Exertion: Character Effort Voices for Ten Characters (Fight, Move, React)

**420 character effort voices in 3 kits, WAV and OGG, for any game engine: Fight (120 sounds), Move (140 sounds) and React (160 sounds).**

Ten characters, each with a full set of efforts: fighting, moving and reacting. Wren (the hero), Pip (a child), Mott (an elder), Bellamy (a merchant), Grask (a warrior), Seraphine (a noble), Snik (a trickster), Unit (a robot), Wisp (a spirit) and Bram (a giant). They are the ten speakers of Babble 01, the studio's syllabic dialogue voice pack, rendered from the same voice settings, so a game's characters grunt, cry and sigh in the voices they talk in. Each kit is a complete pack in its own folder, with its own Readme, licence, cue sheet, naming manifest and proof.

**These are synthesised voices, not recordings of people.** Every sound is generated from code by a source and filter voice model: no samples, no recordings, no third party audio and no generative audio model. Stylised game voices; listen to the free demo first.

## The kits

| Folder | Kit | Sounds | Loops |
|---|---|---|---|
| `Fight/` | Fight: Combat Effort Voices for Ten Characters | 120 | 0 |
| `Move/` | Move: Movement Effort Voices for Ten Characters | 140 | 20 |
| `React/` | React: Reaction Voices for Ten Characters | 160 | 0 |
| | **Total** | **420** | **20** |

**Fight**: Fight is the sound of a character in a fight: a short sharp effort on a quick swing, a breath in and a full shout on a big one, a short cry on a light hit, a long pained one on a heavy hit, a falling cry that fades on a breath at defeat, and a closed mouth grunt with a puff of air on a block. Each character is hurt on a ladder: the light hurt, the heavy hurt and the defeat get longer in that order, so a game can pick the cry by the size of the hit.

**Move**: Move is the sound of a character getting around a level: a short rising effort on takeoff, an exhale on landing, a strained hum and a breath out on a pull up, a rising strained grunt on a heavy lift, a sharp effort on a throw and a falling cry on a drop. Each character can carry something: lift, a seamless straining loop while it is held, then the throw. The out of breath loop runs after a sprint until the character recovers.

**React**: React is the sound of a character responding to the world: a sharp breath in at a shock, a short rising oh, a rising cheer at a win, a breath in and a long falling sigh, a long yawn, a breath building up into a sneeze, a cough or two, and a trembling hum when cold or scared.

## Licence, the short version

**Royalty free. Commercial use. No attribution required.** Full terms in `LICENSE.txt` (each kit folder carries the same terms). Credit line, if you want one:

```
Sound effects: "Exertion" by Core Systems Asset Factory
```

## Proof

Each kit's `pack_proof.json` carries a sha256 and a full measurement record for every file: **3,829** signal checks across the 3 kits, 0 failed. Every kit was compared file by file with the studio's eight voice packs (Babble 01 among them), and with its sibling kits. They measure signal, not taste; listen to the free demo first.

*Core Systems Asset Factory · Exertion: Character Effort Voices for Ten Characters (Fight, Move, React) · 420 sounds*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
