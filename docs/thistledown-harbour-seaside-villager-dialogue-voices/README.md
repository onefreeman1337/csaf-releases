# Thistledown Harbour: Dialogue Voices for the Harbour Side of a Cozy Animal Village: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Thistledown Harbour: Dialogue Voices for the Harbour Side of a Cozy Animal Village  
**Engine:** Any engine (WAV and OGG)  
**Docs published:** 2027-01-02


---

# Thistledown Harbour: Dialogue Voices for the Harbour Side of a Cozy Animal Village

**650 dialogue sounds. 10 speakers, each talking in a made up language of its own, in 5 moods.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What this is

Dialogue voices for the harbour side of a cozy animal village: ten villagers who live and work there, from
the lighthouse keeper to the market crier. As a line of dialogue types out, the villager talks in synthesised syllables,
consonant plus vowel, so the line sounds like speech in an invented language rather than a beep. Every villager has
its own voice and its own set of twelve syllables (the sets overlap a little: the most any two villagers
share is 6, for the sea turtle and the otter), and one carries a trait: the seal's voice is muffled.
No villager cries, barks or squawks: these are voices, not animal calls.

**Pack 3 of Thistledown.** Your purchase holds all three packs: Thistledown's first pack, ten riverside and woodland
villagers (mole, toad, badger, heron, hedgehog, hare, moth, goose, fox, field mouse), Thistledown Farmstead, ten farm villagers (pig, cow, donkey, horse, goat, sheep, hen, cat, duck, sheepdog),
and this one. This pack uses the same five moods, five cues, file naming and letter map format, so the three casts drop
into one game together. The series measurement below checks all 40 voices of the three packs and our earlier pack
Babble 01 against each other: 780 of 780 pairs are separated.

| speaker | who | speaks with | pitch | syllable |
| --- | --- | --- | --- | --- |
| **Sea Turtle** | The lighthouse keeper. The lowest voice at the harbour, and the slowest. | d, l and h | 94 Hz | 409 ms |
| **Lobster** | The chandler. A low voice at a medium pace, counting out rope and nails. | n, r and w | 116 Hz | 123 ms |
| **Seal** | The harbour diver. A low, muffled voice, as if still under the water. | b, m and h | 188 Hz | 176 ms |
| **Cormorant** | The harbourmaster. A low, slow voice that keeps the quay in order. | g, k and l | 193 Hz | 242 ms |
| **Crab** | The net mender. The words come out fast, in short clipped syllables. | d, b and n | 214 Hz | 75 ms |
| **Eel** | The night fisher. A slow voice, out on the pier after dark. | s, sh and h | 238 Hz | 279 ms |
| **Gull** | The fishmonger. A slow voice that draws out every word over the catch. | k, y and r | 297 Hz | 218 ms |
| **Otter** | The boatwright. A high voice at a medium pace. | w, l and d | 327 Hz | 132 ms |
| **Puffin** | The sailmaker. A high voice that takes its time. | p, t and y | 359 Hz | 357 ms |
| **Oystercatcher** | The market crier. The highest voice at the harbour, and fast. | p, k and d | 428 Hz | 87 ms |

Pitch and syllable length are measured off the shipped neutral syllables, not typed.

## What every speaker ships

- **12 syllables in each of 5 moods**: neutral, happy, angry, sad, question. The whole set is there in every mood, so the
  letter map keeps working when a line is shouted, sad or a question.
- **5 cues**: `open` (the dialogue box opens: a two syllable greeting), `advance` (next line: a closed mouth "mm"), `close` (the conversation ends: a falling two syllable sign off), `hmm` (an ellipsis or a pause to think: a hummed "hmm"), `laugh` (a laugh in this voice).
- **A letter map** (`letter_map.json`): every letter a-z goes to the syllable in that speaker's language
  that sounds most like it, and a letter always gives the same syllable in that voice. Which letters
  sound depends on the stride, counted across the whole line, so the same word can sound different in
  two lines, and a short word can fall between strides and play nothing.
