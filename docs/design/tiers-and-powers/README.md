# Pin tiers, unused pins and powers (4 December)

Josh asked: should any tier move based on playtests; which pins he uses least and what they are worth; what every power does, what each is worth, and which combinations pay.

## Where the numbers come from

- **Your play:** the log pasted 4 December. The five runs with the new pins (12, 13, 14, 16, 18; 72 games, 72 shops). Counted per pin: times offered (shop and prize counter), bought (bought or won), levelled up, and games in the rack. Points: the value of each pin type when it fell (base value before the ball's ×), the bonus points each trigger paid, and the share of each ball's score that came from a +× trigger. Script: `/home/claude/scripts/tiers.py`, `value.py` (not in the repo; they read the pasted log).
- **The bot:** `node tools/power-value-bot.js [games] [lines]`. Level-1 games (game 1, no boss, no condition), all ten balls played with no target, the patient policy (best mix of points now and growth kept), 30 games a set on the same seeds as a plain rack. Each set changes one thing on a plain rack, mostly the 5 pin (middle, six neighbours). Raw output: `bot-powers-a.txt`, `bot-powers-b.txt`, `bot-pins.txt`. A plain rack scores about 170 a game; ± is one standard error of the paired difference.
- **What the bot cannot show:** anything that pays over a run (Veteran, Trophy, Grudge, Pennant, Furnace), anything that needs a plan the bot never makes (a deliberate gutter for Gutter, letting a pin cross for Runaway), and games that end at a target (it plays all ten balls, which flatters Encore). Its boards are small, so pins whose payoff scales with board value (Burner, Fuse) look weak.

## 1. Tiers: what should move

| Pin | Now | Move to | Evidence |
|---|---|---|---|
| Burner | Common $4 | **Uncommon** | The cheapest multiplier in the game. Run 13: its ×2 made about 708 of 2,982 points (24%). Run 12: 339. |
| Veteran | Common $5 | **Uncommon** | Your most-played pin (39 games, bought 4, levelled 2). Its own falls were the biggest of any type in run 12 (577) and run 18 (1,298), second in run 14 (631). Best common in the bot (+28). |
| Trophy | Uncommon $6 | **Common** | Paid 66 and 71 bonus points in runs 12 and 13 (about 2%). Bot +9. |
| Kingpin | Rare $8 | **Uncommon** | Steady but small: 235 to 286 points a run (3%). Bot +12. |
| Encore | Rare $9 | **Uncommon**, or rework | Your most-bought rare (5), but paid only 37 to 149 a run (1% to 5%): a game usually ends at its target before ball 8. Only a full ten-ball game shows its +58. |
| Crowd | Common $7 | Stay common, **$5** | Bought once from 15 chances, yet the second-best pin in a single game in the bot (+33: up to +6 a ball). The price is the likely reason. |

Stay where they are: **Pennant** rare (about 3,836 of run 14's 8,468 points came from its ×, 45%); **Furnace** rare (its own falls topped run 14 at 735); **Glass** uncommon (1,038 in run 18, 556 in run 16); **Fuse** uncommon, but worth watching (it doubled the board 10 times in run 18; no single-game bot can measure that).

## 2. The pins you use least

| Pin | Tier | Offered | Bought | What it's worth |
|---|---|---|---|---|
| Runaway | Rare | 0 | 0 | Never offered in 72 shops. By the shop's odds you'd expect about 4; it is in the pool (checked by rolling 3,000 shops), so this is bad luck. A crossing scores its value instead of costing it: a 32 crossing is a 64-point swing. It rewards the opposite of normal play (let it through), so Grudge (+1 for each crossing) and Fuse sit well with it. The bot avoids crossings, so it shows nothing (+7). |
| Sleeper | Uncommon | 3 | 0 | Nine pins down counts as a strike (×2; ×3 with a Crown). The bot found no gain (+2; with a Shield on it, −12). Its value is only in making strikes easier, and strikes are already common for you. Unproven. |
| Gutter | Uncommon | 2 | 0 | New on 3 December. Pays only on a gutter ball: its neighbours score half their value. Two 32s beside it make a gutter ball worth 32. The bot never gutters on purpose (−13). Your run 4 gutter-opener habit is the plan it rewards. |
| Pegged pin | Uncommon | 10 (52 since 26 Nov) | 0 (1) | **Costs points**: −19 in the bot. Pins bounce off it, so fewer fall. Still a lab piece; cut or rework. |
| Crowd | Common | 15 | 1 | Underrated: +33 in a single game. See the price note above. |
| Huddle | Common | 13 | 1 | +7. Weak: returning pins barely group around it. |
| Mirror | Uncommon | 10 | 1 | Nothing alone (−1). With your 1 pin carrying Quick growth, Head start and Lantern it adds +48 on top of that pin's +126. Only as good as the 1 pin. |
| Anchor | Uncommon | 12 | 1 | +15 alone, +31 with Head start, +28 with Quick growth. Safe, small. |
| Furnace | Rare | 3 | 1 | −13 in one game (it needs powers sold). Run 14's top pin. |
| Tall | Uncommon | 3 | 3 | −7 alone in the bot. Its own falls paid 22 to 162 a run. It only matters next to fast growers. |

## 3. The powers

| Power | Cost | What it does | Bot: one copy on the 5 pin | Points per $ | Your play since 26 Nov (offered → bought) |
|---|---|---|---|---|---|
| **Lantern** | $5 | While it stands, pins next to it grow one step faster (×2 becomes ×3). More copies reach further. | **+71** | 14 | 39 → 27 |
| **Spark** | $5 | Knock it down on its first ball up: that ball ×2 (a strike ×3). It re-arms every time the pin comes back. | **+72** | 14 | 35 → 8 |
| Bomb | $5 | When it falls, its neighbours fall too. | +17 | 3 | 38 → 6 |
| Quick growth | $4 | This pin grows one step faster (×3; twice ×4; three times ×5). | +16 | 4 | 41 → 24 |
| Tap (lab) | $6 | Last pin standing: that ball ×3. | +16 | 3 | 82 → 1 |
| Head start | $4 | Starts each game and returns worth 2 (4, 8) instead of 1. | +11 | 3 | 41 → 20 |
| Slow | $3 | Advances every 2nd ball (3rd; never). Still grows. | +8 | 3 | 39 → 9 |
| Fare | $3 | Knocked down from the front row: +$1 (up to $3 a game). | money, not points | up to $3 a game | 42 → 10 |
| Rent | $3 | +2 points each ball that knocks pins down while it stands. | 0 | 0 | 36 → 4 |
| Shield | $4 | Stands through one ball that would knock it down. | **−36** | — | 33 → 2 |

**Why Lantern matters most:** Quick growth speeds one pin; Lantern speeds up to six. Same price, about four times the points. Three Lanterns on three pins scored +157, the best of any three copies. Your instinct matches the numbers, and your buying already does (you buy 69% of the Lanterns you see).

**Spark is the sleeper:** it scores as well as Lantern per copy (+72; three on one pin +106) because it re-arms every time its pin returns, but you buy only 23% of the ones offered.

**Shield hurts:** a pin that refuses to fall keeps advancing toward the line and takes points off the ball. Rent and Slow alone are close to nothing.

### Stack or spread

| Three copies | On one pin | On three pins |
|---|---|---|
| Lantern | +109 | **+157** |
| Quick growth | +35 | **+71** |
| Head start | **+95** | +41 |
| Spark | +106 | (not run) |
| Bomb | +43 | (not run) |

Spread Lanterns and Quick growth; stack Head start (a pin that returns worth 8 is far ahead of three worth 2).

## 4. Combinations that pay

| Set | Bot | Parts alone | Reading |
|---|---|---|---|
| **Glass with Head start, Quick growth and Lantern** | **+217** | Glass +50 | The best set measured, and your run 18 build. Glass is the only pin that grows ×3 up to 81, so every growth power is worth more on it. |
| Glass + Quick growth | +92 | Quick on a plain pin +16 | Quick growth is worth about 42 on Glass, more than double its value on a plain pin. |
| Glass + Slow | +92 | Slow on a plain pin +8 | Slow keeps Glass away from the line while it triples. |
| Glass + Head start | +88 | Head on a plain pin +11 | |
| Head start + Quick growth + Lantern on one pin | +112 | 11 + 16 + 71 = 98 | A little more than the parts. |
| Lantern + Quick growth on two neighbours | +104 | 71 + 2 × 16 = 103 | Adds up; no extra. |
| Echo + Lantern | +103 | 22 + 71 = 93 | Lantern grows the neighbours that Echo makes score twice. |
| Crown + Spark (1 pin) | +96 | 13 + 72 = 85 | A Spark strike with a Crown is ×4. |
| Kingpin + Spark | +84 | 12 + 72 = 84 | Adds up. |
| Two Lanterns either side of the middle | +101 | one is +71 | The second mostly overlaps the first. |
| Anchor + Head start | +31 | Anchor +15 | |
| Runner + Head start, Quick growth and Slow | +40 | Runner +1 | Slow is what makes Runner work (your run 18 Runner). |
| **Runner + Quick growth** | **−19** | | Worse than nothing: Runner already hits 32 fast and reaches the line sooner. |
| Slow + Shield | −4 | | Avoid. |

## Not measured

Whole runs with shopping; anything that pays over a run; any plan the bot doesn't make. The single-game numbers rank pieces against each other; they don't say how a run goes. Your logs are the check.
