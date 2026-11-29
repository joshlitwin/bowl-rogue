# Backdrop Study

Started 29 November 2026; rounds two and three the same day. Lab: [`labs/backdrops/`](../../../labs/backdrops/index.html). Screenshots: `node tools/backdrops-shots.js` (PNGs go to `/tmp/backdrops/shots`, not committed).

The question: can the hall have twelve looks instead of four, with only the backdrop changing? The lane, pins, ball, throw marks and needle in the lab are the game's own drawing code, copied in unchanged.

## Where it stands
Four levels a run, each drawing one backdrop from its own set of three. Josh has picked ten of the twelve. Two slots are open, with two candidates each; he picks one of each in the lab.

| Level | Mood | Kept | Kept | Third look |
|---|---|---|---|---|
| 1 | early evening | The Rec Room | Sunset Windows | open: **The Streetcar Stop** or **League Night** |
| 2 | night | After Close | Neon Rain | open: **First Snow** or **The Arcade** |
| 3 | strange | The Computer | The Deep Tank | The Pin Field (kept) |
| 4 | stranger | Arrival | The Eclipse | The View From Orbit (kept) |

Dropped in round two: **The Lake Mural** (level 1) and **The Fairground** (level 2). Their code is still in the lab, reachable only from the two small buttons under the overview, to compare.

## Josh's calls
- After round one: "Backdrops are all beautiful, but the ones on the right are far and away better - let's make them all of that big window style?" So every slot is one wide scene across the back wall. The game's four current looks are kept in the lab behind **Today's**.
- After round two: he picked ten on his phone and asked for a third look for level 1 and for level 2. He gave no reason for dropping The Lake Mural and The Fairground.
- A guess at the reason, used to choose round three's subjects (it is a guess): the two dropped are the only two that are not a view the hall could have (a painting; a fairground through an arch), and both are made of many small objects. The four kept in levels 1 and 2 are places a bowling hall contains or looks out on. So all four candidates are such places, drawn with few, large shapes.

## The four candidates (round three)
Each keeps its level's lane colours and has three states, one per game.

**Level 1, early evening**
- **The Streetcar Stop** (one sheet of glass, the front window): the shops across the road, the stop, a cream-and-red streetcar. Game 1 it waits at the stop in the last sun, then pulls out and the next one comes in. Game 2 the street lamps and shop windows are on and one comes in from the right, waits, goes. Game 3 the sky is dark, three of the five shops are shut, and lit streetcars pass without stopping. Teal-to-gold sky and brick, against Sunset Windows' purple and orange.
- **League Night** (one sheet, an interior window): the other hall, thirteen lanes running away to their pin decks under a green masking wall. Game 1 every lane is lit; game 2 the outer six are dark; game 3 two are left. A ball goes down one lit lane at a time and that lane's pins go and come back. No people are drawn.

**Level 2, night**
- **First Snow** (four panes): the side street. A house each side, pines, one street lamp close to the glass with a teal cone of light, a parked car. It snows harder each game: the car is clear, then capped, then a mound; the tyre tracks fill; the house windows go from five lit to three to one; snow climbs the corners of each pane and the sill. The flakes turn yellow in the lamp's cone.
- **The Arcade** (an opening in the wall): six cabinets in the dark. Game 4 all six run; game 5 three; game 6 one, and one that should be off shows green static (the next level's colour, as After Close's sign does). Six different moving pictures on the screens, none of them a game anyone made: points flying out, bars, a road to a sun, diamonds, a moving check, a wave. No words anywhere.

