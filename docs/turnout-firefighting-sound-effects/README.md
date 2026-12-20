# Turnout: Firefighting Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Turnout: Firefighting Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/turnout-firefighting-sound-effects  
**Docs published:** 2026-12-20


---

# Turnout: Firefighting Sound Effects

**289 sound effects for a firefighting game: the station and its bell, the engine, pump and hydrant, hose and nozzle, doors forced and walls breached, breathing on air, ladders, the fire itself, the crew, and menus to match.**

- **The station:** the tones that open a call, the bell (looped), lights, a call slip printing, the pole, the bay door rolling (looped), and a crew dressing: boots, trousers, coat and clasps, helmet and visor, gloves, gear off the rack.
- **The engine and the pump:** the cab doors, a diesel starting, idling and driving (both looped) and shutting down; air brakes, an air horn, one siren winding up, wailing (looped) and winding down; the engine passing with its siren on, at three distances; the pump at three throttles (looped); valves, a relief valve, and a hydrant wrenched, uncapped, opened, flowing (looped) and closed.
- **Hose and nozzle:** couplings, a hose rolled out, dragged, dropped, kinked and burst; a booster line, an attack line and a supply line filling; the nozzle at three patterns (looped); water on brick, on sheet steel and on the fire (looped); steam, a bucket and an extinguisher.
- **Breaking in:** an axe, a halligan bar and a pike pole on a timber door, a steel door, a brick wall and a plaster ceiling; the halligan set and driven in three blows; doors pried, kicked and forced; a hinge, a padlock, windows, a sledge, floorboards; a rescue saw running free, in steel and in timber (looped).
- **On air:** the mask on and off, the air turned on and off, one breath at four efforts and three breathing loops, the regulator, a cylinder swap, the low air bell, the alarm that sounds when a crew member stops moving, a radio keyed, open (looped) and released, and a heat camera.
- **Ladders and ropes:** a ground ladder lifted off, extended and thrown to the wall, boots on rungs, an aerial ladder rising (looped), an outrigger, rope and carabiners.
- **The fireground:** a fire catching, spreading and holding the room (looped), flaring and knocked down; backdraft and flashover; windows and timber cracking in the heat; a ceiling tile, a ceiling and a roof coming down; a floor giving way; a vent cut in the roof; embers, arcing wiring, smoke, a smoke alarm (looped) and a smoke fan.
- **Boots and the crew:** fire boots on concrete, steel steps, a flooded floor, broken glass and charred timber; crawling under the smoke, feeling along a wall, a person lifted and dragged clear, a stretcher.
- **Menus and game feel:** a call board, the gong for a first, second and third alarm, a mission starting and failing, a person found, an objective done, all clear, time running out, equipment unlocked and upgraded, a rank gained, a save at the station and the end of a shift.
- **Places:** the engine bay at night, a smoke filled hallway, inside a burning house, the roof over the fire, the street outside and the house after the fire, each an eight second loop. None of the six carries an alarm, a bell, a siren, a radio or a breath, so those are always your own cue. The small sounds each one does carry are listed under "What the place loops carry".

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The station** (29)
- **The engine and the pump** (37)
- **Hose and nozzle** (36)
- **Breaking in** (49)
- **On air** (30)
- **Ladders and ropes** (17)
- **The fireground** (36)
- **Boots and the crew** (28)
- **Menus and game feel** (21)
- **Places** (6)

