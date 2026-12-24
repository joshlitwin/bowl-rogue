# Prompt for the PixelLab session: the eight new pins (24 December 2026)

For a Claude Code session that has PixelLab. It needs Josh's picks from https://joshlitwin.github.io/bowl-rogue/labs/new-pin-designs/ (in `docs/decisions/look-and-art.md`, or pasted with this). Without them, ask before spending.

**Make:** PixelLab takes of the ideas he marked Yes for Red, Prospect, Lock-in, Regular, String, House minimum, Caddie and Push, and a page to pick from. Today's art for them is a recoloured Plain pin drawn in code (`tools/new-pins/art.py`).

**Read first:** `CLAUDE.md`, the pin entries in `docs/decisions/look-and-art.md`, and `assets/pixellab/pin-facelift/README.md` from Round 2 on.

**Recipe** (the one he picked for every other pin): `create_1_direction_object`, 48 px canvas, `view: sidescroller`, the padded bell as the style image (`assets/pixellab/style-test/ref/brass-bell.png` centred on 48x48), each slot "a bowling pin made of" its thing, in the words below.
- Same silhouette as the other pins. One bold colour and one big mark, so it reads at 9x18 on the lane.
- No holes or windows cut through. Never a bottle, sack or pile, and no cork. No lettering.
- Must not pass for a pin already in the game. `python3 tools/new-pins/ideas.py SHEET.png` prints the nearest pin to each sketch.
- One sheet, 16 slots, about 10 generations: two takes of each Yes. If he marked more than eight, share the slots out rather than buying a second sheet. Note the balance before and after.

| Pin | Idea | Words for the slot |
|---|---|---|
| Red pin | Cut ruby | cut ruby, big flat facets, deep red with bright pink-white highlights |
| Red pin | Signal lamp (suggested) | a railway signal lamp, glowing red glass belly with a white-hot middle, steel cap and base |
| Prospect | Geode (suggested) | a geode, rough dark grey rock with a big window of violet crystals on the belly, white rim round the crystals |
| Prospect | Gold vein | dark slate rock with one thick winding vein of bright gold from head to base |
| Prospect | Baseball | a baseball, white leather with two curved rows of bold red stitches, one red neck band |
| Lock-in | Safe (suggested) | a black iron safe with one big brass combination dial on the belly and a thin brass neck band |
| Lock-in | Padlock | a brass padlock, big dark keyhole on the belly, the neck a steel shackle, solid, no hole through it |
| Lock-in | Chained shut | teal enamel wrapped in two crossed bright steel chains with a small brass padlock where they cross |
| Regular | Chalk tally (suggested) | a dark slate chalkboard with one big white chalk tally of five on the belly, wooden head and base |
| Regular | Bowling shirt | a 1950s bowling shirt, hot pink with a black centre panel, white collar and white buttons |
| String | Pink yarn | hot pink yarn wound tightly, thick crossing strands |
| String | Spool of thread (suggested) | a wooden spool wound with bright violet thread on the belly, wooden head and base |
| String | Climbing rope | thick braided climbing rope, chunky strands of orange and navy |
| House minimum | House at night (suggested) | a little house at night, navy walls, two big lit yellow windows, red tiled head and neck for a roof |
| House minimum | Casino chip | black lacquer with one big red and white casino chip on the belly, no lettering |
| Caddie | Golf ball | a golf ball, white with bold dimples, standing in a band of bright green grass at the base |
| Caddie | Argyle (suggested) | argyle golf knitwear, navy with big cream diamonds and hot pink trim at the neck |
| Caddie | Golf bag | a cream leather golf bag with a red diagonal strap and red trim, steel club heads forming the pin head |
| Push | Push pin (suggested) | a giant office push pin, glossy magenta plastic with a raised collar, pointed steel tip at the base |
| Push | Arcade button | white enamel with one huge glossy magenta arcade button in a black ring on the belly |
| Push | Chevrons down | black lacquer with thick magenta chevrons pointing down |

**Files:** raw frames in `assets/pixellab/new-pins/raw/`, 16 colours in `reduced/` (`tools/archive/pixellab-reduce.py`), every call logged in `assets/pixellab/new-pins/README.md` (tool, object id, slots, generations, balance).

**Then a picks page:** make the shop and 9x18 lane sprites the way `tools/pin-polish/polish.py` does, with hand touch-up at lane size, and replace the sketches on `labs/new-pin-designs/` with the takes (new storage key). Check 390x700 and 360x600 with no scrolling, push to `main`, send Josh the link and update `docs/BOARD.md`.

**Don't touch:** the game file, `play/`, or the rules in `tools/new-pins/build.py`. Nothing goes into the game before his picks and the animation round.
