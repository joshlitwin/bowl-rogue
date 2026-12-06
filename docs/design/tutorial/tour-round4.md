# Tour round 4 (5 December 2026, late)

This round fixes what the evening re-test found (`docs/playtests/2026-12-05-tour-r3/`). Josh said yes to all six fixes. The two cheap extras are in too. Nothing is committed.

Changed files:
- `labs/advancing-ten-pin/index.html`
- `tools/coach-test.js`: 106 checks, up from 83. It has new overlap checks at three sizes.
- `tools/coach-walk.js`: it now handles the one-of-each step at the prize counter.

(`README.md`, `labs/index.html` and the score-card-study and mult-balance files changed in the same tree while this round ran. They are another piece of work and aren't part of this round.)

## Finding → change

### 1. Boxes covered the top strip (steps 1, 6, 9, 11, 17)
**Found:** On the lane, the top dock sat just under the HUD, on the back wall, right over the ball number and the "0/70" display. Step 1 said "within 10 balls" while it hid the ball counter.

**Changed:** The top dock now sits under the back wall's two displays. They are measured from the look on show, because their height changes from one backdrop to another (`stripR()`).
- Every box on the lane must also leave the two displays and the HUD's score row in view (`coachKeep()`).
- If neither dock is clear of them, the box tries just above or below its target, as before.
- On a phone the displays now show above the goal, bend, start, strike, card, cond and rack boxes at all three sizes.

### 2. The shop box hid New run and Next game
**Found:** The box was docked over the bottom row for the whole shop tour, and the League game pulse sat under it.

**Changed:** In the shop the box sits over the shop's header. Its bottom lines up with the header's bottom, and it grows upward when it needs a second row.
- When the target is in the header (the bosses step), the box goes over the foot of the rack instead.
- A shop box never covers the shop's rows (PINS, POWERS), the bottom buttons or an open card. League game and its pulse stay in view.
- Trade-off: while a shop step shows, the header (score, Won, the bosses, cash) is covered. That was the only free band at 360x600. At 390x844 there is room above the panel, so less of the header is covered.

### 3. "×4" against "a strike adds 1"
**Found:** The goal line said "score ×4". Every other line spoke of Mult.

**Changed:** One set of words now runs everywhere: a strike is Mult +1; on a game's first ball, +3 instead: Mult 4. The numbers are built from `ADV.STRIKEX` and `TUNE.freshX`. Every line is 20 words or fewer.

| Where | Now |
|---|---|
| Game 1 goal | "Reach 70 within 10 balls to win. / A strike (every pin down) on ball 1 makes Mult 4." |
| Strike step, ball 2+ | "That X is a strike: every pin down. Mult +1: it scored double its points." |
| Strike step, ball 1 | "That X is a strike on ball 1: Mult +3 instead of +1. It scored 4 times its points." |
| Card step | "A ball scores its points times its Mult. Mult starts at 1; a strike: +1, or +3 on ball 1." |
| Card step, after a strike | "… Mult starts at 1; this strike: +1 (+3 on ball 1)." |
| X×4 box card | "A strike on ball 1: Mult +3 instead of +1, so Mult 4." With the twist: "…, +1 for the twist, so Mult 5". With Harvest bell: "Mult +2 for ball 1, so Mult 3". |
| How a ball scores, items 3 and 4 | "Mult starts at 1. Knock every pin down for a strike: Mult +1." / "On a game's first ball, +3 instead: Mult 4." |
| Strike lane tip (players who skip) | "Knock every pin down for a strike: Mult +1. On a game's first ball, +3 instead: Mult 4." |

The X×4 box card has one more case. With Lane bell and the twist both on, the full line runs past 20 words, so it falls back to "A strike on ball 1 makes Mult N."

### 4. The one-of-each rule
- **Spark's card:** "Twice on a pin: its first 2 balls. Two Sparks on two pins: only one counts." The old "Three times: its first 3" was cut to keep it short.
- **The second-copy warning:**
  - In the tour, the one-of-each step now also fires at the prize counter. It shows while a won pin or power that would be a second copy waits for its spot, lit on the counter's rack, and it moves on when the piece is placed.
  - Outside the tour, the same line now sits on the piece's own card, in the shop and at the prize counter. That covers a tour that was skipped (Jun), is over, or has already said it once. It is not in the brief, but Jun's case needed it. Spark's shop card isn't repeated, because its own text now says it.
  - Pins use their own lines: "Only your best Crown pin counts each ball." With levels on, it adds "Put this on yours to level it up."
- **How a ball scores grew without a signal:**
  - A rule the card gains since it was last opened now reads **New** once.
  - While such a rule waits, the score card carries a small gold dot on its top-left corner.
  - The first time the card opens, nothing is marked.
  - Seen rules are kept with the tips (`TIPS.seen`), keyed by their words. So a rule whose words change, such as the Mult 6 stop becoming 10 with Open roof, also reads New.

### 5. Highlights that didn't match the line
- **The red line:**
  - **Found:** The step lit its pin together with the whole red line, so a row looked meant.
  - **Changed:** It now lights only the pins about to cross (most valuable first), each in its own ring. The screen is dimmed around each pin through a clip path (`.cdim`, `.cring`).
  - With two or more, the line is "These pins cross the red line next ball. Knock them down, or their values come off your score."
  - With one, it is still "This pin…".
- **The step about pins outlined the needle and READY:**
  - Sam's still shows the needle step's outline left round the advance line. I couldn't reproduce it in coach-walk: there the outline is on the pins at all three sizes. The likely cause is the outline's 0.2 s slide, caught between harness calls.
  - **Changed:** A new step's outline now jumps straight to its target with no slide, so an earlier step's outline can't be left showing.
- **The tap ring on the score card:** It now sits on the card's top-right corner, clear of the "×" and "points".

### 6. WON and BEATEN covered the last ball's score card
**Found:** Both stamps landed on the card before it could be read.

**Changed:**
- The stamp's words now move into the room above the card, or below it if there is more room there (`stampClear()`). The card stays on top of WON and BEATEN.
- The win animation is unchanged: sweep, sparks and stamp. The sparks and the glow follow the words.
- If there isn't room for both, the card is hidden as before. That didn't happen at any of the three sizes.
- Timing is unchanged: on a win, the card shows alone for 1.2 s, then WON shows beside it.
- Tapping the card while a game is ending no longer opens How a ball scores. Before, it opened under the win card.

### The extras
- **The bosses step** ends only on Next. Tapping a boss still opens its rule.
- **Pin quota:**
  - A ball under Pin quota now shows its card, "+0" with the note "Under 3 pins", in the same note style as other cards. The note used to read "Under quota", and the card didn't show at all, because the score was 0.
  - A ball that knocks nothing down still shows no card.

## Checks
- **coach-test: 106 checks, all pass.** New and changed checks:
  - Every new line, word for word. "score ×4" and "×" are gone from the goal and the box card.
  - The bosses step stays until Next.
  - The card step's ghost tap is on the card's corner.
  - The Pin quota note and its card.
  - How a ball scores: nothing New the first time; then the score card's dot, the New lines once, and none after.
  - The one-of-each step at the prize counter. The note on the prize card and on the shop card when the tour is skipped, for a power and a pin. Spark's shop card says it once.
  - Two crossing pins: "These pins", lit on those two only, most valuable first.
  - **Headless Chrome at 390x700, 360x600 and 390x844:** 22 steps are set up as they come in the tour. The new ones are rednum with two pins, start, nextball, one-of-each in the shop and at the prize counter.
    - Every box is clear of its target and every open card.
    - On the lane, it is clear of the ball-number display, the score/target display and the score row.
    - In the shop, it is clear of every row and the bottom buttons.
    - Every box is on screen, with no scrolling.
    - The page's own geometry is measured, not the game's `coachKeep()`.
  - Two crossing pins are ringed, each ring on its pin.
  - WON's and BEATEN's words don't overlap the last card, which stays visible and on top.
  - The Chrome checks use mouse events, not touch.
  - `CHROMEONLY=1` runs the Chrome checks alone. `SHOTS=<dir>` saves a still of each one.
  - The jsdom pages are now closed before Chrome starts. Their game loops kept running and slowed puppeteer enough to time out a page load.
- **Stills looked at** for every changed step at all three sizes: goal, bend, start, strike, card, cond, rack, nextball, both red-line cases, pows, fit, pins, bosses, both one-of-each steps, WON, BEATEN, the Pin quota card, How a ball scores with New, and the second-copy notes on the shop and prize cards.
- **Every test in HANDOFF's list passes, and `npm test` reports errors 0.**
  - `shop-fixes-test` (55): one check was changed on purpose. It tested the old goal ("score ×N"), strike and card lines.
  - `drag-pins-test` (22) and `controls-test` (14) also pass.
- **coach-walk** ran through game 4 at 390x700, 360x600 and 390x844. Every step came, with no scrolling and no page errors.
  - At 360x600 and 390x844 the walker won game 1 before a card came, so it came as card2 in game 2, as designed.
  - No duplicate Spark came up in the walk, so the prize-counter step was checked in coach-test only.
- **tut-play.js and shop-play.js both work:** start, one tap, stop.

## Not tested
- Real touch and iOS Safari. The dimming around several pins uses `clip-path: path(evenodd, …)`, which needs Safari 13.1 or later.
- How the stamps look in motion. They were checked as stills at 0.7 s and 1.5 s.
