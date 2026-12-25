# Skirmish - Positional Turn Battles for RPG Maker MZ: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Skirmish - Positional Turn Battles for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-skirmish  
**Docs published:** 2026-12-25


---

# Skirmish: Positional Turn Battles for RPG Maker MZ

Version 1.0.0 · Core Systems Asset Factory

Skirmish turns MZ's side-view battle into a battle of positions. MZ's own turn order, damage, states and skills
stay exactly as they are. What changes is **where everyone stands** and **who a skill can reach**.

- Every battler holds a place on the floor of your battleback for the whole fight. Nobody slides back home after acting.
- A **Move** command opens a ring drawn around the hero. Place the marker with the arrow keys, the mouse or a finger,
  confirm, and the hero walks there. One move per turn, before acting.
- Choosing a skill draws its **reach on the floor**, worked out from the skill itself. Whoever stands inside the
  shape is who it can hit.
- Enemies play by the same rules: they close in, keep their distance or spread out, then act from where they stopped.
  An enemy that cannot reach anyone after moving "closes in" instead of acting. Enemy heals go to the most hurt ally
  in reach.
- An enemy goes for the **nearest hero, weighted by Target Rate**, with no dice roll. A hero at 0% Target Rate (a
  stealth or hide state) is never picked while another hero can be, exactly as in stock MZ.
- A **random-target skill keeps all of its hits**. With fewer foes in the chain than hits, the chain jumps back, so
  Double Attack still hits a lone boss twice.

No setup is required for the shapes: your existing database already decides them.

**Battle systems.** Skirmish is built and tested for side-view, turn-based battles. Time-progress battles run, and
Skirmish steps aside whenever MZ hands input to another actor, but test your own battles before shipping a
time-progress game with it. Auto-battle actors, forced actions and confused battlers use MZ's own targeting.

---

## Install

1. Copy `js/plugins/Skirmish.js` into your project's `js/plugins/` folder.
2. Open **Plugin Manager**, add **Skirmish**, turn it ON.
3. In **Database > System 1**, tick **Use side-view battle**. (In front view the party is hidden, so Skirmish switches
   itself off and the battle runs as stock.)
4. Playtest a battle.

If your enemy pictures are large front-view art, set the parameter **Enemy scale** to about 0.4 to 0.6 so they fit on
the floor beside your side-view heroes. Battlers further back are drawn a little smaller (**Depth scale**).

---

## The eight shapes

| Shape | What it is | Chosen automatically for |
| --- | --- | --- |
| **Arc** | a melee strike in front of the user, one target inside it | One Enemy, physical, melee weapon. All Enemies, physical (a wider sweep) |
| **Reach** | a circle around the user, one target inside it | One Enemy with a bow, gun or spell. One Ally (support range) |
| **Burst** | a circle landed on a point you aim | fire and flame, light and holy. All Allies (a burst on the user) |
| **Line** | a straight bolt from the user | thunder and lightning |
| **Cone** | a widening breath or gust | wind and air, and any other magic |
| **Ring** | a shockwave around the user | earth and stone, quakes |
| **Cross** | a plus-shaped blast on a point you aim | ice, frost and water |
| **Chain** | jumps from foe to foe | dark and shadow, and every "random enemies" scope (one jump per random target) |

**Names come first** (for All Enemies skills). A skill whose name says what it is gets that shape whatever its element.
A word counts when a word of the name STARTS with it, so "Frostbite" is frost but "Drain" is not rain and "Balance
Break" is not lance. Rows are tried top to bottom and the first match wins, so "Frost Nova" is a Ring and "Frost
Breath" a Cone:

| Shape | Name words |
| --- | --- |
| Cone | breath, gust, spray, fan, exhale, roar |
| Ring | spin, whirl, windmill, sweep, roundhouse, cyclone, quake, earthquake, nova, supernova, stomp, shockwave, sonic |
| Burst | rain, volley, meteor, bomb, explo(sion), flare, nuke, starlight, starburst, blast, burst |
| Line | beam, ray, lance, bolt, thrust, pierce, wave, tsunami, laser, stream |
| Cross | blizzard, cross, frost |
| Chain | chain, leap, bounce, arc lightning |

**Then the element** (for All Enemies magic with no name word; physical skills get a wide Arc sweep). The element's
name is read the same way, first match in this order:

