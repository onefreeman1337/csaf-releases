# Versus: 51 Fighting Game Music Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Versus: 51 Fighting Game Music Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Store page:** https://csaf.itch.io/versus  
**Docs published:** 2026-12-23


---

# VERSUS — A FIGHTING GAME SCORE
### 51 tracks, 45:41

Core Systems Asset Factory

---

## What this is

Music for a fighting game: 12 fighters, each with a home stage in two versions (one for the rounds, one for the deciding round),
a victory theme in every fighter's own key, and the arcade, the last fight and the round cues around them.

All 51 tracks are written in one musical language, from one family of 15 themes written in code. The harness reads the finished MIDI back and counts
every place, in any part, where the steps of a theme turn up: in its own shape, inverted, backwards, widened or compressed, or its first three notes.
It finds **2,401** with each fighter's stage counted once, 4,135 with both versions counted. That is a count of matching shapes, so short
themes match often. The report is in this download.

## What you get

- **51 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **51 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Twelve fighters, two versions each: 24 of the 32 full pieces

Each fighter has a home stage in two versions:

- **STAGE**, for the rounds;
- **FINAL ROUND**, for the deciding round, or for whenever your game wants the fight to sound closer.

The two versions of a stage share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. They are layers of one
piece. FINAL ROUND holds every note of STAGE at the same time, pitch, length and velocity, part by part (lead, pad, bass, counter-line and drums), and
adds three parts: a figure of short hits (part `surge`), a driving figure (part `drive`) and more percussion (part `rush`). Nothing else changes.

- **The Harbour** (06 and 07; A mixolydian): tango accordion lead over bass drum, snare and closed hi-hat; the final round adds the brass section, the pizzicato strings and low tom and tambourine. Victory: 33.
- **The Carnival Pier** (08 and 09; F ionian): steel drums lead over bass drum, snare and cowbell; the final round adds the marimba, the acoustic guitar (steel) and hand clap and closed hi-hat. Victory: 34.
- **The Jungle Falls** (10 and 11; B dorian): marimba lead over bass drum, snare, high bongo and low bongo; the final round adds the kalimba, the koto and low conga and maracas. Victory: 35.
- **The Temple Steps** (12 and 13; E phrygian): shakuhachi lead over snare, low floor tom and high wood block; the final round adds the shamisen, the timpani and high floor tom and low wood block. Victory: 36.
- **The Frozen Pass** (14 and 15; F sharp aeolian): flute lead over bass drum, snare and ride cymbal; the final round adds the vibraphone, the pizzicato strings and closed hi-hat and low tom. Victory: 37.
- **The Castle Courtyard** (16 and 17; B flat harmonic minor): harpsichord lead over bass drum, snare and tambourine; the final round adds the brass section, the string ensemble and low-mid tom and high tom. Victory: 38.
- **The Night Market** (18 and 19; D harmonic minor): violin lead over bass drum, hand clap and closed hi-hat; the final round adds the koto, the marimba and high timbale and low timbale. Victory: 39.
- **The Rooftops** (20 and 21; C sharp dorian): sawtooth lead over bass drum, snare, closed hi-hat and open hi-hat; the final round adds the square lead, the distortion guitar and hand clap and tambourine. Victory: 40.
- **The Steel Mill** (22 and 23; C aeolian): brass section lead over bass drum, snare and cowbell; the final round adds the timpani, the distortion guitar and low floor tom and pedal hi-hat. Victory: 41.
- **The Desert Ruins** (24 and 25; G harmonic minor): oboe lead over bass drum, snare, tambourine and low bongo; the final round adds the brass section, the acoustic guitar (nylon) and low tom and high bongo. Victory: 42.
- **The Bamboo Grove** (26 and 27; A flat dorian): koto lead over side stick, low tom and claves; the final round adds the shamisen, the marimba and high tom and cabasa. Victory: 43.
- **The Savanna** (28 and 29; E flat mixolydian): kalimba lead over bass drum, snare, muted high conga and low conga; the final round adds the marimba, the acoustic guitar (nylon) and cowbell and open high conga. Victory: 44.

Counted from the .mid files: across the 12 fighters, 16,450 notes of the stage versions are found note for note in the final-round versions, which add
15,519 notes of surge, drive and rush. Each fighter's two .ogg files carry the same LOOPSTART and LOOPLENGTH sample values.

