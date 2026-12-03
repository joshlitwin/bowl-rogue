# Gear art (3 December)

Josh: gear's visuals are "a little janky". Today each piece is an 11-pixel glyph on the shop's paper tag, much smaller and cruder than the pins, powers and balls beside it.

Sheet: `labs/gear-art/` (labs page, Waiting on a pick). Nothing is wired to the game.

## The four looks
- **Today's glyphs**: as now, for comparison.
- **Shaded objects**: each piece drawn as the thing it is in an alley, lit from the upper left like the ball art: Lane bell a brass bell, Strike chain three links, Home rack the wooden triangle with pins in it, Overtime a stopwatch, Last stand a pin on the red line with a shield, Hothouse a sprout under a glass dome, Catch net and Deep net nets with a pin caught (Deep net twice as deep), Harvest bell a wheat sheaf, Rebound an arrow looping back to a pin, Full front three pins on the line, Steady hands a spirit level, Slow breath an hourglass, Strong wrist a ball with its path hooking, Rush two chevrons, Brake a stop sign, Short strike the back row over a strike's X, Seed a sprout, Wedges a pin held by two wedges, Live wood a plank with a lightning bolt, Dead wood a cracked grey plank, Front line two front pins down under two standing, Split pick two pins falling apart.
- **Flat objects**: the same drawings in two tones and an outline.
- **Objects on a league patch**: the shaded object on a round stitched patch in its build's colour (strike red, ripen green, harvest amber, any build navy).

## How they're drawn
Each piece is a few shapes in a unit square, painted into pixels at the size it shows: 18 pixels in the shop and the set (shown at 2x), 32 close up. Each material is a ramp of five flat tones (brass, steel, wood, red, green, pin white, glass, grey, paint yellow, clay, soil, rubber, rope); shading picks a tone, never a blend. The outline is the material's darkest tone where the light falls and near-black in shadow. So the same drawing works in the shop tag, a callout or the prize counter at any size.

## Round 1 picks (Josh, 3 December)
Shaded objects yes; Objects on a league patch maybe; Today's glyphs no; Flat objects no (not my look). Needs another go: Strike chain, Home rack, Hothouse, Harvest bell, Steady hands, Strong wrist, Deep net, Short strike, Live wood, Dead wood, Front line.

## Round 2 (`labs/gear-art-2/`)
The eleven flagged pieces, each as round 1's drawing and two new takes; tap to see one close up and pick it, or None of these; Copy log.
- Strike chain: Two big links; Straight chain. Home rack: Pin at home (a house with a pin in the door); Full triangle from above.
- Hothouse: Greenhouse; Sprout in the warm. Harvest bell: Bell with wheat; One big ear.
- Steady hands: Timing dial (a wide green zone and a needle); Bold level. Strong wrist: Ball and a hooking arrow; Wrist brace.
- Deep net: Net with three pins; Deep net, bold mesh. Short strike: Strike box (a scorecard X under the back row); Rack from above (back row standing, the rest down).
- Live wood / Dead wood, as pairs: Pins clacking / Pins slumped; Living log / Dead log.
- Front line: Front row down from above; Two pins down on the line.

## Round 2 picks (Josh, 3 December)
Strike chain: Two big links. Home rack: Full triangle from above (but "still a bit weak"). None of these for the other nine. Then: "maybe it all should be in the same style as the pins".

## Round 3 (`labs/gear-art-3/`)
Every piece in the pins' look: the pins' light (`PLV`) and four tones at their thresholds, one brown outline (`PIN_OUT`) all round, one art pixel to two screen pixels. Pieces with pins in them use real pins (the game's `PROF` profile and palette; Dead wood's are grey). New drawings for the nine round 2 found none for: Hothouse a glass cloche over a pin; Harvest bell a hand bell with a green ribbon; Steady hands the timing bar with a wide green zone; Strong wrist the ball with a white hooking arrow; Deep net three pins in a deep net; Short strike the back row standing, the rest down; Live wood two pins knocking with a spark; Dead wood two grey pins; Front line the front two down under three standing. Strike chain and Home rack are round 2's picks. Three looks to compare: In the game now, Pins' look on the floor (standing on the shop's wood floor, as the pins are sold), Pins' look on the tag.

## Round 3 picks (Josh, 3 December)
Pins' look on the tag yes; the floor and the game's current art not picked. "Still not great on the gear though… could we try some other approaches."

## Round 4 (`labs/gear-art-4/`)
The same drawings with three new finishes, beside round 3's: **Enamel league pins** (gold rim and lines between colours, bright flat enamel, a shine), **Neon signs** (the outline and the lines between colours as lit tube in the build's colour on a small dark board), **Ink stamps** (one ink per build, paper lines between colours, a little worn; needs paper behind it). Each finish works from the shape map of a drawing, so any drawing can take any finish.

## In the game (3 December, merged)
Shaded objects are the game's gear art everywhere gear shows: the shop's tag (26 pixels), Your rack, the shop and rack strips, callouts and Run over (22), the Brake button (33) and the prize counter (40). `GEARART` in `labs/advancing-ten-pin/index.html` holds the same drawing code and drawings as `labs/gear-art/`; the eleven flagged pieces still use their round-1 drawing until Josh picks in round 2, then their `ART` entries change in both places. Conditions keep their glyphs. Checks in `tools/longer-run-test.js`.
