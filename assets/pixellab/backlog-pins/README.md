# The seven new pieces in PixelLab (27 December 2026)

Drawn from [`PROMPT.md`](PROMPT.md), in Josh's Chrome on pixellab.ai: create object, Pro, 1 direction. Once a style image is in, the site hides Size and View and takes them from the image, so the sidescroller setting couldn't be kept.

| Sheet | Id in the frames' addresses | Style image | Generations | Balance |
|---|---|---|---|---|
| Pins, 48 px, 16 frames | `ce460895-9c13-4ffa-8bfd-ff02fd1668a3` | `../new-pins/ref/bell-48.png` | 10 | 220 before |
| Overkill's gauge, 32 px, 64 frames | `9f0d7757-cdc2-4dac-b035-47f2f67aef52` | `../gear-set/reduced/brake.png` | 10 | 200 after |

Both sheets are still in review there: nothing kept or dismissed.

- `raw/`: all 16 pins, and 12 of the 64 gauges (`overkill-NN` is the slot; the rest are near-copies of slot 0). Exact: read from a coded screenshot by `tools/backlog-pins/readshot.py`, which checks each frame's checksum.
- `reduced/`: 16 colours. `sprites/r2/`: shop and 9x18 lane sprites. `sprites/gear/`: the three gauges on the page.
- `python3 tools/backlog-pins/pixellab_takes.py [SHEET.png]` makes the sprites and builds round 2 of `labs/backlog-pin-designs/`.

By hand, all in that file:
- **Lane sprites** (`LANE`), all but the sunrise nearly whole: the reduction lost the faces, buttons and stripes.
- **The gauge's needle.** Every one came back with the needle inside the red, so it is redrawn past the end.
- **The coin** on the pipe gauge. The gauge slots asked for four each of alone, cracked glass, a coin and steam; no coin or steam came back.

Off the brief: the hourglass and the extinguisher don't keep the pin's outline at shop size, and the robins are a little wide. On the lane they all do. Nearest pins on the lane, by `near()` (lower is closer): bellhop to Twin 31, extinguisher to Ringer 35 and Fuse 37.

## Reading the frames
In the review window, each frame's PNG is fetched and drawn enlarged on a canvas over the page: one grey per colour number (number times 8, 0 for clear), then for each frame its FNV-1a checksum (8 hex digits), its colour count (2) and its colours (6 each), as 10 px greys (digit times 17), 147 to a row. One 1470x802 screenshot holds 16 pins cropped to 24x41 at 7 times, or 12 gauges.
