# Scoreline: Sports Scoreboard and Match HUD UI Kit — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Scoreline: Sports Scoreboard and Match HUD UI Kit  
**Engine:** Cross-engine UI/GUI kits generated from ONE theme spec by Kernel/ui/uikit_gen.js: pixel (hard pixels, palette-closed) and HD (SVG via headless Chrome) atlases + per-cell PNGs + atlas.json, exported as a Godot 4 Theme + self-screenshotting demo, Unity .meta spriteBorder + USS, Unreal margin CSV, GameMaker nine-slice JSON, RPG Maker MZ 192x192 Window.png and a Ren'Py gui/ set; PROVEN by Wings/UIKits/Tools/uikit_gate.js (stretch test at five sizes with zero edge drift, native redraw match, the widget x state matrix counted, contrast >= 4.5:1, a headless Godot screenshot the agent then LOOKS at). See Wings/UIKits/CLAUDE.md.  
**Store page:** https://csaf.itch.io/scoreline-sports-scoreboard-ui-kit  
**Docs published:** 2026-12-05


---

# Scoreline: Sports Scoreboard and Match HUD UI Kit

A sports scoreboard and match HUD kit, stadium night: deep navy panels in a steel board frame, and over each top corner of every heavy frame a floodlight bank on a mast; a broadcast scorebug strip, an LED stadium board with amber 7-segment digits, home red and away blue. Finished PNG atlases with 9-slice margins, rendered from one specification into every format below. Six sports carry their own scoring state as widgets: soccer, basketball, American football, volleyball, baseball and ice hockey.

- **127 distinct widgets, 208 widget-state images** per mode (a widget is one element, for example the period tab; a
  widget-state image is that element in one state or one animation frame, for example the period tab active).
- **The frame is a stadium board:** a lit and dark steel bevel round a dark keyline and a navy panel, with a floodlight bank (a lamp
  housing, a warm lit rim, two rows of four lamps) on a steel mast over each top corner, on the window, the dialogue box, the portrait frame, the LED scoreboard and the match card (`dialogue_box` margins
  18 / 17 / 19 / 8, left / top / right / bottom). The banks rise into headroom above the frame's top edge; every bank, mast and
  shadow sits inside the corner squares of the 9-slice, so a frame stretches to any size and the lights stay exactly as drawn.
- **The Scoreline set (69 widgets):**
  - `scoreboard_panel` (64 x 48, 9-slice): the LED stadium board, the floodlight frame round a near-black LED face.
    `match_panel` (72 x 56, 9-slice): a match centre card with a steel title bar.
  - The broadcast scorebug (each stretches in WIDTH): `scorebug_bar`, `team_home`, `team_away`, `score_box`, `clock_box`; `period_tab`
    (28 x 13, normal, hover, active, disabled) for "1st", "Q3", "P2", "SET 4", "TOP 7". Every caption is your text.
  - 12 LED pieces (8 x 13, the colon 4 x 13): `led_0`, `led_1`, `led_2`, `led_3`, `led_4`, `led_5`, `led_6`, `led_7`, `led_8`, `led_9`, `led_colon`, `led_blank`; 7 segments, the unlit ones faintly visible.
  - 6 balls (12 x 12): `ball_soccer`, `ball_basketball`, `ball_football`, `ball_volleyball`, `ball_baseball`, `puck`.
  - Soccer: `stoppage_tag`, `card_yellow`, `card_red`, `sub_in`, `sub_out`. Basketball: `shot_clock`, `foul_pip_on`, `foul_pip_off`, `bonus_tag`, `poss_left`, `poss_right`.
  - American football: `down_tag`, `timeout_on`, `timeout_off`, `flag_penalty`, `field_track`, `field_marker` (`field_track` stretches in WIDTH, its
    end zones in the end margins). Volleyball: `set_won`, `set_open`, `serve_dot`, `rotation_court`.
  - Baseball: `base_on`, `base_off`, `count_ball`, `count_strike`, `count_out`, `count_off`, `inning_top`, `inning_bottom`. Ice hockey: `pp_tag`, `penalty_row`, `empty_net_tag`.
  - Match screens: `lineup_row` and `standings_row` (normal, hover, selected, disabled), `bracket_node` (normal, hover, selected, disabled, winner), `jersey_home`, `jersey_away`, `compare_track`, `compare_fill_home`, `compare_fill_away`, `goal_banner`, `replay_tag`,
    `live_dot` (2 frames).
