# Score pop study (8 December)

Josh, on his iPhone: "I'm still not crazy about the way the score calculation pops. A little bit janky to me." He asked how Balatro and other games make scoring feel good.

Page: `labs/score-pop/` (on the labs page under Waiting on a pick). Shots and checks: `node tools/score-pop-shots.js` (every take on every frame at 390x700 and 360x600; checks nothing scrolls, spills or leaves the stage). `FILM=quick:big node tools/score-pop-shots.js` films one take with CDP screencast.

## What is janky in today's pop (diagnosis)
Filmed in headless Chrome from `labs/advancing-ten-pin/` (read only) with CDP `Page.startScreencast`: the staged big strike from `tools/tally-shots.js` (15 points, five sources, Mult 8), a plain frame (7 × 1), and a real thrown frame (a best-of-80 line with Spark, Huddle, Landslide, Sleeper and Strike chain on the rack: 10 × 7 = 70). Frame numbers are from those films (`f<k>`, ms after the card or the throw).

1. **The card reflows when the total arrives.** It is `width:max-content` and the `= +120` part is `display:none` until the end, so the card grows from 147 to 250 px and re-centres: its left edge, the X and the 15 jump 51 px left (big strike f121 → f122, 2086 → 2102 ms). The plain frame does the same (112 → 179 px at 0.32 s); the real throw at f223 (5.29 s).
2. **The total lands on the Mult digit.** `= +120` enters with the game's bump, which starts at scale 1.4 from its own centre: for three frames the `=` sits on the 8 and `+120` sticks out past the card's right border (f122–f124, 2102–2130 ms). Even at rest the `=` hugs the Mult digit (the Mult column is as wide as its "Mult" label, the digit is narrower).
3. **Every bump snaps.** The bump jumps straight to 1.4× and eases back in 200 ms, with no build; it scales the whole Mult column, so the little "Mult" label jumps down 4 px with each source (f60, f79). The card itself appears at full opacity in one frame. Every step of a chain has the same size and the same 0.34 s, so a five-source frame takes 2.1 s from card to total, and every Mult frame pays it.
4. **The lane pops are small, low and far from the card.** `+1`/`+2` in the 3x5 font at 2× (about 13 CSS px tall), in the stage's Mult colour with a one-pixel edge: orange on the tan Rec Room lane, pink on the night lane's pink trail. Back-row pops rise off the lane into the backdrop strip (f38, 652 ms; real throw f183, 3.8 s); two sources on the same spot (Strike, First frame and gear all pop over the middle of the fallen pins) overlap (f81, f99). On a real throw the pins are at the top of the canvas, about 250 px above the card, so the eye cannot watch the pop and the number it bumps at once.
5. **Two things give the result away early or contradict it.** When the card appears (real throw f151, 3101 ms), the top score bar has already jumped to the new total (10 → 70), 2.1 s before the card's `= +70`. In the same frame Spark's own lane effect pops `x7` (the frame's whole Mult) while the card starts counting from × 1.

Shots: `jank-today-card-frames.png` (the card, big strike, 0.33–2.6 s), `jank-today-lane-pops.png` (the pins, same), `jank-real-throw.png` (real throw, 1.2–5.3 s), `jank-score-bar-jumps.png` (the score bar at 3.04–3.40 s). These were filmed in the Rec Room look (the game's start), not the night stage the study uses.

## The takes
Each plays on the score card study's three frames (Screenshot frame 15 × 8 = 120, Plain frame 7 × 1, Big strike 64 × 9 = 576) over its night-stage stills, with the game's score bar (240 of 900) above the lane. The pins' value pops play first (the roll), then the card at 1.0 s, as in the game.

| Name | What it does |
|---|---|
| **Today's pop** | The game as it is: `tallyHtml`, `tallyPlan`/`tallyTick` timing (0.3 s, then 0.34 s a source), the `ltal` CSS, `drawPop` for every lane pop, the score bar jumping as the card shows, Spark's `x8` effect on the Screenshot frame (its ring and text approximated from the film). |
| **Today's, steadied** | Same beats and timing, jank out: every slot of the card (points, ×, Mult, =, total) is there from the start, so it never changes width; the Mult digit has a fixed width; the bump grows from 1 to 1.22 and back on the digit only (not its label), eased; the card fades and settles in; `=` and the total fade into their slot; lane pops sit on a small dark tag so they read over pins, the pink trail and the backdrop, stay on the lane and step aside when two come from the same spot; no Spark `x8`; the score bar waits for the total, then counts up. |
| **Two counters, then the slam** | Balatro's chips and Mult: a blue Points box counts up with each pin's pop, a pink Mult box with each source, then the boxes slide together (170 ms, ease-in), vanish and the total lands in their place with a white flash on the card's border and a 3 px dip; then the score bar counts up. |
| **Quickening chain** | Each source nudges its pin (its patch of the still lifts and tips for 0.22 s), pops its `+n`, and a pink spark flies from it into the card's Mult digit; the digit bumps as the spark lands. Each beat comes 20% sooner than the last (0.34, 0.27, 0.22, 0.17, 0.15 s) and bumps a little harder (1.16× up to 1.42×). |
| **Payoff sized to the frame** | Three sizes by score: under 40 (plain frame) the card is just a small `+7` that drops into the score bar; up to 300 (Screenshot frame) the steadied count, then the total flies up into the score bar; above 300 (Big strike) the total lands big with a flash, a short shake of the lane and two rings over the pins, then flies into the bar, which flashes. |

End states: `takes-end-390x700.png` (each take, each frame). Motion: `film-quickening-chain.png`, `film-two-counters.png`, `film-payoff-sized-big-strike.png`.

## What I see
- **Steadied** fixes the layout jumps completely; the cost is a card that is as wide as its final sum from the start, so `X 15 × 1` sits left in a box with an empty right third until the total lands.
- **Two counters** is the most Balatro and the easiest to read mid-count (two coloured numbers), but its end card is only `X +120`: the `15 × 8` is gone once it slams.
- **Quickening chain** is the only take that links the lane to the card (the spark), and the shortest on a long chain (about 1.65 s from card to total on five sources, against 2.1 s). The spark is a plain pink square; at a glance it reads as a moving pixel, not a thing.
- **Payoff sized** is the only one that is quiet on a plain frame. The size thresholds (40 and 300) are fixed numbers here; in the game they would want to follow the target.
- Headless Chrome on a loaded two-CPU machine drops screencast frames (gaps up to 0.4 s), so the films show the states, not the smoothness.

## Not tested
Real touch, iOS Safari, motion feel and timing on a real phone, sound (there is none in the game yet). The lane is a still: no pins fall, so pops play over standing pins. The shake and flashes were not seen at full frame rate. Fonts came from local @fontsource files.
