# Combo search over pairs of new pins (2 December)

Josh asked what crazy combos and exploits the bots had found. Until now they had only played one new pin at a time. This search puts **every pair of the fifteen new pins** on the strike and harvest builds (105 pairs plus each pin doubled, 120 per build). Each pair is compared with the same build holding each pin alone, to find pairs that pay more together than apart.

- **Method:** `model/pairs.js` (kits) and `tools/ideas-bot.js` (the Pieces Lab's bot, `?pins=new`), on a game-4 board with no boss and no condition, targets off, 40 sampled lines a ball, 60 ms timing spread. The pair sits on two neighbouring pins with no powers (harvest 3 and 7 pins' spots, strike 5 and 8), so Echo, Ringer and Tall see each other. Furnace plays with four powers sold, Pennant at level 3 (+2×), and scaling pins start over every 12 games.
- **Screen:** 12 games for each pair, 24 for each pin alone (`model/results-pairs-screen.txt`). **Confirm:** the nine most promising pairs and their parts again at 36 games (`model/results-pairs-confirm.txt`).
- "Together vs apart" means the pair's gain minus the two pins' own gains. Above zero is a combo; at zero they only add.

## What it found
**No pair is a combo.** Nine pairs looked like combos in the screen (up to +272 together vs apart). At 36 games every one fell back to within noise of zero:

| Build | Pair | Mean (base) | Gain | Alone | Together vs apart |
|---|---|---|---|---|---|
| Strike | Encore + Furnace | 722 (353) | +369 | +116, +216 | +37 |
| Strike | Veteran + Veteran | 713 | +360 | +185 each | −10 |
| Strike | Trophy + Grudge | 709 | +356 | +242, +106 | +8 |
| Strike | Twin + Furnace | 656 | +303 | +27, +216 | +60 (the largest; about two standard errors) |
| Strike | Grudge + Grudge | 549 | +196 | +106 each | −16 |
| Strike | Encore + Grudge | 551 | +198 | +116, +106 | −24 |
| Strike | Burner + Furnace | 540 | +187 | +17, +216 | −46 |
| Harvest | Twin + Encore | 619 (418) | +201 | +27, +132 | +42 |
| Harvest | Encore + Veteran | 570 | +152 | +132, +23 | −3 |

**The strike build is the multiplier, not the pairs.** It scores most balls at ×4 to ×6, so any pin that comes back worth more pays several times over. That is why the flat-value pins top every list: Trophy +242, Furnace (four sold) +216, Veteran +185, Encore +116 and Grudge +106 alone. Two of them roughly double the build (353 → about 720). This matches what Josh's runs show: the big balls are strikes on a board of +6 to +8 pins.

**Trophy alone is now at the yardstick.** It came in at +242 here against +175 in round 3, about what a pin with three Head starts gives (+245). Over 36 games the difference is within noise, but Trophy is the one to watch if strike runs start to run away.

## What the bots can't find (and Josh's runs did)
The bots play fixed pins with no powers on the pair. They never aim for a lone pin, a nine-pin strike or a crossing. So the plays that matter most in Josh's runs are outside the model:
- **Kingpin as a paid gutter** (run 13): ball 1 clips the corner Kingpin alone for +9 to +16 with Crowd, so the board doubles at a profit instead of losing a ball to a gutter. Ball 2 then harvests: 132, 400 and 300 in games 5, 10 and 11. This was the opener in 7 of the 12 games.
- **Cheap crossings feed Grudge** (run 13): a 1-point pin crossing on the opening ball costs 1 and adds +1 to every Grudge for the rest of the run. Over the run 11 pins crossed for 38 points in all; one Grudge was at its +8 cap by game 10, the other at +5 by the end.
- **Home rack repeats a strike** (run 13 game 8, as run 4's game 8 on 28 November): after a strike the pins come back to the same spots, so one line struck five times in a row on Strike night (72, 54, 57, 60, 63). It's the one loop with no decision in it.
- **Pennant + Burner + Crown on ball 1** (run 12): a ×6 first ball in games 8 to 12.
- **Fuse, then Encore** (run 12 game 11): a gutter let the Fuse cross and double the board; Encore on ball 8 under Late harvest scored 372.

Mirror (copies the 1 pin's powers) and Tall (needs a pin growing past 32) can't show anything without powers on the rack, so their pairs read as zero here. Mirror was offered six times in Josh's runs and never bought.

## Next, if wanted
- A pins-plus-powers search (each new pin with Quick growth, Head start, Lantern or Spark on itself and on the 1 pin), which is where Mirror and Tall would show.
- Teaching the bots the four plays above (a lone-pin opener, a deliberate crossing, a fixed strike line) so Kingpin, Grudge, Fuse and Sleeper are judged on purpose.
- Home rack: today a strike with it hands you the same board again. That is worth a look if Josh wants the loop gone.