### Every bar of the loop is a fighting bar

The drums of a stage never wait for a later section: they sound in all 504 loop bars of the 12 stage versions, and the surge, the drive and the
rush sound in all 504 loop bars of the final-round versions. Whatever bar of the loop the fight is in when the final round starts, the new version is already moving.

The one exception is the opening before the loop point, which plays once, for 4.8 to 6.0 seconds: the seed theme in the fighter's key over a quiet pad, with no
drums, the same in both versions. Use it under the "round one" announcement, or start the loop point directly.

### One level

The two .ogg files of a fighter were mastered at one shared gain, so the tune stays at the same level when the version changes and the new parts come in on
top of it. That also means a STAGE version is quieter than its FINAL ROUND, because it holds fewer parts. Turn the whole fighter up or down, not one version.

### Switching at the final round

Start the two .ogg files of a stage together, in sync, with the final round silent, and fade across when the final round begins. Or load one version at
a time and switch at the same playback position. The tune and the harmony carry on from the same place. Each version is also a complete piece on its own.

In Godot 4 the folder `godot/` does this for you: attach `fight_music.gd` to an AudioStreamPlayer, pick the fighter, and call `stage()`, `final_round()`
and `victory()` (`godot/README.md`). It was run in a blank Godot 4.7.2 project on the .ogg files in this download, for all twelve fighters.

**GameMaker**: a sync group cannot be used here, because GameMaker's manual rules sync groups out for sounds that have a loop point. Play the two as
ordinary sounds and line the new one up at the switch. The sounds are the .ogg files imported under new names (`06-harbour-stage` as `snd_harbour_stage`):

```gml
// Create event: The Harbour (its loop starts at sample 240545)
state = 0;   // 0 stage, 1 final round
versions = [snd_harbour_stage, snd_harbour_final];
playing = [];
for (var i = 0; i < 2; i++) {
    audio_sound_loop_start(versions[i], 240545 / 44100);
    playing[i] = audio_play_sound(versions[i], 10, true, i == 0 ? 1 : 0);
}
set_state = function(_new) {
    if (_new == state) return;
    audio_sound_set_track_position(playing[_new], audio_sound_get_track_position(playing[state]));
    audio_sound_gain(playing[state], 0, 400);
    audio_sound_gain(playing[_new], 1, 400);
    state = _new;
}
```

Then, in your round logic, when the final round begins:

```gml
set_state(1);
```

**Unity** has no loop point field, so this script books every pass ahead of time: two AudioSources per version take turns, and each pass after the first
starts at the loop point. Import the clips as *Decompress On Load*, because a compressed clip does not seek to an exact sample:

```csharp
using UnityEngine;

public class FightMusic : MonoBehaviour {
    public AudioClip[] clips;             // stage, final round
    public int state;                     // 0 stage, 1 final round: set it from your round code
    const int LoopStart = 240545;         // LOOPSTART of The Harbour
    const int LoopLength = 3367637;       // its LOOPLENGTH; the file ends where the loop ends
    readonly AudioSource[,] src = new AudioSource[2, 2];
    readonly float[] level = { 1f, 0f };
    double next;                          // the time the next pass starts
    int turn;

    void Start() {
        for (int i = 0; i < 2; i++)
            for (int k = 0; k < 2; k++) {
                src[i, k] = gameObject.AddComponent<AudioSource>();
                src[i, k].playOnAwake = false;
                src[i, k].clip = clips[i];
                src[i, k].volume = level[i];
            }
        next = AudioSettings.dspTime + 0.5;
        Book(0, LoopStart + LoopLength);  // the first pass plays the opening too
    }

    void Book(int from, int samples) {
        for (int i = 0; i < 2; i++) {
            src[i, turn].timeSamples = from;
            src[i, turn].PlayScheduled(next);
        }
        next += samples / 44100.0;
        turn = 1 - turn;
    }

    void Update() {
        if (AudioSettings.dspTime > next - 5.0) Book(LoopStart, LoopLength);
        for (int i = 0; i < 2; i++) {
            level[i] = Mathf.MoveTowards(level[i], i == state ? 1f : 0f, Time.deltaTime / 0.4f);
            src[i, 0].volume = src[i, 1].volume = level[i];
        }
    }
}
```