- **The full widget set:** panels and frames, buttons, checkboxes, radios, toggles, slider, tabs, text field, dropdown,
  dialogue box with name plate, tooltip, HP / MP / XP / stamina / boss bars, inventory slot, scrollbar, cursors, hearts,
  star, coin.
- **58 of the widgets are 9-slice**: stretch them and the corners stay crisp. Every 9-slice was rendered stretched and tiled at five
  sizes and compared with the widget drawn natively at that size: 0 pixels of edge drift. The fixed pieces are single images (draw
  them at their size, or scale them by whole numbers in pixel mode).
- Every text colour was measured against the fill it sits on: at least 4.5:1 contrast.
- **Pixel mode AND HD mode.** Pixel: hard pixels, every pixel a theme colour (the dark overlay panel uses a translucent colour declared in `theme.json`). HD: the same design at 3x; curved edges (the rounded buttons, toggles, radios, checkboxes and slots, for example) are anti-aliased, and every Scoreline set widget, drawn from straight edges and pixel pictures, is the pixel art at exactly 3x.
- A pixel typeface drawn by the same generator (printable ASCII), used by the Godot themes and the demo.

## Using the Scoreline set

**Godot 4:** the board, the card, the strip, the plates, the tags and the tracks are PanelContainer variations (`ScoreboardPanel`,
`MatchPanel`, `ScorebugBar`, `TeamHome`, `TeamAway`, `ScoreBox`, `ClockBox`, `StoppageTag`, `ShotClock`, `BonusTag`, `DownTag`, `PpTag`,
`PenaltyRow`, `EmptyNetTag`, `GoalBanner`, `CompareTrack`, `CompareFillHome`, `CompareFillAway`, `FieldTrack`), each text-bearing one with a
Label variation carrying its measured ink (`ScorebugLabel`, `TeamHomeLabel` ...). `PeriodTab`, `LineupRow`, `StandingsRow` and `BracketNode` are
toggle Buttons (pressed = active / selected / winner; minimum size of the period tab 28 x 13 in pixel mode, 84 x 39 in HD).
Every LED piece, ball, pip, card, arrow, base, jersey and icon is a theme icon of type `UiKit`: `th.get_icon("led_7", "UiKit")`,
`th.get_icon("live_dot_frame1", "UiKit")`. The demo (`godot/demo/demo.gd`, functions `_score` and `_score_taste`) is the worked example: it
builds the stadium board with LED digits, six scorebugs, the lineup, the compare bars, the goal banner, a strip of bars, a checkbox, a
toggle and a slider, two standings rows and two bracket nodes. `MatchPanel` is in both themes but not on the demo screen.

**Other engines** (files for these; see "What was run" below): every stretching piece is a 9-slice with the margins in `atlas.json` and the
engine files listed below; the LED pieces, balls, pips, icons and animation frames are plain sprites. No game logic ships for any engine.

## What is in the folder

| Folder | What |
| --- | --- |
| `theme.json` | the one specification every file was generated from (colours, the floodlight frames, the Scoreline set) |
| `pixel/` | `atlas.png` + `atlas.json` (every widget, state, region, 9-slice margin and text colour), `sprites/` one PNG per widget-state with a Unity `.meta` beside it |
| `hd/` | the same at 3x |
| `godot/` | a runnable Godot 4 project: themes (`uikit/scoreline/pixel/theme_pixel.tres`, `uikit/scoreline/hd/theme_hd.tres`), the typeface, and a demo scene |
| `unity/` | UI Toolkit stylesheets (`.uss`) with 9-slice values (for example `.uikit-panel-window`) |
| `unreal/` | `brush_margins.csv`: Draw As Box margins in pixels and as 0..1 fractions |
| `gamemaker/` | `nineslice.json`: nine-slice values for every sprite |
| `rpgmaker_mz/` | `img/system/Window.png`: a standard 192x192 MZ windowskin with the floodlight frame |
| `renpy/` | `game/gui/` images under the default Ren'Py 1080p names + `gui_values.rpy.txt` |

