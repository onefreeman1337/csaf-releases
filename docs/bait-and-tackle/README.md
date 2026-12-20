# Bait and Tackle: A Fishing Game Score — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Bait and Tackle: A Fishing Game Score  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Store page:** https://csaf.itch.io/bait-and-tackle  
**Docs published:** 2026-12-20


---

# BAIT AND TACKLE — A FISHING GAME SCORE
### 60 tracks, 84:00

Core Systems Asset Factory

---

## What this is

Music for a fishing game: twelve waters, each in three versions that follow the line (the float is out, something bites, the fish is on), a landed cue in
every water's own key, and the dock, the derby and the legendary fish around them.

All 60 tracks are written in one musical language, from one family of 15 themes written in code. The harness reads the finished MIDI back and counts
every place, in any part, where the steps of a theme turn up: in its own shape, inverted, backwards, widened or compressed, or its first three notes.
It finds **2,540** with each water counted once, 5,606 with all three versions of it counted. That is a count of matching shapes, so short themes
match often. The report is in this download.

## What you get

- **60 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **60 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Twelve waters, three versions each: 36 of the 42 full pieces

Each water comes in three versions:

- **CAST**, while the float sits on the water;
- **BITE**, when something touches the line;
- **REEL-IN**, while the fish is on.

The three versions of a water share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. They are layers of
one piece. BITE holds every note of CAST at the same time, pitch, length and velocity, part by part (lead, pad, bass and counter-line), and adds one
nibbling figure (part `nibble`). REEL-IN holds every note of BITE and adds a driving figure (part `drive`) and drums (part `drums`). Nothing else
changes.

- **Farm Pond** (04, 05, 06; G ionian): banjo lead; the bite adds the pizzicato strings; the reel-in adds the acoustic guitar (steel) and bass drum, side stick and cabasa. Landed cue: 43.
- **Lake at Dawn** (07, 08, 09; D lydian): flute lead; the bite adds the celesta; the reel-in adds the pizzicato strings and bass drum, side stick and muted triangle. Landed cue: 44.
- **Hot Spring** (10, 11, 12; B flat ionian): shakuhachi lead; the bite adds the kalimba; the reel-in adds the marimba and high bongo, low bongo and high wood block. Landed cue: 45.
- **Mountain River** (13, 14, 15; A dorian): koto lead; the bite adds the shamisen; the reel-in adds the acoustic guitar (nylon) and low floor tom, claves and low wood block. Landed cue: 46.
- **City Canal** (16, 17, 18; E flat dorian): muted trumpet lead; the bite adds the acoustic guitar (nylon); the reel-in adds the vibraphone and bass drum, snare and closed hi-hat. Landed cue: 47.
- **Mangrove** (19, 20, 21; F dorian): kalimba lead; the bite adds the shakuhachi; the reel-in adds the marimba and high bongo, low bongo, maracas and short guiro. Landed cue: 48.
- **Sea Pier** (22, 23, 24; C mixolydian): steel drums lead; the bite adds the marimba; the reel-in adds the acoustic guitar (steel) and bass drum, side stick, open hi-hat and cowbell. Landed cue: 49.
- **Deep Sea Boat** (25, 26, 27; B mixolydian): tango accordion lead; the bite adds the violin; the reel-in adds the banjo and snare, low floor tom and tambourine. Landed cue: 50.
- **Ice Hole** (28, 29, 30; E aeolian): celesta lead; the bite adds the vibraphone; the reel-in adds the pizzicato strings and bass drum, cabasa and high wood block. Landed cue: 51.
- **Night Lake** (31, 32, 33; F sharp aeolian): orchestral harp lead; the bite adds the acoustic guitar (nylon); the reel-in adds the cello and low floor tom, pedal hi-hat and claves. Landed cue: 52.
- **Cave Pool** (34, 35, 36; C sharp phrygian): vibraphone lead; the bite adds the celesta; the reel-in adds the marimba and low tom, long guiro, high wood block and low wood block. Landed cue: 53.
- **Legendary Pool** (37, 38, 39; A flat harmonic minor): French horn lead; the bite adds the orchestral harp; the reel-in adds the string ensemble and snare, low floor tom and high floor tom. Landed cue: 54.

Counted from the .mid files: across the 12 waters, 8,336 notes of the cast versions are found note for note in the bite versions, which add
2,093 notes; every note of the bite versions is found in the reel-in versions, which add 13,241 notes of drive and drums. Each water's three .ogg
files carry the same LOOPSTART and LOOPLENGTH sample values.