- **Spare syllables.** The letter map reaches between 9 and 11 of each speaker's 12 syllables. The
  other 15 syllables (sea turtle ho, ha; lobster no; seal ho; crab do; cormorant go, ga, ko; eel shu, he; gull ro; puffin yo, yae; otter da; oystercatcher ki), 75 files
  across the 5 moods, are never played by the map or the helper; they ship for your own mapping or for random variation.

Files are named `<speaker>_<mood>_<syllable>` (for example `otter_happy_we`) and `<speaker>_cue_<cue>`.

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
  sea turtle "lowest", "slowest"; lobster "low", "medium"; seal "low", "muffled"; crab "fast"; cormorant "low", "slow"; eel "slow"; gull "slow"; puffin "high", "slow"; otter "high", "medium"; oystercatcher "highest", "fast". 17 of 17 hold. The other words in the table describe each
  villager's job and character; where they speak of pace ("clipped", "draws out every word", "takes its time") or of
  the seal's water, they restate the measured "fast", "slow" and "muffled".
  What each word means, measured on each villager's twelve neutral syllables against the rest of this cast: **lowest**
  and **highest** are the lowest and highest pitch of the 10; **low** is one of the 4 lowest pitches and
  **high** one of the 3 highest; **fast** is an average syllable of 95 ms or less, **medium** over
  105 ms up to 140 ms, **slow** 190 ms or more, and **slowest** the longest average syllable of the 10;
  **muffled** is the least brightness for its own pitch in the cast. A villager between two bands (the seal's
  176 ms, say) carries no pace word.
- **The vowels are real vowels.** Each speaker's vowels are shaped by a modelled vocal tract, and wherever
  two of its vowels should clearly differ in their first or second resonance, they measure in that order:
  93 of 93 vowel comparisons hold.
- **The cast stays a cast in every mood.** All 45 pairs of speakers are separated by at least
  12% in brightness or 25% in syllable length, and that holds separately in each
  of the 5 moods (225 pairs).
- **This cast is its own beside the other packs.** All 780 of 780 pairs of the 40 voices of the three
  Thistledown packs and Babble 01 are separated in brightness or syllable length (`series_proof.json`), and the
  transposed copies of voices planted as a control are caught, 30 of 30.
- **Syllables stay separate at text speed.** Three test lines were typed in every speaker and mood at
  30, 45, 60 characters per second, playing a syllable on every Nth letter (the stride table
  below) and letting syllables overlap. **2555 of 2555** syllable boundaries dip clearly
  between one syllable and the next. The lines:
  "The tide is out, so take the long pier before the fog rolls in."
  "Wait! Did you hear that? Something is moving under the boats."
  "Welcome back, sailor. Sit down, the stove is warm tonight."
  Control: a syllable on every letter at 60 chars/s smears: 10/10 speakers fall below 95% separated (mean 6%).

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
| Sea Turtle | 13 / 20 / 26 |
| Lobster | 4 / 6 / 8 |
| Seal | 6 / 9 / 11 |
| Crab | 3 / 4 / 5 |
| Cormorant | 8 / 12 / 16 |
| Eel | 9 / 13 / 18 |
| Gull | 7 / 11 / 14 |
| Puffin | 12 / 17 / 23 |
| Otter | 5 / 7 / 9 |
| Oystercatcher | 3 / 4 / 6 |

The slow villagers have long strides because they speak slowly: the sea turtle says fewer syllables
per second than the crab.

**Godot 4:** `engine/godot/harbour_voice.gd` is a small helper node.

1. Copy `harbour_voice.gd`, the `ogg/` folder and `letter_map.json` into your project, for example into
   `res://thistledown_harbour/`.
2. Add a `HarbourVoice` node and set `speaker` (one of `turtle`, `lobster`, `seal`, `crab`, `cormorant`, `eel`, `gull`, `puffin`, `otter`, `oystercatcher`), `mood`,
   `folder` and `chars_per_second` (your text speed; the nearest of 30, 45, 60 picks the stride, default 45).
3. Call `reset()` at the start of each line and `type_glyph(ch)` for every character your text box reveals.
   `play_cue("open")` plays a cue.
4. If your dialogue has its own audio bus, set `bus` (default `Master`) to its name; every player in the pool
   sends there.

