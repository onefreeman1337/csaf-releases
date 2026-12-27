# Barrage: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Barrage  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/barrage  
**Docs published:** 2026-12-27


---

# Barrage for RPG Maker MZ

**Version 1.0.1.** (What changed: see the end of this file.)

**Every enemy attack becomes a dodge.** When an enemy uses a skill that damages your party, the battle pauses and a
framed arena opens. The player steers a small heart, the soul, through that enemy's attack: embers spiralling out of a
burning point, a wall of feathers with one gap in it, leaves sweeping across, rings of notes. When the attack ends,
every hit the soul took scales the damage. Touch nothing and the attack misses.

**Nothing to author.** Barrage composes every attack from the database you already have:

- **What flies** comes from the skill's element name (a Fire skill throws embers), else the enemy's own name (a Crow
  throws feathers), else the enemy's strongest stat measured against the median of your Enemies database.
- **How it flies** is one of seven patterns: rain, sweep, wall, spiral, ring, bounce and aimed. The skill's hit type
  and scope choose three of them, and enemies take those three in turn by their database id, so neighbouring enemies
  never attack alike with the same kind of skill.
- **How dense and how fast**, tier 0 to 4, comes from the attacker's Attack (M.Attack for a magical skill) and
  Agility against your database's median.
- **A boss** is any enemy with at least 3 times the median Max HP of your database. Its attacks come in 2 phases of
  different patterns, or 3 phases at 6 times the median.

**Every projectile is drawn by the plugin.** Eighteen forms and no image files: ember, shard, spark, droplet, pebble,
leaf, mote, wisp, blade, bone, feather, needle, stone, orb, coin, thorn, fang and note.

**Built to be dodgeable, and tested on a sample.** The plugin's tests compose 700 single-phase attacks (every pattern
except aimed, at every tier, 20 seeds each, plus rain of the smallest form) and a solver finds a path no shot touches
through each one; a search bot finds one through 50 aimed attacks (5 tiers, 10 seeds). That is a sample of what the
plugin can compose, not a proof of every attack: your enemies' attacks use seeds the tests never saw, and boss attacks
that chain two or three phases are not checked. Shots that appear inside the arena fade in and cannot hit until they
are solid, and a spiral's burning source is on screen before its first arm.

## Installing

Copy the three files into `js/plugins` and turn them on in the Plugin Manager:

1. `BarrageCore.js`: the rules (reads an enemy and a skill, composes the attack)
2. `BarrageDraw.js`: the eighteen drawn forms
3. `Barrage.js`: the battle phase, the parameters and the notetags

That order is the recommended one, but any order works: each file looks for the others the first time a battle needs
them, not when it loads (tested with `Barrage.js` loading first).

## In battle

