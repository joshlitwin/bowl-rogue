# Gear art, round 5 (3 December)

Josh on round 4: "All the gear icons are messy and unreadable. Can you put a team of visual designers on the next round?"

Sheet: `labs/gear-art-5/`. Nothing is wired to the game.

## What changed in the approach
Rounds 1 to 4 drew most pieces as small scenes (several pins, a net with pins in it, a dial) in shapes painted at the size shown, then changed the finish. At the sizes gear shows (22 CSS px in Your rack, the strips and Run over; 26 on the shop's tag; 33 on Brake; 40 in the prize counter) the scenes turn to mush whatever the finish. This round every piece is one object or one symbol, placed by hand pixel by pixel, and judged at 22 and 26 first. Detail at 40 is a bonus.

## The three directions
Each was drawn from its own brief, one after another, and not revised toward the others. No subagent tool was available in this session, so one designer did all three in turn.

### Bold objects
Brief: one whole object per piece and nothing else, on a 13×13 grid (26 px on the tag, so one art pixel is two screen pixels), in the pins' look: the pins' white and red, four tones per material, light from the upper left, the pins' brown outline (#3b261c) all round. No backing.
Drawings: Lane bell a gold hanging bell; Harvest bell a copper hand bell with a wooden handle (a pair with Lane bell, but a different silhouette and metal); Strike chain two big links; Home rack the full triangle from above; Overtime a stopwatch; Last stand a shield with a red band; Hothouse a glass dome over a sprout; Catch net a net strung between two posts; Deep net a deep bag net on a hoop; Rebound a U-turn arrow; Full front three pins on the red line; Steady hands the timing bar with a wide green zone; Slow breath an hourglass; Strong wrist a ball with a hooking arrow; Rush two chevrons; Brake a stop sign; Short strike a scorecard X; Seed a sprout from a seed; Wedges a pin with a wedge at its foot; Live wood a white pin with a lightning bolt; Dead wood a grey pin lying on the deck; Front line a broom; Split pick two pins far apart.

### Build badges
Brief: a card-game tag system. The badge's shape and colour say the build: strike a red square, ripen a green circle, harvest an amber shield, any build a blue ribbon with two tails. Inside, one cream symbol (9×9) with a drop shadow. The symbol says the piece; the badge says the family. Same 13×13 grid and outline.
The pairs read through the system: Lane bell and Harvest bell are the same bell on a red square and an amber shield; Catch net and Deep net the same net, shallow and deep; Live wood a pin with sparks on a red square, Dead wood a hollow pin standing still on an amber shield.

### Close crops on tiles
Brief: bigger art, cropped close. A 16×16 grid; the object fills the frame and runs off the edges where that helps (the split's two pins cut by the edges, the bell's lip, the net's bag). Each sits on a square tile in a dark tone of its build's colour so a lit object pops. Shown at 32 px on the shop's tag, so the tag mock is 8 px taller (64 instead of 56); everywhere else it scales to the slot (22, 33, 40).

The sheet also has **In the game now** (today's shaded objects, drawn at each size) for comparison.

## Readability review
Method: every direction drawn at 26 px on the tag's paper, shuffled and numbered with no names, then read cold: what is it, what might it do. This was done by the same designer, not a fresh agent (none could be started here), so it is weaker than a truly blind pass. A number check backs it up: each icon drawn at 22 px on the tag colour, blurred one pixel, and compared with every other; the closest pairs are the ones most likely to be confused.

### First pass: what failed
- **Bold objects**: Catch net and Deep net read as skulls (two square holes under the hoop), and Deep net was the same white downward triangle as Home rack. Harvest bell read as a funnel. Dead wood (a cracked grey pin) read as a grenade. Weak: Steady hands (a battery), Strong wrist (thin arrow), Wedges.
- **Build badges**: Steady hands read as a face, Overtime as an apple, Strong wrist as a snail; Front line, Full front and Live wood were muddles. The any-build hexagon read as a circle, so blue and green badges differed by colour only. Weak: Split pick (two eyes in a round badge), Rebound (a question mark), Dead wood (an 8).
- **Close crops on tiles**: Live wood and Dead wood (two pin bellies meeting) read as bow ties; Full front (three bellies cropped) as teeth; Home rack was a muddle; Strong wrist's dark ball vanished on the dark blue tile; Harvest bell's wheat read as flames.

### What was fixed
- Bold objects: Catch net became a net strung between two posts (wide and low); Deep net a round-bottomed deep bag with small holes, no longer a triangle; Harvest bell the full bell body under a wooden handle; Dead wood a grey pin lying on the deck; Steady hands got a pointer on its needle.
- Build badges: new symbols for Steady hands (a bar with a wide block and a needle gap), Overtime (an open clock face with hands), Strong wrist (a bending arrow), Front line (a bolder broom), Full front (three whole pins), Live wood (a pin with sparks), Dead wood (a hollow pin on a line). The any-build badge became a ribbon with two tails, so all four badges differ in shape as well as colour.
- Close crops: Live wood is one pin with a spark, Dead wood one grey pin lying on the deck; Full front three whole pins on the red line; Home rack ten pin heads in a clean triangle; Strong wrist's ball is red; Harvest bell is a copper bell with a green band.

### Second pass: still weakest
- Bold objects: Dead wood (reads as a grey lying shape until you know it is a pin), Steady hands (could still be a battery), Wedges.
- Build badges: Steady hands is abstract; Wedges and Full front are cramped in the shield; Hothouse reads as a dome or a temple. Badge pairs within a build are the closest by the number check (Strike chain and Short strike, Catch net and Deep net), as the system intends: the symbol has to carry the difference.
- Close crops: Dead wood, Steady hands (a battery), Harvest bell (a cone).
- Number check, median distance between pieces (higher is easier to tell apart): Bold objects 85, Build badges 96, Close crops 109. The crops' tiles add colour; the badges' frames group pieces by build, which helps the family but not the piece.

## On the sheet
Tabs: In the game now, Bold objects, Build badges, Close crops on tiles. For the picked piece: the shop's gear tray and tag at true size, a close-up with the rule, and the piece at 22, 33 and 40. Below, the whole set twice: at 26 on the tag's paper and at 22 on the rack's dark. Yes / Maybe / No for each look, with reasons on No (messy, unreadable, not my look: Josh's own words for round 4); Needs another go per piece; Copy log. Checked at 390×700 and 360×600 with headless Chrome on every tab, with No and its reasons open: nothing scrolls or is cut off. Real touch input is untested.

## Notes for wiring
- The round 5 drawings are fixed pixel grids, not shapes painted at each size. On a phone (3 device pixels per CSS pixel) a 13-pixel drawing at 22 px is about 5 device pixels per art pixel, close enough to even; on a 2x screen it is uneven. Close crops at 22 is 16 pixels at 1.375 each.
- Close crops need the shop's gear tag 8 px taller (64) to show the art at 32.


## Josh's pick (3 December, labs/picks/)
Bold objects. In the game since the same evening (`GEARBOLD` in labs/advancing-ten-pin/).
