# Arcade Nights — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Arcade Nights  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-11-30


---

# Arcade Nights v1.0.0 for RPG Maker MZ

Three complete arcade minigames that use your own cast: falling-block duels against your NPCs, dig-and-dodge boulder caves for your hero, and Punch-Out!!-style boxing against the enemies of your database.

- **Scree**: a two-board falling-block duel against any NPC. Three rule sets (colour chains, threes, lines), five piece sets, three rooms, a computer opponent at four strengths with three temperaments. Every clear buries the loser in rubble.
- **Rockfall**: a cave your hero digs through. Dirt, boulders and gems that fall and roll when you undermine them, cave things that crawl the walls, six caves of different structure, and every cave proven solvable before you see it.
- **Southpaw**: a boxing ring. Any enemy steps in, posed from its own battler image as a bending mesh, with punches made from its own skills; your hero fights from behind with drawn gloves.

No image files ship with it. Every board, piece, cave, ring, glove and letter on screen is drawn by the plugins. The cast is yours: your NPCs' faces, your actors' walking sprites, your enemies' battler images.

## Install

1. Copy the ten files in `js/plugins` into your project's `js/plugins` folder. You can install only the games you want: `ArcadeNightsCore.js` is always needed, then each game is three files (Scree: `Scree.js`, `ScreeCore.js`, `ScreeDraw.js`; Rockfall: `Rockfall.js`, `RockfallCore.js`, `RockfallDraw.js`; Southpaw: `Southpaw.js`, `SouthpawCore.js`, `SouthpawDraw.js`).
2. In the Plugin Manager, add `ArcadeNightsCore` first, then each game's files. If the order is wrong, each game finds its other files when it is first used, so the game still runs.
3. From any event, use a plugin command: **Scree: Duel**, **Rockfall: Dig** or **Southpaw: Bout**.

## Compatibility

- RPG Maker MZ 1.x. Tested in the MZ 1.10.0 runtime, headless.
- Each game is its own scene, pushed by its plugin command and popped when it ends. Arcade Nights extends no engine function and replaces none, so it sits beside VisuStella MZ Core Engine and the stock scripts without touching them.
- Sound effects are names from your own `audio/se` folder, set in each game's parameters (the defaults are the stock MZ names).

## Scree: falling-block duels

**Plugin command: Scree: Duel.** Rules, opponent name, face (any face graphic and index), strength 1 to 4, temperament, piece set, room, fall speed 1 to 5, rounds to win 1 to 3, seed, wager, demo.

| Rules | What falls | What clears |
| --- | --- | --- |
| chains | pairs of coloured stones | four or more touching of one colour; a clear that sets off another is a chain |
| threes | columns of three | three or more in a row of one colour, across, down or diagonal |
| lines | four-cell pieces | a full row |

- **Rubble.** Every clear sends rubble to the other board. It lands after your next placement that clears nothing, and breaks when a clear happens beside it (in lines it rises from the floor and clears with its row). An attack first cancels rubble already coming at you.
- **The same pieces.** Both boards are dealt the same sequence, decided by the seed.
- **Margin time.** After 90 seconds the fall speeds up every 30 seconds and attacks grow, so every duel ends.
- **The opponent.** Strength sets how long it thinks, how fast it moves, how often it slips, and from strength 3 whether it looks one piece ahead. Temperament: **chainer** holds stones back to fire a long chain, **rusher** attacks at once, **careful** keeps a low, clean board.
- **Piece sets:** stones, jelly (blobs that fuse with touching neighbours of their colour), gems, runes, embers. Every colour also has its own shape (round, diamond, triangle, square, star, hexagon, crescent), so the boards read without colour vision.
- **Rooms:** tavern, shrine, harbour. The opponent's face sits lit between the boards: it trembles and sweats as its stack climbs and jolts when rubble lands on it.
- **Controls.** Left/right move, down drops faster, up drops at once, OK turns one way and Cancel the other. Touch: tap the left or right third of your board to move, the middle to turn, swipe down to drop.

## Rockfall: dig-and-dodge caves

**Plugin command: Rockfall: Dig.** Cave, difficulty 1 to 5, time limit, seed, digger (0 = party leader), an item paid on a clear, demo.

- **The rules.** A boulder or gem with empty space under it falls. One that is already falling crushes the digger. One that is resting on the digger's head stays put: the digger holds it up, and it falls only when the digger steps out from under it (so never dig straight down from under a boulder). A resting boulder or gem on a rounded top (another boulder or gem, or a wall) rolls off sideways when there is room, left first. Walk into a resting boulder twice to push it into an empty space. Hold OK with a direction to grab a gem or dig without stepping in.
- **The exit** is barred until the gem quota is taken.
- **Cave things** crawl along the walls. Touching one ends the dig. Drop a boulder on one and it bursts into gems.
- **Six caves:** mine (timbered shafts and galleries), ice (everything is rounded, so stones roll off anything), crypt (walled chambers in the dark), crystal (diagonal veins, more gems), lava (a flow that creeps into open tunnels; never stand beside it), flooded (the water rises; stay above it).
- **Every cave is solvable.** Before you see a cave, the plugin's own autopilot plays it with the same rules: it gathers the gems it can reach, the quota is set no higher than that, and it must then take the quota and reach the exit alive in time. A cave that fails is laid out again, up to 41 times; if none of those passes, the next easier difficulty is laid out with the same seed (in testing, 2 of 360 seeds at difficulty 5 stepped down to 4). The same seed is always the same cave.
- **The digger** is the actor's own walking sprite. The crypt, mine and flooded caves are dark except for the light around the digger.
- **Controls.** Arrow keys move and dig, OK + a direction grabs. Touch: hold a finger on the side of the digger you want to go.

