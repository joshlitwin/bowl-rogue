# Mult balance: what removing the Mult 6 stop does, and what tames runaway Mult (5 December)

Josh, 5 December 19:38: *"we don't need to start at one multiplier, but could actually start at like 1.2 … we could run a few balance tests with a high volume of play testers and see what holds up. Just trying to deal with runaway mult."* He has already decided to remove the Mult 6 stop (round 5: every +Mult adds, Open roof goes). This page tests that build and five ways to tame it, on 1,600 bot runs (131,000 balls).

## Answer

- **No stop, on its own, does run away, but in one place.** The top of Mult roughly doubles (per ball: 99th percentile 6 → 12, highest 14 → 23). For scores, the jump is in the Pennant builds. In six-boss runs the Pennant loop's best ball (gutter, gutter, then one hit) goes from 1,662 to 2,485 (median). In eight-boss runs it goes from 2,640 to 4,840, and every eight-boss Pennant run reaches Mult 12 or more.
- **The culprit is Pennant.** Its +1 per boss beaten keeps growing all run: on average it adds +5 to +6 to the big balls at six bosses and +7.4 at eight. Burner is a distant second. The stacked racks get Mult 20+ from Huddle, Target, Trophy, Landslide and Spark together, but they get it on balls with few points, so the score stays small: no strike, ripen, wall, score-twice or harvest build ran away.
- **The worst runaway is there today, stop or no stop.** Josh's run 20 line (gutter, gutter, then one hit with Pennant and Burner) already has a ball worth every remaining target in 40% of six-boss runs under today's stop. Most of that comes from points (the board doubles while gutter balls are free). A Mult rule can only shrink it.
- **Starting at 1.2 doesn't touch runaway.** It adds 0.2 to every ball: about +10% on a normal ball and +2% on a Mult 10 ball. It puts a decimal on almost every score card (98.5% of balls) and made the Pennant loop stronger (the loop's ball worth all remaining targets: 45% → 85% of runs).
- **Halves for pins and powers tames Mult the most of the simple rules, but it re-prices the game.** Every Mult piece is worth half or less: Spark +67 → +21 a game, Bumper +60 → +26. Against no stop on the same seeds, it lost 34 runs and won 5. A decimal shows on 42% of balls.
- **Past 4 counts half** tames the tail (highest Mult 23 → 14), but a "+1 Mult" piece then adds +½ depending on what else fired. Against no stop it is a bigger nerf than today's stop: it lost 20 runs and won 3 of 120.
- **Recommendation: build no stop with whole numbers, and cap Pennant's growth: "+1 Mult for each boss beaten, up to +3."** It cost no runs against no stop at six bosses (120 paired runs, none different). It brings the Pennant loop's biggest balls back near today's (eight bosses: median 2,820 against 2,640 today and 4,840 with no cap). It is one line on one card.

## How it was run

