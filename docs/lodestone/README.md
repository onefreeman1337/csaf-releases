# Lodestone: Match-3 Gem Battles for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Lodestone: Match-3 Gem Battles for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-10


---

# Lodestone for RPG Maker MZ

Turn-based battles become a gem board that both sides play. You swap gems to make lines; every gem in a party member's colour charges that member, and a charged member acts through MZ's own command menu with its own skills. Then the troop makes its own move on the same board, and MZ plays the turn with its own damage, animations, states and battle events.

Your party's colours come from your own database with no setup, and every gem is drawn in code. Lodestone ships no images.

Three files: `Lodestone.js` (the one you configure), `LodestoneCore.js` (the board rules) and `LodestoneDraw.js` (the gem drawing).

## Install

1. Copy `Lodestone.js`, `LodestoneCore.js` and `LodestoneDraw.js` into your project's `js/plugins` folder.
2. Open the Plugin Manager and add all three, switched ON. Any order works; the recommended order is LodestoneCore, LodestoneDraw, then Lodestone.
3. Battles must be turn-based (Database > System 1 > Battle System: Turn Based). In Time Progress battles Lodestone stands aside and MZ runs as normal.

## The round

1. **You move.** Swap two neighbouring gems to make a line of three or more. Lines clear, gems fall, new gems drop in, and any new lines clear too. A line of four gives you another move. A line of five leaves a wild gem that matches any colour. A swap that makes no line slides back and costs nothing.
2. **Charged members act.** Every gem of a member's colour charges that member. A member whose meter is full may act this round, through MZ's own command menu: Attack, Skills, Guard and Items all work as usual. Members who are not charged sit the round out.
3. **The troop moves.** The troop makes its own move on the same board. Every colour it matches fills the troop's meter; when it is full, the next enemy in line takes its turn with its own database action patterns.
4. **MZ plays the turn**: your casts and the troop's, with MZ's own damage, animations, states and battle events. Then the board comes back for the next round.

The board fades out before the first action of the turn, so it never sits over the fight.

Every battle opens on a fair deal: no line already standing, at least three legal swaps, and at least one swap that charges a party member. On a board too small or too crowded to deal that, the plugin keeps the first playable deal instead of stalling. When the board runs out of moves mid-battle, the same gems are shuffled until a move exists, with a fresh deal only if shuffling cannot find one.

## Special gems

| Gem | When your party matches it | When the troop matches it |
| --- | --- | --- |
| Skull (ivory) | the front enemy loses a share of its max HP at once, with MZ's own damage number | your front member loses a share of its max HP |
| Coin (gold) | the party gains gold at once | spent, nothing gained |
| Star (rose) | every party member gains TP | every enemy gains TP |
| Wild (many-coloured) | made by a line of five; it matches any colour | the same |

Skulls, coins and stars can each be switched off. A skull hit can defeat an enemy: it collapses as it would from any other blow.

## Controls

- **Keyboard or gamepad:** the arrow keys move the cursor. OK picks the gem under it; an arrow key then swaps it with that neighbour.
- **Mouse or touch:** click a gem, then a neighbour. Or drag a gem onto a neighbour.
- **Cancel** (Escape, right click, or the on-screen button) drops a picked gem. With nothing picked, it opens MZ's own party menu: **Fight** returns to the board and **Escape** tries to flee, as usual.

## Your party's colours

Each battle member gets one colour, never shared with another member. With no setup, a member's colour is the element its class's skills use most. A member with no element of its own gets the first free element in your element list. Extra colours (to reach the Minimum Colours setting) charge only the troop.

To choose a colour yourself, put this in the **actor's** Note box:

```
<Lodestone Gem: Fire>
```

Use an element name from your database or its number. A name or number that matches no element is ignored and the member's colour is chosen as usual, and so is a second member pinned to a colour another member already has.

