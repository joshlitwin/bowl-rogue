# Pins from their icons: readability quiz, 13 December

Josh, 21:09: "Run the pins through a bot round or two to identify the weakest one." The five new players (Dana, Rio, Walt, Priya, Kai) took three quizzes each on `labs/pin-from-icon/` (key once, a ten-spot rack with two pairs, four pairs). Built with `NORENT=1 ONLY=d-from-icon SEED=0|1|2 OUT=… node tools/pin-looks/quiz.js` after exporting the lab's sprites (`GAME=labs/pin-from-icon/index.html DIRID=d-from-icon … node tools/pin-looks/today.js`). Scored per pin by `node tools/pin-looks/score-pins.js d-from-icon <this folder> reports/*.txt` (`scores-per-pin.txt`). Still pictures only; several players enlarged the pictures, so a phone would read worse.

**All: 251 of 300 right (84%).** Ease 2 to 4. 40 of the 47 types came up; Kingpin, Target, Bench, Doubles, Student, Bomb and Foul line didn't appear as answers to score.

## Weakest
| Pin | Right | Taken for |
|---|---|---|
| Fading | 2/10 | Forfeit (4), Glass, not found as a pair half (3) |
| Share | 1/5 | Parachute (3), Doubles |
| Parachute | 3/10 | Huddle (3), Forfeit, not found as a pair half (3) |
| Glass | 3/10 | Fading (5), Forfeit (2) |
| Crown | 2/5 | Doubles, Student, Huddle |
| Lantern | 2/5 | Huddle (2), Twin |
| Rake, Forfeit, Slow | 3/5 | Runner; Fading; Kickback, Bench |

Read instantly, whole or halved: Shield, Charity, Relay, Veteran, Quick growth, Pennant, Re-spot, Runner, Pull back, Twin (its green top), Open frame, Kickback.

## What the players said
- The white family (Fading, Forfeit, Glass, Plain, Parachute) is the weak spot: "white with something pale on the right". Half of a white pin is just white.
- Cream and gold (Huddle, Crown, Lantern, Fare, Student, Share, Head start) blur; greys (Anchor, Landslide) only by tint; browns (Bench, Slow, Kingpin) are "texture soup".
- **Finding the pairs on the rack** is the biggest problem: many single pins are lit on the left and dark on the right, so a left/right pair looks like a single two-tone pin. Three of five missed a pair on at least one rack. They ask for a visible seam.
- What works: one bold picture-like mark (a cross, a heart, stripes, a green top, a navy top).

## Round 2, after the fixes (13 December, night)
Josh, 21:25: "Yes" to marks for the weakest pins and a dark seam down every pair, then the quiz again. Fading got two dark eyes, Glass a clear cyan, Parachute bold red and cream panels, Share big pepperoni, Crown a red jewel band, Lantern a dark cap and bars, Forfeit a wooden pole; every pair a dark seam. Fresh racks (SEED 3 to 5), same rules. `round2/`.

**All: 267 of 300 right (89%), up from 84%.** Every pin fixed read right: Fading 5/5 (was 2/10), Share 5/5 (1/5), Parachute 5/5 (3/10), Crown 5/5 (2/5), Lantern 10/10 (2/5); Glass 3/5 (3/10). The seam made pairs easy to find on the rack.

New weakest, all as the half of a pair: Lucky 5/15 (its green sits on the right, so a left half is blank white: taken for Glass 9 times), Anchor 4/10 (Gutter, Mirror, Landslide: the greys), Shield 4/10 (half a cross reads as Plain's band, 6 times), Bomb 6/10 (its white glint is on the left: taken for Glass), Mirror 3/5. The players' point: a left/right split cuts away any mark that sits off-centre, and the greys need a second colour.

## Round 3, squeezed halves and the greys (13 December, night)
Josh, 21:55: "Yes" to drawing each half of a pair as the whole pin squeezed into half the width, and a second colour for the greys (Anchor blue iron with a rope band, Landslide warm brown stone, Gutter charcoal, Mirror a gilt rim); Lucky also got a green clover band. Four quizzes: three random (SEED 6 to 8) and one aimed at round 2's weakest (`tools/pin-looks/targeted-greys-whites.json`: Lucky, Shield, Bomb, Glass, Forfeit and the greys, as pairs and side by side), so the overall figure (340 of 400, 85%) is not comparable with rounds 1 and 2.

Round 2's weakest all read now: Lucky 10/10 (was 5/15), Shield 15/15 (4/10), Bomb 15/15 (6/10), Anchor 10/10 (4/10), Mirror 15/15 (3/5), Gutter 20/20, Forfeit 9/10; Glass 10/15 (3/5), Landslide 11/15.

New weakest, mostly pins that hadn't come up as pair halves before: Doubles 0/10 (its red pips read as Foul line's red band every time), Runner 0/5 (as a right half: Relay or Survivor), Fading 0/5 (as a right half the squeezed eyes are lost: Edge), Kingpin 2/10 and Bench 6/15 (the browns: Tall, Bench, Kingpin, Landslide), Lantern 6/10 (Head start), Target 10/15 (Huddle). Squeezing also turns Relay's diagonals into squares like Runaway's checks. Every player enlarged the pictures 3 to 8 times to answer; at the size the game draws them they say the back row can't be read.
