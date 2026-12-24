# Prompt for the PixelLab session: the eight new pins (24 December 2026)

For a Claude session that can use PixelLab. Josh picked from the sketches on 24 December, 08:42 (`docs/decisions/look-and-art.md`). Drawn the same day: see `README.md` here. Don't run it again.

**Make:** one PixelLab sheet of 16 frames, and a page for him to pick from. Five pins have an agreed idea and get two takes each. Regular, House minimum and Caddie had every sketch turned down, so each gets two new ideas, one take each. Those six ideas are Claude's; he hasn't seen them.

**Read first:** `CLAUDE.md`, the pin entries in `docs/decisions/look-and-art.md`, and `assets/pixellab/pin-facelift/README.md` from Round 2 on.

**Recipe** (the one he picked for every other pin): `create_1_direction_object`, 48 px canvas, `view: sidescroller`, the padded bell as the style image (`assets/pixellab/new-pins/ref/bell-48.png`), each slot "a bowling pin made of" its thing, in the words below.
- Same silhouette as the other pins. One bold colour and one big mark, so it reads at 9x18 on the lane.
- No holes or windows cut through. Never a bottle, sack or pile, and no cork. No lettering.
- Must not pass for a pin already in the game. `python3 tools/new-pins/ideas.py SHEET.png` prints the nearest pin to each sketch.
- One sheet, 16 slots, about 10 generations. Note the balance before and after. Don't buy a second sheet without asking.

| Slots | Pin | Idea | Words for the slot |
|---|---|---|---|
| 0-1 | Red | Signal lamp (his Yes) | a railway signal lamp, glowing red glass belly with a white-hot middle, steel cap and base |
| 2-3 | Prospect | Gold vein (his Yes) | dark slate rock with one thick winding vein of bright gold from head to base |
| 4-5 | Lock-in | Safe (his Yes) | a black iron safe with one big brass combination dial on the belly and a thin brass neck band |
| 6-7 | String | Spool of thread (his Yes) | a wooden spool wound with bright violet thread on the belly, wooden head and base |
| 8-9 | Push | Push pin (his Yes) | a giant office push pin, glossy magenta plastic with a raised collar, pointed steel tip at the base |
| 10 | Regular | Jukebox (new) | a 1950s jukebox, dark walnut with one big glowing arch of purple and green neon on the belly |
| 11 | Regular | Beer stein (new) | a glass stein of amber beer, thick white foam for the head and running down the neck, never a bottle |
| 12 | House minimum | Checkered floor (new: the floor is the minimum) | polished marble floor tiles, big black and white checkers |
| 13 | House minimum | Cash register (new) | a 1950s cash register, coral pink enamel with two rows of big round cream keys on the belly, no lettering |
| 14 | Caddie | Compass (new: it finds your best pin) | a brass compass, navy enamel with one big white dial on the belly and a bold red needle, no lettering |
| 15 | Caddie | Tea caddy (new) | a blue and white china tea caddy, white porcelain with bold cobalt blue leaves and a cobalt lid for the head |

**Turned down, don't draw again:** cut ruby; geode, baseball; padlock, chains; chalk tally, bowling shirt; pink yarn, climbing rope; house at night, casino chip; golf ball, argyle, golf bag; arcade button, chevrons.

**Files:** raw frames in `assets/pixellab/new-pins/raw/`, 16 colours in `reduced/` (`tools/archive/pixellab-reduce.py`), every call logged in `assets/pixellab/new-pins/README.md` (tool, object id, slots, generations, balance).

**Then a picks page:** make the shop and 9x18 lane sprites the way `tools/pin-polish/polish.py` does, with hand touch-up at lane size, and replace the sketches on `labs/new-pin-designs/` with the takes (new storage key). Check 390x700 and 360x600 with no scrolling, push to `main`, send Josh the link and update `docs/BOARD.md`.

**Don't touch:** the game file, `play/`, or the rules in `tools/new-pins/build.py`. Nothing goes into the game before his picks and the animation round.
