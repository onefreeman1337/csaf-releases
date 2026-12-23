# Thistledown: Dialogue Voices for a Cozy Animal Village (10 animal villagers who talk in made-up syllables, every syllable in 5 moods, 650+ sounds) — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Thistledown: Dialogue Voices for a Cozy Animal Village (10 animal villagers who talk in made-up syllables, every syllable in 5 moods, 650+ sounds)  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/thistledown-cozy-animal-village-dialogue-voices  
**Docs published:** 2026-12-23


---

# Thistledown: Dialogue Voices for a Cozy Animal Village

**650 dialogue sounds. 10 speakers, each talking in a made up language of its own, in 5 moods.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What this is

Dialogue voices for a cozy animal village. As a line of dialogue types out, the villager talks in
synthesised syllables, consonant plus vowel, so the line sounds like speech in an invented language
rather than a beep. Every villager has its own voice and its own set of twelve syllables (the sets
overlap a little: the most any two villagers share is 6, the toad and the mole), and a few carry a
species trait in every mood: the moth's voice flutters, the mole's is muffled, the heron's vowels are long
and dry. No villager honks, croaks or squeaks: these are voices, not animal calls.

| speaker | who | speaks with | pitch | syllable |
| --- | --- | --- | --- | --- |
| **Badger** | The miller. A deep, gruff voice. | d, g, r and h | 91 Hz | 175 ms |
| **Toad** | The ferryman. Low and slow, in no hurry to reach the other bank. | b, w, m and g | 109 Hz | 268 ms |
| **Mole** | The well digger. A slow, muffled voice, as if from under the ground. | m, n and w | 119 Hz | 229 ms |
| **Heron** | The elder. Long, dry vowels with no breath in them, the slowest talker of all. | k, r and l | 149 Hz | 382 ms |
| **Hedgehog** | The baker. A warm voice in the middle of the village. | p, f and n | 175 Hz | 176 ms |
| **Goose** | The postmistress. Prim and proper, at a medium pace. | h, n and k | 207 Hz | 124 ms |
| **Fox** | The shopkeeper. A sly voice that talks fast. | sh, d and r | 229 Hz | 85 ms |
| **Hare** | The runner. High and quick, the words tumbling out. | t, p and l | 260 Hz | 61 ms |
| **Moth** | The lamplighter. A high, breathy voice with a flutter in it, like wings. | f, v, h and w | 289 Hz | 174 ms |
| **Field Mouse** | The youngest. Tiny and quick, the highest voice in the village. | y, z and t | 437 Hz | 60 ms |

Pitch and syllable length are measured off the shipped neutral syllables, not typed.

## What every speaker ships

- **12 syllables in each of 5 moods**: neutral, happy, angry, sad, question. The whole set is there in every mood, so the
  letter map keeps working when a line is shouted, sad or a question.
- **5 cues**: `open` (the dialogue box opens: a short two-syllable call), `advance` (next line: a brief closed-mouth "mm"), `close` (the conversation ends: a falling two-syllable sign-off), `hmm` (an ellipsis or a pause to think: a long hummed "hmm"), `laugh` (a short laugh in this voice).
- **A letter map** (`letter_map.json`): every letter a-z goes to the syllable in that speaker's language
  that sounds most like it, and a letter always gives the same syllable in that voice. Which letters
  sound depends on the stride, counted across the whole line, so the same word can sound different in
  two lines, and a short word can fall between strides and play nothing.
- **Spare syllables.** The letter map reaches between 9 and 12 of each speaker's 12 syllables. The
  other 10 syllables (hedgehog fu, ni, fo; mole nu, mo; fox she; field mouse zi, yu; heron ro; moth ve), 50 files
  across the 5 moods, are never played by the map or the helper; they ship for your own mapping or for random variation.

Files are named `<speaker>_<mood>_<syllable>` (for example `hedgehog_happy_pi`) and `<speaker>_cue_<cue>`.

**Hear it in use first:** `preview/` holds one typed line per speaker (10 lines), built only from the
shipped files by exactly the method below at 45 characters per second, with that speaker's open
and close cues around it. `preview/lines.json` gives each line's text.

## How it behaves, measured

Every statement in this section is re-measured from the shipped files by the pack's own test harness.

- **The moods move the voice the way they say.** For every speaker, over its 12 syllables: happy is higher
  and quicker than neutral, angry is brighter and quicker, sad is lower, slower and darker, and a question
  rises at the end (its late pitch at least 1.10x its middle) while neutral stays nearly level (at most
  1.02x). 40 of 40 speaker and mood checks hold.
- **Some words in the table are measured.** These claim words are checked against the whole cast:
  toad "low", "slow"; badger "low"; hedgehog "middle"; goose "medium"; hare "high", "fast"; mole "slow", "muffled"; fox "fast"; field mouse "highest", "fast"; heron "slowest", "dry"; moth "high", "breathy", "flutter". 17 of 17 hold. The other words in the table
  ("gruff", "warm", "sly", "prim and proper", "tiny" and the like) describe the character and are not
  measurements.
- **The vowels are real vowels.** Each speaker's vowels are shaped by a modelled vocal tract, and wherever
  two of its vowels should clearly differ in their first or second resonance, they measure in that order:
  79 of 79 vowel comparisons hold.
- **The cast stays a cast in every mood.** All 45 pairs of speakers are separated by at least
  12% in brightness or 25% in syllable length, and that holds separately in each
  of the 5 moods (225 pairs).