## Southpaw: boxing

**Plugin command: Southpaw: Bout.** Opponent (an enemy of your database), ring, strength 1 to 4, rounds 1 to 5, seconds per round, hero (0 = party leader), seed, wager, demo.

- **The opponent** is drawn from its own front-view battler image, posed by the plugin as a bending mesh: it bobs, leans before each punch (the tell, with a glow in the punch's element colour), winds up, lunges at the camera, recoils when hit, staggers when countered and falls on a knockdown. Big images are fitted to the ring.
- **Its punches come from its own skills.** Its damaging skills become a jab, hooks, uppercuts and, from the strongest, a special. An enemy with no damaging skills boxes with a jab and a hook. A skill's punch power is read from what the database declares (Attack is the weakest; MP and TP cost, repeats and an element add to it); damage formulas are never guessed.
- **Defence.** Sidestep left or right, duck, or hold block. Ducking does not beat an uppercut. A block takes a quarter of a punch, costs a heart, and does not stop the special.
- **Counters and stars.** A punch that lands late in the opponent's tell, thrown from a set stance, is a counter: it staggers them and earns a star (up to three). A punch thrown early in the tell, or out of a flurry, meets their guard. A star punch spends every star at once and is named after your hero's strongest skill.
- **Hearts.** Blocked and taken punches cost hearts. With none left your hero is winded and cannot punch for a moment.
- **The bout.** Rounds with a bell; between rounds another party member gives a tip read from the opponent's hardest punch. Three knockdowns in a round is a TKO, a ten count is a KO; after the last round the judges score the damage. Get up from a knockdown by pressing OK fast.
- **Strength** sets how long the tells are (never shorter than 30, 26, 22 or 20 frames), how often it punches and chains combos, how often it guards, and at strength 4, feints. Jab it while it is idle and it covers up and answers with its fastest punch.
- **Rings:** arena, tavern, castle, harbour, cave, temple. The canvas prints the ring's own word, or the word in the parameter **Word printed on the ring**.
- **Controls.** Left/right sidestep, down ducks, up blocks (hold), OK jabs, Cancel hooks, down + OK is a body blow, Shift or Page Down throws a star punch. Touch: tap the left or right third to sidestep, the middle to jab, swipe up for a star punch.

## Results and wagers

| Game | Variables | Switch | Paid |
| --- | --- | --- | --- |
| Scree | won (1/0), best chain, score | ON when won | wager: a gold stake lost on a loss; gold and/or an item won |
| Rockfall | gems taken, seconds left (0 if failed) | ON when the exit is reached | gold per gem taken; an item on a clear |
| Southpaw | won (1/0), knockdowns scored | ON when won | wager: a gold stake lost on a loss; gold and/or an item won |

Each game can also run a common event after it ends. Set the variable, switch and common event ids in each game's parameters (0 = not used).

## Demo and attract mode

Turn **Demo** on and the computer plays: two CPUs duel, the autopilot digs, the hero boxes itself. Turn **Demo loops** on as well and it plays on, one duel, cave or bout after another, until OK or Cancel is pressed. Demo games write no results.

## Saves

A small record of plays, wins and best results for each game is kept in the save (`$gameSystem._csafArcade`, versioned). Removing the plugins leaves saves loadable.

## Things to know

- The same seed always gives the same duel, cave or bout. Leave the seed blank for a new one each time.
- Nothing is drawn during play: every board, cave, ring and letter is drawn once when the game opens and only moved after that. The only things drawn later are the cards that appear between rounds and at the end.
- These are scenes, not map events: the map waits while a game is open and resumes when it closes.

## Files

| File | What it is |
| --- | --- |
| `ArcadeNightsCore.js` | the shared lettering, colours, results, wagers and save record |
| `Scree.js`, `ScreeCore.js`, `ScreeDraw.js` | the duel: scene and commands, rules and CPU, art |
| `Rockfall.js`, `RockfallCore.js`, `RockfallDraw.js` | the caves: scene and commands, rules and autopilot, art |
| `Southpaw.js`, `SouthpawCore.js`, `SouthpawDraw.js` | the ring: scene and commands, bout and punches, art |

## Credits and terms

Core Systems Asset Factory, https://csaf.itch.io. Terms of use: `LICENSE.txt`. Written with AI assistance.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