### A fish can bite in any bar of the loop

The added parts never wait for a later section. The nibble sounds in all 590 loop bars of the 12 bite versions, and the drive and the drums in all
590 loop bars of the reel-in versions. Whatever bar of the loop the player is in when the state changes, the new version is already moving.

The one exception is the opening before the loop point, which plays once, for 4.8 to 10.0 seconds. It is the same in all three versions, so a bite in those first seconds is
heard when the loop begins.

### One level

The three .ogg files of a water were mastered at one shared gain, so the tune stays at the same level when the state changes and the new parts come in on
top of it. That also means a CAST version is quieter than its REEL-IN, because it holds fewer parts. Turn the whole water up or down, not one version.

### Following the line

Start the three .ogg files of a water together, in sync, with bite and reel-in silent, and fade from one to the next as the state changes. Or load one
version at a time and switch at the same playback position. The tune and the harmony carry on from the same place. Each version is also a complete
piece on its own.

In Godot 4 the folder `godot/` does this for you: attach `fishing_music.gd` to an AudioStreamPlayer, pick the water, and call `cast()`, `bite()`,
`reel()`, `landed()` and `got_away()` (`godot/README.md`). It was run in a blank Godot 4.7.2 project on the .ogg files in this download, for all
twelve waters.

**GameMaker**: a sync group can not be used here, because GameMaker's manual rules sync groups out for sounds that have a loop point. Play the three as
ordinary sounds and line the new one up at each switch. The sounds are the .ogg files imported under new names (`04-farm-pond-cast` as `snd_farm_pond_cast`):

```gml
// Create event: the Farm Pond (its loop starts at sample 305308)
state = 0;   // 0 cast, 1 bite, 2 reel-in
versions = [snd_farm_pond_cast, snd_farm_pond_bite, snd_farm_pond_reel];
playing = [];
for (var i = 0; i < 3; i++) {
    audio_sound_loop_start(versions[i], 305308 / 44100);
    playing[i] = audio_play_sound(versions[i], 10, true, i == 0 ? 1 : 0);
}
set_state = function(_new) {
    if (_new == state) return;
    audio_sound_set_track_position(playing[_new], audio_sound_get_track_position(playing[state]));
    audio_sound_gain(playing[state], 0, 600);
    audio_sound_gain(playing[_new], 1, 600);
    state = _new;
}

// when something touches the line
set_state(1);
```

**Unity** has no loop point field, so this script books every pass ahead of time: two AudioSources per version take turns, and each pass after the first
starts at the loop point. Import the clips as *Decompress On Load*, because a compressed clip does not seek to an exact sample:

```csharp
using UnityEngine;

public class FishingMusic : MonoBehaviour {
    public AudioClip[] clips;             // cast, bite, reel-in
    public int state;                     // 0 cast, 1 bite, 2 reel-in: set it from your fishing code
    const int LoopStart = 305308;         // LOOPSTART of the Farm Pond
    const int LoopLength = 4274307;       // its LOOPLENGTH; the file ends where the loop ends
    readonly AudioSource[,] src = new AudioSource[3, 2];
    readonly float[] level = { 1f, 0f, 0f };
    double next;                          // the time the next pass starts
    int turn;

    void Start() {
        for (int i = 0; i < 3; i++)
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
        for (int i = 0; i < 3; i++) {
            src[i, turn].timeSamples = from;
            src[i, turn].PlayScheduled(next);
        }
        next += samples / 44100.0;
        turn = 1 - turn;
    }

    void Update() {
        if (AudioSettings.dspTime > next - 5.0) Book(LoopStart, LoopLength);
        for (int i = 0; i < 3; i++) {
            level[i] = Mathf.MoveTowards(level[i], i == state ? 1f : 0f, Time.deltaTime / 0.6f);
            src[i, 0].volume = src[i, 1].volume = level[i];
        }
    }
}
```

If you only need one version of a water, trim the file to its loop region and tick Loop.

**RPG Maker MZ** plays one BGM at a time, so it switches at the same position instead of fading. In a Script command, with the files in `audio/bgm/`:

```js
const b = AudioManager.saveBgm();
AudioManager.playBgm({ name: "05-farm-pond-bite", volume: b.volume, pitch: b.pitch, pan: b.pan }, b.pos);
```

