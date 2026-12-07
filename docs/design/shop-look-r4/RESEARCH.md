# Shop look, round 4: research (6 December 2026)

Pinsetter's layout and drag stay exactly as they are (`labs/shop-feel-pinsetter/`): the cradles, the short drag down onto the rack, the ring on the target spot, the one fixed readout in the hood, the labels, 1:1 follow, 36 px lift, 70% opacity. This round changes only the look.

Builders work within the feel harness (`tools/shop-feel-r3/review.js`):
- every sprite `<img>` or canvas is shown at exactly x2 or x3 its natural size;
- pins in the cradles, in the hand and on the rack are the H=24 sprite (14x29) at x3;
- at 360x600, no ring, ball or gear is under 40 px on a side;
- text is at least 13 px.

One constraint I'd change is flagged in section 5.

Art: `tools/shop-look-r4/art-game.json`, inlined with `tools/shop-look-r4/art-helpers.js`. Section 4 lists what each take uses and what to add to the export.

Pictures are in `research/`. `.gitignore` ignores `*.png`, so commit them with `git add -f`. The scripts that made them are in `research/scripts/`; they use absolute paths under `/tmp/r4`.

---

## 1. What makes the lab look off, ranked

Measured with headless Chrome at 390x700 and 360x600 (2x screen). Comparisons are against the game's shop and lane (`labs/advancing-ten-pin/index.html`, not edited).

![screens](research/00-lab-vs-game-screens.png)

### 1. Pixel size: the lab's pixels are 1.5 to 3 times the game's, and mixed
**The game:** one art pixel is 2 CSS px everywhere (`const ART=2`, `fitArt`). Its canvases (shop cards, the rack `shopMap`, the power cards `bandcard`) all measure exactly x2.

**The lab:** one art pixel is 3 CSS px (`const U=3` in `lab.tpl.html`; the `#bg` canvas is 130x233 shown at 390x699). Each element then has its own pixel size:

| Element | Sprite | 390x700 | 360x600 |
|---|---|---|---|
| Scene, floor, pins | 14x29 pin | 3 px | 3 px |
| Power tokens | 24x20 | 3 px | 2 px |
| Balls | 21x21 | 3 px | 2 px |
| Gear | 13x13 Bold object, pre-doubled to 26x26 (`gicon('net')`) | **6 px** (78 px on screen) | **4 px** |

So the Catch net's pixels are twice the pins' at 390, and at 360 three pixel sizes sit side by side.

The pins are the biggest thing on screen and use the stubbiest sprite at the chunkiest scale:
- **Lab:** H=24 (14x29, width/height 0.48) at x3.
- **Game, shop cards:** about H=28, 2 CSS px a pixel.
- **Game, rack:** H 21 to 27 per row, at x2.

This is most of "pins render a bit off". The drawing is not the problem: the lab's pins are **pixel-identical** to the game's `bigPin` at H=24, materials included (0 px differ across 10 kinds, bare and with powers; `research/scripts/cmp.js`). The lab's gear is the real Bold object too (`gearcmp.js`: 0 px differ against `GEARBOLD` net at x2).

![pixel sizes](research/01-pixel-size-lab-vs-game.png)

### 2. The machine is flat boxes, not lit objects
The hood, cradles, sweep bar and ball return are two or three flat fills with 1-art-px lines (`drawBg`). There's no light source, no dither, no material. The cradle niches are near-black (`--ink` plus `rgba(0,0,0,.25)`), so pins for sale stand on black. In the game a pin always stands on lit wood: the shop cards are floor, and so is the rack.

What reads as "our game" is light:
- the lane's dithered light pool and depth;
- the backdrop's lamps;
- the prize counter, a lit red-enamel cabinet with gold trim and a light cone (`clawDraw`; `research/05-prize-counter-material.png`).

Overall brightness is not the issue. Mean luminance is 0.33 for the lab, 0.31 for the game's shop and 0.26 for the game's lane (`lum.js`). The lab is flat, not dark.

