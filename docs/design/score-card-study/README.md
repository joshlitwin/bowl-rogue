# Score card study (5 December)

Josh, 19:28, with a screenshot of the card "+90 / 15 points × 6 Mult" over a wrapped list of five sources: "I also wonder if there's a cleaner way to show the mult and points than have each one discretely listed…"

Page: `labs/score-card-study/` (on the labs page under Waiting on a pick). Screens: `node tools/score-card-study-shots.js` (54 shots, 390x700 and 360x600, checks nothing scrolls, spills or leaves the stage).

## The balls
Each treatment plays the same three balls (buttons under the description):
- **Screenshot ball.** Josh's sources: Strike +1, First ball +2, Spark +1, Huddle +1, Target +2. With Mult starting at 1 they add up to **8**, not 6: the screenshot's 6 was the cap (`Cap: Mult 6`), which comes out in the next build. So the page shows 15 × 8 = 120, and says so in the line under the ball buttons. Pin values: 2,1,2,1,2,1,1,2,1,2 = 15.
- **Plain ball.** Six pins down (values 1,1,1,2,1,1 = 7), none of them a Mult source: 7 × 1 = 7. The pins that fall avoid the Target, Spark and Huddle spots, so nothing on that lane would really pay.
- **Big strike.** Three pieces: Strike chain gear +2, a Landslide pin at level 2 (+2), a Sleeper pin (+3). With the strike's +1, Mult 9. Grown pins worth 64: 64 × 9 = 576. Its own lane still with the Landslide and Sleeper pins on it.

Source names are the game's own note names (`Strike chain +2 Mult`, `Landslide +2 Mult`, `Sleeper +3 Mult`).

## The treatments
| Name | What it does | Card at rest | Time to the end state |
|---|---|---|---|
| **Tally on the lane** | The card shows `0 × 1` as the ball lands. Points tick up with each pin's pop; then each Mult source pops in Mult pink where it came from (the strike as `X+1` over the deck, First ball under the ball box at the top left, a pin's bonus over that pin, the gear's icon beside its pop), and the Mult number jumps as each lands. Ends as `15 × 8 = 120`, one line, no list. | 1 line | about 2.8 s (screenshot ball), 2.4 s (big), 0.9 s (plain) |
| **Icons, not words** | Today's `+120 / 15 points × 8 Mult`, then one row of chips: X for the strike, the ball box with 1 for First ball, the orange power band for Spark, the pin's own art for Huddle and Target, the gear's art for Strike chain; each with its `+n`. Chips land one after another. | 2 rows + chips | about 1.4 s |
| **Grouped by kind** | `Strike +3 · Pins and powers +4` under the sum. Tap the card: each group opens to its sources with their icons. "Strike" holds what only pays on a strike (Strike, First ball, Strike chain). | as today's one-line list | 1.15 s |
| **Number only, tap for detail** | `+120` over a small `15 × 8`, nothing else. Tap: one row per source (icon, name, `+n`). | smallest | 1.15 s |
| **Mult as coloured blocks** (my own) | One block per Mult under the sum: an empty block for the 1 you start with, then each source's blocks in its colour (strike cyan, Spark orange, each pin its own material). As a source's blocks fill, that source flashes a ring on the lane in the same colour: no words, no numbers past the sum. | 2 rows + one row of blocks | about 1.6 s |

Tap-for-detail treatments show a small triangle in the card's corner. The other three do nothing on tap.

## What I see in the screens
- **Tally** gives the smallest finished card and is the most Balatro, but it is the only one that asks you to watch the lane to learn the sources; if you look away, the card tells you nothing. It is also the slowest by more than a second, and every ball pays that wait.
- **Icons** fits all five chips on one line at 360 wide. Huddle and Target are told apart mainly by colour; the pin art at chip size is 11 px wide. About six chips fit before the row wraps.
- **Grouped** stays one line closed, but "Pins and powers" is the one long label and the group split says little a player acts on.
- **Number only** is the cleanest card. In the game the card already opens "How a ball scores" when tapped (built 5 December), so if this or Grouped goes in, a tap has to mean one thing: the detail, or the rules.
- **Blocks** read at a glance up to about ten. Past about 14 Mult (a Pennant build reached +5 by game 16) the row needs a second line or a scale. On the plain ball it is one empty block, which reads a little odd.
- Lane pops for Mult read `+2` in the card's Mult pink rather than the game's current `x7`; that is one way to settle the open "lane pops still read x7" item, whichever card is picked.

## How it is built
- One file, no build step. The lane is two stills of the game's own 180x300 canvas (night stage, Hotel backdrop, game 4), captured on 5 December with puppeteer from `labs/advancing-ten-pin/` (read only), with the pins' spots (`CAM.lane.proj`), the pins' art (`bigPin`) and Strike chain's art (`gicon`), all inlined as data URLs. The pins on the lane stand still; the pops play over them.
- The card's CSS is the game's `.toast` (night palette), at the game's spot over the lane (58% of the stage, less 24 px). The page's stage is shorter than the game's (controls take room), so the lane draws a little smaller than in the game while the card keeps its real size.
- Pin-value pops copy the game's `drawPop` (size and colour by value, Spark's pin in Spark orange) and its 3x5 font.
- Results log: Pick, or Not this with a one-tap reason (too busy, too slow, hard to read, not my look); taps that open a card's detail are logged too. Copy gives one line per treatment, then the dated lines. Kept in `localStorage` (`scs-log`, `scs-verdict`, `scs-at`).

## Not tested
Real touch, iOS Safari, timing and feel on a phone, sound. Shots are headless Chrome with the fonts from local @fontsource files.
