# Shop feel, round 3: review (6 December 2026)

Three builds were reviewed against `RESEARCH.md` section 3, the 20-item feel checklist, and by eye against each direction's pitch in section 5.

**Not tested: real touch on an iPhone.** Everything here comes from headless Chrome on Linux: CDP `Input.dispatchTouchEvent`, DPR 3, 390x700 and 360x600, with rAF at 60 Hz. Safari's rendering and timing, and how the drag feels on a real phone, are still open.

How it was measured: [`tools/shop-feel-r3/review.js`](../../../tools/shop-feel-r3/review.js) (`node tools/shop-feel-r3/review.js labs/shop-feel-<slug>/index.html`).
- The harness doesn't use the builders' tests. It uses `window.__sf` only to find the piece in hand and to read state. The page's own numbers aren't used as evidence.
- Positions are read from the held element's own rect. Transitions and animations come from `getComputedStyle` and `getAnimations`.
- Settle and return times run from the `pointerup` or `pointercancel` event to the moment the held sprite is removed or hidden. Removal is caught by hooks on `remove`, `hidden`, `innerHTML` and a MutationObserver.
- To check that a ring is drawn, the harness counts new ring-colour pixels in a screenshot. Crispness compares every opaque art pixel's 9x9 block in the screenshot with the sprite.
- Getter counters on `getBoundingClientRect`, `getComputedStyle`, `getClientRects`, `offset*` and `client*` run only inside pointermove.

Screenshots are in `/tmp/sf-review/<slug>/` (outside the repo). Raw numbers are in `results.json` there.

## Summary

