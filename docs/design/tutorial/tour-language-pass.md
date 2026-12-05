# Tour language, timing and covering pass (5 December 2026)

Josh played the tour on his iPhone and sent nine screenshots of the parts he found confusing: `/tmp/ta/josh-tour/01-…09-*.png`. His words: "confusing from a language perspective", "some of them move very quickly so it's hard to know what it's referring to", "they cover up the screen like in the shop."

The sources for this pass:
- The code is a snapshot of `labs/advancing-ten-pin/index.html` taken this afternoon. That is `COACHV`, `COACH`, `coachStep`, `coachPlace`, `howItems`, the lane tips in `moment()`, and the piece text in `POWERS` and `PINS`.
- Josh's screenshots are 390x844, his phone's size.
- A `coach-walk.js` run on the snapshot at 390x700 (a copy of the tool pointed at the snapshot, so the repo was not touched) produced stills in `/tmp/cw/w390/`.
- No line here has been built or tested, and nothing has been tried with real touch.

Pixel heights below are CSS px at 390x700 unless noted. The screen bands at that size are:

| Band | y |
|---|---|
| HUD | 0–118 |
| Back wall | 120–205 |
| Pin deck | 205–300 |
| Middle of the lane (the score card and the game-start card sit at 395–490) | 300–500 |
| Ball | 500–550 |
| Needle | 605–625 |
| READY | 645–695 |

## Words used throughout
The same four sentences are used everywhere, so "a strike is ×2" and "ball 1 is ×4" read as one rule:
1. **A ball scores its points times its Mult.** On the card this is points × Mult.
2. **Mult starts at 1. A strike adds 1.** This is "+1 Mult" written out. A strike with nothing else scores double.
3. **On a game's first ball, a strike adds 2 more: Mult 4.**
4. **Every +Mult adds on.** For example, a strike and +1 Mult make Mult 3.

"Strike" is glossed once per screen as "every pin down". The tour stops writing chains like "+1 Mult, ×2. On ball 1, +2 more: ×4". A breakdown in notation appears only on a card the player opened on purpose (the box card, the score card).

## 1. Every line, today and proposed

All proposed lines are 20 words or fewer. (n) is the word count.

### Game 1, on the lane
| Step | Today | Proposed | Why |
|---|---|---|---|
| goal (01) | Reach 70 in up to 10 balls to win. A strike (every pin down) on ball 1 scores ×4. | **Reach 70 within 10 balls to win.** ⏎ **Knock every pin down on ball 1 to score ×4.** (17) | "In up to" reads awkwardly, and the bracket breaks the sentence. Two ideas, so each gets its own line (the caption needs a line break). It still lights the X×4 box. |
| aim | Drag the ring to aim. | **Drag the ring sideways to aim.** (6) | Bev read it as "aim at this pin". |
| ready | Tap READY. | unchanged | |
| needle | Tap THROW while the needle is in the green. | unchanged | |
| advance (02) | Pins you miss advance a row and double, each ball. Past the red line, one costs you its value. | **Pins left standing advance a row and double.** (8) | Today it holds two ideas, and "each ball" hangs off the end. The red line moves to rednum, which lights it next to a pin that is about to cross. Light only the pins. |
| bend | Drag the diamond to curve the ball. | unchanged | |
| rednum | A red number crosses the red line next ball, unless you knock it down. | **This pin crosses the red line next ball. Knock it down, or its value comes off your score.** (18) | It now carries the cost that left the advance line. "A red number crosses" made the number the thing that moves. Light the pin and the red line together. |
| peek (03) | Tap a pin to read it. You can tap almost anything to read it. | **Tap a pin to read it.** (6) | The second sentence repeats the first. The end line already says "Tap anything to read what it does". |
| peekclose | Growth 2: it doubles each ball. The three boxes hold powers from the shop. Tap the lane to close. | **Powers you buy go in these three boxes. Tap the lane to close.** (13) | The card it lights already says "Doubles each ball it stands (Growth 2)", so the Growth clause was a repeat. |
| start | Drag the ball to start from another spot. | unchanged | |
| strike, ball 2 or 3 (strikeX) | That X is a strike: +1 Mult. Mult starts at 1, so ×2. On ball 1, +2 more: ×4. | **That X is a strike: every pin down. It scored double its points.** (13) | One idea. Mult is taught on the card step that follows, where the card shows "× 2 Mult" and "Strike +1 Mult". The ball 1 clause is already in the goal line. |
| strike, ball 1 (strike1) | That X: a strike on a game's first ball. +1 Mult, and +2 Mult for ball 1, so ×4. | **That X is a strike on ball 1: every pin down. It scored 4 times its points.** (17) | It mirrors strikeX. The sum is on the X×4 box card for anyone who taps it. |
| card, no strike taught (cardS) (04) | Points × Mult. A strike: +1 Mult, ×2. On ball 1, +2 more: ×4. Tap for how a ball scores. | **A ball scores its points times its Mult. Mult starts at 1; a strike adds 1.** (16), with a ghost tap on the card | This is Josh's main example of stacked notation. It is now two plain sentences. The ghost hand replaces "Tap for how a ball scores" (show, don't tell). The step already waits for that tap. |
| card, this card is a strike (cardSX) | That X: a strike, +1 Mult: ×2 (×4 on ball 1). Points × Mult. Tap for how a ball scores. | **A ball scores its points times its Mult. Mult starts at 1; this strike added 1.** (16), ghost tap | Same as cardS. |
| card, strike taught (card) | The ball's score: points × Mult. Tap here for how a ball scores. | Same as cardS. | One line, not two variants. |
| card with notes (cardN) | The ball's score: points × Mult, and under them, what added. Tap here for how a ball scores. | **A ball scores its points times its Mult. The line below shows what added.** (14), ghost tap | |
| card2 (game 2) | as card | as card | |

