# Drop lab playtest (8 December, night)

Three returning players who had "never worked out the shop" played `labs/drop-sell/` through `tools/shop-play.js` (PAGE/QS), each in two setting combos, with the held-drag screenshot. The same six tasks in each part: a power on the front pin, a shop pin on a back corner, a level up, sell a power, move a power, buy and take back. They were also asked to quote any wording that read stiff or machine-made. Real touch wasn't tested. Reports were handed back as text (key points below).

| Player | Part 1 | Part 2 |
|---|---|---|
| Tess, casual | Today (lift, chute, gear on shelf, no labels) | Under the finger, sell on the card, gear by the balls, labels |
| Marco, deckbuilder | Short lift, sell box by the finger, gear by the balls, labels | Today |
| Pat, league bowler | Under the finger, sell on the card, gear by the balls, labels | Short lift, sell box by the finger, gear by the balls, labels |

## Where a drop lands
| Setting | First-try drops (power, shop pin, level up, move) | Misses |
|---|---|---|
| **Under the finger** (Tess, Pat) | 8 of 8 | 0 ("a see-through copy of the pin showed where it would go", Tess) |
| Short lift (Marco, Pat) | 5 of 8 | pins land by their foot, rings by the pin's middle: "that tripped me up" (Pat) |
| Today (Tess, Marco) | 2 of 8 | wrong pin or nothing: Tess's first ring and pin, Marco's front pin, back corner (3 tries), level up (Place on the pin behind), and a move where "the ghost was literally over one pin while a different pin lit up" |

## Selling
- **The real problem in every setting:** a ring can't be dragged off a pin on the rack; touching it picks up the whole pin ("Drop it on another pin"), and only a ring dragged out of the pin's card sells. Nothing says so (all three).
- **Chute (today):** found because it's always on screen (Tess 2 tries, Marco 2); "something I expected from Balatro" (Marco). A whole pin held over it felt risky (Tess).
- **Box by the finger:** Pat found it on his second try and liked "the big Sell strip across the bottom, shown only while I'm holding something"; Marco gave up (it only shows mid-drag, after the card trick). The held ring covers its "+$N".
- **Sell on the card:** Tess and Pat found the button but it never sold for them. **Harness artifact, fixed:** the tool relays the page out between calls (headless Chrome is 500 wide between calls), the card was redrawn and lost the opened ring, and the tap landed on the shelf behind. The card now keeps the opened ring through a relayout (game and lab), and the button sells under Chrome touch and mouse. On a phone there was no relayout, so the button worked there; it wasn't re-tested with players.

## Gear and labels
- Labels on: "told me what the dashed oval and the bar on the lane were for" (Tess); "Part 1 is better because of its labels" (Marco); Pat bought ball and gear first try with them.
- Gear on the pin shelf "made it look like a pin-type thing" (Tess). Beside the balls: no one confused it.
- Bought gear shrinks to a small picture on the rack and loses its label; it can't be picked up (Pat).

## Words they flagged (all three unless named)
"Fit · $5" ("fit what?"; "Add ring", "Put on"); "Place · $4" ("Swap in", "Put here"); "Drop it on a pin, or Sell" (capital S mid-sentence); "Growth 4, up to 32" and "(Growth 2)" ("spec sheet", "says the same thing twice in two languages"); "(L1 → L2)" and "Growth +1 (2 → 3)" ("dev notation"); "+half its value" (Rent: whose value?); "More on a pin: reaches further" (Lantern: "note-taking shorthand"); "house ball" (the spot says "Your ball"); Catch net's "the red line… costs nothing" (no red line in the shop; costs what?); "UNCOMMON" (pale, shouting); "Reroll $2 next $3" ("reads like a typo"; "Reroll $2 (then $3)"); "Won +$9" (doubled up); "Mult" (Pat, Tess).

## Also
- Moving a power costs money with no warning until mid-drag (Tess, Pat, Marco); Josh: fine to learn by doing.
- The top bar's icons shift sideways when cash drops to one digit (Tess, Pat).
- Tool fixes from this round: a second `start` keeps the earlier shots (`shots-1`), so a two-part test no longer overwrites part 1.
