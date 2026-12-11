# The rares in the game, and what the bots say (10 December)

Josh picked Yes on 13 rares and 4 commons from `labs/rare-picks/`. All 17 are in the game (`labs/advancing-ten-pin/`). Rules, hooks and prices are from `pitches.md`; where the build differs it is listed below. Each rare was then played by bots with it and without it on the same seeds.

## What was built

| Piece | Kind, tier, price | Rule (level 1) | Results log name |
|---|---|---|---|
| Pocket | power, rare, $8 | Knock down only this pin: it counts as a strike. Three times a game. | `Pocket strike` |
| Breakaway pin | pin, rare, $8 | While it stands, pins that cross the red line cost nothing, and each one adds +1 Mult to your next frame, up to +4. | `Breakaway: +N Mult next frame`, then `Breakaway +N Mult` |
| Prize fund pin | pin, rare, $8 | When it falls: +1 Mult for every $5 you have, up to +5. | `Prize fund +N Mult` |
| Forfeit pin | pin, rare, $7 | When it falls, it’s out for the game. From then on, each frame: +1 Mult for every pin out for the game, up to +4. | `Forfeit +N Mult` |
| Doubles pin | pin, rare, $9 | When it falls, the best other pin rule that paid this frame pays again. Not rare pins. | `Doubles: Echo +12` |
| Channel pin | pin, rare, $7 | While it stands, each gutter ball adds **+1** Mult to your next frame that knocks pins down, up to **+3**. (Tuned: was +2, up to +6.) | `Channel: +N Mult next hit`, then `Channel +N Mult` |
| Deadwood pin | pin, rare, $8 | While it stands, each pin that crosses the red line adds its value to this one, up to 128. | `Deadwood +N` |
| Re-spot pin | pin, rare, $9 | Once a game, after a strike it falls in, pins come back where they stood, worth what they fell at. | `Re-spot` |
| Legacy pin | pin, rare, $8 | **When it falls,** pins that fall next to it come back worth 1 more for the rest of the run, up to 4. | `Legacy +N` (pins raised) |
| Messenger pin | pin, rare, $8 | Pins it knocks down score its value, if that’s more than theirs. Up to 3 a frame. | `Messenger +N` |
| Foul line pin | pin, rare, $7 | While it stands, pins knocked down on the red-line row score three times. Pins that cross cost three times. | `Foul line +N` |
| Open frame pin | pin, rare, $7 | When it falls: +1 Mult for each frame this game that wasn’t a strike, up to +5. A strike sets it back to 0. | `Open frame +N Mult` |
| Rake pin | pin, rare, $8 | When it falls, every standing pin goes back to the back row, keeping its value. Then it’s out for the game. | `Rake` |
| Bench pin | pin, common, $4 | Doesn’t advance in a game’s first three frames. | (none: it just holds) |
| Rookie pin | pin, common, $4 | Each time it falls, it comes back worth 1 more, for the rest of the game, up to 6. | (its value) |
| Edge pin | pin, common, $4 | On a gutter ball, it falls and scores its own value. | `Edge +N` |
| Kickback | power, common, $3 | When this pin falls, it flies off harder and knocks pins down more easily. | (physics only) |

