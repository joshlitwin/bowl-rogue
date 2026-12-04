# The boss pool: fifteen bosses (3 December, evening)

Josh: "do we only have 7 bosses? We need a larger roster for when we are doing 8 boss games (ideally pulling from a pool of like 15)."

Eight new bosses join the seven. Each is hard on a plan the first seven left alone, so that no plan is safe in every run (his balance rule from 23 November). They are drawn the same way as before: level 1 from the milder ones, then the rest with no repeats. With fifteen, an eight-boss run never meets one twice. The walkthrough and the Tutorial keep the first seven, so their fixed run still starts with Pin quota.

| Boss | Team (felt patch crest) | Rule | Hard on | Level 1? |
|---|---|---|---|---|
| Gutter fine | The Crows | A ball that knocks nothing down costs 20. | gutter openers | yes |
| Pickpocket | The Raccoons | After each ball, your most valuable standing pin drops to 1. | one big pin (Anchor walls, Kingpin harvests) | no |
| Early close | The Owls | The game ends after ball 7. | slow plans (Encore, late harvests) | no |
| Low ceiling | The Bats | No ball scores more than ×3. | stacked multipliers (Pennant, Spark, Crown) | yes |
| Steep toll | The Eagles | A break-through costs three times its value. | holding pins late | no |
| Single count | The Turtles | Pins score only their own value: no bonus points. | bonus pins (Echo, Ringer, Encore, Rent, Crowd, Trophy, Grudge, Kingpin, Gutter pin) | no |
| Shuffle | The Foxes | After each ball, the standing pins swap places. | placement (Crown at the front, Echo and Ringer neighbours) | no |
| One side | The Crabs | One side of the approach is closed (a different side each game). | one strike line | yes |

Level 1 now draws from seven: Rising tentacle, Pin quota, Flat rate, Cold lane, Gutter fine, Low ceiling, One side (`BOSSL1`).

## In the game
- Rules: `BOSSES` (flags `fine`, `pick`, `balls`, `ceil`, `steep`, `single`, `shuffle`, `sideBoss`), applied in `scoreAdv` (Gutter fine, Low ceiling, Single count, after every multiplier and Flat rate), `advance` (Pickpocket after growth and Fuse; Shuffle after Pickpocket; Steep toll in the break-through cost), `ballsLeftMax` (Early close) and `startRange` (One side, the hatched approach `drawClosed` already drew for the Boss Lab's side boss).
- What they did on a ball shows in the triggers column and the score card: "Gutter fine −20", "Low ceiling ×3", "Single count", "Pickpocket: Anchor 32 to 1", "Shuffle".
- Cards: `BOSSUI` (rule and "Hard on …"). Intro pictures: `BOSSPIC` and `drawBossPic`, one short animation each. Crests: `CR_BIG`, `CR_SMALL`, `CR_RIM`, `TEAM`, drawn by hand in the felt patch rule.
- The boss wall in the target ladder now holds fifteen signs at 18 px, eight a row.
- Not given a lane moment of their own (the `BOSSGO` effect some bosses play on their first ball); the score card names what happened.

## Checks
- `node tools/boss-pool-test.js` (20 checks): every rule, the cards, crests and pictures, the draw, the tutorial's seven, the log.
- `node tools/boss-pool-bot.js [games] [lines] [racks]`: every boss against five racks built like Josh's runs (strike Crowns, an Anchor wall, score-twice, the Pennant engine of run 14, a Rent and Crowd harvest) in a game-9 boss game, no target. Results below.
- Screens: `node tools/boss-shots.js intro-fine intro-pick … lane-side lane-early wall-15 wall-15-long` (both phone sizes).

## Bot results (`node tools/boss-pool-bot.js 8 80`, 3 December)
Eight games per rack and boss, a game-9 boss game, no target (all the game's balls). Each cell: mean total (share over 260), against no boss. Eight games is noisy: differences under about 20% are not worth reading.
```
Boss pool bot: 8 games per rack and boss, 80 lines a ball, game 9 (beat 260), no target. Each cell: mean total (share over 260), and against no boss.
boss                        strike              wall             twice           pennant           harvest
(no boss)               659 (100%)        604 (100%)        642 (100%)        991 (100%)        719 (100%)
Short line          702 (100%) +7%    575 (100%) -5%   716 (100%) +12%    924 (100%) -7%    286 (50%) -60%
Sweep bar          579 (100%) -12%    327 (63%) -46%   762 (100%) +19%    918 (100%) -7%    416 (88%) -42%
Bolted rack         350 (88%) -47%    613 (100%) +1%    636 (100%) -1%    937 (100%) -5%   338 (100%) -53%
Rising tentacle    595 (100%) -10%   510 (100%) -16%   758 (100%) +18%    902 (100%) -9%    352 (75%) -51%
Pin quota           712 (100%) +8%   478 (100%) -21%   743 (100%) +16%    966 (100%) -3%    373 (88%) -48%
Flat rate           368 (75%) -44%    658 (100%) +9%   574 (100%) -11%   729 (100%) -26%    509 (88%) -29%
Cold lane          566 (100%) -14%    554 (100%) -8%   409 (100%) -36%   851 (100%) -14%    326 (63%) -55%
Gutter fine        554 (100%) -16%    589 (100%) -2%    646 (100%) +1%    903 (100%) -9%    488 (88%) -32%
Pickpocket          643 (100%) -2%   430 (100%) -29%   504 (100%) -21%   793 (100%) -20%    275 (75%) -62%
Early close         417 (88%) -37%   413 (100%) -32%   436 (100%) -32%   613 (100%) -38%    300 (50%) -58%
Low ceiling        297 (100%) -55%   674 (100%) +12%   720 (100%) +12%   1002 (100%) +1%    536 (88%) -25%
Steep toll          611 (100%) -7%    609 (100%) +1%   735 (100%) +14%    954 (100%) -4%    409 (63%) -43%
Single count        653 (100%) -1%   459 (100%) -24%   425 (100%) -34%   754 (100%) -24%    428 (75%) -40%
Shuffle             634 (100%) -4%    575 (100%) -5%   775 (100%) +21%    992 (100%) +0%    672 (100%) -7%
One side           453 (100%) -31%   440 (100%) -27%   743 (100%) +16%    975 (100%) -2%    361 (75%) -50%
```
What it says:
- The new bosses each hit what they were aimed at: Pickpocket the Anchor wall (−29%), score-twice and Pennant (−20%); Single count score-twice (−34%), the wall's Kingpins and Pennant (−24%); Low ceiling the Crown strike rack (−55%); One side the strike rack and the wall (about −30%).
- Early close cuts every rack by about a third here, because with no target every game plays all its balls. In a real game most boss games end before ball 7 for a strong build, so it bites slow plans only. Watch it in Josh's runs.
- Gutter fine and Shuffle barely move the bots: the bots never open with a gutter and don't plan where pins stand. Both are aimed at things Josh does (the gutter opener; Echo and Ringer neighbours, Crown at the front), so only his runs can judge them.
- No boss stops a rack at game 9 (every cell but the harvest rack wins at least 63% of games over 260).
