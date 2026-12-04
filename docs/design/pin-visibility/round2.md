# Pin looks, round 2 (3 December 2026, branch `pin-looks-2`)

Round 1 (`README.md`, `labs/pin-patterns/`) tried Caps (a coloured head for each family member) and Marks (a body pattern for each member). Josh's verdict on 3 December: "unfortunately, none of the pins work". He turned down both, and today's pins too.

Round 1 changed colours and patterns but kept one silhouette. Round 2 tries three directions that don't rest on colour. Each one covers all 23 sold types and the plain pin. Nothing in the game changes on this branch.

- **Play it:** `labs/pin-looks-2/`. It isn't linked from the labs page or `README.md` yet.
- **For the picker:** `labs/pin-looks-2/pick-shapes.png`, `pick-suits.png` and `pick-materials.png` show the fifteen family pins, first on the Rec Room wearing three powers, then on After Close bare. The `-all` versions show all 23 types.
- **Measured:** `results2.md`, written by `tools/pin-visibility/audit2.js`. Don't edit it by hand.
- **Contact sheets** (three art pixels to a pixel): `round2-lane.png` (lane sprites on the four floors, bare and with powers), `round2-lane-grey.png` (the same sheet in lightness only) and `round2-big.png` (shop and rack sizes).

## What all three keep
- **The neck holds only powers.** A typed pin has no neck band when it's bare. The plain pin keeps its red band. Power bands sit where the game puts them today: rows 9 to 13 of the lane sprite and the `SLOTZ` slots on big pins. They cross only the body, never a head or top piece. On squat, tall and stove-shaped big pins, the slots sit a little lower so they land on the body.
- **Game style:** light from the upper left, four-step ramps, the floor's outline colour round every pin, `#3b261c` on big pins. No faces. Early drafts had a hollow ring head and a head in a ring, and both looked like an eye, so they were dropped. A pair of round knobs looked like ears at shop size and was dropped too.
- **The lane sprite stays 9×18.** Fill stays in rows 1 to 16, so the outline fits and the value label, drawn just above row 0, stays clear. So the Tall pin can't actually be taller. It's slim with a long neck instead.
- The eight original pins keep today's colours, plus round 1's three moves: Anchor gunmetal (it was too close to the plain pin), Crowd azure (too close to the rule-benders) and Pegged violet (too close to Arrival's plain pin).

## The three directions

### Shapes: every type its own outline
The outline comes from what the pin does. Colour still marks the family: deep teal, lime, indigo, olive and crimson, as in round 1. Inside a family, members also differ in build, so they don't differ only in a 2-pixel top.

| Type | Outline |
|---|---|
| Plain | classic |
| Runner | arrowhead top |
| Anchor | waist and a wide foot |
| Glass | cut-gem head |
| Huddle | squat, no neck |
| Crown | gold crown |
| Crowd | two small heads beside its own |
| Pegged | flat-topped post |
| Kingpin | red cross on top |
| Copy: Mirror / Twin | big round head / two heads on a barrel body |
| Score twice: Echo / Encore / Ringer | a ring round the neck / top hat on a slim body / bell body |
| Rule-benders: Sleeper / Runaway / Tall | nightcap on a barrel body / head leaning off / long neck, slim |
| Run scaling: Veteran / Trophy / Grudge / Pennant | chipped head on a barrel body / gold cup on a bell body / horns / flag on a slim body |
| Sacrifice: Fuse / Burner / Furnace | lit wick on a slim body / flame / stove with a chimney |

### Suits: the head's shape says the family, the body's colour says the member
This works like playing cards. Each family pin's head is a bold symbol, five pixels wide. The body is the colour of that member's neck band today, so what Josh has already learned carries over. The original pins keep a round head.

| Family (head) | White | Black | Gold | Red |
|---|---|---|---|---|
| Copy (ring) | Mirror | Twin | | |
| Score twice (two bars) | | Echo | Encore | Ringer |
| Rule-benders (diamond) | Sleeper | | Tall | Runaway |
| Run scaling (upside-down triangle) | Pennant | Veteran | Trophy | Grudge |
| Sacrifice (block) | Furnace | Burner | Fuse | |

### Materials: what the pin is made of says the family, its build says the member
The materials are chrome (copy), jade (score twice), lapis with gold flecks (rule-benders), walnut with grain (run scaling) and charcoal with embers (sacrifice). There are four builds: classic, slim, squat and bell. The original pins stay painted, with the classic build.

| Family | Classic | Slim | Squat | Bell |
|---|---|---|---|---|
| Copy (chrome) | | Mirror | Twin | |
| Score twice (jade) | Echo | Encore | | Ringer |
| Rule-benders (lapis) | Runaway | Tall | Sleeper | |
| Run scaling (walnut) | Grudge | Pennant | Veteran | Trophy |
| Sacrifice (charcoal) | Burner | Fuse | Furnace | |

## The audit, rerun
`node tools/pin-visibility/audit2.js [--sheets]` draws every type with the game's own code and with the study page's code. It checks the page's "Today" against the game pixel for pixel: 576 of 576 match. Then it measures every pair of types across the lane sprite on four floors and big pins at 16, 21, 29 and 36, bare and wearing one or three powers.

The method changed from round 1 because the pins no longer share an outline:
- **Colour:** each pin is composited on the floor it stands on: the floor beside the back row for lane sprites, the shop's wood for big pins. Every pixel counts where either pin is painted or where their outlines differ, except where both wear the same power's band. The measure is CIEDE2000 under normal vision and protanopia, deuteranopia and tritanopia, with round 1's whole/detail/sep measure and its bands: under 6 the two read as one pin (**same**), 6 to 12 they're apart only side by side (**collide**), 12 to 20 they're apart if you look (**weak**), and 20 and over they're apart at a glance (**clear**).
- **Grey:** the same measure in lightness only. Colour alone failed in round 1, so this is the check that a look holds up without colour.
- **Shape:** outline pixels that differ, on the bare lane sprite and on the 21-pixel big pin. 0 means the same outline, so only paint can tell the two apart.

All 276 pairs, each judged at its weakest view (weaker of bare and wearing powers):

| | Normal vision | Worst colour-blind | Lightness only | Same outline on the lane |
|---|---|---|---|---|
| Today | 17 same, 9 collide, 47 weak, 203 clear | 34 same, 67 collide | 102 same, 99 collide | 276 |
| Shapes | 0 same, 0 collide, 1 weak, 275 clear | 0 same, 0 collide | 0 same, 0 collide | 1 |
| Suits | 0 same, 0 collide, 22 weak, 254 clear | 5 same, 11 collide | 13 same, 29 collide | 52 |
| Materials | 0 same, 0 collide, 32 weak, 244 clear | 5 same, 11 collide | 15 same, 26 collide | 95 |

- **Family siblings,** the 16 pairs that are identical today once a power is on. In **Shapes** every sibling pair is at least 25 in lightness only, with 21 to 51 outline pixels different. In **Suits** they are 26 or more in normal vision, but in lightness only, white against gold is 11 to 12 (Sleeper / Tall, Trophy / Pennant, Fuse / Furnace) and black against red is 8.5 to 9 (Echo / Ringer, Veteran / Grudge). That's because the member is carried by colour alone. In **Materials** they are 15 to 34. Walnut (Trophy / Grudge 15.0) and charcoal (Burner / Furnace 15.4) are the lowest.
- **Suits and Materials leave the original pins as they are today,** so the colour-only pairs among them remain: Plain / Glass on The Computer (4.4 deuteranopia, 2.6 lightness only), Plain / Kingpin (0.9 lightness only), Anchor / Crowd (0.9 lightness only). Most of the "same" and "collide" counts in those two columns are these pairs. Shapes fixes them through the outline. Its weakest pair is Plain / Glass on The Computer at 19.9 (weak).
- **Suits on dark floors:** a black body's head runs into the dark outline. Veteran / Burner and Echo / Veteran are 12.0 and 12.2 on Arrival. Darkening black to pull it away from red (siblings) made this worse: it collided at 10.8. So black sits in the middle.
- **The colour measure flatters outlines.** A silhouette difference counts as pin against floor, which is high contrast even when it's one pixel wide at 1.42 CSS px. Shapes' near-perfect numbers say the pins are never the same picture. They don't say a one-pixel horn can be seen. The cold read below is the check on that.

## A cold, Find-style read
`node tools/pin-visibility/coldread.js <seed>` draws Find boards: the game's ten-pin rack on the lane, ten random types, random powers (zero to three from every power) and a random floor. They're drawn at the smallest phone's real size, a game pixel being 1.42 CSS px at 2 device px. It also draws a key per look. The reader names every pin on each board from the key, and `--score` checks the answers, which sit in a file the reader doesn't open first. There were three boards per look, 30 pins each.

| | Read 1 (first drafts, seed 11) | Read 2 (after the fixes below, seed 23) |
|---|---|---|
| Today | 10/30 | 15/30 |
| Shapes | 18/30 | 28/30 |
| Suits | 23/30 | 27/30 |
| Materials | 20/30 | 19/30 |

- **Read 1 found Shapes' first draft too fine.** Mirror read as Twin, Encore as Ringer, Pennant / Veteran / Grudge got mixed, and Trophy read as Kingpin: tops of one to three pixels turn to mush with powers on. The fix was to give members of a family different builds as well (barrel, slim, bell). Read 1 also mixed Suits' diamond and triangle twice, so the run family got an upside-down triangle. Walnut read as Runner on After Close and jade as The Computer's mint plain pin, so walnut was darkened and jade deepened.
- **Read 2 misses.**
  - Shapes: Veteran read as Grudge, and Kingpin as Runner on The Computer with powers on.
  - Suits: Twin read as Veteran (two black pins, both pointed-looking from far off), a plain pin wearing a power read as Furnace (white), and Burner read as Anchor on Arrival (black against gunmetal).
  - Materials: six of ten wrong on one Arrival board. The builds inside a family (slim, classic, bell) are only one or two pixels apart, and chrome read as Anchor.
- **After read 2,** chrome's contrast was pushed up (against Anchor) and black moved, as above. Neither change has had a read since.
- **Caveats.** The reader was Claude, who drew these pins: not cold the way Josh would be. It's one reader, 30 pins a look, and the boards differ from look to look. Treat these numbers as a direction, not a result. The study page's Find round is the real test.

## What's still weakest
- **Shapes:** it depends on detail the size of a pixel. The olive family (Veteran's chip against Grudge's horns) and warm tops (Kingpin's cross, Runner's arrow, Burner's flame) are where it slips. It's also the most art to build: 24 lane drawings and 24 big-pin drawings. The Crowd's side heads and Twin's two heads are closest to "figure-like" at shop size, so watch them for cute.
- **Suits:** the member is colour alone, so white / gold and black / red siblings are weak in lightness only and for colour-blind players. A black body on a dark floor hides its head. A white family pin wearing powers can be taken for the plain pin. The original pins are unchanged, so today's colour-only pairs among them remain.
- **Materials:** weakest in the read. The builds don't separate siblings at 9×18. Chrome sits near Anchor. Flecks, grain and embers are one-pixel texture, and the embers could read as an effect. The original pins are unchanged, as in Suits.
- **All three:** real touch input is untested. The page's checks use mouse clicks in headless Chrome. Fallen pins weren't drawn; in the game they're the same sprite turned.

## If one is picked
- **Lane sprite:** today every type shares `PIN` (one 9×18 grid) and only the palette changes. Any of the three needs a grid per type: the study page's `LH` heads and `LB` bodies, or `LF` for whole pins. `pinKey` would then lay power bands only over body pixels on rows 9 to 13, as the page's `laneSprite` does. `turned()` (fallen pins) works from whatever sprite it's given.
- **Big pins:** `bigPin` takes a profile per build and a list of primitives for the top, drawn in lane pixels so both sizes match. See the page's `design`, `P_BODY`, `P_FULL` and `BH`.
- **Cost:** Suits is the cheapest (five heads and four ramps). Materials adds a per-pixel colour function (`matLane`, `matBig`). Shapes is the most drawing.
- The save, the rules, the physics and the throw don't change in any of the three.

## Checks
- `node tools/pin-visibility/shots2.js` takes 13 screens at 390×700 and 360×600 (26 shots) with local Fugaz One and Jost, and checks that nothing scrolls, spills or clips. All pass.
- `node tools/pin-visibility/page-test2.js` covers a Find hit and miss (rings, no words), tapping to select, the flag, the pick and the Copy log. All pass. These use mouse clicks; nothing covers real touch input.
- `node tools/pin-visibility/picks2.js` writes the pick images.

## Files
- `labs/pin-looks-2/index.html`: the study page, one file, with Google Fonts as its only external load. It has Today, Shapes, Suits and Materials. The Lane and Top views show all 24 types at the game's size. Card and Rack show the shop and rack-map sizes. There's a close-up with a "Hard to tell" flag, a Find round, Yes / Maybe / No per look with reasons, and Copy log.
- `labs/pin-looks-2/pick-*.png`: the picker's images.
- `tools/pin-visibility/audit2.js`, `coldread.js`, `shots2.js`, `page-test2.js`, `picks2.js`. These reuse `color.js`, `game-render.js` and `game-backdrops.js` from round 1.
- `results2.md`, `round2-lane.png`, `round2-lane-grey.png`, `round2-big.png`.