The board needs one named element per battle member and at least three in all (Database > Types; MZ's stock list has nine). With fewer, that battle uses MZ's own command menu and the browser console says why.

Each colour is cut in its own shape (round, square, triangle, leaf, hexagon, oval, octagon, cushion), so no two kinds differ by colour alone. Common element names get matching colours (Fire red, Ice pale blue, Thunder yellow, Water deep blue, Earth amber, Wind green, Light pale gold, Darkness violet, Poison yellow-green). An element name it does not know still gets a colour of its own.

## Troops

Put a tag in a troop's **name** in the Database:

| In the troop name | What happens |
| --- | --- |
| `<NoLodestone>` | this troop is fought with MZ's own command menu |
| `<Lodestone AI: lookahead>` | the troop also weighs your best reply before it moves |
| `<Lodestone AI: greedy>` | the troop takes the best move it sees (the default, unless the Troop AI parameter says otherwise) |

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Meter Size | 6 | gems of a member's colour needed before that member may act |
| Troop Meter Size | 6 | colour gems the troop must match before its next enemy acts |
| Minimum Colours | 4 | colour kinds on the board (at least one per battle member) |
| Board Width | 7 | 5 to 9 columns |
| Board Height | 6 | 5 to 9 rows |
| Cell Size | 48 | the largest gem size in pixels; the board shrinks it to fit above your battle status window |
| Skull Gems | true | skulls on the board |
| Skull Damage % | 4 | percent of the target's max HP per skull matched |
| Coin Gems | true | coins on the board |
| Gold per Coin | 5 | gold per coin the party matches |
| Star Gems | true | stars on the board |
| TP per Star | 4 | TP per star matched, to every member of the side that matched it |
| Troop AI | greedy | greedy, or lookahead (also weighs your best reply) |
| Enable Switch | 0 | 0 = every turn-based battle uses the board; otherwise only while this switch is ON |
| Seed | 0 | 0 = each battle's board comes from the troop and the battle count, so the same save plays the same board |

How often the party acts, measured over 200 simulated battles on the default 7 x 6 board: with Meter Size 6, someone in the party acts in about two rounds of five and each member about one round in eight. Most matches clear three gems, so the meter works in steps of one match: sizes 4, 5 and 6 all need two matches of a member's colour, size 8 needs three, and size 3 makes every match of a member's colour an action, so someone acts in about three rounds of four.

## Plugin commands

| Command | What it does |
| --- | --- |
| Enable Lodestone | battles use the board again (the default) |
| Disable Lodestone | battles use MZ's own command menu until Enable Lodestone runs |

## Compatibility

- Lodestone extends the engine's own methods and saves and calls the original: `BattleManager.setup`, `startBattle`, `startInput` and `startTurn`; and on `Scene_Battle`, `createDisplayObjects`, `update`, `isAnyInputWindowActive`, `startPartyCommandSelection` and `commandFight`. It gives `Game_Actor` its own `canInput`, which calls the version it inherits first. It adds `BattleManager.lodestoneBeginTurn` and two `Scene_Battle` methods of its own.
- Two originals are held back on purpose, on one path each. `BattleManager.startTurn` waits until the troop has made its board move, then MZ's own `startTurn` runs. `commandFight` while the board is up returns you to the board; in a battle without the board it is MZ's own.
- While the board is up, the input phase belongs to the board and MZ's party menu stays shut until you press Cancel. When the turn starts, members who were not charged and enemies the troop's meter did not reach have their actions cleared, so they sit the turn out.
- Turn-based battles only. Time Progress battles are left to MZ.
- Tested on MZ's stock database in front view and in side view, in the editor's Battle Test, with Escape, with a party of one and with a troop of eight. A battle plugin that replaces MZ's input phase or its command windows is not yet tested.

## Performance

The board is drawn once when the battle starts; during play the gems are pooled sprites that move, so nothing is redrawn while you think. In our frame test, the board at rest in a battle drew 44 draw calls a frame with no texture uploads and no bitmap redraws.

## Credits

Code: Core Systems Asset Factory. Every line was written with AI assistance. No images, fonts or audio ship with the plugin; the board's sounds are your project's own system sounds (cursor, OK, cancel, buzzer).


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
