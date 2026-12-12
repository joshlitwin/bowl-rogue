## Mara, 12 December: frames-left cap, $4 flat vs rising by level (`?fcap=rise`)

Pay is still PAY [5,6,8] plus min(cap, frames left); under `?fcap=rise` the cap is $4/$5/$6/$7 by level, $7 from level 4 on. Two gear in level 1's cabinet and the 165/315 boss targets don't change how a game pays.

**Cash a run earns, by level** (bot, 8 seeds a cell; a lost game pays $0; game 12 pays nothing)

| rack | L1 | L2 | L3 | L4 | total by game 11 |
|---|---|---|---|---|---|
| orchard, $4 | 30.5 | 30.5 | 30.3 | 18.6 | 109.9 |
| orchard, rise | 30.5 | 32.0 | 33.6 | 22.1 | 118.3 (+8.4) |
| big pin, $4 | 30.6 | 28.8 | 28.8 | 18.3 | 106.4 |
| big pin, rise | 30.6 | 29.4 | 31.9 | 20.6 | 112.5 (+6.1) |
| plain, either cap | 30.6 | 22.9 | 0.6 | 0 | 54.1 (+0) |

Frames left per won game, median: orchard 5, 5, 6, 6 by level; big pin 5, 4, 5, 5; plain 4-5 at level 1, about 3 at level 2, then loses at level 3. The highest seen at level 4 was 6, so the $7 cap never bound.

**What the extra money buys** (reasoned from shop prices): about $6-8 more for a run that works (6-8%), nothing for a weak rack; only about $1.5 before level 3, about $3.5 at level 4. That is one more common pin or two rerolls, usually late; not reliably a second rare or another gear. The ceiling is +$15 a run, reached only by a build winning in 3 balls or fewer.

**Too strong?** No sign. Tip jar already pays its $4 at $20 held; Prize fund gains one step at most; Overtime (12 frames) could earn up to +$3 a game at level 4 under the rising cap (not run).

**Ran:** for orchard, bigpin and plain, each level's three games, `BALLS=1 PLANS=<plan> LEVELS=L GAMES=<games> nice -n 10 node tools/grown-bot.js 8` (288 games, ~16 minutes, no errors), then a model applying both caps to the frames left (scripts were in /tmp/grownplay/Mara/, not kept).

**Not checked:** the bot plays fixed racks with no shop, gear, boss rules or claw, so these are what games pay, not a run's buying; boss games without boss rules overstate frames left at games 3, 6, 9; fast-loop builds, Overtime, and six- or eight-boss runs (where the $7 cap would apply from level 4 to 8, up to +$9 a level) not run. Nothing tested real touch input.

**Recommendation:** adopt the rising cap. Safe: about +$6-8 for a run that works, nothing for a weak rack, no build got stronger. A small reward for winning fast, not a change to the economy.