If a game needs just one version of a stage, trim the file to its loop region and tick Loop.

**RPG Maker MZ** plays one BGM at a time, so it switches at the same position instead of fading. In a Script command, with the files in `audio/bgm/`:

```js
const b = AudioManager.saveBgm();
AudioManager.playBgm({ name: "07-harbour-final", volume: b.volume, pitch: b.pitch, pan: b.pan }, b.pos);
```

There is a short gap at the switch, while MZ loads the file. The GameMaker, Unity and RPG Maker lines were written from each engine's own documentation
and source, and were not run in those engines. The Godot script was.

## A victory theme in every fighter's own key

Tracks 33 to 44 are one short victory theme per fighter, played by that fighter's own lead in that fighter's own key, and each states that
fighter's own tune. Every note of each is in its fighter's scale and its last lead note is the fighter's home note. They last 6.3 to 7.6
seconds before the last note rings out.

## One seed

Every track on the record, from the title to the last cue, states the `faceoff` theme in its own shape: a reach up, a feint down and a guard.
Each of the 12 fighters then has a tune of its own, and no two fighters share a home note, a lead instrument or a drum pattern. The surge and drive
figures are also written for one fighter each, though some of the instruments that play them come back on another stage.

## The running order

### The Arcade

- 01. Versus
- 02. Main Menu
- 03. Character Select
- 04. The Versus Screen
- 05. Training Room

### By the Water

- 06 and 07. The Harbour (Stage, Final Round)
- 08 and 09. The Carnival Pier (Stage, Final Round)
- 10 and 11. The Jungle Falls (Stage, Final Round)

### The High Places

- 12 and 13. The Temple Steps (Stage, Final Round)
- 14 and 15. The Frozen Pass (Stage, Final Round)
- 16 and 17. The Castle Courtyard (Stage, Final Round)

### The Crowded Streets

- 18 and 19. The Night Market (Stage, Final Round)
- 20 and 21. The Rooftops (Stage, Final Round)
- 22 and 23. The Steel Mill (Stage, Final Round)

### The Far Roads

- 24 and 25. The Desert Ruins (Stage, Final Round)
- 26 and 27. The Bamboo Grove (Stage, Final Round)
- 28 and 29. The Savanna (Stage, Final Round)

### The Last Fight

- 30. The Tower
- 31. The Arcade Ending
- 32. Staff Roll

### The Victories

- 33. Victory (Harbour)
- 34. Victory (Carnival Pier)
- 35. Victory (Jungle Falls)
- 36. Victory (Temple Steps)
- 37. Victory (Frozen Pass)
- 38. Victory (Castle Courtyard)
- 39. Victory (Night Market)
- 40. Victory (Rooftops)
- 41. Victory (Steel Mill)
- 42. Victory (Desert Ruins)
- 43. Victory (Bamboo Grove)
- 44. Victory (Savanna)

### The Round Cues

- 45. Round Start
- 46. Final Round
- 47. Knockout
- 48. Perfect
- 49. A New Challenger
- 50. Continue?
- 51. Game Over

## Loops

All 32 full pieces loop, the shortest for 60.0 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 12 victory themes and the seven round cues (Round Start, Final Round, Knockout, Perfect, A New Challenger, Continue? and Game Over) play once and do not loop.

### Percussion

Every fighter's stage has drums in both versions (listed above). Of the other full pieces, Versus (bass drum, snare and closed hi-hat); Main Menu (bass drum, side stick and ride cymbal); Character Select (bass drum, hand clap and closed hi-hat); The Versus Screen (snare, low floor tom and high floor tom); Training Room (bass drum, side stick and cabasa); The Tower (bass drum, snare, low floor tom and ride cymbal); The Arcade Ending (bass drum, snare and tambourine) have percussion,
and Staff Roll has none. The victory themes and the round cues have none.

### Instruments

Every pitched part is one of 31 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

electric piano 1, harpsichord, vibraphone, marimba, tango accordion, acoustic guitar (nylon), acoustic guitar (steel), distortion guitar, acoustic bass, fretless bass, synth bass 1, violin, cello, pizzicato strings, timpani, string ensemble, choir aahs, trombone, French horn, brass section, alto sax, oboe, clarinet, flute, shakuhachi, square lead, sawtooth lead, shamisen, koto, kalimba and steel drums.