37 of the files are seamless loops (`*_loop`): `station_bell_ringing_loop`, `bay_door_rolling_loop`, `engine_idling_loop`, `engine_driving_loop`, `siren_wailing_loop`, `pump_idling_loop`, `pump_working_loop`, `pump_at_full_pressure_loop`, `hydrant_flowing_loop`, `nozzle_straight_stream_loop`, `nozzle_narrow_fog_loop`, `nozzle_wide_fog_loop`, `water_on_brick_loop`, `water_on_sheet_steel_loop`, `water_on_the_fire_loop`, `extinguisher_spraying_loop`, `saw_running_loop`, `saw_cutting_steel_loop`, `saw_cutting_timber_loop`, `mask_breathing_at_rest_loop`, `mask_breathing_at_work_loop`, `mask_breathing_near_exhaustion_loop`, `low_air_bell_loop`, `motion_alarm_full_loop`, `radio_open_channel_loop`, `aerial_ladder_rising_loop`, `fire_catching_loop`, `fire_spreading_loop`, `fire_has_the_room_loop`, `smoke_alarm_sounding_loop`, `smoke_fan_running_loop`, `engine_bay_at_night_bed_loop`, `smoke_filled_hallway_bed_loop`, `inside_a_burning_house_bed_loop`, `roof_over_the_fire_bed_loop`, `street_outside_the_fire_bed_loop`, `after_the_fire_bed_loop`.

## The entry grid, by what is hit and what hits it

| struck | an axe | a halligan bar | a pike pole |
| --- | --- | --- | --- |
| a timber door | `axe_on_timber_door_01` / `axe_on_timber_door_02` (3193 Hz, 0.25 s) | `halligan_on_timber_door_01` / `halligan_on_timber_door_02` (2204 Hz, 0.28 s) | `pike_pole_on_timber_door_01` / `pike_pole_on_timber_door_02` (2698 Hz, 0.55 s) |
| a steel door | `axe_on_steel_door_01` / `axe_on_steel_door_02` (1093 Hz, 0.65 s) | `halligan_on_steel_door_01` / `halligan_on_steel_door_02` (654 Hz, 0.81 s) | `pike_pole_on_steel_door_01` / `pike_pole_on_steel_door_02` (3484 Hz, 0.78 s) |
| a brick wall | `axe_on_brick_wall_01` / `axe_on_brick_wall_02` (4309 Hz, 0.34 s) | `halligan_on_brick_wall_01` / `halligan_on_brick_wall_02` (2283 Hz, 0.46 s) | `pike_pole_on_brick_wall_01` / `pike_pole_on_brick_wall_02` (4310 Hz, 0.53 s) |
| a plaster ceiling | `axe_on_plaster_ceiling_01` / `axe_on_plaster_ceiling_02` (3349 Hz, 0.45 s) | `halligan_on_plaster_ceiling_01` / `halligan_on_plaster_ceiling_02` (2809 Hz, 0.50 s) | `pike_pole_on_plaster_ceiling_01` / `pike_pole_on_plaster_ceiling_02` (3924 Hz, 0.91 s) |

What is hit changes the sound and so does the tool. Measured from the shipped files: of the 30 comparisons along the grid's rows and columns, every one differs by at least 9% in brightness or 18% in length (or both). Every cell has two takes and the figures are the mean of both, so choose the surface and the tool first, then a random take.

One file is one blow, so your swing animation sets the pace. The pike pole files hold two parts, the hook going in and the pull that follows, so start them on the hit. To break a door down, play a few blows and finish with `door_forced_open`.

**To force a door with the halligan,** play `halligan_set_in_the_gap`, then `halligan_driven_first_blow`, `halligan_driven_second_blow` and `halligan_driven_third_blow`, then `door_pried_01` or `door_pried_02`, then `door_forced_open`.

**To bring the engine closer,** use `engine_responding_far_off`, `engine_responding_nearer` and `engine_responding_passing`. Each one is a whole pass of the engine with its siren on: it swells and fades away again. So overlap them, starting the next before the last has faded, and turn each one up as the engine comes in. Only the air between you changes from file to file. Like the rest of the pack they are levelled to one target, and no two of the three sit more than 0.1 dB apart, so the distance you hear is yours to set with volume.

## Ten sets that climb or fall in order

