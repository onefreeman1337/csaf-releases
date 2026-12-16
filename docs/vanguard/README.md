# Vanguard for RPG Maker MZ

**Version 1.0.**

**Real-time army command for your game.** Two armies of drawn regiments meet on a painted field and the player commands
theirs while the battle runs. Select a regiment, give it an order, and its soldiers keep their places in rank as it
marches and wheels; when it closes with the enemy the ranks break into a melee. A blow from the flank or the rear lands harder and shakes a regiment more; a regiment
whose nerve breaks routs for its own edge of the field and shakes the regiments beside it. An enemy commander drives the
other army. A war record closes the battle, and the survivors go back into your variables.

Nothing is loaded: no image files, no battlebacks, no sprite sheets. Every soldier, banner, field, order mark and plate
is drawn by the plugin's own code. It works in a new project the moment it is on.

## Installing

The four files are in the download's `js/plugins` folder. Copy them into your project's `js/plugins` and turn them on in
the Plugin Manager. Put them in this order; `Vanguard.js` finds its siblings when a battle opens, so it also loads above
them (tested), but the Plugin Manager shows a warning if `Vanguard.js` sits above `VanguardCore.js`:

1. `WarhostCore.js`: the soldiers' rules (the same file Warhost ships)
2. `WarhostDraw.js`: the soldiers, banners, fields and plates (the same file Warhost ships)
3. `VanguardCore.js`: regiments, orders, flanks, morale and rout
4. `Vanguard.js`: the parameters, the plugin command and the battle scene

Then call the plugin command **Start Commanded Battle** from any event.

**You do not need Warhost.** Warhost is a separate plugin of ours in which two drawn armies fight an auto battle with no
orders given; Vanguard is the commanded battle on the same soldiers. **If you own Warhost 1.1:** `WarhostCore.js` and
`WarhostDraw.js` are byte for byte the files it ships, so keep one copy of each; both plugins use them unchanged, and both
battle commands work in the same project (tested).

## The plugin command: Start Commanded Battle

| Argument | Default | Meaning |
| --- | --- | --- |
| Title | blank | Shown on the call to arms and the war record. Blank = "The Battle of" and the map's display name. |
| Field | (default) | meadow, steppe, snow, desert or moor. (default) uses the parameter. |
| Your regiments | four regiments | The player's army, a list of regiments (below). |
| Enemy army's name | The Enemy | Shown in the HUD and the war record. |
| Enemy regiments | four regiments | The enemy's army. By default the same make-up as yours: 40 foot, 30 pikes, 30 bows, 16 horse. |
| Who commands your army | player | "player": the player gives the orders. "watch": the enemy commander's rules drive both armies, for a battle the player watches as a cutscene. |
| Victory -> switch | 0 | ON after a victory, OFF after a defeat or a draw. |
| Outcome -> variable | 0 | 1 = victory, 2 = defeat, 3 = neither army held the field. |
| Your fallen -> variable | 0 | How many of the player's soldiers fell. |
| Orders given -> variable | 0 | How many orders the player gave in this battle (an order a regiment already has is not counted again; every regiment starts on Hold). |
| Common event afterwards | 0 | Called when the war record closes (it runs once the event that started the battle has finished). |
| Seed | blank | Blank = a different battle every time. A number replays the same battle exactly when the same orders are given at the same moments. |

The event waits while the battle is on screen. Everything is written before the event continues, so the next command
can read the result.

### A regiment

| Field | Meaning |
| --- | --- |
| Name | Also decides the banner: the same name always flies the same arms. |
| Role | foot, pike, archer, horse or mage. |
| Soldiers | 1 to 99,999. |
| Soldiers from/to variable | If set, the count is **read** from this variable when the battle starts and the **survivors are written back** when it ends (those who fled come home). |
| Strength | 1 = ordinary troops. 1.5 = veterans. 0.5 = levies. (0.25 to 4) |

Up to 240 figures a side are drawn. A bigger army is carried at several soldiers per figure, and every number you read
back is still in soldiers.

## Plugin parameters (Vanguard.js)