The `.mid` files are the real sources: load them into your own instruments to replace any part. No traditional tune is quoted on this record; every tune
on it was composed for it. It holds no punch, kick, announcer or crowd sounds: it is music only.

More packs, guides and free tools: https://csassetfactory.com/

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Versus | Title screen | E aeolian | 140 | 1:10 | 226800 / 2872800 |
|  2 | Main Menu | Main menu | D dorian | 112 | 1:28 | 283500 / 3591000 |
|  3 | Character Select | Character select | A mixolydian | 128 | 1:17 | 248063 / 3142125 |
|  4 | The Versus Screen | Versus screen | C harmonic minor | 120 | 1:22 | 264600 / 3351600 |
|  5 | Training Room | Training mode | F ionian | 108 | 1:31 | 294000 / 3724000 |
|  6 | The Harbour (Stage) | Fighter stage | A mixolydian | 132 | 1:22 | 240545 / 3367637 |
|  7 | The Harbour (Final Round) | Final round | A mixolydian | 132 | 1:22 | 240545 / 3367637 |
|  8 | The Carnival Pier (Stage) | Fighter stage | F ionian | 148 | 1:13 | 214541 / 3003567 |
|  9 | The Carnival Pier (Final Round) | Final round | F ionian | 148 | 1:13 | 214541 / 3003567 |
| 10 | The Jungle Falls (Stage) | Fighter stage | B dorian | 140 | 1:17 | 226800 / 3175200 |
| 11 | The Jungle Falls (Final Round) | Final round | B dorian | 140 | 1:17 | 226800 / 3175200 |
| 12 | The Temple Steps (Stage) | Fighter stage | E phrygian | 120 | 1:30 | 264600 / 3704400 |
| 13 | The Temple Steps (Final Round) | Final round | E phrygian | 120 | 1:30 | 264600 / 3704400 |
| 14 | The Frozen Pass (Stage) | Fighter stage | F# aeolian | 136 | 1:19 | 233471 / 3268588 |
| 15 | The Frozen Pass (Final Round) | Final round | F# aeolian | 136 | 1:19 | 233471 / 3268588 |
| 16 | The Castle Courtyard (Stage) | Fighter stage | Bb harmonic minor | 132 | 1:22 | 240545 / 3367637 |
| 17 | The Castle Courtyard (Final Round) | Final round | Bb harmonic minor | 132 | 1:22 | 240545 / 3367637 |
| 18 | The Night Market (Stage) | Fighter stage | D harmonic minor | 144 | 1:15 | 220500 / 3087000 |
| 19 | The Night Market (Final Round) | Final round | D harmonic minor | 144 | 1:15 | 220500 / 3087000 |
| 20 | The Rooftops (Stage) | Fighter stage | C# dorian | 150 | 1:12 | 211680 / 2963520 |
| 21 | The Rooftops (Final Round) | Final round | C# dorian | 150 | 1:12 | 211680 / 2963520 |
| 22 | The Steel Mill (Stage) | Fighter stage | C aeolian | 138 | 1:18 | 230087 / 3221217 |
| 23 | The Steel Mill (Final Round) | Final round | C aeolian | 138 | 1:18 | 230087 / 3221217 |
| 24 | The Desert Ruins (Stage) | Fighter stage | G harmonic minor | 126 | 1:26 | 252000 / 3528000 |
| 25 | The Desert Ruins (Final Round) | Final round | G harmonic minor | 126 | 1:26 | 252000 / 3528000 |
| 26 | The Bamboo Grove (Stage) | Fighter stage | Ab dorian | 128 | 1:24 | 248063 / 3472875 |
| 27 | The Bamboo Grove (Final Round) | Final round | Ab dorian | 128 | 1:24 | 248063 / 3472875 |
| 28 | The Savanna (Stage) | Fighter stage | Eb mixolydian | 140 | 1:17 | 226800 / 3175200 |
| 29 | The Savanna (Final Round) | Final round | Eb mixolydian | 140 | 1:17 | 226800 / 3175200 |
| 30 | The Tower | Final boss stage | C# harmonic minor | 152 | 1:05 | 208895 / 2646000 |
| 31 | The Arcade Ending | Arcade ending | D ionian | 100 | 1:38 | 317520 / 4021920 |
| 32 | Staff Roll | Credits roll | G ionian | 112 | 1:28 | 283500 / 3591000 |
| 33 | Victory (Harbour) | Victory theme | A mixolydian | 144 | 0:09 | one-shot |
| 34 | Victory (Carnival Pier) | Victory theme | F ionian | 152 | 0:09 | one-shot |
| 35 | Victory (Jungle Falls) | Victory theme | B dorian | 148 | 0:09 | one-shot |
| 36 | Victory (Temple Steps) | Victory theme | E phrygian | 126 | 0:10 | one-shot |
| 37 | Victory (Frozen Pass) | Victory theme | F# aeolian | 138 | 0:09 | one-shot |
| 38 | Victory (Castle Courtyard) | Victory theme | Bb harmonic minor | 132 | 0:10 | one-shot |
| 39 | Victory (Night Market) | Victory theme | D harmonic minor | 146 | 0:09 | one-shot |
| 40 | Victory (Rooftops) | Victory theme | C# dorian | 150 | 0:09 | one-shot |
| 41 | Victory (Steel Mill) | Victory theme | C aeolian | 138 | 0:09 | one-shot |
| 42 | Victory (Desert Ruins) | Victory theme | G harmonic minor | 130 | 0:10 | one-shot |
| 43 | Victory (Bamboo Grove) | Victory theme | Ab dorian | 132 | 0:10 | one-shot |
| 44 | Victory (Savanna) | Victory theme | Eb mixolydian | 144 | 0:09 | one-shot |
| 45 | Round Start | Round start | E aeolian | 140 | 0:09 | one-shot |
| 46 | Final Round | Final round call | A harmonic minor | 132 | 0:06 | one-shot |
| 47 | Knockout | Knockout | D aeolian | 120 | 0:07 | one-shot |
| 48 | Perfect | Perfect round | F ionian | 144 | 0:09 | one-shot |
| 49 | A New Challenger | New challenger | C# harmonic minor | 150 | 0:09 | one-shot |
| 50 | Continue? | Continue screen | A aeolian | 120 | 0:11 | one-shot |
| 51 | Game Over | Game over | D aeolian | 96 | 0:08 | one-shot |

