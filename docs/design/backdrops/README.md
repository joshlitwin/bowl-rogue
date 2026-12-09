# Backdrop Study

Started 29 November 2026; rounds two, three and four the same day. Lab: [`labs/backdrops/`](../../../labs/backdrops/index.html). Screenshots: `node tools/backdrops-shots.js` (PNGs go to `/tmp/backdrops/shots`, not committed).

The question: can the hall have twelve looks instead of four, with only the backdrop changing? The lane, pins, ball, throw marks and needle in the lab are the game's own drawing code, copied in unchanged.

## In the game (29 November, evening)
All twelve are in the game (`labs/advancing-ten-pin/`): each run draws one backdrop per level from the run's seed (`run.looks`, saved with the run; a run saved before gets them when it opens). The level's floor keeps its own steps under the backdrop. The top-down view squeezes the backdrop's window into its five-pixel strip; the lights-down between levels runs over the wide windows. `?looks=lounge,lot,crt,town` forces four (ids: lounge, sunset, league; lot, rain, machine; crt, tank, field; town, eclipse, orbit). The game's own back-wall code for the old four looks is still there under the backdrops (`hallBg0`) and could come out later. Checks: `node tools/looks-test.js`; pictures: `node tools/looks-shots.js` (every backdrop in its three games at both sizes, contact sheets per level).

**9 December:** the four alley looks Josh picked (`docs/design/alley-looks/`) now sit between the four levels in 6- and 8-level runs, so in those runs each level of the twelve-backdrop sets appears once (one of its three backdrops), not twice. A run saved before keeps two levels a set. `hallIdx` now counts the game within the latest level of a stage, and `?looks=` matches backdrops by set rather than by position.

## Where it stood before the game
Four levels a run, each drawing one backdrop from its own set of three. Josh has picked eleven of the twelve. One slot is open, level 2's third look, with three candidates; he picks one in the lab.

| Level | Mood | Kept | Kept | Third look |
|---|---|---|---|---|
| 1 | early evening | The Rec Room | Sunset Windows | League Night (kept in round three) |
| 2 | night | After Close | Neon Rain | open: **The Machine Room**, **The Late Feature** or **The Storm Line** |
| 3 | strange | The Computer | The Deep Tank | The Pin Field |
| 4 | stranger | Arrival | The Eclipse | The View From Orbit |

Dropped: **The Lake Mural** (level 1) and **The Fairground** (level 2) in round two; **The Streetcar Stop** (level 1), **First Snow** and **The Arcade** (level 2) in round three. Their code is still in the lab, reachable only from the one button under the overview, to compare.

## Josh's calls
- After round one: "Backdrops are all beautiful, but the ones on the right are far and away better - let's make them all of that big window style?" So every slot is one wide scene across the back wall. The game's four current looks are kept in the lab behind **Today's**.
- After round two: he picked ten on his phone and asked for a third look for level 1 and for level 2. He gave no reason for dropping The Lake Mural and The Fairground.
- A guess at the reason, used to choose round three's subjects (it is a guess): the two dropped are the only two that are not a view the hall could have (a painting; a fairground through an arch), and both are made of many small objects. The four kept in levels 1 and 2 are places a bowling hall contains or looks out on. So all four round three candidates were such places, drawn with few, large shapes.
- After round three: League Night kept for level 1. Of level 2's two: "neither of arcade and first snow. Not interesting enough."
- What that changed for round four: the bar is interest, not polish. The scenes he kept each have an idea and a turn, something that happens across the level's three games that you notice and want to see finish (the eye at the tank glass, the pins advancing through fog, totality, the cars leaving and the sign dying). First Snow and The Arcade were settings where little happens. So each round four candidate is written as one sentence, idea and turn, before anything else is said about it.

## The three candidates (round four)
All three are level 2 (night, the house lights down, before the run turns strange), keep level 2's lane colours and have three states, one per game. They were chosen to differ from After Close (dark blue, a car park) and Neon Rain (pink and cyan, a street) and from each other: an interior in amber and red; a white film screen in a black field; a teal sky that goes white.

