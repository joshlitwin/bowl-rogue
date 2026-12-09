# Tour re-test on the Pro shop counter (8 December, evening)

Five fresh new-player agents played the Tutorial live (`tools/tut-play.js`, 390x700) on `main` at `07d7be1` (the Pro shop counter merged; the walkthrough's power step is now a drag). Same five kinds of player as rounds 3 and 4, new people. Prompt: `docs/playtests/2026-12-08-prompts/tour-player.md` (round 4's, plus Q8–Q10 on the shop and a section listing every shop drag). Answer key: round 4's `KEY.md` still holds for Q1–Q7 (the counter changed no rules); Q8 drag the power onto the pin, Q9 yes, Undo (one step), Q10 it levels that pin up (L1 → L2). Real touch wasn't tested. Reports: `lena5.md`, `gord5.md`, `zoe5.md`, `omar5.md`, `ruth5.md`.

**Harness note.** In this round `drag` was a mouse drag with one screenshot after letting go, so no player saw the floating piece or its readout (Place, Fit, Full…) before dropping. Since 8 December `tut-play.js` and `shop-play.js` drag with a finger and take a screenshot while the piece is still held. The two shop testers (`SHOP-R4.md`) had the new drag.

| Player | Tutorial run | After | Shops used |
|---|---|---|---|
| Lena, casual | lost game 1, 20/70 | New run: won game 1 | 0 |
| Gord, league bowler | lost game 1, 55/70 | New run: won game 1 | 0 |
| Zoe, impatient | lost game 1, 49/70 | two New runs, lost game 1 both (65, −35) | 0 |
| Omar, Balatro | lost game 1, 8/70 | New run: won games 1–3 (boss beaten) | 2, with no coach |
| Ruth, careful reader | **won games 1–4** | | 3 + the prize counter, with the coach |

Round 4: 2 of 5 lost the tour's game 1. This round: 4 of 5.

## Quiz from memory (key: 14 · 40 · 20 · 8 · Mult 2 · no limit · 10 frames, 70 · drag · Undo · levels up)
| | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 drag a power | Q9 undo | Q10 drop on same kind |
|---|---|---|---|---|---|---|---|---|---|---|
| Round 5 | 5/5 | 5/5 | 5/5 | 5/5 | 2/5 (3 never saw Spark) | 0 sure; 2 guessed "no cap" | 5/5 | 2/5 knew (Omar, Ruth); 3 guessed right | 2/5 | 0/5 (3 guessed "merge or level up") |

## What went wrong
1. **The tour's game 1 is lost too often, and losing it ends the tour before the shop.** 4 of 5 lost it (8, 20, 49, 55 of 70). The run ends, the coach says "Start a new run from here", and the coach does not come back in the New run, so the shop, the drag step, the bosses, the rack and the prize counter are never taught. Omar reached two shops in his New run with no coach at all.
2. **What lost the game was the throw, every time:** the ring put on an edge pin (or a red crossing pin) sends the ball into the gutter or past it (Lena 026/042, Gord 025/037, Zoe 023/044/093, Omar 034/038); a dead-centre straight ball splits the rack (Lena, Omar). Checked in Zoe's 023–026: the ring was on the red 4; her tap was late (needle right of the green, 025), the ball ran right of the red pin and took the yellow 4 behind it, so the red pin crossed (+4 / −4). The crossing costs then double each frame (−16, −32), and with Mult 1 a casual player can't outscore them (Zoe went to −35). Throw feel is Josh's call; nothing was changed.
3. **Drops are aimed with the finger, not the floating piece.** The drop point is where the held piece is drawn, above the finger (Pinsetter's offset: about 36 px below a spot's foot for a pin, about 12 px above it for a power). Omar and Ruth each dropped a power "on the middle of the headpin" and it went to the pin behind (both fixed it with Undo, then dropped lower). Both gave up putting a shop pin (Anchor) on the rack: two drags each onto a back pin's base or body did nothing, with no message. Reproduced in Chrome: a pin dropped with the finger on a spot does nothing; the same drag 36 px lower places it. With no held screenshot they never saw the piece or its label (Ruth: "I never saw a label while holding anything"). The shop testers with the held screenshot are in `SHOP-R4.md`.
4. **"Every +Mult adds on. The card shows each one."** (a first-time tip, the first frame with two Mult sources) was rated 3 by Gord and Ruth: since Tally on the lane, the card shows only `points × Mult`; the sources pop on the lane. The line is from before Tally.
5. **Silent refusals:** a full pin refusing a power (Ruth 132), an unaffordable piece held (Ruth 057), a pin drop that lands nowhere: no message on any (the top bar's readout would say it, but only while held).
6. **The Rent warning comes after paying** ("Rent on two pins: only one counts each frame", Ruth 097). The card says "Twice on a pin" but not "on two pins".
7. **Repeats from round 4, still open:** "Mult" on the first line before it is defined (Lena 3, everyone 2); the recap header counts up from a low number (all four who opened it read a wrong score first); the recap's piece tiles are game totals but read as the tapped frame's (Omar, Ruth); frame boxes count pins, not points (Gord); "STOPPED BY Open play" reads as if something stopped you (Lena, Gord, Zoe); Run over's "BALL 11 BEST" (Lena); the Results log reads as a developer dump (Zoe, Omar).

## What worked
- Q1–Q4 and Q7 5/5 again: points × Mult, the strike lines and Growth are learned.
- Undo: both who used it got the full refund and read it as a safety net ("took the fear out of buying", Omar).
- One action per coach step: no one skipped (Zoe, the impatient one, didn't either).
- The score card's `points × Mult = +score` with the crossing cost in red under it; every recap frame tapped added up.

## Words
"Growth 2" read as +2 (Omar, Zoe, Ruth); "Rent" is a cost to an accountant (Ruth); "Open play"/"League game"/"Match play" mean other things to bowlers and say nothing to others; "Pro shop" is where a bowler gets a ball drilled (Gord); "frame" is one ball here (Gord); "boss" and "Pin quota" unexplained before game 3; "BEND"/"START" lane labels never used by the coach; "Sell" never explained (Ruth).