| Shape | Element words |
| --- | --- |
| Burst | fire, flame, heat, burn, blaze, inferno |
| Cross | ice, frost, cold, snow, water, aqua, tide, tsunami, freez(e) |
| Line | thunder, lightning, electr(ic), spark, bolt |
| Cone | wind, air, gale, storm |
| Ring | earth, stone, rock, quake, ground, soil |
| Burst | light, holy, divine, sacred, radian(t), sun, sunlight |
| Chain | dark, shadow, death, curse, void, night, evil |
| Cone | anything else |

**Six treatments** are picked from the element name: steel (physical and anything unnamed), fire embers, ice facets,
thunder crackle (thunder, and also wind and storms), a holy halo and a dark smoke rim.

The user, dead-ally, "everyone" and "none" scopes keep MZ's own targeting, with or without a tag.

**An area skill lands where it was aimed.** If the foes have moved by the time it goes off, it hits whoever is
standing there then. **A single strike follows the target it picked**; if that target falls first, MZ picks another
the usual way.

A weapon type counts as ranged when its name holds *bow, gun, sling, rifle, pistol, crossbow, musket* or *cannon*, or
its id is listed in the parameter **Ranged weapon types**. An enemy is melee unless tagged `<skirmish ranged>`.

---

## Note tags

Skills and items:

| Tag | Effect |
| --- | --- |
| `<skirmish shape: arc 130>` | a melee arc and its reach |
| `<skirmish shape: reach 300>` | a circle around the user and its radius |
| `<skirmish shape: burst 110>` | an aimed circle and its radius |
| `<skirmish shape: ring 170 40>` | a shockwave: outer radius and the hole in the middle (27% of the radius if left out) |
| `<skirmish shape: line 420 40>` | kind, length and half width |
| `<skirmish shape: cross 120 30>` | kind, arm length and half width |
| `<skirmish shape: cone 300 35>` | kind, length and half angle in degrees |
| `<skirmish shape: chain 3 150>` | kind, jumps and jump distance |
| `<skirmish shape: none>` | keep MZ's own targeting for this skill |
| `<skirmish range: 360>` | how far from the user it can be aimed |
| `<skirmish look: fire>` | force a treatment: steel, fire, ice, thunder, holy or dark |
| `<skirmish knockback: 70>` | pushes every target hit 70 pixels away from the user |
| `<skirmish pull: 60>` | pulls every target hit 60 pixels closer (it stops short of the user) |

Actors, classes, enemies, weapons, armors and states:

| Tag | Effect |
| --- | --- |
| `<skirmish move: 160>` | the move ring's radius (the largest found wins) |
| `<skirmish hold>` | cannot be knocked back or pulled |
| `<skirmish rooted>` | cannot move (good on a Bind or Root state) |
| `<skirmish scale: 0.5>` | this battler's picture size on the field (works on actors too; enemies otherwise use **Enemy scale**) |

Enemies:

| Tag | Effect |
| --- | --- |
| `<skirmish ranged>` | keeps its distance like a caster |