### Win card, shop, game 2 and later
| Step | Today | Proposed | Why |
|---|---|---|---|
| track (06) | A run is 12 games. Every third is a boss. Lose a game and the run is over. | **This is your run: 12 games. Lose one and the run ends.** (12) | Three ideas, and the boss icons on the track already show "every third". The bosses step in shop 2 names them. |
| winnext | Spend your winnings in the shop. | unchanged | |
| pows | Powers go on your pins. Tap one to read it. | **Powers go on your pins. Tap one.** (7) | Shorter, so it fits the shop's one-line dock (section 3). |
| fit | Tap one of your pins to buy the power and fit it there. Each pin holds three. | **Tap the pin it goes on to buy it.** (9) | "Each pin holds three" is shown by the three boxes. |
| fit for a +Mult power (fitM) (07) | Tap a pin to buy Spark there. +Mult adds on: a strike and +1 Mult make ×3. | **Tap the pin it goes on to buy it.** (same as fit) | The Mult arithmetic arrives before the player has seen a +Mult fire. Stop marking the `mult` lane tip as seen here. Then the tip comes on the first ball where two things add to Mult, with the score card showing the sum. |
| pins (08) | A new pin replaces one of yours and takes over its powers. Tap one to read it. | **A new pin replaces one of yours and keeps its powers.** (11) | Drops the "Tap one" that repeats pows. "Takes over" read as the new pin taking something from you. |
| shopnext (09) | Next game when you're ready. | **Drop.** Pulse the League game button instead. | It adds nothing: the button names the next game and its target. |
| cond | Most games have a twist. Tap it any time to read it again. | **This game has a twist. Tap it to read it again.** (11) | It is about this game, the one the player is looking at. |
| nextball | Hold this to see where the pins will stand next ball. | unchanged | |
| rack | Your rack: every pin and power you own. | unchanged | |
| bosses | The run's four bosses. Tap one to see its rule and what it's hard on. | **The run's four bosses. Tap one to see its rule.** (10) | The card itself says what each boss is hard on. |
| intro | Boss game: this rule holds all game. | **Drop.** | The boss card names the rule, and the bosses step came one game earlier. Theo skipped the tour here (an open item in mult-fixes). |
| claw | A free prize. Tap one, then Grab. Tap New prizes once to swap all three. | **A free prize. Tap one, then Grab.** (7) | The button is labelled. |
| over | Lose a game and the run ends. Start a new run from here. | **Start a new run from here.** (6) | The track step said the rule, and the sheet says Run over. |
| end | That's the tour. Tap anything to read what it does. Good luck. | **That's the tour. Tap anything to read what it does.** (10) | "Good luck" is filler. |

