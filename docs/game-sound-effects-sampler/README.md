# Game Sound Effects Sampler: 350 Free Sounds from 175 Packs — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Game Sound Effects Sampler: 350 Free Sounds from 175 Packs  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Docs published:** 2026-12-05


---

# Game Sound Effects Sampler: 350 Free Sounds from 175 Packs

**350 free game sound effects, two from each of the 175 packs in the CSAF Sound Library. Every file is the same file
as the one in the paid pack it comes from, byte for byte.**

**Licence, in one line:** free to use in commercial games and any other finished production, no credit required, as many
projects as you like; the one thing you may not do is redistribute the sounds as sounds. Full terms: `LICENSE.txt`.

**Credit line, if you want one (optional):** Sound effects: "Game Sound Effects Sampler: 350 Free Sounds from 175 Packs" by Core Systems Asset Factory.
Short form: SFX: CSAF Sound Sampler by Core Systems Asset Factory

---

## What this is

A free sampler of the **CSAF Sound Library** (https://csaf.itch.io/sound-library): one page holding every CSAF sound effects pack, 175
packs and 23,246 sounds in one download, and every new pack joins it on launch day. This download gives you
350 of those sounds (0.3% to 2% of each pack) so you can drop them into your game and hear what each pack
sounds like before you buy anything.

Nothing is watermarked, shortened or lowered in quality. `sampler_proof.json` lists every file with its sha256, the pack
it came from and the free demo file it matches.

## How the two sounds per pack were chosen

By a rule, not by taste, so nobody picked the most impressive file:

1. **The first** is the one sound the Sound Library's own free demo already gives away for that pack: the one-shot of 0.25
   to 4 seconds whose brightness (spectral centroid) is nearest that pack's middle. A typical sound of the pack.
2. **The second** comes from that pack's own demo cut, the small free subset made for its page: the one-shot of 0.25 to 4 seconds whose brightness is furthest from
   the first one. So the two show the pack's range rather than two of the same thing. One pack (Blip — Dialogue Voices for Text-Advance) has no one-shot that long in its own demo cut, so its second sound is the most contrasting one-shot of up to 4 seconds there.

Both are one-shots, so nothing in this download loops. The Library holds 2,080 seamless loops (ambience
beds, machines, weather) with sample-accurate loop points; none of them are in this sampler.

## Folders and formats

```
wav/<folder>/<pack>/<sound>.wav    the master file (16-bit PCM)
ogg/<folder>/<pack>/<sound>.ogg    the same sound as Ogg Vorbis
pack.json                          every sound: its pack, its folder, its length and brightness
pack_proof.json                    the signal gate's measurement of every .wav in this folder
sampler_proof.json                 where each file came from, with sha256 digests
MANIFEST.md                        every file in one table
LICENSE.txt                        the licence, with the credit line
```

The 13 folders are the Sound Library's own, with the same pack names, so if you later take the Library
every sound you wired up is under the same folder and pack name there. Sample rates in this download: 22.05 kHz, 32 kHz, 44.1 kHz.

**Godot 4:** copy the `ogg` folder (or `wav`) anywhere under `res://` and import it with the default settings; every file
becomes a stream for an `AudioStreamPlayer` and Loop stays off. **Any other engine or tool:** every `.wav` is plain 16-bit
PCM and every `.ogg` is standard Ogg Vorbis, the two formats Unity, GameMaker, RPG Maker MZ (its `audio/se/` folder takes
`.ogg`) and web audio all read.

## Measured, not judged

Nobody at CSAF can tell you these sound good; what we can tell you is what was measured. The signal gate re-measured every
.wav in this folder: 3158 checks passed, 0 failed (no clipping, no silence, no abrupt starts or ends,
lengths in range). The middle 80% of the 350 files sit inside **1.09 dB** of each other in loudness, so
sounds from different packs sit at about the same level in your mix.

## Every pack, by folder

### Dialogue, character voices and text sounds

Folder `dialogue-and-text/`: 13 packs, 26 sounds here, 2,061 in the Library.

- **Babble 01 — Syllabic Dialogue Voices**: `bram_cue_close` (0.60 s), `bram_cue_hmm` (0.66 s). 650 sounds in the full pack.
- **Balloon: 120 Emote Sound Effects**: `balloon_02_question_anime_01` (0.47 s), `balloon_04_heart_cozy_01` (0.37 s). 120 sounds in the full pack.
- **Blip 02 — Dialogue Voices, a Second Cast**: `sage_question` (0.31 s), `giant_advance` (0.40 s). 104 sounds in the full pack.
- **Blip 03 — Dialogue Voices, a Third Cast**: `announcer_loud` (0.29 s), `cat_advance` (0.28 s). 104 sounds in the full pack.
- **Blip 04: Dialogue Voices, a Village Cast**: `innkeeper_soft` (0.26 s), `mail_question` (0.31 s). 104 sounds in the full pack.
- **Haunt: Horror Dialogue Voices**: `nurse_loud` (0.37 s), `shadow_blip_01` (0.39 s). 104 sounds in the full pack.
- **Lair: Talking Monster Dialogue Voices**: `lich_blip_01` (0.39 s), `troll_blip_01` (0.39 s). 104 sounds in the full pack.
- **Orbit: Starship Crew Dialogue Voices**: `clone_question` (0.44 s), `admiral_blip_01` (0.27 s). 104 sounds in the full pack.
- **Blip — Dialogue Voices for Text-Advance**: `spirit_advance` (0.27 s), `automaton_loud` (0.05 s). 104 sounds in the full pack.
- **Fight: Combat Effort Voices for Ten Characters**: `pip_death_02` (1.46 s), `snik_attack_heavy_01` (0.44 s). 120 sounds in the full pack.
- **Move: Movement Effort Voices for Ten Characters**: `seraphine_land_02` (0.52 s), `snik_lift_01` (0.31 s). 140 sounds in the full pack.
- **React: Reaction Voices for Ten Characters**: `unit_yawn_02` (1.16 s), `wren_shiver_01` (0.51 s). 160 sounds in the full pack.
- **Typeset — Typewriter and Handwriting Text Sounds**: `pencil_error` (0.48 s), `terminal_page` (0.38 s). 143 sounds in the full pack.

### RPG Maker MZ drop-in replacements

Folder `rpg-maker-mz-drop-ins/`: 5 packs, 10 sounds here, 791 in the Library.

- **Overdub II: RPG Maker MZ Default Event Sounds and Background Loops**: `se/Open5` (1.16 s), `se/Knock` (0.35 s). 237 sounds in the full pack.
- **Overdub: RPG Maker MZ Default Sound Replacement**: `Gun2` (0.90 s), `Buzzer1` (0.51 s). 137 sounds in the full pack.
- **Overdub 8-Bit: RPG Maker MZ and MV Default Sound Replacement**: `Up3` (1.30 s), `Buzzer1` (0.40 s). 139 sounds in the full pack.
- **Overdub Horror: RPG Maker MZ and MV Default Sound Replacement**: `Blow2` (0.98 s), `Buzzer1` (0.60 s). 139 sounds in the full pack.
- **Overdub Sci-Fi: RPG Maker MZ and MV Default Sound Replacement**: `Darkness2` (0.83 s), `Buzzer1` (0.40 s). 139 sounds in the full pack.

### Fantasy, magic, combat and creatures

Folder `fantasy-and-combat/`: 21 packs, 42 sounds here, 2,802 in the Library.

- **Akatsuki — Anime / JRPG Sound Suite**: `summon_glyph` (1.79 s), `shishi_odoshi` (1.32 s). 112 sounds in the full pack.
- **Alembic — The Alchemist's Workbench**: `stopper_in_01` (1.16 s), `reaction_success_01` (1.24 s). 114 sounds in the full pack.
- **Brass and Pressure: Steampunk Combat Sound Effects**: `soldier_alert` (1.07 s), `soldier_hit_01` (0.92 s). 129 sounds in the full pack.
- **Cartridge: 133 16-bit RPG World Sounds and BGS Loops**: `gate_locked` (0.81 s), `door_wood_close` (0.57 s). 133 sounds in the full pack.
- **Creature Vocal Forge: Monster Voice Sets**: `slime_split` (0.91 s), `golem_alert_01` (0.70 s). 120 sounds in the full pack.
- **Cryptlight III: PSX Armour and Footfall Sound Effects**: `ladder_climb_chain_02` (2.09 s), `shield_raise_01` (0.46 s). 219 sounds in the full pack.
- **Cryptlight I: PSX Dungeon and Keep Sound Effects**: `portcullis_winch_start` (0.91 s), `coin_pickup_01` (0.42 s). 118 sounds in the full pack.
- **Cryptlight II: PSX Spells and Relics Sound Effects**: `holy_grand_impact_01` (1.46 s), `relic_bone_pickup_01` (0.42 s). 120 sounds in the full pack.
- **Dewglade: Fairy Glade Sound Effects**: `fairyring_enter` (0.58 s), `step_moss_walk_01` (0.31 s). 115 sounds in the full pack.
- **Shardlight: Crystal Cavern Sound Effects**: `harvest_pillar` (2.67 s), `geode_tap_01` (0.37 s). 115 sounds in the full pack.
- **Sporewood: Mushroom and Fungal World Sound Effects**: `myconid_brute_alert` (0.46 s), `puffball_burst_small` (0.51 s). 124 sounds in the full pack.
- **Aether: Superhero Energy and Mind Power Sound Effects**: `blast_charge_t4` (1.02 s), `shrink_little` (0.62 s). 114 sounds in the full pack.
- **Bedrock: Superhero Strength and Impact Sound Effects**: `ground_pound_low` (0.87 s), `bullet_ricochet_01` (0.31 s). 112 sounds in the full pack.
- **Updraft: Superhero Flight and Speed Sound Effects**: `speed_burst_one` (0.77 s), `land_low` (0.87 s). 108 sounds in the full pack.
- **Portcullis — Dungeon Mechanisms: Doors, Chests, Levers, Traps**: `door_oak_locked_03` (0.68 s), `portcullis_slam` (2.05 s). 123 sounds in the full pack.
- **Giants: Dinosaur Voices and Sound Effects**: `ankylosaur_attack_02` (0.76 s), `sauropod_hurt_01` (0.47 s). 106 sounds in the full pack.
- **Hunters and Herds: Dinosaur Voices and Sound Effects**: `twincrest_attack_01` (0.50 s), `crestedduck_crest_horn` (3.50 s). 103 sounds in the full pack.
- **Sky and Sea: Prehistoric Reptile Voices and Sound Effects**: `fishlizard_attack_01` (0.49 s), `sealizard_alert_01` (1.07 s). 105 sounds in the full pack.
- **Sixfold — Elemental Casting Chains**: `aether_impact_heavy` (1.70 s), `terra_impact_01` (0.74 s). 108 sounds in the full pack.
- **Steel and Bone — Medieval Combat Impacts**: `sword_on_leather_01` (0.53 s), `fist_on_plate_01` (0.50 s). 144 sounds in the full pack.
- **Whelp to Elder: Monster Voices at Three Sizes**: `treant_whelp_attack_01` (0.48 s), `serpent_elder_alert_01` (1.31 s). 360 sounds in the full pack.

### Cultures, eras and settings

Folder `cultures-and-eras/`: 22 packs, 44 sounds here, 2,703 in the Library.

- **Duat: Ancient Egypt Sound Effects**: `ui_confirm` (0.70 s), `sun_disc_release` (1.50 s). 137 sounds in the full pack.
- **Escapement — Clockwork, Brass and the Machine Room**: `anvil_strike` (2.00 s), `spring_release_01` (0.70 s). 109 sounds in the full pack.
- **Hellas Gods: Thunderbolt, Sea, Underworld, Temple and Divine Power Sound Effects**: `blessing_glow_02` (1.50 s), `wrath_spark` (1.59 s). 107 sounds in the full pack.
- **Hellas Heroes: Bronze Age Sword, Spear, Shield, Chariot and Arena Sound Effects**: `javelin_throw_01` (0.66 s), `arena_gate_01` (2.80 s). 112 sounds in the full pack.
- **Hellas Labyrinth: Minotaur, Gorgon, Hydra, Harpy and Maze Trap Sound Effects**: `minotaur_stomp_02` (0.61 s), `rage_snort` (0.47 s). 111 sounds in the full pack.
- **Jianghu — Wuxia and Xianxia Sound Suite**: `ui_cursor_03` (0.58 s), `palm_strike_01` (0.72 s). 133 sounds in the full pack.
- **Leshy Village Rites: Slavic Folk Horror Log Village, Charm, Ward, Bathhouse and Storm Bell Sound Effects**: `shutter_bang_01` (0.53 s), `knock_door_knuckle_01` (1.16 s). 106 sounds in the full pack.
- **Leshy Forest Spirits: Forest Master, Water Maiden, Bog Light and Old Forest Sound Effects**: `bark_split_01` (0.86 s), `bog_bubble_01` (0.65 s). 105 sounds in the full pack.
- **Leshy Unclean Dead: Upyr, Strzyga, Noon Wraith, Drowned and Churchyard Sound Effects**: `bone_rattle_01` (1.02 s), `coffin_knock_01` (0.81 s). 105 sounds in the full pack.
- **Dome: Observatory and Orrery Sound Effects**: `machine_wind_02` (2.38 s), `chart_unroll_01` (1.04 s). 113 sounds in the full pack.
- **Great Clock: Clock Tower Sound Effects**: `escapement_beat_3` (2.07 s), `quarter_1` (2.98 s). 107 sounds in the full pack.
- **Lamp Room: Lighthouse Sound Effects**: `brake_off_02` (0.34 s), `lamp_valve_open` (1.18 s). 118 sounds in the full pack.
- **Sengoku: Shinobi and Samurai Sound Effects**: `clash_katana_02` (1.18 s), `katana_draw_quick` (0.77 s). 106 sounds in the full pack.
- **Sixgun — The Western Frontier**: `revolver_fan_burst` (1.17 s), `rifle_distance_distant` (2.23 s). 145 sounds in the full pack.
- **Skald: Norse and Viking Sound Effects**: `ui_tab_switch` (0.30 s), `kenaz_fire_fizzle` (0.60 s). 125 sounds in the full pack.
- **The Auspicious Beasts: Spirit Beast Voices and Sound Effects**: `jade_rabbit_sovereign_attack_01` (0.42 s), `jade_rabbit_grown_moon_pestle` (1.03 s). 210 sounds in the full pack.
- **Demon Beasts and the Beast Bond: Spirit Beast Voices and Sound Effects**: `nian_hatchling_alert_02` (0.87 s), `giant_centipede_grown_swarm_legs` (0.68 s). 170 sounds in the full pack.
- **The Four Symbols: Spirit Beast Voices and Sound Effects**: `azure_dragon_hatchling_attack_01` (0.42 s), `black_tortoise_grown_shell_slam` (2.40 s). 150 sounds in the full pack.
- **Sunstone Jungle Road: Jaguar, Canoe, Rope Bridge and Rainforest Sound Effects**: `bee_hive_settle_02` (2.26 s), `jaguar_growl_01` (1.19 s). 109 sounds in the full pack.
- **Sunstone Temple: Stone Doors, Copal Fire, Obsidian Mirror and Pyramid Sound Effects**: `brazier_flare_02` (1.10 s), `stone_door_unseal_01` (1.98 s). 103 sounds in the full pack.
- **Sunstone Flower War: Obsidian Club, Spear Thrower, Conch and War Drum Sound Effects**: `shield_drop_01` (0.70 s), `war_drum_muster` (3.34 s). 105 sounds in the full pack.
- **Trail, Ranch and Fort: Western Sound Effects**: `rocker_stop` (2.70 s), `cannon_distance_distant` (3.69 s). 117 sounds in the full pack.

### Sci-fi, machines and industry

Folder `sci-fi-and-machines/`: 13 packs, 26 sounds here, 1,563 in the Library.

- **Exclusion — The Irradiated Zone**: `kick_hits_fence` (1.14 s), `pipe_hits_drum` (1.90 s). 103 sounds in the full pack.
- **Exclusion II Anomalies: Anomaly Field, Detector and Artifact Sound Effects**: `bolt_taken_02` (0.67 s), `gravity_edge_01` (1.58 s). 103 sounds in the full pack.
- **Exclusion II Emission: Emission Storm, Siren and Shelter Sound Effects**: `siren_motor_stall_01` (2.50 s), `emission_first_warning_01` (2.91 s). 102 sounds in the full pack.
- **Exclusion II Haul: Scavenging, Container and Loot Sound Effects**: `rummage_car_boot_02` (0.95 s), `ammo_can_close_01` (0.56 s). 103 sounds in the full pack.
- **Farside: Space Travel Sound Effects**: `jump_gate_jump` (3.11 s), `jump_drive_spool` (2.71 s). 121 sounds in the full pack.
- **Haulage: Vehicles, Motors and Machines Under Load**: `bike_fail` (1.35 s), `tyre_skid_01` (1.49 s). 150 sounds in the full pack.
- **Hullward II: PSX Hardsuit and Tools Sound Effects**: `thruster_burst_03` (0.58 s), `suit_seal` (1.64 s). 202 sounds in the full pack.
- **Hullward I: PSX Station and Airlocks Sound Effects**: `pipe_knock_02` (0.68 s), `power_down` (3.13 s). 111 sounds in the full pack.
- **Hullward III: PSX Terminals and Signals Sound Effects**: `screen_flicker_01` (0.92 s), `terminal_boot` (2.77 s). 106 sounds in the full pack.
- **Iron Road — The Steam Railway**: `compartment_door_open` (0.63 s), `whistle_from_compartment` (1.13 s). 109 sounds in the full pack.
- **Pithead — The Working Mine**: `cart_derail` (2.59 s), `cart_push` (1.93 s). 108 sounds in the full pack.
- **Servo: Robots and Mechs Sound Effects**: `ui_select_01` (0.26 s), `stride_t5_01` (1.73 s). 106 sounds in the full pack.
- **Ship Systems: Sci-Fi Interface and Machinery**: `scan_sweep_01` (1.38 s), `airlock_close` (1.55 s). 139 sounds in the full pack.

### Ships, sea and water

Folder `sea-and-water/`: 5 packs, 10 sounds here, 655 in the Library.

- **Leeward 02 — The Sea Fight**: `body_falls_on_deck_01` (0.89 s), `round_shot_strike_across` (1.51 s). 124 sounds in the full pack.
- **Leeward — Ships, Sea and Harbour**: `chain_link_01` (0.34 s), `hull_groan_01` (1.96 s). 165 sounds in the full pack.
- **Slackwater — Fishing: Cast, Bite, Fight and the Water You Fish**: `struggle_3_01` (1.86 s), `nibble_pier_01` (1.54 s). 129 sounds in the full pack.
- **Sounding: Underwater and Deep Sea Sound Effects**: `chain_drag_03` (2.40 s), `hatch_seal_01` (1.64 s). 102 sounds in the full pack.
- **Wade — Liquid, Wet and Submerged Movement**: `enter_dive_02` (0.94 s), `ui_submerge_whoosh_01` (0.56 s). 135 sounds in the full pack.

### Horror and the uncanny

Folder `horror/`: 6 packs, 12 sounds here, 671 in the Library.

- **Backward — Reversed, Wrong and Uncanny Cues**: `wrong_confirm_03` (0.66 s), `glitch_crush_01` (0.28 s). 141 sounds in the full pack.
- **Dread: Horror Atmospheres and Stingers**: `scare_t4_01` (2.35 s), `knock_once_01` (0.72 s). 101 sounds in the full pack.
- **Nocturne Castle: Gothic Castle Door, Crypt, Candle and Storm Sound Effects**: `crypt_gate_swing_01` (2.30 s), `coffin_knock_01` (1.26 s). 108 sounds in the full pack.
- **Nocturne Hunter: Vampire Hunter Weapon, Relic and Ward Sound Effects**: `hand_bell_ring_02` (2.03 s), `bolt_wood_ash_01` (0.51 s). 107 sounds in the full pack.
- **Nocturne Thirst: Vampire Creature Sound Effects**: `summon_familiars_02` (1.86 s), `heartbeat_resting` (3.40 s). 102 sounds in the full pack.
- **Undertow: Fishing Horror Sound Effects**: `finder_return_small` (0.34 s), `reveal_abyssal_01` (3.16 s). 112 sounds in the full pack.

### Place beds, weather and disasters

Folder `places-and-weather/`: 4 packs, 8 sounds here, 413 in the Library.

- **Concrete — Urban and Liminal Place Beds**: `laundromat_buzzer_end` (1.30 s), `waiting_room_magazine_page` (0.35 s). 103 sounds in the full pack.
- **Dwell — Long-Form Place Beds**: `cavern_echo_drip` (0.99 s), `crypt_stone_settle` (1.40 s). 102 sounds in the full pack.
- **Squall — Weather Systems, Layered and Rampable**: `sandstorm_gust_dry` (2.80 s), `rain_passing` (3.19 s). 104 sounds in the full pack.
- **Upheaval — Natural Disasters, Layered and Rampable**: `meteor_impact_near` (1.42 s), `quake_warning` (3.13 s). 104 sounds in the full pack.

### Footsteps, movement and breakables

Folder `movement-and-foley/`: 7 packs, 14 sounds here, 1,835 in the Library.

- **Clamber: Climbing Sound Effects**: `climb_woodladder_slip_light_03` (1.00 s), `climb_rope_down_medium_01` (0.66 s). 660 sounds in the full pack.
- **Glider and Wingsuit Sound Effects**: `stall_cape_02` (0.83 s), `flare_land_glider_01` (0.85 s). 106 sounds in the full pack.
- **Grappling Hook Sound Effects**: `hook_detach_01` (0.54 s), `pull_crate_01` (1.64 s). 110 sounds in the full pack.
- **Zipline, Rope Swing and Rappel Sound Effects**: `rappel_brake_01` (0.47 s), `zip_cable_twang_01` (1.70 s). 109 sounds in the full pack.
- **Footfall — Footstep Matrix: 12 Surfaces x 4 Gaits x 3 Weights**: `step_snow_land_light_03` (0.64 s), `step_wood_walk_heavy_01` (0.31 s). 588 sounds in the full pack.
- **Harness — The Body Layer: Cloth, Armour and Gear Movement**: `move_cloth_fall` (1.73 s), `step_mail_run_01` (0.29 s). 152 sounds in the full pack.
- **Shatterworks: Breakables by Material and Break Stage**: `pot_break_light_02` (0.39 s), `pot_stress` (0.79 s). 110 sounds in the full pack.

### Game genre kits

Folder `game-genre-kits/`: 67 packs, 134 sounds here, 8,088 in the Library.

- **Barrage: Shmup and Bullet Hell Sound Effects**: `enemy_missile_02` (0.56 s), `powerup_level_1` (0.29 s). 138 sounds in the full pack.
- **Big Top Circus: Circus Act and Big Top Sound Effects**: `slide_whistle_up_01` (1.01 s), `drumroll_short` (0.85 s). 121 sounds in the full pack.
- **Big Top Midway: Carnival Booth Game and Stand Sound Effects**: `duck_pond_pick_01` (0.71 s), `fryer_drop` (1.33 s). 107 sounds in the full pack.
- **Big Top Rides: Amusement Park Ride Sound Effects**: `track_slow` (1.66 s), `ride_carousel_running_01` (3.20 s). 105 sounds in the full pack.
- **Casebook: Detective and Investigation Sound Effects**: `deduction_locked_in` (1.19 s), `evidence_stain_found` (0.89 s). 124 sounds in the full pack.
- **Chokepoint — Tower Defense Lane Command**: `upgrade_t2_03` (0.28 s), `breach_t5_02` (1.48 s). 132 sounds in the full pack.
- **Descent: The Roguelike Run and Meta Loop**: `rarity_t2_02` (1.04 s), `threat_t5_01` (2.30 s). 119 sounds in the full pack.
- **Payroll: Staff and Contracts Sound Effects for Management Sims**: `reassign` (0.46 s), `clock_in_01` (0.50 s). 119 sounds in the full pack.
- **Ticker: Reports and Market Sound Effects for Management Sims**: `wire_in_02` (0.87 s), `price_up_t1` (0.31 s). 120 sounds in the full pack.
- **Zoning: City Builder Sound Effects for Zoning, Utilities and Permits**: `develop_com_l3` (1.62 s), `permit_request` (0.45 s). 118 sounds in the full pack.
- **Grindline: 149 Skateboard Sound Effects**: `land_curb` (0.30 s), `land_clean_01` (0.31 s). 149 sounds in the full pack.
- **Haymaker: Fighting Game Sound Effects**: `throw_whiff` (0.28 s), `hitstop_critical` (0.32 s). 134 sounds in the full pack.
- **Home Crowd Basketball: Court, Rim and Shot Clock Sound Effects**: `chest_pass_03` (0.95 s), `arena_hum` (2.15 s). 113 sounds in the full pack.
- **Home Crowd Football: Snap, Pads and Stadium Sound Effects**: `tackle_wrap_02` (0.45 s), `hit_pads_light_01` (0.48 s). 110 sounds in the full pack.
- **Home Crowd Soccer: Pitch, Goal Frame and Stands Sound Effects**: `keeper_dive_01` (0.95 s), `header_glance` (0.25 s). 121 sounds in the full pack.
- **Horde Arsenal: Auto Weapon and Evolution Sound Effects for Survivors Like Games**: `barrier_absorb_01` (0.59 s), `power_lv1` (0.33 s). 108 sounds in the full pack.
- **Horde Loot: Gem, Chest, Coin, Card and Level Up Sound Effects for Survivors Like Games**: `upgrade_buy_03` (0.49 s), `chest_spin_land_01` (0.37 s). 106 sounds in the full pack.
- **Horde Swarm: Survivors Like Enemy Hits, Deaths, Bosses and the Horde Closing In**: `enemy_spawn_03` (0.51 s), `swarm_few` (1.75 s). 112 sounds in the full pack.
- **Kickoff: Ball Sports Sound Effects**: `aww_02` (1.98 s), `whistle_long_01` (1.43 s). 103 sounds in the full pack.
- **Longhaul — Survival, Gathering and the Camp at Night**: `pot_on_coals_02` (0.75 s), `whetstone_sharpen_01` (1.44 s). 103 sounds in the full pack.
- **Lucky Draw: 150 Scratch, Prize Wheel, Lottery and Bingo SFX**: `card_pick_up_01` (0.36 s), `symbol_match_1` (0.43 s). 150 sounds in the full pack.
- **Baseball: Diamond Sound Effects**: `catcher_mask_off_02` (0.53 s), `swing_check` (0.28 s). 122 sounds in the full pack.
- **Ice Hockey: Rink Sound Effects**: `board_battle_01` (1.58 s), `check_light` (0.40 s). 127 sounds in the full pack.
- **Volleyball: Court and Beach Sound Effects**: `kneepad_slide_01` (0.76 s), `serve_underhand` (0.25 s). 118 sounds in the full pack.
- **Backbeat: Rhythm Game Sound Effects**: `deep_good` (0.41 s), `clap_hold_break` (0.62 s). 131 sounds in the full pack.
- **Sandglass: Time Control Sound Effects**: `stop_arcane_enter_01` (1.56 s), `stop_tape_refused` (0.60 s). 135 sounds in the full pack.
- **Pit Lane: Racing Sound Effects**: `rally_passby_2` (2.90 s), `v8_start` (1.85 s). 110 sounds in the full pack.
- **Claw Crane: Claw Machine Sound Effects**: `grab_boxed_hold_01` (0.39 s), `drop_start` (0.71 s). 104 sounds in the full pack.
- **Coin Pusher: Medal and Coin Pusher Sound Effects**: `bonus_hole_drop_01` (0.31 s), `hopper_start` (1.27 s). 105 sounds in the full pack.
- **Ticket Alley: Redemption Arcade Sound Effects**: `mallet_whiff_01` (0.31 s), `mole_hit_foam_head_01` (0.27 s). 108 sounds in the full pack.
- **Cast Iron: Mechanical One Armed Bandit Sound Effects**: `reel_catch_01` (0.44 s), `lever_pull_01` (0.83 s). 103 sounds in the full pack.
- **Three Stop: Pachislot Sound Effects**: `near_miss_02` (0.42 s), `coin_insert_01` (0.36 s). 103 sounds in the full pack.
- **Video Reels: Video Slot Sound Effects with Feature Games**: `bill_feed` (0.97 s), `lockin_land_01` (0.25 s). 114 sounds in the full pack.
- **Reelhouse: Slot Machine Sound Effects**: `scatter_land_01` (0.97 s), `reel_start_01` (0.41 s). 126 sounds in the full pack.
- **The Dice: Craps and Dice Table Sound Effects**: `chips_pay_1` (0.59 s), `stick_rake_01` (0.65 s). 117 sounds in the full pack.
- **The Felt: Casino Chips and Dealer Sound Effects**: `toke_drop_01` (0.32 s), `payout_run_1` (0.36 s). 105 sounds in the full pack.
- **The Wheel: Roulette Sound Effects**: `ball_settle_02` (0.74 s), `rotor_push_1` (0.90 s). 105 sounds in the full pack.
- **Reroll Board and Merge: Auto Battler Placement, Star Up and Trait Sound Effects**: `formation_save_01` (0.53 s), `trait_prismatic` (0.75 s). 107 sounds in the full pack.
- **Reroll Round and Results: Auto Battler Timer, Streak and Placement Sound Effects**: `heal_pulse_01` (0.60 s), `life_low_01` (0.50 s). 105 sounds in the full pack.
- **Reroll Shop and Economy: Auto Battler Reroll, Buy, Sell and Income Sound Effects**: `xp_buy_02` (0.41 s), `shop_open_01` (0.46 s). 110 sounds in the full pack.
- **Reticle Retro: Hit Feedback Sound Effects for a Nineties Arena Shooter**: `kill_confirm_01` (0.31 s), `headshot_kill_01` (0.38 s). 118 sounds in the full pack.
- **Reticle Tactical: Hit Feedback Sound Effects for a Modern Military Shooter**: `weapon_swap_02` (0.26 s), `headshot_kill_01` (0.35 s). 117 sounds in the full pack.
- **Reticle Toon: Hit Feedback Sound Effects for a Cartoon Party Shooter**: `paint_splat_01` (0.25 s), `headshot_kill_01` (0.36 s). 118 sounds in the full pack.
- **Shelf Life Checkout: Scanner, Register and Receipt Sound Effects**: `register_total_key_01` (0.32 s), `lanelight_on` (0.80 s). 106 sounds in the full pack.
- **Shelf Life Shop Floor: Doors, Carts and Freezer Sound Effects**: `cart_hit_wall_gentle_01` (0.69 s), `security_alarm_01` (2.00 s). 110 sounds in the full pack.
- **Shelf Life Stockroom: Delivery, Boxes and Restock Sound Effects**: `product_jar_drop_01` (1.02 s), `baler_start` (1.63 s). 108 sounds in the full pack.
- **Shuffle and Tell — the Deckbuilder Card Table**: `curse_t2_01` (0.33 s), `reveal_t1_01` (0.38 s). 198 sounds in the full pack.
- **Item Box: Kart Racer Sound Effects**: `coin_streak_one` (0.53 s), `oil_spill_01` (0.41 s). 126 sounds in the full pack.
- **Maglev: Anti Gravity Racer Sound Effects**: `missile_hit` (1.38 s), `countdown_beep` (0.25 s). 124 sounds in the full pack.
- **Wake: Powerboat and Jet Ski Racing Sound Effects**: `dunk_02` (1.28 s), `offshore_start` (1.99 s). 106 sounds in the full pack.
- **Stratagem Command Deck: Modern and Sci Fi Tactics Battle Sound Effects**: `dodge_01` (0.28 s), `critical_hit_01` (0.46 s). 184 sounds in the full pack.
- **Stratagem Sixteen Bit: Retro Tactics RPG Battle Sound Effects**: `support_s` (0.76 s), `critical_hit_01` (0.46 s). 184 sounds in the full pack.
- **Stratagem War Table: Fantasy Tactics RPG Battle Sound Effects**: `chain_5` (0.88 s), `critical_hit_01` (0.44 s). 184 sounds in the full pack.
- **Tally — Clicker and Idle Feedback Ladders**: `combo_t6` (0.49 s), `crit_t5` (0.86 s). 137 sounds in the full pack.
- **Tamer's Call Battle: Monster Battle Flow Sound Effects**: `plant_strong_02` (0.37 s), `stat_up_r1` (0.48 s). 127 sounds in the full pack.
- **Tamer's Call Capture: Capture, Companion and Field Sound Effects**: `catch_break_out_01` (0.41 s), `heal_place_01` (0.26 s). 124 sounds in the full pack.
- **Tamer's Call Cries: Creature Cry and Evolution Sound Effects**: `ember_first_cry_02` (0.32 s), `rare_sparkle_01` (0.97 s). 109 sounds in the full pack.
- **Links: Course Golf Sound Effects**: `strike_driver_pure_01` (0.41 s), `land_green_01` (0.65 s). 117 sounds in the full pack.
- **Power Shot: Arcade Golf Sound Effects**: `powerup_pickup_01` (0.27 s), `result_bogey` (0.58 s). 111 sounds in the full pack.
- **Windmill Hole: Mini Golf Sound Effects**: `border_steel_soft_01` (0.81 s), `ball_return_chute_01` (1.66 s). 102 sounds in the full pack.
- **Threshold: Ability Gates, Unlocks and the Map Filling In**: `spirit_hint` (1.03 s), `shadow_refuse_01` (0.28 s). 104 sounds in the full pack.
- **Tilt: 184 Pinball and Pachinko Sound Effects**: `peg_brass_hit8` (0.39 s), `pop_bumper_mid_01` (0.27 s). 184 sounds in the full pack.
- **Tumbler: Puzzle Feedback That Tells You Why**: `piece_swap_02` (0.28 s), `stone_nearly` (0.35 s). 101 sounds in the full pack.
- **Unseen — Stealth: the Detection Ladder and the Infiltration**: `laser_tripped` (1.17 s), `lockpick_insert` (0.69 s). 103 sounds in the full pack.
- **Willow and Scrum Cricket: Cricket Bat and Ball Sound Effects**: `bat_knock_in_02` (0.99 s), `pad_strap_01` (0.61 s). 106 sounds in the full pack.
- **Willow and Scrum Ground: Cricket and Rugby Stadium Sound Effects**: `drinks_cart_02` (1.55 s), `roller_start_01` (2.41 s). 106 sounds in the full pack.
- **Willow and Scrum Rugby: Rugby Kick, Tackle and Scrum Sound Effects**: `pass_spin_01` (0.62 s), `whistle_short_01` (0.40 s). 107 sounds in the full pack.

### Trailers, title cards and cutscenes

Folder `trailers-and-cinematics/`: 1 pack, 2 sounds here, 136 in the Library.

- **Cold Open: Game Trailer Sound Effects**: `suck_to_hit_01` (1.05 s), `hit_boom_01` (1.46 s). 136 sounds in the full pack.

### Cozy and casual

Folder `cozy/`: 7 packs, 14 sounds here, 904 in the Library.

- **Bonbon: 185 Candy World Sound Effects**: `gummy_bite_02` (0.26 s), `gummy_bounce_01` (0.72 s). 185 sounds in the full pack.
- **Hearthlight 02: Cozy Kitchen, From Pantry to Plate**: `rice_prep_01` (0.94 s), `egg_add` (1.00 s). 126 sounds in the full pack.
- **Hearthlight 03: Pet Care, From Greeting to Sleep**: `water_bowl_fill` (1.77 s), `purr_contentment_1` (1.06 s). 126 sounds in the full pack.
- **Hearthlight: Cozy Farming, From Seed to Harvest**: `basket_few` (0.57 s), `mushroom_harvest_01` (0.39 s). 107 sounds in the full pack.
- **Posy: Flower Shop and Potting Bench Sound Effects**: `paper_kraft_wrap_01` (1.17 s), `wateringcan_tip` (0.42 s). 117 sounds in the full pack.
- **Spotless: Cozy Housework Sound Effects**: `bucket_fill_half` (2.04 s), `shine_small` (0.43 s). 113 sounds in the full pack.
- **Stitchwork: Sewing, Knitting, Spinning and Weaving Sound Effects**: `crochet_hook_01` (0.28 s), `fabric_fold_01` (0.48 s). 130 sounds in the full pack.

### UI and menu sounds

Folder `interface/`: 4 packs, 8 sounds here, 624 in the Library.

- **Bubble: Chunky Casual UI Sound Effects**: `level_up_01` (1.48 s), `reward_large` (0.58 s). 154 sounds in the full pack.
- **Glass: Modern Minimal UI Sound Effects**: `success_01` (0.68 s), `cancel_01` (0.30 s). 152 sounds in the full pack.
- **Paper: Book and Journal UI Sound Effects**: `confirm_03` (0.44 s), `quill_scratch_01` (0.30 s). 158 sounds in the full pack.
- **Phone: Phone and Chat UI Sound Effects**: `error_02` (0.59 s), `notification_banner_01` (0.66 s). 160 sounds in the full pack.

---

All of these packs are inside the CSAF Sound Library: https://csaf.itch.io/sound-library

Copyright (c) 2026 Core Systems Asset Factory. Made with code: every sound is procedural synthesis, no recordings, no
samples and no generative audio model.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
