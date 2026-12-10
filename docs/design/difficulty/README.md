# Difficulty: Josh's 9 December log and a first bot model

Josh, 9 December, evening: "I am kind of cruising through the game right now… maybe that means we need some difficulty scaling like the way Balatro and other games have different limitations or requirements or even just points that scale more aggressively." On reading the log: "You are saying the games were close but forgetting how many throws I had left. The games were never close." **The measure is balls used out of ten, not the score margin** (a game ends as soon as the target is reached).

## His runs (balls used per won game, by level of three games)

| Run | Build | L1 | L2 | L3 | L4 | L5 | L6 |
|---|---|---|---|---|---|---|---|
| 38 (won 18) | first-ball strike, ×14 Mult (Huddle, Target, Pennant, Spark, Bomb) | 3.7 | 3.0 | 2.7 | 4.0 | 4.0 | 4.7 |
| 20 (won 18) | the gutter loop: gutter, gutter, one ball (Pennant, Fuse, Burner) | 6.7 | 7.7 | 3.7 | 3.0 | 3.0 | 3.0 |
| 18 (won 18) | Veteran, Echo, Grudge, Kingpin | 4.7 | 5.7 | 6.3 | 6.7 | 9.0 | 8.0 |
| 14 (won 18) | Anchors, Kingpin, Pennant | 7.3 | 5.3 | 3.7 | 5.7 | 5.0 | 3.7 |

Run 18 is the only one with pressure late. Run 20 is a solved loop: from game 7 on, the same three inputs every game, one ball worth 1,000 to 1,800 against targets of 200 to 840.

## Bots (mult-balance-bot.js, six-boss runs)

Plans as in `docs/design/mult-balance/README.md`. "Skilled": 60 lines a ball, 40 ms timing spread, 12 runs a plan. Copies of the game under `/tmp/dv/<variant>/`; the game was not changed.

**The bots strike far less than Josh**: the strike plan won 5 of 12 using 6 to 8 balls late, where he won with 3 to 5. So bot win rates are a floor for him, and the bots can't set the target curve on their own. What they can show is which change hits which build.

| Variant | strike | loop | pennant | mixed | wall | twice |
|---|---|---|---|---|---|---|
| Today (skilled) | 5/12 | 9/12, 91 of 134 late games in ≤3 balls | 12/12 | 9/12 | 6/12 | 11/12 |
| **No growth on a ball that knocks nothing down** | 5/12 | **2/12, 4 of 63** | 12/12 | 9/12 | 6/12 | 8/12 |
| No growth + middle curve (×1.18 a game from game 8: 1,240 at game 18) | 0/12 | 0/12, 4 of 62 | 9/12 | 8/12 | 2/12 | 8/12 |
| Steeper targets alone (×1.25 a game from game 8: 2,330 at game 18), 30-line bots, 20 runs | 0/20 | 4/20, still 3.2 balls in level 6 | 0/20 | 0/20 | 0/20 | 3/20 |

- **Steeper targets alone punish every build except the loop**: the loop's one big ball grows with the board, so it still finished level 6 in about 3 balls while every honest build fell over.
- **"A ball that knocks nothing down: standing pins advance but don't grow"** takes the loop apart (9 wins of 12 to 2; games won in three balls or fewer, 91 to 4) and leaves strike, Pennant, mixed and wall exactly where they were; the score-twice rack lost 3 runs. It also ends the deliberate-gutter opener Josh kept on 29 November ("it costs a ball which is already expensive"): that is his call.
- **No growth plus a middle curve** brings the good bot builds to about 6.5 balls in level 6 (Pennant 9 of 12, mixed and score-twice 8 of 12). Josh strikes far better than the bots, so for him this curve is likely still on the easy side: it is the floor, not the answer.

## Next

1. Josh decides on the no-growth rule (it reverses his 29 November call on the gutter opener).
2. Targets: steeper from level 3, set against his own balls-used numbers (aim: 6 to 8 balls late for a good build), with Balatro-style difficulty levels on top, each adding one rule.
3. Bosses aimed at each remaining loop (first ball scores nothing; a ball that knocks down one pin scores nothing; Mult stops at the boss's number…), so the visible boss track makes a build a risk.
