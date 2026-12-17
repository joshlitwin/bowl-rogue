# Ines (build theorist): Legend, 6 bosses, 17 December

One real run with the whole shop open (`newrun all 5`, 6 bosses) on the frozen page `/tmp/round-diff/index.html`. Nothing tested real touch input: each ball's line was set by value (a perfect drag), READY pressed, and THROW stopped at a timing drawn from Josh's own 191 throws; shop and prize machine through `grown-play.js` taps and drags. Tags: [play], [code], [bot], [reason]. Notes `/tmp/grownplay/Ines/notes.md`; driver `/tmp/grownplay/Ines/drv/ball.js`; bot copy `/tmp/grownplay/Ines/bot/bot.js`.

Since 11 December: a gutter now costs two frames, but a clean miss down an empty column still costs one frame and grows the whole board for free; about 25 of them carried this run. Rake still decides the build.

## Run log (Legend; bosses Mop bucket, Shuffle, Flat rate, Sweep bar, Pin quota, Single count)
| Game | Target | Score | Frames left / short | What did it |
|---|---|---|---|---|
| 1 | 60 | 62 | 3 (a gutter cost 2) | plain aim |
| 2 | 75 | 101 | 4 | Hothouse; a free miss |
| 3 Mop bucket | 90 | 135 | 3 | Rake sent a grown board back: a 100 ball |
| 4 | 130 | 145 | 5 | Foul line; a diagonal through an 18 on the red row into Rake: 72 |
| 5 | 165 | 228 | 5 | Quick growth L2 + Hothouse 1→4→20→64; tripled on the red row: 205 |
| 6 Shuffle | 220 | 239 | 3 | Shuffle moved Foul onto the red row |
| 7 | 310 | 333 | 3 | Prize fund L2, $25 held: Quick capped at 104 |
| 8 | 395 | 475 | 3 | Brake: Rake ×3 220, then 223 |
| 9 Flat rate | 515 | 650 | 2 | early Rake L2, three free misses, Brake: a 456 ball |
| 10 | 665 | 668 | 2 | Forfeit L2 + Rake out: +2 growth steps; a 624 ball |
| 11 | 835 | 902 | 3 | 464 + 346 |
| 12 Sweep bar | 940 | 1,316 | 1 | Encore paired on a Quick: 1,056 in one ball |
| 13 | 1,275 | 1,643 | 3 | Bomb: 1,632 in one ball (Encore +544, Late harvest +544) |
| 14 | 1,470 | 1,503 | 2 | won only because a stray 2-point Quick+Encore fell (+162) |
| 15 Pin quota | 1,665 | 1,969 | 0 | Bomb L2 + Mirror: 1,464 + 496 |
| 16 | 1,975 | 2,471 | 1 | Bomb L3: 1,747 in one ball |
| 17 | 2,275 | 2,078, lost by 197 | 0 | ball 8 drew Josh's −258 ms throw: gutter, two frames lost |

Game 18 would have been Single count for 2,575. Run: 14,918 points, best ball 1,747, 125 balls.

End build: Forfeit L2 (head pin), Rake L2 ×2, Quick growth L2 + Encore ×2, Bomb L3, Mirror, Prize fund L2, Foul line; gear Hothouse, Night shift, Brake, Tip jar.

## Is game 18 reachable on Legend?
Yes, on some boss draws, about a third of the time even then.

The engine: ball 1 knocks Forfeit (and Rake); with both out every pin grows two steps faster. Prize fund L2 with $30 caps plain pins at 80 and Quick L2 at 112. Three or four free misses and one Brake ripen the board; then one ball at frame 7 or later into Bomb L3 fells the board; Encore doubles it, Foul line triples the red row, Late harvest doubles again when it's on. One such ball made 60–90% of each game from game 12.

Bot, end build, all 10 balls, never aiming a ball that knocks nothing down, game 18:
- No boss: 1,575–2,898; 3 of 8 reach 2,575.
- Gutter fine, Bare rack 2/6; Shuffle, Steep toll, Short line 1/6.
- No seed reached 2,575 (best of 6): Sweep bar 2,558, Early close 2,494, Flat rate 2,467, Bolted rack 2,467, Pin quota 2,407, Mop bucket 2,373, One side 2,374, Pickpocket 2,026.
- Walls: Single count 1,136, Low ceiling 1,224, Cold lane 1,899.
The bot never uses Brake and plans one ball ahead, so hand play should do a little better (game 16 by hand: 2,471 by ball 9 against 1,975).

Highest shown: game 12 bot 1,892 (no boss), hand 1,316; game 15 bot 2,982 (no boss), 2,421 vs Pin quota, hand 1,969; game 18 bot 2,994; best single ball 1,976 (bot), 1,747 (hand).

Single count at 18 is out of reach for any build she can see: it removes Foul line, Encore, Bomb's bonus and Late harvest; values cap at 80/112 (96/128 with Prize fund L3 and $40); each pin can ripen and be harvested about twice in 10 balls. Bound near 1,600 [reason]; bot best 1,136.

## Where it stops being fair
Around game 14. Power stopped growing after game 15 (last useful buys Bomb L3 and the second Encore); five later shops and about 15 rerolls offered nothing that raised a limit or the harvest; she ended holding $52 with money over $30 doing nothing for Prize fund L2. Targets keep climbing about 15% a game. From game 14 margins hung on one huge ball or a lucky stray pin; one bad throw from Josh's own timing (a gutter, two frames) decided game 17.

## One change
Keep Single count, Low ceiling and Cold lane out of the last boss slot on Masters and Legend (game 18 bests 1,136, 1,224, 1,899 against 2,575). Expected: game 18 on Legend hard but possible for a full build. Gentler lever: the level-6 step ×2.6 → ×2.3 makes game 18 ask about 2,280.

## Clarity and bugs
- Brake sits where the shop's next-game button was: a quick second tap on the same spot after leaving the shop spends Brake on ball 1 (game 16's ball-1 notes read "Rake + Brake"). Synthetic tap; a finger's double tap is the plausible case.
- Clean misses are still free growth; only gutters cost two frames. Edge misses are the risky ones.
- Dead money late: Prize fund L2 caps at $30, Tip jar at $20; $52 sat unused.
- Prize machine: tapping a special pin offers "Pair · free" (she nearly paired Forfeit onto a Quick); it needs a confirm, so only a hazard.
