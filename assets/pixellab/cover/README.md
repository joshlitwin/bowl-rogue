# Cover, three takes (14 December 2026)

Stage 5 of the PixelLab round: three high-fidelity pixel-art pictures for the cover behind the Play button. PixelLab Pro at 192x344 (portrait, 10 generations each, one candidate), the style strip and the brass bell as art-style references. 30 generations; balance 1,554 → 1,524. Words in `prompts.json`. Nothing is on the real cover.

- **The hall after close** (`hall`): down one lit lane to the pins under a Deco glow, the next lanes dim, a red ball on the ball return.
- **Roadside at dusk** (`roadside`): the alley from across its parking lot, a sign tower with a giant pin and neon, warm windows, an old car, the lake.
- **The roll** (`ball`): a red ball rolling away down the boards and arrows to the pins under one spotlight.

How it sits on the cover: today's cover draws its scene in code at 2 screen px a pixel (195x350 at 390x700, 180x300 at 360x600). `node tools/pixellab-cover-shots.js <art> <outPrefix>` opens the real `index.html`, draws the take into that canvas (centred, cropped evenly top and bottom on shorter screens) and draws the page's own neon title over it with the page's own glyph code (`neonWord`, `textMask`), so PixelLab draws no lettering. Play, Tutorial, New run and Labs are the page's own.

`today/` the cover now, `raw/` as returned (30-32 colours), `reduced/` (32 colours, the same), `inplace/` each take on the cover at both sizes. Picks page `labs/pixellab-cover/`: the picture fills the phone; Look hides the controls until the next tap.

At 360x600 the crop takes 22 rows off the top and bottom, so the Play button sits higher on the scene (over the hall's lane end, the roadside's asphalt).