- **When a phase opens:** an enemy uses a skill whose damage type is HP Damage or HP Drain and whose scope is the
  party (one enemy, all enemies, or 1 to 4 random enemies, from the enemy's side), with at least one living actor
  among its targets.
- **When it does not:** your actors' skills, healing, skills with no HP damage, an enemy acting on its own side, and
  anything with a `<Barrage Off>` tag. Those resolve exactly as before.
- **One phase per action**, however many targets the action has.
- **Moving the soul:** the arrow keys or a gamepad; or hold the mouse button (or a finger) anywhere and the soul follows
  it. The soul moves at most 3 arena pixels a frame and stays inside the frame.
- **Hits:** after a hit the soul blinks for 45 frames and cannot be hit again until it stops.
- **The result** is shown in the arena when it closes, and it changes the attack's damage for every actor it targets:
  no hits is a **MISS**; each hit adds Damage per hit, up to the Damage cap. With the defaults, 1 hit does half
  damage, 2 hits normal damage, and 3 or more one and a half times.
- **The engine still rolls its own hit and evasion** for the attack afterwards, as it always does. Barrage changes how
  much an attack does, and makes a perfect dodge a miss.
- While the arena is up the battle is dimmed and the battle log is hidden; both come back when it closes.
- **Time Progress battle:** an enemy can attack while the party or actor command window is open. While the arena is
  up that window takes no keys, clicks or touches (the arrow keys move only the soul, and OK does nothing), and the touch cancel
  button is hidden. When the arena closes, the window is back exactly where the player left it.

## Plugin parameters (Barrage.js)

| Parameter | Default | Meaning |
| --- | --- | --- |
| Disable switch | 0 (none) | While this switch is ON, enemy attacks resolve normally with no phase. |
| Damage per hit | 0.50 | Each hit taken adds this share of the skill's damage. |
| Damage cap | 1.50 | The most the hits can multiply the skill's damage by. |
| Seed | barrage | Changes every composed attack: where the gaps fall, where shots come from, and which of its three patterns each enemy takes. The same seed always composes the same attacks. |
| Soul shape | heart | `heart`, `diamond` or `star`. |
| Soul colour | #ff3b4e | Any CSS colour. One the browser cannot read falls back to the default, never to black. |
| Label typeface | "Trebuchet MS", Verdana, sans-serif | The attacker's name above the arena and the result. A CSS font stack. |

## Notetags

Put these in an **enemy's** note box (every attack it makes) or a **skill's** note box (that skill, from any enemy).
A skill's tag wins over an enemy's.

| Notetag | Effect |
| --- | --- |
| `<Barrage Form: ember>` | What flies: any of the eighteen forms. |
| `<Barrage Pattern: ring>` | How it flies: `rain`, `sweep`, `wall`, `spiral`, `ring`, `bounce` or `aimed`. |
| `<Barrage Tier: 3>` | How fierce: `0` (gentle) to `4`. |
| `<Barrage Boss>` | Attacks in phases, whatever its HP. |
| `<Barrage Off>` | Never opens a phase. |

An unknown form or pattern name is ignored and the composed one is used. Full width brackets and colons, as a Japanese
IME types them (`＜Barrage Form：ember＞`), are read the same as `<Barrage Form: ember>`. The form and pattern names
themselves stay in English.

## Which words pick which form

The element name is read first (a skill set to Normal Attack uses the enemy's attack element), then the enemy's name,
then its strongest stat. Matching ignores case. A word of four letters or more is found anywhere in a name (a Werewolf
throws fangs, an Archmage orbs); a word of three letters or fewer must stand on its own (a Rat or a Giant Rat throws
fangs, a Pirate does not).

| Element name contains | Form |
| --- | --- |
| fire, flame, burn, heat, blaze, inferno, lava | ember |
| ice, frost, cold, snow, freez, blizzard | shard |
| thunder, lightning, electr, bolt, storm, spark, shock | spark |
| water, aqua, sea, rain, tide, wave, poison, venom, acid | droplet |
| earth, stone, rock, ground, sand, quake | pebble |
| wind, air, gale, sky, tornado | leaf |
| light, holy, sun, radian, divine, star | mote |
| dark, shadow, void, curse, evil, death, abyss | wisp |
| sound, song, music, sonic | note |

| Enemy name contains | Form |
| --- | --- |
| crow, raven, bird, harpy, hawk, owl, griffin, gryphon, eagle, phoenix | feather |
| treant, tree, plant, vine, root, dryad, mandrak, rose, cactus, thorn | thorn |
| skeleton, bone, undead, zombie, ghoul, lich, skull | bone |
| wolf, dog, hound, beast, cat, tiger, lion, bear, snake, serpent, rat, bat, fang | fang |
| slime, jelly, ooze, blob, frog, fish | droplet |
| golem, gnome, rock, stone, gargoyle, statue, dwarf | stone |
| ghost, spirit, phantom, wraith, specter, spectre, shade | wisp |
| bee, wasp, spider, scorpion, insect, hornet, mantis, needle | needle |
| mage, witch, wizard, sorcer, priest, imp, demon, cultist, sage | orb |
| dragon, drake, wyrm, wyvern, salamander | ember |
| mimic, chest, merchant, gold, coin, thief, bandit | coin |
| fairy, pixie, angel, sprite, wisp | mote |
| bard, siren, harp, song | note |
| goblin, orc, knight, soldier, samurai, warrior, guard, mercenar, blade, sword | blade |

The first row that matches wins, top to bottom.

**Japanese names.** A Japanese project's element and enemy names are read too (the English rows first, then these, in
the same order). Japanese has no spaces, so these words are found anywhere in a name (炎属性 throws embers, 人狼
fangs). Half width katakana (ｽﾗｲﾑ) and full width letters (ＦＩＲＥ) read as their ordinary forms. A few words are left
out because they sit inside unrelated words: バット (inside コンバット), くま (inside あくま), 地 (inside 地獄), 波 (inside
音波). Physical, 物理, 通常 and 無属性 are not elements here: they fall through to the enemy's name.

| Element name contains (Japanese) | Form |
| --- | --- |
| 炎, 火, 焔, 熱, 溶岩, ファイア, フレイム, ブレイズ, バーン, マグマ | ember |
| 氷, 冰, 雪, 冷, 凍, アイス, フロスト, ブリザード, フリーズ | shard |
| 雷, 電, 稲妻, サンダー, ライトニング, スパーク, ボルト, ショック | spark |
| 水, 海, 雨, 潮, 毒, 酸, アクア, ウォーター, ポイズン | droplet |
| 土, 大地, 岩, 石, 砂, アース, ストーン, ロック, クエイク | pebble |
| 風, 嵐, 竜巻, 旋風, ウィンド, ウインド, エア, トルネード, ゲイル | leaf |
| 光, 聖, 陽, 星, 輝, ホーリー, ライト, シャイン | mote |
| 闇, 暗, 影, 死, 呪, 冥, 邪, 虚無, ダーク, シャドウ, シャドー, カース, デス, ヴォイド | wisp |
| 音, 歌, 曲, 響, サウンド, ソング, ミュージック, ソニック | note |

| Enemy name contains (Japanese) | Form |
| --- | --- |
| カラス, ガラス (end of name), からす, 鴉, 烏, クロウ, レイヴン, レイブン, 鳥, バード, ハーピー, ハーピィ, ホーク, 鷹, フクロウ, 梟, グリフォン, イーグル, 鷲, フェニックス, 不死鳥 | feather |
| トレント, ツリー, 樹, 植物, プラント, ツタ, 蔦, ドライアド, マンドラゴラ, マンドレイク, ローズ, 薔薇, バラ, サボテン, カクタス, イバラ, 茨, 棘, ソーン | thorn |
| スケルトン, 骸骨, がいこつ, ボーン, アンデッド, ゾンビ, グール, リッチ, スカル, 髑髏, 骨 | bone |
| ウルフ, 狼, おおかみ, ドッグ, 犬, いぬ, ハウンド, ビースト, 獣, キャット, 猫, ねこ, タイガー, 虎, ライオン, 獅子, ベア, 熊, スネーク, 蛇, へび, サーペント, ラット, 鼠, ネズミ, ねずみ, 蝙蝠, コウモリ, こうもり, 牙 | fang |
| スライム, ゼリー, ジェリー, ウーズ, ブロブ, カエル, かえる, 蛙, フロッグ, 魚, さかな, フィッシュ, クラゲ, 海月 | droplet |
| ゴーレム, ノーム, ロック, ストーン, 石, 岩, ガーゴイル, 像, ドワーフ | stone |
| ゴースト, 幽霊, 亡霊, 霊, おばけ, お化け, スピリット, ファントム, レイス, スペクター, シェイド, ウィスプ, ナイトメア, 悪夢 | wisp |
| 蜂, ハチ, ワスプ, ホーネット, スパイダー, 蜘蛛, クモ, スコーピオン, 蠍, サソリ, インセクト, 虫, マンティス, カマキリ, 蟷螂, 針, ビー (end of name) | needle |
| メイジ, 魔術師, 魔法使い, 魔導士, 魔道士, 魔導師, ウィッチ, 魔女, ウィザード, ソーサラー, ソーサレス, プリースト, 僧侶, 司祭, 神官, インプ, デーモン, 悪魔, あくま, 魔族, カルト, 信者, 賢者, セージ | orb |
| ドラゴン, 竜, 龍, ドレイク, ワイバーン, サラマンダー | ember |
| ミミック, 宝箱, 商人, マーチャント, ゴールド, 黄金, コイン, 盗賊, シーフ, バンディット, 山賊 | coin |
| フェアリー, 妖精, ピクシー, エンジェル, 天使, スプライト | mote |
| セイレーン, セイレン, サイレン, ハープ, 歌, 吟遊詩人 | note |
| ゴブリン, オーク, ナイト, 騎士, ソルジャー, 兵, 侍, サムライ, 武者, ウォリアー, 戦士, ガード, 剣, ソード, ブレード | blade |

With these, a Japanese project reaches all eighteen forms without a notetag.

| Strongest stat (against your median) | Form |
| --- | --- |
| Attack | blade |
| Defense | stone |
| M.Attack | orb |
| Agility | needle |
| Luck | coin |

## Which skills use which patterns

"Several targets" means a scope of all enemies or 2 to 4 random enemies, or a skill that repeats.

| Skill hit type | One target | Several targets |
| --- | --- | --- |
| Certain hit | bounce, aimed, ring | bounce, rain, wall |
| Physical attack | sweep, wall, aimed | rain, wall, sweep |
| Magical attack | spiral, ring, bounce | ring, rain, spiral |

## How it fits your game

- **Screen size:** the arena is 384 by 216 arena pixels, scaled between 1x and 2x to fit your screen above the
  battle status, and centred.
- **Save files:** Barrage writes nothing into them.
- **The patches:** every engine method Barrage uses is extended and its original is called, with two deliberate
  exceptions: on a perfect dodge `Game_Action.itemHit` returns 0 for an actor without calling the original (that is
  the MISS), and while the arena is on screen `Window_Selectable.isOpenAndActive` returns false without calling it
  (that is what keeps a command window from taking the dodge keys). The phase opens from
  `BattleManager.updateAction`, the method MZ runs for each target of an action. A battle plugin that carries out
  actions without calling that method will not open the phase. Barrage is tested in MZ's own battle system (core
  1.10.0) in Turn Based and in both Time Progress modes (Active and Wait), and not yet with VisuStella's Battle Core.