There is a short gap at each switch, while MZ loads the file. The GameMaker, Unity and RPG Maker lines were written from each engine's own documentation
and source, and were not run in those engines. The Godot script was.

## A landed cue in every water's own key

Tracks 43 to 54 are the same short jingle, one per water, played by that water's own lead in that water's own key, so a catch never lands in the wrong key
over the loop that is playing. Every note of each cue is in its water's scale and its last lead note is the water's home note. They last 3.2 to 4.0
seconds before the last note rings out.

## One seed

Every track on the record, from the title to the last cue, states the `cast` theme in its own shape: the rod goes back, flicks, and the line floats down.
Each of the 12 waters then has a tune of its own, and no two waters share a home note, a lead instrument or a drum pattern. The nibbling and driving
figures are also written for one water each, though some of the instruments that play them come back in another water.

## The running order

### The Dock

- 01. Bait and Tackle
- 02. The Tackle Shop
- 03. The Journal

### Still Waters

- 04, 05, 06. Farm Pond (Cast, Bite, Reel-In)
- 07, 08, 09. Lake at Dawn (Cast, Bite, Reel-In)
- 10, 11, 12. Hot Spring (Cast, Bite, Reel-In)

### Moving Waters

- 13, 14, 15. Mountain River (Cast, Bite, Reel-In)
- 16, 17, 18. City Canal (Cast, Bite, Reel-In)
- 19, 20, 21. Mangrove (Cast, Bite, Reel-In)

### Salt and Ice

- 22, 23, 24. Sea Pier (Cast, Bite, Reel-In)
- 25, 26, 27. Deep Sea Boat (Cast, Bite, Reel-In)
- 28, 29, 30. Ice Hole (Cast, Bite, Reel-In)

### After Dark

- 31, 32, 33. Night Lake (Cast, Bite, Reel-In)
- 34, 35, 36. Cave Pool (Cast, Bite, Reel-In)
- 37, 38, 39. Legendary Pool (Cast, Bite, Reel-In)

### The Derby

- 40. The Derby Lobby
- 41. The Weigh-In
- 42. The Legendary Fish

### The Catches

- 43. Landed! (Farm Pond)
- 44. Landed! (Lake at Dawn)
- 45. Landed! (Hot Spring)
- 46. Landed! (Mountain River)
- 47. Landed! (City Canal)
- 48. Landed! (Mangrove)
- 49. Landed! (Sea Pier)
- 50. Landed! (Deep Sea Boat)
- 51. Landed! (Ice Hole)
- 52. Landed! (Night Lake)
- 53. Landed! (Cave Pool)
- 54. Landed! (Legendary Pool)

### The Cues

- 55. The Big Catch
- 56. A New Record
- 57. The Line Snaps
- 58. Nothing on the Hook
- 59. Lines in the Water
- 60. A New Water

## Loops

All 42 full pieces loop, the shortest for 69.0 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 12 landed cues and the six others (The Big Catch, A New Record, The Line Snaps, Nothing on the Hook, Lines in the Water and A New Water) play once and do not loop.

### Percussion

Of the waters, only the REEL-IN versions have drums (listed above). Of the other full pieces, Bait and Tackle (bass drum, side stick, tambourine and cabasa); The Tackle Shop (bass drum, maracas, high wood block and open triangle); The Derby Lobby (bass drum, snare and tambourine); The Weigh-In (bass drum, snare, closed hi-hat and cowbell); The Legendary Fish (snare, low floor tom, high floor tom and ride cymbal) have percussion,
and The Journal has none. The cues have none.

### Instruments

Every pitched part is one of 30 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

electric piano 1, celesta, vibraphone, marimba, harmonica, tango accordion, acoustic guitar (nylon), acoustic guitar (steel), acoustic bass, fretless bass, violin, cello, pizzicato strings, orchestral harp, timpani, string ensemble, choir aahs, trombone, muted trumpet, French horn, brass section, alto sax, clarinet, flute, shakuhachi, banjo, shamisen, koto, kalimba and steel drums.

The `.mid` files are the real sources: load them into your own instruments to replace any part. No traditional tune is quoted on this record; every tune
on it was composed for it. It holds no water, reel or splash sounds: it is music only.

