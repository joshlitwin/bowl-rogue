# Round 5 (5 December 2026, evening)

Built from Josh's notes of 19:20 to 19:35 (brief: items 1–3 and 5–9; item 4 is "kept as is"). Built on top of the uncommitted tour round 4 (`docs/design/tutorial/tour-round4.md`). Nothing is committed.

Changed files:
- `labs/advancing-ten-pin/index.html`
- Tests changed only where wording or behaviour changed on purpose: `coach-test`, `shop-fixes-test`, `pieces-lab-test`, `level-up-test`, `endgame-test`, `refresh-test`, `powers-test`, `powersfx-test`, `progress-test`, `ballsgame-test`, `anchor-trials-test`, `coach-walk` (a dead step id).
- New: `tools/shop-drag-test.js` (headless Chrome, 40 checks at three sizes). Add it to HANDOFF's test list.
- `docs/design/text-audit/corpus-built.md`, regenerated.
- `/tmp/ta/shop-key.md`, the shop-play answer key (outside the repo). The copy from before this round is `/tmp/r5/shop-key.before-round5.md`.

Not touched: the score-card-study files, the mult-balance files, `README.md` and `labs/index.html` (their edits belong to the score-card study). Pennant is unchanged: the mult-balance study's cap is waiting on Josh.

## 1. "Copy of your Target" → "Levels up your Target (L1 → L2)."
- The shop pin's card now says **"Levels up your Twin (L1 → L2)."** and gives the real levels. With two of that pin at different levels it reads "(L1 → L2 or L2 → L3)". The screen-reader label says the same.
- The word "copy" is gone from everything a player reads. There is one wording for each case:

| Case | Wording |
|---|---|
| Another of the same pin on the rack | "Only your best Crown pin counts each frame." How a ball scores: "Two of the same pin: only your best one counts each frame." |
| The same power stacked on one pin | "Twice on a pin: …" on every power card. "Twice on a pin, a power gets stronger." |
| The same power on two pins | "Spark on two pins: only one counts each frame." Spark's card: "On two pins: only one counts each frame." How a ball scores: "A power on two pins: only one counts each frame. Powers that change their own pin work on both." |

- A shop pin that both levels yours up and is one-of-each shows both lines: the level line, then "Only your best … counts each frame."

## 2. Boss win "paid no money for balls left"
**Finding: the money was paid. The card hadn't shown it yet when Bev left.**
- Bev started game 3 with $2. On the win, the header read **$14** (shot 146, during the BEATEN moment). That is $2 + Pin quota $8 + 4 balls left $4.
- The shop then said "Won +$12".
- Her card shot (147) caught the tally part-way: the Pin quota coins were still popping, and the balls-left and Paid lines hadn't come in yet. She tapped Prize counter straight away.
- A boss win waits 1.7 s, then plays the 2.3 s BEATEN moment, so the tally starts late. The balls-left line comes in about 1.5 s after the card.
- Nothing in the pay code skips a boss: `g.left`, `extra` and `earn` are the same for every win. Replayed in Chrome, the card shows "4 balls left $4" once the tally finishes.

**Fix:** a tap on Prize counter or Shop while the pay lines are still coming in now finishes the tally at once, every line shown, and stays on the card. The next tap goes on.
- This applies to every win, boss or not.
- Only a pointer's click holds the card. A script's `.click()` (the bots, tut-play and shop-play set-ups) goes straight on.

**Tests (`endgame-test`):**
- A boss won on frame 3 and on frame 6 pays $4 for frames left, and the card's balls-left line and Paid line agree with the cash.
- With motion on, a first tap shows the whole tally and stays; the second tap goes to the prize counter.

## 3. Frames, not balls
Wherever the player reads a count or position of turns, it now says frame. Some examples:
- "Reach 70 within 10 frames to win." / "A strike … on frame 1 makes Mult 4."
- "This pin crosses the red line next frame."
- Every "each ball it stands" is now "each frame it stands".
- Encore "frame 8 or later". Sleeper "for each frame it was left standing".
- Spark "its first 2 frames". Slow "every 2nd frame". Runner and Rush "two rows a frame". Anchor's "two frames".
- Mirror, Pickpocket and Shuffle "After each frame".
- Early close "after frame 7". Sweep bar "After frame 5". Warm start "First three frames". Overtime "12 frames a game".
- Last stand "one frame". Brake and Wedges "that frame" / "this frame". Harvest bell "last two frames".
- The frame boxes: "Frame 2 · 9 pins". Empty boxes: "Each box is one frame: the pins its ball knocks down, or X for a strike."
- The score bar: "9 frames left".
- Win card: "5 frames · 2 strikes", "5 frames left", "Each frame left pays $1, up to $4".
- Run over's split: "4 frames 76".
- The log note "First frame +2 Mult". Lane tips: the strike tip, the Growth tip, the Next button's hold.

