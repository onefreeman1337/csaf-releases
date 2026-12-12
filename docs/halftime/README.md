# Halftime: A 90s Console Sports Game Score — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Halftime: A 90s Console Sports Game Score  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-12


---

# HALFTIME — A 90S CONSOLE SPORTS GAME SCORE
### 48 tracks, 65:17

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 48 tracks across 48 slots, written in
one musical language from one family of 7 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **7,502** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **48 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **48 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Ten sports, three pieces each: 30 of the 42 full pieces

Every one of the 10 sports on this record has three pieces, one after another in the track list:

- a **MENU** theme, for the sport's menu, setup or lobby screen;
- a **MATCH** loop, for play;
- a **FINAL MINUTES** version of that match, for the closing stretch, overtime or match point.

The menu and the match of a sport share the key note and the sport's theme cell; the menu is a separate piece on its own lead, slower than the match in 9 of the 10 sports (Figure Skating's menu is in 3/4 at 138 beats a minute, against 120 for its match).

The MATCH and FINAL MINUTES of a sport share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. They
are layers of one piece. FINAL MINUTES holds every note of the match at the same time, pitch, length and velocity, part by part (lead, pad, bass,
counter-line and the drum part `drum`), and adds a second percussion part (part `kit`) and one more instrument (part `colour`), both from the
first bar of the loop. Nothing else changes, and the tempo does not change.

- **Soccer** (07, 08, 09): the menu on electric piano 2; the match on a trumpet lead over bass drum, snare and closed hi-hat; the final minutes add a second percussion part (low tom, open hi-hat and tambourine) and vibraphone.
- **Basketball** (10, 11, 12): the menu on alto sax; the match on a synth brass 1 lead over bass drum, snare and closed hi-hat; the final minutes add a second percussion part (open hi-hat, high tom and cowbell) and clean electric guitar.
- **Volleyball** (13, 14, 15): the menu on marimba; the match on a square lead over bass drum, snare and closed hi-hat; the final minutes add a second percussion part (high bongo, low bongo and cabasa) and marimba.
- **Ice Hockey** (16, 17, 18): the menu on overdriven guitar; the match on a distortion guitar lead over bass drum, snare and closed hi-hat; the final minutes add a second percussion part (low floor tom, low-mid tom and ride cymbal) and synth brass 1.
- **Baseball** (19, 20, 21): the menu on alto sax; the match on a calliope lead over bass drum, snare and closed hi-hat; the final minutes add a second percussion part (tambourine, high wood block and low wood block) and marimba.
- **Tennis** (22, 23, 24): the menu on vibraphone; the match on a saw lead over bass drum, snare and closed hi-hat; the final minutes add a second percussion part (open hi-hat and claves) and vibraphone.
- **Golf** (25, 26, 27): the menu on nylon string guitar; the match on a flute lead over bass drum, side stick and closed hi-hat; the final minutes add a second percussion part (maracas and open triangle) and marimba.
- **Track and Field** (28, 29, 30): the menu on synth brass 2; the match on an overdriven guitar lead over bass drum, snare and closed hi-hat; the final minutes add a second percussion part (open hi-hat, high tom and tambourine) and marimba.
- **Boxing** (31, 32, 33): the menu on tenor sax; the match on a muted trumpet lead over bass drum, snare and closed hi-hat; the final minutes add a second percussion part (low floor tom, high floor tom and ride bell) and synth brass 1.
- **Figure Skating** (34, 35, 36): the menu on celesta; the match on a violin lead over bass drum, snare and closed hi-hat; the final minutes add a second percussion part (tambourine and open triangle) and celesta.

Counted from the .mid files: across the 10 sports, 14,340 notes of the match versions are found note for note in the final
minutes versions, which add 5,082 percussion hits and 1,680 notes of colour. Each sport's two match .ogg files carry
the same LOOPSTART and LOOPLENGTH sample values.

So a game can switch from the match to the final minutes at the same playback position (when the clock runs down, at match point, in overtime)
and back again, or play both at once in sync and fade the upper layer in and out, and the melody and harmony carry straight on with no restart.
Each version is also a complete piece on its own. Layered music for game states is an old habit and is not claimed as new here; what this
record adds is that the shared notes are identical in the shipped files, and checked.

## One seed

