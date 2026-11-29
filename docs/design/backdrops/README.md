# Backdrop Study

Started 29 November 2026. Lab: [`labs/backdrops/`](../../../labs/backdrops/index.html). Screenshots: `node tools/backdrops-shots.js` (PNGs go to `/tmp/backdrops/shots`, not committed).

The question: can the hall have twelve looks instead of four, with only the backdrop changing? The lane, pins, ball, throw marks and needle in the lab are the game's own drawing code, copied in unchanged.

## The slot scheme
Four levels a run, as now. Each level draws one look from its own set of three, so the hall still gets stranger as the run goes on. 12 looks, 81 paths. Each look also has three states, one per game of its level.

| Level | Mood | In the game now | New, drawn | Third slot |
|---|---|---|---|---|
| 1 | early evening | The Rec Room | Sunset Windows | The Lake Mural (new, drawn) |
| 2 | night | After Close | Neon Rain | not drawn |
| 3 | strange | The Computer | The Deep Tank | not drawn |
| 4 | stranger | Arrival | The Eclipse | not drawn |

What changes from game to game:
- **Sunset Windows:** the back wall is glass. The banded sun sinks behind the city, the sky goes from gold to violet, more windows light, stars come out. A red roof light blinks from game 2; a far plane crosses in game 3.
- **The Lake Mural:** a painted lake in flat poster colours under three brass picture lights. One light goes out each game (left, then right), the same order the Rec Room's lamps go out.
- **Neon Rain:** the same windows, a street of signs in the rain. The rain gets heavier and the rooftop HOTEL sign loses a letter each game; CAFE is dark by game 6. A train passes on the elevated line; far lightning in game 6.
- **The Deep Tank:** the back wall is tank glass. Game 7 fish and weed; game 8 the fish have left and one long shape drifts at the back; game 9 an eye at the glass, and its pupil moves.
- **The Eclipse:** roof and back wall gone. A bite out of the sun, then a thin crescent, then totality with a corona. In game 12 the lanes either side are gone too (stars where they were).

## What one backdrop costs
- 28 to 43 lines each (3.2 to 5.1 KB), with all three states and the motion: Sunset Windows 28, The Lake Mural 28, The Eclipse 29, The Deep Tank 40, Neon Rain 43.
- About 12 shared lines on top (dithered fill, skyline maker, sign glow, window frame, pit mouth).
- Seven more at this rate would add roughly 250 lines, 30 KB, to the game file.
- Each took two to four passes of drawing, screenshot, redraw (The Lake Mural two). The first pass was never good enough.

## How it plugs into the game
The game already has the right seams (`labs/advancing-ten-pin/index.html`):
- `THEME[level].wall(k)` paints rows 0 to 67 once into the cached background (`buildBg`); `hallPaint` paints each game's step over a copy (`hallBg`); `hallLive` draws what moves; `dispL` / `dispR` say where the two displays sit.
- A new look is the same four things in one object: `wall(k,s)`, `live(k,s,t)`, `dispL`, `dispR` (plus an optional `floor` for the neighbouring lanes). The lab's `studyBg` is the whole adapter: the level's own floor, then the look's wall.
- To wire it in: pick four looks at run start, store them in `run` (so `saveRun` / `loadRun` and `npm run save-test` change), have `hallBg` and `hallLive` ask the look first, and put the look's name in the cache key. The lane palette, pins and ball still come from the level's theme, so nothing else moves.
- Not done in the lab, needed for the game: each new look needs a 5-pixel `strip` for the top-down view; the lights-going-down effect between levels (`drawFx`) was not tried with new looks.

## Unsure about
- **Size.** The backdrop is 180×52 pixels of a 180×300 canvas, about a sixth of the screen. That is all the room there is unless the camera changes. Whether that is enough change to make runs feel different is the thing to judge on the phone.
- **The Deep Tank in games 7 and 8** is the weakest art here: the fish are specks and the long shape is a plain silhouette. Game 9 carries it.
- **Neon Rain is busy.** The small signs use the 3×5 font; only HOTEL is big. It may read as clutter at arm's length.
- **Sameness.** Sunset Windows and Neon Rain share the three-pane window wall on purpose (the same hall, later). A run that draws both gets continuity but less variety. HOTEL losing letters repeats After Close's sign trick.
- **Displays.** In four of the five new looks the ball and score displays moved up into the ceiling beam and are 7 or 8 pixels tall, smaller than today's.
- **The Eclipse changes the floor** beside the lane in game 12. The lane itself is untouched, but it goes past "backdrop only".
- **The level's lane colours stay.** The Deep Tank sits over The Computer's green lane, The Eclipse over Arrival's violet one. A look cannot bring its own lane.
- **Motion** was only watched in headless Chrome frames, not on a phone.

## Checked
- `node tools/backdrops-shots.js`: every look and game at 360×600, game 3 of each at 390×700, the overview at both sizes; no page errors; nothing scrolls or clips at either size. Screenshots were looked at and the art redrawn: twice or more for Sunset Windows, Neon Rain, The Deep Tank and The Eclipse, once for The Lake Mural.
- The lab's Rec Room canvas against the real game's canvas at 390×700: 2 of 54,000 pixels differ (on the aim ring). The lab canvas is 318×530 CSS pixels there; the game's is 315×526.
- Not checked: real touch input (no automated coverage), a real phone, the top-down view, `npm test` (the lab adds no game code).
- The copied game code is a snapshot from 29 November 2026; later changes to the game's lane or pins will not show here.
