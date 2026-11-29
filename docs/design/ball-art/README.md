# Ball art, round two

Sheet: `labs/ball-art/index.html`. Nothing is wired to the game.

Josh on round one: "I'd like them to read more clearly as spherical and try different higher density pixel approaches?" Round one stamped a flat pattern on a disc. Round two paints every ball as a lit sphere and offers three densities.

## How every ball is painted

- One light, upper left. From it: a highlight, a terminator, a core shadow, light bounced back from the lane on the lower edge, and a contact shadow on the lane pushed away from the light.
- The pattern is defined on the ball's surface, not on the screen, so stripes curve, bands narrow toward the edge, and holes, rivets and seeds become ellipses as they turn away. The same definition turns when the ball rolls.
- The outline is the ball's own darkest tone on the lit side and near-black only in shadow, so it is a rim and not a ring. Below 8 pixels of radius there is no room for that and the outline is one dark colour.
- Each colour is a ramp of five flat tones. No gradients, no blur.
- Material is how the ball takes the light: polished resin (small hard glint, full range), matte rubber and raw iron (no glint, narrow range), waxy (dull wider glint), metal (mirrors a bright ceiling, a dark horizon line and the floor), pearl (a broad bloom, no glint), clear plastic (dark shell, light pooled on the far side).

| Ball | Look | Material |
|---|---|---|
| House | Oxblood, three finger holes on the surface | Polished resin |
| Big | Black-green marble, pale veins run round it, larger | Polished resin |
| Small | Ivory, one moulded seam, smaller | Matte rubber |
| Plastic | Clear blue, one white stripe | Clear plastic |
| Reactive | Hot pink and black swirl winding to a pole | Polished resin |
| Drop | Raw iron with a riveted steel strap | Matte iron |
| Rush | Black with yellow chevron bands | Polished resin |
| Brake | Navy and white quarters meeting at a pole | Polished resin |
| Toll | Brass, a coin face each side: square hole, raised rim | Metal |
| Sweep | Violet with lilac ribs fanning from a pole | Pearl |
| Seed | Lime with dark seeds all over | Waxy |

All eleven are drawn, including the five the audit would move to gear.

## The three approaches

![In hand, enlarged: today, then the three approaches](approaches-in-hand.png)

![At the pins, enlarged: today, then the three approaches](approaches-at-the-pins.png)

Columns: today's sprite; Game pixels, shaded sphere; Double density, banded; Triple density, dithered.

1. **Game pixels, shaded sphere.** Same grid as the lane. Flat tone bands; the shading does the work.
2. **Double density, banded.** Two ball pixels per game pixel each way. Flat tone bands.
3. **Triple density, dithered.** Three ball pixels per game pixel each way. A narrow ordered dither where one tone meets the next, and on the shadow's edge.

## What each would cost in the game

Sizes are from `drawBall`: radius 2 to 11 game pixels (10 at the line, 6 mid-lane, 5 at the pins for a standard ball; Big 11/8/6, Small 8/5/4). Shop and hook icons are the radius-9 sprite.

| | Game pixels | Double density | Triple density |
|---|---|---|---|
| Largest sprite | 23 × 23 | 46 × 46 | 69 × 69 |
| Ball pixel on a phone | about 2 CSS px | about 1 CSS px | about 2/3 CSS px |
| Change to drawing | Swap `ballSprite` | Finer grid needed | Finer grid needed |

- **Game pixels:** replace `ballSprite` and the per-ball band in `drawBall`; `bicon` follows for free. Nothing else moves.
- **A finer grid** means the 180 × 300 canvas cannot hold the ball. Two ways:
  - Give the canvas a 360 × 600 (or 540 × 900) backing store and draw everything else through a 2× (or 3×) transform. The existing `px`/`drawImage` calls keep working; anything that reads pixels back (`getImageData` in the backdrop code) needs checking. Fill cost rises 4× or 9×.
  - Or lay a second, denser canvas over the first for the ball alone. Pins standing in front of the ball would then have to be redrawn on that layer to cover it.
- **Triple density lands on whole device pixels only on a 3× screen.** On a 2× screen its pixels come out uneven. The game's canvas is already scaled by a non-whole factor (`fit()` gives about 2.08 at 390 wide), so this is a matter of degree.
- **A denser ball can also move and grow in finer steps** (half or third game pixels). The sheet's rolling view does this. It is smoother, and it is also the ball leaving the lane's grid.
- **The rolling pattern** is the same in all three: repaint the sprite each frame with the roll angle (distance ÷ ball radius) plus hook spin. That is at most 23², 46² or 69² pixels with one pattern lookup each. The sheet's rolling view held 60 frames a second in headless desktop Chrome at triple density; it has not been timed on a phone. If it is too slow, cache frames by angle.
- The Brake ball's "used" state is a grey band today; it would need a greyed ramp.
- The bots draw under jsdom with @napi-rs/canvas. The painter uses `createImageData`/`putImageData`; not checked there.