Every track on the record, from the title to the last cue, states the `anthem` theme in its own shape: one leap up a fourth and three steps back
down to where it started, like a stadium call. The Team Sports (soccer, basketball, volleyball, ice hockey) turn on `dribble`, Bat and Racket
(baseball, tennis, golf) on `rally`, the Solo Events (track and field, boxing, figure skating) on `sprint`; the pre-game screens on `kickoff`; the
win screens and the scoring cues on `trophy`; the broadcast screens on `huddle`.

## The season

### Pre-Game

- 01. Halftime
- 02. Main Menu
- 03. Team Select
- 04. Season Calendar
- 05. Tournament Bracket
- 06. Training

### Team Sports

- 07. Soccer Menu
- 08. Soccer Match
- 09. Soccer Match (Final Minutes)
- 10. Basketball Menu
- 11. Basketball Match
- 12. Basketball Match (Final Minutes)
- 13. Volleyball Menu
- 14. Volleyball Match
- 15. Volleyball Match (Final Minutes)
- 16. Ice Hockey Menu
- 17. Ice Hockey Match
- 18. Ice Hockey Match (Final Minutes)

### Bat and Racket

- 19. Baseball Menu
- 20. Baseball Match
- 21. Baseball Match (Final Minutes)
- 22. Tennis Menu
- 23. Tennis Match
- 24. Tennis Match (Final Minutes)
- 25. Golf Menu
- 26. Golf Match
- 27. Golf Match (Final Minutes)

### Solo Events

- 28. Track and Field Menu
- 29. Track and Field Match
- 30. Track and Field Match (Final Minutes)
- 31. Boxing Menu
- 32. Boxing Match
- 33. Boxing Match (Final Minutes)
- 34. Figure Skating Menu
- 35. Figure Skating Match
- 36. Figure Skating Match (Final Minutes)

### The Broadcast

- 37. Halftime Show
- 38. Instant Replay
- 39. Win Results
- 40. Loss Results
- 41. Trophy Ceremony
- 42. Credits

### The Cues

- 43. Goal!
- 44. Buzzer Beater
- 45. Home Run
- 46. Knockout
- 47. New Record
- 48. Game Point

## Loops

All 42 full pieces loop, the shortest for 66.5 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 6 cues (Goal!, Buzzer Beater, Home Run, Knockout, New Record and Game Point) play once and do not loop. They have no percussion.

### Percussion

Every match and final minutes version has drums (listed above). Of the other 22 pieces, 20 have percussion and Figure Skating Menu and Loss Results have none:

- Halftime: bass drum, snare, closed hi-hat and open hi-hat.
- Main Menu: bass drum, snare and closed hi-hat.
- Team Select: bass drum, snare, closed hi-hat and tambourine.
- Season Calendar: bass drum, side stick and cabasa.
- Tournament Bracket: bass drum, snare, closed hi-hat and low tom.
- Training: bass drum, snare and closed hi-hat.
- Soccer Menu: bass drum, side stick and closed hi-hat.
- Basketball Menu: bass drum, snare and closed hi-hat.
- Volleyball Menu: open high conga, low conga and maracas.
- Ice Hockey Menu: bass drum, snare and closed hi-hat.
- Baseball Menu: bass drum, snare and ride cymbal.
- Tennis Menu: bass drum, side stick and closed hi-hat.
- Golf Menu: bass drum, side stick and muted triangle.
- Track and Field Menu: bass drum, snare and closed hi-hat.
- Boxing Menu: bass drum, side stick and ride cymbal.
- Halftime Show: bass drum, snare, closed hi-hat and cowbell.
- Instant Replay: bass drum, side stick and ride cymbal.
- Win Results: bass drum, snare, closed hi-hat and tambourine.
- Trophy Ceremony: bass drum, snare and low floor tom.
- Credits: bass drum, snare, closed hi-hat and open hi-hat.

### Instruments

Every pitched part is one of 31 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

electric piano 1, electric piano 2, celesta, vibraphone, marimba, nylon string guitar, clean electric guitar, overdriven guitar, distortion guitar, fingered electric bass, slap bass 1, slap bass 2, synth bass 1, violin, string ensemble, synth strings 1, choir aahs, trumpet, trombone, muted trumpet, French horn, brass section, synth brass 1, synth brass 2, alto sax, tenor sax, flute, square lead, saw lead, calliope lead and polysynth pad.

