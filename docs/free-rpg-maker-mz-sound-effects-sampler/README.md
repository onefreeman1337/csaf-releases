# Overdub 00: Free RPG Maker MZ Sound Replacement Sampler — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Overdub 00: Free RPG Maker MZ Sound Replacement Sampler  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/free-rpg-maker-mz-sound-effects-sampler  
**Docs published:** 2026-12-13


---

# Overdub 00: Free RPG Maker MZ Sound Replacement Sampler

**40 free RPG Maker MZ sound effects: the same 6 menu sounds in four voices (Overdub, Horror, Sci-Fi and 8-Bit), plus 14 event sounds and 2 background loops from Overdub II, every file under the stock name it replaces. Free for commercial games, no credit required.**

Copy one voice folder into your project's `audio/se` and 7 of the 24 system sound slots of a new MZ project's database play
these instead: `Cursor3` (Cursor), `Decision2` (OK), `Cancel2` (Cancel), `Buzzer1` (Buzzer), `Item3` (Use Item and Use Skill) and `Shop1` (Shop). No database edits, no plugin. Every file is also a plain `.wav` (16 bit,
44.1 kHz, mono) and `.ogg` for any other engine. The full terms are in `LICENSE.txt`.

---

## What this is

Overdub replaces the default sound effects a new RPG Maker MZ project plays, under the same file names, in three paid products:
**Overdub** (the original voice: lantern bronze and glass in a stone hall), **Overdub II** (the same lantern voice for doors, chests, switches, bells, creatures, magic and the background loops) and **Overdub Voices**, three more voices of
Overdub's 137 names: Horror (rusted iron, wet stone and breath in a flooded cellar), Sci-Fi (glass, servo and plasma aboard a ship) and 8-Bit (a modelled 8-bit sound chip: two pulse channels, a triangle and a noise channel, no reverb). Every pack shares
one loudness target. This free download is a small demo cut of all five packs, so you can hear the replacement in your own
project, and compare the voices on the same names, before choosing one.

That is 6 of the 137 sounds in Overdub: RPG Maker MZ Default Sound Replacement; 16 of the 237 sounds in Overdub II: RPG Maker MZ Default Event Sounds and Background Loops; 6 of the 139 sounds in Overdub Horror: RPG Maker MZ and MV Default Sound Replacement; 6 of the 139 sounds in Overdub Sci-Fi: RPG Maker MZ and MV Default Sound Replacement; 6 of the 139 sounds in Overdub 8-Bit: RPG Maker MZ and MV Default Sound Replacement.
It is not a set to ship a game on: no voice's menu set and no Overdub II family is complete here. The paid packs hold
791 sounds between them.

Every file here is the same file as the paid file named beside it, byte for byte, at the same sample rate, length and loudness,
and every one of them is also in that pack's own free demo set. Nothing is watermarked, shortened or lowered in quality.
`sampler_proof.json` lists the sha256 of every file and the pack it came from.

| paid page | packs | sounds here | sounds on the page | price | page |
| --- | --- | --- | --- | --- | --- |
| Overdub | Overdub: RPG Maker MZ Default Sound Replacement | 6 | 137 | $9.99 | https://csaf.itch.io/overdub-rpg-maker-mz-default-sound-replacement |
| Sound Library (holds Overdub II) | Overdub II: RPG Maker MZ Default Event Sounds and Background Loops | 16 | 237 | $24.99 | https://csaf.itch.io/sound-library |
| Overdub Voices | Overdub Horror: RPG Maker MZ and MV Default Sound Replacement; Overdub Sci-Fi: RPG Maker MZ and MV Default Sound Replacement; Overdub 8-Bit: RPG Maker MZ and MV Default Sound Replacement | 18 | 417 | $14.99 | https://csaf.itch.io/overdub-voices-rpg-maker-mz-default-sound-replacement |