## The theme family

Everything here grows from **15 themes written in code**, one seed and fourteen tunes beside it:
`faceoff` reaches up, feints down and guards: every track.
`coin` is the arcade: the title, the menu, character select, the versus screen and the training room, and the cues "Round Start" and "Continue?".
Each fighter has a tune of its own: `rope`, `ferris`, `vine`, `steps`, `gale`, `banner`, `dragon`, `neon`, `anvil`, `dune`, `reed` and `stride`.
`crown` is the last fight: the tower, the ending and the staff roll, and the cues "Perfect" and "A New Challenger".
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `faceoff` | The Face-Off | up a fourth, down a step, down a step, up a step, down a third; ends where it began | Two fighters square up: a reach up, a feint down and a guard. Stated in its own shape in every track. |
| `coin` | The Coin | up a step, up a step, down a fourth, up a third, down a step; ends where it began | The arcade: the title, the menu, character select, the versus screen and the training room. A coin dropped in the slot. It comes back in The Harbour, The Temple Steps and The Arcade Ending (06, 07, 12, 13 and 31). |
| `rope` | The Rope | up a third, down a step, up a third, down a third, down a step; ends where it began | The Harbour: a hawser pulled taut, slackened and hauled again. It comes back in Main Menu and The Carnival Pier (02, 08 and 09). |
| `ferris` | The Wheel | up a third, up a step, down a step, down a step, up a step; ends a third up | The Carnival Pier: a car rising on the big wheel and swinging back. It comes back in The Jungle Falls (10 and 11). |
| `vine` | The Vine | up a third, down a third, up a fourth, down a step, down a step; ends a step up | The Jungle Falls: a swing out over the water and two quick drops. |
| `steps` | The Steps | up a step, up a step, up a step, up a step, down a fourth; ends a step up | The Temple Steps: four stairs climbed and one long look down. It comes back in The Frozen Pass (14 and 15). |
| `gale` | The Gale | up a fourth, down a third, down a step, up a third, down a step; ends a step up | The Frozen Pass: a gust up the ridge and the snow falling back. It comes back in The Castle Courtyard (16 and 17). |
| `banner` | The Banner | up a fourth, up a step, down a third, down a step, down a step; ends where it began | The Castle Courtyard: a flag run up the pole and lowered in three folds. It comes back in The Night Market (18 and 19). |
| `dragon` | The Dragon Dance | down a step, up a fourth, down a step, down a step, down a third; ends a third down | The Night Market: a step back, a leap and the paper dragon weaving down. It comes back in The Rooftops (20 and 21). |
| `neon` | The Sign | up a step, down a third, up a third, up a step, down a third; ends where it began | The Rooftops: a sign flickering on and off above the street. It comes back in The Steel Mill (22 and 23). |
| `anvil` | The Anvil | down a step, down a step, up a fourth, down a step, up a third; ends a third up | The Steel Mill: two blows down and the hammer thrown back up. It comes back in Training Room and The Desert Ruins (05, 24 and 25). |
| `dune` | The Dune | down a third, up a step, up a step, down a step, up a fourth; ends a third up | The Desert Ruins: a slide down the sand and a climb to the broken gate. It comes back in The Bamboo Grove (26 and 27). |
| `reed` | The Reed | down a third, up a third, up a step, down a third, up a third; ends a step up | The Bamboo Grove: stalks bending in the wind and springing back. It comes back in The Savanna (28 and 29). |
| `stride` | The Stride | up a step, up a third, down a step, down a third, up a third; ends a third up | The Savanna: a long stride across the grass, a pause, and on. It comes back in Character Select and Staff Roll (03 and 32). |
| `crown` | The Crown | up a third, down a fourth, up a third, up a step, down a step; ends a step up | The last fight and after it: the tower, the ending, the staff roll and the big round cues. It comes back in Versus and The Versus Screen (01 and 04). |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point. On all 32 loops the last
   chord is the chord the loop restarts on.
