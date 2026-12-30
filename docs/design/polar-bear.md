# A new rule for the Polar Bears (29 December 2026)

Josh, 21:57: "I think we should remove Cold Lane and create a new boss build to fit the polar bear. It seems too punishing." Cold lane is out of new runs. The lab is `labs/polar-bear/`; the rules are Claude's.

- **Cold snap:** after frames 3, 6 and 9 the whole rack freezes. No pin grows or advances.
- **Deep freeze:** the two most valuable standing pins (worth 2 or more) don't grow or advance until another pin is worth more, or they are knocked down.
- **Black ice:** after frames 3, 6 and 9 pins slide one row further than usual. They grow as usual.

## The bot, first test (replaced below)
96 games a rule: games 9 and 15, four racks, twelve seeds, real targets (`tools/gear-you-use/balance.js --bosses`, `tools/polar-bear/table.js`). A bot, not people. Share won:

| Rule | All | Game 9 | Game 15 | Growers | Neighbours | Red line | Crossers |
|---|---|---|---|---|---|---|---|
| Cold lane | 23% | 29% | 17% | 0% | 75% | 17% | 0% |
| Cold snap | 20% | 35% | 4% | 38% | 42% | 0% | 0% |
| **Deep freeze** | 35% | 50% | 21% | 25% | 88% | 29% | 0% |
| Black ice | 13% | 23% | 2% | 13% | 25% | 13% | 0% |

- Deep freeze is the only one easier than Cold lane overall, and fast growers can win it.
- Cold snap is kindest to growers and harder on everything else. Late in a run it is close to a wall.
- Black ice is harder than Cold lane. It would need to be two slides, not three.
- The crossers' rack wins none of them, Cold lane included, so it says nothing about these rules.

## The rerun with players that act like people (30 December)
The first test used racks about half as strong as people's and a bot that doesn't bowl like them. This one uses the 55 racks Josh, Gary and Adam brought to games 8-10 and 14-16, three times each on Club, and the assumed beginner's own 24 racks, four times each on House (`tools/human-bots/`). Share won:

| Rule | Regular | Beginner (assumed) |
|---|---|---|
| Other bosses, mixed | 80% | 41% |
| Cold lane | 67% | 31% |
| Cold snap | 70% | 35% |
| Deep freeze | 76% | 62% |
| Black ice | 82% | 47% |

- Give or take about 11 points for the regular and 20 for the beginner. On the same racks, Black ice is 15 points easier than Cold lane for the regular (give or take 9) and Deep freeze 31 points easier for the beginner (give or take 15).
- Black ice is not the hardest, as the first test said. It is closest to an ordinary boss at both levels. Deep freeze is the kindest to new players.
- Cold snap plays about as hard as Cold lane, so it doesn't fix what Josh took Cold lane out for.
- The beginner's racks are nearly all from game 9.

## When one is picked
It needs its own key in `BOSSES` (saved runs still hold `cold`), the crest and picture, its line in the rules sweep, and a first league night: `TN_COLDOUT` and the new boss start together, the night after the friends release that has both.