- **One breath in the mask at rest, at work, working hard and near exhaustion: each faster and brighter.** `mask_breath_at_rest` (1814 Hz), `mask_breath_at_work` (2522 Hz), `mask_breath_hard` (3147 Hz), `mask_breath_near_exhaustion` (4467 Hz).
- **The pump idling, working and at full pressure: each one higher and brighter.** `pump_idling_loop` (1171 Hz), `pump_working_loop` (1725 Hz), `pump_at_full_pressure_loop` (3592 Hz).
- **The nozzle turned from a straight stream to a narrow fog and a wide one: finer water, a brighter sound.** `nozzle_straight_stream_loop` (1705 Hz), `nozzle_narrow_fog_loop` (4083 Hz), `nozzle_wide_fog_loop` (8079 Hz).
- **A booster line, an attack line and a supply line filling with water: each bigger and lower.** `booster_line_charges` (2512 Hz), `attack_line_charges` (1442 Hz), `supply_line_charges` (763 Hz).
- **The motion alarm on a crew member who has stopped moving: three warnings, each higher than the last.** `motion_alarm_first_warning` (2364 Hz), `motion_alarm_second_warning` (3198 Hz), `motion_alarm_third_warning` (4407 Hz).
- **The halligan driven into a door gap in three blows: it rings higher as it bites.** `halligan_driven_first_blow` (1359 Hz), `halligan_driven_second_blow` (1994 Hz), `halligan_driven_third_blow` (2883 Hz).
- **A ceiling tile, a whole ceiling and the roof: each one heavier and lower.** `ceiling_tile_falls` (4529 Hz), `ceiling_comes_down` (2340 Hz), `roof_comes_down` (580 Hz).
- **A fire catching, spreading and holding the whole room: the crackle gives way to the roar.** `fire_catching_loop` (4022 Hz), `fire_spreading_loop` (2456 Hz), `fire_has_the_room_loop` (1256 Hz).
- **The fire engine with its siren on, far off, nearer and passing: each one clearer.** `engine_responding_far_off` (340 Hz), `engine_responding_nearer` (714 Hz), `engine_responding_passing` (2511 Hz).
- **The gong for a first, second and third alarm: one strike, two and three.** `first_alarm_struck` (1.49 s), `second_alarm_struck` (2.12 s), `third_alarm_struck` (2.76 s).

Play the file that matches your game's state: a player at rest breathes `mask_breathing_at_rest_loop`, a player nearly out of strength breathes `mask_breathing_near_exhaustion_loop`. Measured from the shipped files: 21 steps from one file to the next; 0 failing. Nine sets move in brightness (the spectral centroid, the Hz figures above), each step at least 8% apart, and the alarm by level moves in length. Three fall on purpose: a bigger hose, a bigger collapse and a bigger fire each sound lower. No set climbs in loudness, so turn a small collapse or a far engine down in your own mixer.

Those Hz figures are brightness, not pitch. The main pitches, so you can set your music around them: the two station tones at 640 and 905 Hz, the three warnings of the motion alarm at 1760, 2400, 3240 Hz and its full alarm at 2700 and 3300 Hz, the low air bell at 1850 Hz, the station gong at 430 Hz, the siren at 600 Hz (its wail climbs and falls 150 Hz either side of that, and in the three files of the engine responding it sweeps between about 410 and 630 Hz) and the air horn at 294 and 370 Hz. One struck brass fitting also sits in `person_found` (784 Hz), `all_clear` (587 Hz), `objective_done` (660 Hz), `equipment_unlocked` (880 Hz), `saved_at_the_station` (494 Hz), and `rank_gained` strikes two, at 523 and 784 Hz.

The smaller pitched sounds: the station bell at 1180 Hz, the smoke alarm at 3100 Hz, `menu_confirm` (two notes, 1150 and 1530 Hz), `time_running_out` (a small bell at 1517 Hz), `equipment_upgraded` (five quick ticks climbing from 1200 to 1640 Hz, then a ring at 900 Hz), `radio_keyed` (a short beep at 940 Hz), the heat camera (beeps at 990, 1480, 2080, 2620 Hz) and the motion alarm being armed and reset (beeps at 1320, 1500, 2000 Hz).

## 16 systems, every state