- **The Machine Room** (the back wall cut away; no glass). *The pinsetter behind the pit: in game 4 it runs under two work lamps, in game 5 it runs hot under one lamp and a red beacon, in game 6 it has stopped and one torch goes over it in the dark.* A yellow pin wheel in the middle with pins riding round in it, a belt bringing pins up from the left, a motor and flywheel on the right, a hazard-striped kick plate along the bottom. Game 5: the wheel turns more than twice as fast, pins back up at the top of the belt and lie on the floor, the motor's vents glow, sparks come off the drive belt and smoke off the motor, and the one lamp left dips now and then. Game 6: the drive belt has come off, more pins are down, the torch wanders and shows whatever it is on; one green light blinks on the control box (level 3's colour, as After Close's sign does).
- **The Late Feature** (one sheet of glass). *The drive-in across the road is showing a film about a horned giant: in game 4 it is far off behind a town, in game 5 it is among the buildings reaching at the camera, in game 6 the screen is blank white, the cars have gone, and its fingers and eyes are over the top of the screen.* The film is invented, grey on grey, with scratches, dust and a flicker; nothing in it is from a film anyone made, and there are no words. A beam runs from the booth to the screen with dust in it. Game 4 the giant sways as it walks; game 5 its eyes move and blink; game 6 its eyes are green, they blink, and one finger lifts at a time.
- **The Storm Line** (three panes, as Sunset Windows). *A storm comes up the power line that feeds the hall: in game 4 it flickers inside a cloud on the horizon, in game 5 it covers most of the sky and forks hit the far pylons, each one lighting the whole wall white, in game 6 it is overhead, the near pylon is hit and goes white, the hall's lamps are out and only lightning lights the room.* Four pylons from a large one in the right pane away to the horizon, the wires running on toward the hall. Game 5 the hall's lamps dip after each strike and it rains under the cloud; game 6 the lamps over the windows and over the lanes either side are dark between strikes, it rains on the glass, and sparks fall from the struck pylon. A strike is two short flashes and an afterglow, about every five seconds.

## The eleven kept
- **The Rec Room** (a serving hatch): the snack counter behind the lanes. Rental shoes, three house balls, trophies, the TL monogram, a menu board, stools, a jukebox. The lamps go out left then right, as the game's do; in game 3 the MATCH PLAY box lights, as the game's does. The jukebox stays lit and one light runs round its arch.
- **Sunset Windows** (three panes): a banded sun going down behind the city; each game it is lower and more windows are lit.
- **League Night** (one sheet, an interior window): the other hall, thirteen lanes running away to their pin decks under a green masking wall. Game 1 every lane is lit; game 2 the outer six are dark; game 3 two are left. A ball goes down one lit lane at a time and that lane's pins go and come back. No people are drawn.
- **After Close** (one sheet of glass, a CLOSED plaque hung in it): the car park. Three cars, then one, then none; three lamps, then two, then one. The roadside BOWL sign loses its L exactly as the game's sign does, and its strip goes green in game 6. In game 6 three green lights cross high up and their light crosses the tarmac.
- **Neon Rain** (a wide pane between two narrow side lights): the street in the rain. Heavier rain and fewer lit windows each game; a train on the elevated line; far lightning in game 6.
- **The Computer** (a screen in a bezel): it draws a wireframe plain and mountains, and a ball on the plain. Each game the ball is nearer and the range figure lower; from game 8 it is bracketed. In game 9 the picture tears and the tear is violet.
- **The Deep Tank** (one sheet of tank glass): game 7 a school, strays and one big fish; game 8 they have left and a long shape drifts; game 9 the eye.
- **The Pin Field** (an open wall, fog coming in over the sill): a ploughed plain in yellow fog under a low red sun, with ten pins standing far off. Each game they have advanced: specks on the horizon, then a scattered line with shadows, then two against the opening.
- **Arrival** (a wall of ten small panes): the town. Game 10 a lit cloud and one thin shaft of light; game 11 an underside is through the cloud; game 12 it is the whole sky, three shafts, the town's windows are out.
- **The Eclipse** (the wall torn open).
- **The View From Orbit** (one round-cornered port): the world's limb below; then the whole world behind and a moon; then the world as a dot and a banded, ringed planet that is not ours.