The 90s console register means sounds of that kind (electric piano, slap bass, synth brass, square and saw leads, electric guitars) played by a
General MIDI bank; it is not a recording of any console's sound chip. The `.mid` files are the real sources: load them into your own instruments
to replace any part. No game, broadcast or stadium tune is quoted anywhere on this record, and no traditional tune is used; every tune on it was
composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Halftime | Title screen | C mixolydian | 132 | 1:22 | 240545 / 3367637 |
|  2 | Main Menu | Main menu | F dorian | 108 | 1:40 | 294000 / 4116000 |
|  3 | Team Select | Team select | G ionian | 120 | 1:30 | 264600 / 3704400 |
|  4 | Season Calendar | Season / calendar | A# lydian | 100 | 1:48 | 317520 / 4445280 |
|  5 | Tournament Bracket | Tournament bracket | E aeolian | 124 | 1:27 | 256065 / 3584903 |
|  6 | Training | Training / practice | A mixolydian | 128 | 1:24 | 248063 / 3472875 |
|  7 | Soccer Menu | Sport menu | D mixolydian | 112 | 1:36 | 283500 / 3969000 |
|  8 | Soccer Match | Match | D mixolydian | 138 | 1:18 | 230087 / 3221217 |
|  9 | Soccer Match (Final Minutes) | Final minutes | D mixolydian | 138 | 1:18 | 230087 / 3221217 |
| 10 | Basketball Menu | Sport menu | E dorian | 100 | 1:48 | 317520 / 4445280 |
| 11 | Basketball Match | Match | E dorian | 128 | 1:24 | 248063 / 3472875 |
| 12 | Basketball Match (Final Minutes) | Final minutes | E dorian | 128 | 1:24 | 248063 / 3472875 |
| 13 | Volleyball Menu | Sport menu | F lydian | 108 | 1:40 | 294000 / 4116000 |
| 14 | Volleyball Match | Match | F ionian | 132 | 1:22 | 240545 / 3367637 |
| 15 | Volleyball Match (Final Minutes) | Final minutes | F ionian | 132 | 1:22 | 240545 / 3367637 |
| 16 | Ice Hockey Menu | Sport menu | A aeolian | 116 | 1:33 | 273724 / 3832138 |
| 17 | Ice Hockey Match | Match | A aeolian | 144 | 1:15 | 220500 / 3087000 |
| 18 | Ice Hockey Match (Final Minutes) | Final minutes | A aeolian | 144 | 1:15 | 220500 / 3087000 |
| 19 | Baseball Menu | Sport menu | G mixolydian | 100 | 1:48 | 317520 / 4445280 |
| 20 | Baseball Match | Match | G ionian | 126 | 1:26 | 252000 / 3528000 |
| 21 | Baseball Match (Final Minutes) | Final minutes | G ionian | 126 | 1:26 | 252000 / 3528000 |
| 22 | Tennis Menu | Sport menu | C lydian | 104 | 1:44 | 305308 / 4274307 |
| 23 | Tennis Match | Match | C ionian | 134 | 1:21 | 236955 / 3317373 |
| 24 | Tennis Match (Final Minutes) | Final minutes | C ionian | 134 | 1:21 | 236955 / 3317373 |
| 25 | Golf Menu | Sport menu | A# ionian | 92 | 1:57 | 345130 / 4831827 |
| 26 | Golf Match | Match | A# mixolydian | 112 | 1:36 | 283500 / 3969000 |
| 27 | Golf Match (Final Minutes) | Final minutes | A# mixolydian | 112 | 1:36 | 283500 / 3969000 |
| 28 | Track and Field Menu | Sport menu | B mixolydian | 112 | 1:36 | 283500 / 3969000 |
| 29 | Track and Field Match | Match | B ionian | 150 | 1:12 | 211680 / 2963520 |
| 30 | Track and Field Match (Final Minutes) | Final minutes | B ionian | 150 | 1:12 | 211680 / 2963520 |
| 31 | Boxing Menu | Sport menu | C dorian | 96 | 1:53 | 330750 / 4630500 |
| 32 | Boxing Match | Match | C aeolian | 132 | 1:22 | 240545 / 3367637 |
| 33 | Boxing Match (Final Minutes) | Final minutes | C aeolian | 132 | 1:22 | 240545 / 3367637 |
| 34 | Figure Skating Menu | Sport menu | D lydian | 138 | 1:12 | 230087 / 2933609 |
| 35 | Figure Skating Match | Match | D ionian | 120 | 1:30 | 264600 / 3704400 |
| 36 | Figure Skating Match (Final Minutes) | Final minutes | D ionian | 120 | 1:30 | 264600 / 3704400 |
| 37 | Halftime Show | Halftime show | A# mixolydian | 118 | 1:32 | 269085 / 3767186 |
| 38 | Instant Replay | Replay | E lydian | 96 | 1:53 | 330750 / 4630500 |
| 39 | Win Results | Results (win) | D ionian | 126 | 1:26 | 252000 / 3528000 |
| 40 | Loss Results | Results (loss) | G aeolian | 84 | 2:09 | 378000 / 5292000 |
| 41 | Trophy Ceremony | Trophy ceremony | D# lydian | 92 | 1:57 | 345130 / 4831827 |
| 42 | Credits | Credits | F mixolydian | 110 | 1:38 | 288655 / 4041163 |
| 43 | Goal! | Goal / score | C ionian | 132 | 0:12 | one-shot |
| 44 | Buzzer Beater | Buzzer | E dorian | 128 | 0:11 | one-shot |
| 45 | Home Run | Home run | G ionian | 126 | 0:13 | one-shot |
| 46 | Knockout | Knockout | C aeolian | 120 | 0:13 | one-shot |
| 47 | New Record | New record | B lydian | 140 | 0:12 | one-shot |
| 48 | Game Point | Game point | A mixolydian | 132 | 0:12 | one-shot |