- **The station bell**: struck `station_bell_starts`, ringing, looped `station_bell_ringing_loop`, cut off `station_bell_stops`
- **The bay door**: starting `bay_door_starts`, rolling, looped `bay_door_rolling_loop`, standing open `bay_door_stands_open`, meeting the floor `bay_door_meets_the_floor`
- **The fire engine**: starting `engine_starts`, idling, looped `engine_idling_loop`, shutting down `engine_shuts_down`
- **The siren**: winding up `siren_winds_up`, wailing, looped `siren_wailing_loop`, winding down `siren_winds_down`
- **The pump**: engaged `pump_engaged`, working, looped `pump_working_loop`, disengaged `pump_disengaged`
- **The hydrant**: opened `hydrant_opened`, flowing, looped `hydrant_flowing_loop`, closed `hydrant_closed`
- **The nozzle**: opened `nozzle_opened`, a straight stream, looped `nozzle_straight_stream_loop`, shut `nozzle_shut`
- **The extinguisher**: pin pulled `extinguisher_pin_pulled`, spraying, looped `extinguisher_spraying_loop`, lever released `extinguisher_lever_released`, running empty `extinguisher_runs_empty`
- **The rescue saw**: starting `saw_starts`, running, looped `saw_running_loop`, stopping `saw_stops`
- **The air set**: turned on `air_turned_on`, breathing at work, looped `mask_breathing_at_work_loop`, turned off `air_turned_off`
- **The low air bell**: starting `low_air_bell_starts`, ringing, looped `low_air_bell_loop`, running out `low_air_bell_runs_out`
- **The motion alarm**: armed `motion_alarm_armed`, full alarm, looped `motion_alarm_full_loop`, reset `motion_alarm_reset`
- **The radio**: keyed `radio_keyed`, open channel, looped `radio_open_channel_loop`, released `radio_released`
- **The aerial ladder**: starting `aerial_ladder_starts`, rising, looped `aerial_ladder_rising_loop`, locking `aerial_ladder_locks`
- **The smoke alarm**: going off `smoke_alarm_goes_off`, three beeps and a gap, looped `smoke_alarm_sounding_loop`, silenced `smoke_alarm_silenced`, the low battery chirp `smoke_alarm_low_battery_chirp`
- **The smoke fan**: starting `smoke_fan_starts`, running, looped `smoke_fan_running_loop`, stopping `smoke_fan_stops`

**Crossfade them.** Every start file fades out at its end, so do not wait for it to finish: start the loop a third to half a second before the start file ends and crossfade the two. Hold the loop for as long as the state lasts, then crossfade into the stop the same way. The two bells, the saw and the siren reach the speed or pitch of their loop before the start file ends, so the join is level. Two need no crossfade: the smoke alarm's beeps and the motion alarm's are already spaced, so just start the loop when the start file is done.

The nozzle is the clearest case: `nozzle_opened`, then crossfade between `nozzle_straight_stream_loop`, `nozzle_narrow_fog_loop` and `nozzle_wide_fog_loop` as the player turns the pattern, with one of the three `water_on_` loops where the stream lands, then `nozzle_shut`. The pump works the same way: `pump_engaged`, then `pump_idling_loop`, `pump_working_loop` or `pump_at_full_pressure_loop`, then `pump_disengaged`. The motion alarm gives three warnings before its loop. Any two states of one system differ by at least 9% in brightness or 18% in length (length counts here because a start and a stop play once, at the length they ship), and every loop flag is read out of the rendered file. `station_bell_starts` with `station_bell_ringing_loop`; `pump_disengaged` with `pump_working_loop`; `extinguisher_lever_released` with `extinguisher_spraying_loop`; `low_air_bell_starts` with `low_air_bell_loop`; `smoke_alarm_goes_off` with `smoke_alarm_sounding_loop`; `smoke_alarm_silenced` with `smoke_alarm_sounding_loop`; `smoke_alarm_low_battery_chirp` with `smoke_alarm_sounding_loop`; `smoke_fan_starts` with `smoke_fan_running_loop`: these pairs sit close in brightness and are told apart by length, so crossfade from one to the other.