- **Levels.** Every pin in the game takes levels, so each new pin's level raises the number in its rule: Breakaway, Forfeit, Prize fund, Open frame, Messenger limits +1 a level; Channel's limit +1 a level; Doubles repeats the best 2 or 3 rules; Deadwood, Edge and Rake give twice or three times the value; Re-spot works twice or three times a game; Foul line scores four or five times; Legacy reaches 1½ or 2 spaces; Bench holds four or five frames; Rookie goes to 8 or 10. None of this was in the pitches; it follows the existing pins' pattern.
- **Looks.** Each new pin has its own material, like every sold type: Breakaway asphalt blue with a dashed centre line, Prize fund banknote green, Forfeit white-flag canvas, Doubles ivory dice, Channel blue glaze with a wave, Deadwood grey driftwood, Re-spot pinsetter yellow with hazard stripes, Legacy walnut with a brass plate, Messenger courier red with speed lines, Foul line white with the red line, Open frame blackboard slate with tally marks, Rake garden green with tines, Bench pine slats, Rookie unpainted maple with a tag, Edge dark lane wood with a board line. Pocket's ring is crimson, Kickback's lime.
- **On the lane.** Doubles, Foul line, Messenger and Edge pop their points over their pin; Prize fund and Open frame pop their Mult like the other Mult pins; Breakaway, Channel and Forfeit show as notes on the score card. A Pocket strike scores and marks as a strike (X). A pin's card shows its running count (Prize fund and Open frame: "Now +N Mult"; Channel: what is stored; Pocket: uses left; a pin a Legacy raised: "Comes back worth N").
- **Saved:** Pocket's uses, Open frame's count, Breakaway's bank, Channel's store and Re-spot's use (in the game save); Legacy's raise and Rookie's worth ride on the rack's pins. Burner and Pennant's "already fell this game" were lost on a reload before; they are saved now too.
- **Shop:** the 12 rare pins and 3 common pins are family pins (open from the first shop, drawn by tier). Pocket and Kickback are powers, last on the progress track. **Powers have no tier draw**: Pocket is drawn evenly with the other 12 powers, so it shows up far more than a rare pin. Left for the shop-odds change.

### Changes from the pitches
- **Channel tuned to +1 a gutter, up to +3** (pitched +2, up to +6). The bots' Pennant gutter loop with a Channel standing finished level 6 in three balls a game (below). At +1, up to +3 it did not.
- **Legacy must fall too.** The pitch's rule text didn't say; its hook did ("within reach of a fell Legacy"). The rule now starts "When it falls,". With a standing Legacy also counting, levels 1 to 3 took under 2 balls a game in the bots; this reading is also the one the pitch's strategy describes ("hit the cluster around it").
- **Deadwood's limit is on what it's fed.** The hook said "famCap 128 for it", which would let it grow to 128 by doubling, a better Tall pin. Built instead: it grows to 32 as a plain pin and only what crosses takes it past, to 128; a fed value is never cut back by growth or Fuse. Rule text adds "While it stands" (the hook only feeds a standing Deadwood).
- **Pocket** doesn't fire Re-spot either (nothing was cleared), and Pocket strikes count for Strike chain and Trophy as the pitch lists. Copies on one pin add nothing.
- **Edge pin** never pays a Gutter fine (it fell, like a Gutter pin). A gutter ball that fells it still counts as a miss for growth.
- **Rake's levels** raise the raked pins' worth (twice, three times) instead of more uses, so its rule needs no per-game count.
- **Kickback's text** adds "and knocks pins down more easily" (the code already did that).
- **Messenger** counts only pins it hit directly (the physics now records which pin knocked which).

## The bot model

`tools/mult-balance-bot.js` with new plans (`ARM=with|without`). Six-boss runs, skilled bots (60 lines a ball, 40 ms timing spread), **8 runs an arm, seeds 1–8**. The rare goes on the rack at the start (a kit) in the with arm, which may also buy copies; the without arm has the same rack minus the rare and never buys it, so the arms part only where the rare acts. New policy `smart`: a line's score, minus what the advance after it costs, plus 1.2 × what standing pins gain (growth, a Deadwood's feed), plus a Breakaway's banked Mult. `tools/rares-model-report.js` reads the logs.