Kept as "ball", because it means the ball itself:
- "How a ball scores" and "A ball scores its points × its Mult".
- Pin quota, Gutter fine, gutter ball, Bumper's "Only the ball can knock it down", Target, Tentacle's "It stops the ball".
- Ball names and "Swap it with the house ball".
- The Run over record "Best ball", which is one ball's score.

Choices made:
- **Late harvest reads "From frame 8 on: ×2 Mult."**, not "frames 8 to 10". With Overtime a game has 12 frames, and the rule runs to the end.
- Twin is now "the best pin that fell with it", which avoids "the same ball".
- Fuse L3 is now "quadruples every standing pin". It was 23 words.
- Rush is now "grows twice that frame". It had gone past ballsgame-test's 80-character limit.

No code identifiers, save keys or log columns changed. The regenerated corpus has no "ball N" counts left. Every line I changed is 20 words or fewer, with no ellipses.

## 5. Move and Sell only after you tap a power (undoes the 3 December auto-pick)
- A pin's card shows its rule, its power lines and the band squares. Nothing is picked, and there is no Move or Sell.
- A faint **"Tap a power to move or sell it"** shows only while nothing is picked, and only where it fits beside the squares. "Drag to move the pin" follows the same rule; at 390 wide it usually gives way to the hint.
- Tapping a square picks and lights it, and Move and Sell appear as before, with Sell's confirm.
- These hide them again: the same square, another part of the card, or closing the card. Reopening the card starts with nothing picked.
- The tour didn't rely on the auto-pick. The shop-fixes and pieces-lab tests were updated, with new checks for each of these rules. No bot sells or moves powers.

## 6. The shop's new order, and drag to place
**Order, top to bottom:** header, Balls and Gear (one row), Powers, Pins (directly above the rack), the rack, the buttons.
- The row labels are kept.
- Checked in Chrome at 360x600, 390x700 and 390x844: no scrolling, and the buttons on screen.
- **`?shop=classic` keeps the old order** (Pins, Powers, Balls and Gear) for comparison.

**Drag to place:** press a shop pin or power card and drag it onto a rack pin.
- While dragging, the valid targets ring as after a tap, and a ghost of the card (72% size) follows the finger. The pin under the finger is outlined: dashed, or gold for a level-up target.
- Dropping a **pin** opens the same preview as a tap: Place, Replace or Level up.
- Dropping a **power** opens that pin's card with the power added (its line lit) and **Fit $n**. A tap on another rack pin moves this preview; the same pin closes it.
  - This is new: tapping a power and then a pin still buys at once, as before. A drop alone never charges.
- On a full pin, a drop gives "All three slots are full." and buys nothing.
- Dropping anywhere else cancels.
- Tap-then-tap works as before. A rack pin's own drag (swap spots) is separate and starts no shop drag. Balls and gear stay tap to buy.

**Tour:** the shop steps' box placement passes coach-test's Chrome overlap checks at all three sizes.
- One fix was needed. The pin card that opens after the first power is bought covered the Pins row the "pins" step points at, so that step now closes the card when it starts. This happens only in the new order.

**Other files:**
- `shop-play.js` needed no change: it uses no row positions, and its drag is a touch, which works.
- `SHOP-HARNESS.md` is unchanged: its gestures (tap, drag, hold) are the same.
- `/tmp/ta/shop-key.md` has new screen points, both drag gestures, the power pick, the level line, gold rings and frames.

**Tests (`tools/shop-drag-test.js`, all pass):** at each size, the order and no scrolling (both orders), plus:
- a pin dragged onto a pin opens the preview, with no charge;
- a drop elsewhere cancels;
- the Runner dragged onto the Runner: gold while over it, then Level up, with no charge;
- a power dropped on a pin opens Fit, and Fit buys it;
- a power dropped on a full pin gives the full-slots line;
- tap-then-tap still works;
- the rack drag-swap is unaffected;
- a drag with Chrome's touch emulation.

