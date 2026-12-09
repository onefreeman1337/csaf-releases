# Cadence — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Cadence  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-cadence  
**Docs published:** 2026-12-09


---

# Cadence - beat combos for RPG Maker MZ

Press on the beat of your own battle music to chain extra hits, the way Mother 3 did it.

Cadence listens to the battle theme RPG Maker MZ is already playing, finds its beat by itself, and turns every
Attack into a rhythm chain: a ring closes onto the target on each beat, a press as it lands strikes again, and the
chain runs up to 16 hits. No beat charts, no tool to run, no files to add. It works on the music your project
already has.

Version 1.0.0 · two plugin files · RPG Maker MZ · by Core Systems Asset Factory

## What the player sees

- After an actor's attack lands, a ring closes onto the target on every beat of the music. The ring on the first
  beat of each bar is drawn in the bar colour.
- A press of OK (Enter, Space, Z, a gamepad button) or a tap as the ring meets the target strikes again.
  **PERFECT** or **GOOD** is stamped over the target and the hit count climbs beside it.
- A press off the beat ends the chain with **OFF BEAT**. Letting a beat pass ends it quietly. Reaching the cap
  ends it with **MAX!**
- Every battler sways on the beat for the whole fight, so the music is visible even between chains.

An extra hit always connects (no miss or evasion roll). It deals the Perfect or Good share of a normal hit of the
same skill, and it is damage only: it grants no TP and rolls no states, because the attack it extends already did.

## How the beat is found

When a battle theme loads, Cadence reads the audio MZ has already decoded, mixes it down, and finds the tempo and
the position of the first beat. It keeps one beat map per track. The work is spread over frames inside a budget
you set (1.5 ms a frame by default), so nothing stalls.

Every stock MZ battle theme carries loop tags (LOOPSTART / LOOPLENGTH). Cadence locks those tracks to a whole
number of beats per loop, so the beat holds across the loop point instead of drifting.

Measured on the eight stock battle themes of a new MZ project: all eight read and loop-locked.

| Track | Tempo found (BPM) | Beats per loop | From |
| --- | --- | --- | --- |
| Battle1 | 85 | 96 | loop length |
| Battle2 | 95 | 116 | music |
| Battle3 | 96 | 143 | music |
| Battle4 | 95 | 152 | loop length |
| Battle5 | 135 | 160 | music |
| Battle6 | 87.5 | 128 | loop length |
| Battle7 | 150 | 160 | music |
| Battle8 | 105 | 188 | music |

"From music" means the onsets in the audio decided the tempo. "From loop length" means the music's own pulse was
weak, so Cadence took the steady grid that fits the loop exactly. If a track reads wrong for your ear, pin it
(see Track settings).

## Install

1. Copy `CadenceCore.js` and `Cadence.js` into your project's `js/plugins/` folder.
2. Open the Plugin Manager and enable both. Any order works. If `CadenceCore.js` is missing or off, Cadence prints
   one console warning and every battle stays MZ's own; nothing crashes.
3. Play a battle. With the default settings the regular Attack command opens a chain.

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Combo skills | Attack and tagged | `Attack only`, `Attack and skills tagged <cadence>`, or `Attack and every physical damage skill` |
| Most hits in a chain | 16 | 1 to 16 |
| Perfect window (ms) | 50 | a press this close to the beat, either side, is PERFECT |
| Good window (ms) | 110 | a press this close to the beat, either side, is GOOD. Wider is easier |
| Perfect hit damage % | 60 | each PERFECT extra hit deals this share of a normal hit of the same skill |
| Good hit damage % | 40 | the same for GOOD |
| First beat lead (ms) | 150 | the first beat that counts is at least this long after the chain opens |
| Latency (ms) | 0 | added to the audio latency the browser reports. Raise it if presses read late on your speakers |
| Battler sway (px) | 3 | how far battlers bob on each beat. 0 turns the sway off |
| Ring colour | #ffd36b | the ring |
| Bar ring colour | #ff7a3d | the ring on the first beat of each bar |
| Music with no clear beat | use | `use` the steady grid Cadence found, or `off` for no combos on that track |
| Read the battle theme on the map | true | analyse the current battle BGM while the player walks, so the first battle is ready |
| Analysis budget (ms per frame) | 1.5 | how much of each frame the analysis may use |
| Hits variable | 0 | the hit count of each finished chain is stored in this variable. 0 = none |
| On-beat sound | blank | played on each on-beat press. Blank = the target's own damage sound |
| Track settings | empty | per track: pin a tempo (BPM) or a first beat (ms), or turn combos off for it |

## Notetags

- Skill: `<cadence>` - the combo follows this skill (when Combo skills is "Attack and tagged").
- Skill, Actor, Class or Enemy: `<cadence: off>` - never a combo for it.

## Plugin commands

- **Combos on or off** - stored in the save file.
- **Read a track now** - analyse a BGM before a battle, for example a boss theme, so its chain is ready the
  moment the battle starts.

## Script calls

```js
Cadence.mapOf("Battle1")   // the beat map {bpm, offset, period, source, confidence, ...} or null
Cadence.lastCombo()        // {hits, perfects, end} of the last combo, or null
Cadence.isEnabled()        // true while combos are on
```

Use `lastCombo()` or the Hits variable in a troop event to reward a long chain.

## Saves

Cadence stores one small versioned record in the save file (whether combos are on). Beat maps are never saved;
they are read again on demand.

## Notes

- The analysis needs the audio MZ decodes itself (WebAudio), which is what MZ does for its BGM in the browser and
  in the desktop builds.
- Time Progress battles: while a chain is open the command windows do not take the press, so the press belongs to
  the chain.
- A chain holds the battle's action until it ends, the same way an animation does.
- Each extra hit flashes the target white rather than MZ's damage blink (the blink hides the target half the time,
  right on the beat), and its damage number replaces the previous one instead of stacking.

## Licence

See `LICENSE.txt`. You may use Cadence in any number of commercial or free games.

Every line of Cadence was written with AI assistance.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