Plans: Pocket on a Kingpin in the Anchor wall (`lone`); Breakaway in a Runner, Rush, Grudge, Fuse plan (`cross`); Deadwood with three Slows (`feed`, and `crossdw` on top of a Breakaway); Foul line with three Slows in the ripen plan with Last stand (`redline`); Channel in a Gutter pin and Edge plan (`gutter`); Forfeit with Burners (`short`); Doubles in the score-twice plan (`dbl`); Legacy with Veteran, Echo, Grudge, Huddle (`vet`); Messenger with Quick growth, Kickback and Light pins (`action`); Re-spot in the strike plan (`rspot`); Prize fund in the ripen plan keeping $25 after each buy (`hoard`; the without arm spends freely); Rake in a ripen plan (`ripen2`); Open frame in the Anchor wall (`wall2`).

**Josh's measure is balls used of ten per won game.** "Late ≤3" counts games won in three balls or fewer in levels 5 and 6. A solved loop is a run that won all three level-6 games in three balls or fewer.

| Rare (plan) | Won with / without (of 8) | Paired: won only with / only without | Balls a won game, L1 / L2 / L3 / L4 / L5 / L6, with | … without | Late ≤3, with / without |
|---|---|---|---|---|---|
| Pocket (lone) | 4 / 1 | 3 / 0 | 3.3 / 3.7 / 4.2 / 5.5 / 6.5 / 7.0 | 3.5 / 3.6 / 4.4 / 5.2 / 6.4 / 8.3 | 0 of 40 / 0 of 31 |
| Breakaway (cross) | 4 / 1 | 3 / 0 | 4.0 / 4.3 / 4.8 / 5.1 / 6.1 / 7.3 | 3.9 / 4.4 / 5.7 / 7.1 / 7.3 / 8.6 | 7 of 41 / 1 of 22 |
| Prize fund (hoard) | 1 / 0 | 1 / 0 | 3.0 / 2.3 / 3.7 / 5.8 / 7.1 / 7.9 | 4.0 / 4.7 / 5.8 / 7.2 / 7.5 / 9.0 | 0 of 28 / 0 of 16 |
| Forfeit (short) | 0 / 0 | 0 / 0 | 3.0 / 3.5 / 5.2 / 6.3 / 7.4 / 7.0 | 3.6 / 3.6 / 4.8 / 7.2 / 7.9 / – | 1 of 16 / 0 of 14 |
| Doubles (dbl) | 7 / 8 | 0 / 1 | 3.6 / 2.8 / 3.2 / 3.5 / 4.2 / 4.7 | 3.8 / 3.5 / 3.7 / 4.5 / 4.7 / 5.2 | 13 of 44 / 2 of 48 |
| Deadwood (feed) | 0 / 0 | 0 / 0 | 3.5 / 4.8 / 5.5 / 6.7 / 8.3 / 8.0 | 3.5 / 4.7 / 5.3 / 6.1 / 5.8 / 9.0 | 0 of 23 / 2 of 11 |
| Deadwood on a Breakaway (crossdw) | 5 / 4 | 2 / 1 | 3.7 / 4.2 / 4.7 / 5.0 / 5.3 / 6.9 | 3.7 / 4.3 / 4.7 / 4.9 / 6.0 / 7.6 | 12 of 45 / 2 of 41 |
| Re-spot (rspot) | 0 / 0 | 0 / 0 | 2.8 / 3.5 / 4.6 / 6.3 / 7.1 / 7.5 | 4.0 / 3.7 / 5.2 / 7.0 / 8.1 / 9.0 | 1 of 17 / 0 of 20 |
| Legacy, as pitched: standing or falling (vet) | 8 / 8 | 0 / 0 | 1.8 / 1.5 / 2.2 / 2.8 / 3.5 / 4.5 | 3.5 / 2.8 / 3.4 / 3.7 / 4.2 / 4.8 | 18 of 48 / 9 of 48 |
| Legacy, built: it must fall too | 8 / 8 | 0 / 0 | 1.9 / 1.3 / 2.2 / 2.9 / 3.8 / 4.5 | (same) | 15 of 48 / 9 of 48 |
| Legacy, tried: up to 3 | 8 / 8 | 0 / 0 | 1.8 / 1.9 / 2.9 / 3.0 / 3.8 / 4.7 | (same) | 18 of 48 / 9 of 48 |
| Messenger (action) | 7 / 5 | 2 / 0 | 3.1 / 2.3 / 3.4 / 4.1 / 4.7 / 5.8 | 3.3 / 3.2 / 3.5 / 4.3 / 5.3 / 5.9 | 8 of 47 / 4 of 44 |
| Foul line (redline) | 2 / 1 | 1 / 0 | 4.0 / 4.3 / 5.3 / 6.2 / 6.5 / 7.8 | 4.1 / 4.6 / 5.8 / 6.8 / 7.6 / 6.3 | 0 of 21 / 1 of 20 |
| Open frame (wall2) | 7 / 2 | 5 / 0 | 3.3 / 3.4 / 3.7 / 4.3 / 5.1 / 6.0 | 3.5 / 3.8 / 4.6 / 5.4 / 6.5 / 8.5 | 0 of 47 / 1 of 33 |
| Rake (ripen2) | 0 / 0 | 0 / 0 | 4.0 / 4.9 / 6.0 / 7.0 / 7.8 / 8.0 | 3.9 / 4.6 / 5.3 / 7.0 / 6.9 / 8.3 | 0 of 10 / 0 of 24 |

