# Pin visibility check (3 December 2026, branch `pin-visibility`)

Josh: "some pins look identical — we need to run a visibility check that they are all unique and identifiable (we can use patterns in addition to colors)."

Nothing in the game changes on this branch. What is here: an audit of every pin type as the game draws it, two systems that make every type its own, and a study page to judge them on the phone.

- **Play it:** `labs/pin-patterns/` (not linked from the labs page or `README.md` yet; those are shared files this branch leaves alone).
- **Measured results:** `results.md` (written by the audit; do not edit by hand).
- **Contact sheets:** `compare-lane.png` (every type as a lane sprite on the four floors, bare and with powers) and `compare-big.png` (the shop and rack size), today and both systems, three art pixels to a pixel.

## What was checked
- **Types:** all 24 sold in a `?pins=new` run: Plain, the eight originals still sold (Runner, Anchor, Glass, Huddle, Crown, Crowd, Pegged, Kingpin) and the fifteen Pin families pins. Slow, Spark, Shield, Bomb, Rent and Fare are no longer sold and are left out.
- **Sizes, measured in the game:**
  - **Lane:** the lane sprite is 9×18 game pixels in both cameras and on every row: the lane camera's perspective moves pins and spaces them out, but it never shrinks the sprite. A game pixel is 1.75 CSS px at 390×700 and 1.42 at 360×600, so at 360×600 a pin on the lane is 12.8×25.6 CSS px. That is the smallest pin anywhere in the game. Pins on the back row stand 18 game px apart (9 px gaps). Neighbouring rows are staggered, so bodies don't hide behind each other.
  - **Big pins** (`bigPin`) are drawn at art heights: rack map 16 to 21 (360×600) and 22 to 29 (390×700); shop card 21 and 29; Your rack 26 and 36; info strip 24. The audit draws 16, 21, 29 and 36.
- **Floors:** The Rec Room, After Close, The Computer, Arrival (`?looks=lounge,lot,crt,town`). Type colours don't change from floor to floor. The plain pin and every outline do.
- **States:** each pin bare, with one power and with three. **A power replaces the type's neck band** on the lane sprite (`pinKey` repaints rows 10 and 11 as body) and in `bigPin` (the slots take the band's place). So with any power on it, only the body is left to tell the type.
- **Colour vision:** normal, plus protanopia, deuteranopia and tritanopia (Machado 2009, full severity) and lightness only.

