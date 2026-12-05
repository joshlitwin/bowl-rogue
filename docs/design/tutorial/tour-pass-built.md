# Tour pass, built (5 December 2026, evening)

This builds the plan in `tour-language-pass.md`, which Josh approved in full at 17:07. It sits on top of the uncommitted shop round-3 changes (`docs/design/shop-fixes-dec5-r3.md`) and keeps them. Nothing is committed.

Changed files:
- `labs/advancing-ten-pin/index.html`
- `tools/coach-test.js`: updated for the new lines and rules, with new checks. It now runs 83 checks, including 3 in headless Chrome.
- `tools/shop-fixes-test.js`: three checks changed on purpose. They tested the old Spark wording, the old strike chain and the dropped "Next game" step.
- `tools/powersfx-test.js`: one check changed on purpose. A Spark pin's card now shows Spark's first line only.

## What was built, against Josh's list
| Josh's yes | Built |
|---|---|
| Read steps end only on Next (READY aside) | A tap anywhere else goes through to the game, and the box stays. READY still moves a read box on. The tap-elsewhere ending and the overlay's own click handler are gone. A Next click with no step showing does nothing. |
| Hold the tour while a card the player opened is up | `coachCards()` lists the open cards: a pin card, How a ball scores, the balls card, a rule card, and in the shop a picked offer, a power or pin waiting for its spot, a rack pin's card or its power. While one is open, no new step appears, and a step already showing hides without being dropped. The 2.6 s gap and the 12 s cap are gone. While the tour runs, a rule card the player opens stays up until the next touch: the twist, the boss badge, the X×4 box, the score bar or a ball's box. |
| The four shared Mult sentences | The goal, strike, card, fresh box card, How a ball scores and the lane tips all use them. The "+1 Mult, ×2 … ×4" chains are gone. |
| Shop box docked at the bottom, win-card box at the top, never over an open card | In the shop the box docks over the New run / League game row. On the win card, prize counter and Run over it sits at y 8. On the lane it uses two docks: one under the HUD and one above the needle. Every dock is checked against the target and the open cards (see "Placement" below). |
| The card step keeps the score card up | While that step shows, a touch elsewhere doesn't put the card away. READY or a sheet still does. |
| The advance box after the pins stop, one idea | It shows at aim, on still pins, lit on the pins only: "Pins left standing advance a row and double." |
| Fix the strike lane tip's wrong "+3 Mult" | The line is now "A strike (every pin down) scores double its points. On a game's first ball, 4 times." It is built from `ADV.STRIKEX` and `TUNE.freshX`. |
| Shorter piece cards | Spark leads with "+1 Mult if this pin falls on its first ball." A pin's card shows each power's first line only. Anchor reads "Never advances. Doubles each ball it stands (Growth 2), up to 32." |
| Cut the low-value lines | The shopnext and intro steps are gone; League game pulses instead. Also cut: peek's repeat, peekclose's Growth clause, track's "every third is a boss", claw's second sentence, "Good luck", fitM's Mult sum and the bosses step's "what it's hard on". |
| Lane tips stay until the throw | strike, redline, onlane, growth, mult and cap now have `dur:0`, and a touch no longer ends them. |
| Also: the boss name on the Next game button at 360 | `fitLabel()` shrinks the name's type in half-pixel steps until it fits. Only "Rising tentacle" was cut at 360x600 (by 8 px), and it now sits at 13.5 px. All fifteen names were measured at 360x600 and 390x700, and none is cut. |

Every proposed line in the plan is used word for word, except where noted below.

## Where it differs from the plan, and why
- **The box's shape.** "Skip" is a small underlined link in the top corner, with an enlarged tap area, and the text wraps round it. Next follows the end of the text. When the last line is full, Next drops to its own row, so a box is 38 px with one row, about 60 px with two and 87 px with three.
  - The plan wanted no caption past two lines at 360. Four lines take three rows at 360: goal (two sentences on two lines, by design), rednum (18 words), dupePow and mult6. At 390, goal and rednum take three. They are still shorter than the old box (107 px), and none overlaps anything in the checks.
