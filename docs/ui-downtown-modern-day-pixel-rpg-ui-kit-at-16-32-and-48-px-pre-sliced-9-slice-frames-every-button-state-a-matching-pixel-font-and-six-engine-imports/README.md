# Downtown: Modern-Day Pixel RPG UI Kit — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Downtown: Modern-Day Pixel RPG UI Kit  
**Engine:** Cross-engine UI/GUI kits generated from ONE theme spec by Kernel/ui/uikit_gen.js: pixel (hard pixels, palette-closed) and HD (SVG via headless Chrome) atlases + per-cell PNGs + atlas.json, exported as a Godot 4 Theme + self-screenshotting demo, Unity .meta spriteBorder + USS, Unreal margin CSV, GameMaker nine-slice JSON, RPG Maker MZ 192x192 Window.png and a Ren'Py gui/ set; PROVEN by Wings/UIKits/Tools/uikit_gate.js (stretch test at five sizes with zero edge drift, native redraw match, the widget x state matrix counted, contrast >= 4.5:1, a headless Godot screenshot the agent then LOOKS at). See Wings/UIKits/CLAUDE.md.  
**Store page:** https://csaf.itch.io/downtown-modern-pixel-ui-kit  
**Docs published:** 2026-12-16


---

# Downtown: Modern-Day Pixel RPG UI Kit

A modern-day city UI kit: the city at street level. Asphalt-dark street-sign frames with a white reflective line and two steel sign clips, a teal street-name sign, a shop receipt, a sticky note, a transit card and a wallet, a folded city map with push pins and place badges, party ID cards, a bus-stop HUD with weather and a traffic light, and comic speech bubbles. Finished PNG atlases with 9-slice margins, rendered from one specification into every format below.

- **111 distinct widgets, 202 widget-state images** per mode (a widget is one element, for example the bag slot; a
  widget-state image is that element in one state or one animation frame, for example the bag slot selected).
- **The frame is a street sign:** a dark outline, a one-unit crosswalk-white reflective line running all the way round just inside
  it, the band, rounded sign corners, and a steel sign clip over each top corner, on the window, the dialogue box, the teal street-name sign and the white notice board; the portrait frame keeps the rounded corners and the line, with no clip over your picture
  (`panel_window` margins 9 / 9 / 10 / 10, left / top / right / bottom). The line is straight along every edge and every
  clip and rounded corner sits inside the corner squares of the 9-slice, so a frame stretches to any size and they stay exactly as drawn.
