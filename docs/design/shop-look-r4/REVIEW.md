# Shop look, round 4: review (6–7 December 2026)

Three pages, one per take in `RESEARCH.md`, reviewed against Pinsetter (`labs/shop-feel-pinsetter/`), the game (`labs/advancing-ten-pin/`, read-only) and each take's spec. Screenshots are in `review/` (`before-*` are the pages as built, `after-*` are after the fix round). All screenshots are headless Chrome at 2x device pixels with the local Fugaz One and Jost files.

| Page | Harness 390x700 | Harness 360x600 | Art verdict |
|---|---|---|---|
| Lamp-Lit Machine (`labs/shop-look-lamp-lit/`) | 20/20 | 20/20 | The warmest, most "fun place to bowl" take; reads as the prize counter's cabinet. One blocker (the deck's light pools covered the whole floor). Fixed. |
| Big Window (`labs/shop-look-big-window/`) | 20/20 | 20/20 | The most like our game: the alley's own backdrop in the hood, and it works on all 12 looks. Two noisy dithers (the backplates and the deck's front) and a stray rail end. Fixed. |
| Bright Counter (`labs/shop-look-bright-counter/`) | 20/20 | 20/20 | Clean, bright and readable, the furthest from the game's palette but built from its colours. No blockers; small consistency fixes. |

Before and after fixes, every page passes 20/20 at both sizes (numbers in the fix round below).

## 1. Feel: no regression

Each page was run through `tools/shop-feel-r3/review.js` with `tools/shop-look-r4/adapter-pinsetter.js`, one at a time. Compared item by item with Pinsetter's baseline (`/tmp/sf-review/pinsetter-baseline/results.json`):

- **Identical to baseline on all three pages, both sizes:** items 1 (hotspot error 0.00 px over 38 samples), 2 (no easing, 0 of 40), 4, 5, 6, 7, 8 (12/12 drops show target, label and ring one frame after the move; ring pixels the same: 3726 / 4860 / 4077 at 390, 3852 for Move at 360), 9 (every label the same text), 10, 11 (0 target changes in the hysteresis test), 15, 16, 18 (held 14x29 x3, landing jump 0,0).
- **12, settle times:** Place to Sell 81–85 ms, ball and gear 113–117 ms on every page, same as baseline. Baseline's 90.1 ms (Replace) and 96.1 ms (Fit third) at 390 do not recur.
- **13, returns:** 131–133 ms with no target, 181–200 ms for cancel, off-screen and can't afford: the same as baseline to within 1 ms; rest error 0,0 and screen diff 0 px in every case.
- **3, sprite scales:** all 0 off {2,3}. The one change is expected: balls and gear are now held at x2 at 390 too (baseline held balls at x3), per shared fix 4.
- **17, sizes:** smallest ring/ball/gear side 42 px at 390 (baseline 60) and 40 at 360: the Small ball at r10 x2 and the tokens at x2, as RESEARCH section 2 specifies. Pins 87 px, text and prices 13 px, same as baseline.
- **19, handler time:** max 0.8–1.2 ms, p95 0.4–0.6 ms, 0 layout reads in 39 moves; baseline 0.8 ms / 0.4–0.5 ms. No reruns were needed for the harness. (One `test.js` run of Lamp-Lit after the fix failed its own frame-budget check at 2.1 ms; the rerun on a quiet machine passed at 0.8 ms. The change was in `drawBg`, which no move calls.)
- **20:** game tokens and fonts the same; Pick, Not this and Copy present.