### 3. No alley in the shop
The game's identity per level is its backdrop: 12 wide scenes, 180x68 art px, shown at x2 = 360x136 above the lane (`LOOKS`, `lookOf`). The lab shows a text sign, "Temperance Lanes", instead.

Josh liked the big-window backdrops, and they fit the hood almost exactly: the hood is 378x159 at 390x700 and 348x153 at 360x600.

![12 backdrops](research/07-backdrops-12.png)

### 4. Old, partial art set
`tools/shop-feel/art-lab.json` has:
- 10 of the game's 35 pin kinds;
- 7 of 11 powers;
- 2 of 6 balls;
- 1 of 24 gear;
- one three-power pin, so a third band falls back to two.

The Small ball is drawn 13 px wide inside a 21x21 canvas, so it shows at 39 px beside a 63 px Big ball. `art-game.json` fixes all of this.

### 5. The rack reads as a crowd
Ten 87 px pins at a 45 px (390) or 36 px (360) row pitch overlap by about half their height. The game's rack is a 168 px-tall perspective floor with pins redrawn smaller per row. The harness keeps the flat H24 x3 rack, so the takes below calm it with the floor and the lighting instead: shadows, a darker back edge, gutters in one take.

### 6. Small things
- `#readout` and the plates are CSS with rounded corners and anti-aliased edges. The game's tags are the same CSS, so this is minor.
- The cradle backs use a translucent `rgba` fill on the pixel canvas; it should be dither or a solid colour.
- Floor boards are 8 art px (24 CSS px). The game's are 11 art px at x2 (22 CSS px). Use 7 on the 3 px grid (21 CSS px) to match.

### Game-art issue, not the lab's (for the orchestrator)
A band whose colour matches the pin's material disappears. Spark on a Runner is orange on orange: the third band can't be seen (`research/06-pin-bands-zoom.png`, first pin). The export reproduces the game exactly, so the game has this too. Don't patch it in the labs.

---

## 2. Shared fixes: every builder, whatever the take

1. **Swap the art.** Inline `art-game.json` (`const ART=/*ART*/;`) and `art-helpers.js`. Drop `art-lab.json`, `pinArt` and `artFallback`.
2. **Pins:** `await pinCanvas(24, kind, pw)` with 0 to 3 powers, drawn into a 14x29 canvas at **x3 (42x87)** in the cradles, the hand and the rack. Use `'p5'` for the plain pin (the helper maps `'plain'`). No two-band fallback. Names, costs and rule text come from `ART.meta['pin:'+k]` (`short` for labels).
3. **Gear:** `ART.gear2[k]` (26x26, the Bold object at 2 px a pixel), shown at **x2 = 52x52 at both sizes**. That is 4 CSS px per art px, down from 6. Never `ART.gear` at x3 (39 px fails the harness).
4. **Balls:** `ART.ball[k][r]`, always at **x2**. A larger radius gives a denser sphere, which is closer to Josh's "game pixels, shaded sphere" and his higher-density pick.
   - 390x700: Big r16 (66 px), Plastic, Reactive and Drop r12 (50), Small r10 (42).
   - 360x600: Big r12 (50), others r10 (42), Small r10 (42).
   - At 360 the Small ball is the same size as the others because 34 px would fail the floor.
   - Big at 66 fits the 390 ball return (rail at y 610, return top at 531).
