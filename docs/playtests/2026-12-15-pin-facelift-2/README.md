# Pin facelift, round 2: every type made of its thing (15 December)

Josh picked take A for every pin in `labs/pin-ab/` ("I guess I actually prefer A"). Round 2 drew the other 39 types in PixelLab in the same recipe,
reduced them to the counter size and the two lane sizes, made pairs in code, then ran the same team as round 1: the style artist, three design
reviewers (pixel craft, reading at phone size, fit with the game's art) and the five-bot quiz. The picks page is `labs/pin-facelift-2/`.
The PixelLab calls (5 sheets, 50 generations) are logged in `assets/pixellab/pin-facelift/README.md`.

`contact-sheet.png`: every pin at counter size, with its 12x24 and 9x18 lane sprites below (last two: the royal blue and pale steel Anchors).
`shots/`: the picks page at 390x700 (no scroll and no page errors there or at 360x600). `reports/`: what each agent said, as they said it.

## The reviews (first pass)
All four: a big step up from today's code-drawn pins; warm light from the top left, dark outlines, the gear's level of detail, nothing cute.
What two or more agreed on:
- About fifteen pins had lost the pin shape: bottles with corks, sacks, a rock pile, a vine, a rake head, a token (Prize fund, Piggy bank, Charity,
  Fading, Landslide, Quick growth, Rake, Fare, Forfeit, Runaway, Twin, Encore, Bench, Kingpin, Survivor).
- The outline colour drifted from near-black to green; fuse spikes, rope loops, tines and leaves poked out at 12x24; too many colours at 9x18.
- The dark pins (Bomb, Burner, Gutter, Kingpin) sink into the pit; Fading read as Glass.
- Pairs spliced from two outlines looked broken.
- 12x24 reads (three of four; the style artist would keep 9x18 unless the rack spreads out). Anchor: royal blue (two of three; the style artist chose pale steel).

## Fixed before the quiz
- One redraw sheet: those fifteen as pins, "never a bottle, no cork" (sheet v). Forfeit's redraw is a flat white pin with a pole stripe and may want another go.
- In code (`tools/pin-facelift/round2.py`): one outline colour (Glass and Fading keep blue-grey); 12x24 clipped to the plain pin's outline plus a pixel;
  colours capped at 6 (9x18) and 8 (12x24); dark pins lifted, Gutter to slate blue, Burner's embers brighter; Fading partly see-through.
- Pairs (`mock2.js`): cut from one Plain pin outline, the left half from the first type, the right from the second, one outline colour.

## The bot quiz (`quiz/`)
`tools/pin-facelift/quiz2.js` and `quiz2-sheets.py`: s0-s5 the lane at 12x24 (all 47 types over five racks, then ten pairs), s6-s11 the same at 9x18,
s12-s13 the counter with names hidden; keys with all 48 names at each size. Scored with `node tools/pin-looks/score-pins.js r2 quiz reports/{dana,rio,walt,priya,kai}.txt`.

| | 12x24 lane | 9x18 lane | Pairs 12x24 / 9x18 | Counter |
|---|---|---|---|---|
| Ease (1-5, mean of five) | 3.7 | 3.4 | 1.6 / 1.4 | 5 |

795 of 800 named right (99%); the misses were pair halves (Slow taken for Tall, Kickback for Kingpin). Right is not easy, though: every bot marked guesses and
said it read the look-alikes by squinting for a pixel. All five prefer 12x24. Look-alikes they all named: Twin and Encore (the same wine red), the brown wood
group (Kickback, Fare, Pull back, Slow, Kingpin), Kingpin and Bomb, Landslide / Fading / Gutter, Mirror and Echo at 9x18. Pairs: "close to unreadable" at lane size.
The quiz shows each type once per rack, with a key to hand; a real rack is harder.

**Fixed after the quiz:** Encore is plum (its gold rope kept); lane pairs have no seam line (it ate the middle of a 12 px pin; the counter keeps it).

## Open, for Josh
- Which pins to redo (the picks page: tap a pin). Candidates from the team: Forfeit, the brown wood group, Kingpin vs Bomb, the five brightest colours
  (Piggy bank, Head start, Open frame, Edge, Pennant) which the fit review wants toned down.
- Anchor: royal blue (reviews), grey-blue (round 1) or pale steel.
- Lane size: 12x24 (reviews and bots), which crowds the rack at today's spacing.
- Pairs: halves on the lane read as two colours at best. Worth a rethink (a whole pin with a small second mark, say) before they ship.
- Name tags: steel and gold foil or coloured plate (round 1).
Nothing is in the game. Nothing here tested real touch.