- **The Downtown set (53 widgets):**
  - Sign and paper panels (9-slice): `sign_panel` (48 x 32, the teal street-name sign, white ink), `notice_panel` (a white notice board inside an asphalt band, dark ink),
    `receipt_paper` (a shop receipt with torn zigzag ends, stretches in HEIGHT only, 80 wide), `sticky_note` (a yellow note with clear tape and a dog-ear),
    `clipboard_panel` (a brown board with a steel clip and a paper sheet).
  - Wallet and transit card: `transit_card` (40 x 26), `wallet_plate` (a leather plate with a folded-wallet stub, stretches in WIDTH, white ink), `coin_city`, `banknote`.
  - Shop and bag: `shop_tag` (a hanging tag with its punched hole and string, stretches in WIDTH, dark ink), `bag_slot16` (20 x 20, for a 16 px icon) and
    `bag_slot32` (36 x 36, for a 32 px icon), both normal, hover, selected, disabled; `shop_button` (normal, hover, pressed, disabled, stretches in WIDTH), `cart_badge`.
  - The city map: `map_frame` (a folded paper map frame, a flat pale face for your map), the street pieces `street_h` (24 x 5, an avenue, stretches in WIDTH)
    and `street_v` (5 x 24, a cross street, stretches in HEIGHT), push pins `pin_red`, `pin_teal`, `pin_amber`, `pin_home`, `you_are_here` (2 frames),
    and eight place badges: `poi_shop`, `poi_cafe`, `poi_school`, `poi_station`, `poi_park`, `poi_clinic`, `poi_home`, `poi_work`.
  - Quest log and to-do: `todo_check_on`, `todo_check_off` (normal, hover, pressed, disabled: an ink box and a marker tick), `quest_row` (a list row with a bullet, stretches in WIDTH),
    `stamp_done`, `stamp_new` (rubber stamps in the kit's own typeface).
  - Party status: `party_card`, `party_card_active` (72 x 36 ID cards on a lanyard clip, an empty photo window for your portrait), mood faces `mood_happy`, `mood_tired`, `mood_hungry`, `mood_stressed`.
  - Street HUD: `hud_strip` (a bus-stop display strip, stretches in WIDTH, white ink), weather glyphs `wx_sun`, `wx_cloud`, `wx_rain`, `wx_snow`, `wx_night`, `signal_light` (a traffic light, 3 frames),
    `crosswalk_button` (the push-button box, normal, hover, pressed, disabled; pressed = lit).
  - Talk: `speech_bubble` and `thought_bubble` (white comic bubbles, 9-slice, the tail or the dots in the bottom-left corner), `narration_box` (a dark caption strip, stretches in WIDTH).
  - Save: `save_pass` (normal, hover, pressed, disabled; a transit-pass row with its numbered stub on the left, stretches in WIDTH).
  Every caption is your text; no word is baked into any plate (the two stamps read DONE and NEW).
- **The full widget set:** panels and frames, buttons, checkboxes, radios, toggles, slider, tabs, text field, dropdown,
  dialogue box with name plate, tooltip, HP / MP / XP / stamina / boss bars, inventory slot, scrollbar, cursors, hearts,
  star, coin.
- **52 of the widgets are 9-slice**: stretch them and the corners stay crisp. Every 9-slice was rendered stretched and tiled at five
  sizes and compared with the widget drawn natively at that size: 0 pixels of edge drift. The fixed pieces are single images (draw
  them at their size, or scale them by whole numbers in pixel mode).
- Every text colour was measured against the fill it sits on: at least 4.5:1 contrast.
- **Pixel mode AND HD mode.** Pixel: hard pixels, every pixel a theme colour (the dark overlay panel uses translucent colours declared in `theme.json`). HD: the same design at 3x; curved edges (the rounded buttons, toggles, radios, checkboxes and slots of the base set, and the rounded outer corners of the base frame bands) are anti-aliased; everything else in the Downtown set (every reflective line, sign corner, clip, panel, plate, pin, badge, card, glyph and control, drawn from straight edges and pixel pictures) is the pixel art at exactly 3x.
- A pixel typeface drawn by the same generator (printable ASCII), used by the Godot themes and the demo.

## Scales

Pixel at 1x, 2x and 3x (exact nearest-neighbour copies; 1x suits 16 px tile games, 2x 32 px, 3x 48 px) plus an anti-aliased HD set.

- `pixel/` is the source (one unit = one pixel). `pixel_x2/` and `pixel_x3/` hold `atlas.png` and every `sprites/<widget>__<state>.png` scaled by
  whole numbers with no smoothing, and an `atlas.json` with every rectangle and 9-slice margin multiplied by the scale (a top-level `"scale"` and
  `"source": "pixel/"` say so). Use the 9-slice margins from that folder's own `atlas.json`.
- The Godot themes, the Unity `.meta` files, the Unreal CSV, the GameMaker JSON, the MZ windowskin and the Ren'Py set are generated for `pixel/`
  (1x) and `hd/`; the scaled folders carry no engine files of their own (the Unity metas are 1x only). RPG Maker MZ's `Window.png` stays the one
  192 x 192 MZ format (MZ scales windows itself).

## Using the Downtown set

**Godot 4:** the panels and plates are PanelContainer variations (`SignPanel`, `NoticePanel`, `ReceiptPaper`, `StickyNote`, `ClipboardPanel`, `MapFrame`,
`SpeechBubble`, `ThoughtBubble`, `NarrationBox`, `HudStrip`, `WalletPlate`, `ShopTag`, `QuestRow`, `PartyCard`, `PartyCardActive`, `StreetH`, `StreetV`), each text-bearing one with a Label
variation carrying its measured ink (for example `SignPanelLabel`, `ReceiptPaperLabel`, `HudStripLabel`; `PartyCardLabel` for the name on a card).
`ShopButton`, `SavePass` and `CrosswalkButton` are Button variations (four states); `BagSlot16` and `BagSlot32` are toggle Buttons (pressed = selected);
`TodoCheck` is a CheckButton variation whose icons are the ticked and empty boxes. Every pin, badge, glyph, stamp, mood, card, coin and animation frame is a
theme icon of type `UiKit`: `th.get_icon("poi_cafe", "UiKit")`, `th.get_icon("signal_light_frame2", "UiKit")`; the to-do tick and the crosswalk button also
ship as icons in all four states for your own code. The demo (`godot/demo/demo.gd`, functions `_city` and `_city_taste`) is the worked example: it builds the
HUD strip and the wallet, the street-name sign over the city map with its pins and badges, the party cards, the to-do note beside the receipt and the bag
slots, the transit card, a price tag and a save slot, a row of the base kit's bars and toggles, and the dialogue box.

**Other engines** (files for these; see "What was run" below): every stretching piece is a 9-slice with the margins in `atlas.json` and the
engine files listed below; the pins, badges, glyphs, cards and animation frames are plain sprites. No game logic ships for any engine.

## What is in the folder

| Folder | What |
| --- | --- |
| `theme.json` | the one specification every file was generated from (colours, the street-sign frames, the Downtown set) |
| `pixel/` | `atlas.png` + `atlas.json` (every widget, state, region, 9-slice margin and text colour), `sprites/` one PNG per widget-state with a Unity `.meta` beside it |
| `pixel_x2/` | the pixel set at 2x (exact nearest-neighbour), `atlas.json` with every rectangle and margin x 2 |
| `pixel_x3/` | the pixel set at 3x (exact nearest-neighbour), `atlas.json` with every rectangle and margin x 3 |
| `hd/` | the same at 3x, anti-aliased |
| `godot/` | a runnable Godot 4 project: themes (`uikit/downtown/pixel/theme_pixel.tres`, `uikit/downtown/hd/theme_hd.tres`), the typeface, and a demo scene |
| `unity/` | UI Toolkit stylesheets (`.uss`) with 9-slice values (for example `.uikit-panel-window`) |
| `unreal/` | `brush_margins.csv`: Draw As Box margins in pixels and as 0..1 fractions |
| `gamemaker/` | `nineslice.json`: nine-slice values for every sprite |
| `rpgmaker_mz/` | `img/system/Window.png`: a standard 192x192 MZ windowskin with the street-sign frame |
| `renpy/` | `game/gui/` images under the default Ren'Py 1080p names + `gui_values.rpy.txt` |

## What was run, and in which engine

The files for every engine are generated from the same atlas and checked against it. They were RUN in these engines:

- **Godot 4.7.2**: the full kit's demo project (godot/) was imported and run (Windows, Compatibility renderer): its city screen (the HUD strip with the clock and weather glyphs, the wallet plate, the teal MAPLE AVE street sign and a white notice, the city map with place badges, push pins and the you-are-here marker, speech and thought bubbles, three party cards with mood faces, the sticky to-do note with its stamp, the corner shop receipt with the BUY button and bag slots, the transit card, price tag and save pass, the bars, toggle, checkbox and slider, the dialogue box with its name plate) was built from the kit's themes; 68 of 68 themed controls resolved to the kit's textures, the demo fits a 1080p desktop, and the screenshot was checked. A blank Godot 4.7.2 project holding only godot/uikit/downtown/ resolved every stylebox to the kit's textures (324 of 324 checks).
- **RPG Maker MZ**: rpgmaker_mz/img/system/Window.png was copied over img/system/Window.png of a blank MZ project and run in the MZ runtime; MZ loaded the file pixel for pixel (36,864 of 36,864 px), all 32 text colours came from its swatches, and a message window with a name box opened and paused on it, its sign frame corners drawn exactly as shipped (354 of 354 px); 0 page errors; the screenshot was checked. The same run without the install went red on the windowskin, the colours and the corners (the negative control).

For the other engines the files are provided and checked for consistency with `atlas.json` (same regions, same 9-slice
margins); they have not been opened in that engine by us, so treat the steps above and below as the documented way to
import them.

## Engine notes

## Godot 4 (Downtown: Modern-Day Pixel RPG UI Kit)

The `godot/` folder is a complete Godot 4 project. Open `godot/project.godot` to see every widget running before you copy
anything: the demo builds the same screen twice, once with the pixel theme and once with the HD theme.

1. Copy `godot/uikit/downtown/` into your project (keep the folder; the themes point at
   `res://uikit/downtown/<mode>/atlas.png`). If you move it, open each `.tres` in a text editor and change that path.
2. Assign a theme: select your root Control, set **Theme** to `uikit/downtown/pixel/theme_pixel.tres` (pixel art games)
   or `uikit/downtown/hd/theme_hd.tres` (high-resolution games). Every child control inherits it.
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
   in `godot/uikit/downtown/font/` (`downtown_pixel.tres` at size 11, `downtown_hd.tres` at size 33, the
   same face at 3x). It needs no import step. Keep the theme's default font size (11 pixel, 33 HD): a bitmap face is
   drawn crisp at its own size. Covers printable ASCII (letters, digits, punctuation); to use your own font instead,
   set **Default Font** on the theme.

## Unity (Downtown: Modern-Day Pixel RPG UI Kit)

1. Copy `pixel/sprites/` (pixel art projects) or `hd/sprites/` (high-resolution projects) into your `Assets/` folder,
   **with the `.meta` files next to the PNGs**. The metas import each file as a Sprite (2D and UI) with its 9-slice
   border already set (`spriteBorder`), Point filtering for pixel art, Bilinear for HD, and no mipmaps.
2. If your project already used those file names, Unity may assign new GUIDs; the borders are also listed in
   `unreal/brush_margins.csv` (pixel values, left/top/right/bottom) so you can type them into the Sprite Editor's
   Border fields. In the import settings, check that **Mesh Type** reads **Full Rect** (Unity's own 9-slice steps set
   it; **Tight** can break slicing on a Sprite Renderer), then **Apply**.
3. **uGUI (Canvas):** put the sprite on an **Image** and set **Image Type: Sliced**. For buttons, set the Button's
   Transition to **Sprite Swap** and use the `__hover`, `__pressed` and `__disabled` files of the same widget.
4. **UI Toolkit:** copy `unity/uikit_pixel.uss` (or `uikit_hd.uss`) next to the sprite folder you copied, keeping the
   relative path `../pixel/sprites/` (or `../hd/sprites/`), add it to your UXML's style sheets and use the classes
   `uikit-button`, `uikit-button-primary`, `uikit-button-danger`, `uikit-panel-window`, `uikit-dialogue-box`,
   `uikit-nameplate`, `uikit-text-field` and others listed in the file. The `-unity-slice-*` values are the 9-slice.
5. Pixel art: set **Pixels Per Unit** to match your game (the metas use 16 for pixel, 100 for HD) and set the Canvas
   Scaler to an integer scale factor so pixels stay square.
6. Bars, tracks, the title bar and the dropdown are horizontal-only slices: keep their native height.

## Unreal Engine 5 (Downtown: Modern-Day Pixel RPG UI Kit)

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

## GameMaker (Downtown: Modern-Day Pixel RPG UI Kit)

1. Create a sprite per file you want from `pixel/sprites/` or `hd/sprites/`: in the Asset Browser, right click and
   choose **Create Sprite From Image(s)**, or use the **Import** button in the Sprite Editor.
   `gamemaker/nineslice.json` lists a suggested sprite name, the file, its size and its nine-slice values for every
   cell.
2. Nine-slice: open the sprite, open its **Nine Slice** section, switch on **Activate Nine Slice** and enter Left / Top /
   Right / Bottom from `nineslice.json`. Leave the guides on **Stretch** (the edges are built so Stretch and Repeat give
   the same pixels).
3. Draw at any size with `draw_sprite_stretched(spr_..., 0, x, y, w, h);` the corners stay crisp.
4. Pixel art: in Game Options, untick **Interpolate colours between pixels**, and keep the camera at an integer scale.
5. Button states: the `__normal`, `__hover`, `__pressed` and `__disabled` files of one widget (two underscores, as in
   `button_primary__hover.png`) can be frames 0-3 of a single sprite so `image_index` picks the state. Add them in that
   order, then check the frame order in the Sprite Editor (a multi-file pick may sort them by name).
6. Text colours that pass a 4.5:1 contrast check against each fill are in `pixel/atlas.json` (`textColor`).

## RPG Maker MZ (Downtown: Modern-Day Pixel RPG UI Kit)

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

## Ren'Py (Downtown: Modern-Day Pixel RPG UI Kit)

Made for the default Ren'Py 8 GUI at 1920x1080.

1. Back up your project's `game/gui/` folder, then copy the contents of `renpy/game/gui/` over it. The file names are
   the ones the default GUI template already uses (`textbox.png`, `namebox.png`, `frame.png`, `button/`, `slider/`,
   `scrollbar/`, `bar/`), so no screen code changes are needed for them.
2. Open `renpy/gui_values.rpy.txt`. For each line, find the line with the same name in your `game/gui.rpy` and
   replace it (Ren'Py refuses a variable defined twice, so paste over, never add). These set the text colours and the
   9-slice `Borders(...)` for each framed image.
3. `textbox.png` is drawn at 1860x270 for a 1080p game. Ren'Py's docs make the stock `textbox.png` the full width of
   the game; this one is 60 px narrower on purpose, so the frame shows on all four sides and the box sits centred with
   a 30 px margin left and right. For an edge to edge box, give the window a 9-slice background in your `screens.rpy`
   (`style window`): `background Frame("gui/textbox.png", Borders(l, t, r, b))`, with the `dialogue_box` margins from
   `hd/atlas.json` (`textbox.png` is cut from the HD dialogue box, so its corners are the same). If your game is
   1280x720, resize it to 1240x180 with nearest neighbour or use `hd/sprites/dialogue_box__normal.png` with `Frame(...)`
   and the borders from `hd/atlas.json`.
4. Delete the `.rpyc` files or use **Force Recompile** in the launcher after replacing `gui.rpy` values.

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