5. **Power tokens:** `ART.power[k]` (24x20, the game's ring look from `drawPowerArt`) at x3 (72x60) at 390 and x2 (48x40) at 360, as now. All 11 powers from `ART.meta['pw:'+k]`.
6. **Scene canvas** stays on the 3 px grid (`U=3`). Everything at rest snaps to whole CSS px. Sprites at x2 still sit at whole-px positions.
7. **Floor:** keep the lab's perspective floor and shadows. Board width goes to **7 art px** (21 CSS px, close to the game's 22). Use the game's `FLOORS[stage]` colours.
8. **No translucent fills on the scene canvas.** Replace `rgba(0,0,0,.25)` with a 50% checker dither of the darker colour.
9. **Pixel-drawn surfaces only.** Hood, cradles, bar and return are drawn in art px on `#bg`, never CSS gradients. Price tags may stay CSS but get **square corners** (`border-radius:0`) and a hard shadow (`box-shadow:0 3px 0 <dark>`), no blur.
10. **Stage tokens:** every colour a take uses comes from a named token (lists in section 3), set for `rec` and overridden per `body[data-stage]`. Keep the lab's `?look=` (rec, night, computer, arrival) and add `?bd=<look id>` (lounge, sunset, league, lot, rain, machine, crt, tank, field, town, eclipse, orbit). A take that draws the backdrop uses it; the others take only its stage.
11. **Unchanged:** layout coordinates (`layout()`), the drag, labels, plates' positions, Undo, Reroll's step-in, the level-up arrow's `steps` bob, the log, Pick / Not this. Not-this reasons should add "too dark", "too busy" and "not like our game".

![shared fixes](research/03-sprites-shared-fixes.png)

**Fit at 360x600:** no sprite box grows beyond today's at 360x600:
- pins 42x87, tokens 48x40, gear 52;
- balls 50 or 42 against today's 42, placed beside their plates, rail at 534, return top at 468;
- the hood, deck and return coordinates are unchanged.

Today's page has no scroll at either size, and nothing here adds height. Builders still screenshot both sizes.

---

## 3. Three takes

Each take keeps the layout and differs in light, materials and how the alley shows. All use Fugaz One (verbs, names, sign) and Jost (numbers 500/700, tabular prices), the game's tokens, and the shared fixes above.

### Take A: Lamp-Lit Machine
**Intent.** The pinsetter as a polished, lit machine in the material language of the game's prize counter:
- red enamel hood, gold trim, brushed steel;
- three lamps under the hood's lip, one per cradle, each throwing a dithered pool of light down the cradle and onto the deck.

It gets brighter through light sources and falloff, not by repainting the brown. The alley comes through the enamel, trim and lamp colours per stage, not through a scene. It is the warmest and most "a fun place to bowl" take, and the closest to the claw machine Josh asked to be reskinned "in the same brighter style".

**Tokens (rec).** The enamel and trim are the claw cabinet's own colours (`clawDraw`).