- **Syllables stay separate at text speed.** Three test lines were typed in every speaker and mood at
  30, 45, 60 characters per second, playing a syllable on every Nth letter (the stride table
  below) and letting syllables overlap. **3300 of 3300** syllable boundaries dip clearly
  between one syllable and the next. The lines:
  "The old bridge is out, so take the river road before dark."
  "Wait! Did you hear that? Something is moving in the hall."
  "Welcome back, traveller. Rest here, the fire is warm tonight."
  Control: a syllable on every letter at 60 chars/s smears: 10/10 speakers fall below 95% separated (mean 8%).

## Using it

1. Pick a speaker and a mood. Use `question` for a line ending in a question mark.
2. For each letter as it appears, look up its syllable in `letter_map.json` and play
   `<speaker>_<mood>_<syllable>` on every Nth letter, N from the table below. Skip spaces and punctuation.
3. Play `_cue_open` when the box opens, `_cue_advance` on the next line, `_cue_close` when the conversation
   ends, `_cue_hmm` for an ellipsis and `_cue_laugh` where it fits.

**Stride (play a syllable every N letters)** at 30 / 45 / 60 characters per second:

| speaker | stride |
| --- | --- |
| Toad | 9 / 13 / 17 |
| Badger | 6 / 9 / 11 |
| Hedgehog | 6 / 9 / 11 |
| Goose | 4 / 6 / 8 |
| Hare | 2 / 3 / 4 |
| Mole | 8 / 11 / 15 |
| Fox | 3 / 4 / 6 |
| Field Mouse | 2 / 3 / 4 |
| Heron | 12 / 18 / 24 |
| Moth | 6 / 9 / 11 |

The slow villagers have long strides because they speak slowly: the heron says fewer syllables
per second than the field mouse.

**Godot 4:** `engine/godot/village_voice.gd` is a small helper node.

1. Copy `village_voice.gd`, the `ogg/` folder and `letter_map.json` into your project, for example into
   `res://thistledown/`.
2. Add a `VillageVoice` node and set `speaker` (one of `toad`, `badger`, `hedgehog`, `goose`, `hare`, `mole`, `fox`, `mouse`, `heron`, `moth`), `mood`,
   `folder` and `chars_per_second` (your text speed; the nearest of 30, 45, 60 picks the stride, default 45).
3. Call `reset()` at the start of each line and `type_glyph(ch)` for every character your text box reveals.
   `play_cue("open")` plays a cue.

The helper plays from a pool of 8 players (`voices`), so syllables overlap the way the preview lines and
the separation test above do, and a cue is never cut off by the next syllable. The pack's test harness runs it
headless in a blank Godot 4.7.2 project from the extracted zip: every speaker and mood loads, every cue plays,
and a sequence of a cue and six syllables lands on separate players.

**Any other engine:** `letter_map.json` holds everything the helper uses: each speaker's syllables, its
stride at 30, 45, 60 characters per second and its letter map. The logic is the three steps above.
Let syllables overlap (several voices, or a polyphonic player): at 45 characters per second 153 of the
600 syllable files (120 of the 120 sad ones) last longer than the gap to that speaker's next
stride, so a single channel would cut them short.

**Gain.** Every file is normalised to the same loudness target and the inner 80% of the pack sits inside
**0.21 dB**, so switching speaker or mood keeps the measured level steady (an RMS measure: a bright voice can still seem louder than a dark one at the same level).

**Other files.** `pack.json` lists every file with its speaker, mood and syllable; the 50 cues carry
`"cue"` and are voiced in the neutral mood, so filter on `cue` rather than on mood. `pack_proof.json` is the
signal gate's record. `series_proof.json` is the measurement of this cast against our earlier pack Babble 01
(the speaker names in it such as bram and wren are Babble 01's, listed so the comparison can be checked).

## How it was made

Everything is synthesised from code: a glottal source driven through a cascade of moving formant
resonators, with each consonant built from what consonants are made of (a burst, a hiss, a hum, a glide).
No recordings, no third-party samples, no voice model. The synthesis is deterministic, so the same code
run twice produces identical audio, and there is no upstream rights holder who could claim these sounds.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI
assistance. The sounds themselves are self-contained procedural synthesis and no generative audio model
was used at any point. The cover art and store graphics are AI-generated.

## Honest limits

- These are **invented languages**, not words. Nothing here says anything in English or any real language.
- **No species sounds.** Nobody honks, croaks or squeaks; the animals show in the voices, not in calls.
- **Slow speakers say little.** At 45 characters per second the heron plays one syllable every 18
  letters, so a short line may be one or two syllables. That is the price of keeping syllables separate.
- **Only the letters a to z play.** Accented letters and other scripts play nothing as shipped; map them
  yourself in `letter_map.json` (for example é to e) if you localise.
- **Mood is per line.** A line mixing a statement and a question ("Hello! Are you well?") takes one mood;
  split it into two lines, or pick the mood of the part that ends the line.
- **One helper, for Godot.** Other engines get `letter_map.json` and the three steps above, not a plugin.
- The measurements (`pack_proof.json`: 5859 checks, plus the claims and legibility results in
  `pack.json`) are **signal** measurements. They are not a judgement that a voice sounds good or
  charming. Listen to the free demo before you buy.

---

*Thistledown: Dialogue Voices for a Cozy Animal Village* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Thistledown by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