## The dropped five
Kept in the lab only to compare; none can be picked.
- **The Lake Mural** (level 1, round two): a painted lake and mountains over three lamps.
- **The Fairground** (level 2, round two): a wheel and rides through an arch.
- **The Streetcar Stop** (level 1, round three): the shops across the road and a cream-and-red streetcar coming and going.
- **First Snow** (level 2, round three): the side street, a lamp, a car being buried.
- **The Arcade** (level 2, round three): six cabinets going dark.

## The lab
- Prev / next (or tap the lane) goes through the eleven kept and the three candidates in level order; Game buttons for the three states.
- **Pick** shows only on a candidate. One pick for the slot: picking another candidate replaces it; tapping again clears it. The pick is kept in `localStorage` under `backdrops-picks-4`, a new key, so round three's picks do not carry over.
- **Overview** has two pages (the arrows switch): level 1's three kept, then level 2 as its two kept and, under them, the three candidates in dashed outlines; levels 3 and 4. The header shows the pick, and **Copy** gives the pick and the two not picked, the eleven kept and the five dropped.
- **Today's** swaps in the game's current look for that level, to compare; tap again to go back.
- **Compare the 5 dropped looks** under page one of the overview opens the first of them; the arrows then go through the five, and Overview leaves. They cannot be picked.
- The overview's tiles are still frames at time zero. For The Storm Line that is the moment of a strike in every game, so the tiles show what the scene is about; between strikes game 6 is nearly black.

