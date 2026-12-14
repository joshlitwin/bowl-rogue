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
