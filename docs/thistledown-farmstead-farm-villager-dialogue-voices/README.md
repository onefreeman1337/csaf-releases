# Thistledown Farmstead: Dialogue Voices for the Farm Side of a Cozy Animal Village (10 farm villagers who talk in made-up syllables, every syllable in 5 moods, 650+ sounds): Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Thistledown Farmstead: Dialogue Voices for the Farm Side of a Cozy Animal Village (10 farm villagers who talk in made-up syllables, every syllable in 5 moods, 650+ sounds)  
**Engine:** Any engine (WAV and OGG)  
**Docs published:** 2027-01-02


---

# Thistledown Farmstead: Dialogue Voices for the Farm Side of a Cozy Animal Village

**650 dialogue sounds. 10 speakers, each talking in a made up language of its own, in 5 moods.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What this is

Dialogue voices for the farm side of a cozy animal village: ten villagers who live and work there, from
the dairymaid to the innkeeper. As a line of dialogue types out, the villager talks in synthesised syllables, consonant
plus vowel, so the line sounds like speech in an invented language rather than a beep. Every villager has
its own voice and its own set of twelve syllables (the sets overlap a little: the most any two villagers
share is 4, for the cow and the pig, the horse and the pig, the donkey and the duck and the sheep and the duck), and one carries a trait: the sheep's voice trembles.
No villager moos, bleats or barks: these are voices, not animal calls.

**Pack 2 of Thistledown.** Your purchase holds both packs: Thistledown's first pack, ten riverside and woodland
villagers (mole, toad, badger, heron, hedgehog, hare, moth, goose, fox, field mouse), and this one. This pack uses the same five moods, five cues, file naming
and letter map format, so the two casts drop into one game together. The series measurement below checks all
30 voices of both packs and our earlier pack Babble 01 against each other: 435 of 435 pairs are separated.

| speaker | who | speaks with | pitch | syllable |
| --- | --- | --- | --- | --- |
| **Donkey** | The carter. The lowest voice on the farm, a gruff one. | d, w and n | 88 Hz | 170 ms |
| **Horse** | The ploughman. A deep, steady voice. | h, n and r | 97 Hz | 241 ms |
| **Cow** | The dairymaid. A low, slow voice, gentle as the evening milking. | m, b and l | 107 Hz | 350 ms |
| **Pig** | The innkeeper. A hearty, low voice. | w, m and h | 134 Hz | 124 ms |
| **Goat** | The gardener. Quick and nimble, never still for long. | t, g and y | 189 Hz | 82 ms |
| **Sheep** | The weaver. Slow and patient, with a tremble in the voice. | w, l and y | 198 Hz | 320 ms |
| **Cat** | The night watch. A slow, drawling voice that takes its time. | sh, n and m | 229 Hz | 337 ms |
| **Duck** | The laundress. A high voice at a medium pace, busy at the pond. | k, w and d | 252 Hz | 116 ms |
| **Sheepdog** | The farmhand. High and eager, the words tumbling out. | r, b and f | 297 Hz | 60 ms |
| **Hen** | The schoolmistress. Quick, and the highest voice on the farm. | t, k and p | 359 Hz | 62 ms |

Pitch and syllable length are measured off the shipped neutral syllables, not typed.

## What every speaker ships

- **12 syllables in each of 5 moods**: neutral, happy, angry, sad, question. The whole set is there in every mood, so the
  letter map keeps working when a line is shouted, sad or a question.
- **5 cues**: `open` (the dialogue box opens: a short two-syllable call), `advance` (next line: a brief closed-mouth "mm"), `close` (the conversation ends: a falling two-syllable sign-off), `hmm` (an ellipsis or a pause to think: a long hummed "hmm"), `laugh` (a short laugh in this voice).
- **A letter map** (`letter_map.json`): every letter a-z goes to the syllable in that speaker's language
  that sounds most like it, and a letter always gives the same syllable in that voice. Which letters
  sound depends on the stride, counted across the whole line, so the same word can sound different in
  two lines, and a short word can fall between strides and play nothing.
