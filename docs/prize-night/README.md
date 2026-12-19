# Prize Night: A Game Show, Quiz, Lottery Draw and Bingo Hall Score — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Prize Night: A Game Show, Quiz, Lottery Draw and Bingo Hall Score  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Store page:** https://csaf.itch.io/prize-night  
**Docs published:** 2026-12-19


---

# PRIZE NIGHT — A GAME SHOW, QUIZ, LOTTERY DRAW AND BINGO HALL SCORE
### 48 tracks, 57:45

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 48 tracks across 48 slots, written in
one musical language from one family of 7 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **4,170** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **48 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **48 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Four quiz rounds, three tensions each: 12 of the 31 full pieces

Each of the 4 question beds comes in three versions:

- **LOW**, while the question is read;
- **RISING**, while the player is thinking;
- **HIGH**, when the time is nearly gone.

The three versions of a round share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. They are layers
of one piece. RISING holds every note of LOW at the same time, pitch, length and velocity, part by part (lead, pad, bass and counter-line), and adds
one pulsing instrument (part `colour`). HIGH holds every note of RISING and adds the drums (parts `drum` and `kit`). The added parts start where the
loop starts. Nothing else changes.

- **Round One** (08, 09, 10): vibraphone lead; rising adds the marimba; high adds bass drum, side stick, high wood block and low wood block.
- **The Hard Round** (11, 12, 13): clarinet lead; rising adds the pizzicato strings; high adds low floor tom, pedal hi-hat, low tom and high wood block.
- **Head to Head** (14, 15, 16): muted trumpet lead; rising adds the electric guitar (clean); high adds bass drum, snare, closed hi-hat and claves.
- **The Final Question** (17, 18, 19): violin lead; rising adds the orchestral harp; high adds bass drum, side stick and ride cymbal.

Counted from the .mid files: across the 4 rounds, 2,280 notes of the low versions are found note for note in the rising versions, which add
1,260 notes; every note of the rising versions is found in the high versions, which add 1,596 drum hits. Each round's three .ogg files
carry the same LOOPSTART and LOOPLENGTH sample values.

### Raising the tension

Start the three .ogg files of a round together, in sync, with rising and high silent, and fade from one to the next as the time runs down. Or load one
version at a time and switch at the same playback position. The tune and the harmony carry straight on with no restart. Each version is also a complete
piece on its own. Layered music is an old habit in games and quiz shows and is not claimed as new here; what this record adds is that the shared notes
are identical in the shipped files, and checked.

In Godot 4 the folder `godot/` does this for you: attach `quiz_music.gd` to an AudioStreamPlayer, pick the round, and set `tension` from 0 (low)
through 0.5 (rising) to 1 (high), or point it at the question's Timer and it climbs by itself (`godot/README.md`). It was run in a blank Godot
4.7.2 project on the .ogg files in this download, for all four rounds.

## The clocks and the spins: six pieces that end on a hit

These six do not loop. Start the file when the timer or the wheel starts, and the hit (a full chord with a bass drum and a crash cymbal) lands on the
second in the title.

- **Sixty Second Clock, Thirty Second Clock and Ten Second Clock** (32, 33 and 34): the hit is at 60, 30 and 10 seconds. They are one piece: the thirty second clock is
  the last thirty seconds of the sixty, and the ten second clock is its last ten, note for note. A wood block ticks once a second, and twice a second in the
  last ten.
- **Eight Second Spin** (35): 32 clicks, the last gap 6 times as long as the first, then the hit at 8 seconds.
- **Fifteen Second Spin** (36): 64 clicks, the last gap 8 times as long as the first, then the hit at 15 seconds.
- **Thirty Second Spin** (37): 128 clicks, the last gap 8 times as long as the first, then the hit at 30 seconds.

The clicks of a spin sit on the beat grid and their gaps only ever widen, so a wheel can be animated to them: the gaps are listed in sixteenths of a bar
in `album.json` (`timed`). After the hit each piece rings on for one bar and its decay.

## One seed

Every track on the record, from the title to the last cue, states the `prize` theme in its own shape: a jump of a fourth, a wink down and up, and the
fall back to where it started. The show itself (the title, the walk on, the host, the lightning round, the grand prize, the consolation prize and the
credits) turns on `marquee`; the four question beds on `question`; the draw on `drawn`; the bingo hall and the app on `dabber`; the clocks and the spins
on `ticker`; the win cues on `applause`.