## What was run, and in which engine

The files for every engine are generated from the same atlas and checked against it. They were RUN in these engines:

- **Godot 4.7.2**: the demo project in godot/ was imported and run (Windows, Compatibility renderer): its match night screen (the LED stadium board stretched across the column with the floodlight banks on its top corners, KITES and MOTHS over LED digits 2 : 1 and the LED clock 78:12, a period tab and the live dot (demo.gd swaps its two frames on a half-second timer); six scorebugs, one per sport, each with its own scoring state; a lineup beside two compare bars; the goal banner; stamina, form, morale and power bars, a checkbox, a toggle and a slider; two standings rows and a cup tie) was built from the kit's themes; every themed control resolved to the kit's textures, the demo fits a 1080p desktop, and the screenshot was checked. A blank Godot project then used only the theme folder, as a buyer would: period tabs holding 1st, Q3, P2, SET 4 and TOP 7, team plates holding a 3-letter code, score boxes holding a digit, the clock plate holding 78:12, the scorebug strip and the LED board stretched wide, the field track, a lineup row and the compare track stretched wide.
- **RPG Maker MZ**: rpgmaker_mz/img/system/Window.png was copied over img/system/Window.png of a blank MZ project and run in the MZ runtime; MZ loaded the file pixel for pixel, all 32 text colours came from its swatches, and a message window with a name box opened and paused on it, its floodlight frame corners drawn exactly as shipped; 0 page errors; the screenshot was checked.

For the other engines the files are provided and checked for consistency with `atlas.json` (same regions, same 9-slice
margins); they have not been opened in that engine by us, so treat the steps above and below as the documented way to
import them.

## Engine notes

## Godot 4 (Scoreline: Sports Scoreboard and Match HUD UI Kit)

The `godot/` folder is a complete Godot 4 project. Open `godot/project.godot` to see every widget running before you copy
anything: the demo builds the same screen twice, once with the pixel theme and once with the HD theme.

1. Copy `godot/uikit/scoreline/` into your project (keep the folder; the themes point at
   `res://uikit/scoreline/<mode>/atlas.png`). If you move it, open each `.tres` in a text editor and change that path.
2. Assign a theme: select your root Control, set **Theme** to `uikit/scoreline/pixel/theme_pixel.tres` (pixel art games)
   or `uikit/scoreline/hd/theme_hd.tres` (high-resolution games). Every child control inherits it.
3. **Pixel theme only:** set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to
   **Nearest**, or the pixel art will blur. Use an integer stretch (Project Settings > Display > Window > Stretch:
   mode `canvas_items` or `viewport`, scale mode `integer`).
4. Styled out of the box: Button, OptionButton, CheckBox, CheckButton (toggle), LineEdit, ProgressBar, HSlider,
   VScrollBar, TabContainer / TabBar, PanelContainer, Panel, PopupMenu, tooltips, Label colours.
5. Extra looks are **theme type variations**. Set a control's **Theme Type Variation** to one of:
   `PrimaryButton`, `DangerButton`, `SquareButton`, `KeyCap`, `CloseButton`, `ArrowLeftButton`, `ArrowRightButton`
   (Button) · `HpBar`, `MpBar`, `XpBar`, `StaminaBar`, `BossBar` (ProgressBar) · `DialogueBox`, `NamePlate`,
   `InsetPanel`, `HeaderPanel`, `TitleBar`, `CardPanel`, `DarkPanel`, `PopupFrame`, `PortraitFrame`, `MinimapFrame`,
   `ThinFrame`, `InventorySlot`, `TooltipFrame` (PanelContainer) · `NamePlateLabel`, `HeaderLabel`, `DialogueLabel`,
   `CardLabel`, `TooltipText` (Label).
