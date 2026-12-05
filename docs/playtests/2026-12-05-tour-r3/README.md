# Tour re-test after the language, timing and placement pass (5 December, evening)

Five fresh new-player agents played the Tutorial live (`tools/tut-play.js`, 390x700) on the uncommitted tour pass (`docs/design/tutorial/tour-pass-built.md`), on top of the shop round-3 changes. Real touch wasn't tested. Reports: `mara3.md`, `theo3.md`, `bev3.md`, `sam3.md`, `jun3.md`.

| Player | How far | Skipped? |
|---|---|---|
| Mara, casual | lost game 2 twice | no |
| Theo, Balatro | won 1–3, into game 4 | no |
| Bev, league bowler | won 1–3, into game 4 | no |
| Sam, careful reader | lost game 1 on the tour; won 1–3 on a New run | no |
| Jun, impatient | won 1–3 on run 2, into game 4 | at "Tap a pin to read it" after ball 2 (same as before) |

## Quiz from memory (key: 14 · 40 · 20 · 8 · Mult 2 · only on a strike)
| | Q1 | Q2 | Q3 | Q4 | Q5 two Sparks | Q6 past 6 |
|---|---|---|---|---|---|---|
| Morning | 5/5 | 4/5 | 5/5 | 5/5 | 4/5 | 3/5 |
| Afternoon | 5/5 | 5/5 | 5/5 | 5/5 | 2/5 | 0/5 |
| **Evening** | 5/5 | 5/5 | 5/5 | 5/5 | **3/5** | 0/5 |

Q6 can't be learned in the tour: the Mult 6 stop never comes up in it.

## Fixed
- **Steps no longer vanish before they're read** (Sam: "no step disappeared before I'd read it"; Theo, the same). The one exception: the bosses step closed on a tap (Bev).
- **The tour no longer lands on a card the player opened.**
- **Every score-card breakdown added up** (Sam), and the score card is still the best teacher (all five).

## Still wrong
1. **Boxes cover the top strip** (ball number, "0/70", the score) while talking about it: Mara, Theo, Bev and Sam, on steps 1, 6, 9, 11 and 17.
2. **The shop box docked at the bottom hides New run and Next game** for the whole shop tour (Theo), and the Next game pulse sits under it.
3. **"Knock every pin down on ball 1 to score ×4", then "a strike adds 1"** still reads as two clashing rules (Theo, Bev, Sam, Mara). The help card that settles it was found by luck. The first line also says "×4" where the rest says "Mult".
4. **The one-of-each rule:**
   - It appears silently on the help card later in the run (Theo, Sam: it grew from 5 to 8 rules with no signal).
   - The second-copy warning doesn't fire for a prize-counter Spark (Jun).
   - The Spark card doesn't mention it. Sam's second Spark was wasted on a first-ball strike.
5. **Highlights that don't match the line:**
   - "This pin crosses the red line" lights two or three pins, or a row (Theo, Bev, Sam).
   - Step 5's line about pins outlined the needle and READY (Sam).
   - The ring for tapping the score card sits on the "×" and "points" that the step is teaching (Theo).
6. **The WON and BEATEN stamps land on the last ball's score card** before it can be read (Bev, Sam).
7. **Smaller:**
   - The red-line cost is taught with a 4 but hits for 32 (Mara). It's taught after the first loss, not before (Jun).
   - Nothing says the score card can be tapped, outside the tour (Jun).
   - A one-pin ball under Pin quota shows no card (Bev).
   - No balls-left money after the boss win (Bev; check whether that's intended).
   - Fallen pins come back in new spots: Sam's back-corner Anchor came back in the middle. This is a design question for Josh.

## Bowling words (Bev)
- "Open play" names a level, but in league talk it means not-league play.
- "Rack" here means your set of pieces, not the pins on the deck.
- The game counts balls where a bowler counts frames.
