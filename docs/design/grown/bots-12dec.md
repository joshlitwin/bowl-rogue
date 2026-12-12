# Grown pins bots, 12 December: the boss matrix and misses

Re-run of Sol's boss matrix with today's rules (misses advance two rows, special pins come home, boss 165/315 at levels 2-3, level-1 pool tentacle/quota/fine/side, Sweep bar after frame 5). `node tools/grown-boss-matrix.js` (SEEDS=12,8,8,6); each cell: won/played · median balls. The planner doesn't know the boss. Rows per level start with no boss. Each job read the page as it stood when it started, so most cells ran with special pins coming back to their start spot and the last level-3 jobs (Pickpocket on) with the 12:49 back-row rule. Seeds were cut from 12 to 8 and 6 at levels 2-4 to fit the time; treat as signals.

```

Level 1 boss game, target 90: won/played, median balls
boss          plain   orchard  kingbank   runners    bigpin shortrack   redline   seedbed   all won
none        12/12·6   12/12·5   12/12·6   12/12·5   12/12·6   12/12·5   12/12·6   12/12·3   96/96
tentacle    12/12·7   12/12·6   12/12·7   12/12·6   12/12·7   12/12·6   12/12·8   12/12·5   96/96
quota       12/12·7   12/12·5   12/12·7   12/12·6   12/12·6   12/12·5   12/12·7   12/12·3   96/96
fine        12/12·6   12/12·5   12/12·6   12/12·5   12/12·6   12/12·5   12/12·6   12/12·3   96/96
side        12/12·6   12/12·5   12/12·7   12/12·6   12/12·6   12/12·6   12/12·6   12/12·3   96/96

Level 2 boss game, target 165: won/played, median balls
boss          plain   orchard  kingbank   runners    bigpin shortrack   redline   seedbed   all won
none          7/8·9     8/8·6     6/8·9     8/8·6     8/8·8     8/8·7     8/8·8     8/8·6   61/64
short        2/8·10     8/8·8     6/8·9     8/8·6     1/8·9     8/8·8    4/8·10     8/8·6   45/64
sweep         3/8·9     8/8·7     5/8·9     8/8·5     7/8·8     8/8·7    6/8·10     8/8·5   53/64
bolted       6/8·10     8/8·7     6/8·9     8/8·6     7/8·8     8/8·7    8/8·10     8/8·7   59/64
tentacle     4/8·10     8/8·9    7/8·10     8/8·8    8/8·10     8/8·8    4/8·10     8/8·8   55/64
quota         1/8·9     8/8·8    3/8·10     8/8·4    7/8·10     8/8·6    5/8·10     8/8·6   48/64
flat          7/8·9     7/8·9     6/8·9     8/8·5     4/8·9    3/8·10     8/8·8     8/8·6   51/64
cold          7/8·9     4/8·9     6/8·9     8/8·4     4/8·9    3/8·10     8/8·8     8/8·6   48/64
fine          7/8·9     8/8·6     6/8·9     8/8·6     7/8·7     8/8·7     8/8·8     8/8·5   60/64
pick         3/8·10     7/8·9     6/8·9     8/8·8     3/8·9     7/8·8    4/8·10     8/8·6   46/64
early         3/8·7     8/8·6     4/8·7     7/8·6     5/8·7     8/8·7     6/8·8     8/8·6   49/64
ceil          6/8·9     8/8·8     7/8·8     8/8·7     6/8·9     7/8·9     6/8·9     8/8·5   56/64
steep         6/8·8     8/8·7     6/8·9     8/8·6     7/8·7     8/8·8     7/8·9     8/8·5   58/64
single        7/8·9     8/8·6    4/8·10     8/8·6     8/8·8     8/8·7     8/8·8     8/8·6   59/64
shuffle       8/8·8     8/8·7     7/8·7     8/8·6     8/8·8     8/8·7     8/8·8     8/8·6   63/64
side          5/8·9     8/8·7     8/8·8     8/8·6     8/8·8     8/8·7     7/8·9     8/8·6   60/64

Level 3 boss game, target 315: won/played, median balls
boss          plain   orchard  kingbank   runners    bigpin shortrack   redline   seedbed   all won
none          0/8·-     8/8·6     7/8·8    6/8·10     8/8·5     8/8·8     3/8·9     8/8·9   48/64
short         0/8·-     8/8·9     0/8·-     7/8·9    2/8·10     7/8·9     4/8·8     8/8·7   36/64
sweep         0/8·-     8/8·6    3/8·10     8/8·9     8/8·5     8/8·9     0/8·-     8/8·6   43/64
bolted        0/8·-    5/8·10     6/8·9     8/8·8     8/8·5     8/8·9     5/8·9     7/8·8   47/64
tentacle      0/8·-     8/8·8    6/8·10     6/8·9     6/8·8     8/8·8    3/8·10     6/8·7   43/64
quota         0/8·-     8/8·6     0/8·-     7/8·9     7/8·6     8/8·8    3/8·10     8/8·7   41/64
flat          0/8·-     6/8·8     7/8·8     8/8·9     7/8·9     0/8·-     5/8·9     8/8·7   41/64
cold          0/8·-     0/8·-     7/8·8     8/8·9    5/8·10     0/8·-     5/8·9     8/8·7   33/64
fine          0/8·-     8/8·6     7/8·9     8/8·8     7/8·5     8/8·8     8/8·9     8/8·6   54/64
pick          0/8·-     8/8·7    4/8·10    5/8·10     5/8·6     8/8·8     0/8·-     8/8·9   38/64
early         0/8·-     8/8·6     6/8·8     4/8·8     8/8·5     7/8·8     1/8·8     4/8·7   38/64
ceil          0/8·-     8/8·9     4/8·9     0/8·-     0/8·-    6/8·10    1/8·10     8/8·9   27/64
steep         0/8·-     8/8·6    4/8·10    5/8·10     8/8·6     8/8·8    2/8·10     7/8·8   42/64
single        0/8·-     8/8·9     0/8·-    6/8·10     8/8·5     1/8·9     0/8·-     8/8·9   31/64
shuffle       0/8·-     8/8·9    6/8·10    6/8·10     7/8·9     8/8·8     3/8·9     8/8·7   46/64
side          0/8·-     8/8·6     5/8·7    6/8·10     8/8·6     8/8·8     2/8·9     7/8·9   44/64

Level 4 boss game, target 480: won/played, median balls
boss          plain   orchard  kingbank   runners    bigpin shortrack   redline   seedbed   all won
none          0/6·-     5/6·7    6/6·10     6/6·8     6/6·7     5/6·9     4/6·8     6/6·7   38/48
short         0/6·-     6/6·9    6/6·10    6/6·10     3/6·9     4/6·9    4/6·10     6/6·7   35/48
sweep         0/6·-     6/6·7    4/6·10     5/6·9     5/6·9     5/6·8     0/6·-     6/6·6   31/48
bolted        0/6·-     6/6·9     6/6·7     6/6·8     6/6·9    5/6·10     4/6·9     3/6·9   36/48
tentacle      0/6·-     5/6·8     4/6·9     6/6·9    3/6·10    3/6·10     0/6·-     4/6·7   25/48
quota         0/6·-     6/6·7    4/6·10     5/6·8     5/6·8    5/6·10    2/6·10     6/6·7   33/48
flat          0/6·-     6/6·8     5/6·9     6/6·9     6/6·8    4/6·10     4/6·8     6/6·7   37/48
cold          0/6·-     0/6·-     5/6·9    6/6·10     0/6·-     0/6·-     4/6·8     6/6·7   21/48
fine          0/6·-     6/6·7    6/6·10     6/6·9     6/6·7     6/6·9     2/6·9     6/6·7   38/48
pick          0/6·-    5/6·10    2/6·10    2/6·10     0/6·-     3/6·6     1/6·7     6/6·7   19/48
early         0/6·-     5/6·7     1/6·7     5/6·8     6/6·7     3/6·8     2/6·8     6/6·7   28/48
ceil          0/6·-     0/6·-    1/6·10     0/6·-     0/6·-     0/6·-     0/6·-     6/6·7   7/48
steep         0/6·-    6/6·10    3/6·10     6/6·9     5/6·7     4/6·9     1/6·8     6/6·7   31/48
single        0/6·-    6/6·10     0/6·-     6/6·8     5/6·7     0/6·-     0/6·-     6/6·7   23/48
shuffle       0/6·-     6/6·9     6/6·8     6/6·9     4/6·9    4/6·10     3/6·7     6/6·6   35/48
side          0/6·-     6/6·8    4/6·10     6/6·8     5/6·9    6/6·10     2/6·8     6/6·7   35/48
```