| Token | Hex |
|---|---|
| `--en-hi` / `--en` / `--en-mid` / `--en-lo` / `--en-dk` / `--en-sh` | `#f06a48` / `#e04a30` / `#cf3d27` / `#b8321f` / `#8f2414` / `#5a1208` |
| `--trim-hi` / `--trim` / `--trim-lo` | `#fff2a8` / `#f0b838` / `#c8861a` |
| `--lamp` / `--lamp-lo` | `#ffe9a8` / `#ffd070` |
| `--lamp-house` / `--lamp-house-hi` (from `machineWall`) | `#4e463a` / `#7a705c` |
| `--steel-hi` / `--steel` / `--steel-lo` (GEARBOLD S ramp) | `#eef3f8` / `#b9c4d0` / `#7f8c9c` |
| `--glass` / `--glass-dk` (the claw's glass) | `#18242e` / `#0b1218` |
| `--ink`, floor | `#1d100a`, `FLOORS.rec` |

**Per stage.** Swap the enamel ramp, trim and lamp. Floor is `FLOORS[stage]`, ink is the stage's `--ink`.
- **night:** enamel `#ff9ad0 #ff4fa8 #e03a90 #b82a74 #7a1a50 #3a0a26`; trim `#fff2a8 #ffd23f #c89a1a`; lamp `#f2f6ff` / `#3fe0ff`; glass `#0c1030` / `#05071a`.
- **computer:** enamel `#a8ffc8 #3fd67a #2fb862 #22924c #146434 #06301a`; trim as night; lamp `#c8ffd8` / `#ffc83a`; glass `#020a05` / `#000201`.
- **arrival:** enamel violet `#b8b4ff #8a7ac0 #5a4a90 #3a2e6a #221a44 #141024`; trim lime `#f0ffb0 #d4ff3a #9ac020` (`#9ac020` is new, derived); lamp `#f0eeff` / `#d4ff3a`; glass `#141024` / `#08060e`.

**Surfaces**
- **Hood:**
  - Enamel face: `--en-hi` top 2 art rows, `--en` body, a checker dither into `--en-mid` over the lower third, `--en-lo` last row.
  - 1 art px `--trim-hi` along the top; a 2-row lip at the bottom (`--trim`, then `--trim-lo`) with a 1-row `--en-sh` shadow under it.
- **Lamps:** three housings, 7x3 art px (`--lamp-house`, top row `--lamp-house-hi`, bulb row `--lamp`, lip `--lamp-lo`), centred over each cradle just under the readout, drawn like the Machine Room lamps in `machineWall`.
- **Light pools:**
  - Each lamp lights a cone down its cradle back and on, beyond the sweep bar, onto the deck's back rows.
  - Two dither levels only, 50% and 25% checker of the lit colour over the unlit, in the manner of `lightMix` and `cone()` in `machineWall`.
  - Static, with no flicker.
- **Cradles:**
  - Back panel `--en-dk`, lit by the pool to `--en-mid` near the pin.
  - Steel side rails 2 art px (`--steel-hi` inner, `--steel-lo` outer).
  - Gold ledge (`--trim`) the pin stands on, with a 1-row `--en-sh` under it.
  - Pins stand on the ledge, not on black.
- **Sweep bar:** steel, `--steel-hi` top row, `--steel` body, `--steel-lo` bottom, a `--steel-lo` rivet every 8 art px, `--en-sh` posts at the ends.
- **Pit edge:** 1 row `--ink`, 1 row `--en-sh`.
- **Rack floor:**
  - Game floor.
  - A 2-row `--en-sh` / `FLOORS.sh` checker band at the back edge (the hood's shadow).
  - The three lamp pools reach the back two rows as `FLOORS.hi` dither (25%) over the boards.
  - The front rows are unlit floor.
- **Ball return:**
  - An enamel housing like the claw cabinet's base: `--en-lo` face, `--en-mid` top row, `--trim` rail the items sit on.
  - Items sit on the rail.
- **Sell:**
  - The return's mouth: a `--glass-dk` opening framed by a 1 art px `--trim` arch, with "Sell" in Fugaz 15 `--trim`.
  - When a piece is over it: the opening fills `--lamp` and the text turns `--ink` Jost 700 17 with the price.
  - No CSS border.
- **Hood readout:**
  - A glass inset: `--glass` fill, 1-row `--glass-dk` along its inner bottom, frame 1 art px `--trim` with `--trim-lo` on its lower edge.
  - At rest: "Temperance Lanes" in Fugaz 17, `--lamp`, with a hard 2 px `--en-sh` shadow.
  - Holding a piece: its name, Jost 700 16, `--lamp-lo`.
  - On a target: verb in Fugaz 18 `--lamp` and price in Jost 700 18 `--trim`.
  - Level up: the glass fills `--trim`, text `--ink`.
  - Sell: the price in `--lamp`.
- **Price tags:** brass plates. `--trim` fill, `--ink` (#2a160e) Jost 700 14 tabular, square corners, `box-shadow:0 3px 0 var(--en-sh)`. Level-up price: `--lamp` fill. Can't afford: `#7a4a2c` fill, `#f3e2b8` text, struck through.
- **Bottom buttons:** the game's footer shapes (3 px ink border, 3 px hard shadow, Fugaz).
  - Next: `--en` with `--trim-hi` text.
  - Log, Undo, Reroll: `--en-sh` fill, `--steel-hi` text.
  - Reroll's price: `--trim`.
- **What animates:** nothing new. The arrow bob and Reroll's step-in stay. The lamps never flicker.
- **Don't:**
  - add bulb chases, glows or CSS filters;
  - light the whole screen, which would kill the pools;
  - draw the light pools with alpha (dither only);
  - put enamel on the deck.

### Take B: Big Window
**Intent.** The hood becomes a window onto the level's own backdrop: the same scene, at the game's own 2 px pixels, that hangs behind the lane. Each of the twelve looks changes the shop completely with no new art.
- The readout sits on the window's top beam, where the lane's two scoreboards are, styled in that look's display colours.
- The cradles are thin steel brackets standing in front of the glass, each pin on a dithered dark backplate so it reads against the scene. The mock shows this works on six looks (`research/04-window-hood-mock.png`).
- Below the window, the deck is the lane's pin deck with gutters at both sides.

It is the moodiest take (Kirokaze or Pixel Jeff: a dark room, a bright view) and the one most tied to the alley.

![window mock](research/04-window-hood-mock.png)

**Tokens (rec).** The backdrop brings its own colours.

| Token | Hex |
|---|---|
| `--frame` / `--frame-hi` (game `--panel`, `--paper-dim`) | `#3a2016` / `#7a4a2c` |
| `--ink` | `#1d100a` |
| `--sill` / `--sill-lo` (lab `--metal`, `--paper-dim`) | `#c9a878` / `#7a4a2c` |
| `--disp-bg` / `--disp-fg` (the look's `dispL[4]` / `dispL[5]`) | rec looks: `#f3e2b8` / `#3a2016` |
| `--rim` (game `--accent`) | `#d86a28` |
| `--tag` / `--tag-ink` (game `--go` / `--go-ink`) | `#d83a2a` / `#fff8e8` |
| `--gutter` / `--gutter-hi` | `#1d100a` / `#3a2016` |
| floor | `FLOORS.rec` |

**Per stage and per look.**
- The **window** is the look's backdrop (`?bd=`).
- `--disp-bg` / `--disp-fg` come from the look:
  - night looks: `#0a1a2a` / `#3fe0ff`;
  - computer: `#000201` / `#3fd67a`;
  - arrival: `#0c0818` / `#a8a0d4`.
- `--frame`, `--rim`, `--tag`, `--sill` and `--gutter` take the stage's `--panel`, `--accent`, `--go`, `--dim` and `--ink`.

**Surfaces**
- **Window:**
  - The backdrop, 180x68, drawn into its own canvas: still frame, `wall(k,0)` then `live(k,0,t)` at a fixed t; export request in section 4.
  - At 390x700: shown at **x2 = 360x136 CSS at x=15, y=51**.
  - At 360x600: crop the centre 174 columns and show them at x2 = 348x136 at x=6, y=51.
  - Frame: 1 art px `--frame-hi` inside, 1 art px `--frame` outside (scene grid). Hood area outside the window is `--frame`.
  - The 2 px window inside a 3 px scene is deliberate: the view is far away. Say so in the page's log header.
- **Readout:** over the window's top 9 art rows, the beam where `dispL`/`dispR` sit. A full-width board, `--disp-bg`, 1-row `--rim` line under it.
- **Cradles:**
  - Behind each pin, a backplate 20 art px wide from the readout down to the ledge: 50% checker of `--ink` over the scene, drawn per pixel on the overlay. No alpha.
  - Thin steel brackets: 1 art px `--sill` uprights at the backplate's sides.
  - A `--sill` ledge 2 rows, `--sill-lo` under it, the pin standing on it.
- **Sweep bar:** `--frame` bar with a `--sill` top row and a `--rim` 1-row line at its bottom edge.
- **Rack floor:**
  - The game floor between two **gutters**, 5 art px each side, `--gutter` with a 1-col `--gutter-hi` lip. The deck reads as the lane's pin deck.
  - The two front rows get a 25% checker of `FLOORS.sh` (the lane's falloff toward the bowler).
  - The ball and gear slots stay in the corners on the floor.
- **Ball return:** `--frame` housing, 1-row `--rim` top line, `--sill` rail.
- **Sell:**
  - A dark mouth (`--ink`) with a 1 art px `--rim` outline, "Sell" Fugaz 15 in `--rim`.
  - Active: fills `--coin` (stage), text `--ink`, Jost 700 17 with price.
- **Hood readout:**
  - Text in `--disp-fg` on `--disp-bg`.
  - At rest: the **look's name** ("Sunset Windows") in Fugaz 17. The alley is the sign.
  - Holding: piece name, Jost 700 16.
  - On a target: Fugaz 18 verb + Jost 700 18 price.
  - Level up: board fills `--coin`, text `--ink`.
  - Sell: price in `--coin` on `--disp-bg` (or `--ink` if the board is light).
- **Price tags:** the game's red tags, `--tag` / `--tag-ink`, Jost 700 14, square corners, `box-shadow:0 3px 0 var(--ink)`. Level-up price `--coin` fill, ink text.
- **Bottom buttons:** the game's footer as it is per stage (Next `--accent`, others `--panel`).
- **What animates:** the window is a still frame. Later, a `?live=1` switch could run the look's `live()` at 4 fps, off by default. Nothing else is new.
- **Don't:**
  - scale the backdrop to x3 (it's 540 px wide);
  - stretch it to fill;
  - blur or dim it with CSS;
  - put any UI over the scene except the readout and the backplates;
  - let the gutters eat the rack. They sit outside the spot grid: the deck is 378 wide at 390 and the back row spans 258 + 42.

### Take C: Bright Counter
**Intent.** The brightest take: the shop as a pro-shop counter in daylight, in the spirit of Ultrapool's shop that Josh pointed to.
- A light painted ground, a felt-topped counter for the balls and gear, pale wood cubbies for the pins for sale, paper price tags.
- Dark ink only for outlines and text.
- The pins for sale stand on floor boards, as in the game's own shop cards, so white pins never sit on a white ground.

It is flat, clean and graphic, with no lighting effects at all. The alley's look comes through the ground and felt colours, which every stage already has in the game (`--chalk`, `--dim`, `--panel`, `FLOORS`).

**Tokens (rec).**

| Token | Hex |
|---|---|
| `--ground-hi` / `--ground` / `--ground-lo` (game `--go-ink`, `--chalk`, `--dim`) | `#fff8e8` / `#f3e2b8` / `#c9a878` |
| `--ink` (outline, text: game `--paper-ink`) | `#2a160e` |
| `--felt-hi` / `--felt` / `--felt-lo` (GEARBOLD G ramp) | `#6fc08c` / `#3f8f6a` / `#1f6040` |
| `--wood-hi` / `--wood` / `--wood-mid` / `--wood-lo` (GEARBOLD K ramp) | `#f2c68c` / `#d9985a` / `#b06a34` / `#7a4420` |
| `--paper` / `--paper-ink` (tags) | `#fff8e8` / `#2a160e` |
| `--sign` (game `--accent`) | `#d86a28` |
| floor (cubby backs, deck) | `FLOORS.rec` |

**Per stage.**
- **night:** ground `#ffffff #f2f6ff #9aa8de`; ink `#05071a`; felt `#2a3470 #141a44 #0c1030`; sign `#3fe0ff`.
- **computer:** ground `#e8fff0 #c8ffd8 #3a9a5e` (`#e8fff0` is new, derived); ink `#000201`; felt `#1f5a34 #04140a #020a05`; sign `#3fd67a`.
- **arrival:** ground `#ffffff #f0eeff #9a92c0`; ink `#08060e`; felt `#3a3260 #1c1630 #141024`; sign `#d4ff3a` (sign text then needs an `--ink` outline).
- Wood, paper and tags stay the same in every stage. Floor is `FLOORS[stage]`.

**Surfaces**
- **Page and hood ground:** `--ground`, with a 1-row `--ground-hi` under each top edge and a 1-row `--ground-lo` under each bottom edge. Every surface is outlined 1 art px `--ink`.
- **Hood:** a sign board. The readout is set into it; the hood's bottom edge is a 2-row `--wood` shelf front with a `--wood-lo` row.
- **Cradles:**
  - Three cubbies: inside is the floor (vertical boards in `FLOORS[stage]`, 7 art px boards, seams), with a pin shadow (`floorShadow`) under each pin.
  - Cubby frame: `--wood-hi` top and left, `--wood-mid` bottom and right, 1 art px `--ink` outline.
- **Sweep bar:** a `--felt` strip (`--felt-hi` top row, `--felt-lo` bottom), `--ink` outline. The tokens lie on felt.
- **Rack floor:** the game floor, a 2 art px `--felt` border round it (the counter's edge), pin shadows as now, no lighting.
- **Ball return:** a `--felt` counter top; a `--wood` front panel below the rail (`--wood-hi` top row, `--wood-lo` bottom row); `--ink` outline.
- **Sell:**
  - A wooden crate on the counter: `--wood` with two `--wood-mid` slats, `--ink` outline, "Sell" Fugaz 15 `--ink`.
  - Active: crate rim `--coin`, text Jost 700 17 with price.
- **Hood readout:**
  - A paper strip on the board: `--paper` fill, 1 art px `--ink` outline, text `--paper-ink`.
  - At rest: "Temperance Lanes" Fugaz 17 in `--sign` with a 1 px hard `--ink` shadow.
  - Holding: name Jost 700 16.
  - On a target: Fugaz 18 verb + Jost 700 18 price.
  - Level up: strip fills `--coin`.
  - Sell: price on paper in `--ink`.
- **Price tags:** paper tags. `--paper` fill, `--paper-ink` Jost 700 14, square corners, `box-shadow:0 0 0 2px var(--ink), 0 3px 0 2px var(--ink)` (a hard outline and drop), a 3x3 px `--ink` punch hole at the left. Level-up price `--coin` fill. Can't afford: `--ground-lo` fill, struck through.
- **Bottom buttons:** `--ground-hi` fill, `--ink` text, 3 px `--ink` border, 3 px hard `--ink` shadow. Next: `--sign` fill, `--ink` text.
- **The header:** the lab's header becomes `--ground-hi` with `--ink` text. The cash chip stays `--sign`.
- **What animates:** nothing new. The arrow bob and Reroll's step-in stay.
- **Don't:**
  - put pins on `--ground` (always on floor wood, felt or a cubby);
  - add strings, swinging tags or tilt (tags stay straight);
  - add gradients;
  - add light pools (that's Take A);
  - put a dark band behind the readout (that's Take B).

### Choosing by looking
Ask each builder to log the stage and `?bd=` in the log header. Each page should cycle `?look=` with one small button in the log sheet (not on the shop screen), so Josh can see rec, night, computer and arrival without editing URLs.

---

## 4. Art the builders need

**From `art-game.json` as it is now:**
- `ART.pin[24][kind].bare` and `.slots`, plus `ART.slot[24][0..2][power]`, through `pinCanvas(24,…)`. All 35 kinds; `'p5'` is plain.
- `ART.power[k]`: 24x20 tokens, 11 powers.
- `ART.band[k]`: 12x8 strips, for the info card only if a builder wants them.
- `ART.gear2[k]`: 26x26, 24 gear.
- `ART.ball[k][r]` for r = 10, 12, 16.
- `ART.meta`.

**Not used:**
- pin heights other than 24 (unless the flag in section 5 is taken);
- `ART.gear` at 13x13 (fails the harness at x3);
- ball r 6 and 8.

**Added to the export since (orchestrator):** `ART.look[id] = [dataURL, w, name, theme, dispL, dispR]` for all 12 looks (dispL/dispR are `[x,y,w,h,bg,fg]`), `ART.floors` (the game's `FLOORS`), and `ART.kinds.looks`. The request as written:
1. `ART.look[id]` for the 12 looks: `[dataURL, name, theme, dispL, dispR]`.
   - The image is 180x68: on a fresh `mk(LW,68)` context, `LOOKS.byId[id].wall(k,0)` then, if present, `LOOKS.byId[id].live(k,0,1.3)` (a still frame).
   - `research/scripts/backdrops.js` does exactly this in the game page; it runs without errors for all 12.
   - About 12 small PNGs (`research/07-backdrops-12.png`).
2. `ART.floors` = the game's `FLOORS` object (rec, night, computer, arrival), so labs don't retype it. The lab already copies it; this is to keep it in step.

**Game draw code to copy or follow (read only):**
- **Floor:** `drawFloor` (line 3235) and `FLOORS` (3229), plus the lab's own `floorShadow` and `floorRing`.
- **Take A:**
  - lamp housings and cones: `machineWall` (line 4569) / `MR_LAMP` and `lightMix` (line 4512), both inside `LOOKS`;
  - enamel and trim shading: `clawDraw` (line 2499 on; ramps listed in Take A).
- **Tokens:** the stage CSS variables at the top of the game (`:root` and `body[data-stage=…]`, lines 31–104); the lab already has them.
- **Don't copy:**
  - the game shop's gear `<img>` scales: Catch net 26 natural at 22 px (x0.846) at 360; Lane bell 21 at 22 px (x1.048);
  - its boss glyphs at x1.667 at 360.
  These are non-integer scales in the game itself (`measure-game.js`), worth a later fix there.

---

## 5. One constraint I'd change (flagged, not used in the specs above)

**Pins at x3 of the H=24 sprite** is the main reason pins still look a bit off next to the game:
- Today's screen shows pins at 3 CSS px a pixel, while the game is 2 everywhere.
- The H=24 sprite is the game's stubbiest drawing.

The export already has **H=40 (18x46)**. At x2 it is 36x92, almost the same footprint as 42x87, and it is the game's own density and proportions (`research/03-sprites-shared-fixes.png`, the two "ALT" pins).

If this is taken, the whole scene could move to the game's 2 px grid:
- Take B's window would then match its surroundings.
- Tokens could be drawn larger with `drawPowerArt` at e.g. 32x26 (T = 12, as the game's shop cards).
- Bands at H=40 are 4 art px = 8 CSS px, against 9 today.

It needs harness check (2) changed to accept "the same pin sprite everywhere at x2 or x3". It also adds 5 px of height per pin row at 360x600: the hood and the deck each grow 5 px, and the 360 ball return shrinks from 75 to 65 px, which still holds 50 px balls and the 48 px Sell. I'd try it as `?grid=2` on whichever take Josh picks, not in this round.

---

## Pictures
- `research/00-lab-vs-game-screens.png`: the lab at both sizes beside the game's shop, a level-1 lane and the prize counter.
- `research/01-pixel-size-lab-vs-game.png`: the same sprites cropped 1:1, showing pixel sizes (lab 3 and 6 px against the game's 2).
- `research/02-game-lanes-four-looks.png`: the lane in Sunset Windows and the prize counter in three stage palettes (rec, night, computer).
- `research/03-sprites-shared-fixes.png`: the shared-fix sprites at their on-screen size: three-band pins, `gear2` at x2, balls, token; plus the flagged H40 x2 pins.
- `research/04-window-hood-mock.png`: Take B's hood on six backdrops (rough mock, sans-serif text stands in for Jost).
- `research/05-prize-counter-material.png`: the claw cabinet, Take A's material reference.
- `research/06-pin-bands-zoom.png`: pins with 0 to 3 bands at x10, showing the Spark-on-Runner band that vanishes.
- `research/07-backdrops-12.png`: the twelve backdrops (180x68 at x2) with ids, names and stages.

Not tested: real touch, iOS Safari rendering, how any take feels in motion. Takes A and C are specified, not mocked.
