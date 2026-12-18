# Trailer storyboard, round 2 (18 December 2026)

Built on Josh's direction of 18 December, 09:04 ("start with a more visual look at knocking down pins, them moving forward, scores going higher and higher, different pins and alleys, make the game look fun, show off the bosses") and the structure in `docs/marketing/research/07-trailers-watched.md`. Lane camera only (Josh, 08:30: no top-down shots). For his sign-off before anything is built; nothing here is video or sound.

- `index.html`: the picks page. Three takes, each with a filmstrip of every still in order (time and length under each), the beats in a fold-out table (picture, what's on screen, sound), and **Watch the storyboard**, which plays the stills at the take's own timing with the cards laid over them at a whole-number scale of real pixels. Yes / Maybe / No, reason chips (Cheesy, AI speak, Too fast, Too slow, Too much text, Doesn't say what the game is, Not my voice, Wrong picture), notes, Copy log. One side question: the second card of This is bowling. Marks are kept under `mkt-trailer-r2`.
- `stills/`: 54 storyboard stills. Lane stills are the game's 180x300 canvas exactly as drawn, each with `<name>-goal.png`, the game's own score readout at that moment (1080x84). Counter, claw, crest cards and end card are 540x960 (half the frame). `climax-peak.png` is the readout at device scale 9; `climax-lastframe-toast.png` is the game's own Last frame card.
- `frames/`: ten stills built at the video's real size, 1080x1920, to check the frame (`node frames.js [still ...]`).
- `capture.js` (shots), `lib.js` (helpers, on top of round 1's), `pick.js` (which capture step became which still), `frames.js`, `check.js` (page screenshots). Run: `node capture.js [shot ...]`, then `node pick.js`, then `node check.js`. Raw steps and contact sheets go to `/tmp/trailer-r2/`.
- `screens/`: the page and the viewer at 390x700 (3x) and 360x600 (2x).

## The frame

1080x1920. Three framings, all from the lane camera:
- **Wide**: the game's score readout in the top 120 px band (on its own background colour), the lane 180x300 x6 nearest-neighbour below it. The readout stays in one place in every wide shot, as the research asks.
- **Close**: a 90x160 crop of the lane x12 (pins 108x216 px instead of 54x108), for the pins being knocked down.
- **Full frame**: the counter (216x384 css px at scale 5), the claw (180x320 css px at scale 3, so half-size; see below), crest cards and end card.

Cards use the game's toast look (dark brown, orange rule, Jost 600), about 1,230 px from the top: between the red line and the ball, inside the social safe band. A new line has a dashed rule on the page so it stands out.

## The takes

### Pins first (52 s), the team's pick
The research's order, led by the pins. 43 stills; the climb cuts every 0.8 to 1.2 s.

| Time | Beat | Picture | On screen |
|---|---|---|---|
| 0:00–0:03 | Cold open | Close on a fresh rack at Queen Street Alley (game 4, frame 1): the ball comes in, pins go down, +1 pops | none |
| 0:03–0:05.4 | The first advance | Wide: the six left standing advanced and show 2; readout 4 of 100 | "Standing pins advance and double." (the game's own hint line) |
| 0:05.4–0:11.4 | The climb | Close on each hit, wide on each advance: 4s, 8s, then 16 on the last row; both Anchors at 16; readout 7, 9, 21 | none |
| 0:11.4–0:14.6 | The red line | The ball leaves the 16; the advance takes it over the line, it breaks, −16; readout 27 to 11; the Anchors reach 32 | none |
| 0:14.6–0:17 | Cash in | Close: +32 +32; wide: the game won, readout 147 of 100 in pink | none |
| 0:17–0:24 | Special pins | Counter: Glass, Runaway, Tall → Beacon Lanes, a Runaway crosses and goes off in green, +32; counter: Duckpin, Fuse, Wreath → Bremner Lanes, a Fuse crosses, its spark runs up, every pin doubles | none |
| 0:24–0:31.2 | Four alleys | Beacon Lanes 91 of 125 → Bremner Lanes 209 of 240 → Leslie Spit Lanes 302 of 425 → Allan Gardens Lanes 484 of 645, each mid-ball with pops | none |
| 0:31.2–0:39.3 | The champions | Crest card, then that boss's lane with its rule at work: The Gators (the red line a row closer, −4 −8 at half cost), The Grizzlies (every pin on a steel plate, +16 +16 +16), The Rams (the sweep bar comes down and pushes the rack back) | the team names |
| 0:39.3–0:41.7 | The claw | Close on the glass: the claw down on the Piggy bank pin, lifting it, the pull-back as it drops into the hatch | none |
| 0:41.7–0:47.2 | The biggest ball | The Roosters' crest; Tower Lanes, game 18, frame 8 of 8, readout 733 of 990; close on the ball through it (+64 +64 +32 …); wide on +81, 321 for the ball; tight on the readout: 1054 | The Roosters; the game's own "Last frame / need 257" card |
| 0:47.2–0:47.6 | Black | | |
| 0:47.6–0:51.6 | End card | The cover's neon title and "A BOWLING ROGUELIKE", The Roosters' crest, the cover's Play button | the cover's own words |

### The fun cut (29 s)
The same run in half the time, 31 stills, no words except the end card (the crest cards run without names). Cold open, the climb (2s, 4s, 8s, 16s), the red line, the cash-in, Runaway and Fuse, the four alleys at 1.3 s each, The Gators and The Rams, one claw shot, the biggest ball, the end card.

### This is bowling (48 s)
After Ultrapool's "This is POOL" / "This is ULTRA POOL". Opens on College Lanes (League Night, the warm classic alley), game 1: a fresh rack and a strike, the rack coming back (worth 2, as the game does after a strike), then a ball that leaves pins and they don't reset: 4s, then 8s. From the red line on it is the Pins first take.

| Time | On screen |
|---|---|
| 0:00.8–0:03 | "This is bowling." **new line, needs Josh's OK** |
| 0:04.8–0:07.8 | "This is Temperance Lanes." **new line, needs Josh's OK**, or the game's own "Standing pins advance and double." (the side question on the page) |
| 0:39.1–0:40.5 | the game's own Last frame card |
| End | the cover's own words |

### Text, take by take
At most four text cards a take, 2 to 5 words, about 2 s each; crest cards carry the team's name as the boss card shows it.
- Pins first: "Standing pins advance and double." (the game's hint line, 5 words, 2.4 s), "Last frame / need 257" (the game's own card, 1.4 s), the end card. No new lines.
- The fun cut: the end card only.
- This is bowling: the two new lines above, the Last frame card, the end card.
- None of Josh's longer settled lines is used: at 8 to 12 words they don't fit the 2 to 5 word cards. The end card asks one thing (Play) with the cover's own words; the round-1 end-slate question (Play alone, "Plays in your browser", the credit line) is still open and applies here too.

## What's real and what's staged

Every number on screen came out of the game's own rules: the throws are real (the aim the game's own sim picks on a copy of the board, thrown through `throwBall()` with the needle dead centre, run seeded), and the readout is the game's own.
- **Played, not staged:** the cold open, the climb, the red line and the cash-in are one game played ball by ball (Queen Street Alley, game 4, two Anchor pins on the rack): 1, 2, 4, 8, 16 on the plain pins, 32 on the Anchors, a 16 that crosses for −16, then a 136-point ball that wins the game at 147 of 100. Not a strike anywhere in it. That game drew the Late harvest condition (pins worth 16 or more count twice from frame 6), which is why the cash-in ball is worth 136.
- **Staged boards** (set through the game's own `mkPin`, frames before this one set as ball scores): Runaway, Fuse, the four alleys, the three boss lanes and the climax. Each board carries the pieces that make its numbers: Anchors (up to 32 without advancing), a Lantern (neighbours x3: 3, 9, 27), a Runner (x4), a Tall pin (neighbours past 32, here 64), a Glass pin (x3, up to 81). The ball on each board is real.
- **The climax** was thrown twice: once to learn what the ball scores (321), then again with the seven frames before it set so the game's own Last frame card asks for 257. The game ends on 1054 of 990, under Josh's best single game (1,328, from `docs/marketing/research/06-the-game-itself.md`). A board of 64s, an 81 and two 32s in the last frame of game 18 is possible; how often a real run gets there is not known.
- **One strike**, only in This is bowling's opening, where looking like ordinary bowling is the point.
- **Alleys and boss names** are the ones the game gave each shot's level (`alleyOf`). The shots come from separate games, so the same alley turns up twice (Beacon Lanes for the Runaway and alley one; Allan Gardens Lanes for alley four and The Rams) where one real run would not. The real capture should be one seeded run with its levels set (`?stage=a,b,c…&looks=`).
- **Shop offers** were set, not rolled; the claw's prizes were rolled from a seeded run (a Piggy bank pin was the grab).

## Capture notes (for the director mode)

- The game skips its end-of-game tally when the browser says it is automated (`BOTPAGE`: `navigator.webdriver`). The capture tells the page it isn't, so the readout counts up and the won bar turns pink as on a phone. The director mode should do the same.
- The stills were taken in stepped time (the game's `SLOWMO` set to 0 to freeze it while the canvas and readout are saved, about 40 ms of play a step), not frame-exact; the director mode's virtual clock is still to build (round 1's README has its list).
- When a shot jumps straight to a later game, the lane keeps the backdrop it opened with; `lib.js` makes that game's level the same alley so the names match the picture.
- **Found: the claw breaks at device scale 5 and 6.** In headless Chrome the grab stops with a page error (`clawDraw`: drawImage of a canvas 0 px wide) and the case goes blank; at scale 2 and 3 it runs through. Not seen on a phone (phones are scale 2 or 3), so the claw stills are at scale 3 (540x960, half the frame). For a pixel-exact 1080x1920 claw shot, either fix that or capture the case canvas itself.
- Mode changes per throw are in `/tmp/trailer-r2/events.json` when `capture.js` runs; the sound plan is round 1's (the game's own band and effects at the logged times).

## Still unsure, not checked

- **No sound anywhere**, and the sound column is a plan; music lengths and beat lines are not heard.
- **Whether the rule reads on mute** in the fun cut, which never says it. The climbing numbers have to carry it.
- **Pace**: the climb's 0.8 s close-ups may be too fast to read the values on a phone; the wide shots after them hold 1.2 s.
- **The close-ups at 1.5x** in the viewer on some screens are not a whole number of real pixels (90-wide crops are; the viewer picks the scale per screen).
- **The Last frame card** sits where the game shows its toast in this layout (judged from the game's card, not measured against a phone).
- **Checked only in headless Chrome** at 390x700 and 360x600: no real touch, no iOS Safari, no timing of the viewer on a phone. The picks page scrolls (it is a picks page, not a game screen).
- The pins' 3x5-pixel values are 18x30 px in the wide frame and 36x60 px close up; readable at full screen on a phone in these stills, not checked on a device.