| Parameter | Default | Meaning |
| --- | --- | --- |
| Your army's name | Your Host | Shown in the HUD and the war record. |
| Your army's colour | blank | A #hex colour for your soldiers' tunics. Blank = royal blue. |
| Enemy colour | blank | A #hex colour for the enemy's tunics. Blank = crimson. |
| Default field | meadow | Used when a battle's Field is (default). |
| Time limit (seconds) | 150 | Battle time, not counting pauses. When it runs out the stronger army holds the field (15% ahead), or neither does. |
| Open paused | ON | The battle opens paused so the player can give the first orders. |
| Enemy commander: frames between decisions | 45 | How often the enemy commander re-reads the field and gives new orders (45 = three quarters of a second). |
| Sounds | Horn, Decision2, Blow3, Bow1, Fire1, Horse | Horn at the start, an order given, clash of arms, volley, spell burst, cavalry charge (RTP sound effects). Blank = silent. Selecting, pausing, a refused order and the start of the fight play your project's own system sounds (Database, System 1: Cursor, Buzzer, Battle Start), never a fixed file. |
| Music | Victory1, Defeat1, Battle2 | Victory and defeat music, and the battle music (the map's music comes back afterwards). Blank = none / keep the current music. |

## The orders

| Order | What the regiment does |
| --- | --- |
| Hold | Stands and fights. After half a second in place, a regiment that holds takes 15% less from the front; pikes that hold take far less from horse. |
| Advance | Marches straight at the enemy's side of the field. |
| March | Goes to a point (right-click the ground) and faces the enemy. Several regiments marching keep their places relative to one another. |
| Charge | Closes with one enemy regiment. The first blow of a charge lands hard: horse x1.6, but x0.5 into the face of pikes; any other regiment x1.25. |
| Volley | Bows and spells only: every shot on one regiment, tighter, x1.25 damage and more than twice the shock of shots at will. |
| Wheel | Turns in place to face a regiment (pikes against horse). |
| Fall back | An orderly withdrawal toward your own edge, facing the enemy. |

## Flanks, morale and rout

- **Where a blow lands matters.** A blow into a regiment's flank does x1.5 damage and four times the shock of a blow to
  its front; into its rear, x2 and more than six times the shock.
- **Morale.** A regiment's nerve starts between 90 and 110. Losses, blows and shots wear it down. Below 40 it **wavers**
  (the word appears over it) and strikes at 85%. Out of the fighting for a second and a half its nerve comes back, twice
  as fast while it holds or falls back, and from 48 it **rallies**. At 15 or below it is **broken**: it routs for its own
  edge of the field, and every regiment of its own side within 150 pixels (the field is 816 wide) is shaken by it.
- **Who beats whom:** pikes stop horse; horse runs down archers and mages; foot cut down archers and mages who let them
  close; archers and mages kill from range.
- Words over the field say what is happening to a regiment (FLANKED, WAVERING, BROKEN, RALLIED, CHARGE), drawn in a light
  shade of that regiment's own tunic colour, so a word over your regiments is in your colour and one over theirs in theirs.
- Your regiments' orders are drawn on the field: a line from the regiment to where it is marching (pale), the regiment it
  is charging (red), volleying (gold) or wheeling to face (blue). The selected regiment's line is the bright one, and the
  order it is carrying out is lit on the bar at the bottom.

## How much the orders matter

Measured with the shipped rules (our build tests re-run these on every build): your default army against the default
enemy of the same make-up, driven by the enemy commander, 100 seeded battles for each line, then again on a second 100.

| How your army is commanded | Result |
| --- | --- |
| No orders at all | won 0 of 100 (0 on a second 100) |
| A plain plan: hold the line, volley the nearest enemy in range (one already in melee first), and send the horse at an enemy locked in melee once its ride is clear | won 30 of 100 (31 on a second 100) |
| The enemy commander's own rules in your seat | won 52 of 100 (58 on a second 100) |

Every regiment starts on Hold, so an army given no orders is a line that holds and waits, and it is beaten every time.
The plain plan adds only volleys and one well timed horse charge, and wins about a third of the time; the enemy
commander's own rules, which keep moving and answering, win about half, so the enemy commander is a fair match for
itself. These are the rules playing each other, not people playing.

## Controls

- **Mouse / touch:** click a regiment (or its card along the top) to select it; drag a box to select several. With a
  selection, right-click (or click) an enemy regiment to attack it, or the ground to march there. The bar at the bottom
  gives the other orders.
- **Keyboard / pad:** Left/Right choose a regiment, Up/Down choose an order on the bar, Q/W (LB/RB) choose the enemy to
  attack, OK gives the order. The bar holds Hold, Advance, Charge, Volley, Wheel and Fall back; March to a point and
  selecting several regiments at once need a mouse or touch.
- **Pause and resume:** Esc or X on a keyboard, B on a pad. Orders can be given while paused.
- **Speed up three times:** hold Shift on a keyboard, X on a pad.
- OK or a click on the war record: back to the map.

## Script calls

- `Vanguard.battle({...})`: start a battle from a Script command, with any of the command's arguments. An army may be a
  struct list, a plain array of `{name, role, count}`, or a compact line `role:count:Name`, regiments separated by
  commas (underscores in a name are spaces), e.g.
  `Vanguard.battle({ seed: 7, enemyName: 'The Red Host', enemyArmy: 'foot:50:Raiders,pike:30:Spears,horse:20:Riders' })`.
- `Vanguard.lastResult()`: the last battle: `{winner, seconds, sides, regiments, orders, flankHits}` (winner 0 = the
  player's army, 1 = the enemy, -1 = neither). Saved with the game.
- `Vanguard.isOpen()`: true while a battle is on screen.

## What it touches

- Your project files: never. It adds one scene (`Scene_Vanguard`) and one plugin command, and patches no engine method.
- Your save files: one small record (`$gameSystem._csafVanguard`, versioned), created the first time a battle is fought.
  A save made before the plugin was installed loads as before.
- Frame cost: with 480 soldiers on the field in watch mode (the enemy commander's rules giving both armies their orders,
  so the cards and the command bar are hidden), the whole battle is drawn in about four draw calls a frame, and the
  battle reads no pixels while it runs (both measured in MZ's own runtime).
- Type: every word is set in Palatino Linotype or Book Antiqua, falling back to Georgia or the system serif where
  neither is installed (most Android and Linux players), so text there looks a little different from the store images.

## Compatibility

Vanguard replaces nothing: it adds its own scene and draws everything in it itself, so plugins that restyle MZ's windows,
battles or menus do not reach it and it does not reach them. It opens from any event and returns to the same map, like
the shop or the menu. Tested in RPG Maker MZ's own runtime (the `rmmz_*.js` scripts), in a new project, from the
shipped download. It has not been tested with every third-party plugin; if one clashes, tell us on the store page.
RPG Maker MZ only.

## Written with AI assistance

The code, the store images and the cover were produced with AI assistance. So were the words the battle shows your
players: the order names and control hints, FLANKED, WAVERING, BROKEN, RALLIED and CHARGE, the call to arms, and the
war record's headings and its lines (for example "Black Pikes broke").