6. Every panel is a 9-slice (`StyleBoxTexture` with texture margins), so it can be any size. Bars, tracks, the title bar
   and the dropdown stretch horizontally only: keep their height at the native height listed in `pixel/atlas.json`.
   **ProgressBar: untick Show Percentage.** Godot shows it by default, and the percentage label is taller than the
   kit's bars (8 px pixel, 24 px HD), so the bar grows and the fill overhangs its frame. Put a Label beside the bar
   instead, as the demo does (`HP 72/100`).
7. Cursors, hearts, the coin, the star, the notice badge and the dialogue advance arrow are **theme icons** of the type
   `UiKit`: `get_theme_icon("heart_full", "UiKit")` from any themed control, or `theme.get_icon("icon_coin", "UiKit")`.
   The advance arrow has two frames, `advance_arrow_frame0` and `advance_arrow_frame1`. The single files are also in
   `pixel/sprites/` and `hd/sprites/`.
8. **Typeface.** Both themes set the kit's own pixel typeface as the default font: a ready-made `FontFile` resource
   in `godot/uikit/scoreline/font/` (`scoreline_pixel.tres` at size 11, `scoreline_hd.tres` at size 33, the
   same face at 3x). It needs no import step. Keep the theme's default font size (11 pixel, 33 HD): a bitmap face is
   drawn crisp at its own size. Covers printable ASCII (letters, digits, punctuation); to use your own font instead,
   set **Default Font** on the theme.

## Unity (Scoreline: Sports Scoreboard and Match HUD UI Kit)

1. Copy `pixel/sprites/` (pixel art projects) or `hd/sprites/` (high-resolution projects) into your `Assets/` folder,
   **with the `.meta` files next to the PNGs**. The metas import each file as a Sprite (2D and UI) with its 9-slice
   border already set (`spriteBorder`), Point filtering for pixel art, Bilinear for HD, and no mipmaps.
2. If your project already used those file names, Unity may assign new GUIDs; the borders are also listed in
   `unreal/brush_margins.csv` (pixel values, left/top/right/bottom) so you can type them into the Sprite Editor's
   Border fields.
3. **uGUI (Canvas):** put the sprite on an **Image** and set **Image Type: Sliced**. For buttons, set the Button's
   Transition to **Sprite Swap** and use the `__hover`, `__pressed` and `__disabled` files of the same widget.
4. **UI Toolkit:** copy `unity/uikit_pixel.uss` (or `uikit_hd.uss`) next to the sprite folder you copied, keeping the
   relative path `../pixel/sprites/` (or `../hd/sprites/`), add it to your UXML's style sheets and use the classes
   `uikit-button`, `uikit-button-primary`, `uikit-button-danger`, `uikit-panel-window`, `uikit-dialogue-box`,
   `uikit-nameplate`, `uikit-text-field` and others listed in the file. The `-unity-slice-*` values are the 9-slice.
5. Pixel art: set **Pixels Per Unit** to match your game (the metas use 16 for pixel, 100 for HD) and set the Canvas
   Scaler to an integer scale factor so pixels stay square.
6. Bars, tracks, the title bar and the dropdown are horizontal-only slices: keep their native height.

## Unreal Engine 5 (Scoreline: Sports Scoreboard and Match HUD UI Kit)

1. Drag the PNGs from `hd/sprites/` (or `pixel/sprites/`) into the Content Browser. For pixel art, open each texture
   (or select them all and use **Asset Actions > Bulk Edit via Property Matrix**) and set **Filter: Nearest**,
   **Texture Group: UI**, **Mip Gen Settings: NoMipmaps**, **Compression: UserInterface2D (RGBA)**.
2. In a UMG widget, set an Image's or Border's brush to the texture, **Draw As: Box**, and type the **Margin** values
   from `unreal/brush_margins.csv`: the columns `margin_left` .. `margin_bottom` are already the 0..1 fractions UMG
   expects (pixel values are in the `_px` columns).
3. Buttons: set the Button's Style Normal / Hovered / Pressed / Disabled brushes to the `__normal`, `__hover`,
   `__pressed` and `__disabled` textures of one widget, each Draw As Box with the same margins.