## The running order

### The Show

- 01. Prize Night
- 02. The Contestants Walk On
- 03. The Host's Desk
- 04. The Lightning Round
- 05. The Grand Prize
- 06. The Consolation Prize
- 07. Roll Credits

### The Think Beds

- 08. Round One (Low Tension)
- 09. Round One (Rising Tension)
- 10. Round One (High Tension)
- 11. The Hard Round (Low Tension)
- 12. The Hard Round (Rising Tension)
- 13. The Hard Round (High Tension)
- 14. Head to Head (Low Tension)
- 15. Head to Head (Rising Tension)
- 16. Head to Head (High Tension)
- 17. The Final Question (Low Tension)
- 18. The Final Question (Rising Tension)
- 19. The Final Question (High Tension)

### The Draw

- 20. The Draw Opens
- 21. The Ball Machine
- 22. Checking the Ticket
- 23. The Rollover

### The Bingo Hall

- 24. Eyes Down
- 25. The Interval
- 26. Full House

### The App

- 27. The Prize Wheel
- 28. Scratch Cards
- 29. The Quiz Lobby
- 30. The Leaderboard
- 31. The Prize Shop

### The Clocks and the Spins

- 32. Sixty Second Clock
- 33. Thirty Second Clock
- 34. Ten Second Clock
- 35. Eight Second Spin
- 36. Fifteen Second Spin
- 37. Thirty Second Spin

### The Cues

- 38. Correct Answer
- 39. Wrong Answer
- 40. Time Up
- 41. The Hint
- 42. On a Streak
- 43. Double or Nothing
- 44. The Steal
- 45. Tie Break
- 46. Number Drawn
- 47. Prize Reveal
- 48. The Winner

## Loops

All 31 full pieces loop, the shortest for 63.0 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The six timed pieces and the 11 cues (Correct Answer, Wrong Answer, Time Up, The Hint, On a Streak, Double or Nothing, The Steal, Tie Break, Number Drawn, Prize Reveal and The Winner) play once and do not loop.

### Percussion

Only the HIGH version of a question bed has drums (listed above). Of the other full pieces, Prize Night (bass drum, snare, ride cymbal and tambourine); The Contestants Walk On (bass drum, snare, closed hi-hat and tambourine); The Lightning Round (bass drum, snare, closed hi-hat and cowbell); The Grand Prize (bass drum, snare and tambourine); Roll Credits (bass drum, side stick and closed hi-hat); The Draw Opens (bass drum and snare); The Ball Machine (high bongo, low bongo, maracas and muted triangle); The Rollover (bass drum, snare, open hi-hat and tambourine); Eyes Down (bass drum, side stick and ride cymbal); Full House (bass drum, snare, closed hi-hat and cowbell); The Prize Wheel (bass drum, high wood block, muted triangle and open triangle); Scratch Cards (bass drum, cabasa, short guiro and long guiro); The Quiz Lobby (bass drum, side stick and maracas); The Leaderboard (bass drum, snare and closed hi-hat) have percussion,
and The Host's Desk, The Consolation Prize, Checking the Ticket, The Interval and The Prize Shop have none. Of the cues, only Prize Reveal has percussion: a snare roll and a crash.

### Instruments

Every pitched part is one of 32 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

acoustic grand piano, electric piano 1, electric piano 2, celesta, vibraphone, marimba, percussive organ, tango accordion, electric guitar (jazz), electric guitar (clean), acoustic bass, electric bass (finger), synth bass, violin, cello, pizzicato strings, orchestral harp, timpani, string ensemble, choir aahs, trumpet, trombone, muted trumpet, French horn, brass section, synth brass, alto sax, tenor sax, clarinet, flute, square lead and saw lead.

The `.mid` files are the real sources: load them into your own instruments to replace any part. No television, radio or lottery theme is quoted anywhere
on this record, and no traditional tune is used; every tune on it was composed for it.

