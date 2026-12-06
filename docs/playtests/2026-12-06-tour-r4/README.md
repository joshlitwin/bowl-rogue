# Tour re-test on the round 5 build (5–6 December, late)

Five fresh new-player agents played the Tutorial live (`tools/tut-play.js`, 390x700) on `main` at `994c21d` (tour round 4 + round 5: frames, no Mult limit, recap breakdown, no "copy"). Same five kinds of player as `2026-12-05-tour-r3/`. Real touch wasn't tested. Reports: `mara4.md`, `theo4.md`, `bev4.md`, `sam4.md`, `jun4.md`. Answer key: `KEY.md`.

New this round: a last-look task after the quiz (win a game, open the game recap, tap two frames).

| Player | How far | Skipped? |
|---|---|---|
| Mara, casual | won games 1–4 | no |
| Theo, Balatro | lost the tour's game 1 (63/70); New run won 1–2 | no |
| Bev, league bowler | won 1–3, lost game 4 (50/115); New run won game 1 | no |
| Sam, careful reader | lost game 1 twice (10/70, 44/70); won it on a third run | no |
| Jun, impatient | won games 1–4 | at the Mult step, frame 5 (it has no Next) |

## Quiz from memory (key: 14 · 40 · 20 · 8 · Mult 2 · no limit · 10 frames, 70)
| | Q1 | Q2 | Q3 | Q4 | Q5 two Sparks | Q6 Mult limit | Q7 frames |
|---|---|---|---|---|---|---|---|
| Evening (r3) | 5/5 | 5/5 | 5/5 | 5/5 | 3/5 | 0/5 (old Q6) | n/a |
| **This round** | 5/5 | 5/5 | 5/5 | 5/5 | **4/5** (Mara guessing) | 0/5 sure; 3 guessed "no limit" | **5/5** |

Q5: Sam never saw a Spark. Q6: nothing in the tour says Mult has no limit; players only saw caps on pin values (32/64).

## The new things
- **Frames: works.** Q7 5/5. Every coach line read "frame", and no player quoted a leftover "ball N". Still "ball": "A ball scores…" (by design) and Run over's **"BALL 18 BEST"**, which Sam and Theo misread (it's the frame's net after a crossing cost). Bev and Mara: in bowling a frame is two balls (three in five-pin), and nothing says there's only one.
- **Game recap: works.** All five found it, and all ten tapped frames added up (points × Mult, notes, crossing cost, "Pins … = N").
  - The recap header (and the win and Run over cards) count up from a low number, so all five first read a wrong score ("35 / 115", "29 / 85", "22 / 115"…).
  - The piece chips under the tiles ("+1 Mult Spark", "+10 Rent") read as belonging to the tapped frame (Theo, Mara). They're game totals.
  - The crossing cost "-4" in a frame card has no label (Sam, Mara).
- **"Copy" is gone.** No player saw it. The one-of-each line came as "Rent on two pins: only one counts each frame. Twice on a pin, it gets stronger." (Mara, prize counter.)

## Fixed since r3
- Boxes no longer hide the top strip: no complaints.
- The red-line step lights only the crossing pin(s): rated 1 by Mara, Jun and Bev.
- WON / BEATEN no longer cover the last card (Sam 114: the card sits clear below WON).
- ×4 against "+1" no longer clashes: Q2 and Q3 5/5.

## Still wrong
1. **The Mult step has no Next button and doesn't say to tap** (Mara, Theo, Bev 3, Sam 3; Jun skipped there). Its line is "A ball scores its points times its Mult. Mult starts at 1; a strike: +1, or +3 on frame 1." The only cue is the pulsing ring on the score card. Everyone who reached it got stuck. Checked: `bev4/shots/024`.
2. **The bosses step: tapping a boss throws the box over the bosses** (Mara 3, Bev). Before the tap the box sits at the foot of the rack; once the rule card opens, the box re-docks over the shop header and hides the bosses and the rule. Checked: `bev4/shots/096` → `097`. Likely round 4's "clear of open cards" docking.
3. **Missing pins the aim line runs through** (Theo, Bev, Sam, Jun). Bev lost game 4 on five misses; Sam lost game 1 twice; Theo lost the tour's game 1. The harness throws with your own timing spread, so off-green taps are real, but nothing tells a player how timing moves the ball off the dotted line. This is throw feel, so I've only reported it.
4. **The tour's game can end the run before any shop** (Theo, Sam): two of five never saw a shop on the tour, though line 8 talks about powers you buy.
5. **Score card notes against the lines:** a first-frame strike's card reads "Strike +1 Mult  First frame +2 Mult", while every line says "+3 instead" (Sam).
6. **One-of-each still missed by skimmers:** Jun (tour skipped) bought a second Spark for nothing. The rule is on the card in small grey text.
7. **"Powers you buy go in these three boxes"** comes before any shop (Jun 3, Mara, Bev, Sam 2).
8. **Smaller:**
   - The frame boxes count pins, not points (Mara, Sam).
   - The score bar showed 6 dots with 4 frames left (Sam; unexplained).
   - The diamond doesn't follow when the ball is moved (Theo).
   - The Results log's text ("Anchor trials", "paste it into our chat") shows on Run over (Sam). It's your log, so it's working as intended.
   - Pins coming back in new spots surprised Bev and Jun (by design).

## Bowling words (Bev)
"Frame" here is one ball. "Open play", "League game" and "Match play" mean other things in a league. "Rack" means your pieces. No headpin stays put.