4. Progress bars: Background Image = `bar_frame`, Fill Image = `bar_hp_fill` (or mp, xp, stamina, boss), both Draw As
   Box with their margins; keep the native height.
5. Text colours that pass a 4.5:1 contrast check against each fill are in `hd/atlas.json` (`textColor` per state).

## GameMaker (Scoreline: Sports Scoreboard and Match HUD UI Kit)

1. Create a sprite per file you want (Resources > Create Sprite > Import) from `pixel/sprites/` or `hd/sprites/`.
   `gamemaker/nineslice.json` lists a suggested sprite name, the file, its size and its nine-slice values for every
   cell.
2. Nine-slice: open the sprite, click **Nine Slice**, tick **Enabled** and enter Left / Top / Right / Bottom from
   `nineslice.json`. Leave the guides on **Stretch** (the edges are built so Stretch and Repeat give the same pixels).
3. Draw at any size with `draw_sprite_stretched(spr_..., 0, x, y, w, h);` the corners stay crisp.
4. Pixel art: in Game Options, untick **Interpolate colours between pixels**, and keep the camera at an integer scale.
5. Button states: the `_normal`, `_hover`, `_pressed` and `_disabled` files of one widget can be frames 0-3 of a single
   sprite (import them in that order) so `image_index` picks the state.
6. Text colours that pass a 4.5:1 contrast check against each fill are in `pixel/atlas.json` (`textColor`).

## RPG Maker MZ (Scoreline: Sports Scoreboard and Match HUD UI Kit)

No plugin needed.

1. Copy `rpgmaker_mz/img/system/Window.png` into your project's `img/system/` folder, replacing the existing
   `Window.png` (keep a backup of the old one). It is a standard 192x192 MZ windowskin: window back, frame with scroll
   arrows, selection cursor, the four-frame "next page" sign and the 32 text colours.
2. Text colours follow MZ's numbering (`\C[n]` in messages): 0 normal text, 16 system, 17 crisis, 18 death,
   19 gauge back, 20-21 HP gauge, 22-23 MP gauge, 24 power up, 25 power down, 28-29 TP gauge.
3. For other UI (HP bars, hearts, portrait frames, buttons in custom scenes), the single files in `pixel/sprites/` are
   ready to load with `ImageManager.loadBitmap`, and `pixel/atlas.json` lists every 9-slice margin.
4. Window opacity and tone are still controlled by MZ's database (System 1 > Window Color) and the window's
   `backOpacity`.
5. MZ draws window text with a dark outline by default (`ColorManager.outlineColor()`, `rgba(0, 0, 0, 0.6)` in MZ's
   own `rmmz_managers.js`). On a light window back the letters therefore look heavier than on a dark one. If you want
   thinner letters on a light skin, use your message plugin's outline option or a small plugin of your own that
   overrides `ColorManager.outlineColor`. This kit ships no plugin.

## Ren'Py (Scoreline: Sports Scoreboard and Match HUD UI Kit)

Made for the default Ren'Py 8 GUI at 1920x1080.

1. Back up your project's `game/gui/` folder, then copy the contents of `renpy/game/gui/` over it. The file names are
   the ones the default GUI template already uses (`textbox.png`, `namebox.png`, `frame.png`, `button/`, `slider/`,
   `scrollbar/`, `bar/`), so no screen code changes are needed for them.
2. Open `renpy/gui_values.rpy.txt`. For each line, find the line with the same name in your `game/gui.rpy` and
   replace it (Ren'Py refuses a variable defined twice, so paste over, never add). These set the text colours and the
   9-slice `Borders(...)` for each framed image.
3. `textbox.png` is drawn at 1860x270 for a 1080p game; if your game is 1280x720, resize it to 1240x180 with nearest
   neighbour or use `hd/sprites/dialogue_box__normal.png` with `Frame(...)` and the borders from `hd/atlas.json`.
4. Delete the `.rpyc` files or use **Force Recompile** in the launcher after replacing `gui.rpy` values.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
