# Pin facelift, round 1: samples, reviews and the bot quiz (14 December)

Josh, 13 December: "pins do need a facelift - they are the weak spot in the visual right now". He chose two directions: a classic white pin with
a coloured band and emblem, and pins made of their thing. `assets/pixellab/pin-facelift/TEAM-PROMPT.md` set the round: PixelLab samples,
a picks page, the style artist, three design reviewers, the five-bot quiz, then Josh.

- **Art:** two PixelLab object sheets, 20 generations (`assets/pixellab/pin-facelift/README.md`, "Drawn").
- **Sprites:** `tools/pin-facelift/sprites.py`, one shop size and two lane sizes.
- **Picks page:** `labs/pin-facelift/` (`tools/pin-facelift/build.js`, `mock.js`).
- **Comparison:** `compare.png`.

## The looks
| Look | What it is |
|---|---|
| **White pin, drawn badge** | PixelLab's white pin with a coloured neck band and a drawn emblem (bomb, lantern, goblet, anchor, shield, crown, clover). Runner had none, so it wears its picture. |
| **Made of it, take A** | The first material takes: maple, a pin-shaped iron bomb, a brass lantern, faceted glass, a grey anchor with a rope band, a red sneaker, a steel knight with a red cross, gold with a jewel, and maple with a clover. |
| **Made of it, take B** | The second takes: a tan maple, a round bomb with a lit fuse, a ring-handled lantern, mint glass, a navy anchor, a sneaker with a white sole, and a silver pin with a gold crest. |

Each look comes at three sizes: shop (20x42, drawn 1:1 at the counter), lane 9x18 (today's size) and lane 12x24 (to compare). A fourth look,
**White pin, picture badge** (the pin's own 32 px picture shrunk onto a blank white pin), was dropped after the first reviews. All four reviewers
called it muddy at 10 px, a "pasted decal" in a second drawing hand.

## The reviews (`reports/`)
- **Style artist** (`style-artist.txt`):
  - The samples were 10-14% short; draw them to 42 rows by repeating rows.
  - Glass needs a dark outline.
  - Take B's tan maple reads as a beer bottle.
  - 12x24 crowds the rack at today's spacing (back rows show only their heads), so use it in the Look closer zoom, or everywhere with wider spacing, which is Josh's call.
  - Tags: foil with a darker silver.
- **Pixel craft** (`pixel-craft.txt`):
  - Material (take A with swaps) is the better-crafted direction.
  - At 9x18 a band over a 3x3 emblem reads as a face (Bomb a bandit).
  - Fuses and sparks float at 12x24.
  - 12x24 is clearly the better lane size.
- **Reading at phone size** (`readability.txt`):
  - Material reads best where pins are small.
  - On the lane at 9x18 the white pins collapse to "white pin with a coloured collar", and Plain no longer stands out as plain.
  - Tags: the coloured plate is clearest. Star and gem marks clip names at 360.
- **Fit with the gear, boss, backdrop and cover art** (`fit-reviewer.txt`):
  - Material sits with the house style (warm palette, shine like the jar and the hothouse).
  - The white pins look clinical and flat next to the gear, and their emblems are sticker-thin.
  - The bomb and the navy anchor sink into the dark pit.

**Fixed before the quiz** (what two or more agreed on):
- Dropped the picture-badge look.
- Drew the shop sprites to 42 rows by repeating rows that already match the next, so no emblem smears.
- Moved the 9x18 band to the shoulder with one 2x2 mark (no more faces), and lifted a band in outline colour to grey.
- Dropped one-pixel strays at 12x24.
- Gave glass a dark outline (#2a4a5a).
- Gave dark material pins a lit rim down the left on the lane.
- Name tags: darker steel for uncommon (#e4e8ee to #8e9aa8, ink #1e2630), a lighter red and cream ink on the rare plate, and dropped gem and star.

## The bot quiz (`quiz/`, `reports/<name>.txt`)
`tools/pin-facelift/quiz.js` and `quiz-sheets.py` build nine quizzes:

| Quizzes | What the bots see |
|---|---|
| s0-s2 | The lane at 9x18 |
| s3-s5 | The lane at 12x24 |
| s6-s8 | The counter, names hidden |

Each quiz uses one look (drawn, take A, take B), ten pins in a seeded order, and a key with the nine names. Dana, Rio, Walt, Priya and Kai named every pin. Scored with `tools/pin-looks/score-pins.js <look> quiz reports/*.txt`.

| Look | Lane 9x18 | Lane 12x24 | Counter | Ease (1-5), lane 9 / 12 / counter |
|---|---|---|---|---|
| White pin, drawn badge | **32/50 (64%)** | 50/50 | 50/50 | 1.2 / 3.8 / 4 |
| Made of it, take A | 50/50 | 50/50 | 50/50 | 4 / 4.8 / 5 |
| Made of it, take B | 50/50 | 50/50 | 50/50 | 3 / 4.2 / 5 |

- **White pin at 9x18:**
  - Crown 11/20: taken for Runner, Lantern or Bomb.
  - Lantern 11/15: taken for Crown.
  - Runner 15/20: taken for Lantern.
  - "They're all white pins with a tiny dot", and the browns (Lantern, Crown, Runner) are one colour.
- **Material:**
  - Every pin right.
  - Bomb against Anchor was the slow call in both takes: 10 of take B's Anchor answers were marked as guesses ("two dark pins in the back row").
- **Runner's badge** reads as "meat" or "a steak" to all five, and is named only by elimination.
- **All five would rather have the material pins:**
  - Four pick take A (brighter, colours further apart, Shield's big cross). Priya prefers take B's shelf.
  - All say the bigger lane pins helped.

A caveat on the quiz: nine types with a key at hand is easier than the game's 47. A pin that is the only one of its colour here may share it in the full set.

## Still open for round 2 (once Josh picks)
- Bomb and Anchor need to separate on the lane: a lighter anchor or a different shape (a ring or stock). Every reviewer and bot raised it.
- The Runner and Crown cues: laces that read at lane size, and crown points.
- The 12x24 question: it reads better, but crowds the rack at today's spacing.
- Not tested: real touch, and the Look closer zoom with the new sprites.
