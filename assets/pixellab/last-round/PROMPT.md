# The last PixelLab round (29 December 2026)

Josh, 29 December, 21:31: "I think we will cancel before jan 13 but I want to use my existing credits; anything worth spending them on in the game today? maybe improving any pins/gear that are a bit basic? adding animations?" Then "yes on start" at 21:37 to the eight plainest or look-alike pins and the four gear pieces drawn in code, with gear animations after that. "When we finish the pixellab credits, we can cancel the plan."

The ideas below are Claude's; he hasn't seen them. Two takes a pin, sixteen a piece of gear. About 200 credits are left; these two sheets cost about 10 each.

## Sheet 1: the pins
Create object, Pro, 1 direction, 48 px, 16 items. Style image `assets/pixellab/new-pins/ref/bell-48.png`.

**Shared description**

Pixel art game item: one bowling pin standing upright, flat front view, centred. Every item keeps exactly the same plain bowling pin silhouette: small round head, narrow neck, wide round belly, flat base. The subject is painted onto the pin and never changes its outline: no arms, nothing sticking out, no holes cut through. Bold chunky shapes, one main colour and one big mark, readable when tiny. Lit from the top left, one dark brown outline #2a160e all the way round, flat colour areas with one highlight and one shade, no dithering. No lettering. Never a bottle, no cork.

| Slot | Name | Words for the item |
|---|---|---|
| 0 | `piggy-face` | a bowling pin painted as a pink pig: two small dark eyes on the head, one big round pink snout with two nostrils in the middle of the belly, pale pink lower belly |
| 1 | `piggy-bank` | a bowling pin painted as a shiny pink china piggy bank: pig face with a snout on the head, one dark coin slot across the chest with half a gold coin in it, one white daisy on the belly |
| 2 | `encore-curtain` | a bowling pin painted as a theatre stage: deep red velvet curtains drawn back at both sides of the belly, bright yellow spotlight between them, gold fringe at the neck |
| 3 | `encore-microphone` | a bowling pin painted as an old stage microphone: silver mesh head, gold ring at the neck, glossy midnight purple belly with one big gold star |
| 4 | `twin-cherries` | a cream bowling pin with two big shiny red cherries side by side on the belly, joined by green stems that meet at the neck under one green leaf |
| 5 | `twin-peas` | a bowling pin painted as an open green pea pod: dark green sides, two big round bright green peas one above the other down the middle |
| 6 | `open-door` | a bowling pin painted dusty plum, with one tall open doorway on the belly, warm yellow light pouring out and the white door swung to one side |
| 7 | `open-window` | a bowling pin of warm brick red, with one big open window on the belly: white frame, two white shutters folded back, blue sky and one white cloud inside |
| 8 | `king-ermine` | a bowling pin painted as a king: gold crown band with red jewels on the head, face with a short brown beard at the neck, royal red robe on the belly with a wide white fur trim with black spots down the middle |
| 9 | `king-card` | a bowling pin painted as the king from a playing card: gold crown on the head, curled white beard, emerald green and gold diamond pattern robe, one big gold sceptre upright on the belly |
| 10 | `fare-taxi` | a bowling pin painted as a taxi: bright yellow all over, white roof light on the head, one wide band of black and white checks round the belly |
| 11 | `fare-streetcar` | a bowling pin painted as the front of an old red streetcar: cream roof on the head, two dark windows at the chest, one big round glowing headlight in the middle of a red belly |
| 12 | `spare-purse` | a bowling pin painted as an old coin purse: soft teal leather belly with stitched folds, one big gold clasp with two round balls at the neck |
| 13 | `spare-gumball` | a bowling pin painted as a gumball machine: red metal head, round glass belly full of big coloured gumballs, red base with one silver coin slot |
| 14 | `plate-offering` | a bowling pin of dark walnut wood, with one round wooden offering plate on the belly seen from above: wide brown rim, deep purple velvet in the middle, nothing on it |
| 15 | `plate-china` | a navy blue bowling pin, with one big white china dinner plate on the belly seen from above: a ring of blue pattern round the rim, plain white middle |

**Watch for:** piggy against Parachute and Re-spot, the curtain against Banner, the taxi against Runaway, the streetcar against Beacon, both kings against Captain, the open window against Furnace.

## Sheet 2: the gear
Create object, Pro, 1 direction, 32 px, 64 slots, 16 for each. Style image `assets/pixellab/gear-set/reduced/brake.png`.