### Floating steps
| Step | Today | Proposed | Why |
|---|---|---|---|
| growth, Growth 3 (grow3) | This pin has Growth 3: its value triples each ball it stands, not doubles. | **This pin triples each ball it stands (Growth 3).** (9) | Plain verb first, the term in brackets. This is the same pattern as the Plain and Anchor cards. |
| growth, Growth 4+ (growN) | This pin has Growth N: each ball it stands, its value becomes N times as much. | **This pin is worth N times as much each ball it stands (Growth N).** (14) | |
| second copy of a power (dupePow) | Sparks on two pins: only one adds to each ball. Twice on one pin, it gets stronger: see its card. | **Two Sparks on two pins: only one counts each ball. On one pin, it gets stronger.** (16) | "See its card" sends the player away from the purchase. |
| second copy of a pin (dupePin) | Crown pins: only one adds to each ball, the one that adds most. | **Only your best Crown pin counts each ball.** (8) | |
| second copy of a pin, levels on (dupePinLv) | Crown pins: only one adds to each ball. Put this one on yours to level it up. | **Only your best Crown pin counts each ball. Put this on yours to level it up.** (16) | |
| mult6 | Every +Mult adds on, up to Mult 6. Only a strike, and +Mult that needs a strike, go past 6. | **Pieces push Mult up to 6. Only strikes, and pieces that need a strike, go past.** (16) | "+Mult that needs a strike" is notation used as a noun. |

### Cards a step leads to
| Card | Today | Proposed | Why |
|---|---|---|---|
| X×4 box card (`freshLine`) | A first-ball strike: +1 Mult, +2 Mult for ball 1, so ×4. | **A strike on ball 1: +1 Mult for the strike, +2 for ball 1, so ×4.** (16) | This is a breakdown the player opened, so notation is fine here. Each part now says what it is for. |
| freshN | A first-ball strike scores ×N. | **A strike on ball 1 scores ×N.** | "First-ball strike" is jargon. |
| How a ball scores (05) | 1. Points: the values of the pins that fell, plus points that pins and powers add. 2. × Mult: starts at 1. A strike is +1 Mult: ×2. On a game's first ball, +2 more: ×4. 3. Every +Mult adds on: a strike and +1 Mult make ×3. | 1. **A ball scores its points × its Mult.** ⏎ 2. **Points: what the fallen pins are worth, plus points your pins and powers add.** ⏎ 3. **Mult starts at 1. A strike adds 1.** ⏎ 4. **On a game's first ball, a strike adds 2 more: Mult 4.** ⏎ 5. **Every +Mult adds on: a strike and +1 Mult make Mult 3.** | One idea per item, with the formula first. Item 2 today packs three rules into one. "Make ×3" becomes "make Mult 3": the sum is the Mult, and × is what Mult does. Four of the five items are 12 words or fewer. |
| How, once it can happen: the stop | Mult stops at 6. Only a strike, and +Mult that needs a strike, go past it. | **Pieces push Mult up to 6. Only strikes, and pieces that need a strike, go past.** | The same words as mult6. |
| How, once it can happen: two of a kind | Two pins of a kind, or a power on two pins: only one adds to each ball, the one that adds most. ⏎ A power that changes its own pin (its Growth, its value) works on every pin it's on. Twice on one pin, a power gets stronger. | **Two of the same pin, or one power on two pins: only the bigger one counts each ball.** ⏎ **Powers that change their own pin work on every pin they are on.** ⏎ **Twice on one pin, a power gets stronger.** | Three items, not two. The bracket is gone. |

### Piece cards shown in the tour
| Card | Today | Proposed | Why |
|---|---|---|---|
| Spark, the shop offer (07) and the power card | Knocked down on its first ball: +1 Mult. Each game, and each time it comes back, it has a new first ball. *Twice on one pin: still +1 Mult, but its first 2 balls count. Three times: its first 3.* (41 words) | **+1 Mult if this pin falls on its first ball.** ⏎ **Each time it comes back, it has a new first ball.** ⏎ *Twice on a pin: its first 2 balls. Three times: its first 3.* (34) | The payoff comes first. "Each game" is implied, because every pin comes back for a new game. "Still +1 Mult" is cut: the line says what changes. Keep the second line, because Mara read Spark firing on balls 2, 3 and 6 as a bug. |
| Plain pin card in the shop, with a power (08) | Plain ▢▢ / Spark: Knocked down on its first ball: +1 Mult. Each game, and each time it comes back, it has a new first ball. | **Plain ▢▢ / Spark: +1 Mult if this pin falls on its first ball.** | On a pin's card, show only each power's first line. Tapping the power's band gives the rest. With three powers today, the card runs to three full paragraphs. |
| Plain pin card, no power (lane) | Doubles each ball it stands (Growth 2), up to 32. | unchanged | This is the pattern the other cards follow. |
| Anchor (09) | Never advances. Growth 2, up to 32. | **Never advances. Doubles each ball it stands (Growth 2), up to 32.** (12) | "Growth 2" alone is a term with no verb, and it sits beside Plain's plain-words version. Anchor's other modes (`slip`, `slow`, `limit`) get the same "Doubles … (Growth N)" pattern, with "Triples" for Growth 3. |