More packs, guides and free tools: https://csassetfactory.com/

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Prize Night | Title screen | D# ionian | 132 | 1:22 | 240545 / 3367637 |
|  2 | The Contestants Walk On | Walk on | F mixolydian | 116 | 1:33 | 273724 / 3832138 |
|  3 | The Host's Desk | Host / talk | G# ionian | 100 | 1:48 | 317520 / 4445280 |
|  4 | The Lightning Round | Speed round | E aeolian | 160 | 1:08 | 198450 / 2778300 |
|  5 | The Grand Prize | Grand prize | A# lydian | 112 | 1:36 | 283500 / 3969000 |
|  6 | The Consolation Prize | Losing screen | G ionian | 120 | 1:24 | 264600 / 3439800 |
|  7 | Roll Credits | Credits | D ionian | 108 | 1:40 | 294000 / 4116000 |
|  8 | Round One (Low Tension) | Question, low | A dorian | 92 | 1:57 | 345130 / 4831827 |
|  9 | Round One (Rising Tension) | Question, rising | A dorian | 92 | 1:57 | 345130 / 4831827 |
| 10 | Round One (High Tension) | Question, high | A dorian | 92 | 1:57 | 345130 / 4831827 |
| 11 | The Hard Round (Low Tension) | Question, low | C harmonic minor | 88 | 2:03 | 360818 / 5051455 |
| 12 | The Hard Round (Rising Tension) | Question, rising | C harmonic minor | 88 | 2:03 | 360818 / 5051455 |
| 13 | The Hard Round (High Tension) | Question, high | C harmonic minor | 88 | 2:03 | 360818 / 5051455 |
| 14 | Head to Head (Low Tension) | Question, low | F# aeolian | 108 | 1:40 | 294000 / 4116000 |
| 15 | Head to Head (Rising Tension) | Question, rising | F# aeolian | 108 | 1:40 | 294000 / 4116000 |
| 16 | Head to Head (High Tension) | Question, high | F# aeolian | 108 | 1:40 | 294000 / 4116000 |
| 17 | The Final Question (Low Tension) | Question, low | D phrygian | 76 | 2:22 | 417789 / 5849053 |
| 18 | The Final Question (Rising Tension) | Question, rising | D phrygian | 76 | 2:22 | 417789 / 5849053 |
| 19 | The Final Question (High Tension) | Question, high | D phrygian | 76 | 2:22 | 417789 / 5849053 |
| 20 | The Draw Opens | Lottery draw | G lydian | 104 | 1:44 | 305308 / 4274307 |
| 21 | The Ball Machine | Ball machine | A ionian | 138 | 1:18 | 230087 / 3221217 |
| 22 | Checking the Ticket | Check the ticket | E dorian | 96 | 1:53 | 330750 / 4630500 |
| 23 | The Rollover | Jackpot rollover | C mixolydian | 124 | 1:27 | 256065 / 3584903 |
| 24 | Eyes Down | Bingo calling | C ionian | 112 | 1:36 | 283500 / 3969000 |
| 25 | The Interval | Bingo interval | G# mixolydian | 132 | 1:15 | 240545 / 3066955 |
| 26 | Full House | Bingo win | A# mixolydian | 144 | 1:15 | 220500 / 3087000 |
| 27 | The Prize Wheel | Prize wheel | C# lydian | 116 | 1:33 | 273724 / 3832138 |
| 28 | Scratch Cards | Scratch card | B ionian | 126 | 1:26 | 252000 / 3528000 |
| 29 | The Quiz Lobby | Lobby / menu | F dorian | 104 | 1:44 | 305308 / 4274307 |
| 30 | The Leaderboard | Leaderboard | D mixolydian | 120 | 1:30 | 264600 / 3704400 |
| 31 | The Prize Shop | Shop | F# ionian | 100 | 1:48 | 317520 / 4445280 |
| 32 | Sixty Second Clock | Countdown, 60 s | A harmonic minor | 120 | 1:05 | one-shot |
| 33 | Thirty Second Clock | Countdown, 30 s | A harmonic minor | 120 | 0:35 | one-shot |
| 34 | Ten Second Clock | Countdown, 10 s | A harmonic minor | 120 | 0:15 | one-shot |
| 35 | Eight Second Spin | Wheel spin, 8 s | C ionian | 120 | 0:13 | one-shot |
| 36 | Fifteen Second Spin | Wheel spin, 15 s | F lydian | 128 | 0:19 | one-shot |
| 37 | Thirty Second Spin | Wheel spin, 30 s | E mixolydian | 128 | 0:34 | one-shot |
| 38 | Correct Answer | Right answer | C ionian | 152 | 0:06 | one-shot |
| 39 | Wrong Answer | Wrong answer | C harmonic minor | 120 | 0:07 | one-shot |
| 40 | Time Up | Time up | A aeolian | 132 | 0:06 | one-shot |
| 41 | The Hint | Hint used | D lydian | 112 | 0:13 | one-shot |
| 42 | On a Streak | Streak | G mixolydian | 148 | 0:11 | one-shot |
| 43 | Double or Nothing | Double up | F dorian | 124 | 0:12 | one-shot |
| 44 | The Steal | Steal | E dorian | 144 | 0:06 | one-shot |
| 45 | Tie Break | Tie break | D aeolian | 120 | 0:11 | one-shot |
| 46 | Number Drawn | Number / line | G lydian | 138 | 0:06 | one-shot |
| 47 | Prize Reveal | Prize reveal | A# ionian | 112 | 0:11 | one-shot |
| 48 | The Winner | Winner | D# ionian | 128 | 0:12 | one-shot |

