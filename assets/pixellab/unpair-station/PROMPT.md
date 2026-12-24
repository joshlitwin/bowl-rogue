# PixelLab prompt for the Unpair station (24 December 2026)

Josh marked the sketches (`labs/unpair-station/`): Maybe to Bench vise, No to Lifting stand, Broken chain and Pry bar. He runs this on pixellab.ai himself. The three other subjects are Claude's, new, and he hasn't seen them drawn.

**Settings:** Pro, create object, 1 direction, 32x32, sidescroller view, transparent background. Style image: `assets/pixellab/gear-set/reduced/brake.png`, the shop's own hand brake, because it is iron and red like the vise. A 32 px sheet was 64 frames for 10 generations last time (gear set, 13 December).

## Bench vise

Pixel art game item for a bowling alley shop, centred, transparent background, 32x32, true pixel art: hard pixel edges, no anti-aliasing, no blur, no dithering. A small cast-iron bench vise on a thick wooden block, seen from the front. Its two jaws grip the purple body of one bowling pin standing upright. The pin's green head has been taken off and floats just above the body, with a clear gap at the neck and a red band on each side of the gap. Bold and chunky, readable at a glance, lit from the top left, one dark brown outline #2a160e all the way round, 8 to 10 flat colours: iron grey, warm wood, purple, green, red. The whole object fits inside the middle 26x24 pixels. No text, no faces, no hands, no bottle shapes.

## Other subjects, in place of the vise and pin sentences

- **Unscrewed pin:** One bowling pin that unscrews at the neck, like a jar lid. The purple body stands upright with a short brass screw thread on top, and the green head sits tilted just above it.
- **Mallet and wedge:** One bowling pin standing on a wooden block, purple body and green head, with a steel wedge driven into its neck from the side and a wooden mallet leaning against the block.
- **Two empty clamps:** A wooden workbench stand with two small iron clamps side by side, a whole green bowling pin held in the left one and a whole purple bowling pin in the right one.

## After
Frames go in `raw/` here, reduced with `python3 tools/archive/pixellab-reduce.py`, then into the shop with `tools/unpair-station/shop-shots.js` (26x26 on the floor row) and onto `labs/unpair-station/` for his picks. Nothing goes into the game before that.