## What one backdrop costs
- Rounds two and three: 25 to 46 lines each (2.9 to 5.7 KB) with all three states and the motion: The Pin Field 25, The Computer 27, The View From Orbit 27, Sunset Windows 28, League Night 28, The Eclipse 29, Arrival 29, The Arcade 33, After Close 38, First Snow 39, Neon Rain 40, The Rec Room 41, The Streetcar Stop 41, The Deep Tank 43, The Lake Mural 28, The Fairground 46.
- Round four's three are bigger, about 7.5 KB each (The Machine Room 7.7, The Late Feature 7.5, The Storm Line 7.5), plus 1.7 KB of shared helpers (a lit and a dimmed copy mixed by a light function; a round patch of one canvas over another, used for the torch and for lightning inside a cloud). More happens in them.
- A frame of each costs about what Neon Rain's does: 0.4 to 0.9 ms a frame in headless Chrome on this machine, against 0.4 to 0.5 for Neon Rain. The Machine Room and The Storm Line keep extra 180×68 canvases (lit, dimmed, red-lit, torch and flash copies: up to ten for The Machine Room across its three games, six for The Storm Line). Not measured on a phone.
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
**The three candidates**
- **Which is strongest, in my judgement: The Late Feature.** It is the only one of the three where game 6 is a surprise and not just more of game 5, and it does what After Close's green lights do, more plainly: the last game of level 2 is the first thing in the run that cannot be real. That is also its risk: it is the least real-world of the three, one game before the run is meant to turn strange. If that is too early, The Storm Line is the pick.
- **The Late Feature** is nearly all grey: the film, the screen and the sky. The beam is the only warm thing in it and the cars' tail lights the only red. The screen is 97 by 22 pixels, so the far giant in game 4 is 13 pixels tall: it reads as a horned figure, not more. In game 6 the head behind the screen is a dark shape on a slightly lighter sky; what you see first is the fingers and the two green eyes. A giant with antlers is a common enough kind of monster; nothing here is taken from one in particular.
- **The Storm Line shares lightning with Neon Rain** (which has a far flash in game 6) and three panes with Sunset Windows. Between strikes game 4 is quiet, a cloud on the horizon and a line of pylons, and game 6 is nearly black for four seconds in five; the scene is the strikes. The white flash covers the whole back wall twice in a third of a second, about every five seconds: worth a look by someone sensitive to flashing before it goes in a game. The flash does not light the lane or the pins, only the wall, the sill and the window posts. Game 6 dims the lanes either side (as The Eclipse changes the floor); the level's own lane is untouched.
- **The Machine Room is the least surprising**: running, overheating, stopped is the turn anyone would guess. It is the only interior of the three and the only warm one, and it has the most going on at once in game 5 (wheel, belt, flywheel, sparks, smoke, beacon), which is close to the clutter the two dropped in round two had. Its browns are not far from The Rec Room's, a level earlier. In game 6 the torch is a soft round patch with no hand or person behind it, and when it is off the wheel the picture is mostly dark. The dimmed and red-lit parts are made by darkening and tinting the lit drawing, so those pixels are off the game's palette (as The Rec Room's unlit parts are).
- **Motion** in all three (the wheel, belt, sparks, smoke and torch; the film's flicker, the walking, the blinking; the strikes, the rain, the lamps dipping) was checked only as single frames at chosen times in headless Chrome, not watched running and not on a phone.
- None of the three has a `strip` for the top-down view, and none was tried under the game's own floor steps (see above).

**The eleven kept** (unchanged in round four)
- **League Night repeats what is already on screen**: wooden lanes above a wooden lane, in the same colours. Game 3 (two lanes lit in a dark hall) is its best state. The rolling ball is 1 to 5 pixels and was only seen as single frames.
- **The Computer** is the plainest: one colour, line art only. Game 9's tear is its best state.
- **Arrival** is the darkest and the hardest to read at arm's length. Below Sunset Windows.
- **After Close** is quiet on purpose, which also makes it sparse; game 6 is mostly dark tarmac and the sign.
- **The Deep Tank's small fish** are still only 8 to 10 pixels; the long shape in game 8 is a dark shape on dark water.
- **The Rec Room** uses flat darkening for the unlit parts, so those pixels are off the game's palette. The Pin Field's far pins are mixed the same way.
- **Level 4 is three skies; level 3 is two greens and a yellow.**
- **Small signage:** The Rec Room's menu and After Close's CLOSED plaque use the 3×5 font. None of round four's three candidates has any lettering.
- **Size:** the backdrop is still 180×52 pixels of a 180×300 canvas. **Displays:** the ball and score displays sit in the ceiling beam, 7 or 8 pixels tall, smaller than today's.
- **The Eclipse changes the floor** beside the lane in game 12; **The Pin Field** lets fog run a few pixels down over the pit's top edge.
- **Fonts** were not loaded from Google in testing; the page was checked in the fallback fonts.

## Checked
- `node tools/backdrops-shots.js` (round four): all fourteen at all three games at 360×600 and 390×700, Today's, both overview pages, all five dropped looks: no page errors; no page scroll; footer on screen; the name inside its box; nothing in the header past the edge; every overview row inside the stage. The script also clicks Pick on each of the three candidates in turn (each replaces the last, leaving one marked and one name saved under `backdrops-picks-4`), checks Pick is hidden on a kept look, on League Night and on every dropped look, clicks the overview arrows, the dropped button and the arrows through all five, leaves them, clicks Copy, and prints the copied text.
- Each candidate was looked at in 4× sheets of its three games (the still frame and three chosen moments) and redrawn after looking, three times each. The Machine Room: the wheel went from dithered grey to flat yellow and the lamp cones were widened; the block wall's joints came out and the smoke went red; the torch got a bright core. The Late Feature: the screen was made taller, two rows of cars became one, the far giant was redrawn so it reads as a figure, the head behind the screen became eyes and fingers over its top edge; the sky behind the head was lightened; the beam was made solid and warm. The Storm Line: six scribbled pylons and six wires a span became four clean ones and four wires, the cloud went from dither to broad bands; the flash was flattened to three tones and the struck pylon made white; a road was added beside the line.
- Frame cost measured in headless Chrome (300 frames of each game of each candidate, and of Neon Rain and After Close for comparison).
- The eleven kept and the five dropped: their drawing code was not touched in round four; earlier rounds' checks stand.
- `npm test` was not run in round four: the lab adds no game code, and the game file was being edited by someone else at the time.
- Not checked: real touch input (no automated coverage; the script's clicks are synthetic mouse clicks), motion as motion (still frames only), a real phone, the clipboard on iOS, the top-down view.
- The copied game code is a snapshot from 29 November 2026; later changes to the game's lane or pins will not show here.