## The ten kept
- **The Rec Room** (a serving hatch): the snack counter behind the lanes. Rental shoes, three house balls, trophies, the TL monogram, a menu board, stools, a jukebox. The lamps go out left then right, as the game's do; in game 3 the MATCH PLAY box lights, as the game's does. The jukebox stays lit and one light runs round its arch.
- **Sunset Windows** (three panes): a banded sun going down behind the city; each game it is lower and more windows are lit.
- **After Close** (one sheet of glass, a CLOSED plaque hung in it): the car park. Three cars, then one, then none; three lamps, then two, then one. The roadside BOWL sign loses its L exactly as the game's sign does, and its strip goes green in game 6. In game 6 three green lights cross high up and their light crosses the tarmac.
- **Neon Rain** (a wide pane between two narrow side lights): the street in the rain. Heavier rain and fewer lit windows each game; a train on the elevated line; far lightning in game 6.
- **The Computer** (a screen in a bezel): it draws a wireframe plain and mountains, and a ball on the plain. Each game the ball is nearer and the range figure lower; from game 8 it is bracketed. In game 9 the picture tears and the tear is violet.
- **The Deep Tank** (one sheet of tank glass): game 7 a school, strays and one big fish; game 8 they have left and a long shape drifts; game 9 the eye.
- **The Pin Field** (an open wall, fog coming in over the sill): a ploughed plain in yellow fog under a low red sun, with ten pins standing far off. Each game they have advanced: specks on the horizon, then a scattered line with shadows, then two against the opening.
- **Arrival** (a wall of ten small panes): the town. Game 10 a lit cloud and one thin shaft of light; game 11 an underside is through the cloud; game 12 it is the whole sky, three shafts, the town's windows are out.
- **The Eclipse** (the wall torn open).
- **The View From Orbit** (one round-cornered port): the world's limb below; then the whole world behind and a moon; then the world as a dot and a banded, ringed planet that is not ours.

## The lab
- Prev / next (or tap the lane) goes through the ten kept and the four candidates in level order; Game buttons for the three states.
- **Pick** shows only on a candidate. One pick per open slot: picking the other candidate in a level replaces it; tapping again clears it. Picks are kept in `localStorage` (`backdrops-picks-3`).
- **Overview** has two pages (the arrows switch): levels 1 and 2, each as its two kept looks and then its two candidates in a dashed outline; levels 3 and 4. The header shows the pick for each open slot, and **Copy** gives the picked and not-picked candidate for each slot, the ten kept and the two dropped.
- **Today's** swaps in the game's current look for that level, to compare; tap again to go back.
- The two **Dropped** buttons under page one of the overview show The Lake Mural and The Fairground; they cannot be picked.

## What one backdrop costs
- 25 to 46 lines each (2.9 to 5.7 KB) with all three states and the motion: The Pin Field 25, The Computer 27, The View From Orbit 27, Sunset Windows 28, League Night 28, The Eclipse 29, Arrival 29, The Arcade 33, After Close 38, First Snow 39, Neon Rain 40, The Rec Room 41, The Streetcar Stop 41, The Deep Tank 43. (The dropped two: The Lake Mural 28, The Fairground 46.)
- The twelve of round two: about 400 lines, 48 KB, plus about 20 shared lines (dithered fill, skyline maker, sign glow, window frame, pit mouth, lit-and-dimmed scene, colour mix).
- Each one took one to five passes of drawing and screenshot (counts under Checked).

## How it plugs into the game
The game already has the right seams (`labs/advancing-ten-pin/index.html`):
- `THEME[level].wall(k)` paints rows 0 to 67 once into the cached background (`buildBg`); `hallPaint` paints each game's step over a copy (`hallBg`); `hallLive` draws what moves; `dispL` / `dispR` say where the two displays sit.
- A backdrop is the same four things in one object: `wall(k,s)`, `live(k,s,t)`, `dispL`, `dispR` (plus an optional `floor` for the neighbouring lanes). The lab's `studyBg` is the whole adapter: the level's own floor, then the backdrop's wall.
- To wire it in: pick four at run start, store them in `run` (so `saveRun` / `loadRun` and `npm run save-test` change), have `hallBg` and `hallLive` ask the backdrop first, and put its name in the cache key. The lane palette, pins and ball still come from the level's theme.
- If twelve go in, the game's `wall` / `hallPaint` / `hallLive` code for the four current looks' back walls can come out. Their floor steps (neighbouring lanes dimming, the computer's wireframe floor, Arrival's light pools) are separate and were not tried under the new walls: the lab paints every backdrop over the level's plain floor.
- Not done in the lab, needed for the game: each backdrop needs a 5-pixel `strip` for the top-down view; the lights-going-down effect between levels (`drawFx`) was not tried.