## What the place loops carry

Each place loop is eight seconds, so anything in it comes round again. So that you do not double a cue of your own:

- `engine_bay_at_night_bed_loop`: still air, a low electric hum, five drips and six ticks of cooling metal.
- `smoke_filled_hallway_bed_loop`: a low rumble, fire behind the walls and five creaks.
- `inside_a_burning_house_bed_loop`: the roar, the crackle and seven knocks of shifting timber.
- `roof_over_the_fire_bed_loop`: wind with six gusts in it, and the fire under the roof.
- `street_outside_the_fire_bed_loop`: the engine idling up the road, water landing and a little crackle.
- `after_the_fire_bed_loop`: 46 drips, a little steam and four creaks of wet timber.

## What some other files carry

These hold more than their name says, for the same reason:

- `mission_starts`: one station tone, the gong, boots on concrete and the engine pulling away.
- `engine_responding_far_off`, `engine_responding_nearer`, `engine_responding_passing`: the engine with its siren on. If you want the engine alone, use `engine_driving_loop`.
- `air_turned_on`: the valve and the set filling, two quick strikes of the low air bell, and the first breath.
- `person_found`: a brass fitting struck, coat cloth and one short breath of air. `all_clear`: air let go, then the fitting, then a little water running off.
- `mission_failed`: a heavy fall, about two seconds of air escaping and a steel bar dropped.
- `shift_ends`: a coat coming off, a locker and one strike of the gong.
- `door_forced_open`: the frame splitting and the door swinging into the wall behind it.
- `backdraft_blows`: the blast, the fire after it, and glass and debris coming down.
- `roof_vent_cut_open`: a short run of the saw, the cut piece dropping, and the fire finding the hole.
- `person_lifted` and `person_dragged_clear_01`, `person_dragged_clear_02`: boots and coat cloth as well.

## Nobody speaks, and nothing here is a tune

There is no speech, no shouting, no coughing and no radio chatter in the pack: the radio is a key, an open channel and a release, so the words are yours. The breathing is air through a valve and an exhaust flap inside a rubber mask. It is synthesised, it never carries a voice, and the player hears it from inside the mask. The struck sounds are one or two notes each, or a few quick ticks, and never a melody. So the pack sits under your own voice acting and your own music.

## If you also own our other packs

We compared 57 pairs of files with eight of our other packs, picking files that do the same job in both. Every pair below differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Haulage (trucks and heavy machines)**, 13 comparisons: a diesel starting, a diesel idling, a diesel driving, a diesel shutting down, a cab door opened, a cab door shut, air brakes, an air horn, a powered arm rising, a powered arm starting, a powered arm stopping, a cutting tool running and a tool put down.
- **Longhaul (survival and camp)**, 9 comparisons: an axe into timber, a small fire, a steady fire, a big fire, water on a fire, a fire going out, a fire catching more, embers moved and heavy timber falling.
- **Upheaval (natural disasters)**, 7 comparisons: a warning siren, a window bursting, a window cracking, a roof coming apart, a beam breaking, masonry falling and water meeting heat.
- **Sixfold (elemental magic)**, 3 comparisons: fire striking, fire burning on and fire let go.
- **Precinct (police patrol and station)**, 14 comparisons: a siren starting, a siren wailing, a siren stopping, a vehicle door opened, a vehicle door shut, a vehicle horn, a door kicked, a door giving way, a steel door struck, a radio keyed, a radio channel open, a radio released, a locker opened and a locker shut.
- **Hullward (a space suit)**, 5 comparisons: a helmet or mask put on, a helmet or mask taken off, breathing on a regulator, air refilled and something levered open.
- **Portcullis (dungeon mechanisms)**, 3 comparisons: a padlock coming off, an iron door moving and a rope let out.
- **Footfall (footsteps)**, 3 comparisons: a heavy step on stone, a heavy step on metal and a heavy step on wood.

