# Trailer script and storyboard, round 1 (18 December 2026)

18 December, after Josh's note ("I don't wanna have any of the top down bowling shots"): every lane still is now the normal lane camera, and no still shows the previous ball's trail.

For Josh's sign-off before anything is built (his call, 17 December: the script is approved before any video). Nothing here is rendered as video or sound.

- `index.html`: the picks page. Three takes, each with its beat table, a still for every beat, and **Watch the storyboard** (the stills at the take's own timing, text laid over them, at a whole-number scale of real pixels). Yes / Maybe / No, the round-2 reason chips, a note, Copy log. Marks are kept under `mkt-trailer-r1`.
- `stills/`: the storyboard frames. Lane shots are the game's 180x300 canvas exactly as drawn (`toDataURL`); full screens (shop, boss card, prize machine, cover) are 360x640 page screenshots at 1.5x.
- `capture.js`, `lib.js`: how the stills were made (headless Chrome, the game's own globals; see "Capture plan"). `node marketing/trailer/round-1/capture.js [shot ...]`.
- `screens/`: the page checked at 390x700 (3x) and 360x600 (2x).

The lane pins are small in this view (9x18 px, 54x108 in the video); the values above them are the game's 3x5-pixel digits, readable at x6 on a phone but small in the storyboard viewer.

Card text is only Josh's settled lines (`docs/decisions/marketing.md`) and words the game itself shows (alley names, team names on the boss card). The only new line anywhere is one end-slate option, marked "new line, needs Josh's OK". No strikes are staged in any take.

## Frame

1080x1920. Lane shots: the 180x300 canvas x6 = 1080x1800, centred, a 60 px band above and below. Cards sit in the game's own toast look (dark brown box, orange rule, Jost 600, about 48 px), on the lane between the red line and the ball, over the aiming arrows (centred about 1,200 px from the top, so inside the social safe band); alley names sit over the backdrop at the top. Full screens fill the frame (360x640 at 3x = 1080x1920).

## The takes

### Rule first (52 s), the team's pick
One song, the first level's (hall, 92 bpm, so a bar is about 2.6 s); every cut on a bar line.

| Time | Picture | On screen | Sound |
|---|---|---|---|
| 0:00–0:02.6 | Queen Street Alley (Neon Rain), lane view: the ball into a grown board, +32 +8 +4 pop | none | Full band mid-song; roll, impact, the pin ladder |
| 0:02.6–0:07.8 | Riverdale Lanes, game 1: the first ball took 5 of 10, the six left advance and show 2; next frame, the ones left show 4 | "Pins left standing advance and double in value." (settled) | Bass and drums only; the advance sound |
| 0:07.8–0:10.4 | Harbord Lanes: 8s, then 16s on the last row before the red line | none | Bass and drums; the advance |
| 0:10.4–0:15.7 | Queen Street Alley: a 16 advances over the red line, breaks, −16 in red | "A pin that crosses the red line takes its value off your score." (settled) | The crossing, the break, the score ticking down |
| 0:15.7–0:18.3 | Allan Gardens Lanes: 32s and 16s near the line, READY pressed, the needle live | none | Keys back in; the needle |
| 0:18.3–0:20.9 | The hit: +32 +32 +16 +16 +8 (106 for the ball) | none | Full band on the bar; impact, the ladder |
| 0:20.9–0:26.1 | The Pro shop counter: pins on stands, gear behind glass, the rack | "Between games, buy special pins and place them on your rack." (settled) | Shop arrangement; register, clamp |
| 0:26.1–0:28.7 | Bremner Lanes: a Fuse pin crosses, its spark runs up the lane, every standing pin doubles | none | Lane arrangement; the spark |
| 0:28.7–0:36.5 | Three alleys, one bar each: Beacon Lanes, Bremner Lanes, Tower Lanes (lane view) | each alley's name, as the game shows it | Full band with vibes |
| 0:36.5–0:39.1 | Boss card: The Wolves, Champions of Queen Street Alley | the card's own text | Boss arrangement; the rivals sting |
| 0:39.1–0:41.7 | The prize machine | none | Claw motor, grab |
| 0:41.7–0:44.3 | Tower Lanes, last level: a board of 16s and 32s, the ring set | none | The riser |
| 0:44.3–0:46.4 | The ball through it: seven pins, 176 for the ball, three left standing | none | Impact, the ladder to the top |
| 0:46.4–0:47.0 | Black | none | Silence |
| 0:47.0–0:52.2 | The cover: neon sign, "A BOWLING ROGUELIKE", Play | the cover's own words | The win sting, the last chord |

### The place and the alleys (43 s)
One run, alley by alley; the song changes with each alley at the next bar line, as the game itself does.

| Time | Picture | On screen | Sound |
|---|---|---|---|
| 0:00–0:03 | College Lanes, lane view | "College Lanes" (game) | Hall, full band |
| 0:03–0:08 | The advance, 2s then 4s (as above) | "Pins left standing advance and double in value." (settled) | Hall, bass and drums |
| 0:08–0:11 | Beacon Lanes | "Beacon Lanes" (game) | Beacon song (100 bpm) |
| 0:11–0:14 | Queen Street Alley | "Queen Street Alley" (game) | Cool (76 bpm) |
| 0:14–0:17 | Boss card, The Wolves | the card's own text | Cool, boss arrangement |
| 0:17–0:20 | The red-line crossing (no card) | none | The break |
| 0:20–0:23 | The prize machine | none | Shop arrangement, prize bells |
| 0:23–0:26 | Bremner Lanes | "Bremner Lanes" (game) | Chip (104 bpm) |
| 0:26–0:29 | Allan Gardens Lanes | "Allan Gardens Lanes" (game) | Palm (96 bpm) |
| 0:29–0:32 | Tower Lanes, the grown board | "Tower Lanes" (game) | Orbit (80 bpm), boss drive |
| 0:32–0:35 | The 176 ball | none | Impact, ladder |
| 0:35–0:43 | The cover, with the dateline under "A BOWLING ROGUELIKE" and the credit line at the foot | "Yonge & Temperance, Toronto · c. 1909" / "Designed by Josh Litwin. Built with Claude. Art made with PixelLab." (both settled) | The run-won band, then quiet |

### Fifteen seconds

| Time | Picture | On screen | Sound |
|---|---|---|---|
| 0:00–0:02.5 | The cold open (as in Rule first) | none | Hall, full band |
| 0:02.5–0:07 | The advance, 2s then 4s | "Pins left standing advance and double in value." | Bass and drums |
| 0:07–0:11 | The red-line crossing | "A pin that crosses the red line takes its value off your score." (63 characters in 4 s: 15.75 a second, just under the 17 limit) | The break |
| 0:11–0:12.5 | The 176 ball | none | Full band |
| 0:12.5–0:15 | The cover | the cover's own words | Win sting |

### The end slate's ask (asked separately on the page)
- **The cover's Play button** (team's pick): no new words.
- **Plays in your browser**: "Plays in your browser." under Play. New line, needs Josh's OK (the second half of his Maybe pitch).
- **Credit on every cut**: the credit line at the foot of every take's end slate, not only the quiet one.

## Capture plan

What the stills already do (`capture.js`), and what the director mode has to add for the real capture.

**Already done for the stills:** the game is opened with `?new=1&guide=off&tips=off&diff=1&len=6&progress=off`, plus `&stage=` and `&looks=` for the alley; the board is set with `mkPin(c,k,v)` into `g.pins`; the run's random stream is seeded (`run.rs`) so returning pins repeat; the aim is chosen by running the game's own sim (`newSim`/`tick`) on a copy of the board, then thrown through `throwBall()` with the needle dead centre (`g.phase=.25`, green); the canvas is read every ~40 ms and mode changes are logged with their times (roll, settle, advance, aim; e.g. the first rule ball: roll 0 ms, settle 1.94 s, advance 2.49 s, aim 3.15 s). Every lane shot uses the game's normal lane camera, the view a player starts with (Josh, 18 December: no top-down shots). The previous ball's trail line is cleared in the advance and at aim, so only the ball in play draws a line.

**Shot by shot**
| Shot | Stage it | Notes |
|---|---|---|
| Cold open | `stage=night&looks=rain`, lane view; board 16/16/8/8/4/32/4/2/2/8; aim from the sim | 58 points for the ball. Lane-view pins are 9x18 px (54x108 at x6) |
| The advance | `stage=rec&looks=sunset`, game 1 fresh rack; ball 1 aimed for exactly 5 down, ball 2 for 2 or 3 | Honest first-game balls |
| Grown near the line | `stage=rec&looks=lounge`, board set directly | Could instead be two more real frames of the same run |
| Red line | `stage=night&looks=rain`; a 16 on the last row; aim from the sim that leaves it | Score 18 for the ball, then −16 |
| The choice and the hit | `stage=palm`; READY pressed, needle held at the edge of green | Hit is 106 |
| Shop | `run.game=1;run.cash=14;rollPins();composeOffers();showShop()`, full screen 360x640 at 3x | Offers are random per roll: seed them before the final capture |
| Fuse | `kit=crossing&stage=computer&looks=tank&pinfx=on`; the Fuse pin (`run.rack[0]`) on the last row | Spark and doubling are in the canvas |
| Three alleys | `stage=beacon`, `computer&looks=tank`, `arrival&looks=orbit`, lane view, a mid board | Names from `alleyOf()`; they depend on the look |
| Boss card | `run.game=2;startGame();showIntro()`, full screen | The boss is drawn per run (this capture got The Wolves; an earlier one The Night Crew): fix `run.bosses` first |
| Prize machine | `run.claw={prizes:rollPrizes(),...};showClaw()`, full screen | |
| Cascade | `stage=arrival&looks=orbit`; board of 32s and 16s; aim from the sim for 5+ down with pins left | 176 for the ball |
| End slate | root `index.html`, fresh storage, Tutorial/New run/Labs hidden | Rebuild from the raw cover art at a whole-number scale (see unsure) |

**For the real capture (director mode, to build after sign-off):** a URL switch that (1) seeds `run.rs` and `Math.random`, (2) loads a board or a saved run, (3) takes scripted throws (start, aim, bend, needle offset, frame number), (4) hides the hint line, tips, guide and pin name tags, and keeps the previous ball's trail off (the stills do this by clearing `g.last`, `g.trail` and `g.intended`), (5) logs event times (release, each pin down with its value, advance, crossing, buy, place, boss sting, win) to a JSON file, and (6) steps a virtual clock frame by frame at 60 fps (timecut-style; the stills above were taken in real time, not frame-exact). Then: canvas frames x6 nearest-neighbour (`ffmpeg -vf scale=1080:1800:flags=neighbor`, pad to 1920), full screens captured at 360x640 with device scale 3, cards burned in, H.264 yuv420p `-movflags +faststart`, AAC 48 kHz, a few stills checked before one final encode.

## Music plan

Everything from the game's own code: the band (`SND.band`) and its eight songs, rendered offline from the game's sound code (OfflineAudioContext or a real browser recording; headless screencasts carry no sound), then effects laid at the logged times. No licensed music.

- **Rule first:** the hall song (92 bpm, swung, 12 bars, about 31 s a pass) for the whole cut. Open mid-song on the full lane arrangement; drop to bass and drums for the rule and the red line (the game's own sparse pass); keys back for the choice; full band on the hit; the shop arrangement (bass, keys, brushes, quieter) under the shop; full band with vibes for the alleys; the boss arrangement (organ, kick on every beat, driving bass, stab, riser) from the boss card into the cascade; silence on the cut to black; the win sting and the last chord under the cover.
- **The place and the alleys:** each alley's own song, joined at bar lines as `BD.setSong` does in the game: hall, beacon (100), cool (76), chip (104), palm (96), orbit (80). Boss arrangement under the boss card and the crossing; shop arrangement under the claw; the run-won band (`SND` "the run is won": the whole band, the organ chord held long) at the end.
- **Fifteen seconds:** hall from a full bar, bass and drums under the two cards, full band on the cascade, win sting.
- **Effects at logged times:** release (thud), roll (away), impact (cracks), each pin down (the ladder, climbing), advance (setter), crossing (the line's break), buy (register), place (clamp), boss appear (rivals), claw motor and grab, win (vibes).

## Still unsure (check before or during the build)

- **Bar lengths are worked out, not heard.** 92 bpm and four beats a bar gives 2.61 s; the cut times assume that. Unverified until the band is rendered.
- **The choice is shown, not said.** With no card, the aim-then-hit beat may read as "a good throw", not "you waited for this". If it doesn't read on mute, it needs a line, and any line there is new.
- **The cascade is staged.** A board of four 32s and three 16s in the last level, set directly; 176 for one ball, not a strike. How often a real run gets there is unverified (Josh's best game is 1,328, from `docs/marketing/research/06-the-game-itself.md`).
- **End slate pixel scale.** The cover's art is 192x344; at 360x640 it draws at x5.625, not a whole number. For the video: x5 (960 wide, centred) or x6 cropped, with the code-drawn neon title on top.
- **Cards sit between the red line and the ball** (centred about 1,200 px from the top, inside the social safe band of 290–1,250 px), over the aiming arrows; the red line itself (about 950 px) and the ball sit clear of them.
- **Alley and boss names vary per run.** The page shows what this capture drew; seed them for the real capture. The names are the game's Toronto-named alleys, not real alleys.
- **Fonts:** stills used the same Jost, Fugaz One and Silkscreen files the game tools use; the page uses the self-hosted files from `marketing/picks/fonts/`.
- **Found while capturing:** at 360x640 the boss card for The Moths cut off the last line of its rule ("Hard on pins that come back worth mo…"). Seen in headless Chrome only; not checked on a phone.
- **Not checked:** real touch on the picks page, iOS Safari, how the storyboard viewer's timing feels on a phone; no sound anywhere yet.