- **Spare syllables.** The letter map reaches between 10 and 12 of each speaker's 12 syllables. The
  other 7 syllables (cow lo; horse ho; pig wo; goat te, yae; duck ka; hen ko), 35 files
  across the 5 moods, are never played by the map or the helper; they ship for your own mapping or for random variation.

Files are named `<speaker>_<mood>_<syllable>` (for example `pig_happy_wo`) and `<speaker>_cue_<cue>`.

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
  cow "low", "slow"; horse "low"; donkey "lowest"; pig "low"; goat "fast"; sheep "slow", "tremble"; cat "slow"; duck "high", "medium"; sheepdog "high", "fast"; hen "highest", "fast". 15 of 15 hold. The other words in the table
  ("gentle", "steady", "gruff", "hearty", "nimble", "patient", "drawling", "eager" and the like) describe the
  character and are not measurements.
- **The vowels are real vowels.** Each speaker's vowels are shaped by a modelled vocal tract, and wherever
  two of its vowels should clearly differ in their first or second resonance, they measure in that order:
  91 of 91 vowel comparisons hold.
- **The cast stays a cast in every mood.** All 45 pairs of speakers are separated by at least
  12% in brightness or 25% in syllable length, and that holds separately in each
  of the 5 moods (225 pairs).
- **Syllables stay separate at text speed.** Three test lines were typed in every speaker and mood at
  30, 45, 60 characters per second, playing a syllable on every Nth letter (the stride table
  below) and letting syllables overlap. **3310 of 3310** syllable boundaries dip clearly
  between one syllable and the next. The lines:
  "The old bridge is out, so take the river road before dark."
  "Wait! Did you hear that? Something is moving in the hall."
  "Welcome back, traveller. Rest here, the fire is warm tonight."
  Control: a syllable on every letter at 60 chars/s smears: 10/10 speakers fall below 95% separated (mean 8%).

## Using it

1. Pick a speaker and a mood. Use `question` for a line ending in a question mark.
2. For each letter as it appears, look up its syllable in `letter_map.json` and play
   `<speaker>_<mood>_<syllable>` on every Nth letter, N from the table below, starting with the FIRST letter
   of the line (letters 1, N+1, 2N+1 and so on). Skip spaces and punctuation: they are not counted.
3. Play `_cue_open` when the box opens, `_cue_advance` on the next line, `_cue_close` when the conversation
   ends, `_cue_hmm` for an ellipsis and `_cue_laugh` where it fits.

**Stride (play a syllable every N letters)** at 30 / 45 / 60 characters per second:

| speaker | stride |
| --- | --- |
| Cow | 11 / 17 / 22 |
| Horse | 8 / 12 / 15 |
| Donkey | 6 / 8 / 11 |
| Pig | 4 / 6 / 8 |
| Goat | 3 / 4 / 6 |
| Sheep | 10 / 15 / 20 |
| Cat | 11 / 16 / 21 |
| Duck | 4 / 6 / 8 |
| Sheepdog | 2 / 3 / 4 |
| Hen | 2 / 3 / 4 |

The slow villagers have long strides because they speak slowly: the cow says fewer syllables
per second than the sheepdog.

**Godot 4:** `engine/godot/farmstead_voice.gd` is a small helper node.

1. Copy `farmstead_voice.gd`, the `ogg/` folder and `letter_map.json` into your project, for example into
   `res://thistledown_farmstead/`.
2. Add a `FarmsteadVoice` node and set `speaker` (one of `cow`, `horse`, `donkey`, `pig`, `goat`, `sheep`, `cat`, `duck`, `sheepdog`, `hen`), `mood`,
   `folder` and `chars_per_second` (your text speed; the nearest of 30, 45, 60 picks the stride, default 45).
3. Call `reset()` at the start of each line and `type_glyph(ch)` for every character your text box reveals.
   `play_cue("open")` plays a cue.

The helper plays from a pool of 8 players (`voices`), so syllables overlap the way the preview lines and
the separation test above do. When every player is busy (text skipped ahead in one frame, say), the next
syllable takes the player of the syllable that started earliest, so a cue is cut only if 8 cues are playing
at once. The pack's test harness runs it headless in a blank Godot 4.7.2 project from the extracted zip: every
speaker and mood loads, every cue plays, a cue and six syllables land on separate players, and a cue followed by
twenty syllables in one frame is still playing at the end.

