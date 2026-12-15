# Pin facelift, round 1 (14 December 2026)

Josh, 21:30: "pins do need a facelift - they are the weak spot in the visual right now", then "We can put a team on it and work with PixelLab
but the current pins are terrible unfortunately". He chose two directions for the first round and the whole team: the PixelLab session
draws, the style artist puts the pins in the shop and on the lane, design reviewers critique, the new-player bots quiz, then Josh picks.

## The sizes the game draws pins at
- **Shop counter, rack and pin card**: `bigPin(40,…)`, about **18 x 46 art px** (body 40 tall, base ellipse below), shown at 2 screen px each.
- **Lane**: **9 x 18 art px** sprites (drawn at X-4, Y-17), shown at about 2.2 points per pixel on a phone; the Soft pixels zoom magnifies these.
- Pairs (two types on one pin): split left and right down the middle today.
Draw at 2x where it helps (36 x 92) and reduce; the lane size will almost certainly need a reduction plus hand touch-up in code.

## Direction 1: Classic + emblem
Every pin a clean white bowling pin with a proper shine, in the gear and boss art's style. Its type: a coloured neck band (the picture's
main colour) and a small emblem on the belly (the pin's own picture, `assets/pixellab/pins` + redos, shrunk). PixelLab draws only:
1. the plain white pin at shop size, 3 to 4 takes (two red neck stripes like a real pin, top-left light, hard pixel edges);
2. the same pin with an empty neck band and a clear belly area (for the band and emblem), 3 to 4 takes;
3. optionally the emblem treatment for three types (bomb, lantern, anchor) at about 10 x 10, to see if redrawn emblems beat shrunk pictures.

## Direction 2: Material pins, redrawn
Each pin drawn as a bowling pin made of its thing, properly shaded (no blocky patterns): seven samples, 2 takes each, shop size:
plain (white maple), Bomb (black iron, fuse at the top), Lantern (brass frame and glowing glass), Glass (clear glass), Anchor (ship iron with a rope
band), Runner (red canvas with laces, a sneaker sole base), Shield (steel with a crest). Same silhouette for all, so they still read as pins.

## Where to put them
`assets/pixellab/pin-facelift/<classic|material>/raw/<name>.png`, reduced to 16 colours in `reduced/`, a line per call (tool, object id, slots, generations) here.
Keep it to one or two object sheets per direction; Josh's balance was 1,170 before the backdrop steps.

## Then (this session)
A picks page from a copy of Grown pins with the samples in the real shop, rack, card and lane at 390x700 and 360x600; the style artist's placement
pass; three reviewers (pixel craft, reading at phone size, fit with the gear and boss art); a bot quiz naming the samples from the lane and the shop;
then Josh's picks, then the full set (47 types) in the picked direction.

## Drawn (14 December)
Both sheets: `create_1_direction_object`, 48 px canvas, `view: sidescroller`, 16 slots for 10 generations each (20 in all), styled from the
48x48 padded bell (the gear set's 32 px bell centred). Every frame kept (`raw/`), reduced to 16 colours (`reduced/`, `tools/pixellab-reduce.py`).

| Sheet | Object id | Slots | Generations |
|---|---|---|---|
| Classic + emblem | `f6a3731d-e8d1-4539-83a4-283578f5f88c` | 0-3 plain white pin with red neck stripes (`plain-a..d`); 4-7 empty neck band, blank belly (`blank-a..d`); 8-15 band and emblem: bomb, lantern, anchor, shield, clover (`emb-lucky`), heart, goblet (`emb-glass`), crown | 10 |
| Material pins | `1b7f967a-c3f2-4927-9171-4640e7177657` | 0-1 maple; 2-3 bomb (`bomb-a` pin-shaped, `bomb-b` round); 4-5 lantern; 6-7 glass; 8-9 anchor; 10-11 runner; 12-13 shield; 14 gold with a jewel (`crown-a`); 15 maple with a clover band (`lucky-a`) | 10 |

The picks page's sprites: `tools/pin-facelift/sprites.py` writes `sprites/<look>/<type>-<shop|l9|l12>.png` and `sprites.json` for four looks:
**White pin, drawn badge** (`drawn`, the classic sheet's emblems; Runner had none, so it wears the picture badge), **White pin, picture badge**
(`icon`, `blank-a` with a band in the picture's colour and the pin's own picture shrunk to 10 px), **Made of it, take A / take B** (`matA`, `matB`).
Lane sprites at 9x18 (today's size) and 12x24 (to compare) are a reduction plus touch-up in code. The page: `labs/pin-facelift/`
(`tools/pin-facelift/build.js`); its quiz: `tools/pin-facelift/quiz.js` and `quiz-sheets.py`; the round's reports: `docs/playtests/2026-12-14-pin-facelift/`.
