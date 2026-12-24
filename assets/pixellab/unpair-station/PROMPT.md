# PixelLab prompt for the Unpair station (24 December 2026)

Josh marked the sketches (`labs/unpair-station/`): Maybe to Bench vise, No to Lifting stand, Broken chain and Pry bar. He runs this on pixellab.ai himself. The three other subjects are Claude's, new, and he hasn't seen them drawn.

**Settings:** Pro, create object, 1 direction, 32x32, sidescroller view, transparent background. Style image: `assets/pixellab/gear-set/reduced/brake.png`, the shop's own hand brake, because it is iron and red like the vise. A 32 px sheet was 64 frames for 10 generations last time (gear set, 13 December).

## Round 3 (24 December, 16:10): different kinds of picture, more specific

Josh on the hand-drawn saw: "No I still don't like it - we can try once more on PixelLab with a bit of divergence and more specificity". Turned down so far: Lifting stand, Broken chain, Pry bar, the lathe, the bench of three pins, the saw (PixelLab's and the hand-drawn one). Bench vise was a Maybe and PixelLab never drew it.

Settings: 32x32, 1 direction, **sidescroller**. Style images: `ref/pin-32.png` (the game's own shop pin, brought to 32 px, so the shape comes out right) and `gear-set/reduced/brake.png`. If it takes only one, the pin for the nesting pin and the photo, the brake for the wishbone and the vise. The ideas are Claude's.

**Nesting pin**

Pixel art game item, 32x32, flat front view, upright, centred. A wooden nesting doll shaped exactly like a bowling pin, with no face, opened at the waist. The bottom half is a hollow purple cup with a cream rim, standing on the floor. A smaller, whole green bowling pin stands inside it, showing from the waist up. The purple top half, with its round head and two red neck stripes, lies on the floor to the right. Glossy paint, light from the top left, dark brown outline #2a160e, 8 flat colours, transparent background.

**Torn photo**

Pixel art game item, 32x32, flat front view, centred. One old photograph with a thick cream border, torn in two from top to bottom with a jagged white edge. The left half leans left and shows one green bowling pin on a dark brown background. The right half leans right and shows one purple bowling pin on the same background. A clear gap of 3 pixels between the halves. Dark brown outline #2a160e, 8 flat colours, transparent background, no people, no writing.

**Wishbone**

Pixel art game item, 32x32, flat front view, centred. One big cream wishbone, an upside-down V with a round knob at the top, snapped just below the knob so the two arms have come apart. The left arm ends in a green painted tip, the right arm ends in a purple painted tip. Thick chunky arms 4 pixels wide, two small splinters at the break. Light from the top left, dark brown outline #2a160e, 7 flat colours, transparent background, no hands.

**Bench vise, on its own**

Pixel art game item, 32x32, flat side view, centred. One heavy cast-iron bench vise bolted to a short wooden block. Two square jaws at the top stand open with an empty gap between them. A thick screw runs out to the right and ends in a T-shaped steel handle with a red grip. Dark grey iron with light grey edges, light from the top left, dark brown outline #2a160e, 7 flat colours, transparent background. Nothing in the jaws.

If the vise is good, the pin goes in its jaws by hand.

**Came back** (16:47): the nesting pin, `raw/round3-nesting-pin.png`, with the game's pin shape. All cream and green, and 27x30, too big for the case. `tools/unpair-station/nesting.py` trims it to 26x25 and paints it six ways for `labs/unpair-station/`. A green pin inside read as a wine bottle, so none has one.

## Round 2 (24 December, 15:56): shorter, one thing each

Round 1 came back as a lathe and a bench of three pins (`raw/round1-*.png`); Josh: "No big winners here". The prompt asked for a vise, a block, a cut pin and a gap in 32 px, and PixelLab drew neither the vise nor the cut. The export says low top-down view. Tried by hand: the lathe with a two-colour pin cut at the neck, squeezed to the case's 26 px. The pin turned into two blobs, so a machine and a cut pin together don't fit. The pin has to be big and the tool small.

Settings: 32x32, 1 direction, **sidescroller** view, `gear-set/reduced/brake.png` as the style image. Each prompt is one of these, then the shared ending.

- **Saw through the neck:** One big bowling pin standing upright with a green head and a purple body, and a small red-handled hacksaw cutting through its neck.
- **Unscrewed pin:** One big bowling pin in two parts: a purple body standing upright with a brass screw thread on top, and its green head lifted just above it.
- **Two pins in a stand:** Two bowling pins, one green and one purple, standing apart in a low wooden stand.

Ending: Flat side view, bold chunky pixel art item, dark brown outline, transparent background, nothing else in the picture.

**Came back** (16:05): the saw through the neck, one frame, `raw/round2-hacksaw.png`. "It's ok, not great". The idea reads but the pin is an eggplant, leaning, and 27 px wide. Redrawn by hand with a proper pin: `tools/unpair-station/saw.py`.

# Round 1, already run

## Bench vise

Pixel art game item for a bowling alley shop, centred, transparent background, 32x32, true pixel art: hard pixel edges, no anti-aliasing, no blur, no dithering. A small cast-iron bench vise on a thick wooden block, seen from the front. Its two jaws grip the purple body of one bowling pin standing upright. The pin's green head has been taken off and floats just above the body, with a clear gap at the neck and a red band on each side of the gap. Bold and chunky, readable at a glance, lit from the top left, one dark brown outline #2a160e all the way round, 8 to 10 flat colours: iron grey, warm wood, purple, green, red. The whole object fits inside the middle 26x24 pixels. No text, no faces, no hands, no bottle shapes.

## Other subjects, in place of the vise and pin sentences

- **Unscrewed pin:** One bowling pin that unscrews at the neck, like a jar lid. The purple body stands upright with a short brass screw thread on top, and the green head sits tilted just above it.
- **Mallet and wedge:** One bowling pin standing on a wooden block, purple body and green head, with a steel wedge driven into its neck from the side and a wooden mallet leaning against the block.
- **Two empty clamps:** A wooden workbench stand with two small iron clamps side by side, a whole green bowling pin held in the left one and a whole purple bowling pin in the right one.

## After
Frames go in `raw/` here, reduced with `python3 tools/archive/pixellab-reduce.py`, then into the shop with `tools/unpair-station/shop-shots.js` (26x26 on the floor row) and onto `labs/unpair-station/` for his picks. Nothing goes into the game before that.