More packs, guides and free tools: https://csassetfactory.com/

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Bait and Tackle | Title screen | D ionian | 116 | 1:33 | 273724 / 3832138 |
|  2 | The Tackle Shop | Shop | A mixolydian | 100 | 1:48 | 317520 / 4445280 |
|  3 | The Journal | Fish journal | C ionian | 96 | 1:43 | 330750 / 4217063 |
|  4 | Farm Pond (Cast) | Waiting | G ionian | 104 | 1:44 | 305308 / 4274307 |
|  5 | Farm Pond (Bite) | Bite | G ionian | 104 | 1:44 | 305308 / 4274307 |
|  6 | Farm Pond (Reel-In) | Reeling in | G ionian | 104 | 1:44 | 305308 / 4274307 |
|  7 | Lake at Dawn (Cast) | Waiting | D lydian | 88 | 2:11 | 360818 / 5412273 |
|  8 | Lake at Dawn (Bite) | Bite | D lydian | 88 | 2:11 | 360818 / 5412273 |
|  9 | Lake at Dawn (Reel-In) | Reeling in | D lydian | 88 | 2:11 | 360818 / 5412273 |
| 10 | Hot Spring (Cast) | Waiting | Bb ionian | 76 | 2:41 | 417789 / 6684632 |
| 11 | Hot Spring (Bite) | Bite | Bb ionian | 76 | 2:41 | 417789 / 6684632 |
| 12 | Hot Spring (Reel-In) | Reeling in | Bb ionian | 76 | 2:41 | 417789 / 6684632 |
| 13 | Mountain River (Cast) | Waiting | A dorian | 96 | 1:53 | 330750 / 4630500 |
| 14 | Mountain River (Bite) | Bite | A dorian | 96 | 1:53 | 330750 / 4630500 |
| 15 | Mountain River (Reel-In) | Reeling in | A dorian | 96 | 1:53 | 330750 / 4630500 |
| 16 | City Canal (Cast) | Waiting | Eb dorian | 92 | 1:57 | 345130 / 4831827 |
| 17 | City Canal (Bite) | Bite | Eb dorian | 92 | 1:57 | 345130 / 4831827 |
| 18 | City Canal (Reel-In) | Reeling in | Eb dorian | 92 | 1:57 | 345130 / 4831827 |
| 19 | Mangrove (Cast) | Waiting | F dorian | 112 | 1:36 | 283500 / 3969000 |
| 20 | Mangrove (Bite) | Bite | F dorian | 112 | 1:36 | 283500 / 3969000 |
| 21 | Mangrove (Reel-In) | Reeling in | F dorian | 112 | 1:36 | 283500 / 3969000 |
| 22 | Sea Pier (Cast) | Waiting | C mixolydian | 120 | 1:30 | 264600 / 3704400 |
| 23 | Sea Pier (Bite) | Bite | C mixolydian | 120 | 1:30 | 264600 / 3704400 |
| 24 | Sea Pier (Reel-In) | Reeling in | C mixolydian | 120 | 1:30 | 264600 / 3704400 |
| 25 | Deep Sea Boat (Cast) | Waiting | B mixolydian | 150 | 1:17 | 211680 / 3175200 |
| 26 | Deep Sea Boat (Bite) | Bite | B mixolydian | 150 | 1:17 | 211680 / 3175200 |
| 27 | Deep Sea Boat (Reel-In) | Reeling in | B mixolydian | 150 | 1:17 | 211680 / 3175200 |
| 28 | Ice Hole (Cast) | Waiting | E aeolian | 80 | 2:24 | 396900 / 5953500 |
| 29 | Ice Hole (Bite) | Bite | E aeolian | 80 | 2:24 | 396900 / 5953500 |
| 30 | Ice Hole (Reel-In) | Reeling in | E aeolian | 80 | 2:24 | 396900 / 5953500 |
| 31 | Night Lake (Cast) | Waiting | F# aeolian | 72 | 2:40 | 441000 / 6615000 |
| 32 | Night Lake (Bite) | Bite | F# aeolian | 72 | 2:40 | 441000 / 6615000 |
| 33 | Night Lake (Reel-In) | Reeling in | F# aeolian | 72 | 2:40 | 441000 / 6615000 |
| 34 | Cave Pool (Cast) | Waiting | C# phrygian | 84 | 2:14 | 378000 / 5544000 |
| 35 | Cave Pool (Bite) | Bite | C# phrygian | 84 | 2:14 | 378000 / 5544000 |
| 36 | Cave Pool (Reel-In) | Reeling in | C# phrygian | 84 | 2:14 | 378000 / 5544000 |
| 37 | Legendary Pool (Cast) | Waiting | Ab harmonic minor | 100 | 2:02 | 317520 / 5080320 |
| 38 | Legendary Pool (Bite) | Bite | Ab harmonic minor | 100 | 2:02 | 317520 / 5080320 |
| 39 | Legendary Pool (Reel-In) | Reeling in | Ab harmonic minor | 100 | 2:02 | 317520 / 5080320 |
| 40 | The Derby Lobby | Contest lobby | Bb mixolydian | 126 | 1:26 | 252000 / 3528000 |
| 41 | The Weigh-In | Contest results | F ionian | 108 | 1:40 | 294000 / 4116000 |
| 42 | The Legendary Fish | Legendary fight | C harmonic minor | 146 | 1:14 | 217479 / 3044713 |
| 43 | Landed! (Farm Pond) | Fish landed | G ionian | 144 | 0:06 | one-shot |
| 44 | Landed! (Lake at Dawn) | Fish landed | D lydian | 132 | 0:06 | one-shot |
| 45 | Landed! (Hot Spring) | Fish landed | Bb ionian | 126 | 0:06 | one-shot |
| 46 | Landed! (Mountain River) | Fish landed | A dorian | 144 | 0:06 | one-shot |
| 47 | Landed! (City Canal) | Fish landed | Eb dorian | 138 | 0:06 | one-shot |
| 48 | Landed! (Mangrove) | Fish landed | F dorian | 148 | 0:06 | one-shot |
| 49 | Landed! (Sea Pier) | Fish landed | C mixolydian | 152 | 0:06 | one-shot |
| 50 | Landed! (Deep Sea Boat) | Fish landed | B mixolydian | 152 | 0:06 | one-shot |
| 51 | Landed! (Ice Hole) | Fish landed | E aeolian | 132 | 0:06 | one-shot |
| 52 | Landed! (Night Lake) | Fish landed | F# aeolian | 120 | 0:07 | one-shot |
| 53 | Landed! (Cave Pool) | Fish landed | C# phrygian | 126 | 0:06 | one-shot |
| 54 | Landed! (Legendary Pool) | Fish landed | Ab harmonic minor | 132 | 0:06 | one-shot |
| 55 | The Big Catch | Big catch | E ionian | 144 | 0:09 | one-shot |
| 56 | A New Record | New record | F ionian | 138 | 0:09 | one-shot |
| 57 | The Line Snaps | Line snapped | G harmonic minor | 126 | 0:06 | one-shot |
| 58 | Nothing on the Hook | Fish got away | D dorian | 104 | 0:07 | one-shot |
| 59 | Lines in the Water | Contest start | Bb mixolydian | 132 | 0:10 | one-shot |
| 60 | A New Water | New spot | G lydian | 112 | 0:13 | one-shot |