## Recommendation

**Double density, banded.**

- It is the first density at which every pattern survives at the pins: Big's veins are lines, House's three holes are three holes, Rush's chevrons are chevrons. At game pixels those collapse.
- Flat bands match the pins, which are flat-toned. One ball pixel is one CSS pixel, so it is crisp on every phone.
- Triple density is the best in the hand, but at the pins it adds little over double, its dither is finer than anything else on screen, and it is uneven on 2× phones.
- Game pixels is the safe fallback: a clear step up from today with no change to the canvas.

This was judged from screenshots at a 3× device scale and at 4× enlargement, not on a phone. Whether a denser ball sits comfortably on the lane is the call the Lane and Rolling views are for.

## Tried and dropped

![Game pixels dithered, double dithered, triple banded, quadruple banded](tried-and-dropped.png)

- **Game pixels, dithered** (today's method on the new sphere): the dither is as big as the features. Noise.
- **Double density, dithered:** same problem, milder.
- **Triple density, banded:** clean, but close to double; dithered was kept at triple so the three differ.
- **Quadruple density, banded:** smooth enough that it stops reading as pixel art. (The scratch preview of this one was not pixel-exact.)
- **Pearl flecks** on Sweep: clutter. Pearl is now the bloom alone.
- **A uniform dark outline:** flattens the ball.
- **The game's circle rule** (`r² + .6`): leaves one-pixel nubs at the four compass points. The new sprites use `r + .4`, which is rounder. Drawing only; the physics radius is untouched.

Not tried: real see-through pixels for Plastic; hand-tuned sprites per size.

## The sheet

- **Approach** switch: the three above. **Palette** swatches: the four level lanes.
- **Lane:** the game's own lane with a full rack; the chosen ball at the line, mid-lane and at the pins; today on the left, new on the right.
- **Rolling:** the chosen ball travels from the line to the pins, pattern turning, with a little hook spin.
- **At the pins:** all eleven at pin size and mid-lane size on a piece of the real lane.
- **Shelf:** the shop cradle today and new, and the swap box (in hand, on the hook).
- **Close-up:** tap a ball; today's and all three approaches, enlarged. Tap one to pick it for that ball.
- **Pick approach** and the per-ball picks go to the **Log**, which has Copy.
- The lane art is captured from the game by `tools/balls-art-lanes.js` and embedded, so the page stays one file (about 170 KB). Re-run it if the lane art changes.

Screens: [lane](sheet-lane-double-390x700.png), [at the pins](sheet-pins-double-360x600.png), [shelf](sheet-shelf-triple-360x600.png).

## Checked

- `node tools/balls-shots.js`: 60 pages, 30 at each size (every view in every approach, the other three palettes, eleven close-ups, a frozen rolling frame, the log), 390 × 700 and 360 × 600. No scrolling, nothing clipped or outside the stage, no page errors.
- Looked at the sheets above at real size and enlarged, and iterated three times. Changes after looking: rounder silhouette; stronger bounced light; outline darkened at small sizes where a pale rim broke the shape; Drop's strap and rivets enlarged; Sweep's flecks removed; shelf cells restacked; close-up lane patch drawn at true scale.
- Picks, the log and its survival across a reload were exercised with mouse clicks in headless Chrome.
- **Real touch input was not tested.** Copy was not tested on a phone.

## Still weak

- **Covered up to the outline, is it a ball?** At hand and mid-lane sizes, yes for all eleven in all three approaches. At the pins in Game pixels, Small (9 pixels across) and Drop (dark, narrow range) are borderline: two or three tones.
- **At the pins, Game pixels:** Big's veins are specks; House's holes merge into one notch; Seed's edge seeds merge with the outline; Small's seam is lost, so it is told by size and colour only.
- **At the pins, Double and Triple:** Drop is the weakest (a dark ball with a faint strap and two pale rivets). Small's seam is one thin line.
- **Sweep and Brake** are both light and dark wedges; they differ by wedge count and where the pole sits, plus colour.
- **Plastic** is painted to look clear but is opaque; the lane does not show through.
- **Shadows** vanish on the Computer lane, as today's does.
- Shop icons are shown at 22 CSS pixels from a 19-pixel sprite, as today, so no density lands on whole pixels there.