### Channel, as pitched (+2 a gutter, up to +6), by how the bot throws

| Channel plan | Won with / without | Paired | Balls, with | … without | Late ≤3 |
|---|---|---|---|---|---|
| gutter until full (three gutters a game) | 0 / 8 | 0 / 8 | 3.8 / 4.2 / 4.9 / 8.0 / 8.0 / – | 3.4 / 3.3 / 3.4 / 3.6 / 4.6 / 6.3 | 0 of 4 / 3 of 48 |
| a gutter on ball 1 only | 7 / 8 | 0 / 1 | 2.7 / 2.5 / 3.0 / 3.5 / 4.1 / 5.3 | (same) | 14 of 47 / 3 of 48 |
| gutters on balls 1 and 2 | 5 / 8 | 0 / 3 | 3.4 / 3.3 / 4.3 / 5.0 / 5.5 / 6.6 | (same) | 5 of 42 / 3 of 48 |
| **Josh's Pennant gutter loop** (Pennant, Fuse, Burner; gutter, gutter, one hit) | 1 / 1 | 1 / 1 | 3.9 / 3.8 / 4.5 / 4.8 / 6.1 / **4.8** | 3.8 / 3.6 / 5.1 / 6.2 / 7.4 / 7.2 | **13 of 27** / 1 of 16 |

**Solved loop flagged:** the Pennant loop with a Channel, seed 6, won level 6 in 3, 3 and 3 balls (Pennant, Fuse, Burner, Tall, Channel). The loop's two gutters now bought +4 Mult for the one big ball, undoing the 10 December miss rule. On the same loop:

| Channel cap | Won (of 8) | Balls, L1–L6 | Late ≤3 |
|---|---|---|---|
| +2 a gutter, up to +6 (pitched) | 1 | 3.9 / 3.8 / 4.5 / 4.8 / 6.1 / 4.8 | 13 of 27 |
| +2, up to +2 | 0 | 4.0 / 3.8 / 4.5 / 4.9 / 6.1 / 5.9 | 8 of 23 |
| **+1, up to +3 (built)** | 0 | 4.0 / 4.0 / 5.0 / 5.2 / 6.8 / 6.7 | 4 of 23 |
| no Channel | 1 | 3.8 / 3.6 / 5.1 / 6.2 / 7.4 / 7.2 | 1 of 16 |

The built Channel's own numbers (on the copy of the game as it stands) are in "Channel as built" below.

### Channel as built (+1, up to +3)

