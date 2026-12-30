# Bots that play like people: first test (29 December 2026)

Nothing here is in the game. It asks why the bots play differently from people, using the 1,629 balls in the saved logs (Josh 488, Gary 800, Adam 341).

**Replay.** Each logged board is rebuilt in today's game and the logged line is thrown again. The pins that fall match exactly on 77% of balls and within one pin on 92%.

**Same rack, same boss, whole game (192 games, bot plays each twice)**

| | Won | Balls in a won game | Balls that knock nothing down |
|---|---|---|---|
| People | 93% | 7.1 | about 1% |
| Planner (`tools/grown-planner.js`) | 97% | 5.6 | 7.6% |
| Human-choice player, as fitted | 85% | 7.3 | 2.0% |

**On the same boards** the planner throws a straight line 77% of the time (people 11%), starts at the edge of the lane 55% (people 10%), and knocks down 0 or 1 pin 32% (people 16%).

**Racks.** People at game 15 have 10 special pins, 7 of them pairs, 24 levels in all. The boss test's racks for that game have 5 or 6 pins and about half the levels. Whole runs with the planner throwing and the game trace's simple shopping (20 runs) never pair, never buy gear, hold $44 by game 15, and win none.

**The model.** `fit.py` learns which line a person picks from what each line would do (points on offer, crossing cost, what is left standing and so on). On runs left out of the fit, the person's real line ranks above 93% of the other lines (87% without the line-shape habits; the planner's own value gives 80%).

**Skill.** `SHARP` makes the choice looser or sharper. 49 of the games, twice each: .4 wins 56%, 1 wins 84%, 2.5 wins 95%.

Limits: three people, all fairly good. No beginner is in the logs. Shopping isn't modelled yet. Games left partway are not counted. The human-choice player was fitted on the same logs its whole games start from.

Run, from the repo root: `mkdir -p /tmp/hb; python3 tools/human-bots/prep.py`, then `cd /tmp/hb` and `node …/feat.js 0 2 f0.json`, `node …/feat.js 1 2 f1.json`, `python3 …/an.py`, `python3 …/fit.py`; `node …/play.js 0 2 plan0.json` (add `WT=…/weights.json` for the human-choice player, `SHARP=`), `python3 …/cmp.py plan`; `node …/runs.js 10 r0.txt`, `python3 …/racks.py`.
