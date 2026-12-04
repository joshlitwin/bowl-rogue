# Multiplier routes for score-twice builds (4 December)

Josh (4 December), on run 16 (lost game 12, 269 of 480, on Echo, Ringer L2 and Encore with nothing to multiply them): "sure let's try modeling it and assess the value."

**How it was modelled:** `node tools/twice-mult-bot.js [games] [lines] [candidates]` (env `RACKS`, `SPREAD`). Each candidate is a rule wrapped round the game's real `scoreAdv`; the game itself is not changed. Racks:
- run 16's rack at game 12, as the log has it: crown[head] twin L2[quick] tall[head, lantern, quick] plain[lantern] echo[lantern] plain[lantern] encore ringer L2 glass runner[quick]
- boss-pool-bot's Pennant rack, to see what a candidate hands builds it isn't meant for

Each game is game 11 (no boss, no condition, all ten balls), played by the patient bot with a 90 ms timing spread. The bot plays far better than a person (about 800 on the rack that scored 269 for Josh), so read the change against today, not the share over 480. At 30 games, a rack's "today" moved between 777 and 820 from one pass to the next, so differences under about 10% are noise.

## Results, 30 games each (two passes; "today" shown for both)
| Candidate | What it does | Run 16 rack | Pennant rack |
|---|---|---|---|
| Today | | 820 / 777 | 904 / 867 |
| Harmony | a family rule, no new piece: when two kinds of score-twice pin pay on one ball, +1×; three kinds, +2× | **+21%** | +1% |
| Echo chamber | a new score-twice pin: when it falls, +1× for each kind of score-twice pin that paid this ball | **+30%** | +20% (it replaced Grudge) |
| Resonance | a new power: when its pin falls, every 10 points of score-twice bonus add +1× (up to +3×) | +100% | +48% |
| Resonance, tamer | every 20 points, up to +2× | +47% | +36% |
| Levels give × | a levelled Echo or Ringer adds +1× per level above 1 when it pays (Ringer L2) | +19% | −9% |
| Levels give ×, further | the same with Ringer L3 and Echo L2 | **+114%** | +4% |
| Encore pays × | in its late balls, +2× instead of its points again | +2% | +5% |
| Choir (no ×, to compare) | score-twice bonus points count twice | +30% | +17% |

A first pass at 12 games with two more racks (`pass1-12games.txt`; the 30-game passes are in `pass2-30games.txt`) agreed on the order. It also showed the strike rack moving by ±20% or more under rules that can't touch it: that is the noise at 12 games.

## What it says
- **Harmony** and **Echo chamber** are the targeted ones. Each adds a fifth to a third to a score-twice build and little to anything else. Harmony needs no new piece: it only rewards having two or three score-twice kinds pay together. Echo chamber is a pin you'd buy for the build.
- **Levels give ×** scales with investment: almost nothing at Ringer L2 alone, more than double once Ringer reaches L3 and Echo L2. That makes it a run-long plan (buy copies, level up) and it leaves other builds alone. As modelled it is likely too strong at the top; +1× only at L3 would be the tamer version.
- **Resonance** is too broad: as a power it rides any bonus, so the Pennant build gains almost as much as the score-twice one. Cut, or tie it to score-twice pins only.
- **Encore pays ×** does nothing worth having: its late balls come too rarely.
- **Choir** gives as much as Echo chamber without any ×. At these sizes the gap is points, not × as such.
- Josh's run needed about +80% (269 to 480). Neither mild candidate closes that alone. Harmony with Echo chamber probably gets about halfway (not modelled together). Only the levelled route gets all the way.

## Recommended for a lab
Harmony (the free rule), Echo chamber (the pin) and Levels give × at L3 only (+1×), each switchable, played on Josh's own runs. Resonance and Encore pays × dropped.