- **Lane docks for HUD targets.** The plan's table put goal and strike in the bottom ("far") dock. Here a target in the HUD (goal, strike's X box, cond, rack) takes the top dock, just under the HUD, because that dock sits on the back wall and doesn't cover the score or the bar. Controls targets (READY, the needle, the preview) take the bottom dock, and lane targets take the dock away from them. If a dock would touch the target or an open card, the other is tried, then just above or below the target.
- **While a card is open, the box hides.** The plan suggested shrinking it to one line. Hiding is simpler and never covers the card. Steps that point at the card itself still show: peekclose, fit, dupe, mult6 and the card step.
- **The card that comes with the step's own action doesn't hold the tour** (`keepCard`: fit, dupe, mult6). After a buy, the game opens the fitted pin's card. Without this, the pins step would wait behind a card the player didn't open, and could be missed by leaving the shop.
- **0.5 s after a tap on a step's target** (it was 2.6 s), the next step waits. That is only so the card the tap opens has time to open; the card then holds the tour.
- **Rule cards stay until a touch only during the tour.** Outside the tour they keep their 3.4 s timer, because the plan asked for this only under the tour.
- **A pin card's first line.** The trailing sentences about when a power resets or how far it can go are cut: "Each time it comes back…", "Each game…", "Refills…", "Still grows…" and "All Fares together…".
  - Shield keeps "When it does: it scores 3 times its value, and +1 Mult", since that is its payoff.
  - A Shield, Bomb or Fare pin carrying its own power keeps the whole line, because that is the pin's only line.
- **Anchor's other levels and modes.** Growth 3 reads "Triples each ball it stands"; Growth 4 reads "Is worth 4 times as much each ball it stands". The slow mode reads "Doubles every second ball (Growth 2)".
- **Strike lines.**
  - strikeX ("double") and strike1 ("4 times") are as proposed.
  - A third line, "It scored N times its points", is a safety for a strike whose Mult is neither 2 nor 4. Game 1 can't reach it.
  - The card step's "card" line is now the same as cardS, so there is one line, not two.
- **The X×4 box card's parts.** With Harvest bell (no strike +1) it reads "+2 Mult for ball 1". Lane bell and the twist add "+1 for Lane bell" and "+1 for the twist".
- **The Mult lane tip now fires during the tour as well.** fitM no longer says the sum, so this tip is where the sum is taught, on the first ball with two +Mult. Its line is the only tip line that shows during the tour, and it hides while a box is up; the tip itself stays until the throw.

## Bugs found while building, fixed
- A rack pin's power selection (`psel`) lingered from the first shop. It would have counted as an open card in the second shop and held the bosses step. Shop cards now count only while `#shopInfo` shows.
- Game 2's game-start card, still timing out under the shop sheet, held the second shop. Lane cards now count only while the lane is in view.
- The coach loop's first call ran before `run` existed and logged a TypeError at load. This was there before the pass; there is now a guard.

## Dropped
Nothing from Josh's list. `COACHV.peekclose0` merged into peekclose, and `COACHV.card` and `fitM` are gone.

## Checks
- **coach-test: 83 checks, all pass.** New checks cover:
  - Every new line, word for word.
  - A read step doesn't end on a tap elsewhere.
  - READY ends it.
  - A pin card holds rednum, and rednum comes back after.
  - A shop card holds pows.
  - The advance box doesn't show while the advance plays.
  - The card step keeps the score card through a touch.
  - The twist card stays until a touch and holds the tour.
  - League game pulses after the pins step.
  - Spark's text, the pin card's first lines, Anchor's text, How a ball scores and the strike tip.
  - Lane tips survive a touch and 15 s.
  - **Headless Chrome at 390x700, 360x600 and 390x844:** 17 steps set up as they come in the tour. Each box was checked against its target, every open card, the win card's Paid/tally rows and Run over's rows. All boxes were clear and on screen, with no scrolling. These checks use mouse events, not touch.
- **shop-fixes-test: 55, all pass.** drag-pins-test (22) and controls-test (14) also pass.
- **Every test in HANDOFF's list passes, and `npm test` reports errors 0.**
  - powersfx-test failed once, on its old Spark line, and passes after that check was updated (54 checks).
  - pieces-lab-test failed once at the prize counter ("the prize it took is in the tray") and gear-stays-test once on "it survives a reload". Both ran while two Chrome-heavy runs shared the machine. Both pass on a re-run with nothing changed, and this pass touches neither the counter nor saving.
- **coach-walk** at 390x700, 360x600 and 390x844 through game 4: every step came, with no scrolling and no page errors.
  - At 390x700 the walker won game 2 on ball 2, so rack (which waits for ball 3) was missed in that run; it came at the other two sizes.
  - At 360 the walker won game 1 before a card came, so it came as card2 in game 2, as designed.
  - The stills for every step were looked at, including the steps in Josh's nine screenshots: goal, advance, peek, card, How a ball scores, track, fit, pins, and the League game pulse that replaced "Next game".
- `tools/tut-play.js` and `tools/shop-play.js` both work: start, one tap, stop.
- **Not tested:** real touch, iOS Safari, and how the pulse and dimming look on a phone.