The helper plays from a pool of 8 players (`voices`), so syllables overlap the way the preview lines and
the separation test above do. When every player is busy (text skipped ahead in one frame, say), the next
syllable takes the player of the syllable that started earliest, so a cue is cut only if 8 cues are playing
at once. The pack's test harness runs it headless in a blank Godot 4.7.2 project from the extracted zip: every
speaker and mood loads, every cue plays, a cue and six syllables land on separate players, a cue followed by
twenty syllables in one frame is still playing at the end, the `bus` reaches every player, and a speaker id the
folder does not hold plays nothing instead of stopping the game.

**Any other engine:** `letter_map.json` holds everything the helper uses: each speaker's syllables, its
stride at 30, 45, 60 characters per second and its letter map. The logic is the three steps above.
Let syllables overlap (several voices, or a polyphonic player): at 45 characters per second 164 of the
600 syllable files (117 of the 120 sad ones) last longer than the gap to that speaker's next
stride, so a single channel would cut them short.

**Gain.** Every file is normalised to the same loudness target and the inner 80% of the pack sits inside
**0.19 dB**, so switching speaker or mood keeps the measured level steady (an RMS measure: a bright voice can still seem louder than a dark one at the same level).

**Other files.** `pack.json` lists every file in its `sounds` array, each with its `voice` (the speaker id),
`mood` and `syllable`; the 50 cues carry `"cue"` and are voiced in the neutral mood (`MANIFEST.md` lists them
as neutral too), so filter on `cue` rather than on mood. `pack_proof.json` is the
signal gate's record. `series_proof.json` is the measurement of this cast against Thistledown's first pack,
Thistledown Farmstead and our earlier pack Babble 01 (speaker names in it such as toad and heron are Thistledown's,
cow and hen are Farmstead's, bram and wren are Babble 01's, listed so the comparison can be checked).

**Using all three packs.** Thistledown's first pack and Thistledown Farmstead are in the same purchase (their own
downloads on the same page). Their helpers, `VillageVoice` and `FarmsteadVoice`, do the same job as `HarbourVoice`
here, with one difference when text skips ahead and every player is busy: `HarbourVoice` and `FarmsteadVoice` keep a
cue playing unless every player holds one, while `VillageVoice` takes the next player in turn, cue or not.
`HarbourVoice` can voice all three casts: set `folder` to that pack's folder first, then `speaker` to one of its
ids (Thistledown: mole, toad, badger, heron, hedgehog, hare, moth, goose, fox, mouse; Farmstead: pig, cow, donkey, horse, goat, sheep, hen, cat, duck, sheepdog). Setting `folder` on a running node
reloads that folder's letter map; a speaker id the folder does not hold plays nothing and prints one warning. For
two casts talking at once, use one node each. The class names differ, so the helpers can sit in one project.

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
- **No species sounds.** Nobody cries, barks or squawks; the animals show in the voices, not in calls.
- **Slow speakers say little.** At 45 characters per second the sea turtle plays one syllable every 20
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
  15 spare syllables above are there if you want to add variation yourself.
- **No yes, no, thanks or trade cues.** The 5 cues are open, advance, close, hmm and laugh. A shop or market line
  ("Two fish, please", "Thank you!") is voiced through the letters like any other line.
- **No shouted or calling set.** The market crier and the fishmonger speak in the same 5 moods as everyone
  else; angry is the nearest to a shout, and there is no separate calling set.
- **One voice per villager.** There are no child or elder versions of a villager.
- **One cast per helper node at a time.** A `HarbourVoice` node voices one folder's speakers; for two casts talking
  at once, use one node each.
- **One helper, for Godot.** Other engines get `letter_map.json` and the three steps above, not a plugin.
- The measurements (`pack_proof.json`: 6509 checks, plus the claims and legibility results in
  `pack.json`) are **signal** measurements. They are not a judgement that a voice sounds good or
  charming. Listen to the free demo before you buy.

---

*Thistledown Harbour: Dialogue Voices for the Harbour Side of a Cozy Animal Village* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Thistledown Harbour by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