**Any other engine:** `letter_map.json` holds everything the helper uses: each speaker's syllables, its
stride at 30, 45, 60 characters per second and its letter map. The logic is the three steps above.
Let syllables overlap (several voices, or a polyphonic player): at 45 characters per second 165 of the
600 syllable files (120 of the 120 sad ones) last longer than the gap to that speaker's next
stride, so a single channel would cut them short.

**Gain.** Every file is normalised to the same loudness target and the inner 80% of the pack sits inside
**0.18 dB**, so switching speaker or mood keeps the measured level steady (an RMS measure: a bright voice can still seem louder than a dark one at the same level).

**Other files.** `pack.json` lists every file with its speaker, mood and syllable; the 50 cues carry
`"cue"` and are voiced in the neutral mood, so filter on `cue` rather than on mood. `pack_proof.json` is the
signal gate's record. `series_proof.json` is the measurement of this cast against Thistledown's first pack and our
earlier pack Babble 01 (speaker names in it such as toad and heron are Thistledown's, bram and wren are Babble 01's,
listed so the comparison can be checked).

**Using both packs.** Thistledown's first pack is in the same purchase (its own download on the same page). Its
helper, `VillageVoice`, does the same job as `FarmsteadVoice` here; `FarmsteadVoice` also keeps cues playing when
text skips ahead, so it is the one to use for both casts (point `folder` at either pack's folder). The class names
differ, so both helpers can sit in one project.

## How it was made

Everything is synthesised from code: a glottal source driven through a cascade of moving formant
resonators, with each consonant built from what consonants are made of (a burst, a hiss, a hum, a glide).
No recordings, no third-party samples, no voice model. The synthesis is deterministic, so the same code
run twice produces identical audio, and there is no upstream rights holder who could claim these sounds.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools.
The sounds themselves are self-contained procedural synthesis and no generative audio model was used
at any point. The cover and the store graphics are drawn by that same AI written code; no image model
made them.

## Honest limits

- These are **invented languages**, not words. Nothing here says anything in English or any real language.
- **No species sounds.** Nobody moos, bleats or barks; the animals show in the voices, not in calls.
- **Slow speakers say little.** At 45 characters per second the cow plays one syllable every 17
  letters, so a short line may be one or two syllables. That is the price of keeping syllables separate.
- **Only the letters a to z play.** Accented letters and other scripts play nothing as shipped; map them
  yourself in `letter_map.json` (for example é to e) if you localise.
- **Mood is per line.** A line mixing a statement and a question ("Hello! Are you well?") takes one mood;
  split it into two lines, or pick the mood of the part that ends the line.
- **Five moods, no more.** There is no surprised, scared, sleepy or whispered set; pick the nearest of the five.
- **Text speed.** Strides were measured at 30, 45, 60 characters per second only. The helper uses the
  nearest of those for any other speed, and instant or skipped text plays whatever letters it is fed that frame;
  at a very fast speed or on a skip, call `reset()` and play one cue instead.
- **No random variation.** The same letter in the same voice and mood plays the same file every time; the
  7 spare syllables above are there if you want to add variation yourself.
- **One vowel sits out of line.** The sheepdog's u measures fronter than its own a (second resonance
  1959 Hz against 1779 Hz). The vowel comparisons above only test vowels that differ by at least 1.25x in
  the reference table, and a and u differ by less in their second resonance, so that pair is not claimed.
- **One helper, for Godot.** Other engines get `letter_map.json` and the three steps above, not a plugin.
- The measurements (`pack_proof.json`: 6509 checks, plus the claims and legibility results in
  `pack.json`) are **signal** measurements. They are not a judgement that a voice sounds good or
  charming. Listen to the free demo before you buy.

---

*Thistledown Farmstead: Dialogue Voices for the Farm Side of a Cozy Animal Village* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Thistledown Farmstead by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