| Channel plan | Won with / without | Paired | Balls, with | … without | Late ≤3 |
|---|---|---|---|---|---|
| a gutter on ball 1 only | 6 / 8 | 0 / 2 | 3.4 / 3.2 / 3.7 / 4.4 / 4.7 / 5.6 | 3.4 / 3.3 / 3.4 / 3.6 / 4.6 / 6.3 | 12 of 43 / 3 of 48 |
| gutter until full (three a game) | 0 / 8 | 0 / 8 | 6.6 / 7.5 / 8.0 (lost in level 3 or 4) | (same) | – |
| Josh's Pennant gutter loop | 0 / 1 | 0 / 1 | 4.0 / 4.0 / 5.0 / 5.2 / 6.8 / 6.7 | 3.8 / 3.6 / 5.1 / 6.2 / 7.4 / 7.2 | 4 of 23 / 1 of 16 |

Gutter balls cost more than +1 Mult is worth, except the game's first one (which still grows the board): a Channel now makes the first-ball gutter Josh kept on 29 November a little better (about one ball faster in level 6) and nothing more. In the bots it cost two runs of eight on that plan; Josh, who strikes better, may find it a fair trade or a weak rare. If it is too weak in his hands, +2 a gutter up to +2 is the next step (8 of 23 late games in three balls or fewer on the loop).

## What it says
- **No rare solved the game except the pitched Channel.** No other plan won level 6 in three balls or fewer per game. The Channel's fix is in.
- **The big movers on wins:** Open frame (the Anchor wall 7 of 8 against 2; level 6 in 6 balls, not 8.5), Pocket and Breakaway (4 of 8 against 1 each). All three land late games in 6 to 7 balls, Josh's target range.
- **The big movers on balls:** Legacy (levels 1 to 3 in about 2 balls a game; the plan already won every run without it), Doubles (13 of 44 late games in three balls or fewer, against 2), and Channel thrown as a first-ball gutter. These make a strong plan faster; none of them changes whether it wins. Legacy is the strongest of the set and the one to watch; its cap (4) didn't matter, because its worth is early, when pins come back at 1.
- **Weak in the bots:** Rake (fewer games won with it: it pulls the board back and goes out for the game, and the bots don't plan for it), Forfeit, Re-spot, Deadwood alone (no wins either way: their plans are weak bot plans). Deadwood helps on top of a Breakaway. These need Josh's play more than more bots.
- **Prize fund** is fast early (levels 1–2 in 2–3 balls) and fades: a $25 bank adds +5, which matters less as targets climb.

## Not shown
- Eight runs an arm: a win rate moves in steps of 12 points. The paired counts are the sharper read.
- The bots strike far worse than Josh (`docs/design/difficulty/`), so strike pieces (Re-spot, Pocket's Lane bell, Forfeit's smaller board) read low.
- The bots don't plan the shop around a rare: each starts with it. A rare in the shop is drawn about 1 pin slot in 150 (10% rare, shared by 15 rare pins; tier odds not touched here).
- The `smart` policy sees one ball ahead. It does not value a Rake's reset or a Deadwood's harvest later.
- Commons (Bench, Rookie, Edge, Kickback) were not bot-modelled.
- Nothing tests real touch.

## Files
- Game: `labs/advancing-ten-pin/index.html` (PINS, POWERS, `scoreAdv`, `advance`, `resolve`, `famAfter`, `startV`, `pinMult`, the save).
- Tests: `node tools/rares-test.js` (each rule, and save and load).
- Bots: `tools/mult-balance-bot.js` (plans `lone cross feed crossdw redline gutter short dbl vet action rspot hoard ripen2 wall2 loopch`, `ARM`, `POL=gutter1|gutter2`), `node tools/rares-model-report.js <dir>`.
- Screens: `node tools/rares-shots.js` (PNGs in `/tmp/rareshots`).

To run one rare again: `MBHTML=<copy>/labs/advancing-ten-pin/index.html OUT=out/cross.with.jsonl ARM=with LEN=6 QUIET=1 node tools/mult-balance-bot.js cross 8 1 60 40`, the same with `ARM=without`, then `node tools/rares-model-report.js out`.
