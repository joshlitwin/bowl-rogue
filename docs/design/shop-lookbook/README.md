# Shop lookbook

7 December 2026. Josh asked for "some agents to look at other ways that shops are displayed in games and how bowling alley shops are displayed in art or games or other things like that and put together some visual reports including [a] lookbook", to settle the shop's final design. The page: `labs/shop-lookbook/` (on Pages once merged: https://joshlitwin.github.io/bowl-rogue/labs/shop-lookbook/).

Three researchers wrote `research/`:
- `games.json` and `games.md`: 27 game shops (roguelikes, action roguelikes, retro shopkeepers, cozy storefronts, mobile stores, sports and ball games).
- `bowling.json` and `bowling.md`: 28 entries on alley architecture and signs, pro-shop counters, machines and masking, ball racks, prize counters, bowling in games and art, and Toronto bowling.
- `drag.json` and `drag.md`: 17 drag-to-build shops (auto-battlers, backpack games, board builders, deckbuilders with placement, mobile).

## What the research says
1. **Each kind has its own place.** Pins, powers, balls and gear each get a fixed spot or piece of furniture. (Balatro, Enter the Gungeon, house ball racks)
2. **The same shape every visit.** Same slots in the same places; only the contents change. (Slay the Spire, Peglin, Balatro desktop)
3. **Two bands, one short drag, the rack always in view.** Offers above, build below, drag down; never cover the build. (Hearthstone Battlegrounds, Card Crawl, Dota Underlords)
4. **Where you drop decides, and the spot shows the result.** One drop places, replaces or levels up; valid spots light; the result shows in the spot as well as the readout. (Super Auto Pets, Islanders, Loop Hero)
5. **Sell is something you hand back to, away from the rack.** A chest, the shopkeeper, the shop strip. Balatro mobile's Sell zone caught rearranges. (Backpack Battles, Teamfight Tactics, Balatro mobile)
6. **The price sits on the piece; colour says the rest.** Pill on each piece, struck price for a deal, dimmed if unaffordable, a Sold strip, the money beside the offers. (Pokémon Pinball, Wildfrost, Clash Royale)
7. **In an alley the shop is a counter, and the masking carries the look.** Gear was sold at the front desk; the painted band over the pins is the alley's biggest picture; a counter at a big window gives the room an outside. (the 1958 planning survey, Brunswick printed masking, Holiday Bowl)
8. **One look on every surface; take the light, not the theme.** One reference everywhere; dark looks drop to near-black with only bands, rings and pills glowing; signs from pin, ball and arrow; no mascots, fog or cartoon masking. (Potion Craft, cosmic bowling, roadside bowling signs)

## Four directions
Each is a 390x700 mockup in the game's own art (`tools/shop-look-r4/art-game.json`: H40 pins at x2, `ART.power2`, `ART.gear2`, `ART.ball` r10, the backdrops, the floors) and the game's smooth shop chrome (copied from `labs/shop-look-game/`). They are not playable. All four keep the current lab's drag, the one fixed readout and the landing ring, and show one drag in progress. On the page each can be redrawn in six alley looks.

| Direction | Layout and Sell | Display | How it takes each alley's look | Shows | Built from |
|---|---|---|---|---|---|
| **Masking band over sorted trays** ![](direction-masking-band-390x700.png) | Masking band on top holding the strip, cash and Sell; pins + gear, then powers + balls in four trays; rack below. Sell is a long drag up to the band. | The game's trays, wood cards, pills and names, as now | The band shows the level's backdrop | Huddle over a plain pin: Place · $4 | printed masking, Balatro, Slay the Spire, Hearthstone Battlegrounds, Balatro mobile |
| **Counter at the big window** ![](direction-big-window-counter-390x700.png) | Window and display counter over the top half, rack below. Sell is the counter itself (a return chute marks it). | Loose pieces on furniture with paper name tags: pins and balls on the counter top, gear in a lit glass case, powers in the showcase | The window shows the level's backdrop; counter and showcase take stage colours | A Rent power over the counter: Sell · +$2 | Holiday Bowl, Ultrapool, Enter the Gungeon, Teamfight Tactics, the 1950s centre |
| **Pinsetter over the deck** ![](direction-pinsetter-deck-390x700.png) | Masking (strip, pindicator, cash), pinsetter table with pins in cups and the gear tag, sweep bar with powers, then the rack; balls on a return in the deck's corner. Sell is the pit between machine and rack. | Machine parts | No picture: floor, masking and trim by stage | Runner over your Runner: Level up · $6 | pindicator, ball return hood, Peglin, Ballionaire, Card Crawl |
| **Cubby wall with neon signs** ![](direction-cubby-wall-390x700.png) | Wall of equal cubbies (pins and a lit gear case, then powers and balls), rack below. Sell is a return bin beside Reroll, as now. | One piece and one price per cubby; an empty cubby is sold | Wall and neon colour by stage; dark stages glow | Lantern over your Twin: Fit · $5 | Funtime Bowl's shoe counter, Linbrook Bowl, cosmic bowling, Moonlighter, Dicey Dungeons |

What to watch in each: the masking band is the most chrome and has to shrink at 360x600; pills over a busy window lose contrast; a back-row move must never end in the pit; Sell beside the buttons sits near the front pins, as today. Round 3 and 4 already tried a pinsetter, a big window and cubbies in their own chunky pixel style; these use the game's own chrome instead.

## How to read the page
- **What the research says** and each direction's **Built from** chips jump to the lookbook card they cite (the group filter resets if needed).
- **Lookbook**: filter by Game shops, Bowling alleys or Drag-to-build. Each card has the researchers' text unchanged (what, why it works, take for us, watch out), its source links (new tab) and "our sketch of the layout": the entry's schematic boxes, our own simplified drawing, coloured by what each box is (legend above the cards). No images from the web are used.
- **Picks**: Yes / Maybe / No on every direction and card (tap again to clear); No opens reasons (not our game, too busy, too plain, wrong for a phone). The bar at the bottom counts them; **Copy log** copies them grouped, directions first, each with its title and id. Picks stay on the device (`shop-lookbook-picks`).

## Files
- `labs/shop-lookbook/lookbook.tpl.html` + `build.js` → `index.html` (`node labs/shop-lookbook/build.js`). The build puts in the research JSON and only the art the mocks use.
- `labs/shop-lookbook/test.js`: 46 checks in headless Chrome (no sideways scroll at 390, 360 and 1280; 72 cards, 72 sketches, 4 mocks; every research link is http(s), on the page, new tab; no web images; chips, filters, picks, reasons, reload restore, Copy log text, look switch).
- `direction-<slug>-390x700.png`: the four mocks at 1:1 (2x pixels).
