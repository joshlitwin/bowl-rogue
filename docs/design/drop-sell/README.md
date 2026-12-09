# Drop lab (8 December)

**Settled, 9 December.** Josh played the lab (his log: `josh-log-2026-12-09.txt`) and picked **Where a drop lands: Lands under your finger; How you sell: Sell on the card; Where gear sits: Gear beside the balls; Section labels: Off.** Those four are now the game's own behaviour (`labs/advancing-ten-pin/`, branch `game/shop-picks`), with the plain top-bar line when a held piece is over nothing it can drop on ("Drop it on a pin", "Drop it on another pin", "Drop it on your rack"). The game's own "tap a ring to read it" became the lab's card view: a tapped ring on a rack pin's card shows its name and rule with **Sell +$N** beside them (tap it again to close); the Sell chute and the gear case are gone from the counter top, which holds only the three pins.

The settings are retired: `tools/drop-sell-build.js` now builds the lab as the game's shop on the counter fixture with the Results log (one line per drag, a card's Sell, Undo, Reroll, New shop) and no settings sheet; `?drop=` and the rest are ignored, and the log lines no longer carry the settings. It is off the labs page. `tools/drop-sell-test.js` and `tools/drop-sell-shots.js` check it as it is now. Shots of the game's shop with the picks (`node tools/counter-shots.js <dir> rec,first,held,place,fit,sell,gear`, both phone sizes) are in `game-shots/`: at rest, the first-time starter shop (no balls or gear), a held pin over nothing, a held pin over a rack pin's body, a held power over a pin, a pin's card with a ring tapped and Sell, gear held from beside the balls. Everything below describes the lab as Josh played it.

Josh, 8 December, 21:00: "Shall we do a drop lab? We can put playtest agents through it as well as I'll try it." "Sell is in a weird place to me. I would never think to drag it there. Maybe we should change that behaviour altogether." "Labels seem to make sense - I worry that the gear is very prominent on that top shelf and it will be confusing."

What players hit in rounds 5 and 6 (`docs/playtests/2026-12-08-tour-r6/README.md`, `docs/playtests/2026-12-08-tour-r5/SHOP-R4.md`): a held piece is drawn above the finger and lands where it is drawn, so players who aim with the finger land on the pin behind, or on nothing. They learned to "aim low", and Undo saved them.

Page: `labs/drop-sell/index.html` (on the labs page under Waiting on a pick). It is the game's Pro shop counter, opened straight into the shop on the counter fixture (`tools/counter-fixture.js`: $25; Runner, Huddle, Burner; Lantern, Bomb, Slow; Big and Small balls; Catch net; the 5 pin a Runner with Quick growth and Head start). Everything else is the game: art, rules, prices, Undo, the readouts.

## The settings
Open them with **⚙ Lab** (where New run is in the game), or set them in the URL: `?drop=today|finger|short&sell=chute|finger|card&gear=shelf|balls&labels=off|on`. The URL wins; without it the page keeps the last ones picked. Each setting has **Pick** and **Not this** (one tap: Missed where I aimed, Felt laggy, Can't find Sell, Too busy, Not my look).

**Where a drop lands** (`drop=`)
- **Today: lands where the piece floats** (`today`): unchanged. A pin floats 36 px above the finger and lands where its base is drawn.
- **Lands under your finger** (`finger`): the target is the pin under the finger: any part of a rack pin's drawn body or its spot counts, and where two overlap the front one wins (then 6 px of slack, then the nearest pin within 18 px). The held pin is still drawn a little above the finger (its base 16 px up; a ring, ball or gear just clear of the fingertip) so it isn't hidden, but the target ring and the readout follow the finger.
- **Short lift** (`short`): the piece floats only 12 px above the finger (a third of today's lift) and lands where it floats.

**How you sell** (`sell=`)
- **Today: the Sell chute on the shelf** (`chute`): unchanged.
- **Sell box by your finger** (`finger`): no chute on the shelf (the pins and gear case take its room). When you lift one of your pin's powers out of its card, a Sell box with "Sell +$N" slides up over the buttons, right under the rack. A drop there sells when the finger or the piece is over it. (Your ball and gear can't be dragged in the game, so only powers sell.)
- **Sell on the card** (`card`): no chute and no drop zone. Tap a pin on your rack, then tap one of its powers in the card: that power's name, rule and a **Sell +$N** button show under the rings (tap the power again to close). Nothing shows until a power is tapped (Josh's earlier rule). Dragging a power still moves it.

**Where gear sits** (`gear=`)
- **Today: gear case on the pin shelf** (`shelf`).
- **Gear beside the balls** (`balls`): the gear stands on the balls' rail, third in the row, its name under it and its price on the same line as the balls'. The pin shelf holds only pins.

