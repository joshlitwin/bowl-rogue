# Backdrop Study

Started 29 November 2026; round two the same day. Lab: [`labs/backdrops/`](../../../labs/backdrops/index.html). Screenshots: `node tools/backdrops-shots.js` (PNGs go to `/tmp/backdrops/shots`, not committed).

The question: can the hall have twelve looks instead of four, with only the backdrop changing? The lane, pins, ball, throw marks and needle in the lab are the game's own drawing code, copied in unchanged.

## Josh's call after round one
"Backdrops are all beautiful, but the ones on the right are far and away better - let's make them all of that big window style?" (the five new ones, against the game's four current looks).

So in round two all twelve slots are one wide scene across the back wall. The game's four current looks are no longer among the twelve; the lab keeps them behind a **Today's** button for comparison.

## The twelve, by slot
Four levels a run, as now. Each level draws one backdrop from its own set of three, so the hall still gets stranger as the run goes on. 12 backdrops, 81 paths. Each has three states, one per game of its level.

| Level | Mood | First | Second | Third |
|---|---|---|---|---|
| 1 | early evening | **The Rec Room** (new) | Sunset Windows | The Lake Mural |
| 2 | night | **After Close** (new) | Neon Rain (changed) | **The Fairground** (new) |
| 3 | strange | **The Computer** (new) | The Deep Tank (changed) | **The Pin Field** (new) |
| 4 | stranger | **Arrival** (new) | The Eclipse | **The View From Orbit** (new) |

The four that carry a current look's name are that look's idea redrawn as a wide scene, over the same lane colours.

What each is, how it is framed, and what changes from game to game:

- **The Rec Room** (a serving hatch): the snack counter behind the lanes. Rental shoes, three house balls, trophies, the TL monogram, a menu board, stools, a jukebox. The lamps go out left then right, as the game's do; in game 3 the MATCH PLAY box lights, as the game's does. The jukebox stays lit and one light runs round its arch.
- **Sunset Windows** (three panes): unchanged from round one.
- **The Lake Mural** (a painted wall): unchanged from round one.
- **After Close** (one sheet of glass, a CLOSED plaque hung in it): the car park. Three cars, then one, then none; three lamps, then two, then one. The roadside BOWL sign loses its L exactly as the game's sign does (dim and catching in game 5, dead in game 6), and its strip goes green in game 6. In game 6 three green lights cross high up and their light crosses the tarmac.
- **Neon Rain** (a wide pane between two narrow side lights): the street in the rain. Heavier rain and fewer lit windows each game; a train on the elevated line; far lightning in game 6.
- **The Fairground** (a brick arch): a big top, a wheel, a coaster. Game 4 lit, the wheel turning and a train on the coaster; game 5 fireworks, one at a time; game 6 shut and dark, the wheel stopped in front of the moon, one stall still lit.
- **The Computer** (a screen in a bezel): it draws a wireframe plain and mountains, and a ball on the plain. Each game the ball is nearer and the range figure lower; from game 8 it is bracketed. In game 9 the picture tears and the tear is violet (the next level's colour), as the game's game-9 hint is.
- **The Deep Tank** (one sheet of tank glass): game 7 a school, strays and one big fish; game 8 they have left and a long shape drifts; game 9 the eye.
- **The Pin Field** (an open wall, fog coming in over the sill): a ploughed plain in yellow fog under a low red sun, with ten pins standing far off. Each game they have advanced: specks on the horizon, then a scattered line with shadows, then two against the opening.
- **Arrival** (a wall of ten small panes): the town. Game 10 a lit cloud and one thin shaft of light; game 11 an underside is through the cloud; game 12 it is the whole sky, three shafts, the town's windows are out.
- **The Eclipse** (the wall torn open): unchanged from round one.
- **The View From Orbit** (one round-cornered port): the world's limb below; then the whole world behind and a moon; then the world as a dot and a banded, ringed planet that is not ours.

## What changed in round one's five
- **Sunset Windows, The Lake Mural, The Eclipse:** nothing.
- **Neon Rain:** the HOTEL sign no longer loses letters (that was After Close's trick) and BAR no longer flickers out. The CAFE blade sign and the 24H box are gone, so one big sign and one small one remain. The three equal panes it shared with Sunset Windows became a wide pane between two side lights.
- **The Deep Tank:** the two posts are gone (one sheet of glass). The fish are drawn fish, 8 to 21 pixels long, where they were 4-pixel specks: a school of seven, strays, one large striped fish. The long shape in game 8 is larger and has a back fin, a paler belly, gill marks and an eye. Game 9 is as it was.

## The lab
- Prev / next (or tap the lane), Game buttons for the three states, **All twelve** for the overview by level.
- **Today's** swaps in the game's current look for that level, to compare; tap again to go back.
- **Pick** marks a backdrop. The overview shows the picks as four lines with a **Copy** button; picks are kept in `localStorage` (`backdrops-picks`).

## What one backdrop costs
- 25 to 46 lines each (2.9 to 5.7 KB) with all three states and the motion: The Pin Field 25, The Computer 27, The View From Orbit 27, Sunset Windows 28, The Lake Mural 28, The Eclipse 29, Arrival 29, After Close 38, Neon Rain 40, The Rec Room 41, The Deep Tank 43, The Fairground 46.
- All twelve: about 400 lines, 48 KB, plus about 20 shared lines (dithered fill, skyline maker, sign glow, window frame, pit mouth, lit-and-dimmed scene, colour mix).
- Each new one took one to five passes of drawing and screenshot (counts under Checked).

## How it plugs into the game
The game already has the right seams (`labs/advancing-ten-pin/index.html`):
- `THEME[level].wall(k)` paints rows 0 to 67 once into the cached background (`buildBg`); `hallPaint` paints each game's step over a copy (`hallBg`); `hallLive` draws what moves; `dispL` / `dispR` say where the two displays sit.
- A backdrop is the same four things in one object: `wall(k,s)`, `live(k,s,t)`, `dispL`, `dispR` (plus an optional `floor` for the neighbouring lanes). The lab's `studyBg` is the whole adapter: the level's own floor, then the backdrop's wall.
- To wire it in: pick four at run start, store them in `run` (so `saveRun` / `loadRun` and `npm run save-test` change), have `hallBg` and `hallLive` ask the backdrop first, and put its name in the cache key. The lane palette, pins and ball still come from the level's theme.
- If all twelve go in, the game's `wall` / `hallPaint` / `hallLive` code for the four current looks' back walls can come out. Their floor steps (neighbouring lanes dimming, the computer's wireframe floor, Arrival's light pools) are separate and were not tried under the new walls: the lab paints every backdrop over the level's plain floor.
- Not done in the lab, needed for the game: each backdrop needs a 5-pixel `strip` for the top-down view; the lights-going-down effect between levels (`drawFx`) was not tried.

## Still weak, or unsure
- **The Computer** is the plainest of the twelve: one colour, line art only. It is clean and it is clearly a screen, but it is not as rich as Sunset Windows or The Lake Mural. Game 9's tear is its best state.
- **Arrival** is the darkest and the hardest to read at arm's length. The town is small silhouettes; the underside in games 11 and 12 is a rim line and dither, not a drawn object. Below Sunset Windows.
- **After Close** is quiet on purpose (an emptying car park), which also makes it the sparsest of the night three; game 6 is mostly dark tarmac and the sign.
- **The Deep Tank's small fish** read as fish in the zoomed sheet but are still only 8 to 10 pixels; the long shape in game 8 is a dark shape on dark water.
- **The Rec Room** uses flat darkening for the unlit parts (one dark colour laid over at 62%), so those pixels are off the game's palette. The Pin Field's far pins are mixed toward the fog colour the same way.
- **Level 4 is three skies** (a town under something, an eclipse, orbit). They differ in colour and subject but all look up or out.
- **Level 3 is two greens and a yellow.** The Computer and The Deep Tank share the phosphor green; The Pin Field is deliberately the odd one.
- **Small signage:** The Rec Room's menu and After Close's CLOSED plaque use the 3×5 font, the thing that made Neon Rain busy. One each.
- **Size:** the backdrop is still 180×52 pixels of a 180×300 canvas.
- **Displays:** in eleven of the twelve the ball and score displays sit in the ceiling beam, 7 or 8 pixels tall, smaller than today's.
- **The Eclipse changes the floor** beside the lane in game 12; **The Pin Field** lets fog run a few pixels down over the pit's top edge.
- **Motion** (wheel, fireworks, coaster train, the screen tear, fish) was watched only as single frames from headless Chrome, not on a phone.
- **Fonts** were not loaded from Google in testing; the page was checked in the fallback fonts.

## Checked
- `node tools/backdrops-shots.js`: all twelve at all three games at 360×600 and 390×700, Today's, the overview with three picks, at both sizes: no page errors; no page scroll; footer on screen; the name inside its box; nothing in the header past the edge; every overview row inside the stage. The script also clicks Today's, Pick (three backdrops), All twelve and Copy, and prints the copied text.
- Every new backdrop was looked at in a 4× sheet of its three games. Redraws after looking: The Computer four (a filled band under the horizon and a ball that read as a face were both removed), Arrival three, After Close, The Fairground, The Pin Field and The View From Orbit one each, The Rec Room none (its first drawing stands). The Deep Tank's fish were redrawn twice.
- `npm test` passes (the lab adds no game code).
- Not checked: real touch input (no automated coverage; the script's clicks are synthetic mouse clicks), a real phone, the clipboard on iOS, the top-down view.
- The copied game code is a snapshot from 29 November 2026; later changes to the game's lane or pins will not show here.