- **Cost:** on the heaviest attack the plugin can compose (a three-phase boss at tier 4: rain, a ring and a spiral of
  feathers), measured in MZ, the whole battle scene drew in **31** draw calls a frame, every shot from one texture,
  with no display object created per frame.

## The sample database

On MZ's own sample enemies, unedited: Goblin throws blades (aimed), Gnome stones (sweep), Crow feathers (wall), Treant
thorns (aimed), and Hi_monster, a boss at 4 times the median Max HP, throws orbs (sweep, then ring) with its Attack
and embers (spiral, then wall) with Fire I.

## What changed

**1.0.1**
- Time Progress battle: an enemy attack could open the arena while a command window was still taking input, so the
  arrow keys moved its cursor and OK picked a command under the dodge. While the arena is up, no window takes input
  now, and the window is given back where the player left it.
- Japanese element and enemy names pick forms (炎 embers, カラス feathers, スライム droplets and the rest), so a
  Japanese project reaches all eighteen forms without notetags. Before, its names fell to the stat fallback, which
  can return only five forms.
- Full width notetags (`＜Barrage Off＞`) and half width katakana are read.
- An English project composes exactly the same attacks as in 1.0.0 (checked attack by attack on MZ's sample database).
- The test claim is worded as what it is: a tested sample, not a proof of every attack.

**1.0.0** First release.

## Terms

See `LICENSE.txt`. Made by Core Systems Asset Factory, https://csaf.itch.io

## AI disclosure

An AI agent (Claude, by Anthropic) wrote all of the code in this product and this guide.


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