**Section labels** (`labels=`)
- **Off (today)**.
- **On**: small plain labels in Jost, the dim chalk colour, no boxes: "Pins" over the pin shelf and "Gear" over the case (in the dark strip at the top of the window, past the trophies), "Powers" by the dish, "Balls" by the ball rack, "Gear" by the gear when it sits beside the balls, and on the rack "Your ball" over the empty ball spot and "Your gear" over the empty gear shelf (only while empty; hidden while a piece is held). They take a 12 px line between the name tags and the prices; the rack gives up the room.

**In every setting**
- When a held piece is over nothing it can drop on, the top bar says so: "Drop it on a pin", "Drop it on another pin" (your own pin), "Drop it on your rack" (a ball or gear), "Drop it on a pin, or Sell" (a power from your pin's card); "Sell takes powers only" when a pin is over the chute. The name and price stay while the piece is still near where it was lifted.
- Reroll dims when it costs more than the cash.
- **New shop** (where Next game is) deals the fixture again.

## Results log
**Copy** in the ⚙ Lab sheet; kept in `localStorage` under `dropsell-log` (settings under `dropsell-set`). One line per drag:
`21:23:24 drop=today sell=chute gear=shelf labels=off | drag | held: pin Runner $6 | let go: on 1 pin (headpin) (its body) (194,564) | landed: 5 pin [Level up · $6] | Level up · $6 done | NOT the pin under the finger`
(time, the four settings, what was held, what was under the finger when it let go and where, what it landed on and the readout, what it bought or why it was refused, and a flag when it landed on a different pin from the one under the finger). Also lines for Undo, Reroll, New shop, a power's card opened and sold, every setting changed, Pick and Not this, and the page opening (screen size).

The game's own storage (`advten-*`) is kept in memory in the lab, so trying it never touches a run or progress in the game; it also has no tab lock, no progress gate, no tips and no coach.

## For playtest agents
`PAGE=labs/drop-sell/index.html QS='?drop=finger&sell=card&gear=balls&labels=on' node tools/shop-play.js <player> start` opens the lab at that combo (the lab's own shop; shop-play's set-up is skipped). Later commands need no PAGE or QS. `node tools/shop-play.js <player> log` prints the lab's Results log. Without PAGE, shop-play is unchanged.

## How it is built
`node tools/drop-sell-build.js` writes the page from the game file by exact replacements (each must match once, or it stops), so it can be rebuilt after the game's shop changes; the lab's sheet and log are `tools/drop-sell-lab.html`.

## What was tested
- `node tools/drop-sell-test.js` (jsdom, 258 checks): all 36 combos open in the shop with no page error, read the URL, show the chute only as the chute, put the gear in the balls' row only with `gear=balls`, show the six labels only with `labels=on`. The Runner with the finger on the 5 pin's body: Level up there with Lands under your finger, not with today or Short lift; the finger on the 7 pin's foot lands there with finger and Short lift. The plain readouts. Reroll dims. The Sell box hidden at rest, up with "+$N" while a power is held, sells, gone after, in all three drop settings. Sell on the card: nothing before the tap; name, rule, Sell after; sells; Undo brings it back. Gear from beside the balls bought by a drop on the rack. New shop deals again, Undo off. No `advten-` keys reach the real storage.
- `node tools/drop-sell-shots.js` (Chrome, real touch through puppeteer's touchscreen, 390x700 and 360x600): every look-changing combo (sell × gear × labels) with no scrolling, nothing off the screen, and no label over a price, name, tag, piece, the Sell chute or the trophies; a held drag in each drop setting, then the drop: with Lands under your finger the Runner dropped with the finger on the 5 pin's body levelled it up, and Lantern dropped with the finger on the 3 pin's body fitted there; today they didn't (the finger 36 px below the 5 pin's foot, "aiming low", is what lands today; the log shows it as the headpin's body); Short lift landed the Lantern on the 3 pin and the Runner on the pin behind the 5 pin. The Sell box sold; the card's Sell sold; gear from beside the balls bought; the ⚙ Lab sheet fits without scrolling at both sizes with the Not this reasons open.
- `tools/shop-play.js` with `PAGE=`/`QS=` (a touch drag landed and logged), and without them (the game's shop as before).
- Screenshots looked at: `shots/` here (held drags in each drop setting, the Sell box, a power's card with Sell, gear held from beside the balls, three shop combos with labels, the settings sheet).

## Not tested
- Real touch on an iPhone and iOS Safari (only Chrome's emulated touch). Where a real thumb covers the piece, and whether 16 px of lift is enough to see the pin under it, only Josh can say.
- Motion feel: how the Sell box sliding up over the buttons feels, and the jump when a target changes under the finger between overlapping pins.
- Many trophies: with labels on, five or more trophies in the strip push "Pins" right and could meet "Gear" over the case (the fixture has one).
- The labels and the gear beside the balls in the first-time shop (no balls or gear open), which the lab never shows.