**Not covered:** real touch. Chrome's pointer and touch emulation is not a phone. **The drag needs Josh's check on iOS Safari above all:** `touch-action:none` on the cards, pointer events, and the long-press callout being suppressed.

## 7. The Mult 6 stop is gone
- `scoreAdv` now simply adds every +Mult (`m += up`). There is no ×6 and no ×10, and no "Cap: Mult" note.
- Boss rules are unchanged: Low ceiling (×3) and Flat rate.
- **Open roof is retired.** It is marked `gone`, so it is never offered: not in the shop, the prize counter or the trays. It is off the end of `TRACK`, the last entry, so no one's opened pieces shift.
  - A save holding it still loads, keeps it and draws it. It does nothing; its text reads "Does nothing now: Mult has no stop."
  - refresh-test covers all of this.
- Removed: the mult6 tour step, the Mult 6 lane tip (`cap`), How a ball scores' stop line, `COACHV.mult6`, and the stop wording in comments and the log's header.
- Updated tests: refresh-test (×7 with or without Open roof; never offered; save loads), powers-test (×7 past the old ×6), progress-test and ballsgame-test (retired gear is on neither list), coach-test (no stop step, no stop lane tip).

### Balance, before and after (seeded where the bot allows)
Before = the tree as it stood before this round's Mult change. After = the same with only the stop removed. Raw output: `/tmp/r5/balance-before/`, `/tmp/r5/balance-after/`.

**Piece values, `SEEDRS=1 node tools/power-value-bot.js 48 30` (level-1 games):** all 106 sets came out identical before and after. In game 1 the stop never binds for one or two pieces. The +Mult pieces, after:

| Piece | Value a game |
|---|---|
| Spark | +69 |
| Untouched | +44 |
| Shield | +38 |
| Bumper | +63 |
| Huddle | +68 |
| Sleeper | +77 |
| Landslide | +79 |
| Fading | +56 |
| Target | +13 |
| Crown | +17 |
| Echo L3 | +215 |
| Ringer L3 | +165 |
| two Sparks | +92 |
| two Sleepers | +117 |
| two Bumpers | +113 |
| Trophy, Pennant, Burner | ~0: run-long pins, worth nothing in game 1 |

**Late-game stacks:** `/tmp/r5/stack-bot.js` is power-value-bot with its rack sets swapped for late-game stacks, played on game 10 (three bosses beaten, Trophy filled), 48 seeded games each. It is a probe file outside the repo.

| Rack | Before | After |
|---|---|---|
| Pennant (3 bosses) | +17 | +25 |
| Trophy full (+5) | +392 | +433 |
| Echo L3 | +215 | +215 |
| Ringer L3 | +166 | +166 |
| Echo L3 + Ringer L3 | +398 | +398 |
| Burner L3 | +12 | +21 |
| Huddle L3 + Spark | +262 | +279 |
| Target L3 | +51 | +59 |
| Pennant + Trophy | +395 | +463 |
| Pennant, Trophy, Burner | +342 | +416 |
| **Pennant, Trophy, Burner L3, Huddle L3 + Spark, Target L3** | **+356** | **+774** |
| Crown L3 + Spark ×2 (strike build) | +131 | +139 |

**Run win rates by plan:** `advancing-run-bot.js 20 60 <plan> 60`, four bosses, 20 runs each. These runs aren't seeded, so ±20 points is noise.

| Plan | Before | After |
|---|---|---|
| strike | 0/20 won, mean game reached 9.6 | 0/20, 9.6 |
| ripen | 2/20, 9.8 | 1/20, 9.3 |
| harvest | 0/20, 8.3 | 0/20, 9.1 |
| wall | 5/20, 10.2 | 4/20, 10.1 |