## The theme family

Everything here grows from **15 themes written in code**, one seed and fourteen tunes beside it:
`cast` goes back, flicks and floats down: every track.
`tacklebox` is the dock: the title, the shop and the journal.
Each water has a tune of its own: `frogs`, `mist`, `steam`, `riffle`, `barge`, `heron`, `gulls`, `swell`, `auger`, `lantern`, `drip` and `oldone`.
`weighin` is the derby and the prize fish.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `cast` | The Cast | up a fourth, up a step, down a step, down a third, down a step; ends where it began | The rod goes back, flicks, and the line floats down onto the water. Stated in its own shape in every track. |
| `tacklebox` | The Tackle Box | up a step, down a step, up a third, down a step, up a step; ends a third up | The dock: the title, the tackle shop and the journal. Things picked up and put back in their tray. It comes back in Farm Pond and The Derby Lobby (04 to 06 and 40). |
| `frogs` | The Frogs | up a step, up a step, down a third, up a step, down a step; ends where it began | The Farm Pond: two steps up, a hop down, and a croak. It comes back in Bait and Tackle and City Canal (01 and 16 to 18). |
| `mist` | The Mist | up a step, up a third, down a step, down a third, up a step; ends a step up | The Lake at Dawn: it lifts, thins and hangs over the water. It comes back in A New Water, The Journal and Hot Spring (03, 10 to 12 and 60). |
| `steam` | The Steam | down a step, down a step, up a third, up a step, down a step; ends where it began | The Hot Spring: a slow sink, a small rise, a breath out. It comes back in Night Lake (31 to 33). |
| `riffle` | The Riffle | up a third, down a step, down a step, up a third, down a step; ends a step up | The Mountain River: quick water tumbling over two stones. It comes back in Mangrove (19 to 21). |
| `barge` | The Barge | up a step, up a step, up a step, down a third, down a step; ends where it began | The City Canal: three even steps along the towpath and an easy turn home. It comes back in The Tackle Shop and Deep Sea Boat (02 and 25 to 27). |
| `heron` | The Heron | down a third, up a step, up a third, down a step, down a step; ends a step down | The Mangrove: a dip, two steps, and the bird is still again. It comes back in Cave Pool (34 to 36). |
| `gulls` | The Gulls | up a step, down a third, up a fourth, down a step, down a step; ends where it began | The Sea Pier: a swoop down and a cry up over the railings. It comes back in The Weigh-In (41). |
| `swell` | The Swell | up a third, up a step, down a third, down a step, up a step; ends a step up | The Deep Sea Boat: up the face of the wave and down its back. |
| `auger` | The Auger | up a fourth, down a third, up a step, down a step, up a step; ends a third up | The Ice Hole: one turn up, one turn back, and the bit works through. It comes back in Legendary Pool (37 to 39). |
| `lantern` | The Lantern | down a step, up a third, down a step, down a step, up a third; ends a step up | The Night Lake: a light that sways and keeps coming back a little higher. |
| `drip` | The Drip | up a step, down a step, down a third, up a step, up a step; ends where it began | The Cave Pool: a drop, its ring, and the next drop. |
| `oldone` | The Old One | up a third, down a fourth, up a step, up a step, up a step; ends a third up | The Legendary Pool: a shape that sinks, then climbs three steps toward you. It comes back in The Legendary Fish (42). |
| `weighin` | The Weigh-In | up a third, up a step, down a step, up a third, down a step; ends a fourth up | The derby and the prize fish: the lobby, the results, the legendary fish and the cues for a big day. It comes back in Sea Pier (22 to 24). |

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
automatically; no plugin and no configuration. Tracks 43 to 60 play
once and belong in `audio/me/`: MZ holds the water's music while the cue plays and then goes on from the same place.