Overdub II has no page of its own: it is sold inside the Core Systems Asset Factory Sound Library (https://csaf.itch.io/sound-library), one page
that holds every sound effects pack of ours plus every new one, Overdub and all three Overdub Voices kits included.

## Drop it in (with a backup first)

1. **Close the project** in the RPG Maker MZ editor.
2. **Back up** your project's `audio/se` and `audio/bgs` folders to somewhere **outside** the project folder, so the
   backup is never deployed with your game.
3. **Pick ONE voice** and copy every file inside its folder into your project's `audio/se`, choosing *Replace*:

| folder | voice | what it is |
| --- | --- | --- |
| `ogg/se/Overdub/` | Overdub | the original voice: lantern bronze and glass in a stone hall |
| `ogg/se/Horror/` | Horror | rusted iron, wet stone and breath in a flooded cellar |
| `ogg/se/SciFi/` | Sci-Fi | glass, servo and plasma aboard a ship |
| `ogg/se/EightBit/` | 8-Bit | a modelled 8-bit sound chip: two pulse channels, a triangle and a noise channel, no reverb |

4. **Copy every file inside `ogg/se/OverdubII/` into `audio/se` as well.** Those are event sounds (`Door1`, `Door2`, `Door4`, `Open1`, `Open3`, `Open4`, `Close1`, `Chest1`, `Switch1`, `Switch2`, `Key`, `Knock`, `Gate1` and `Push`);
   their names never collide with the menu names.
5. **Copy every file inside `ogg/bgs/OverdubII/` into `audio/bgs`.**
6. Open the project and playtest: move the menu cursor, confirm, cancel; play a door or chest sound from an event; play
   `Rain2` as a background sound.

The voices share file names, so a second voice copied into the same `audio/se` replaces the first. To restore the defaults,
copy the backup from step 2 back over `audio/se` and `audio/bgs`.

These steps were tested in RPG Maker MZ's own runtime code, once per voice: a blank project built exactly as above, every
file played by its stock name through the engine's own sound manager (the system slots through the database, the event
sounds and loops by name), every one decoded in the browser's decoder and again on the engine's own Vorbis decoder path, and
the loop tags of both background loops read by the engine as the whole file.

## File names

Every file keeps the RPG Maker MZ stock name it replaces; the folder names the voice. `ogg/se/Horror/Cursor3.ogg` is
`Horror/ogg/Cursor3.ogg` in Overdub Voices; `ogg/se/OverdubII/Door1.ogg` is
`ogg/se/Door1.ogg` in Overdub II; `ogg/bgs/OverdubII/Rain2.ogg` is
`ogg/bgs/Rain2.ogg` in Overdub II. The `wav` folder has the same layout.

## Licence, the short version

**Royalty free. Commercial use. No attribution required.** Use these sounds in any number of commercial and non commercial
games, on any platform, forever, and modify them freely. You may not resell or redistribute the sounds themselves as a sound
library or asset pack. If you would like to credit them anyway, this line is enough:

```
Sound effects: "Overdub 00: Free RPG Maker MZ Sound Replacement Sampler" by Core Systems Asset Factory
```

## What is in the download

### Overdub: RPG Maker MZ Default Sound Replacement: 6 of 137 sounds (4.4%)

The paid pack covers every default sound effect a new MZ project plays (the System slots and the sound cues of the default animations): 137 files. Its sound: Lantern bronze and glass in a stone hall: two struck materials (bronze and glass), shaped air and grit, one stone floor for impacts, and one hall at three sends.

