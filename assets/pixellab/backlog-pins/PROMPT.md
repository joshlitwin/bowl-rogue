# PixelLab round for the seven new pieces (27 December 2026)

Josh, 27 December, 09:36, with his marks on `labs/backlog-pin-designs/`: "Let's use PixelLab for a round to up the definition". His marks are in `docs/decisions/look-and-art.md`. Every Last call sketch got a No, so its four ideas here are new and Claude's; he hasn't seen them.

**Cost:** two sheets, about 10 generations each. Read the balance before and after. Don't buy a third without asking.

## Sheet 1: the pins
Pro, create object, 1 direction, 48 px canvas, **sidescroller** view, transparent background, 16 items. Style image `assets/pixellab/new-pins/ref/bell-48.png` (the padded bell every pin was made with).

**Shared description**

Pixel art game item: one bowling pin standing upright, flat front view, centred. Every item keeps exactly the same plain bowling pin silhouette: small round head, narrow neck, wide round belly, flat base. The subject is painted onto the pin and never changes its outline: no arms, no hats wider than the head, nothing sticking out, no holes cut through. Bold chunky shapes, one main colour and one big mark, readable when tiny. Lit from the top left, one dark brown outline #2a160e all the way round, flat colour areas with one highlight and one shade, no dithering. No lettering. Never a bottle, no cork.

| Slot | Name | Words for the item |
|---|---|---|
| 0 | `picket-a` | a bowling pin painted plain sky blue, with one simple white picket fence across the belly: four wide white boards with pointed tops and a single rail. Nothing else |
| 1 | `picket-b` | a bowling pin painted plain grass green, with one simple white picket fence across the belly: four wide white boards with pointed tops and a single rail. Nothing else |
| 2 | `captain-a` | a bowling pin painted as an old ship's captain: white peaked cap with a gold band on the head, short white beard at the neck, navy blue coat on the belly with two rows of big gold buttons |
| 3 | `captain-b` | a bowling pin painted as a ship's captain: white cap with a black peak, weathered face, white beard, deep navy double-breasted coat with four large gold buttons and a gold trim at the base |
| 4 | `captain-hockey` | a bowling pin painted as a hockey player: teal helmet on the head, teal sweater on the belly with one wide white stripe and one wide orange stripe near the base |
| 5 | `leadoff-a` | a bowling pin painted as a baseball batter: glossy red batting helmet on the head, face at the neck, white uniform on the belly with thin navy pinstripes and a black belt with a gold buckle |
| 6 | `leadoff-b` | a bowling pin painted as a baseball player ready to bat: red helmet, red collar, white uniform with bold navy pinstripes, a red belt low on the belly |
| 7 | `early-robin-a` | a bowling pin painted as a robin: brown cap and wings at the sides, small yellow beak, black eyes, big bright orange breast, white lower belly |
| 8 | `early-robin-b` | a bowling pin painted as a robin seen from the front: orange face and breast in one bold shape, slate brown back showing at both edges, cream lower belly, short yellow beak |
| 9 | `early-sunrise` | a bowling pin painted as a sunrise: navy night on the head, violet neck, pink and orange sky, one big yellow half sun on the belly, dark green hill at the base |
| 10 | `banner-champion` | a bowling pin of pale polished wood with one crimson banner hanging on the belly, gold rod at the top, swallowtail bottom with gold edging, one big gold star |
| 11 | `banner-flags` | a cream bowling pin with two strings of big triangular party flags round the belly, flags in red, blue and yellow, few and large |
| 12 | `lastcall-bellhop` | a bowling pin painted as a hotel bellhop: round plum red pillbox hat with a gold band on the head, face at the neck, plum red jacket on the belly with one curved row of big brass buttons |
| 13 | `lastcall-conductor` | a bowling pin painted as a night train conductor: dark green cap with a gold badge, grey moustache, dark green coat, one big gold pocket watch with a white face on the belly |
| 14 | `lastcall-hourglass` | a bowling pin painted as an hourglass: dark wood head and base, pale blue glass, the last few grains falling at the neck, a big heap of golden sand filling the belly |
| 15 | `lastcall-extinguisher` | a bowling pin painted as a fire extinguisher: black valve head with a silver pin, short black collar, glossy scarlet belly with one plain cream label |

**Watch for:** the two captains against Bomb and Kingpin, the conductor against the captain, the bellhop against Twin and Collection plate, the hourglass against Mirror, the extinguisher against Beacon and Fuse. `near()` in `tools/new-pins/ideas.py` gives the distances.

## Sheet 2: the Overkill gear
Pro, create object, 1 direction, 32 px canvas, sidescroller view, transparent background. Style image `assets/pixellab/gear-set/reduced/brake.png`. Dial past the red was his only Maybe.

Pixel art game item: one round brass pressure gauge, flat front view, centred, filling the canvas. Thick brass rim, cream face, a green arc on the left and a wide red arc on the right, one bold black needle pushed past the end of the red. Bold and chunky, lit from the top left, one dark brown outline #2a160e, 7 flat colours, no dithering, no lettering, no numbers.

Variations, if it takes a list: the gauge alone; the gauge with a cracked glass; the gauge with one gold coin leaning on it; the gauge with a puff of white steam at the top right.

## After
Raw frames in `raw/`, 16 colours in `reduced/` (`tools/archive/pixellab-reduce.py`), the calls logged in a `README.md` here. Shop and lane sprites as in `tools/new-pins/takes.py`, the 9x18 lane ones touched up by hand. Then round 2 on `labs/backlog-pin-designs/`, beside the sketch each came from. Nothing goes in the game before his picks and the animation round.
