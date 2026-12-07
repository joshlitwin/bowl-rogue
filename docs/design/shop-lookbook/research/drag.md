# Drag-to-build shops: synthesis

17 examples in `drag.json`: 5 auto-battlers, 2 backpack and inventory, 4 board and tile builders, 2 deckbuilders with placement, 4 mobile. Ultrapool is left out because shop-feel round 3 already covered it.

## Layouts that work on a portrait phone

**Two bands, one direction.** The examples that read best stack the offers and the build as two bands with a short, straight drag between them. Super Auto Pets puts the shop under the team and you drag up. Hearthstone Battlegrounds and Card Crawl put the offers above and you drag down, which is our order. Clash Royale and Marvel Snap, both built for phones, use the same two-band shape with the hand at the bottom. A side-by-side layout (Backpack Battles, Loop Hero's gear panel) needs landscape width we don't have.

**The build never goes under the shop.** Underlords launched with large shop tiles that covered the board, and Valve added a smaller shop so players could see their board while buying. Balatro keeps the owned row on top and always visible. All ten rack spots should stay in view and full size while Josh is choosing.

**Sell lives at the far end, or inside the shop.** There are two good places for Sell. Hearthstone Battlegrounds puts it at the opposite end from the buy drop (drag onto Bob), so direction alone tells buying from selling. TFT and Card Crawl use the shop itself as the sell target, so money lives in one band. Either way, Sell is never in the path of a rack-to-rack move.

## How the best ones show held item, target, result and price

- **Held item:** lifted clear of the finger. Backpack Battles had to add a Picking Offset setting after launch because fingers hid small items.
- **Valid targets:** the rule is shown before the drag and again on the board. Loop Hero prints placement marks on each card. Dicey Dungeons prints on each slot the value it accepts. Clash Royale shades ground where you can't deploy. Highlight only the valid spots and let the rest go dim, with no explanation text.
- **Result:** shown at the target as well as in a readout. Islanders previews the points at the hovered spot, Dorfromantik colours the held tile's edges white or red, and Underlords brightened its combine marker so you know before buying that a duplicate will upgrade. For us that means a ghost pin or level mark in the hovered spot, alongside the fixed readout.
- **Price and can't-afford:** the cost sits on the item's corner and the wallet sits next to the offers (Clash Royale's elixir bar under the hand, Marvel Snap's energy counter, TFT's gold beside its shop). Balatro also shows the slot count (4/5) and the current reroll price, so "is there room" and "what does it cost" need no tap. None of my sources said how unaffordable items are drawn, so that is still open.

## Three anti-patterns

1. **A sell zone in the path of rearranging.** After Balatro's mobile launch, players reported selling jokers by accident while reordering them, when cards slid into the Sell area.
2. **A shop that hides the build.** Underlords' first layout covered the board with large tiles, which made it read as a clumsy port.
3. **Drag-only juggling when space is full.** The Bazaar's reviewer called the UI the weakest part of the game. They cited no multi-select, swaps that fail between items of different sizes, and slow transitions. We avoid this if Replace, Level up and Sell are always one direct drop, with no step to free a spot first, and the shop opens and closes quickly.

## Put these in front of Josh first

1. **Hearthstone Battlegrounds.** It has our exact direction (offers across the top, build below, drag down to buy) and shows where Sell should go: a deliberate drag back to the shopkeeper, far from the rack.
2. **Super Auto Pets.** It is the cleanest two-band shop, where Level up is the same drop as Place. Its plainness is a useful reference for "less chrome", since Josh finds the game's own shop more polished than the labs.
3. **Card Crawl.** It is the smallest phone-first version of our shape, with offers above, a few big slots on the bottom edge, and selling by dragging to the shop. It shows how few targets a portrait screen can carry before it gets crowded, which matters at 360x600.
