# Break the game: the build tournament (21 December 2026)

Josh: "I prefer the nightly league and break the game for now." Bots only. They aim better than people, so read every number as a ceiling.

**How:** `tools/tournament/`. Stage one played every pin and every piece of gear with and without, 12 whole games each on the same seeds (about 1,600 games). Stage two bred builds under a budget for 12 rounds of 28, in four separate groups (about 4,000 games): two at $70 for game 10, two at $125 for game 16. Every game ran all its frames, so scores show how far past the target a build goes. A third group at each budget was not finished.

## What breaks
| Build | Cost | Average | Target (House) |
|---|---|---|---|
| Lucky 2, Foul line 2, Tall 2 with Bomb 2, Last stand, Rush | $68 | 3,729 | 340 (game 10) |
| Foul line 3 with Survivor, Pennant 3, Piggy bank 2 with Tall, Glass, Edge, two Duckpins (one with Twin), Last stand, Rush, Gutter guard | $125 | 4,528 | 760 (game 16) |
| Foul line 2 with Kingpin, Tall 3, Parachute 2, Huddle 2 and six more, Last stand, Gutter guard | $125 | 3,189 | 760 (game 16) |
| Burner 3 with Forfeit, Foul line with Fuse, Encore, Tall, Turkey, Headliner, Catcher's mitt | $69 | 1,900 | 340 (game 10) |

All four groups ended on Foul line and Tall. At Legend game 18 (2,275, real rules) the first $125 build beat all 16 bosses, 64 of 64. The $68 build won 46 of 64.

**Why:** Last stand holds a pin on the red line one more frame, still growing. Tall lifts the limit from 32 to 128. Foul line then scores the front row at three to five times. Miss or barely score for five frames, then one ball ends the game (4,096 once).

Taking one piece out of the $68 build (3,842 in this set): Last stand 875, Lucky 1,067, Foul line 1,181, Rush 1,721, Tall 1,920, Bomb 2,470. Foul line and Last stand alone score 243, so it takes the set.

## Fixes tried (8 games each, in memory only; nothing is in the game)
| | $68 build | $125 build | Foul line in an ordinary build |
|---|---|---|---|
| Today | 3,842 | 5,086 | 770 |
| Pins waiting on the line stop growing | 1,355 | 3,452 | 770 |
| Foul line counts its best three pins | 1,881 | 5,155 | 770 |
| Foul line pays at most 150, 225, 300 a ball | 1,585 | 2,566 | 731 |
| Waiting pins stop growing, and that cap | 788 | 2,150 | 731 |

**In the game since 21 December** (Josh: "yes, please fix the combination that you found"): the last row of the table. Measured again in the game file: $68 build 788, $125 build 2,150, ordinary Foul line build 731. Legend game 18, four tries at each of the 16 bosses: the $68 build wins 0 of 64 (was 46), the $125 build 17 of 64 (was 64).

**Still far over its target after the fix:** a $70 build with no Last stand, Burner 3 with Forfeit, Tall, Foul line with Fuse, Encore and Headliner, averages 1,529 against 340 at game 10 (8 games). Taking one piece out: Burner 570, Forfeit 676, Foul line 1,000, Tall 1,018, Headliner 1,131. So Burner with Forfeit carries it. Not changed; Josh's call.

## Second round, after the Foul line fix (21 December, 21:15: "Yes let's rein it in. Let me know the top five offenders so we can decide")
Three more groups bred at $70 for game 10 (target 340): one free, one without Burner and Forfeit, one without those and Foul line (`BAN=foul,burner node tools/tournament/evolve.js ...`). About 1,900 games, `evolve-after-foul-fix.jsonl`. Best builds, each taken apart over 6 games (8 for the Burner build):

| Build | Whole | Without the piece that carries it |
|---|---|---|
| Forfeit, Foul line 2, Piggy bank with Edge, Charity, Runner, Rush, Last stand, Light pins | 1,774 | Foul line 673, Forfeit 1,020, Rush 1,109, Last stand 1,277 |
| Burner 3 with Forfeit, Foul line with Fuse, Encore, Tall, Turkey, Spare change, Headliner | 1,529 | Burner 570, Forfeit 676, Foul line 1,000, Tall 1,018 |
| Lantern with Slow, Doubles with Collection plate, Fading, Foul line 2, Gutter guard, Overtime, Last stand | 1,119 | Foul line 376, Last stand 590, Lantern 831, Doubles 882 |
| Glass, Head start, Holdover, Duckpin, Rake, Doubles with Encore, Headliner, Overtime, Night shift | 1,036 | Encore 574, Night shift 795, Overtime 826 |

**Five offenders:** Foul line, Burner with Forfeit, Last stand (beside Foul line), Rush (beside Forfeit or Foul line; alone it hurts), Encore.

Fixes tried in memory, 8 games each (nothing in the game until Josh picks):

| | Burner build | Rush build | Plate build | Encore build | Ordinary rack with Forfeit | with Foul line |
|---|---|---|---|---|---|---|
| Today | 1,577 | 1,740 | 1,126 | 964 | 442 | 517 |
| Burner 3 reaches a wide ring, not every pin | 1,356 | 1,740 | 1,126 | 964 | 442 | 517 |
| Forfeit's step skips the extra growths Burner and Rush give | 1,359 | 1,726 | 1,126 | 964 | 416 | 517 |
| Both of those | 1,206 | 1,726 | 1,126 | 964 | 416 | 517 |
| Foul line stops at 75, 110, 150 | 1,230 | 1,225 | 1,099 | 964 | 442 | 471 |
| Foul line stops at 75, 110, 150, and Forfeit skips extra growths | 1,155 | 1,193 | 1,099 | 964 | 416 | 471 |
| Forfeit lasts three frames | 1,259 | 1,328 | 1,126 | 964 | 349 | 517 |

All three changes together (Burner's reach, Forfeit skipping extra growths, Foul line at 75, 110, 150): Burner build 1,088, Rush build 1,193, plate build 1,099, Encore build 964, ordinary rack with Forfeit 416, with Foul line 471. On a $33 rack with no gear, as in the nightly league (Burner 3 with Forfeit, Encore, Tall): 685 today, 480 with them; four ordinary pins with Encore and Tall score 407.

The same ordinary rack with none of them scores 334. Three frames makes Forfeit worth nothing to an ordinary player. With no offender in the pool the bots still reach about 1,000 at this price, so that is their ceiling, not a broken build.

## Gear on an ordinary rack (four pins, 286 points a game)
Headliner +96%, Hothouse +24%, Gutter guard +16%, Night shift +13%, Light pins +11%, Overtime +9%, Seed bag and Last stand +6%; Rebound and Heavy pins 0; Catcher's mitt −9%; Rush −22%. The errors are 3 to 11 points. Headliner adds about its cap (32) on nearly every ball, so it is huge on a small build and minor on a big one. Josh, the same day: "Keep headliner as it is."

## Pins on the same rack, at level 2
Strongest: Foul line +102%, Spare change +59%, Forfeit +53%, Kingpin and Encore +48%, Pennant +47%, Head start +44%, Rake +41%. No measurable help: Lantern, Kickback, Crown, Wreath, Student, Veteran, Re-spot, Turkey, Target, Split, Duckpin, Parachute. Some of those need a plan the bot doesn't have, or pay over several games, so this is a list to look at, not to cut from.

## Not covered
Brake and Wedges (worked by hand), Tip jar and Punch card (money only), whether a real shop would ever offer these builds, and real aim. The tests on a plain rack are in the data but the bot played them badly, so they are left out here.
