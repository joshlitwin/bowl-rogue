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

## Round 2 (15 December): every type, made of its thing, take A
Josh picked take A for all seven pins compared in `labs/pin-ab/`. Same recipe as round 1's material sheet (`create_1_direction_object`, 48 px,
`view: sidescroller`, the padded bell as style image), each slot "a bowling pin made of <its thing>". Raw frames in `round2/raw/`, reduced to 16 colours in `round2/reduced/`.

| Sheet | Object id | Slots | Generations |
|---|---|---|---|
| s1 | `e0c59ac8-fb92-4ce6-9e56-4e2aa40214c8` | Huddle, Kingpin, Mirror, Twin, Echo, Encore, Charity, Survivor, Runaway, Tall, Veteran, Pennant, Fuse, Burner, Gutter, Target | 10 |
| s2 | `b742b162-9e60-4013-8365-acc2e3c73ba3` | Landslide, Fading, Furnace, Parachute, Prize fund, Forfeit, Doubles, Piggy bank, Re-spot, Relay, Share, Foul line, Open frame, Rake, Bench, Student | 10 |
| s3 | `33237ee3-bb44-4961-b21d-eb3592ce5cae` | Edge, Quick growth, Head start, Slow, Fare, Kickback, Pull back, two more Anchors (royal blue, pale steel), second tries at Runner, Fading, Share, Relay, Landslide, Mirror, Gutter | 10 |
| r (redo) | `9d62505a-e98a-4a72-bf2e-4fec9534263a` | three tries each where the object replaced the pin: Fuse, Fading, Open frame, Kickback, Pull back; a Piggy bank without legs | 10 |
| a, b (Josh's redos) | `beaf44c8-cb43-4450-9e55-9ea4bd9f0141`, `669d37d9-a3ec-4b10-92ed-73040391804d` | two takes each of the fifteen Josh sent back (15 December, 14:13), one bold colour and one big mark to read at 9x18 | 20 |
| c (redos again) | `f0a00b09-e637-4bd7-b813-9f2c5ca57f90` | four ideas each for Tall, Open frame, Fare, Kickback (Josh, 16:39) | 10 |
| d (Open frame as clouds) | `cc98dafb-ddd3-4265-abb7-243424d8af37` | sixteen skies with clouds, no holes (Josh, 17:32) | 10 |
| e (look-alikes) | `2d96635d-41ce-4bc3-8050-2696192bd674` | two or three each for Echo, Burner, Fading, Head start, Doubles, Re-spot, Pull back (round 4 quiz) | 10 |
| f (Head start, again) | `ddde324a-9031-4731-a102-1dd9e4f238f7` | Head start off the blues (Josh, 16 December: redo again): two tries each of coral with white chevrons, magenta with a gold arrow, white with a coral head, aqua with an orange chevron, plum black with pink chevrons, salmon with a star, magenta with a white band, coral with a gold sunburst | 10 |
| v (after the reviews) | `484177fd-1621-4518-bd72-eb240c5c7592` | pins that read as bottles, sacks or piles, redrawn "never a bottle, no cork": Rake, Quick growth, Landslide, Fare, Prize fund, Forfeit, Piggy bank, Charity, Twin, Fading (blue), Survivor, Runaway, Encore, Bench, Kingpin, Fading (smoke) | 10 |

50 generations in all. Which frame each type uses: `tools/pin-facelift/round2.py` (`PICK`). Sprites: `sprites/r2/`, `round2.json`.

## Pin polish (21 December)
One sheet, `10cd4eae-286c-4fd6-9117-6dba6c20ebbd`, 16 frames, 10 generations, made in Josh's Chrome with `material/raw/runner-a.png` as the style image: four each of Edge (blow-up tubes), Rake (raked sand), Quick growth (bamboo), Kickback (spring). `polish/raw/` holds a 22-wide crop read from a screenshot, so colours are a hair off. The four picked frames (00, 05, 09, 15) were put back to the drawings' true colours by `tools/pin-polish/ship.py`, which also restores the outline column 00 lost. Don't rerun `round2.py` and `ship-data.py` over `ship.json` without rerunning it.