That is 57 comparisons over 51 different sounds of this pack. It is not a comparison with everything we sell: other packs of ours have engines, fires and doors that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs, and no file in this pack carries the samples of any of them. Upheaval, Sixfold and Portcullis are sold inside our Sound Library (https://csaf.itch.io/sound-library); the others have pages of their own on https://csaf.itch.io/

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. No file sits 5 dB or more under the target; the quietest is `helmet_visor_dropped`, 4.3 dB under. The inner 80% of the pack sits inside **1.41 dB**.

**Anti repetition.** 60 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. One boot file or one rung file is one single step, so your walk cycle sets the pace.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and these twelve files lose the most there: `roof_comes_down`, `bay_door_meets_the_floor`, `engine_idling_loop`, `boots_on_charred_timber_01`, `boots_on_charred_timber_03`, `burning_beam_falls`, `engine_shuts_down`, `cab_door_shut`, `pump_idling_loop`, `power_cut_off`, `pump_engaged`, `boots_on_charred_timber_02`. Where one of them has to carry a moment on a phone, layer something brighter over it (a chip of timber, a spray of embers) or pick another file.

**Rooms.** The room is part of each file, so this is where every one shot sounds:

- **The station:** a big engine bay, except call slip prints (a very small room).
- **The engine and the pump:** a street, except cab door opened, cab door shut, engine starts, engine shuts down (a big engine bay); engine responding far off, engine responding nearer, engine responding passing (their own air, by distance).
- **Hose and nozzle:** a street, except nozzle opened, nozzle shut, water hits the fire, steam rolls back, bucket thrown, extinguisher pin pulled, extinguisher lever released, extinguisher runs empty (the hallway of a house); hose dragged up stairs (a concrete stairwell).
- **Breaking in:** the hallway of a house, except axe on steel door, halligan on steel door, pike pole on steel door (a concrete stairwell); padlock cut, saw cord pulled, saw starts, saw stops (a street).
- **On air:** inside the mask, except motion alarm armed, motion alarm first warning, motion alarm second warning, motion alarm third warning, motion alarm reset (the hallway of a house); air cylinder swapped (a street).
- **Ladders and ropes:** a street.
- **The fireground:** the hallway of a house, except window blows out, roof comes down, roof vent cut open (a street).
- **Boots and the crew:** the hallway of a house, except stretcher unfolded, stretcher wheeled away, tool set down (a street); boots on steel steps (a concrete stairwell).
- **Menus and game feel:** a very small room, except first alarm struck, second alarm struck, third alarm struck, mission starts, all clear, rank gained, saved at the station, shift ends (a big engine bay); person found (the hallway of a house); mission failed (a street).

The stairwell and the engine bay ring on the longest. The mask adds only the few centimetres of air inside it, so those files sit close to the player. The loops carry a light version of the same room as the sounds around them.

**Engines.** **Godot 4**: import the `wav` folder for the 37 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 37 `_loop` files in `audio/bgs` and the rest in `audio/se`. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. The steel bar, the doors, timber, brick, the cast iron hydrant, brass couplings and the ladder are struck bodies modelled from their modes. The diesel and the saw are one train of firing strokes shaking the metal around them. Water is noise whose top edge follows the nozzle pattern. Fire is a low roar with a crackle that thins out as the roar grows. The loops are built as circles, so each wraps as its own steady state. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The picture on the cover was painted by an AI image model; its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. They are not tested or approved as a real alarm or training signal, so do not rely on them as one. No real fire service, maker or game is imitated or named.
- Not in the pack: sprinklers, a building's own fire bells, an electronic siren and a helicopter. There is one household smoke alarm.
- There is one siren, one air horn and three fire loops. If sirens or fires are your whole subject, buy a pack that goes deep on them and use this one for the crew's work.
- There are no voices and no melodies. The orders, the radio calls and the theme are yours to record.
- The measurements in `pack_proof.json` (2649 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the entry grid, ladders and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Turnout: Firefighting Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Turnout by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