### Lane tips (`moment()`)
| Tip | Today (how long it stays) | Proposed | Why |
|---|---|---|---|
| advance | Standing pins advance and double. (until aim) | unchanged | |
| redline | A pin that crosses the red line costs you its value. (3.2 s) | unchanged | It plays with its own animation. |
| strike | A strike (every pin down): +1 Mult, so the ball scores ×2. On a game's first ball: **+3 Mult**, ×4. (3.2 s) | **A strike (every pin down) scores double its points. On a game's first ball, 4 times.** (16) | Today's line is **wrong**: "+3 Mult" should be "+2 more". It also stacks notation. Players who skip the tour see this line. |
| growth | Growth 3: a pin's value triples each ball it stands. Growth 4: 4 times as much. (3.6 s) | **Growth 3: a pin triples each ball it stands. Growth 4: 4 times.** (12) | |
| mult | Mult starts at 1. Every +Mult adds on: a strike and +1 Mult make ×3. (3.6 s) | **Every +Mult adds on. The card shows each one.** (9) | It fires on the ball where it happened, and the card on screen lists each +Mult. Show, don't tell. |
| cap | Mult stops at 6. Only a strike, and +Mult that needs a strike, go past it. (3.6 s) | same words as mult6 | |
| onlane | Tap a pin to see what it does. (3.2 s) | unchanged | |
| broke, boss badge, fx | (no line) | unchanged | |

## 2. Timing audit

How a step ends, from `coachStep` and the pointerdown handler:
- **A read step** (`done:'next'`) ends on:
  - Next;
  - **any tap outside its box once it has been up 0.5 s**, and that tap also reaches the game;
  - READY.
- **A tap step** (`tapit`) ends when its lit target is tapped. After that, the next step waits 2.6 s, and up to 12 s while `coachCardOpen()` is true.
  - `coachCardOpen()` counts a pin card, How a ball scores, the ball card, a pending shop power, and the rule card.
  - It does **not** count the shop's picked offer (`pick`: the card with Buy) or a rack pin's card (`sel`/`psel`).
- **Any step** is dropped as `:passed` once its `at()` has been false for 20 frames (about 0.33 s).
- **No step appears** under a finger, or for 0.25 s after a touch.

⚑ marks a step that can end before it is read, or that ends on a tap that also does something else.

| Step | Ends by | Timer in the code | Flag |
|---|---|---|---|
| goal | Next, any tap after 0.5 s, READY | none | ⚑ An aim drag or a tap on the X×4 box ends it. |
| aim, ready, needle, bend, start | the action | none | ok |
| advance (02) | Next, any tap, READY | Shows **during** the advance (`g.mode==='step'`). The advance runs slowed ×3, about 1 s. The lit hole follows the moving pins with a 0.2 s transition. | ⚑⚑ The box arrives while the pins and the highlight are still moving. This is the "moves very quickly, hard to know what it's referring to" case. Any tap ends it. |
| rednum | Next, any tap, READY. Passes if a pin card opens (`!PEEK`). | none | ⚑ The first aim drag after 0.5 s ends it. Opening a pin card drops it for good. |
| peek, peekclose | the action | none | ok |
| strike | Next, any tap, READY | none | ⚑ |
| card / card2 (04) | Tap the score card (opens How). The step needs the card up (`cardUp()`). | Any touch elsewhere puts the card away (`cardAway`, 0.3 s), and the step passes in about 0.33 s. | ⚑⚑ Touching the ring to aim kills the step. It comes back as card2 in game 2, and only once. |
| track (06) | Next, any tap after 0.5 s | Shows 2.6 s after the win card opens (`since('win')>2.6`). | ⚑ A tap on Shop or Game recap ends it and also acts. |
| winnext, pows, fit | the action | none | ok |
| pins (08) | Next, any tap. A tap on an offer opens its card. | Next step after 2.6 s, because the offer card (`pick`) is not counted as open. | ⚑⚑ shopnext arrives 2.6 s after the player opens a pin's card, while they are reading it (09). |
| shopnext (09) | leaving the shop | none | ⚑ It appears over an open card (above). |
| cond | Tap the tile (opens the rule card), Next, any tap | The rule card it opens fades after **3.4 s** (`ruleToast`). | ⚑ A card the player asked for vanishes on a timer. Any tap ends the step. |
| nextball | hold the button | none | ok |
| rack, bosses, growth | Tap the target, Next, any tap | none | ⚑ any tap |
| dupe, mult6 | buying, or dropping the pick | none | ok |
| intro | Next, any tap (Bowl too) | none | ⚑ (drop the step) |
| claw | the action | none | ok |
| over, end | Next, any tap | none | ok: these are the last things on the screen |
| Lane tips | Their timer, or **any touch** | strike, redline, onlane 3.2 s; growth, mult, cap 3.6 s; boss badge 2.4 s; advance and broke until aim | ⚑ A 16-word line at 3.2 s is under 5 words a second, and any touch ends it early. |

