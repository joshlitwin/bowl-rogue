# Text audit: pins, powers and the rest (5 December)

Josh: "+1×" doesn't say what it multiplies (the whole score? that pin?), and the "while it stands" lines are opaque. Audit every explanation with a writing team and a new-player team.

## What was done
1. **Every rule line dumped** from the game (`corpus.md`, `node tools/text-audit-dump.js`), and **how scoring really works** written from the code (`how-scoring-works.md`).
2. **Round 1:** five blind new players (casual phone gamer, Balatro veteran, five-pin league bowler, literal reader with English as a second language, board-game rules lawyer) read today's text and took a 15-question scoring quiz checked against the game's own `scoreAdv`. Results: `players-r1/`.
3. **Writing team:** a card-roguelike writer, a plain-language editor and a rules/notation writer each rewrote everything (`writers/`); a lead merged them into one rewrite in two notations (`merged/`).
4. **Round 2:** ten fresh blind players took the same quiz on the rewrite, five per notation. Results: `players-r2/`.

## What they found
- **"×" meant three things:** how fast a pin's value grows ("grows ×3"), the ball's multiplier as a total ("a strike is ×3"), and an addition to it ("+1×"). No line said that everything added to the ball's multiplier adds up rather than multiplying.
- **22 lines are wrong against the code and 12 leave out a condition** (`merged/changes.md` marks each). The main ones: Spark, Burner, Front line and Split pick say "×2" but add +1. Crown, Lane bell, Strike night, Full front and Strike chain state a total that breaks once you own a second strike piece. Quick growth, Slow and Last stand misstate growth.
- **Hidden rules:** most "+×" pieces stop at ×6, which only Open roof mentions. A strike on a game's first ball is ×4, which no text says. Kingpin's payout isn't multiplied.
- **"While it stands":** players couldn't tell when it fires. It is now "Left standing when pins fall:".
- **Bowling words used backwards** (the league bowler): "front row" to a bowler is the head pin. The row by the red line is now the "red-line row". The gear names Front line, Full front, Split pick and Dead wood still clash.

## Did the rewrite work
| | Today's text | Rewrite |
|---|---|---|
| Quiz Q1–Q14 right | 64/70 | 140/140 |
| Spark with Lane bell (the worst trap) | 1/5 | 10/10 |
| What players still guessed at | add or multiply, on nearly every question | three specific lines (fixed since, not re-tested) |

Details and caveats: `players-r2/quiz-scores.md`. The two notations scored the same.

## Josh's calls
1. **What to call the ball's multiplier.** Both versions tested the same:
   - **"+1 Mult"** (Balatro's word): short on the shop labels, and players coming from Balatro read it straight away. `merged/corpus-mult.md`
   - **"multiplier +1"**: no jargon, a little longer, shortened to "mult +1" on the labels. `merged/corpus-multiplier.md`
2. **Design fixes that would delete words** (`merged/changes.md`, end): the first two would remove a clause from about 26 cards.
   - Put Spark, Shield and the level-3 bonuses under the ×6 stop, so the rule becomes "only strikes go past 6".
   - One "only one of each counts per ball" rule.
   - Harvest bell stops cancelling Lane bell.
   - Bomb and Pull back use the same reach sizes as every other pin.
   - Kingpin's payout gets multiplied like other points.
3. **Gear names** that clash with bowling: rename or keep.
4. Then: build the chosen text into the game, with the "How a ball scores" card on the score card and the score card showing `points × Mult = total`.
