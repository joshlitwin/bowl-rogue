# Rule ideas, bot tested (30 December 2026)

For the [picks page](https://joshlitwin.github.io/bowl-rogue/labs/balance-picks/). Josh asked "Does the full report have options for me to weigh in?" and said "Yes" to a page where every idea is bot tested first. Nothing in the game changed. Each idea was put in a copy of the round's frozen game (`tools/balance-picks/ideas.py`) and played by the regular bot on Club, on the same racks and seeds as the round.

Bosses: change in the share of games won. Pins and gear: change in points over ten frames. "±" is the 95% margin, counting racks. Ideas run for 120 games were repeated on fresh seeds; the 60-game ones were dropped or toned down after the first pass.

| Idea | Against not having it | Today's rule, same games | Idea against today | Games |
|---|---|---|---|---|
| crown-best | +21 ±5 | +1 ±3 | +20 ±6 | 120 |
| crown-top | +5 ±4 | +1 ±3 | +4 ±5 | 120 |
| respot-three | +4 ±5 | +0 ±2 | +4 ±5 | 60 |
| respot-seven | +6 ±3 | +3 ±2 | +4 ±3 | 120 |
| turkey-seven | +3 ±2 | +2 ±2 | +2 ±3 | 120 |
| rebound-seven | +18 ±8 | -0 ±1 | +16 ±8 | 120 |
| rebound-best | +25 ±9 | -0 ±1 | +26 ±10 | 120 |
| bolted-harder | -2 ±4 | +0 ±3 | -2 ±3 | 166 |
| bolted-ball | -2 ±4 | +0 ±3 | -2 ±4 | 166 |
| shuffle-front | -4 ±3 | -1 ±4 | -4 ±4 | 166 |
| shuffle-values | -1 ±3 | -1 ±4 | -1 ±4 | 166 |
| share-beside | +5 ±4 | +2 ±5 | +3 ±5 | 60 |
| share-all | +6 ±5 | +3 ±3 | +3 ±3 | 120 |
| wreath-two | +11 ±7 | +3 ±2 | +8 ±6 | 120 |
| wreath-three | +20 ±11 | +3 ±2 | +17 ±10 | 120 |
| parachute-full | +5 ±4 | +4 ±3 | +2 ±2 | 120 |
| prize-two | +17 ±8 | +2 ±3 | +15 ±7 | 120 |
| prize-always | +26 ±11 | +4 ±6 | +22 ±10 | 60 |
| rake-stays | +5 ±6 | -2 ±5 | +8 ±6 | 120 |
| rake-triple | -0 ±7 | -0 ±6 | -0 ±5 | 60 |
| burner-again | +26 ±8 | -0 ±7 | +26 ±8 | 60 |
| runaway-double | +2 ±3 | +2 ±3 | +0 ±2 | 60 |
| runaway-back | +3 ±4 | +2 ±3 | +2 ±4 | 60 |
| guard-wait | +2 ±2 | +0 ±1 | +3 ±3 | 120 |
| light-looser | -2 ±7 | -2 ±6 | -0 ±5 | 60 |
| light-two | +6 ±4 | -2 ±6 | +7 ±5 | 120 |
| crown-twice | +13 ±6 | +1 ±3 | +12 ±6 | 120 |
| shuffle-stall | -64 ±7 | -1 ±4 | -64 ±7 | 166 |
| bolted-heavy | +2 ±3 | +0 ±3 | +2 ±3 | 166 |
| burner-stays | +27 ±8 | -0 ±6 | +27 ±8 | 120 |
| prize-sixteen | +15 ±8 | +2 ±3 | +13 ±7 | 120 |
| share-more | +8 ±6 | +3 ±3 | +5 ±5 | 120 |
| runaway-lead | +4 ±3 | +2 ±3 | +2 ±4 | 60 |
| runaway-both | +6 ±4 | +1 ±2 | +5 ±3 | 120 |
| turkey-later-today | +5 ±4 | +2 ±2 | +6 ±5 | 60 |
| turkey-later-seven | +11 ±5 | +2 ±2 | +13 ±7 | 120 |
| bolted-two | -19 ±6 | +0 ±3 | -19 ±6 | 166 |
| bolted-two-soft | -19 ±6 | +0 ±3 | -19 ±6 | 166 |
| bolted-glance | -15 ±6 | +0 ±3 | -15 ±6 | 166 |
| burner-once | +4 ±5 | -0 ±6 | +4 ±6 | 120 |

Single count at half (86% won, was 73%) and Early close after frame 9 (90%, was 82%) were measured in the round itself.

**Beginner, House, 61 racks:** Bolt the best pin (`bolted-glance`) wins 31%, today 62%. Best pin to the front (`shuffle-front`) wins 64%, today 82%, no boss 64%.

**Dropped, no clear difference from today:** a stronger Parachute, Runaway changes one at a time, tripling Rake, looser Light pins, Gutter guard holding the pins still, sharing without raising Share's limit, Crown as the best pin that fell, a Burner that stays but burns once, Bolted rack with harder or ball-only bolts or heavy pins, Shuffle trading values. **Dropped, too harsh:** Shuffle stopping growth (32% won), and Bolted rack stopping the ball dead (77%).

**Read with care**
- Prize fund depends on money held. The bots held $8. In the saved logs people mostly held about $3, where today's rule adds nothing and $8 for every $2 adds +4% ±6.
- Turkey grows over a run, so the page shows it late in a run, with an assumed 2 strikes already counted today (`turkey-later-today`) and the full 7 with the new rule (`turkey-later-seven`). In a single game from nothing the new rule is +3% ±2.
- The bots rarely throw a gutter ball, so Gutter guard reads low.
- Share with everyone (+5% ±5 against today) is the least certain idea on the page.
- Prices were not tested, since a price doesn't change points.