## Misses (Q='?miss=two|grow', COND=none|warm), median balls, game 2 / game 5, 8 seeds

| rule | plain | orchard | seedbed |
|---|---|---|---|
| one row | 6 / 8 (7/8 won) | 6 / 6 | 3 / 4 |
| two rows | 6 / 8 (6/8 won) | 6 / 4 | 3 / 4 |
| one row + Warm start | 5 / 5 | 6 / 5 | 3 / 4 |
| two rows + Warm start | 6 / 5 | 6 / 6 | 3 / 4 |

Two rows: the bot stopped aiming misses (1-1.5 a game with one row, 0 with two); games were not slower (the orchard's game 5 faster). Warm start still takes a plain rack's game 5 from 8 to 5 under either rule.

## Strike night, 12 December 16:35 (Josh: "Bot-check it first")
`COND=strike` (every game under Strike night: after a strike, pins come back worth 4) against no condition, 8 seeds, the planning bot, levels 1-3, first and middle games (`PLANS=plain,orchard,seedbed,runners LEVELS=1,2,3 GAMES=first,mid node tools/grown-bot.js 8`). Median balls per won game (won of 8):

| plan | L1 g1 (60) | L1 g2 (75) | L2 g4 (100) | L2 g5 (125) | L3 g7 (190) | L3 g8 (240) |
|---|---|---|---|---|---|---|
| plain, none | 5 | 6 | 7 | 8 (7/8) | 9 (5/8) | lost 8/8 |
| plain, Strike night | 3 (7 in ≤3) | 5 | 5 | 6 | 6 (6/8) | 8 (5/8) |
| seedbed, none | 3 | 4 | 5 | 5 | 5 | 5 |
| seedbed, Strike night | 2 (biggest ball 72, 86% of the game) | 2 | 3 (7 in ≤3) | 4 | 4 | 5 |
| orchard, none | 5 | 6 | 4 | 6 | 4 | 4 |
| orchard, Strike night | 4 | 4 | 6 | 6 | 5 | 5 |
| runners, none | 4 | 5 | 5 | 7 | 7 | 8 (7/8) |
| runners, Strike night | 3 | 5 | 5 | 6 | 7 | 7 |

Strike night roughly halves the balls a strike plan needs in levels 1-2 and turns plain's level-3 game 8 from 0 wins to 5. It barely touches the orchard (a growth plan that rarely strikes). Rio's 67 in one ball is the seedbed row.