2. **Rendered to loop.** Each track is rendered *past* its loop end, and that decay tail is summed
   back over the head of the loop. The reverb carries across the join instead of being cut at it.

## Engine notes

**RPG Maker MV / MZ** — copy the `.ogg` files into `audio/bgm/`. The loop tags are read
automatically; no plugin and no configuration. Tracks 33 to 51 play
once and belong in `audio/me/`: MZ holds the stage's music while the cue plays and then goes on from the same place.

**Godot 4** — select the `.ogg`, and in the Import dock tick **Loop** and set **Loop Offset** to the
LOOPSTART figure above divided by 44100 (Godot counts in seconds), then press **Reimport**. Each file
ends exactly at its loop end, so there is no loop-end field to fill.

**Unity** — import the loops as *Decompress On Load*, so a seek lands on the exact sample. Unity has no loop-point field: book each
pass with `AudioSource.PlayScheduled`, as the script under "Switching at the final round" does, or trim the file to its loop region and tick Loop.

**GameMaker** — drop the `.ogg` in as an audio asset. Set the loop start once, in seconds, and play the sound with
looping on: `audio_sound_loop_start(snd_harbour_stage, 240545 / 44100);` then `audio_play_sound(snd_harbour_stage, 10, true);`.

**Anything else** — the `.mid` files are plain Standard MIDI Format 1 and will open in any DAW
or tracker.

## How this was verified

No claim here is decorative. The pack ships with the reports that produced these numbers.

| | |
| --- | --- |
| Theory checks | **888 passed, 0 failed** across 51 tracks |
| Audio checks | **555 passed, 0 failed** |
| Distinct keys | 21 |
| Tempo range | 96–152 BPM |
| Instrument palette | 31 General MIDI programs and the drum kit |
| Theme shapes matched | 2,401 with each stage counted once, 4,135 in all files |
| Development forms | prime, head, inversion, retrograde, contraction, retrogradeInversion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free six-track preview** — **Versus**, **Character Select**, **The Harbour (Stage)**, **The Harbour (Final Round)**, **Victory (Harbour)** and **The Tower**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/versus>

The six free tracks are "Versus" (the title), "Character Select", "The Harbour" in its stage and final-round versions with its victory theme (one whole
fighter: open the two .mid files and compare the lead, pad, bass, counter and drum parts), and "The Tower". The other 11 fighters are built the same way.

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