From the paid page **Overdub** ($9.99, https://csaf.itch.io/overdub-rpg-maker-mz-default-sound-replacement). Folder here: `se/Overdub/`.

In this download: 6 of the 9 sounds of its System and menu family.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `se/Overdub/Cursor3` | `wav/Cursor3.wav` | every menu move (System: Cursor) | 0.332 |  |
| `se/Overdub/Decision2` | `wav/Decision2.wav` | every confirm (System: OK) | 0.496 |  |
| `se/Overdub/Cancel2` | `wav/Cancel2.wav` | every back out (System: Cancel) | 0.423 |  |
| `se/Overdub/Buzzer1` | `wav/Buzzer1.wav` | an action refused (System: Buzzer) | 0.505 |  |
| `se/Overdub/Item3` | `wav/Item3.wav` | System Use Item and Use Skill | 0.899 |  |
| `se/Overdub/Shop1` | `wav/Shop1.wav` | buy or sell (System: Shop) | 0.600 |  |

What the paid pack adds: every stock name of its 14 families: 137 sounds in all. Its page also carries a larger free demo (9 sounds of this pack).

### Overdub II: RPG Maker MZ Default Event Sounds and Background Loops: 16 of 237 sounds (6.8%)

The paid pack covers the stock event sound names (doors, chests, switches, bells, crowds, creatures, animals, battle and magic alternates) and the stock background loop names: 237 files. Its sound: Lantern bronze and glass in a stone hall, the identity of Overdub: two struck materials (bronze and glass), the stone and timber floor of the hall, shaped air and grit, voiced calls through the same hall, and one hall at three sends.

Sold inside the **Sound Library** ($24.99, https://csaf.itch.io/sound-library); it has no page of its own. Folder here: `se/OverdubII/` and `bgs/OverdubII/`.

In this download: 14 of the 33 sounds of its Doors, chests and mechanisms family and 2 of the 29 sounds of its Background sounds (loops) family; 2 of its 29 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `se/OverdubII/Door1` | `wav/se/Door1.wav` | a door handle and a short swing | 0.490 |  |
| `se/OverdubII/Door2` | `wav/se/Door2.wav` | a wooden door opens | 1.160 |  |
| `se/OverdubII/Door4` | `wav/se/Door4.wav` | a heavy door groans open | 2.842 |  |
| `se/OverdubII/Open1` | `wav/se/Open1.wav` | a latch lifts | 0.399 |  |
| `se/OverdubII/Open3` | `wav/se/Open3.wav` | a box opens on a bright note | 1.035 |  |
| `se/OverdubII/Open4` | `wav/se/Open4.wav` | a drawer slides out | 0.619 |  |
| `se/OverdubII/Close1` | `wav/se/Close1.wav` | a lid shut | 0.543 |  |
| `se/OverdubII/Chest1` | `wav/se/Chest1.wav` | a treasure chest opened, and the gold inside | 2.664 |  |
| `se/OverdubII/Switch1` | `wav/se/Switch1.wav` | a small switch flicked | 0.322 |  |
| `se/OverdubII/Switch2` | `wav/se/Switch2.wav` | a lever pulled | 0.518 |  |
| `se/OverdubII/Key` | `wav/se/Key.wav` | a key turns | 0.380 |  |
| `se/OverdubII/Knock` | `wav/se/Knock.wav` | a knock | 0.346 |  |
| `se/OverdubII/Gate1` | `wav/se/Gate1.wav` | a castle gate rolls open | 2.738 |  |
| `se/OverdubII/Push` | `wav/se/Push.wav` | a crate pushed across stone | 0.949 |  |
| `bgs/OverdubII/Fire2` | `wav/bgs/Fire2.wav` | a hearth fire | 10.000 | yes |
| `bgs/OverdubII/Rain2` | `wav/bgs/Rain2.wav` | steady rain | 10.000 | yes |

What the paid pack adds: every stock name of its 11 families, all 29 background loops: 237 sounds in all.

### Overdub Horror: RPG Maker MZ and MV Default Sound Replacement: 6 of 139 sounds (4.3%)

The paid pack covers the same default sound effect names as Overdub, plus the two names an RPG Maker MV project calls for saving and loading (Save and Load): 139 files. Its sound: Rusted iron, wet stone and breath in a flooded cellar: every pitched sound struck on rusted iron or bone with a second strike a minor second above, air shaped as breath through two vowel formants, impacts on wet stone, tones as a bowed saw, and one low, dark cellar room at three sends.

From the paid page **Overdub Voices** ($14.99, https://csaf.itch.io/overdub-voices-rpg-maker-mz-default-sound-replacement), folder `Horror`. Folder here: `se/Horror/`.

In this download: 6 of the 11 sounds of its System and menu family.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `se/Horror/Cursor3` | `Horror/wav/Cursor3.wav` | every menu move (System: Cursor) | 0.536 |  |
| `se/Horror/Decision2` | `Horror/wav/Decision2.wav` | every confirm (System: OK) | 0.741 |  |
| `se/Horror/Cancel2` | `Horror/wav/Cancel2.wav` | every back out (System: Cancel) | 0.708 |  |
| `se/Horror/Buzzer1` | `Horror/wav/Buzzer1.wav` | an action refused (System: Buzzer) | 0.596 |  |
| `se/Horror/Item3` | `Horror/wav/Item3.wav` | System Use Item and Use Skill | 1.218 |  |
| `se/Horror/Shop1` | `Horror/wav/Shop1.wav` | buy or sell (System: Shop) | 0.655 |  |

What the paid pack adds: every stock name of its 14 families: 139 sounds in all. Its page also carries a larger free demo (9 sounds of this pack).

### Overdub Sci-Fi: RPG Maker MZ and MV Default Sound Replacement: 6 of 139 sounds (4.3%)

The paid pack covers the same default sound effect names as Overdub, plus the two names an RPG Maker MV project calls for saving and loading (Save and Load): 139 files. Its sound: Glass, servo and plasma aboard a ship: every pitched sound an FM ping with a short chirp at its onset, air shaped as plasma through a swept comb, impacts as mag-locks with a servo whine, blades and bolts as falling square-wave lasers, tones as a phasing reactor hum, and one metal corridor at three sends.

From the paid page **Overdub Voices** ($14.99, https://csaf.itch.io/overdub-voices-rpg-maker-mz-default-sound-replacement), folder `SciFi`. Folder here: `se/SciFi/`.

In this download: 6 of the 11 sounds of its System and menu family.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `se/SciFi/Cursor3` | `SciFi/wav/Cursor3.wav` | every menu move (System: Cursor) | 0.211 |  |
| `se/SciFi/Decision2` | `SciFi/wav/Decision2.wav` | every confirm (System: OK) | 0.447 |  |
| `se/SciFi/Cancel2` | `SciFi/wav/Cancel2.wav` | every back out (System: Cancel) | 0.364 |  |
| `se/SciFi/Buzzer1` | `SciFi/wav/Buzzer1.wav` | an action refused (System: Buzzer) | 0.396 |  |
| `se/SciFi/Item3` | `SciFi/wav/Item3.wav` | System Use Item and Use Skill | 0.619 |  |
| `se/SciFi/Shop1` | `SciFi/wav/Shop1.wav` | buy or sell (System: Shop) | 0.550 |  |

What the paid pack adds: every stock name of its 14 families: 139 sounds in all. Its page also carries a larger free demo (9 sounds of this pack).

### Overdub 8-Bit: RPG Maker MZ and MV Default Sound Replacement: 6 of 139 sounds (4.3%)

The paid pack covers the same default sound effect names as Overdub, plus the two names an RPG Maker MV project calls for saving and loading (Save and Load): 139 files. Its sound: A modelled 8-bit sound chip: two band-limited pulse channels at three duties, a 4-bit stepped triangle and a 15-bit noise channel on the console period table, volume and pitch stepped in 60 Hz frames, chords played as arpeggios, and no reverb.

From the paid page **Overdub Voices** ($14.99, https://csaf.itch.io/overdub-voices-rpg-maker-mz-default-sound-replacement), folder `EightBit`. Folder here: `se/EightBit/`.

In this download: 6 of the 11 sounds of its System and menu family.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `se/EightBit/Cursor3` | `EightBit/wav/Cursor3.wav` | every menu move (System: Cursor) | 0.180 |  |
| `se/EightBit/Decision2` | `EightBit/wav/Decision2.wav` | every confirm (System: OK) | 0.405 |  |
| `se/EightBit/Cancel2` | `EightBit/wav/Cancel2.wav` | every back out (System: Cancel) | 0.336 |  |
| `se/EightBit/Buzzer1` | `EightBit/wav/Buzzer1.wav` | an action refused (System: Buzzer) | 0.402 |  |
| `se/EightBit/Item3` | `EightBit/wav/Item3.wav` | System Use Item and Use Skill | 0.414 |  |
| `se/EightBit/Shop1` | `EightBit/wav/Shop1.wav` | buy or sell (System: Shop) | 0.623 |  |

What the paid pack adds: every stock name of its 14 families: 139 sounds in all. Its page also carries a larger free demo (9 sounds of this pack).

## The loops

2 files loop: `bgs/OverdubII/Fire2` and `bgs/OverdubII/Rain2`. Loop points are written into every one of them: a `smpl`
chunk in the `.wav` and `LOOPSTART` / `LOOPLENGTH` tags in the `.ogg`, and in every one the loop region is the **whole file**.
RPG Maker MZ plays every `audio/bgs` file as a loop and reads those tags. Only the files in `bgs/` carry loop points.

## Using it outside RPG Maker

Every file is a plain `.wav` and `.ogg`, so any engine that imports audio can play them: Godot, Unity, Unreal, GameMaker and the
web. Tick *Loop* on the two background loops; the loop is the whole clip. The stock RPG Maker names (`Cursor3`, `Door1`) are
only names: rename them as you like outside RPG Maker.

**Gain.** Every file is normalised to the same loudness target and the inner 80% of the download sits inside
**0.63 dB**, so the five packs sit at one level side by side.

## How it was made

Everything is synthesised from code: no recordings, no third-party samples, no library clips, and no audio from RPG Maker or
any other source. There is no upstream rights holder behind these sounds and no third party who could content-ID claim them
against your project. Not affiliated with or endorsed by the makers of RPG Maker.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds
themselves are self-contained procedural synthesis (oscillators, filters, resonators, noise and envelopes evaluated in code)
and no generative audio model was used at any point. The cover art and store graphics are AI-generated.

## Honest limits

- The measurements in `pack_proof.json` (370 checks) are **signal** measurements: no clipping, no silence, edges
  trimmed, loop seams continuous, one loudness band. They are not a judgement that the sounds are good. That is what this
  free download is for: listen to them in your game.
- This is a demo cut: 40 sounds, 180 ms to 10.00 s each, 48 seconds of audio in all.
  A new MZ project's other 17 system slots, its battle animations and the rest of its event sounds keep their
  stock sounds until you add a paid pack.

---

*Overdub 00: Free RPG Maker MZ Sound Replacement Sampler* · Core Systems Asset Factory

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