**Proposed timing rules**
1. **A read step ends only on Next or Skip tour.** A tap elsewhere still works in the game, and the box stays.
   - READY is the one exception, because throwing is a deliberate move on.
2. **An action step stays until its action is done.** That is already true, except for the card step.
3. **A step appears only once its target is still.** This holds for advance after the advance (`inAim()` only) and for track after the tally (already true).
4. **A card the player opened holds the tour until it is closed.** There is no 12 s cap and no 2.6 s gap.
   - Count the shop's `pick`, `sel` and `psel`, the X×4 box card and the score-bar card as open.
   - During the tour, no card the player opened closes on a timer, including the twist card's 3.4 s.
5. **Lane tips stay until the throw** (`dur:0`), and a touch doesn't end them. They sit over the back wall and block nothing.

**Changes**
- `coachStep` and the pointerdown handler: remove "any tap after 0.5 s ends a read step". Keep READY.
- advance: drop the `g.mode==='step'` clause from `at`, so the step shows at aim with the doubled values held still.
- card and card2: while the step is up, `cardAway` leaves the score card alone (`toastHold` stays set).
- `coachCardOpen`: add `pick`, `sel`, `psel`, the box card and the score-bar card. Drop the 12 s cap and the 2.6 s `quiet`.
- cond: under the tour, the twist card stays until a tap.
- Lane tips: `dur:0` for strike, redline, onlane, growth, mult and cap. Delete the pointerdown `tipEnd`, or limit it to a tap on the tip itself.

## 3. Covering audit

**How the box is placed today** (`coachPlace`):
- If the target's middle is in the lower half of the screen, the box goes just above it. Otherwise it goes just below.
- If the box would overlap the target, it jumps to the top or bottom edge.
- `cap:'top'` (claw only) pins it to y 8.
- Nothing checks open cards, the score card, the game-start card, or sheet rows.
- The box is 74 px tall with one line and about 107 px with two lines plus the Skip/Next row.

| Step | Target | Box today (390x700) | What it covers | Flag |
|---|---|---|---|---|
| goal (01) | score bar, X×4 box | 133–240 | back wall, top of the pin deck | ok |
| aim | ring, about 315 | 350–425 | **the game-start card** (Open play · reach 70 · boss) | ⚑ |
| ready, needle | READY, THROW | just above them | the ball | ok |
| advance (02) | pins and red line | 383–490 | middle of the lane | ok |
| bend | diamond, about 385 | 273–347 | **the front pins whose values just doubled** | ⚑ minor |
| rednum | pin | 360–465 | middle of the lane | ok |
| peek (03) | pins | 315–405 | **the top of the score card** (+40, Strike +1 Mult) at 700. Clear at 844. | ⚑ |
| peekclose, start | card, ball | below or above | ok | ok |
| strike | X box in the HUD | 105–210 | **the running score and its bar** | ⚑ |
| card, card2 (04) | score card | 280–375 | front pins | ok |
| track (06) | level track | above the track | **the Paid +$N row and the "Target reached" line**, at both sizes | ⚑⚑ |
| winnext | Shop | above it | the level track (just taught) | ok |
| pows | POWERS tray | below it | the back of the rack | ok |
| fit / fitM (07) | rack | above the rack | **the POWERS tray and the bottom of the Spark card.** The card's last line at 360 (mult-fixes). | ⚑⚑ |
| pins (08) | PINS tray | below the tray | **the POWERS tray and the pin card that opens there** (the Plain card after a buy) | ⚑⚑ |
| shopnext (09) | League game | above it | **the rack's front pins.** Appears over an open Anchor card. | ⚑ |
| cond, rack | HUD | 130–240 | back wall | ok |
| nextball | preview button | 530–625 | the ball | ok |
| bosses | boss icons in the shop header | 110–220 | **the PINS offers** | ⚑ minor |
| intro | the boss's rule | above it | **the boss card's pin diagram** | ⚑ minor (drop the step) |
| dupe, mult6 | rack | above the rack | **the offer card and the POWERS tray** (as fit) | ⚑⚑ |
| How a ball scores (05) | (a card) | centred on the lane | pins, and the lane behind | ok: the player opened it |
| Lane tips | none | top of the lane stage | back wall | ok |

