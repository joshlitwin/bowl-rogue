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

## Gear on an ordinary rack (four pins, 286 points a game)
Headliner +96%, Hothouse +24%, Gutter guard +16%, Night shift +13%, Light pins +11%, Overtime +9%, Seed bag and Last stand +6%; Rebound and Heavy pins 0; Catcher's mitt −9%; Rush −22%. The errors are 3 to 11 points. Headliner adds about its cap (32) on nearly every ball, so it is huge on a small build and minor on a big one. Josh, the same day: "Keep headliner as it is."

## Pins on the same rack, at level 2
Strongest: Foul line +102%, Spare change +59%, Forfeit +53%, Kingpin and Encore +48%, Pennant +47%, Head start +44%, Rake +41%. No measurable help: Lantern, Kickback, Crown, Wreath, Student, Veteran, Re-spot, Turkey, Target, Split, Duckpin, Parachute. Some of those need a plan the bot doesn't have, or pay over several games, so this is a list to look at, not to cut from.

## Not covered
Brake and Wedges (worked by hand), Tip jar and Punch card (money only), whether a real shop would ever offer these builds, and real aim. The tests on a plain rack are in the data but the bot played them badly, so they are left out here.