**Code read against `labs/shop-feel-pinsetter/lab.tpl.html` (`diff -u`).** In all three, `down`, `move`, `pick`, `hotspot`, `judge`, `follow`/`put`, `tween`, `drop`/`back`, `preview`, the hysteresis constants (`CATCH=54`, `HYST=8`), the lift and opacity, and every label string are unchanged; the cradle, sweep bar, deck and spot coordinates in `layout()` are unchanged. What changed outside the look:
- **All three:** the corner slots are sized for the new sprites (ball box 66/50 px, gear 52 px, was 63/42 and 78/52), balls and gear are drawn and held at x2 (`D.sc`), `lift()` takes the sprite's natural size from the image, the return's items are spaced by their real widths, the shop stocks the game's whole set (all powers, 5 balls, 24 gear), and names come from `ART.meta`.
- **Lamp-Lit:** the Sell mouth's y and the rail's y snap to the 3 px grid (each moves under 3 px).
- **Big Window:** the readout now spans the window's top beam (x 15/6, y 51; was y 57, and 330 wide at 360, now 348). The cradles stay where they were. The ball and gear slots move inward to clear the gutters (the ball slot's centre goes from x 54 to 57 at 390). An owned ball or gear rests with its bottom on the slot's floor line.
- **Bright Counter:** the level-up arrow sits inside the cubby (cradle x +12, or +9 at 360; Pinsetter's was +24). The return's items reflow when a reroll changes ball sizes. An owned ball or gear rests bottom-aligned, as in Big Window.

**The `ART.pin['kind|powers']` keys.** Each builder composes a pin synchronously from the same body, slotted body and band overlays that `pinCanvas` uses, and files the result under the old key. The harness's consistency check compares the rack against `__sf.pinArtSrc`, which is that same function, so on its own it cannot catch a wrong composition. I checked separately (`/tmp/r4-tools/snap.js`): every cradle and rack pin was compared pixel by pixel with `pinCanvas(24, kind, pw)`. That covers bare pins and 3-power pins on 10 kinds, at both sizes, in four stages and 12 looks, and every comparison matched. `export-art.js`'s own self-check has `pinCanvas` equal to the game's `bigPin` for 1188 three-power combinations. Tokens are `ART.power[k]`, gear `ART.gear2[k]` and balls `ART.ball[k][r]`, the same sources on every page. Nothing is masked.

## 2. Art: per page

General, all three (spec-level, not the builders'): pixel sizes are still mixed by design. The scene and pins are 3 CSS px per art pixel, tokens 3 (2 at 360), balls 2, gear 4 (`gear2` at x2), and Big Window's window 2. Gear at 4 px beside 3 px pins is the most visible case (`before-lamp-lit-rest-390x700.png`, the Catch net in the return). Only the `?grid=2` idea in RESEARCH section 5 would settle this, and it needs a harness change.

Three-band pins show on every page (`three-band-racks-390x700.png`).

### Lamp-Lit Machine

**Blockers**
- **The lamp pools covered the whole deck.** `poolY` was an absolute art row, compared with a row counted from the deck's top, so every row counted as "in the pool". The result was a 25% dither of `FLOORS.hi` over the whole floor: a screen-door speckle in rec (`before-lamp-lit-deck-zoom.png`), and three light columns running to the front edge in night and computer (`before-lamp-lit-computer-390x700.png`). The spec has the pools reach only the back two rows. **Fixed** (`after-lamp-lit-deck-zoom.png`).

**Should fix:** none beyond the blocker.

**Nits (left as they are)**
- The level-up arrow sits across the first cradle's right steel rail (`before-lamp-lit-cradle-zoom.png`). It is Pinsetter's arrow position. It reads as in front of the rail, so I left it.
- The hood's two-row 50% band (en to en-mid) shows as a thin seam between the cradles.
- The pin card covers the hood's price tags so that only their bottoms show (`before-lamp-lit-drag-states-390x700.png`, third panel). Pinsetter does the same; it comes from the layout.
- At 360 the ball-return tags sit tight against their pieces (`before-lamp-lit-rest-360x600.png`). This is limited by the layout.

Good: the enamel, trim and lamps read as the claw cabinet; pins stand on the gold ledge, not on black; the glass readout is clear in every stage; the arrival and computer enamels keep contrast with the brass tags (`after-lamp-lit-stages-390x700.png`).

### Big Window

**Blockers:** none.

**Should fix**
- **Backplate holes were loud on bright views.** The builder had already raised the backplate to 75% ink (one hole in four, noted in the code). On bright scenes (the Sunset tower's lit windows, Pin Field, Orbit) the holes still showed as a grid of bright dots behind the pin (`before-big-window-backplate-zoom.png`, `before-big-window-hoods-11-looks.png`). **Fixed:** through each hole the view now shows in its own colour mixed two parts ink to one. These are solid pixels with no alpha, so the plate stays perforated but the view is a quiet glint (`after-big-window-backplate-pin-field.png`).
- **The front falloff read as a perforated mat.** The 25% checker of `FLOORS.sh` started halfway between the second and third pin rows, so the front ~45% of the deck was a regular dot grid (`before-big-window-deck-zoom.png`). **Fixed:** it is now a band at the deck's front edge (6 art rows at 25%, 3 at 12.5% above).
- **The rail poked out past the Sell mouth** on its right (`before-big-window-return-zoom.png`). **Fixed:** the rail ends at the mouth.

**Nits (left as they are)**
- At 360 the Big ball touches the return's left edge (`before-return-360-bright-counter-big-window.png`).
- The return housing is a flat `--frame` fill, as specified. It is the plainest surface on the page.

Good: every one of the 12 looks reads, and the readout in each look's display colours ties the shop to its alley (`before-big-window-hoods-11-looks.png`, `after-big-window-looks-390x700.png`); the 2 px window inside the 3 px room reads as distance; the red tags are the game's own.

### Bright Counter

**Blockers:** none.

**Should fix**
- **The shop stocked 18 of the 34 pin kinds** (a hand list). The spec asks for all of them. **Fixed:** `ART.kinds.pins` without the plain pin.
- **Full names in the readout and log** ("Huddle pin · $4", "drag pin Huddle pin (cubby 2)"), where Pinsetter and the other two takes say "Huddle". **Fixed:** short names in the readout and log; the card keeps the full name.
- **At 360 the return's tags butted against the next piece and the crate** (`before-return-360-bright-counter-big-window.png`). **Partly fixed:** tags are 30 px wide at 360 (as Lamp-Lit's), the first piece starts 3 px further left, and the room left over is shared between the gaps. The crate now has clearance, but the row is still tight (`after-bright-counter-return-360.png`). The layout leaves about 12 px to share, so there is no more to give.

**Nits (left as they are)**
- The green Big ball sits on green felt; its dark outline keeps it readable.
- While a cubby's pin is in hand, its floor shadow stays in the empty cubby (`bright-counter-drag-states-390x700.png`, first panel). It works as a home marker.
- The card covers the hood's tags, as on the other pages.

Good: white pins never sit on the light ground (they are always on wood); the paper tags and the crate read at a glance; the sign keeps an ink outline in night, computer and arrival (`bright-counter-stages.png`).

### Game-art issue (not the labs')
As RESEARCH notes, a band in the pin's own material colour disappears (Spark on Runner). It shows the same on all three pages, which is correct: they draw the game's art exactly.

## 3. Fix round

Changed (templates edited, each page rebuilt with its `build.js`):
- `labs/shop-look-lamp-lit/lab.tpl.html`: `poolY` is now counted in deck rows (one line), so the pools stay on the back two rows.
- `labs/shop-look-big-window/lab.tpl.html`: the backplate holes show the darkened scene (`smoke()`, sampled once per look from the decoded backdrop); the front falloff is a band at the deck's front edge; the rail stops at the Sell mouth.
- `labs/shop-look-bright-counter/lab.tpl.html`: all 34 pin kinds; short pin names in the readout and log, the full name on the card; at 360, the return's tags are 30 px and the spare room is shared between the gaps.

Nothing in the drag, `layout()` coordinates or labels was touched.

After fixing:
- **`test.js`:** Lamp-Lit 22/22 (one rerun, see item 19 above), Big Window 24/24, Bright Counter 23/23.
- **Harness:** 20/20 at both sizes on all three pages. Hotspot error 0.00 px. Settles 81.3–82.9 ms, ball and gear 113.5–116.1 ms. Returns with no target 132.0–132.5 ms. Handler max 0.8–1.0 ms, p95 0.5–0.6 ms. Smallest piece 42 px (390) and 40 px (360).
- No scrolling and no page errors at either size, in any stage or look shot.

Left for Josh (each needs a layout or spec change):
- The mixed pixel sizes (gear at 4 px, balls at 2, pins at 3): RESEARCH section 5's `?grid=2`.
- The pin card covering the hood's price tags: Pinsetter's card position.
- The tight return row at 360 on Bright Counter (and, less so, Lamp-Lit).

Not tested: real touch, iOS Safari, and how any take looks in motion beyond the harness frames.