Troops (write it in a **Comment** on the first page of the troop's battle event):

| Tag | Effect |
| --- | --- |
| `<skirmish floor: 300 396>` | the walkable band for this battle, top and bottom |
| `<skirmish off>` | this battle runs as stock |

---

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Floor band top / Floor band bottom | 250 / 396 | the band of the battle field feet may stand on. Keep the bottom above the status window |
| Floor left edge / Floor right edge | 48 / 760 | the sides of that band |
| Depth squash | 0.42 | how flat the floor looks (1 = seen from above) |
| Depth scale | 0.80 | size of a battler at the back of the floor against 1 at the front; 1 turns it off |
| Enemy scale | 1.00 | size of every enemy picture; big front-view art usually wants 0.4 to 0.6 |
| Move ring base radius / Move per point of AGI / Move ring smallest / Move ring largest | 130 / 1.2 / 70 / 230 | ring radius = base + (AGI − 30) × factor, kept between smallest and largest; a `<skirmish move>` tag replaces it |
| Melee reach / Ranged and spell reach / Support reach (one ally) | 120 / 340 / 300 | default sizes of the arc, the reach circle and the ally reach |
| Ranged weapon types | 7,8,9 | weapon type ids that count as ranged, besides the names above |
| Ally skills use shapes | true | false keeps MZ's own targeting for ally skills |
| Move command name | Move | the command's name |
| Closes in message | %1 closes in. | the battle log line for an enemy that cannot reach anyone (%1 = its name) |
| Move hint / Aim hint / Pick hint / Area hint | | the four lines on the hint plate (Area is for a shape around the user that cannot be aimed) |
| Hint font | "Palatino Linotype", "Book Antiqua", Georgia, serif | a CSS font stack for the hint plate and target tags |

---

## Plugin commands

- **Set floor band**: top and bottom of the walkable band for the battles that follow.
- **Turn on or off**: switch Skirmish for the battles that follow.

Both are saved with the game, and a New Game starts with the parameter defaults.

## Script calls (in battle)

```
CSAF.Skirmish.positionOf(battler)    // { x, y } on the battle field
CSAF.Skirmish.place(battler, x, y)   // put a battler somewhere at once
CSAF.Skirmish.walkTo(battler, x, y)  // walk there
```

---

## Controls

| | Keyboard / pad | Mouse / touch |
| --- | --- | --- |
| Move the marker or the aim | arrow keys | point and hold |
| Confirm | OK | release |
| Next / previous target (single strikes) | left / right | tap a target, tap again to confirm |
| Back | Cancel | right click or two-finger tap |

---

## ⚠️ Compatibility — the question you actually have

**Tested against RPG Maker MZ with the stock scripts unmodified**, verified by running the plugin in the real engine rather than only in tests.

**Plugin Manager order:**

1. `Skirmish.js` — Positional turn battles. Fighters hold ground, move inside a drawn ring, and every skill shows the shape it reaches.

**Core methods extended — 16 by saved-original prototype extension, *none replaced outside a Skirmish battle*:** `Sprite_Battler.prototype.updatePosition`, `Sprite_Actor.prototype.shouldStepForward`, `Sprite_Actor.prototype.updateShadow`, `Spriteset_Battle.prototype.createBattleField`, `Spriteset_Battle.prototype.update`, `Spriteset_Battle.prototype.isBusy`, `Scene_Battle.prototype.create`, `Scene_Battle.prototype.terminate`, `Game_Action.prototype.clear`, `Game_Action.prototype.makeTargets`, `Game_Action.prototype.apply`, `Window_ActorCommand.prototype.makeCommandList`, `Scene_Battle.prototype.createActorCommandWindow`, `Scene_Battle.prototype.isAnyInputWindowActive`, `Scene_Battle.prototype.onSelectAction`, `Scene_Battle.prototype.update`. **Inside a Skirmish battle, 5 methods it patches return without calling the original:** `Sprite_Actor.prototype.shouldStepForward`, `Game_Action.prototype.makeTargets`, `Scene_Battle.prototype.onSelectAction`, `BattleManager.processTurn`, `BattleManager.startAction`. During a Skirmish battle, heroes do not step forward, a skill with a shape is targeted on the floor instead of in MZ's target window, its targets are the battlers inside the shape, an enemy's turn waits for its walk, and an enemy that could not reach anyone skips its action. A plugin that patches one of those to change targeting or the hero step will not see it during a Skirmish battle. In a front-view battle, a `<skirmish off>` troop, or after *Turn on or off* is set OFF, all of them call the original.

Outside a Skirmish battle nothing is clobbered, so plugins that patch the same seams keep working there.

**It also extends 3 methods on core singletons, the same way — original saved and called through:** `BattleManager.setup`, `BattleManager.processTurn`, `BattleManager.startAction`. Another plugin patching those keeps working outside a Skirmish battle (the exceptions are named above).

---

## Troubleshooting

- **Nothing changed in battle.** Check that side view is ticked (Database > System 1) and the plugin is ON. A troop
  with `<skirmish off>` runs as stock.
- **Enemies are huge next to my heroes.** Lower **Enemy scale**, or tag a single enemy `<skirmish scale: 0.4>`.
- **The bottom of a shape is under the status window.** Lower **Floor band bottom**, or set a band per troop.
- **My battleback's floor starts lower.** Give the troop `<skirmish floor: 320 396>` in a page comment.
- **A skill should keep MZ's normal targeting.** Tag it `<skirmish shape: none>`.

---

Made by Core Systems Asset Factory. The code in this product was written by AI; see LICENSE.txt.

csassetfactory.com


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
