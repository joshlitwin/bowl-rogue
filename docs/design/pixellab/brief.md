# PixelLab brief: gear, boss crests, pin icons (13 December)

Subjects signed off by Josh on 13 December (picture-subjects log, 15:21 and 15:29; `docs/decisions/look-and-art.md`). Source: `tools/picture-subjects/subjects.json`; edit there, then regenerate this file.

## Style recipe (all three sets, so they read as one family)
- Josh's reference: the brass lane bell, `docs/design/pixellab/style-ref-brass-bell-1.png` and `-2.png`. Pass them as the style image.
- Chunky pixel art, one object, three-quarter view, lit from the top left, a single dark outline `#2a160e`, 6 to 8 warm colours, no dithering, no background, no text or numbers.
- Generate at 32x32. Keep the raw 32 px frame; reduce colours to 8 at most (`correct_pixelart`, or by hand) and keep both.
- Economy: check the balance first, say what a set will cost, batch a set into as few calls as possible, one take per subject (a second take only for ones that fail), and stop at half of what is left.
- Order: the style test (four gear pieces), then gear, then boss crest mascots, then pin icons. Josh picks after each set before the next one starts.

## Gear (15): shop icons

| Key | Name | What it does | Picture |
|---|---|---|---|
| `overtime` | Overtime | 12 frames a game, but a pin that crosses the red line costs twice its value. | A silver stopwatch with its hand past twelve |
| `stand` | Last stand | A pin about to cross the red line waits on it for one frame, still growing. | Two brass posts with a red rope between them |
| `hothouse` | Hothouse | Pins that double get Growth +1 (2 → 3) on the red-line row and the one behind it. | A seedling under a glass dome |
| `rebound` | Rebound | After a strike, pins come back worth half what they fell at, up to 16. | A coiled steel spring |
| `rush` | Rush | Pins advance two rows a frame. A pin that advances grows twice that frame. | A conveyor belt with arrows on it |
| `brake` | Brake | Once a game: press Brake, then throw. Pins grow but don’t advance that frame. | A red hand-brake lever |
| `deepnet` | Catcher’s mitt | Three a game: a pin that crosses the red line costs nothing. | A leather catcher’s mitt |
| `headline` | Headliner | The best pin each ball knocks down counts twice. | A marquee sign rimmed with light bulbs |
| `night` | Night shift | From frame 6 on, every pin gets Growth +1 (2 → 3). | A steaming mug of coffee |
| `jar` | Tip jar | After each game you win: +$1 for every $5 you have, up to $4. | A glass tip jar with coins in it |
| `punch` | Punch card | Your first reroll in each shop is free. | A punch card with one hole punched |
| `seedb` | Seed bag | Pins the ball hits come back worth 2. | A burlap seed sack, tied at the top |
| `wedges` | Wedges | Three a game: tap a pin, then Hold. It doesn’t advance this frame. | A yellow rubber doorstop wedge, side on, with no door |
| `livewood` | Light pins | Pins knock each other down more easily. Replaces Heavy pins. | A feather |
| `deadwood` | Heavy pins | Pins barely knock each other down. Replaces Light pins. | A cast-iron weight |

## Boss crest mascots (16)

The felt-patch crest frame stays as the game draws it (`bossCrest`); PixelLab draws only the mascot's head and shoulders, facing three-quarter, to sit inside it. Mascots, not cute: a varsity team emblem.

| Key | Boss | Rule | Mascot |
|---|---|---|---|
| `short` | Short line | The red line is one row closer to the pins. A pin that crosses costs half its value. | Alligator |
| `sweep` | Sweep bar | After frame 5, a bar sweeps standing pins to the back. | Ram |
| `bolted` | Bolted rack | Only the ball or a hard hit knocks a pin down. Bombs can’t. | Bear |
| `tentacle` | Mop bucket | A mop bucket rolls out and advances each frame. It stops the ball. | Mop bucket |
| `quota` | Pin quota | A ball scores only if it knocks down 3 or more pins. | Wolf |
| `flat` | Flat rate | Growth above 2 counts 1 less: Growth 3 is 2, Growth 5 is 4. | Sloth |
| `cold` | Cold lane | No pin’s Growth goes above 2. | Polar bear |
| `fine` | Gutter fine | A ball that knocks nothing down costs a tenth of the target. | Vulture |
| `pick` | Pickpocket | After each frame, your most valuable standing pin loses half its value. | Raccoon |
| `early` | Early close | The game ends after frame 8. | Rooster |
| `ceil` | Low ceiling | No pin grows past 16. | Bat |
| `steep` | Steep toll | A pin that crosses the red line costs 3 times its value. | Mountain eagle |
| `single` | Single count | Only fallen pins’ own values score. Nothing adds points. | Turtle |
| `shuffle` | Shuffle | After each frame, the standing pins swap places. | Fox |
| `side` | One side | One side of the approach is closed. | Crab |
| `bare` | Bare rack | Pins that fall come back worth 1, whatever would raise them. | Locust |

## Pin icons (47; Plain pin has none on purpose)

One icon per pin type, for the tap card and the shop. How the icon sits on the pin itself is still open; the icon is the same either way.

