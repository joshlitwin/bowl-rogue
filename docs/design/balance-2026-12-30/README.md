# Balance round, 30 December 2026

Josh, 12:59: "Care to run a new balance round with all the elements in the game and boss levels, etc.?" Nothing in the game changed. Played on a frozen copy of the morning's game by the players that act like people (`tools/human-bots/`), on racks he, Gary and Adam really brought, on Club unless it says otherwise. About 13,000 games.

Each piece is compared with the same rack and the same seeds without it. "±" is the 95% margin. Full tables: [`tables.txt`](tables.txt), [`runs.txt`](runs.txt).

## Bosses: share won
166 racks for the regular (no boss: 96%), 61 for the assumed beginner on House (no boss: 64%).

| Boss | Regular | Against no boss | Beginner |
|---|---|---|---|
| Single count | 73% | −23 ±7 | 43% |
| Pickpocket | 81% | −15 ±6 | 43% |
| Early close | 82% | −14 ±6 | 39% |
| Flat rate | 84% | −12 ±6 | 56% |
| Head to head | 85% | −11 ±5 | 43% |
| Low ceiling | 87% | −10 ±5 | 62% |
| Bare rack | 88% | −8 ±6 | 38% |
| Rival ball | 89% | −7 ±5 | 64% |
| Sweep bar | 89% | −7 ±4 | 64% |
| Pin quota | 90% | −7 ±5 | 72% |
| Steep toll | 91% | −5 ±3 | 64% |
| One side | 92% | −4 ±5 | 62% |
| One way | 93% | −4 ±4 | 57% |
| Short line | 93% | −3 ±4 | 54% |
| Mop bucket | 95% | −1 ±4 | 69% |
| Gutter fine | 96% | −1 ±1 | 64% |
| Shuffle | 96% | −1 ±4 | 82% |
| Bolted rack | 96% | 0 ±3 | 62% |

Cold lane, already out of new runs, scored 74%. Gutter fine and Mop bucket are meant to be mild (first level). Shuffle and Bolted rack are not in that group and do nothing the bots can feel. The bots almost never throw a gutter ball, so Gutter fine is undersold.

### Two gentler versions, tried in memory
| | Today | Tried | Change |
|---|---|---|---|
| Single count: bonuses count half from the start (today they count nothing until the last two levels) | 73% | 86% | +13 ±5 |
| Early close: ends after frame 9, not 8 | 82% | 90% | +8 ±4 |

Single count is still a real boss that way (−11 against no boss). It is worst in games 9 and 12, where 62% becomes 83%.

## Strike pieces don't pay
Only 47 of 1,629 real balls (2.9%) cleared the lane. So anything that waits for a strike does almost nothing in a game: Crown +1% ±3, Re-spot +3% ±2, Turkey +2% ±2, Rebound 0% ±1, Strike night 0 ±1. People have noticed: in the logged shops they could afford Crown, Re-spot or Turkey 40 times and never bought one.

Tried: Crown paying on 7 or more pins (24% of real balls). Only +3% ±3, so the trigger alone doesn't fix it.

## Gear: points over a whole game
| Clearly strong | Useful | Nothing measurable |
|---|---|---|
| Headliner +28% ±7, Overtime +23% ±7 | Rush +16% ±11, Hothouse +13% ±7, Night shift +11% ±5, Seed bag +9% ±4, Catcher's mitt +5% ±3 | Heavy pins +4% ±7, Gutter guard 0% ±1, Last stand 0% ±6, Rebound 0% ±1, Light pins −2% ±6 |

Josh has said to keep Headliner, Last stand and Overtime as they are. Not measured: gear used by hand and gear that only makes money.

## Pins: points over a whole game, from one more pin (level 1 early, level 2 late)
- **Strongest:** Open frame +19% ±6 and Foul line +17% ±5, then Doubles, Encore, Pennant and Forfeit at about +15%, all rare at $7 to $9.
- **Best for the money:** Huddle +12% ±6 at $4, Landslide +10% ±5 at $5.
- **Rares that don't earn $8:** Messenger (Share) +3% ±3, Wreath +3% ±2, Parachute +4% ±3, Prize fund +2% ±3, Rake −2% ±5.
- **Cheap or uncommon and doing little:** Bomb −3% ±5, Burner 0% ±6, Runaway +1% ±2, Crown, Re-spot, Turkey, Captain, Lucky.
- Everything else sits between +3% and +12% with overlapping margins, which is what a healthy middle looks like.

One game can't show pins that build over a run or pay in money: Lock-in, Holdover, Early bird, Fare, Prospect, Veteran, Snowball, Relay.

Lantern is in 109 of the 122 racks people had from game 6 on, and Quick growth in 97. Neither is the strongest pin; they are cheap, common and easy to read.

## Difficulty: whole runs
| | Beats all six | Middle run ends at |
|---|---|---|
| Regular, House | 9 of 24 | game 18 |
| Regular, Club | 11 of 60 (24 new, 36 from the morning) | game 12 |
| Regular, Open | 1 of 54 (24 new, 30 from the morning) | game 9 |
| Regular, Masters | 0 of 24 | game 9 |
| Regular, Legend | 0 of 24 | game 9 |
| Expert, Open | 1 of 20 | game 12 |
| Expert, Legend | 0 of 20 | game 9 |
| Beginner, Club | 0 of 24 | game 6 |

The steps up are even. Real people do beat Open, and the bot falls behind them there, so read the top three as an order, not as odds. From Club up, game 9 ends more runs than any other game (28 of 94 losses).

## The four game rules
Fresh wood, Late harvest, Soft line and Strike night all leave ordinary games at 97% to 100% won (98% without). They are flavour, not difficulty.

## Limits
The regular is learned from three good players. The beginner is assumed. The bots don't move pins to better spots, sell, or use gear by hand, and they place a tested pin wherever there is room, so pins that need the right neighbour are undersold.

To run it again: `balance.js`, `balancetable.py` and `runtable.py` in `tools/human-bots/`.