**Shared description**

Pixel art game item icon, one object, centred, filling the canvas. Bold and chunky, lit from the top left, one dark brown outline #2a160e, rich shading in few flat colours, no dithering, no lettering, transparent background.

| Slots | Name | Words for the item |
|---|---|---|
| 0-15 | `trade` | two bowling pins side by side, one cream with red neck stripes and one blue, with two curved gold arrows circling them to swap places |
| 16-31 | `rerack` | a wooden bowling rack triangle seen from the front, thick polished oak frame with brass corners, holding ten white bowling pins with red stripes |
| 32-47 | `heater` | a small old coin operated electric heater, enamelled steel case with chrome trim, glowing orange bars behind a grille, one gold coin going into a slot on top |
| 48-63 | `rain` | an open red umbrella with a curved wooden handle, raindrops bouncing off the top, a small paper ticket tied to the handle |

## After
Frames read with `tools/backlog-pins/readshot.py`, reduced to 16 colours, sprites and a picks page beside today's art. Nothing goes in the game before his picks.

## Round 2, sheet 3: the pins that need another go
Josh's marks on `labs/last-round-designs/`, 29 December, 21:50. Same settings, shared description and style image as sheet 1.

| Slot | Name | Words for the item |
|---|---|---|
| 0 | `encore2-purple` | a bowling pin painted as closed theatre curtains: rich royal purple velvet in wide folds covering the whole belly, parted only a little in the middle to show one thin bright yellow line of light, thick gold trim across the bottom, gold cord at the neck |
| 1 | `encore2-swag` | a bowling pin painted as a theatre stage: rich purple velvet curtains, a scalloped gold fringe across the chest, a narrow gap in the middle with a small bright spotlight circle on the floor |
| 2 | `encore2-roses` | a rich royal purple bowling pin, with three big red roses with green leaves in a bunch on the belly, tied with one gold ribbon |
| 3 | `twin2-peas` | a bowling pin painted as an open pea pod: very dark green pod at both sides, two huge round bright lime peas side by side one above the other filling the belly, each with one white highlight, pale yellow green inside |
| 4 | `twin2-popsicle` | a bowling pin painted as a twin ice pop: bright orange, one deep groove straight down the middle making two matching halves, white frosty shine on each half, two pale wooden sticks at the base |
| 5 | `open2-frame` | a deep teal bowling pin, with one big thick square gold picture frame on the belly, empty inside with plain cream showing |
| 6 | `open2-book` | a dark red bowling pin, with one big open book on the belly: two wide white pages, thick black line down the middle, red ribbon |
| 7 | `open2-oyster` | a dark slate blue bowling pin, with one big open oyster shell on the belly, pale pink inside, one huge round white pearl in the middle |
| 8 | `open2-parasol` | a bowling pin painted as a big open beach parasol seen from above, filling the belly: six wide wedges in turn bright white and bright turquoise, small gold knob in the centre |
| 9 | `king2-crown` | a bowling pin painted as a king: the whole head is one very big shiny gold crown with five tall points and red jewels, face with brown beard at the neck, royal red robe, one narrow white fur strip with black spots down the middle of the belly |
| 10 | `king2-collar` | a bowling pin painted as a king: the whole head is one very big shiny gold crown with three tall points, small face, narrow white fur collar with black spots at the shoulders only, plain royal red robe with one big gold medallion |
| 11 | `spare2-meter` | a bowling pin painted as an old parking meter: rounded silver head with a glass window showing a red flag, dark blue neck, dark blue belly with one big silver coin slot plate |
| 12 | `spare2-stack` | a bowling pin painted as one tall stack of silver coins from base to neck, thick ridged edges, each coin clearly separate, two copper coins in the stack |
| 13 | `spare2-slots` | a bowling pin painted as a slot machine: chrome head, bright red belly, one wide white window with three big symbols, a red cherry, a gold bell and a blue seven sided gem |
| 14 | `spare2-tyre` | a bowling pin painted sky blue, with one big black car tyre on the belly seen from the side, thick white wall ring and a shiny chrome hubcap |
| 15 | `spare2-till` | a bowling pin painted as an old brass cash register: ornate brass body, round keys in two rows on the belly, one white pop up tab on the head, an open drawer at the base |

**Watch for:** the purple curtain against Kingpin's old green and Holdover, the pearl against Re-spot, the parasol against Twin, the slot machine against Beacon, the till against Collection plate.