| Key | Pin | What it does | Picture |
|---|---|---|---|
| `runner` | Runner pin | Advances two rows a frame. Growth 4, up to 32. | A running shoe |
| `anchor` | Anchor pin | Never advances. Growth 2, up to 32. | A ship's anchor |
| `glass` | Glass pin | Growth 3, up to 81. Falls if any pin touches it. | A crystal goblet |
| `huddle` | Huddle pin | Fallen pins come back around it, worth 2. | A candle flame with moths around it |
| `crown` | Crown pin | On a strike, if it’s worth 16 or more, it scores 3 times its value. | A gold crown |
| `king` | Kingpin | If it’s the only pin you knock down, the standing pins score too, up to +60. They stay standing. It comes back on its spot. | A chess king |
| `mirror` | Mirror pin | After each ball, it copies the value of the best pin next to it, if that’s more. Not other Mirrors. | A hand mirror |
| `twin` | Twin pin | Comes back worth half the best pin that fell with it, up to 8. | Twin cherries on one stem |
| `echo` | Echo pin | When it falls, fallen pins next to it count again. | A tuning fork |
| `encore` | Encore pin | Knocked down on frame 7 or later: every pin that fell counts again. | Stage curtains, parted |
| `ringer` | Charity pin | When it falls, standing pins next to it add their value too. They stay up. | A charity box with a coin slot |
| `sleeper` | Survivor pin | Left standing when pins fall: it grows once more. Up to 32. | A life ring |
| `runaway` | Runaway pin | When it crosses the red line, you gain its value instead of losing it, up to 32. | A bundle on a stick |
| `tall` | Tall pin | While it stands, pins next to it can grow past 32, up to 128. | A stepladder |
| `veteran` | Veteran pin | Each time it falls, it comes back worth 1 more for the rest of the run, up to 6. | A service medal |
| `pennant` | Pennant pin | While it stands, pins next to it get Growth +1 for each boss beaten this run, up to +3. | A felt pennant |
| `fuse` | Fuse pin | Crosses the red line free, and if pins fell that frame, doubles every standing pin, up to its limit. | A stick of dynamite with a lit fuse |
| `burner` | Burner pin | The first time it falls in a game, standing pins within 2½ spaces grow once more. Then it’s out for the game. | A glowing lump of charcoal |
| `gutter` | Gutter pin | On a game’s first two gutter balls, it falls and standing pins next to it add their value. | A drain grate |
| `target` | Target pin | If the ball hits it first, the pins left standing next to it grow an extra time. | An archery target |
| `landslide` | Landslide pin | When it falls with 5 or more other pins, they all come back worth 2. | A pile of tumbling rocks |
| `fading` | Fading pin | Growth 4, up to 32. After 6 falls it’s a plain pin. | A ghost |
| `furnace` | Furnace pin | Starts each game and comes back worth 1. Each pin you sell while you own it adds 2, up to 6. | A brick furnace with its door open |
| `breakaway` | Parachute pin | While it stands, pins that cross the red line cost nothing and come back worth half what they crossed at, up to 8. | A parachute |
| `prize` | Prize fund pin | While it stands, every pin can grow 8 past its limit for every $5 you have, up to +32. | A stack of banknotes |
| `forfeit` | Forfeit pin | When it falls, it’s out for the game. From then on, every pin gets Growth +1 for each pin out for the game, up to +1. | A white flag |
| `doubles` | Doubles pin | When it falls, the best other pin rule that paid this frame pays again. Not rare pins. | A pair of dice |
| `channel` | Lucky pin | While it stands, a game’s second miss grow the board too. | A lucky horseshoe |
| `dwood` | Piggy bank pin | While it stands, each pin that crosses the red line adds its value to this one, up to 128. | A piggy bank |
| `respot` | Re-spot pin | Once a game: when it falls in a strike, every pin goes back on its own spot, worth half what it was (up to 16). | A pool rack triangle |
| `legacy` | Relay pin | When it falls, pins that fall next to it come back worth 1 more for the rest of the run, up to 2 more. | A relay baton |
| `messenger` | Share pin | Pins it knocks down score its value, if that’s more than theirs. Up to 3 a frame. | A pizza with slices pulled out |
| `foul` | Foul line pin | While it stands, pins knocked down on the red-line row score three times. Pins that cross cost three times. | A referee's whistle |
| `openf` | Open frame pin | Each frame that isn’t a strike, standing pins next to it grow once more. | An open window |
| `rake` | Rake pin | When it falls, every standing pin goes back to the back row, keeping its value. Then it’s out for the game. | A garden rake |
| `bench` | Bench pin | Doesn’t advance in a game’s first three frames. | A park bench |
| `rookie` | Student pin | Each time it falls, it comes back worth 1 more, for the rest of the game, up to 6. | A sharpened pencil |
| `edge` | Edge pin | On a gutter ball, it falls and scores its own value. | A diving board |
| `quick` | Quick growth | Growth +1 (2 → 3), and the pin can grow to 64, not 32. | A beanstalk |
| `head` | Head start | Comes back worth 4, not 1, each game and each time it’s set back up. | A lightning bolt |
| `lantern` | Lantern | While it stands, pins next to it get Growth +1 (2 → 3). | A lantern |
| `slow` | Slow | Advances only every 2nd frame. Still grows every frame. | A snail shell |
| `shield` | Shield | Stands through 1 hit. When it does, it scores 3 times its value. Refills each game and when it comes back. | A shield |
| `bomb` | Bomb | When it falls, pins next to it fall too and count 1½ times their value. | A round bomb with a short fuse |
| `toll` | Fare | Knocked down on the red-line row: +$1. All Fares together: up to $3 a game. | A transit token |
| `kick` | Kickback | When this pin falls, it flies off harder and knocks pins down more easily. | A boot mid-kick |
| `pull` | Pull back | When it falls, standing pins next to it go back two rows. | A slingshot pulled back |
