# A new rule for the Polar Bears (29 December 2026)

Josh, 21:57: "I think we should remove Cold Lane and create a new boss build to fit the polar bear. It seems too punishing." Cold lane is out of new runs. The lab is `labs/polar-bear/`; the rules are Claude's.

- **Cold snap:** after frames 3, 6 and 9 the whole rack freezes. No pin grows or advances.
- **Deep freeze:** the two most valuable standing pins (worth 2 or more) don't grow or advance until another pin is worth more, or they are knocked down.
- **Black ice:** after frames 3, 6 and 9 pins slide one row further than usual. They grow as usual.

## The bot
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

## When one is picked
It needs its own key in `BOSSES` (saved runs still hold `cold`), the crest and picture, its line in the rules sweep, and a first league night: `TN_COLDOUT` and the new boss start together, the night after the friends release that has both.