| Page | Checklist items failed | Blockers | Should fix |
|---|---|---|---|
| [Pinsetter](../../../labs/shop-feel-pinsetter/index.html) | **1** (#13, at 390x700 only) | 0 | 3 |
| [Pro-Shop Wall](../../../labs/shop-feel-pro-wall/index.html) | **2** (#4 and #13, both sizes, same cause) | 0 | 3 |
| [Up the Lane](../../../labs/shop-feel-up-the-lane/index.html) | **0** | 0 | 3 |

All three got the core drag right, and the numbers are nearly identical:
- The piece stays on the finger with **0.00 px** hotspot error, and nothing eases.
- Every sprite sits at ×2 or ×3, on whole device pixels at rest and in motion.
- There are no filters or rotations, no layout reads in pointermove, and handlers take ≤ 1.1 ms.
- Labels and Undo are exact, and nothing scrolls.
- Pins render cleanly: 100% of art-pixel blocks are uniform in every sprite at rest, and exact to the art colour wherever another sprite doesn't cover them.

What's left is mostly about **where things sit**: the label, the home marker, the ring style, and one size jump.

**Shared issue, for the spec rather than one builder:** the Fit and Move preview is hidden in all three. The held ring is 72x60 at 0.7 opacity at 390x700, and it sits exactly on the band area of the target pin, which is 42 px wide. So the previewed sprite (the pin with its new band) is under the ring and can't be seen ([Pinsetter](/tmp/sf-review/pinsetter/390x700-10-mid-Fit.png), [Pro-Shop Wall](/tmp/sf-review/pro-wall/390x700-10-mid-Fit.png), [Up the Lane](/tmp/sf-review/up-the-lane/390x700-10-mid-Fit.png)).

Suggested fix: while a Fit or Move target is active, draw the previewed pin above the held ring. Raise the target pin's z-index above the held layer, or copy it into the overlay. The other option is to drop the held ring to about 0.35 opacity over a valid Fit or Move target. This is listed under "Should fix" for each page below.

---

## Pinsetter: `labs/shop-feel-pinsetter/index.html`

| # | Item | 390x700 | 360x600 | Measured |
|---|---|---|---|---|
| 1 | Follow | PASS | PASS | max hotspot error 0.00 px over 38 samples (lift 36), hotspot = sprite bottom |
| 2 | No easing | PASS | PASS | 0 of 40 samples with a transition or animation; 0 settle frames either |
| 3 | Whole-number scales | PASS | PASS | 22 sprites at rest, after 11 drop kinds and with a card open: all ×2 or ×3; held pins ×3, held rings ×3 (390) / ×2 (360) |
| 4 | Whole px at rest | PASS | PASS | 0 off-grid sprites at rest, after each of 11 drop kinds, card open, after Reroll |
| 5 | Whole px in motion | PASS | PASS | 0 of 40 follow, 0 settle, 0 of 68 / 66 return frames off whole px |
| 6 | No rotate/skew/scale | PASS | PASS | 0 at rest, held, after drops, during the Reroll cradle motion |
| 7 | No filters | PASS | PASS | 0 (sprites, held piece, its shadow canvas) |
| 8 | Preview within a frame | PASS | PASS | 12/12 drops: target, label and ring there one rAF after the move; ring pixels gained 3726–4860 |
| 9 | Labels | PASS | PASS | `Place · $4`, `Replace · $4`, `Level up · $6`, `Fit · $5` (×2), `Full`, `Swap`, `Move · $1`, `Sell · +$3`, `Buy · $6`, `Replace · $5` (ball), `Buy · $5` (gear) |
| 10 | Label placement | PASS | PASS | readout in the hood: 0 of 12 over the finger box or the drawn ring |
| 11 | Hysteresis | PASS | PASS | ±4 px across the midpoint of back-row spots 8/9, 12 moves: 0 changes |
| 12 | Settle time | PASS | PASS | pins, powers, swap 81.3–96.4 ms (≤ 120); ball/gear 127.9–132.6 ms (≤ 140) |
| 13 | Return | **FAIL** | PASS | no target 132 ms, pointercancel 182–199, off screen 182, off the top 182, can't afford 166–199 (cash flashes red, state same), all 0 px off. **Ring from a card at 390x700: lands −12,−10 px and +24x20 px off its card rect** |
| 14 | Tap vs drag | PASS | PASS | 5 px then release: card opens, state unchanged; 5 px straight: no lift; 7 px: lifted |
| 15 | Undo | PASS | PASS | exact `JSON.stringify(S)` after 11/11 drop kinds; enabled after 10 s; after a 2nd drop still enabled, undoes that one exactly, then disabled |
| 16 | No scrolling | PASS | PASS | 390x700 / 360x600 exactly; scrollY 0 at rest, during drags, card open, log open |
| 17 | Readable sizes | PASS | PASS | smallest pin 87 px; ring/ball/gear ≥ 60 / ≥ 40 px; smallest price and text 13 px |
| 18 | Same pin everywhere | PASS | PASS | held 14x29 ×3, rack after landing 14x29 ×3, landing jump 0,0 px |
| 19 | Frame budget | PASS | PASS | 0 layout reads in 39 moves after lift; handler max 0.6 / 1.0 ms (the lift move itself: 1 read, 2–3 ms) |
| 20 | The game's look | PASS | PASS | `--accent #d86a28 --coin #ffd866 --panel #3a2016 --ink #1d100a`; label Jost with a Fugaz verb; buttons Fugaz One; `?look=night` rack all night floor colours (0 rec pixels); Pick, Not this (7 reasons), Copy log → "Copied" |

By eye: it reads as bowling hardware and clearly as our game. You get the alley sign in the lit hood, cradles, sweep bar, the game's wood deck and the ball return with a Sell mouth. The fixed readout in the hood is big and readable at both sizes ([rest](/tmp/sf-review/pinsetter/390x700-01-rest.png), [Level up](/tmp/sf-review/pinsetter/390x700-08-mid-Level%20up.png), [360 Level up](/tmp/sf-review/pinsetter/360x600-08-mid-Level%20up.png)). Nothing is cut off and nothing scrolls. The page uses the hood's full width at 360x600 rather than the right half the sketch suggested, which is fine.

### Blockers
None.

### Should fix
1. **A ring dragged from a card changes size (fails #13 at 390x700).**
   - **What happens:** the card shows rings at ×2 (48x40), but the piece in hand is ×3 (72x60) at 390x700. The ring jumps to 1.5× its size on lift. On return it settles onto a ×3 rect centred on the card slot (−12, −10 px, +24x20) and then pops back to ×2.
   - **Repro:** at 390x700, tap the front pin (Plain with Spark), drag the Spark ring 30 px and let go.
   - **Fix:** do what the other two pages do and keep a card ring at the card's scale for the whole drag. In `down()` and `lift()`, use `sc = 2` and `nat` at ×2 when `k === 'ring'`.
2. **The home marker in the machine looks like debris and strikes through the price.**
   - **What happens:** the dashed floor ellipse in `--dim` is drawn across the cradle ledge, the sweep bar and the ball-return rail, and straight through the dimmed price plate. "$4" ends up looking struck out, which is the can't-afford look. See the [crop](/tmp/sf-review/crop-cradle-home.png), [Fit](/tmp/sf-review/pinsetter/390x700-10-mid-Fit.png) and [Buy ball](/tmp/sf-review/pinsetter/390x700-21-mid-Buy%20ball.png).
   - **Repro:** drag any cradle pin, sweep-bar power or ball 20 px.
   - **Fix:** in `drawOv()`, skip `floorRing` for homes that aren't on the deck (`OV.home.deck === false`). The empty niche and the 40% plate already show where the piece came from. If a marker is wanted, draw it above the ledge and never over the plate.
3. **The Fit and Move preview is hidden under the held ring.** This is the shared issue in the summary.

### Nits
- **The held ring covers the Sell box's `+$3`.** The ring is 72x60 and the box is 93x48 ([Sell](/tmp/sf-review/pinsetter/390x700-19-mid-Sell.png)). The readout carries the label anyway. Put `+$n` on the box's border, or move the held ring's settle point above the text.
- **Level pips stay at a spot during Swap and Replace previews.** Twin's L2 pips stay at its home while the Plain steps in ([360 Swap](/tmp/sf-review/pinsetter/360x600-15-mid-Swap.png)). Replace keeps the old pips under the new pin, even though the level resets to L1. Fix: hide the held rack pin's pips on lift, and hide the target's pips during a Replace preview.
- **Balls and gear get two landing markers.** The shadow sits at the hotspot (mid-deck), but the piece lands at a corner slot, where the red ring is ([Buy ball](/tmp/sf-review/pinsetter/390x700-21-mid-Buy%20ball.png)). Hide the shadow for slot targets or move it to the slot.
- **The ball and gear settle has little margin.** It takes 128–133 ms against a 140 ms limit, because the tween is capped at 140 and then the last frame is added. Capping at 120 ms, as Up the Lane does, gives a frame of slack.
- **The card's hint sentence is extra text.** "Drag a power onto a pin to move it, or into Sell." goes against the minimal-text rule.
- **The Swap preview's halfway step can land on another spot.** At 360x600, a diagonal swap's 50 ms midpoint covers another pin for one step. Up the Lane does the same.
- **The ring and pips are busy at 360x600.** The gold Level up ring and pips draw over the front pins' heads. That's per spec (ring above pins), and it's still readable.

---

## Pro-Shop Wall: `labs/shop-feel-pro-wall/index.html`

| # | Item | 390x700 | 360x600 | Measured |
|---|---|---|---|---|
| 1 | Follow | PASS | PASS | max error 0.00 px over 38 samples, hotspot = sprite bottom |
| 2 | No easing | PASS | PASS | 0 of 40 samples; 0 settle frames |
| 3 | Whole-number scales | PASS | PASS | 24 sprites, all ×2 / ×3 at rest, after 12 drop kinds, card open |
| 4 | Whole px at rest | **FAIL** | **FAIL** | 0 at rest and after drops, but **the card's ring sits at y = 146.375 px** (card `p` line-height 1.3 × 14 px) |
| 5 | Whole px in motion | PASS | PASS | 0 of 40 follow, 0 settle, 0 of 69 / 67 return frames off |
| 6 | No rotate/skew/scale | PASS | PASS | 0 everywhere (the tag's `translateX(-50%)` over Sell isn't on a sprite) |
| 7 | No filters | PASS | PASS | 0 |
| 8 | Preview within a frame | PASS | PASS | 13/13 (including Sell in the card); ring pixels gained 3078–3564 |
| 9 | Labels | PASS | PASS | `Place · $4`, `Replace · $4`, `Level up · $4`, `Fit · $5` (×2), `Full`, `Swap`, `Move · $1`, `Sell · +$3` (wall and card), `Buy · $6`, `Replace · $5`, `Buy · $5` |
| 10 | Label placement | PASS | PASS | 0 of 13 over the finger box or the drawn ring (but see "Should fix" 1: it covers *other* pins) |
| 11 | Hysteresis | PASS | PASS | ±4 px across back-row spots 2/3: 0 changes |
| 12 | Settle time | PASS | PASS | pins, powers, swap 86–101 ms; ball/gear 135–138 ms |
| 13 | Return | **FAIL** | **FAIL** | no target 133, pointercancel 183–216, off screen 183–200, off the top 166–183, can't afford 183–216 ms, all 0 px; **ring from a card returns 0.38 px off** (its rest rect is the sub-pixel one in #4) |
| 14 | Tap vs drag | PASS | PASS | as specified |
| 15 | Undo | PASS | PASS | exact after 12/12 drop kinds; 10 s; second drop as specified |
| 16 | No scrolling | PASS | PASS | none |
| 17 | Readable sizes | PASS | PASS | pin 87; ring/ball/gear ≥ 60 / ≥ 40; text ≥ 13 px |
| 18 | Same pin everywhere | PASS | PASS | 14x29 ×3 in hand and in the rack, landing jump 0 |
| 19 | Frame budget | PASS | PASS | 0 reads (the lift move has 0 too); handler max 0.8 / 1.0 ms |
| 20 | The game's look | PASS | PASS | game variables; Jost label; Fugaz buttons; `?look=night` all night colours; Pick, Not this (6 reasons), Copy |

By eye: it's clean and readable, and it matches the sketch. At 360x600 the powers, balls and gear move onto one ×2 shelf and Sell moves to the pin shelf, as specified ([390 rest](/tmp/sf-review/pro-wall/390x700-01-rest.png), [360 rest](/tmp/sf-review/pro-wall/360x600-01-rest.png)). The deck is the game's floor. Of the three, the wall reads most like "a shop page", which is the risk RESEARCH named.

### Blockers
None.

### Should fix
1. **The travelling tag covers the neighbouring back-row pin.**
   - **What happens:** on every drop onto a back-row spot, the tag (about 50–100 x 23 px) hangs 6 px beside the held pin's head, right on top of the next pin's head and power band. This is the risk RESEARCH §5.1 named.
   - **Seen in:**
     - [Replace](/tmp/sf-review/pro-wall/390x700-06-mid-Replace.png) onto the back-right spot hides the head and Rent band of the third back-row pin.
     - [Level up](/tmp/sf-review/pro-wall/390x700-08-mid-Level%20up.png) onto spot 2 hides spot 3.
     - [Fit](/tmp/sf-review/pro-wall/390x700-10-mid-Fit.png) and [Move](/tmp/sf-review/pro-wall/390x700-17-mid-Move-from-card.png) onto spot 1 hide Twin's head.
   - **Repro:** drag Huddle onto the back-right Anchor.
   - **Fix:** at lift, cache the rack sprites' rects. If the tag's rect on the chosen side would intersect one, use the "above the head" placement that `placeTag()` already has for Sell, or flip to the side with no pin within 42 px.
2. **The card's rings sit on a sub-pixel row (fails #4 and #13).**
   - **What happens:** `#card p{font:400 14px/1.3 …}` gives an 18.2 px line, so the ring images land at y = 146.375. A ring dragged from the card comes back 0.38 px off its rest rect.
   - **Repro:** tap a rack pin that has a power, then measure `#card img` at DPR 3.
   - **Fix:** use a whole-px line height, `14px/18px`.
3. **The Fit and Move preview is hidden under the held ring.** This is the shared issue in the summary.

### Nits
- **Two Sell zones show while the card is open, and the card cuts off the rings shelf.** You see the card's Sell and the wall's Sell together ([Move from card](/tmp/sf-review/pro-wall/390x700-17-mid-Move-from-card.png)). At 360x600 the card covers the wall's Sell and the page correctly targets the card's Sell instead ([360 Sell](/tmp/sf-review/pro-wall/360x600-19-mid-Sell.png)). Fix: hide the wall Sell while the card's own Sell is showing.
- **The return has little margin.** It's capped at 200 ms, and the measured worst case was 216 ms against a 220 ms limit. Capping at 180 ms leaves a frame of slack.
- **Nothing on the deck shows where a ball or gear goes until you drag one.**
- **The home marker on the shelf crosses the plank edge and the dimmed tag.** It's less noisy than Pinsetter's.

---

## Up the Lane: `labs/shop-feel-up-the-lane/index.html`

| # | Item | 390x700 | 360x600 | Measured |
|---|---|---|---|---|
| 1 | Follow | PASS | PASS | max error 0.00 px over 36 / 35 samples; hotspot = the pin's visible foot (sprite bottom − 1 art px, since the sprite's last row is transparent), used the same way for the rack, so landing jump is 0 |
| 2 | No easing | PASS | PASS | 0 of 38 / 37 samples |
| 3 | Whole-number scales | PASS | PASS | 23 sprites all ×2 / ×3 |
| 4 | Whole px at rest | PASS | PASS | 0 off-grid anywhere, card included |
| 5 | Whole px in motion | PASS | PASS | 0 frames off in follow, settle, return |
| 6 | No rotate/skew/scale | PASS | PASS | 0 |
| 7 | No filters | PASS | PASS | 0 |
| 8 | Preview within a frame | PASS | PASS | 12/12; ring pixels gained 2097–3717 |
| 9 | Labels | PASS | PASS | `Place · $4`, `Replace · $4`, `Level up · $6`, `Fit · $5` (×2), `Full`, `Swap`, `Move · $1`, `Sell · +$2`, `Buy · $6`, `Replace · $5`, `Buy · $5` |
| 10 | Label placement | PASS | PASS | 0 of 12 over the finger box or the drawn ring. The first run reported 2 overlaps, but that was a harness error: it counted the gold Level up plate's own pixels as ring. The corrected run is in `/tmp/sf-review/lane-kinds/`, and the screenshots agree: there's a 6 px gap. |
| 11 | Hysteresis | PASS | PASS | ±4 px across spots 8/9: 0 changes |
| 12 | Settle time | PASS | PASS | pins, powers, swap 80.5–97 ms; ball/gear 114–116 ms |
| 13 | Return | PASS | PASS | 132 / 148–166 / 166–182 / 199 / 148–165 / 132 ms, all 0 px off, state, cash and log unchanged |
| 14 | Tap vs drag | PASS | PASS | as specified |
| 15 | Undo | PASS | PASS | exact after 11/11; 10 s; second drop as specified |
| 16 | No scrolling | PASS | PASS | none |
| 17 | Readable sizes | PASS | PASS | pin 87; ring/ball/gear ≥ 60 / ≥ 40; text ≥ 13 px |
| 18 | Same pin everywhere | PASS | PASS | 14x29 ×3, landing jump 0 |
| 19 | Frame budget | PASS | PASS | 0 reads; handler max 1.0 / 0.9 ms |
| 20 | The game's look | PASS | PASS | game variables; Jost plate with a Fugaz verb; Fugaz buttons; `?look=night` all night colours; Pick, Not this (7 reasons), Copy |

By eye, this is the most "our game" of the three. It's the lane camera, with perspective gutters, the arrow marks and the foul line, and the shop sits on the approach in thumb reach ([390 rest](/tmp/sf-review/up-the-lane/390x700-01-rest.png), [360 rest](/tmp/sf-review/up-the-lane/360x600-01-rest.png), [night](/tmp/sf-review/up-the-lane/390x700-33-look-night.png)). It matches its sketch, including the ×2 single approach row at 360x600. Whether one thumb can reach the top rack can only be judged on a phone.

### Blockers
None.

### Should fix
1. **Valid targets get a dashed ring.**
   - **What happens:** Place, Replace, Fit, Move, Swap and the ball and gear slots all show a dashed red ring ([crop](/tmp/sf-review/lane-replace-crop.png), [Buy ball](/tmp/sf-review/up-the-lane/390x700-21-mid-Buy%20ball.png)). Spec 2.4 asks for a solid ring and keeps dashes for the home marker and can't-afford. So a valid target looks like the "no" state.
   - **Repro:** drag Huddle onto the Twin.
   - **Fix:** draw valid targets with a solid `FL.ring`. The game's own shop dashes Place and Replace with marching ants, so ask Josh if that was meant.
2. **The floor plate covers neighbouring pins in the rack.**
   - **What happens:** Replace onto the Twin (spot 4) puts the plate at x 156–262, y 176–202. That covers Runner's green band and the heads of the two pins beside it ([Replace](/tmp/sf-review/up-the-lane/390x700-06-mid-Replace.png)).
   - **Fix:** at lift, cache the rack sprite rects and choose the plate side, or the row's outer end, where the plate meets no sprite. If both sides are blocked, put it below the base row.
3. **The Fit and Move preview is hidden under the held ring.** This is the shared issue in the summary ([Fit](/tmp/sf-review/up-the-lane/390x700-10-mid-Fit.png)).

### Nits
- **The gutter Sell plates wrap onto two lines.** They read "Sell ·" / "+$2" in a 52x46 box ([Sell](/tmp/sf-review/up-the-lane/390x700-19-mid-Sell.png)). Use `white-space:nowrap`, or show just `+$2` in the gutter plate.
- **The ring over a gutter can be half off-screen.** The gutter catches to the screen edge, and the ring is centred on the hotspot.
- **The empty ball and gear slot markers overlap the arrow marks.** These are the dashed grey rings on the foul line.
- **`?look=night` has two problems.**
  - The gutters, which are the Sell zones, turn the same navy as the lane and can't be seen.
  - The disabled Undo looks the same as the enabled buttons.
- **The card half-covers the price plates.** It opens over the approach, and the plates' tops peek out under its edge ([card](/tmp/sf-review/up-the-lane/390x700-28-card-open-rack-pin.png)).
- **The price plates don't use the game's tag colours.** They're cream with red text, not the game's red tag with cream text (`--tag` / `--tag-ink`), which the other two use.
- **The Swap preview's halfway step can land on another spot.** It's shared with Pinsetter. The headpin's 50 ms midpoint sits exactly on Runner's spot ([Swap](/tmp/sf-review/up-the-lane/390x700-15-mid-Swap.png)).

---

## Play-like-a-person runs (all three)
Every page handled each of these without errors or left-over state. After each one, the rack sprites matched the state, nothing was translucent, and no piece was left in hand.
- Each drop kind.
- A 3-move flick with no frame waits. It landed in 53–87 ms of holding.
- A 150-move slow drag lasting 7.5 s. It landed.
- A drag released off the right edge and off the top. Both returned.
- `pointercancel` over a valid target. It returned and logged "cancelled".
- A wandering drag over all 10 spots. It changed target 16 times, then came back with a pixel-identical screen.
- Reroll and Next game. Both restocked and moved the cash, and Next game disabled Undo.
- Pick and Not this. Both made a log line.
- Copy log. The button read "Copied".

Every drag line in the log has the fields 2.9 asks for: kind, from, to or back, label, ms held, target changes and cancelled. In some return checks, a few hundred pixels differed between before and after. That was the level-up arrow's idle bob, plus antialiasing at the bottom edge of Pro-Shop Wall's footer. Neither is a defect.

For comparison, the game's own current shop is at [/tmp/sf-review/game/reviewer/shots/001-start.png](/tmp/sf-review/game/reviewer/shots/001-start.png).

## Fix round (6 December, after this review)
Each builder fixed its should-fix items and the shared one (the Fit / Move preview is now drawn above the held ring). Up the Lane's valid-target rings are solid; its lane label avoids every rack pin; the gutters show in every look. Pinsetter's card rings stay ×2 through the drag, and off-deck spots no longer get the dashed ellipse. Pro-Shop Wall's card is on whole pixels, the riding tag avoids rack pins, and there is one Sell box. `review.js` line 372 now calls `__ad.cardSell()` instead of testing the function. Re-run of `review.js` on all three: 20/20 items at both 390x700 and 360x600 (40/40 each). Real touch on an iPhone was not tested.
