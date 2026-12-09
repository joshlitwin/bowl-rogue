# Power rings study (8 December)

Josh, with an iPhone screenshot of the shop counter (dish: Pull back, Spark, Lantern): "the powers look a little too blocky to me".

Page: `labs/power-rings/` (on the labs page under Waiting on a pick). Shots and checks: `node tools/power-rings-shots.js` (every take at 390x700 and 360x600, the hold view, the reason picker and the log). The counter it draws on: `node tools/power-rings-capture.js --page` re-shoots the game's counter and writes it into the page.

## What I found
- The dish ring is `ringArt` (`ringDraw`): a collar 28x27 art pixels (24x20 on the short phone) shown at 2×, a 1-art-pixel `#1d100a` outline round the outside and round the hole, two flat tones (lit near face left of centre, shade elsewhere) and a lighter top row. At 2× the outline is 2 CSS px of near-black on every edge, including the hole, and a round shape shows every stair-step of it; the pins next to it have mostly straight sides, so they hide theirs.
- The rack pins do not use the ring art: `counterPin` draws each power as a flat band across the pin's neck (`bigPin`, rows 12–15, 16–19 and 20–23 of the 18x46 pin), and the pin's card lists its powers as `ringArt` rings. So "the same ring on a rack pin" is a choice each take makes here, not today's game.
- Only four powers have a pattern on their band today (`BANDPAT`: Slow check, Shield stripe, Bomb and Fare dots); the rest are one colour. The study keeps the game's colours and patterns exactly (`bandCol`), so in the dish (Pull back, Spark, Lantern) every ring is solid; the three-power pin (Lantern, Bomb, Slow) shows the dots and the check.
- At 360x600 the counter's "Pull back" name wraps onto two lines (in the game, not only here).

## The takes
Each is drawn into the counter's own dish at the dish slots' real positions and sizes, and onto three rack pins: the headpin with Spark, the Runner with Quick growth and Head start, and a plain pin with Lantern, Bomb and Slow. Under them, a 2× close look at Spark and the three-power pin's top. Hold: today swaps today's rings back in, in the same spots.

| Name | What it does |
|---|---|
| **Today's ring** | The game's shots, untouched (`ringArt` in the dish, `counterPin` bands on the pins). |
| **Fine-grain ring** | Today's ring drawn on a grid twice as fine (one art pixel = 1 CSS px): same size, same outline colour but half as thick, two lit top rows, patterns kept at today's scale. On the pins each power is a ring of the same style round the neck. |
| **Coloured edge, lit rim** | Today's 2× grid, but the outline is a dark shade of the power's own colour (darker brown for Pull back, rust for Spark), the top rim is lit brighter, and a two-pixel glint sits on the near face. |
| **Smaller, finer ring** | The fine-grain ring at about two-thirds the size (38 CSS px wide in the dish against 56), so the dish has room round each ring. |
| **Band on a neck** | Each power sold as the band it becomes: a band wrapped round a short cream pin neck, seen from a little above, the back of the band hidden by the neck; coloured outline. |
| **Rounded ring** (my own) | A hoop shaded across the band (dark lip, light upper face on the lit side, darker lower edge, the inside in shade) on the fine grid, with a coloured outline round the outside only, no line round the hole. |

Shots: `takes-390x700.png` and `takes-360x600.png` (the dish and the rack for each take), `pages-and-sheets.png` (whole pages, the hold view, the reason picker), `today-390x700.png` and `fine-grain-390x700.png`.

## What I see
- The fine grid is the biggest single change: the ring stops looking like stacked blocks at phone size, and the colour reads the same.
- Coloured edge keeps the 2× grid, so the stair-steps stay; it softens the outline's weight but not the blockiness.
- Smaller rings still read as rings and keep their colour; the dish looks emptier.
- Band on a neck says what a power does to a pin, but in the dish it reads as a small cross.
- Rounded ring is the most "object"; at dish size it can read as a cup or bucket.
- On the rack pins every take reads the colour; three rings on one neck fill it from neck to shoulder (as today's bands do).

## Not tested
Real touch, iOS Safari, the look on a 3× iPhone screen (shots are DPR 2; the page draws at the phone's own pixel ratio up to 3), other levels' looks (the shots are the counter in the night look), the ring on the lane sprites and the pin's card, and how a take would look while being dragged. Fonts came from local @fontsource files.