## The theme family

Everything here grows from **7 themes written in code**, one seed and six cells beside it:
`prize` jumps a fourth, winks, and comes home: every track.
`marquee` is the show itself: the title, the walk on, the host, the lightning round, the prizes and the credits.
`question` looks one way, then the other, and ends higher than it began: the four question beds.
`ticker` climbs in even steps with one step back: the clocks, the spins and the tie break.
`drawn` dips, pops up and rolls down: the lottery draw.
`dabber` drops and dabs back up the card: the bingo hall and the app.
`applause` climbs two thirds and settles: the streak, the prize reveal and the winner.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `prize` | The Prize | up a fourth, down a step, up a step, down a fourth; ends where it began | The call that says somebody is about to win something: a jump, a wink, and back to the host. Stated in its own shape in every track. |
| `marquee` | The Marquee | up a step, up a third, down a step, up a step, down a third; ends a step up | The show itself: the title, the walk on, the host, the lightning round, the grand prize, the consolation prize and the credits. |
| `question` | The Question | up a step, down a third, up a step, up a step, up a step; ends a third up | The four think beds: a line that looks one way, then the other, and ends higher than it started, as a question does. |
| `ticker` | The Ticker | up a step, up a step, down a step, up a step, up a step; ends a fourth up | The clocks and the wheel spins: even steps climbing, with one step back. |
| `drawn` | The Draw | down a step, up a fourth, down a step, up a step, down a third; ends where it began | The lottery: a dip, a ball popping up the tube, and the roll down the rail. The draw opening, the ball machine, the results and the rollover. |
| `dabber` | The Dabber | down a third, up a step, up a step, up a step, down a step; ends where it began | The bingo hall and the app around it: a drop, three quick dabs back up the card, and a step home. |
| `applause` | The Applause | up a third, up a third, down a step, up a step, down a step; ends a fourth up | The win cues: two thirds climbing, a shake at the top and a held note settling. |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point. On all 31 loops the last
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
| Theory checks | **838 passed, 0 failed** across 48 tracks |
| Audio checks | **525 passed, 0 failed** |
| Distinct keys | 31 |
| Tempo range | 76–160 BPM |
| Instrument palette | 32 instruments across the whole album |
| Slots covered | 48 |
| Theme statements | 4170 across the album |
| Development forms | prime, inversion, retrograde, retrogradeInversion, contraction, head, expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free six-track preview** — **Prize Night**, **Round One (Low Tension)**, **Round One (Rising Tension)**, **Round One (High Tension)**, **Ten Second Clock** and **Prize Reveal**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/prize-night>

This record is sold on its question beds and its clocks: 4 quiz rounds in three tensions that share every note of the layer below, and clocks and
wheel spins that end on a hit. The six free tracks are "Prize Night" (the title), "Round One" in all three tensions (one whole round: open the three
.mid files and compare the lead, pad, bass and counter parts), the "Ten Second Clock" and the "Prize Reveal".

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