## The theme family

Everything here grows from **7 themes written in code**, one seed and six cells beside it:
`anthem` leaps a fourth and steps home: every track.
`kickoff` steps, jumps and checks on the way up: the pre-game screens.
`dribble` feints back, steps forward and jumps back down: the Team Sports.
`rally` goes back and forth a third each way: Bat and Racket.
`sprint` takes four straight steps up: the Solo Events.
`trophy` climbs two thirds and settles: the win screens and scoring cues.
`huddle` falls three steps and lifts: the broadcast screens.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `anthem` | The Anthem | the anthem: up a fourth, down a step, down a step, down a step; ends where it began | A stadium call: one leap up a fourth and three steps back down to the note it started on. Stated in its own shape in every track, from the title to the last cue. |
| `kickoff` | The Kickoff | the kickoff: up a step, up a third, down a step, up a step; ends a fourth up | The pre-game: a step, a jump and a quick check before it goes on up. The title, the main menu, team select, the calendar, the bracket and training. |
| `dribble` | The Dribble | the dribble: down a step, up a step, up a third, down a third; ends where it began | The Team Sports (soccer, basketball, volleyball, ice hockey): a feint back, a step forward and a jump that comes straight back down. |
| `rally` | The Rally | the rally: up a third, down a third, up a third, down a step; ends a step up | Bat and Racket (baseball, tennis, golf): the ball going back and forth, a third each way, then a step. |
| `sprint` | The Sprint | the sprint: up a step, up a step, up a step, up a step; ends a fifth up | The Solo Events (track and field, boxing, figure skating): four straight steps up, no turning back. |
| `trophy` | The Trophy | the trophy: up a third, up a third, up a step, down a step; ends a fifth up | The wins: two thirds up, a step and a held note settling. Win results, the trophy ceremony and the scoring cues. |
| `huddle` | The Huddle | the huddle: down a step, down a step, down a step, up a third; ends a step down | The broadcast (halftime show, replay, loss results, credits): three steps down and a lift. |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point. On all 42 loops the last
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
| Theory checks | **860 passed, 0 failed** across 48 tracks |
| Audio checks | **558 passed, 0 failed** |
| Distinct keys | 27 |
| Tempo range | 84–150 BPM |
| Instrument palette | 32 instruments across the whole album |
| Slots covered | 48 |
| Theme statements | 7502 across the album |
| Development forms | prime, retrograde, head, inversion, retrogradeInversion, contraction, expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free five-track preview** — **Soccer Match (Final Minutes)**, **Soccer Match**, **Soccer Menu**, **Halftime** and **Win Results**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/halftime>

This record is sold on its matches: 10 sports, each with a menu and a match, and a final minutes version that holds every note of the match.
The five free tracks are soccer in all three pieces (the menu, the match and the final minutes: open the two match .mid files and compare the
lead, pad, bass, counter and drum parts), "Halftime" (the title) and "Win Results".

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
