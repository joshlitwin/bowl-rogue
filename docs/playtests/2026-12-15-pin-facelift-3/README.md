# Pin facelift, round 3: the redrawn pins, reviewed and quizzed at 9x18 (15 December)

Josh's picks at 14:13 (33 of 48 kept, Anchor pale steel, lane 9x18, tags steel and gold foil) and 16:39 (11 of the 15 redrawn kept; Tall, Open frame,
Fare and Kickback again) are in `docs/decisions/look-and-art.md`. The fifteen redos (sheets a and b, `../2026-12-15-pin-facelift-2/redos-sheet.png`)
each have one bold colour and one big mark; the four second redos are sheet c (`redos-again-sheet.png`, four ideas each, 10 generations):
Tall green with a cream ladder (c-02), Open frame red with a square window (c-04), Fare turquoise with a gold coin (c-08), Kickback orange with a
bounce-back arrow (c-12). Then, at Josh's word, the same team as round 2: the style artist, three reviewers and the five-bot quiz, all at 9x18.

`contact-sheet.png`: the set the team saw (counter size over the 9x18 lane sprite). `contact-sheet-fixed.png`: after the fixes below.
`shots/`: the picks page (no scroll, no page errors at 390x700 and 360x600). `reports/`: each agent's words.

## The reviews
- The redrawn pins read best on the lane (all four), and the old look-alikes are mostly fixed: Twin/Encore, the brown wood group, Kingpin/Bomb,
  Gutter/Anchor (readability).
- They are a second, flatter family: one fill, pure-black marks, candy colours (hot pink, mint, sky blue, violet) next to 33 pins made of their
  material (style artist, fit). Furnace, Rake, Gutter, Runaway and Kingpin bridge the two.
- New clashes: Fare against Kingpin (teal and gold), Head start against Glass and Anchor (pale blue), Open frame's dark window against Piggy bank's
  slot and Twin's red, Kickback against Pull back (orange). Doubles looks like a pair (readability).
- Pairs at 9x18 are still two colours at best (all four).
- One reviewer only: redraw Kingpin's decanter shape (style artist); give the flat redraws a gloss ramp (fit, style artist both, but as a redraw).

## The bot quiz (`quiz/`, 9x18 only)
| | Lane | Pairs | Counter |
|---|---|---|---|
| Ease (1-5, mean of five) | 3.7 (round 2 at 9x18: 3.4) | 1.8 | 5 |

448 of 450 named right; the two misses were a pair half (Doubles taken for Forfeit). Still named by most bots: Burner is Bomb with one orange
speck (all five), Fading against Landslide (all five), Echo against Mirror (all five), Kickback against Pull back (four), Head start's checks lost
(three), Re-spot a speckled blob (three). Pairs only by colour.

## Fixed after the reviews (code, `tools/pin-facelift/round2.py`: `r3`, `ember`, `ghost`), only where two or more agreed
- The redrawn pins' near-black marks in the outline brown.
- Warmer: Piggy bank dusty raspberry, Quick growth sage, Forfeit's and Doubles' whites ivory.
- Head start a deeper blue; Kingpin a darker teal; Pull back browner.
- Doubles mirrored so its light half is on the lit side.
- Open frame's window filled cream (at 9x18 it is still faint).
- Burner's embers a pixel wider on the lane; Fading thinner.
Not re-quizzed after these.

## Open, for Josh
- Pairs: two colours at best on the lane. A whole pin with a small second mark is what the team keeps proposing.
- Doubles looks like a pair: split top and bottom, or one colour with big pips.
- Echo and Mirror; Re-spot's mark; Slow's spiral lost on the lane (bots).
- Kingpin's decanter shape (style artist).
Nothing is in the game. Nothing here tested real touch.

## Josh's picks (17:32)
14 of the 15 redrawn kept. Open frame again: "Try to avoid holes in pins maybe just make this one some clouds." Sheet d (16 skies with clouds,
10 generations, `clouds-sheet.png`, the last five columns are Pennant, Glass, Anchor, Head start and Edge for comparison); picked d-12, white
clouds on a dusty mauve sky, a colour no other pin has (`open-frame-clouds.png`, next to its nearest colours). Noticed since: Head start's deeper
blue (a round 3 fix) now sits near Pennant.
