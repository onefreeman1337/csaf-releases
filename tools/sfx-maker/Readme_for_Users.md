# SFX Maker

A free sound effect generator that runs in your browser. Pick a family, pick a type, move the sliders, press Play, and download the sound as a WAV file for your game.

Made by Core Systems Asset Factory. Every sound is synthesised by the page's own code: no samples, no recordings and no AI audio model.

## The six families

| Key | Family | Types | Controls (left end to right end) |
| --- | --- | --- | --- |
| 1 | Interface | Click, Confirm, Back, Error | Pitch (low to high); Tone (soft to bright); Length (short to long); Snap (none to sharp) |
| 2 | Pickups | Coin, Gem, Power up, Heal | Pitch (low to high); Sparkle (plain to sparkly); Length (short to long); Tone (soft to bright) |
| 3 | Impacts | Punch, Thud, Metal hit, Crunch | Weight (light to heavy); Hardness (soft to hard); Length (short to long); Grit (clean to dirty) |
| 4 | Doors | Creak open, Slam shut, Iron gate, Lock | Size (small to big); Creak (smooth to rough); Material (wood to metal); Length (short to long) |
| 5 | Steps | Stone, Grass, Wood, Gravel | Weight (light to heavy); Shoe (soft to hard); Scuff (clean to dragged) |
| 6 | Magic | Sparkle, Fire, Ice, Shadow | Pitch (low to high); Power (small to big); Swirl (still to swirling); Length (short to long) |

Every control runs from 0 to 100 and starts at 50.

## Buttons and keys

- **Play** (or the Space key): plays the current sound. Changing a type, a family or a slider also plays it.
- **Vary** (or V): a new take of the same idea. The take number changes and every slider moves a little.
- **WAV** (or D): downloads the current sound.
- Keys **1** to **6** switch family. The **left** and **right arrow** keys switch type.
- **Open the WAV in a new tab**: for browsers or frames that block downloads. Save the file from the new tab.

## The file you download

- WAV, 16-bit PCM, mono, 44100 Hz.
- Named `sfxmaker_<family>_<type>_<take>.wav`, for example `sfxmaker_impact_punch_00001.wav`.
- Peak at or below -1.5 dBFS, so the file itself never clips. Silence is trimmed from both ends and both ends fade to zero.
- The same settings and take number always make the same file.

## Licence, in plain words

Every sound you make with SFX Maker is yours to use in any game, video or app, free or commercial. No credit is needed (welcome, though: "Sound: SFX Maker by CSAF"). Please do not sell or share the sounds as a sound pack or sound library. The full text is in LICENSE.txt.

## Want finished sounds?

- The CSAF Sound Library holds every sound effect pack we make, and every new pack joins it: https://csaf.itch.io/sound-library
- The free sampler lets you hear the packs first: https://csaf.itch.io/game-sound-effects-sampler