- **Copies, not the game.** `tools/mult-balance-variants.js` writes one copy of `labs/advancing-ten-pin/index.html` (as committed at `8f4e58c`) per rule into `/tmp/mb/v/<rule>/`. In each copy the stop line in `scoreAdv` is replaced by `MB_combine()`, which rebuilds Mult from the ball's notes (`Strike +1 Mult`, `Pennant +5 Mult` …). It splits Mult into strikes and strike gear, Crown, gear under the stop (Row sweep, Gap pair…), and pins and powers, then applies the rule. Late harvest, Flat rate, Low ceiling and Pin quota still come after it, as in the game. With today's rule, the rebuilt Mult matched the game's on every ball (0 mismatches). The game file was not touched.
- **Bot:** `tools/mult-balance-bot.js` plays whole six-boss runs (18 games) through the page. It is `advancing-run-bot.js` with more plans, levels bought, every ball logged (score, points, Mult and what added to it), and a **seeded random stream per run**. The same seed replays the same run: 50 of 50 duplicated runs matched exactly. Every rule plays the same seeds, so two rules part ways only at the first ball they score differently. Rules that never change a score (ripen, wall, score-twice under no stop) give identical runs. Each ball tries 30 sampled lines with a 60 ms timing spread, as a stand-in for a person; the weak player tries 12 lines at 90 ms.
- **Plans** (what the bot buys, and how it throws):
  - **strike**: Crown, Huddle, Spark, Bomb, Strike chain, Home rack, Close strike, Lane bell. Takes the best strike.
  - **ripen**: Runner, Glass, Anchor, Slow, Shield, Quick growth, Lantern, Fare, Hothouse, Last stand, Catch net. Patient: score now plus growth kept.
  - **harvest**: Crowd, Crown, Rent, Spark, Harvest bell, Rebound, Close strike.
  - **wall**: Anchor and Kingpin with Quick growth, Head start and Lantern (run 11).
  - **score-twice** (`twice`): Echo, Ringer, Encore, Gutter pin, Tall, Twin.
  - **Pennant engine** (`pennant`): Pennant (rerolls to find one), Fuse, Veteran, Grudge, Mirror, Encore, Kingpin.
  - **Pennant loop** (`loop`, Josh's run 20): Pennant, Fuse, Burner, Glass, Tall. Throws two gutters while the Pennant hasn't fallen, then the best ball.
  - **growth + Mult** (`combo`): Pennant, Burner, Huddle, Sleeper, Trophy, Fuse, Glass, Runner.
  - **mixed rack** (`mixed`): every Mult piece (Crown, Huddle, Target, Landslide, Fading, Sleeper, Trophy, Burner, Bumper, Pennant, Echo, Spark, Untouched).
  - **weak**: random buys, 12 lines a ball.

  All plans buy levels when a copy is offered.
- **Volume:**
  - Today and no stop: 50 runs per plan, all ten plans.
  - Halves, start at 1.2, past 4 counts half, and the Pennant cap: 20 runs per plan on the six plans where Mult matters. Those runs use the same seeds 1–20 as today and no stop.
  - Eight bosses: 20 runs per plan for the Pennant loop and engine (today, no stop, Pennant cap).
  - Every other rule was **rescored**: the no-stop runs' balls scored again under that rule. These are the same throws, so the only difference is the rule, but a game still ends where the no-stop game ended.
  - Piece values: `power-value-bot.js` with `SEEDRS=1`, 24 games × 30 lines. Fixed late racks: `twice-mult-bot.js`.
- **Noise.**
  - Win rates carry a Wilson 95% interval. At 20 runs that is about ±20 points, so a per-plan win rate only shows large effects. The sharper test is the paired count: on the same seed, which rule won where the other lost.
  - The best ball's 95th percentile carries an interval from 500 resamples of the runs.
  - Mult percentiles are over every ball that scored points (thousands per cell).
  - `twice-mult-bot.js` isn't seeded (16 games): treat its cells as ±10%.

**Runaway, counted four ways** (per run):
- A ball with **Mult 12 or more**. Late harvest's ×2 counts, so today's stop reaches 12 only through it.
- A **late ball ≥ 2× its game's target** (the last six games).
- A ball **≥ all remaining targets**: this game's whole target plus every later game's (the last game left out).
- A ball **≥ 10× its game's target**: never happened under any rule. The targets rise faster than any bot's balls.

The **late margin** is the median of total ÷ target in the last six games that were won.

## 1. Does no stop run away? Today against no stop, 50 runs a plan, all ten plans

| plan | rule | runs | won (95% CI) | best ball, median / p95 (p95 range) | Mult a ball p50 / p90 / p99 / max | runs with a Mult 12+ ball | runs with a ball ≥ all remaining targets |
|---|---|---|---|---|---|---|---|
| strike | Today (stop at 6) | 50 | 0% (0%–7%) | 150 / 276 (168–300) | 5 / 6 / 7 / 12 | 34% | 0% |
| strike | No stop | 50 | 18% (10%–31%) | 175 / 260 (225–297) | 5 / 8 / 11 / 18 | 20% | 0% |
| ripen | Today (stop at 6) | 50 | 84% (71%–92%) | 654 / 962 (874–1016) | 2 / 2 / 4 / 5 | 0% | 0% |
| ripen | No stop | 50 | 84% (71%–92%) | 654 / 962 (874–1016) | 2 / 2 / 4 / 5 | 0% | 0% |
| harvest | Today (stop at 6) | 50 | 2% (0%–10%) | 207 / 400 (280–504) | 2 / 4 / 6 / 14 | 4% | 0% |
| harvest | No stop | 50 | 2% (0%–10%) | 210 / 400 (288–544) | 2 / 4 / 7 / 16 | 4% | 0% |
| wall | Today (stop at 6) | 50 | 28% (17%–42%) | 520 / 834 (712–936) | 1 / 4 / 5 / 5 | 0% | 0% |
| wall | No stop | 50 | 28% (17%–42%) | 520 / 834 (712–936) | 1 / 4 / 5 / 5 | 0% | 0% |
| score-twice | Today (stop at 6) | 50 | 86% (74%–93%) | 534 / 1004 (870–1050) | 2 / 4 / 5 / 6 | 0% | 0% |
| score-twice | No stop | 50 | 86% (74%–93%) | 534 / 1004 (870–1050) | 2 / 4 / 5 / 6 | 0% | 0% |
| Pennant engine | Today (stop at 6) | 50 | 88% (76%–94%) | 516 / 924 (774–1088) | 2 / 6 / 6 / 6 | 0% | 0% |
| Pennant engine | No stop | 50 | 90% (79%–96%) | 576 / 850 (759–924) | 2 / 6 / 12 / 13 | 46% | 0% |
| Pennant loop | Today (stop at 6) | 50 | 74% (60%–84%) | 1662 / 2514 (2214–2682) | 2 / 6 / 6 / 6 | 0% | 40% |
| Pennant loop | No stop | 50 | 80% (67%–89%) | 2485 / 3780 (3555–3843) | 2 / 6 / 10 / 12 | 6% | 62% |
| growth + Mult | Today (stop at 6) | 50 | 88% (76%–94%) | 468 / 1008 (738–1176) | 4 / 6 / 6 / 12 | 4% | 2% |
| growth + Mult | No stop | 50 | 92% (81%–97%) | 510 / 1254 (736–1962) | 4 / 9 / 16 / 20 | 74% | 2% |
| mixed rack | Today (stop at 6) | 50 | 64% (50%–76%) | 306 / 552 (498–582) | 5 / 6 / 6 / 12 | 18% | 0% |
| mixed rack | No stop | 50 | 78% (65%–87%) | 392 / 602 (490–781) | 5 / 9 / 16 / 23 | 78% | 0% |
| weak player | Today (stop at 6) | 50 | 0% (0%–7%) | 52 / 156 (118–240) | 1 / 3 / 6 / 6 | 0% | 0% |
| weak player | No stop | 50 | 0% (0%–7%) | 52 / 156 (102–240) | 1 / 3 / 6 / 8 | 0% | 0% |
| all ten plans | Today (stop at 6) | 500 | 51% (47%–56%) | 430 / 1728 (1386–1926) | 2 / 6 / 6 / 14 | 6% | 4% |
| all ten plans | No stop | 500 | 56% (51%–60%) | 458 / 2485 (1674–3050) | 2 / 6 / 12 / 23 | 23% | 6% |

Paired on the same seeds, no stop won 31 runs that today's stop lost, and lost 9 that it won. Most of the gain is in the strike build (+9; it never won a six-boss run with the stop) and the mixed rack (+11 −4). Ripen, wall, score-twice and the weak player played **identical** runs under both: their Mult never reaches 6 without a strike, so the stop never binds. Harvest moved by one ball's worth.

**Where Mult runs away under no stop:**
- **Pennant builds.** At six bosses, Mult reaches 12 in 46% of Pennant-engine runs, against 0% today.
- **Stacked racks.** Mult reaches 12 in 74–78% of growth + Mult and mixed runs, against 4–18% today. The highest is Mult 23: a mixed rack's first-ball strike with Pennant +6, Huddle +3, Target +3, Trophy +2, Burner +2, and Bumper, Landslide and Spark +1 each. It landed on 16 points, for 368.
- **The scores that follow** only run away in the Pennant loop. Best ball, median: 1,662 → 2,485. Runs with a ball worth all remaining targets: 40% → 62%. The mixed rack's Mult 23 ball still scored less than the late targets (best ball p95 602 against targets of 700–840). High Mult lands on the game's first ball, when every pin is fresh and worth little, and the Mult pieces need many pins down (Huddle three neighbours, Landslide six), which spends the ripened pins, so high Mult and high points rarely meet. Pennant and Burner pay on one pin falling, so they meet a grown board.

**Eight bosses (24 games)**, where Pennant keeps growing:

| plan | rule | runs | won (95% CI) | best ball, median / p95 (p95 range) | Mult a ball p50 / p90 / p99 / max | runs with a Mult 12+ ball | runs with a ball ≥ all remaining targets |
|---|---|---|---|---|---|---|---|
| Pennant loop | Today (stop at 6) | 20 | 60% (39%–78%) | 2640 / 4164 (3432–4428) | 2 / 6 / 6 / 6 | 0% | 45% |
| Pennant loop | No stop | 20 | 65% (43%–82%) | 4840 / 7800 (6682–11070) | 2 / 8 / 12 / 15 | 30% | 65% |
| Pennant loop | No stop + Pennant capped at +3 | 20 | 50% (30%–70%) | 2820 / 5200 (4200–8118) | 2 / 6 / 9 / 11 | 0% | 50% |
| Pennant engine | Today (stop at 6) | 20 | 80% (58%–92%) | 705 / 1194 (796–1416) | 2 / 6 / 6 / 6 | 0% | 0% |
| Pennant engine | No stop | 20 | 95% (76%–99%) | 748 / 1440 (1038–2508) | 2 / 8 / 14 / 15 | 100% | 5% |
| Pennant engine | No stop + Pennant capped at +3 | 20 | 100% (84%–100%) | 789 / 1020 (912–1164) | 2 / 6 / 10 / 11 | 0% | 0% |

Paired against no stop: the Pennant cap lost 3 Pennant-loop runs and won 1 Pennant-engine run (of 20 each). Today's stop lost 1 Pennant-loop run and 4 Pennant-engine runs.

## 2. The rules side by side (seeds 1–20, every rule played)

Six-boss runs. "all six" adds the six plans together. Rules (the line a player would read is in section 4):
- **Today (stop at 6):** pieces lift Mult to 6 at most; strikes go past.
- **No stop:** every +Mult adds (round 5).
- **Halves for pins and powers:** strikes, the first-ball +2 and gear add +1 a step; pins and powers +½ a step (Spark +½, Pennant +½ a boss, Crown +½…). The score is rounded once.
- **Start at 1.2:** no stop; Mult starts at 1.2.
- **Past 4 counts half:** no stop; every +Mult past Mult 4 counts half.
- **No stop + Pennant capped at +3:** Pennant's per-boss part stops at +3 (+4 at level 2, +5 at level 3).

| plan | rule | runs | won (95% CI) | best ball, median / p95 (p95 range) | Mult a ball p50 / p90 / p99 / max | runs with a Mult 12+ ball | runs with a late ball ≥ 2× its target | runs with a ball ≥ all remaining targets | late margin (median) |
|---|---|---|---|---|---|---|---|---|---|
| Pennant loop | Today (stop at 6) | 20 | 55% (34%–74%) | 1398 / 2268 (1866–2766) | 2 / 6 / 6 / 6 | 0% | 45% | 25% | 1.72 |
| Pennant loop | No stop | 20 | 70% (48%–85%) | 1708 / 3806 (3663–4041) | 2 / 6 / 10 / 12 | 10% | 60% | 45% | 2.13 |
| Pennant loop | Halves for pins and powers | 20 | 35% (18%–57%) | 511 / 2046 (1539–2938) | 1.5 / 4 / 5.5 / 7.5 | 0% | 30% | 20% | 1.56 |
| Pennant loop | Start at 1.2 | 20 | 90% (70%–97%) | 2714 / 4296 (3618–4346) | 2.2 / 8.2 / 10.2 / 11.2 | 0% | 85% | 85% | 2.80 |
| Pennant loop | Past 4 counts half | 20 | 65% (43%–82%) | 1165 / 2232 (2064–2250) | 2 / 4.5 / 6.5 / 8 | 0% | 50% | 45% | 1.71 |
| Pennant loop | No stop + Pennant capped at +3 | 20 | 70% (48%–85%) | 1704 / 3114 (2624–3208) | 2 / 6 / 9 / 10 | 0% | 55% | 45% | 1.77 |
| Pennant engine | Today (stop at 6) | 20 | 95% (76%–99%) | 580 / 1088 (735–1100) | 2 / 6 / 6 / 6 | 0% | 0% | 0% | 1.14 |
| Pennant engine | No stop | 20 | 85% (64%–95%) | 514 / 906 (672–1396) | 2 / 6 / 12 / 13 | 50% | 0% | 0% | 1.15 |
| Pennant engine | Halves for pins and powers | 20 | 80% (58%–92%) | 613 / 957 (765–1015) | 1.5 / 4.5 / 7.5 / 9 | 0% | 0% | 0% | 1.12 |
| Pennant engine | Start at 1.2 | 20 | 100% (84%–100%) | 515 / 1133 (605–1946) | 2.2 / 7.2 / 11.2 / 13.2 | 25% | 5% | 5% | 1.13 |
| Pennant engine | Past 4 counts half | 20 | 90% (70%–97%) | 516 / 1088 (702–1100) | 2 / 4.5 / 7.5 / 8 | 0% | 0% | 0% | 1.13 |
| Pennant engine | No stop + Pennant capped at +3 | 20 | 85% (64%–95%) | 540 / 1088 (748–1396) | 2 / 6 / 10 / 11 | 0% | 0% | 0% | 1.15 |
| growth + Mult | Today (stop at 6) | 20 | 95% (76%–99%) | 462 / 830 (668–1134) | 4 / 6 / 6 / 10 | 0% | 0% | 0% | 1.12 |
| growth + Mult | No stop | 20 | 90% (70%–97%) | 510 / 830 (726–1962) | 4 / 8 / 15 / 19 | 55% | 5% | 0% | 1.15 |
| growth + Mult | Halves for pins and powers | 20 | 80% (58%–92%) | 608 / 1047 (696–1195) | 2.5 / 5.5 / 9 / 11.5 | 0% | 5% | 0% | 1.10 |
| growth + Mult | Start at 1.2 | 20 | 95% (76%–99%) | 499 / 1012 (769–1110) | 4.2 / 9.2 / 16.2 / 20.2 | 90% | 0% | 0% | 1.13 |
| growth + Mult | Past 4 counts half | 20 | 80% (58%–92%) | 427 / 809 (668–954) | 4 / 6.5 / 10 / 14 | 10% | 0% | 0% | 1.10 |
| growth + Mult | No stop + Pennant capped at +3 | 20 | 90% (70%–97%) | 508 / 830 (726–1962) | 4 / 8 / 13 / 17 | 45% | 5% | 0% | 1.14 |
| mixed rack | Today (stop at 6) | 20 | 70% (48%–85%) | 270 / 498 (390–534) | 5 / 6 / 6 / 12 | 25% | 0% | 0% | 1.10 |
| mixed rack | No stop | 20 | 95% (76%–99%) | 432 / 630 (468–1278) | 5 / 9 / 17 / 21 | 70% | 0% | 0% | 1.12 |
| mixed rack | Halves for pins and powers | 20 | 50% (30%–70%) | 294 / 496 (405–510) | 3 / 6 / 9.5 / 11.5 | 0% | 0% | 0% | 1.08 |
| mixed rack | Start at 1.2 | 20 | 90% (70%–97%) | 410 / 581 (483–1339) | 5.2 / 10.2 / 17.2 / 22.2 | 70% | 0% | 0% | 1.10 |
| mixed rack | Past 4 counts half | 20 | 60% (39%–78%) | 286 / 525 (356–795) | 4.5 / 6.5 / 10 / 14 | 10% | 0% | 0% | 1.08 |
| mixed rack | No stop + Pennant capped at +3 | 20 | 95% (76%–99%) | 426 / 630 (468–1278) | 5 / 9 / 15 / 19 | 65% | 0% | 0% | 1.12 |
| strike | Today (stop at 6) | 20 | 0% (0%–16%) | 150 / 240 (156–300) | 5 / 6 / 7 / 12 | 45% | 0% | 0% | 1.08 |
| strike | No stop | 20 | 35% (18%–57%) | 207 / 260 (240–260) | 5 / 9 / 11 / 18 | 20% | 0% | 0% | 1.08 |
| strike | Halves for pins and powers | 20 | 0% (0%–16%) | 100 / 168 (154–224) | 3 / 6 / 8.5 / 16 | 15% | 0% | 0% | 1.05 |
| strike | Start at 1.2 | 20 | 25% (11%–47%) | 187 / 248 (213–286) | 5.2 / 9.2 / 11.2 / 20.4 | 25% | 0% | 0% | 1.08 |
| strike | Past 4 counts half | 20 | 0% (0%–16%) | 125 / 182 (143–203) | 4.5 / 6 / 7 / 14 | 5% | 0% | 0% | 1.08 |
| strike | No stop + Pennant capped at +3 | 20 | 35% (18%–57%) | 207 / 260 (240–260) | 5 / 9 / 11 / 18 | 20% | 0% | 0% | 1.08 |
| ripen | Today (stop at 6) | 20 | 75% (53%–89%) | 642 / 878 (730–962) | 2 / 2 / 4 / 5 | 0% | 0% | 0% | 1.14 |
| ripen | No stop | 20 | 75% (53%–89%) | 642 / 878 (730–962) | 2 / 2 / 4 / 5 | 0% | 0% | 0% | 1.14 |
| ripen | Halves for pins and powers | 20 | 60% (39%–78%) | 548 / 771 (665–868) | 1.5 / 1.5 / 4 / 5 | 0% | 0% | 0% | 1.15 |
| ripen | Start at 1.2 | 20 | 75% (53%–89%) | 711 / 915 (803–1019) | 2.2 / 2.2 / 4.2 / 5.2 | 0% | 0% | 0% | 1.19 |
| ripen | Past 4 counts half | 20 | 70% (48%–85%) | 638 / 878 (730–962) | 2 / 2 / 4 / 4.5 | 0% | 0% | 0% | 1.13 |
| ripen | No stop + Pennant capped at +3 | 20 | 75% (53%–89%) | 642 / 878 (730–962) | 2 / 2 / 4 / 5 | 0% | 0% | 0% | 1.14 |
| all six plans | Today (stop at 6) | 120 | 65% (56%–73%) | 480 / 1746 (1290–1914) | 2 / 6 / 6 / 12 | 12% | 8% | 4% | 1.12 |
| all six plans | No stop | 120 | 75% (67%–82%) | 481 / 2740 (1477–3780) | 2 / 8 / 13 / 21 | 34% | 11% | 8% | 1.13 |
| all six plans | Halves for pins and powers | 120 | 51% (42%–60%) | 426 / 1195 (868–1778) | 1.5 / 5 / 8.5 / 16 | 3% | 6% | 3% | 1.11 |
| all six plans | Start at 1.2 | 120 | 79% (71%–85%) | 512 / 3349 (2641–3680) | 3 / 8.2 / 14.2 / 22.2 | 35% | 15% | 15% | 1.14 |
| all six plans | Past 4 counts half | 120 | 61% (52%–69%) | 426 / 1953 (1088–2072) | 2 / 5.5 / 8.5 / 14 | 4% | 8% | 8% | 1.12 |
| all six plans | No stop + Pennant capped at +3 | 120 | 75% (67%–82%) | 483 / 2136 (1396–3024) | 2 / 8 / 12 / 19 | 22% | 10% | 8% | 1.13 |

**Paired against no stop** (same seeds; wins only one rule has):

| rule | runs no stop won and it lost | runs it won and no stop lost | its best ball ÷ no stop's (median of pairs, by plan) |
|---|---|---|---|
| Today (stop at 6) | 31 (of 500) | 9 | strike 0.82, mixed rack 0.88, Pennant loop 0.75, others 0.94–1.00 |
| Halves for pins and powers | 34 (of 120) | 5 | strike 0.52, mixed rack 0.64, Pennant loop 0.58, ripen 0.82 |
| Start at 1.2 | 8 | 13 | Pennant loop 1.36, growth + Mult 1.06, ripen 1.05, strike 0.94 |
| Past 4 counts half | 20 | 3 | strike 0.65, mixed rack 0.74, Pennant loop 0.78, growth + Mult 0.87 |
| No stop + Pennant capped at +3 | 0 | 0 | Pennant loop 0.82, all others 1.00 |

How to read it:
- **Start at 1.2** makes runs easier and the loop bigger. Its runs lived longer, so they met the late, larger Pennant.
- **Halves** and **past 4 counts half** are big nerfs to every Mult build. Halves also nerfs ripen, through Shield's +1 Mult.
- **The Pennant cap** changes nothing for any build without a Pennant. It cut the Pennant loop's biggest balls: at six bosses p95 3,806 → 3,114 and p99 Mult 12 → 10; at eight bosses median 4,840 → 2,820.

## 3. More rules, rescored (the no-stop runs' balls scored again)

The rescored rules:
- **Past 6 counts half.**
- **The curve from the brief**, 1 + 4·(1 − e^(−sum/4)).
- **Pennant capped at +2.**
- **Pins and powers add at most +3 (or +4) a ball:** strikes still add without limit.
- **No pin or power adds more than +3:** affects Pennant, Trophy, Sleeper and Bumper at level 3.
- **Stop at 8.**

These cells use the same throws as no stop, so they can't show wins. They show what each rule does to the same balls.

| rule | plans | best ball, median / p95 | Mult a ball p50 / p90 / p99 / max | runs with a Mult 12+ ball | runs with a late ball ≥ 2× its target | runs with a ball ≥ all remaining targets |
|---|---|---|---|---|---|---|
| Today (stop at 6) | all ten plans | 430 / 1794 | 2 / 6 / 6 / 14 | 3% | 7% | 4% |
| No stop | all ten plans | 458 / 2485 | 2 / 6 / 12 / 23 | 23% | 8% | 6% |
| Halves for pins and powers | all ten plans | 344 / 1397 | 1.5 / 4.5 / 8 / 14 | 3% | 4% | 2% |
| Start at 1.2 | all ten plans | 480 / 2556 | 2.2 / 6.2 / 12.2 / 23.2 | 23% | 8% | 7% |
| Past 4 counts half | all ten plans | 416 / 1778 | 2 / 5 / 8 / 13.5 | 2% | 7% | 5% |
| Past 6 counts half | all ten plans | 430 / 2032 | 2 / 6 / 9 / 15 | 7% | 8% | 6% |
| Curve 1+4(1−e^(−sum/4)) | all ten plans | 351 / 1277 | 1.9 / 3.9 / 4.7 / 8.9 | 0% | 4% | 1% |
| Pennant capped at +3 | all ten plans | 448 / 1962 | 2 / 6 / 11 / 21 | 16% | 7% | 5% |
| Pennant capped at +2 | all ten plans | 447 / 1665 | 2 / 6 / 11 / 20 | 15% | 7% | 4% |
| Pins and powers add at most +3 a ball | all ten plans | 400 / 1330 | 2 / 5 / 8 / 16 | 2% | 4% | 1% |
| Pins and powers add at most +4 a ball | all ten plans | 422 / 1585 | 2 / 5 / 9 / 18 | 3% | 6% | 3% |
| No pin or power adds more than +3 | all ten plans | 447 / 1665 | 2 / 6 / 11 / 20 | 15% | 7% | 4% |
| Stop at 8 | all ten plans | 434 / 2304 | 2 / 6 / 8 / 16 | 3% | 8% | 6% |
| Today (stop at 6) | Pennant loop | 1728 / 2562 | 2 / 6 / 6 / 6 | 0% | 70% | 42% |
| No stop | Pennant loop | 2485 / 3780 | 2 / 6 / 10 / 12 | 6% | 76% | 62% |
| Halves for pins and powers | Pennant loop | 1376 / 2135 | 1.5 / 4.5 / 6 / 7 | 0% | 42% | 20% |
| Start at 1.2 | Pennant loop | 2556 / 3856 | 2.2 / 6.2 / 10.2 / 12.2 | 6% | 76% | 64% |
| Past 4 counts half | Pennant loop | 1760 / 2646 | 2 / 5 / 7 / 8 | 0% | 64% | 46% |
| Past 6 counts half | Pennant loop | 2022 / 3053 | 2 / 6 / 8 / 9 | 0% | 72% | 54% |
| Curve 1+4(1−e^(−sum/4)) | Pennant loop | 1240 / 1836 | 1.9 / 3.9 / 4.6 / 5.1 | 0% | 42% | 14% |
| Pennant capped at +3 | Pennant loop | 1805 / 3016 | 2 / 6 / 9 / 10 | 0% | 66% | 46% |
| Pennant capped at +2 | Pennant loop | 1530 / 2646 | 2 / 5 / 8 / 9 | 0% | 62% | 34% |
| Pins and powers add at most +3 a ball | Pennant loop | 1152 / 1796 | 2 / 4 / 7 / 8 | 0% | 34% | 8% |
| Pins and powers add at most +4 a ball | Pennant loop | 1440 / 2245 | 2 / 5 / 7 / 8 | 0% | 60% | 30% |
| No pin or power adds more than +3 | Pennant loop | 1603 / 2499 | 2 / 5 / 7 / 8 | 0% | 62% | 38% |
| Stop at 8 | Pennant loop | 2216 / 3264 | 2 / 6 / 8 / 8 | 0% | 76% | 58% |

Eight bosses (the Pennant loop and engine plans together, 40 runs):

| rule | plans | best ball, median / p95 | Mult a ball p50 / p90 / p99 / max | runs with a Mult 12+ ball | runs with a late ball ≥ 2× its target | runs with a ball ≥ all remaining targets |
|---|---|---|---|---|---|---|
| Today (stop at 6) | Pennant loop and engine, eight bosses | 828 / 4038 | 2 / 6 / 6 / 6 | 0% | 33% | 30% |
| No stop | Pennant loop and engine, eight bosses | 828 / 7403 | 2 / 8 / 13 / 15 | 65% | 35% | 35% |
| Halves for pins and powers | Pennant loop and engine, eight bosses | 690 / 4038 | 1.5 / 5 / 8.5 / 10 | 0% | 30% | 28% |
| Start at 1.2 | Pennant loop and engine, eight bosses | 883 / 7538 | 2.2 / 8.2 / 13.2 / 15.2 | 65% | 35% | 35% |
| Past 4 counts half | Pennant loop and engine, eight bosses | 828 / 5048 | 2 / 6 / 8.5 / 9.5 | 0% | 35% | 35% |
| Past 6 counts half | Pennant loop and engine, eight bosses | 828 / 5721 | 2 / 7 / 9.5 / 10.5 | 0% | 35% | 35% |
| Curve 1+4(1−e^(−sum/4)) | Pennant loop and engine, eight bosses | 710 / 3144 | 1.9 / 4.3 / 4.8 / 5.1 | 0% | 23% | 10% |
| Pennant capped at +3 | Pennant loop and engine, eight bosses | 828 / 4711 | 2 / 6 / 10 / 11 | 0% | 35% | 33% |
| Pennant capped at +2 | Pennant loop and engine, eight bosses | 828 / 4176 | 2 / 6 / 9 / 10 | 0% | 35% | 30% |
| Pins and powers add at most +3 a ball | Pennant loop and engine, eight bosses | 828 / 2776 | 2 / 5 / 7 / 8 | 0% | 20% | 15% |
| Pins and powers add at most +4 a ball | Pennant loop and engine, eight bosses | 828 / 3365 | 2 / 5 / 8 / 9 | 0% | 33% | 23% |
| No pin or power adds more than +3 | Pennant loop and engine, eight bosses | 828 / 3900 | 2 / 6 / 8 / 9 | 0% | 25% | 20% |
| Stop at 8 | Pennant loop and engine, eight bosses | 828 / 5384 | 2 / 8 / 8 / 8 | 0% | 35% | 35% |

- **Pins and powers add at most +3 a ball** is the strongest simple rule. It brings the eight-boss tail (p95 2,776) below today's (4,038). But it is a stop under another name, and it takes back the strike and mixed builds' gain.
- **The curve** tames everything and can't be explained on a card.
- **Pennant capped at +2** is the tighter version of the recommended fix: at eight bosses p95 4,176, against 4,038 today.

## 4. What a player reads, and whether decimals show

| rule | the one line | on the score card | how hard to explain |
|---|---|---|---|
| Today (stop at 6) | "Mult stops at 6. Only strikes go past it." Open roof: "Raises the Mult 6 stop to 10." | Whole numbers (`24 × 6 = 144`). A piece can add nothing, shown only by the note `Cap: Mult 6`. | Two rules and a gear that moves one. The walkthrough has to teach the stop. |
| No stop | "Every +Mult adds." | Whole numbers (`24 × 13 = 312`). | Easiest. Each card's "+N Mult" is exactly what it adds. |
| Halves for pins and powers | "Pins and powers add +½ Mult. Strikes add +1." | Decimals on 42% of balls (`24 × 3.5 = 84`). Every Mult card changes to "+½ Mult". | Two step sizes to add in your head. Every Mult piece needs a new price. |
| Start at 1.2 | "Mult starts at 1.2." | Decimals on 98.5% of balls (`24 × 1.2 = 29`, a strike `× 2.2`). Every score is rounded. | One line, but every sum on screen gets harder, for no effect on runaway. |
| Past 4 counts half | "Past Mult 4, each +Mult counts half." | Decimals on 17% of balls (`24 × 5.5 = 132`). | A card that says "+1 Mult" sometimes adds ½, depending on what else fired. The card can't show it. |
| No stop + Pennant capped at +3 | Pennant's card: "First time it falls in a game: +1 Mult for each boss beaten this run, up to +3." | Whole numbers. | No global rule: one clause on one card, where the number already sits. |
| Pins and powers add at most +3 a ball (rescored) | "Pins and powers add up to +3 Mult a ball." | Whole numbers. | One line, but it is the stop again, and pieces are silently held back. |

## 5. The pieces behind the top Mult

Balls whose Mult reached 8 or more under no stop (before Late harvest), and what added to them. Each piece's share of that Mult, then (in brackets) how often it was there and what it added on average:

| plan | balls | top pieces |
|---|---|---|
| Pennant loop, six bosses | 145 | **Pennant 71%** (in 97%, +5.9), Burner 17% (+1.7), Spark 8% |
| Pennant loop, eight bosses | 129 | **Pennant 82%** (in 100%, +7.4), Burner 10% (+1.4), Spark 6% |
| Pennant engine, six bosses | 324 | **Pennant 56%** (+4.9), first-ball strike 21%, Spark 11%, Strike 11% |
| Pennant engine, eight bosses | 250 | **Pennant 64%** (+6.3), first-ball strike 17%, Spark 10% |
| growth + Mult | 594 | Pennant 27% (+4.4), Huddle 21% (+2.7), Trophy 17% (+2.5), first ball 12%, Spark 10% |
| mixed rack | 806 | Huddle 22% (+2.5), Pennant 14% (+4.1), Spark 9%, first ball 8%, Target 8% (+2.5), Landslide 7%, Trophy 7% |
| strike | 605 | Huddle 35% (+3.0), Strike chain 27% (+2.5), Strike 12%, Spark 12%, Lane bell 6% |
| all ten, six bosses | 2,492 | **Pennant 23%** (+4.7), **Huddle 21%** (+2.7), Spark 10%, first ball 9%, Strike 8%, Trophy 7%, Strike chain 6%, Burner 4% |

- **Pennant is the only piece whose Mult grows with the run.** It is also the only one that turns high Mult into runaway scores: it pays on one pin falling, so it lands on a grown board.
- **Huddle at level 3 (+3)** is the commonest piece in high-Mult balls, but on strike and mixed builds, whose balls are small. Watch it, don't change it.
- **Strike chain and the first-ball +2** are strike adds, which go past 6 today already.

## 6. What the rules do to single pieces (power-value-bot, game 1, one copy, value added to a game, 24 seeded games)

| piece | today and no stop | halves for pins and powers | past 4 counts half |
|---|---|---|---|
| Quick growth (control, no Mult) | +31 | +31 | +31 |
| Spark | +67 | **+21** | +63 |
| Untouched | +44 | **+16** | +44 |
| Huddle pin | +76 | +48 | +71 |
| Sleeper pin | +76 | +53 | +76 |
| Landslide pin | +81 | +38 | +76 |
| Fading pin | +57 | +45 | +53 |
| Bumper pin | +60 | **+26** | +58 |
| Target pin | +17 | +9 | +17 |
| Crown with a Spark | +91 | +39 | +82 |
| Kingpin with a Spark | +92 | +39 | +87 |
| Two Sparks on two pins | +98 | **+23** | +94 |

Today and no stop give identical values here: a single piece on game 1 never reaches the stop. Halves takes Spark, Untouched and Bumper out of the +30 to +50 band (from above it to well below). Every Mult piece would need a new price.

Fixed late racks (`twice-mult-bot.js`, game 11, all ten balls, 16 games, **not seeded**, so ±10%). Mean game total:

| rack | today | no stop | halves | past 4 counts half |
|---|---|---|---|---|
| run 16 (score-twice) | 1,087 | 1,141 | 1,150 | 1,129 |
| run 16 with a Pennant | 1,209 | 1,163 | 1,228 | 1,327 |
| strike (two Crowns with Sparks, Strike chain) | 274 | 285 | 223 | 243 |
| Pennant | 1,187 | 1,239 | 1,021 | 1,228 |

At game 11 Pennant gives +3, so no rule binds much. Only halves on the strike and Pennant racks moves more than the noise.

## 7. Recommendation and trade-offs

1. **Build no stop with whole numbers (round 5 as decided).**
   - It is the easiest rule to read: "every +Mult adds", and every card's number is true.
   - It lifts the two builds that were weakest: strike 0% → 18% of runs won, mixed rack 64% → 78%. It changes nothing for ripen, wall, score-twice, harvest or the weak player.
   - Cost: the Mult tail doubles, and Pennant runs get bigger, most in long runs.
2. **In the same round, cap Pennant's growth: "+1 Mult for each boss beaten this run, up to +3"** (level 2 up to +4, level 3 up to +5).
   - At six bosses: no run changed outcome against no stop (120 paired runs). It cuts the loop's biggest balls (p95 3,806 → 3,114, Mult p99 12 → 10).
   - At eight bosses: loop median best ball 4,840 → 2,820, against 2,640 today. The Pennant engine's Mult stays under 12 (no stop: every run reached 12).
   - Trade-off: the loop lost 3 of 20 paired eight-boss runs. Pennant (rare, $9) stops being the late-game answer by itself. **Up to +2** is the tighter choice if eight-boss Pennant runs still feel too easy.
   - A four-boss run never gets past +3 (game 12 is the fourth boss), so the cap doesn't touch the default length.
3. **Don't start at 1.2.** It doesn't change runaway (+0.2 on a Mult 10 ball is 2%). It makes every ordinary ball 10% bigger and every run easier (13 wins gained, 8 lost against no stop). It puts a decimal on almost every card, and the loop got bigger with it.
4. **Don't use halves for pins and powers** unless a harder game with every Mult piece re-priced is the goal. It lost 34 runs and won 5 against no stop. It drops Spark from +67 to +21 a game and puts decimals on 42% of cards. It is the "not whole numbers" idea done properly, but it is a re-price of about 20 pieces, not a rule change.
5. **Don't use a diminishing rule** (past 4 or past 6 counts half, or the curve). Each tames the tail, but a "+1 Mult" on a card stops being true, and it can't be shown without telling.
6. **Separate from Mult:** the Pennant loop (gutter, gutter, then one Pennant and Burner hit) runs away under every rule, today's stop included (40% of runs have a ball worth all remaining targets). Its fuel is points: every standing pin doubles on each free gutter ball. A Mult rule can only scale it. The question that kills it is what a gutter ball costs, a points question for another round.

## What this doesn't show

- **No people.** Bots with 30 sampled lines a ball stand in for a person. They don't plan the shop the way Josh does, and they only find the Pennant loop because one plan is written to throw it.
- **No real touch, no iOS Safari, no screens.** The decimals were counted, not looked at on a 180-pixel lane.
- **Pennant-cap and eight-boss cells are 20 runs.** The paired counts carry them; the per-cell win rates are ±20 points.
- **Rescored rules keep no stop's game endings.** A tamer rule would have played on past the ball where no stop reached the target.
- **Four-boss runs weren't played.** Pennant reaches only +3 in twelve games, so the cap can't bind there. Today against no stop at four bosses wasn't measured.
- **Not checked:** the Open roof gear (it goes in round 5), and the save, progress and walkthrough text a rule change would touch.

## Files

**Tools** (in the repo, new):
- [`tools/mult-balance-variants.js`](../../../tools/mult-balance-variants.js) writes the rule copies.
- [`tools/mult-balance-bot.js`](../../../tools/mult-balance-bot.js) plays runs (plans, seeds, per-ball log).
- [`tools/mult-balance-report.js`](../../../tools/mult-balance-report.js) prints every table here, the rescoring and the paired counts.

**Raw output** (not in the repo):
- `/tmp/mb/out/play/<rule>.<plan>.<seed>.jsonl`: six bosses, one line a run, every ball.
- `/tmp/mb/out/play8/`: eight bosses.
- `/tmp/mb/out/pv/`: piece values.
- `/tmp/mb/out/twice/`: fixed racks.
- `/tmp/mb/out/report-*.md`: the full report tables.

**To run it again:**

```
node tools/mult-balance-variants.js labs/advancing-ten-pin/index.html /tmp/mb/v
MBHTML=/tmp/mb/v/nostop/labs/advancing-ten-pin/index.html OUT=/tmp/mb/out/play/nostop.loop.1.jsonl node tools/mult-balance-bot.js loop 25 1 30 60
node tools/mult-balance-report.js /tmp/mb/out/play all      # SEEDMAX=20 ALLP=loop,pennant,combo,mixed,strike,ripen BOOT=1 for section 2
```

The variants tool needs the stop line exactly as `scoreAdv` has it today. Once round 5 removes the stop, `base` can only be rebuilt from `git show 8f4e58c:labs/advancing-ten-pin/index.html`.