- `npm run -s advancing-run-bot` (2 strike runs): before, lost game 12 at 340/480 and game 11 at 391/400. After, lost game 11 at 360/400 and at 396/400.
- `twice-mult-bot` (today's row, not seeded, 10 games): run 16 rack 1408 → 1182, with Pennant 1505 → 1346, strike 296 → 306, Pennant rack 1218 → 1342. All within its noise.

**What runs away:**
- A stack of several +Mult pins late in a run. The five-piece stack doubles (+356 → +774), and Pennant + Trophy gains about a sixth.
- Single pieces and Echo/Ringer L3 don't move. Their +1 never reached 6 alone.
- The four plan bots barely buy +Mult pieces, so their win rates don't move beyond noise.
- The mult-balance study (`docs/design/mult-balance/README.md`) found the same with far more runs: Pennant is the culprit.

**Proposals for Josh (none built):**
1. The mult-balance study's Pennant cap ("+1 Mult for each boss beaten, up to +3"). Pennant is left as it is until Josh decides.
2. Trophy at full (+5) is worth about +400 a game on its own late in a run. If stacks still run away after a Pennant cap, a lower Trophy cap (+3, +4, +5 by level) is the next lever.
3. Leave Echo L3, Ringer L3 and Burner: no change from the stop's removal.

## 8. Level-up targets at a glance
**On the rack:** a pin the picked (or dragged) shop pin would level up now gets a **solid gold ring with a dark edge**. Every other pin keeps the dashed pink ring.
- So the two are different shapes as well as colours.
- In a drag, the target's outline turns solid gold.

**The rack arrow:** bigger, 11 art pixels (22 CSS px) with a dark outline and a light highlight. It sits on the pin's own body, so at 360 wide it can't read as the pin behind. It bobs with the rings.
- Found: the old arrow's dark outline never drew. A comment on the same line commented the drawing code out. That is likely why it was hard to see.

**The shop card's arrow:** 22x24 px, gold with a dark outline, top right of the card (clear of the tier gem). It has a gentle pulse, which is off under reduced motion.

Screenshots (picked Twin, Twin on the rack and not), in `/tmp/r5/shots/`:
- `lv-twin-360x600-rack.png`
- `lv-twin-360x600-norack.png`
- `lv-twin-390x700-rack.png`
- `lv-twin-390x700-norack.png`

## 9. Game recap: tap a frame
In the win card's Game recap, a tapped frame opens its score card in the lane card's look. It shows:
- "Frame 4 · every pin";
- the score;
- points × Mult;
- each note (what added points or Mult);
- crossing costs, then the frame's net;
- **"Pins 2 + 2 + 1 + … = 12"**, the fallen pins' values.

How it behaves:
- It sits fixed over the recap, above the frames (or below, if only that fits), so the tapped frame stays in view, outlined.
- Any tap closes it. A tap on another frame opens that one.
- Checked with no scrolling at 360x600 and 390x700.

Data: `resolve` now also stores the fallen pins' values on the frame (`f.pv`). `gameBalls()` carries `pt`, `sc`, `cs`, `sw`, `pv` and `k` into `run.pay.balls`.
- Saves stay compatible. A frame from an older save opens with its score and notes; it has no points × Mult line.
- `advancing-save-test`, `replay-test` and `endgame-test` pass. endgame-test has 6 new checks.

**Run over has no frame-by-frame view.** It shows the strikes / other frames split. I didn't add one, so this is the win card's recap only.

If the score card study (`labs/score-card-study/`) produces a pick, this card can take its look. For now it reuses the current card's content.

## Checks
**Tests:**
- Every test in HANDOFF's list passes. The last full run: `/tmp/r5/tests1`, with the fixes after it re-run.
- coach-test passes 105 checks, including the Chrome overlap checks at 390x700, 360x600 and 390x844.
- shop-fixes-test 60, drag-pins-test 22, controls-test 14, shop-drag-test all.
- `npm test` errors 0.

**Walkthrough:** `coach-walk` ran at 360x600 and 390x700 through game 4. All 22 steps came, in order. Stills are in `/tmp/r5/cw360/`, `/tmp/r5/cw390/`.

**Stills looked at (`/tmp/r5/shots/`, `/tmp/r5/dragshots/`, `/tmp/r5/coachshots/`):**
- the level-up card;
- a boss win's card once the tally ends ("5 frames left $4");
- the frame boxes and their cards;
- the recap frame card;
- the shop in both orders at three sizes;
- drag mid-way, the drop preview and the Fit preview;
- the walkthrough's goal, rednum, pins, bosses and one-of-each steps.

`tut-play.js` and `shop-play.js` both work: start, a tap, a drag, stop.

## Not tested
- Real touch, and iOS Safari above all for the shop drag. All pointer input here was mouse events and Chrome's touch emulation.
- Motion and timing as a person sees them: the tally hold, the arrow's pulse, the ghost following a finger.