## Method
`node tools/pin-visibility/audit.js [--sheets]` opens the game in headless Chrome and draws every type with the game's own code (`game-render.js`). It also draws every system from the study page (`PV.audit`). As a check, the page's "Today" must match the game pixel for pixel: 576 of 576 renders do. For each pair of types, at each view, it compares the pins pixel by pixel in CIEDE2000, after simulating each kind of vision:
- **whole:** the mean difference over the paint (body and bare neck band; the outline isn't counted). This is the pin's overall colour.
- **detail:** the mean over the most different tenth of the paint. A head, a stripe or a neck band counts here.
- **sep** = the larger of whole and half of detail. Bare pins and pins wearing the same power (where only the body differs) are judged separately, and a pair counts at its weakest view.
- **Bands** (judgement calls, set by checking against the contact sheets at game size): **same** under 6 (they read as one pin); **collide** 6 to 12 (apart only side by side); **weak** 12 to 20 (apart if you look); **clear** 20 and over (apart at a glance).
- Also checked: each type's bare neck band against every power's band, and each body against the floor beside the back row.
- These numbers measure colour, not shape. A stripe and a set of dots in the same ink can score "weak" and still be easy to tell apart once learned. The study page's Find round is the check on shape.

## Collisions today, worst first
Of 276 pairs (normal vision, weaker of bare and wearing powers): 17 same, 9 collide, 47 weak, 203 clear. Under the worst colour-blind simulation: 34 same, 67 collide.

1. **Every Pin families pin is identical to its family once it wears a power (16 pairs, difference 0.0).** Mirror / Twin; Echo / Encore / Ringer; Sleeper / Runaway / Tall; Veteran / Trophy / Grudge / Pennant; Fuse / Burner / Furnace. One body colour per family, and the only difference is the neck band, which is where powers go. Even bare it is a two-row band: Sleeper / Tall, Trophy / Pennant and Fuse / Furnace (white against gold band) are "same" bare too (3.5); five more pairs collide bare (7.1 to 7.5).
2. **Plain / Anchor on After Close, wearing powers (6.0).** That floor's plain pin is bluish white, and the Anchor's lane sprite is pale steel. Colour-blind: 3.4.
3. **Runner / the run-scaling family** (orange against bronze): 8.3 with Pennant, Veteran, Trophy and Grudge; colour-blind 3.6.
4. **Glass / Mirror and Twin** (teal against teal): 8.4 to 10.5; colour-blind 4.1.
5. **Crowd / Sleeper** (light blue against navy): 10.1 bare. Crowd / Runaway and Crowd / Tall are weak (12.6).
6. **Kingpin / Grudge** (light body, red band, both): 11.5. **Plain / Kingpin** (both light with a red band): 11.9; in lightness only they are the same pin (0.9).
7. Colour-blind only: **Kingpin / Ringer** (gold against lime, 1.5 deuteranopia), **Plain / Glass** on The Computer (4.4), and most cross-family pairs among teal, lime and bronze.
8. **A type's band reads as a power.** The gold band on Anchor, Crown, Encore, Tall, Trophy and Fuse is 6.2 from Lantern's yellow: a bare Crown looks like a purple pin wearing a Lantern. Cream bands (eight types) are 10.7 from Shield. Black bands (Twin, Echo, Veteran, Burner) are 11.0 from Bomb. The plain pin's pink band on After Close is 10.8 from Fare.
9. **Not a problem:** body against floor. The lowest is Crown on After Close (30.9). Every pin stands out from every floor.

## Proposals
Both systems keep Josh's settled language: **body colour carries the type, bands on the neck carry powers**. They make three changes together:
- **The neck holds only powers.** A bare typed pin has no neck band. The plain pin keeps its red one, as the one pin with no type. This also ends item 8.
- **Family pins get a mark** that sits off the neck, so it shows with powers on. Original pins stay solid, so a marked pin is a Pin families pin.
- **Colours moved apart where they collided:** copy family deep teal (was teal, beside Glass), rule-benders indigo (was navy, beside Crowd), run scaling olive (was bronze, beside Runner and Kingpin), sacrifice crimson (was ember, beside Runner). Score twice stays lime. Anchor goes gunmetal (was pale steel, beside Plain); Crowd goes azure; Pegged goes violet (was lavender, beside Arrival's plain pin).

### Caps: a coloured head for each member
The neck band moves up to the head, in the same colour as today: white, black, gold or red. The head is never covered by a power, and nothing else in the game colours it.

| Family (body) | White head | Black head | Gold head | Red head |
|---|---|---|---|---|
| Copy (deep teal) | Mirror | Twin | | |
| Score twice (lime) | | Echo | Encore | Ringer |
| Rule-benders (indigo) | Sleeper | | Tall | Runaway |
| Run scaling (olive) | Pennant | Veteran | Trophy | Grudge |
| Sacrifice (crimson) | Furnace | Burner | Fuse | |

Measured: 0 same, 0 collide, 32 weak, 244 clear. Worst pair: Plain / Glass on The Computer with powers (14.2). Family siblings 14.5 at the weakest (white against gold head on the lane sprite). Colour-blind: 8 same, 30 collide, mostly red against black head under protanopia and white against gold under tritanopia. Watch: a black head on the dark floors (After Close, The Computer, Arrival) runs into the dark outline and reads as a dark knob, not a colour.

### Marks: a pattern for each member
Each member gets one body pattern in its family's ink. The four patterns are **head** (the head in ink), **stripe** (two pixels down the middle), **half** (the left half in ink) and **dots** (a pixel grid). None of them is a horizontal band. Where powers sit, the power's band is drawn over the pattern, so a stripe or half shows above and below the bands.

| Family (body, ink) | Head | Stripe | Half | Dots |
|---|---|---|---|---|
| Copy (deep teal, white) | | Twin | Mirror | |
| Score twice (lime, black) | Encore | Ringer | | Echo |
| Rule-benders (indigo, white) | Sleeper | Runaway | Tall | |
| Run scaling (olive, white) | Trophy | Veteran | Pennant | Grudge |
| Sacrifice (crimson, gold) | Fuse | | Furnace | Burner |

Where it could, the pattern picks up the pin's name: Mirror's mirrored halves, Burner's embers, Fuse's lit tip, Runaway's speed stripe, Sleeper's nightcap.

Measured: 0 same, 0 collide, 47 weak, 229 clear. Worst pair: Veteran / Pennant (12.9). Colour-blind: 6 same, 35 collide. Patterns survive colour blindness better than caps, since a stripe is still a stripe, but this colour measure can't see that, so Marks' numbers understate it. The risk is the opposite: at 12.8 CSS px wide on the lane, dots can look like texture, and a half can look like a lit side.

### What neither fixes
- **The plain pin moves with the floor.** It is bluish on After Close, mint on The Computer and lavender on Arrival, so it sits 14 or so from Glass, Crowd or Pegged on those floors. That is weak, not a collision.
- **Colour-blind players.** About a tenth of pairs still collide in some simulation. The fifteen family pins can't all have their own colour at this size. Marks lean on shape, which helps; names (`labs/pin-memory/`) are the backstop.
- **Identifying, not just telling apart.** Telling two pins apart is measured here. Knowing that a lime pin with a black head is an Echo has to be learned, and only Josh's runs will show whether it sticks. The Find round on the study page is a first check.

## The study page
`labs/pin-patterns/`: Today, Caps and Marks.
- **Lane and Top:** all 24 types on the game's own spots, at the game's size for the screen (×1.75 or ×1.42). Each floor's background is copied from the game (`tools/pin-visibility/backdrops.js`).
- **Card:** the shop's wood floor at the card's pin height.
- **Rack:** the rack map's sizes on the floor.
- **Find:** the game's starting rack with random powers. It names one pin, you tap it, and it logs hits, misses and time.
- **Controls:** floor (Rec Room, After Close, Computer, Arrival) and powers on every pin (0, 1 or 3). Tap a pin to see it close up with its code, and flag it "Hard to tell". Yes / Maybe / No per system, with reasons. Copy log.
- **Checks:** `node tools/pin-visibility/shots.js` takes eleven screens at 390×700 and 360×600, with nothing scrolling or spilling. `node tools/pin-visibility/page-test.js` covers Find hit and miss, select, flag, pick and the log, all passing. These use mouse clicks in headless Chrome; nothing covers real touch input.

## If one is picked
In the game this is `PAL` (new family and Anchor/Crowd/Pegged ramps), the lane sprite (`buildTheme` and `pinKey`: no band rows for typed pins, mark pixels from the 9×18 masks in the study page's `markLane`), and `bigPin` (the same surface test as the study page's `markBig`, and no type band when bare). The save, the rules and the throw don't change. The study page's drawing code is the game's, with only those hooks added.

## Files
- `tools/pin-visibility/audit.js`, `color.js` (CIELAB, CIEDE2000, colour-blind simulation), `game-render.js`, `game-backdrops.js`: the audit.
- `tools/pin-visibility/backdrops.js`: copies the floors into the study page.
- `tools/pin-visibility/shots.js`, `page-test.js`: the study page's checks.
- `labs/pin-patterns/index.html`: the study page (one file; Google Fonts is its only external load).
