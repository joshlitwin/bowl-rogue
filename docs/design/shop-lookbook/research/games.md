# How games display their shops: synthesis

27 entries in `games.json` (9 roguelike, 4 action-roguelike, 3 retro shopkeepers, 3 cozy storefronts, 2 mobile stores, 6 sports/ball games, including two bowling roguelikes). Each entry links to the sources used; anything not verified was left out or marked in `watch_out`.

## What makes a shop feel polished and fun

1. **Each kind of item has its own place.** The shop sorts itself before you read anything: Balatro's tray, voucher box and pack slots; Slay the Spire's fixed rows of cards, relics, potions and a removal service; Bello's counter, side table and glass case in Enter the Gungeon; Super Auto Pets with pets on the left and food on the right; Wildfrost's item row, crown and charm dispenser. For us: pins, powers, balls and gear each get a fixed piece of pro-shop furniture.

2. **The same shape every visit.** Slay the Spire, Peglin (always 5 orbs, 4 relics, 1 removal) and Balatro keep the same slots in the same spots, so players know where to look and only the contents change.

3. **The price sits on the item, and colour carries the extra meaning.** Balatro's price tabs, Spelunky's $ over each item, Isaac's white tags turning red for a sale, Wildfrost's struck-through old price, Moonlighter's one-price-per-table, Pokémon Pinball darkening what you can't afford and stamping Sold out. None of these need a sentence.

4. **Buying is putting it where it goes.** The drop spot decides the action: Super Auto Pets (drop on an empty slot to add, on the same pet to level up), Backpack Battles (drag into the pack), Hearthstone Battlegrounds (drag to hand), Balatro mobile (drag to a screen-edge zone), Ballionaire (place the trigger on the board), Link's Awakening (carry it to the register). This is the model the Pinsetter drag already follows.

5. **Selling is handing it back to something you can see.** Backpack Battles' shopkeeper chest, dragging onto Bob in Hearthstone Battlegrounds, Balatro mobile's top-right sell zone, Ultrapool's Sell box. A visible target is easier to learn and harder to hit by accident than a button.

6. **Small fixed controls for hold and reroll.** Brotato's lock under each card, Super Auto Pets' freeze, Backpack Battles' reserve, Marvel Snap's pin, Balatro's Reroll beside Next Round with a rising price. They stay in one spot and take one tap.

7. **The shop belongs to the game's world and has its own mood.** Peglin draws offers on its own peg board, Pokémon Pinball's Mart opens from a gate on the table, Ultrapool's bar sits in the pool hall, Hades gives Charon's room calm music, and Shovel Knight Pocket Dungeon puts its shopkeeper in a treasure chest. Potion Craft shows the other half: one art reference applied to every surface is what makes it feel like a single object, which is the same reason Josh found the game's own shop more polished than the labs.

## Anti-patterns

- **Scrolling lists and menus several layers deep.** Stardew's scrolling shop list and PBA Bowling Challenge's Pro Shop (categories, then a list, then an info screen, then Use) are fine on a big screen but break our no-scroll rule and hide side-by-side comparison.
- **Live-service store clutter.** Marvel Snap's sections, rotation timers and several currencies are designed for a storefront you check every day. In a shop between games they add noise and text.
- **Small per-item buttons on a phone.** Balatro's desktop shop puts small buy and sell buttons on each card; the phone port replaced them with drag zones, and Engadget still found the pack-skip button easy to hit by mistake. Walk-up shops (Isaac, Spelunky) have the opposite problem for us: buying is slow, so only their visual cues carry over.

## The three entries to show Josh first

1. **Super Auto Pets.** The closest match to Place / Replace / Level up. One drag does all three, and where you drop decides which one happens; flat prices keep attention on the board. It shows his current drag is the right core.
2. **Backpack Battles.** It buys by dragging into place and sells by dragging into the shopkeeper's chest, with a reserve marker that survives rerolls. It is the clearest example of giving Sell a physical target in the scene.
3. **Balatro mobile.** The shop he already likes, rebuilt for thumbs: tiny buttons became drag zones at the screen edges. It's the best evidence that one-drag-per-action is the phone answer. Because the port is landscape only, our portrait screen has to put those zones at the top and bottom edges.

Also worth a look: Enter the Gungeon's counter, side table and glass case, as furniture to borrow for a pro shop. **Bowlatro** and **TASU Bowl** are direct bowling-roguelike neighbours. Neither store page describes its shop screen, so check their Steam videos to make sure ours looks different.