**Godot 4** — select the `.ogg`, and in the Import dock tick **Loop** and set **Loop Offset** to the
LOOPSTART figure above divided by 44100 (Godot counts in seconds), then press **Reimport**. Each file
ends exactly at its loop end, so there is no loop-end field to fill.

**Unity** — import the loops as *Decompress On Load*, so a seek lands on the exact sample. Unity has no loop-point field: book each
pass with `AudioSource.PlayScheduled`, as the script under "Following the line" does, or trim the file to its loop region and tick Loop.

**GameMaker** — drop the `.ogg` in as an audio asset. Set the loop start once, in seconds, and play the sound with
looping on: `audio_sound_loop_start(snd_farm_pond_bite, 305308 / 44100);` then `audio_play_sound(snd_farm_pond_bite, 10, true);`.

**Anything else** — the `.mid` files are plain Standard MIDI Format 1 and will open in any DAW
or tracker.

## How this was verified

No claim here is decorative. The pack ships with the reports that produced these numbers.

| | |
| --- | --- |
| Theory checks | **1052 passed, 0 failed** across 60 tracks |
| Audio checks | **666 passed, 0 failed** |
| Distinct keys | 22 |
| Tempo range | 72–152 BPM |
| Instrument palette | 30 General MIDI programs and the drum kit |
| Theme shapes matched | 2,540 with each water counted once, 5,606 in all files |
| Development forms | prime, head, inversion, retrograde, retrogradeInversion, contraction, expansion, retrograde+expansion, inversion+expansion, retrogradeInversion+expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free six-track preview** — **Bait and Tackle**, **Farm Pond (Cast)**, **Farm Pond (Bite)**, **Farm Pond (Reel-In)**, **Landed! (Farm Pond)** and **The Legendary Fish**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/bait-and-tackle>

The six free tracks are "Bait and Tackle" (the title), the "Farm Pond" in its cast, bite and reel-in versions with its landed cue (one whole water: open the
three .mid files and compare the lead, pad, bass and counter parts), and "The Legendary Fish". The other 11 waters are built the same way.

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