## Still weak, or unsure
**The candidates**
- **The Streetcar Stop is below Sunset Windows.** The streetcar is a good large shape and game 2 (lamps on, a lit car coming in) is its best state, but the shops are flat blocks of colour with rows of windows, and the sky is only a strip above the roofs. Game 3 with no streetcar in view (most of each 30 seconds) is a dark street with a few lit windows. Redrawn three times; this is as far as it got.
- **League Night repeats what is already on screen**: wooden lanes above a wooden lane, in the same colours. It reads at once and it is clean, but it is the least different in colour from the level's own floor and from The Rec Room's browns; the green wall is the only new colour. Game 3 (two lanes lit in a dark hall) is its best state. The rolling ball is 1 to 5 pixels and was only seen as single frames.
- **First Snow is the prettiest of the four and the nearest to a greeting card.** Nothing in it is cute, but a snowy house with lit windows is a soft subject next to After Close and Neon Rain. The car in game 4 is a dark block. Blue, white and teal: it shares After Close's blues, though the white ground sets it apart.
- **The Arcade is six of the same cabinet** (heights differ by 1 to 3 pixels). It is the densest neon of the four and the only one at the Sunset Windows bar in my judgement; game 6 is mostly dark on purpose. Its third pink-and-cyan look means level 2 would have three neon scenes if it is picked.
- **Motion** in all four (the streetcar's coming and going, the ball, the snow, the screens) was checked as single frames at chosen times in headless Chrome, not watched running and not on a phone.
- None of the four has a `strip` for the top-down view, and none was tried under the game's own floor steps (see above).

**The ten kept** (from round two, unchanged)
- **The Computer** is the plainest: one colour, line art only. Game 9's tear is its best state.
- **Arrival** is the darkest and the hardest to read at arm's length. Below Sunset Windows.
- **After Close** is quiet on purpose, which also makes it sparse; game 6 is mostly dark tarmac and the sign.
- **The Deep Tank's small fish** are still only 8 to 10 pixels; the long shape in game 8 is a dark shape on dark water.
- **The Rec Room** uses flat darkening for the unlit parts, so those pixels are off the game's palette. The Pin Field's far pins, and the dusk in The Streetcar Stop, are mixed the same way.
- **Level 4 is three skies; level 3 is two greens and a yellow.**
- **Small signage:** The Rec Room's menu and After Close's CLOSED plaque use the 3×5 font. None of the four candidates has any lettering.
- **Size:** the backdrop is still 180×52 pixels of a 180×300 canvas. **Displays:** the ball and score displays sit in the ceiling beam, 7 or 8 pixels tall, smaller than today's.
- **The Eclipse changes the floor** beside the lane in game 12; **The Pin Field** lets fog run a few pixels down over the pit's top edge.
- **Fonts** were not loaded from Google in testing; the page was checked in the fallback fonts.

## Checked
- `node tools/backdrops-shots.js` (round three): all fourteen at all three games at 360×600 and 390×700, Today's, both overview pages, both dropped looks: no page errors; no page scroll; footer on screen; the name inside its box; nothing in the header past the edge; every overview row inside the stage. The script also clicks Pick on three candidates (the second pick in level 1 replaces the first, leaving two), checks Pick is hidden on a kept look, clicks the overview arrows, the Dropped buttons and Copy, and prints the copied text.
- Each candidate was looked at in a 4× sheet of its three games and redrawn after looking: The Streetcar Stop three times (the first had seven striped shops and a striped awning across the window, as busy as the two dropped), First Snow three (a bare tree, a transom and two of four houses came out), League Night two, The Arcade two.
- Round two's checks of the ten kept stand; their drawing code was not touched in round three.
- `npm test` was not re-run in round three: the lab adds no game code, and the game file was being edited by someone else at the time.
- Not checked: real touch input (no automated coverage; the script's clicks are synthetic mouse clicks), a real phone, the clipboard on iOS, the top-down view.
- The copied game code is a snapshot from 29 November 2026; later changes to the game's lane or pins will not show here.
