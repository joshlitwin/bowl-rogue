# Coach, Main event and Short-handed (31 December 2026)

From [`PROMPT.md`](PROMPT.md), in Josh's Chrome on pixellab.ai. About 160 credits before, about 110 after five sheets.

| Sheet | Id in the frames' addresses | Style image | Generations |
|---|---|---|---|
| Coach, 48 px, 16 frames | `fd6b5357-926b-4579-823b-5c07f590a917` | `../new-pins/ref/bell-48.png` | 10 |
| Gear, 32 px, 64 frames, not used: every frame is a copy of the brake lever | not noted | `../gear-set/reduced/brake.png` | 10 |
| Gear again, 32 px, 64 frames, eight for each idea | `09c46a4c-15b0-466e-a8a1-0b39427dfa23` | `../last-round/reduced/rerack-triangle.png` | 10 |
| Coach round 2, 48 px, not used: the item descriptions were ignored (plain, starred and patterned pins) | not noted | `../new-pins/ref/bell-48.png` | 10 |
| Coach round 2 again, 48 px, four each of stopwatch, clipboard, striped shirt, red tracksuit | `f05a8289-9bba-4e01-a641-108865f8a152` | `../new-pins/ref/bell-48.png` | 10 |

**Open the list "Describe each item" before pressing Generate.** Both sheets that ignored the descriptions were most likely sent with the list folded shut; the two sent with it open followed every line.

All of them are still there: nothing was kept, dismissed or deleted. Kept from the second gear sheet: slots 1 (spotlight), 11 (lit sign), 24 (ring bell), 32 (lane), 41 (bench), 56 (shoes). The lit sign is close to Headliner's. The lamps were too dark and thin, and the dashed pin came back as a solid white one. In that sheet slots 40-47 are the bench and 48-55 are two pins with a dashed outline between them, in place of the rack and the first bench in `PROMPT.md`.

- `raw/`: exact. The review window's page gives each frame as text with a checksum, and `tools/sacrifice-art/readtext.py` turns it back into a PNG (much quicker than the screenshots `tools/backlog-pins/readshot.py` needs). `reduced/`: 16 colours. `today/`: the game's art that day.
- `sprites/r2/`: shop and 9x18 lane sprites, the lane ones redrawn by hand (`LANE` in `tools/sacrifice-art/looks.py`).
- Left out: the playbook chalkboard (Arrow is a chalkboard), the stopwatch and medal (Fare's taxi, Pennant), and the varsity jacket, headset, hoodie, towel, pinstripe, argyle and red tracksuit.
- Past the pin's outline at shop size: the green tracksuit's and the old coach's sleeves, and the cap.
- Animations: `tools/sacrifice-art/fx.js`. `lab.py DIR` makes a copy of the game with them, and `SNAP=DIR OUT=... node tools/pin-demos/film.js coach,plain@event,plain@shorthand` films it. Main event's and Short-handed's are in the game since 31 December (`install.py`); Coach's since the same evening. Coach's look in the game is drawn by hand in `coach3.py`, not by PixelLab.
