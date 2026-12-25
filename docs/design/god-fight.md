# The god under the lanes: build brief (24 December 2026)

Josh, 24 December: "Can you be 100 times more ambitious about this". Then, to the three-act plan: "Yes, and also invest in building an amazing epic and wild cut scene consistent with our design style that starts after you beat the final boss and leads into the crazy god round with insane animation." Lab only (`labs/last-game/`). Nothing goes into the main game until he says.

**The idea.** The red line on every lane is a shut eyelid. Every pin that crossed it went to the god. After the last boss it opens, and it bowls against you with your own lost pins.

**Standing rules (his).** Pixel art. Fonts Fugaz One and Jost. Not cute, not chibi. Minimal text, no colons in player text, plain full sentences. No scrolling. The throw never changes. "I'd rather a bit on the crazy / busy side than a bit on the boring side", but the pins and their numbers must stay readable while he aims. Reduced motion (`still`) gets a calm version. No strobing: never more than three full-screen flashes in any second.

## The fight (game 19, ten frames)
The bar is the god's health. Everything you score hurts it.

1. **It wakes, frames 1 to 3.** The lid is a slit. After frame 2 the red line climbs one row and stays there. A pin that crosses goes black: it stays on the lane, and knocking it down costs you its value. Up to three pins you lost earlier in the run stand there black from the start.
2. **It bowls back, frames 4 to 7.** The eye is half open. After each of your balls a great ball rolls up the lane from the god through a marked strip. What it hits goes back to the start with half its worth. The strip is marked before you throw, so you can knock those pins down first.
3. **You bowl at the eye, frames 8 to 10.** Your standing pins leap into your ball: their worth becomes its power. Only black pins stand between you and the eye, which drifts side to side. A hit on the pupil does the ball's full power, the iris half, the white a quarter. Black pins you knock loose come back to your side and add to the ball that hit them. A gutter ball here costs one frame, not two.

The god can only be finished by a ball that hits the eye.

## Files, one owner each
| File | What | Owner |
|---|---|---|
| `tools/god/eye.js` | the god's eye, `godEye(c,{x,y,r,open,look,hurt,t,lash,n,pins})`. Shared: ask, don't edit | main |
| `tools/god/cut.js` | the cutscene | cutscene |
| `tools/god/scene.js` | the arena behind the pins, the great ball, act changes, hits | arena |
| `tools/god/sound.js` | music and sounds | sound |
| `tools/god/fight.js`, `build.py`, `setup.*` | rules and wiring | main |

Each is plain JS (no modules, no dependencies, ES2020), one top-level `const`, inlined into the page after the game's own script. Work at the canvas's own pixels: whole-number coordinates, no smoothing, no gradients, no blur. Images only as small data URLs. Keep a frame under about 6 ms on a phone: draw what doesn't change once, into its own canvas.

### `GODCUT` (cut.js)
`GODCUT.start(o)`, `GODCUT.LEN` (seconds), `GODCUT.draw(c,t,o)` which paints any moment by itself (so it can be tested and scrubbed; no state carried between frames), `GODCUT.stop()`.
`o={host, rack:[kinds], lost:[kinds], pin:(kind)=>canvas 18x42, art:{name:image}, still, snd, done}`. It makes its own canvas in `host` (a full-screen fixed div), 180 wide and `round(180*H/W)` tall (300 to 390), CSS-scaled with `image-rendering:pixelated`. Everything that matters stays in the middle 180x300. A small Skip button after 1 second. `snd(name,args)` fires sounds by name on its timeline. It ends on the exact picture `GODSC.back` draws for act 1 at actT 0, then calls `done`.

### `GODSC` (scene.js)
`back(c,cm,S)` paints the whole 180x300 picture behind the pins, lane included. `front(c,cm,S)` paints what goes over the pins, called before the aim marks and the needle (rows 278 down are the needle's: leave them alone).
The lane is `cm.proj(x,y)` giving `{X,Y,k}`: lane units, x 74 (left edge) to 286 (right edge), y small at the back. The lane camera is `X=90+(x-180)*212.5/(851-y)`, `Y=-47+96140/(851-y)`; the pit mouth is about Y 68. Pins stand on rows y=50+60k, k 0 to 4, columns x=180+34c, c -3 to 3, about 9x18 px with a number over each.
`S={act, at (seconds in this act), t, open, look, eye:{X,Y,r} or null to use its own place, hurt 0..1, line:{y, flash 0..1}, strip:{c, warn 0..1} or null, bowl:{c,u 0..1} or null, charge 0..1, power, hp 0..1, dead 0..1, still}`.

### `GODSND` (sound.js)
`GODSND.music(level)` 0 off, 1 to 3 by act, layers added at the next bar; `GODSND.cutMusic(on)`; `GODSND.play(name,args)`. Built on the game's own `SND` (its audio context, buses, volume and mute; see `makeSND` in the game). Names: `flicker, seam, tilt, reverse, notebook, split, fall, strata, plunge, drift, hush, open, roar, land, climb, goblack, wind, bowlback, crush, gather, blow` (args.part 1, .5, .25), `miss, freed, wound, die, title`.

## The cutscene, about 45 seconds
1. **The win.** The last alley, cup on the ball return, confetti, crowd in silhouette. The scoreboard flips to 18.
2. **Something's off.** Confetti stops in the air. The neon stutters. Every pin's shadow points at the red line. The line blinks, once.
3. **The pins turn round.** Your rack swivels, one by one, to face the line. Close on it: a seam of light, wet and breathing.
4. **The room goes.** The boards ripple like piano keys. Balls roll uphill. The cup slides and topples. The mechanic drops her notebook, and its pages all show the same red line, year after year, back to a cave drawing.
5. **The lane splits** along the line. You, your ball and your rack go through.
6. **The fall.** Down past the alleys under the alley, one below the other: the seventies hall, a twenties deco alley, an 1870s tavern skittles lane, a monastery's ninepins in a crypt, a stone floor with nine standing stones. Each has the same red line, each a little wider open. Your rack tumbles past with you.
7. **The black water.** You hit it. Silence. Thousands of pins hang in the dark like stars. Some are yours.
8. **They move.** The stars are lashes. One red line runs from edge to edge.
9. **It opens.** Fill the screen. The iris turns like a wheel of lanes, the pupil is a ball with three holes, and it looks at you.
10. **The lane arrives.** A single lane hangs in the void. Your rack slams down on it pin by pin. Title, two beats, "The ancient god". The camera settles into the game's own view, and you can bowl.

## As built, 24 December
- Health 1200 on House, 1700 on Open, 2150 on Legend. The ball at the eye is at least 200, or twice what stood. The pupil is 14 px either side of the middle, the iris 25.
- Overtime's two extra frames go to the second act, so there are always three balls at the eye. A gutter ball never costs one of them.
- Balance bot, 8 fights a rack, 220 ms: Slow growers median 2735, A bit of everything 3211, Line crossers 2047. It plays far better than a person. Sol's and Rio's six fights, all under harder rules, were all lost or stopped, so health is the number to watch when Josh plays.
- Reloads anywhere are covered by `node tools/god/reload-test.js` (Chrome). The rules are in `node tools/god/fight-test.js`.
- PixelLab, 70 generations: seven paintings in `assets/pixellab/god-fight/`.
- Not tested: touch, a real phone, Safari, and the sound by ear.
