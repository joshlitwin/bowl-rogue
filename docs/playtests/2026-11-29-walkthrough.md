# Walkthrough playtest (29 November 2026, late)

Josh: "Put all new playtesters through the tutorial and watch for overwhelm of information and what they understand at each step." Five new-player agents played the Tutorial (`?tutorial=1&new=1`) through `tools/tut-play.js`, a live harness: one browser per player stays open between moves, so the needle and the slowed advance run in real time (briefing: `TUTORIAL-HARNESS.md`). At every coach step each noted what they understood, whether it worked first try, and overload 1 to 5. No source or docs. Mouse input through the harness; real touch not tested. Notes and stills were in /tmp and are not kept.

| Player | Who | How far | Skipped? |
|---|---|---|---|
| Mara | casual phone player, no roguelikes | won games 1-2, lost the Pin quota boss 83/90 | no (nearly, at the run/boss line and the first shop) |
| Theo | Balatro and Slay the Spire | lost game 1 67/70; second run won 1-3 to the closing line | would skip around step 9, and regret it |
| Bev | league bowler | won 1-3 to the closing line | no (tempted at the shop) |
| Sam | careful reader | won 1-3 to the closing line | no (trust dropped as taps were swallowed) |
| Jun | impatient | skipped at step 12; three runs, lost early each | yes, at the second read-and-Next box in a row |

## What worked
- The throw steps (aim, READY, THROW in the green, bend, start): one action each, first try for all five, overload 1-2.
- Tap a pin to read it; the Next preview (useful, well timed); the boss card's picture.
- The closing line, "Tap anything to read what it does", was called the most useful sentence; three wanted it earlier.

## What didn't (all five unless named)
1. **Steps that point at something to read swallowed the tap.** The boss button, the shop's bosses, Your rack and the twist each said "tap it", and the tap only moved the tour on; no card opened. Mara, Bev, Sam, Theo. Sam's trust in the tour dropped from there.
2. **The red line came too late.** It arrived at ball 3 or 4, after players had learned that standing pins grow and some had let them cross (Bev lost 4, Theo lost run 1 to two crossings). Theo: teach grow, advance and the line as one idea while it happens.
3. **The advance step closed itself** before the pins could be watched (Bev), or was missed while the board changed under the bend step (Theo, Mara, Sam: "2"s appeared with nothing pointing at them).
4. **Run structure in the middle of game 1 overloaded** (Mara 4, Jun 3, Bev 3): "12 games in four levels... boss" arrived while a pin with a big red number was sliding toward them. The run's shape read better from the win card's track (Mara).
5. **Never said:** one ball per frame, no spares (Bev, Theo, Sam, Jun); losing a game ends the run (Mara: "a gut punch", Jun); what the three empty boxes on a pin card are (all); what a red number means (Theo, Mara, Sam inferred it); what Shake does (Bev, Sam, Theo).
6. **Money-only steps were patronising** (win pay, "Spend it in the shop", "Your cash": Theo, Mara); the win line repeated the card's own text and covered it.
7. **Game 2's rack line landed on the twist banner** (Bev, Sam, Theo), and the twist step came after the banner had told them.
8. **No closing line after a loss:** Mara lost the boss; the tour went silent on Run over and the new run.
9. **Skip tour was hard to hit** (Jun: the target was only the small text).
10. **Wording:** "buy it and fit it there" read as buying the pin (Sam); "Each pin shows its value" but 1s show nothing (Sam, Mara); "Score 70" vs "beat 70" elsewhere (Sam).

## Outside the tour (not changed here)
- The frame boxes count pins while the toasts count points (Bev, Sam, Jun).
- Three words for one mechanic: double, grow, ripening; "ripening" is never defined (Sam, Bev).
- Strike ×2 in the tour vs Strike night ×3 on the banner, with the rack chip still showing ×2 (Sam).
- Where a knocked-down pin comes back is unpredictable, which decides where powers are worth putting (Theo, Bev, Mara).
- Aiming at an edge pin with the ring on it missed (Mara, Jun, Theo); what an early or late release does is never shown (Bev worked it out).
- In the shop, tapping a second boss while one card is open only closes the first (Theo).

## What changed (merged the same night)
- Steps that point at something to read let the tap through: the card opens and the tour moves on (Next is there too).
- Ball 2 teaches the board's loop in order and holds each until Next: the advance (shown while it plays, then held), the red line with "A red number crosses next ball", then scoring.
- Run structure moved to the first win card, on its level track, with "Lose a game and the run is over." The lane's run and boss steps, the win-pay step and the cash step are gone.
- The first line says up to 10 balls, one each. The pin card step says the three boxes hold powers. "Tap a pin to read it. You can tap almost anything to read it." comes at ball 3.
- Fit: "Tap one of your pins to buy the power and fit it there."
- Game 2: the twist step first, both waiting out the game-start card on ball 1; the rack step after.
- The prize counter step explains Shake. Run over gets a closing line, and the tour ends there.
- Skip tour has a bigger target.
- `node tools/coach-test.js` (25 checks), `node tools/coach-walk.js` at 390x700 and 360x600: all 25 steps in order through game 4, nothing scrolls, no page errors.