**Proposed placement rules**
1. **Smaller box.** Move "Skip tour" to a small "Skip" in the box's top corner, and put Next at the end of the text row.
   - That makes a box 44 px with one line, or 66 px with two.
   - No caption runs past two lines at 360.
2. **On the lane, the box docks in the band away from its target.**
   - The top dock is just under the HUD, over the back wall (120–186 at 700).
   - The bottom dock is just above the needle bar (535–601).
3. **The box never covers an open card**: a pin card, the score card, the game-start card, How a ball scores, the box card or the rule card.
   - If the far dock overlaps one, the box uses the other dock.
   - If both docks overlap, it shrinks to one line (44 px).
4. **On a sheet, the box sits outside the sheet.**
   - On the win card, boss intro, prize counter and Run over, it goes at the top (y 8, over the dimmed HUD).
   - In the shop, which is full height, it docks at the bottom over the New run / League game row. It never rises above the rack's front pin, so shop lines are at most two lines (all proposed shop lines are).
5. **While a card the player opened is up**, a step already showing shrinks to one line in its dock (rule 4 of section 2 stops new ones).

| Flagged step | New place |
|---|---|
| aim | bottom dock. The game-start card stays readable. |
| bend | top dock, one line. The doubled pins stay visible. |
| peek | bottom dock. The score card stays clear. |
| strike | bottom dock. The score and bar stay clear. |
| track | top, over the dimmed HUD. The Paid row and "Target reached" stay visible. |
| fit / fitM, dupe, mult6 | shop bottom dock. The offer card and the POWERS tray stay visible. |
| pins | shop bottom dock. The card that opens under the PINS tray stays clear. |
| shopnext | dropped. The button pulses. |
| bosses | shop bottom dock. |
| intro | dropped. If kept, it goes at the top. |
| others (goal, advance, rednum, card, cond, rack, nextball, growth, end) | the far dock by rule 2. That matches today except for the exact height. |

## 4. Top 10 changes by impact
1. **Read steps end only on Next** (READY aside). A tap elsewhere no longer dismisses them. This fixes "moves very quickly" for advance, rednum, strike, track, cond, rack, bosses and growth.
2. **Hold the tour while a card the player opened is up, including shop `pick` and `sel`.** This removes the 2.6 s and 12 s timers. It fixes the shop steps landing on the Anchor and Plain cards (08, 09).
3. **Rewrite the Mult lines in the four shared sentences.** That covers the goal, strike, card and How a ball scores (01, 04, 05). This ends "×2 vs ×4" as two rules and the stacked notation.
4. **The shop box docks at the bottom over the button row, and the win card's box goes at the top.** This uncovers the POWERS tray, the offer card and the Paid row (06, 07, 08).
5. **The card step keeps the score card up while it shows.** Today the first aim touch kills the step that teaches Mult.
6. **The advance box comes after the advance, on still pins, with one idea.** The red-line cost moves to rednum (02).
7. **Fix the strike lane tip's wrong "+3 Mult"**, in plain words. Players who skip the tour see it.
8. **Cut fitM's arithmetic.** Let the `mult` lane tip fire when two +Mult add on, with the card showing it (07).
9. **Shorter piece cards.**
   - Spark leads with "+1 Mult if this pin falls on its first ball".
   - A pin's card shows each power's first line only.
   - Anchor says "Doubles each ball it stands (Growth 2)" (07, 08, 09).
10. **Drop or trim low-value lines**: shopnext, intro, peek's repeat, peekclose's Growth clause, track's duplicate of over, claw's second sentence, "Good luck". Lane tips stay until the throw.

**Not done:**
- Nothing is built.
- The covering rules need a screenshot pass at 390x700, 360x600 and 390x844 once they are in.
- Real touch is still untested.
