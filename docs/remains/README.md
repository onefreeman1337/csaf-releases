# Remains — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Remains  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-remains  
**Docs published:** 2026-11-30


---

# Remains v1.0.0 for RPG Maker MZ

Bodies that stay where they fell, struck from your own character sprites, with a stain on the ground and a decay that is saved with the game.

When a marked map event is erased, Remains lays that event's own sprite down where it stood: on its side, face down, sprawled, sat slumped, as a scorched husk or frozen in ice. A stain spreads under it (blood, ichor, ash, slime, oil or frost). Then it ages as the party walks: flies, then picked, then bones, then a faint mark, then gone. Leave the map and come back and the bodies are still there.

No image files ship with it. Every body, stain and decay stage is made from the character's own walking sheet when it is first needed.

## Install

1. Copy `js/plugins/PostureCore.js`, `js/plugins/RemainsCore.js` and `js/plugins/Remains.js` into your project's `js/plugins` folder.
2. In the Plugin Manager, add them in this order: **PostureCore, RemainsCore, Remains**.
3. Mark an event: write `<Remains>` in its Note box. When that event is erased (the event command Erase Event), it leaves a body.

PostureCore.js is the same file Posture ships, byte for byte. If you own Posture or Knack, keep one copy.

## Compatibility

- RPG Maker MZ 1.x. Tested in the MZ 1.8 runtime, headless.
- Works beside VisuStella MZ Core Engine and the stock scripts: Remains adds sprites to the map's own tilemap and extends five engine functions, calling the original each time (listed below). It replaces none.
- Load order: PostureCore, RemainsCore, Remains. If the order is wrong, Remains finds its core when it is first used, so the game still runs.

Engine functions Remains extends (the original is always called): `Game_Event.prototype.erase`, `Game_Action.prototype.executeDamage`, `BattleManager.setup`, `Spriteset_Map.prototype.createCharacters`, `Spriteset_Map.prototype.update`.

## Note tags (event Note box)

| Tag | What it does |
| --- | --- |
| `<Remains>` | Lay a body when this event is erased. |
| `<Remains: sprawled ichor>` | The same, with this fall and this ground. Either word may be left out. |

## Falls

| Fall | How the body lies |
| --- | --- |
| slumped | on its side, knees drawn up |
| facedown | face down, legs parted |
| sprawled | on its back, arms and legs flung wide |
| against | sat slumped, head lolled to one side |
| husk | a scorched husk, curled, embers and smoke |
| frozen | standing, glazed in a block of ice |

## Grounds

| Ground | What is drawn |
| --- | --- |
| blood | a pool with a dragged smear and drops |
| ichor | a pool with bubbles |
| ash | a radial scorch with streaks and flecks |
| slime | a glossy blob with strands to smaller blobs |
| oil | a dark pool with a rainbow sheen |
| frost | a six-armed rime on frosted ground |

## Stages

| Stage | What changes |
| --- | --- |
| fresh | the body as it fell; the stain wet and glossy |
| flies | the colour drains; flies circle (a frozen body cracks and drips instead) |
| picked | wounds open and the outline frays; the stain dries and cracks |
| bones | a skeleton laid out on the proportions of the body it replaces |
| gone | a faint mark on the ground, then the remains are removed |

## How it died

If the event started a battle (Battle Processing) and the last enemy fell to an element named in the parameters, that element picks the body:

- Fire, Thunder: a scorched husk on ash.
- Ice: frozen, on frost.
- Darkness: ichor on the ground.

A note tag always wins over the element. The element names are parameters, so your own elements work too.

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Default fall | slumped | The fall when neither the note tag nor the element says. |
| Default ground | blood | The ground when neither the note tag nor the element says. |
| Age by | steps | What the decay clock counts: party steps, minutes of play time, or a game variable. |
| Age variable | 0 | With Age by = variable: the variable your game counts days in. |
| Fresh for | 30 | How long a body stays fresh, in the Age by unit. |
| Flies for | 60 | How long the flies stage lasts. |
| Picked for | 120 | How long the picked stage lasts. |
| Bones for | 300 | How long the bones stage lasts. |
| Mark for | 150 | How long the last faint mark stays before the remains are removed. |
| Max per map | 40 | The most remains one map keeps; the oldest goes first. |
| Animate | true | Flies circle, smoke rises, a thawing block drips. Off = still pictures. |
| Frames per step | 10 | Frames between animation steps. |
| Fire elements | Fire, Thunder | Element names whose killing blow leaves a husk on ash. |
| Ice elements | Ice | Element names whose killing blow leaves a frozen body on frost. |
| Ichor elements | Darkness | Element names whose killing blow leaves ichor. |

With the defaults, a body is fresh for 30 steps, has flies until step 90, is picked until step 210, is bones until step 510 and is gone at step 660.

## Plugin commands

| Command | What it does |
| --- | --- |
| Lay body (event) | Lays an event down where it stands, with its own sprite. Event ID 0 = this event. Fall and Ground default to auto (note tag, then element, then the defaults). Start stage lets you lay it already aged. Erase the event: on for a death, off to leave a copy. |
| Lay body (any sprite) | Lays any character sprite on any tile of this map: set dressing with no event. A battlefield of bones in one event. |
| Age remains | Moves the decay clock forward (a time skip, a night at the inn). Scope: this map or all maps. |
| Clear remains | Removes remains (the bodies are buried). Scope: this map or all maps. |

## Chase events and action battle

An enemy that dies without a battle, such as an on-map chase event or an action battle plugin's enemy, uses the command Lay body (event) or the script call:

```
CsafRemains.lay(eventId, 'husk', 'ash')
```

## Script calls

| Call | What it does |
| --- | --- |
| `CsafRemains.lay(eventId, fall, ground, stage)` | Lay an event down and erase it. |
| `CsafRemains.layAt(name, index, x, y, direction, fall, ground, stage)` | Lay any sprite down on a tile. |
| `CsafRemains.count()` | Remains on this map. |
| `CsafRemains.age(amount)` | Age this map's remains. |
| `CsafRemains.clear()` | Remove this map's remains. |

## Things to know

- Bodies never block the way and are never interacted with. They are pictures on the ground, drawn below characters, not events.
- Erase Event only lasts until the map is reloaded; that is how MZ works. The body stays, and the erased event comes back when the player re-enters. To keep an enemy dead, also turn on a self switch on a page with no image, as you would without Remains.
- A tile event (one drawn with a tile instead of a character) has no sprite to lay down, so it leaves nothing.
- A lying body's head points left for an event that faced down or left, and right for one that faced right or up.
- The save holds where each body lies and how it fell, about 110 bytes a body. It never holds an image.
- A save made before you installed Remains loads with no remains.
- Every random choice comes from a seed kept with the body, so a body looks the same each time it is drawn.

## Files

- `js/plugins/PostureCore.js`: measures a figure from its walking sheet (shared with Posture).
- `js/plugins/RemainsCore.js`: strikes the bodies, stains and stages.
- `js/plugins/Remains.js`: the plugin you configure.
- `LICENSE.txt`

## Credits and terms

Core Systems Asset Factory. Commercial and non-commercial use in RPG Maker projects; see LICENSE.txt. Written with AI assistance.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
