# Playtest round, 3 December 2026: selling and moving powers

Josh, 3 December: "selling might be a bit unclear — we probably need a round of new players." Five new-player personas looked at the game as it is on `main` today, in the Pin families lab (`labs/advancing-ten-pin/?pins=new`, about to become the game), at 390x700, with the key screens checked again at 360x600.

**Read this first: how much these results are worth.**
- **One agent played all five players, one after another.** There was no tool to start a separate agent for each player. So the five are not independent: they share one model, and later players could not be kept from what the earlier ones found.
- **The facilitator read the shop's code before the players looked.** That was needed to set up the states, and it means these are not naive players. The counts below ("4 of 5") show how widely a problem is likely to bite. They are not measurements.
- **They saw stills, not play.** Every screen is a real state of the real game, but the run was set up by script (`tools/playtest-dec3/shots.js`). The shop's buttons (power bands, Move, Sell, Buy) were pressed with emulated touch taps in headless Chrome. The pins on the shop's lane were picked by calling the game's own `shopTap`. Nobody threw a ball by hand, felt the timing, or made a real purchase decision across a run.
- **No real touch and no iOS Safari.** Dragging a pin to swap it was not tried at all.
- **The two layout bugs (F6, F7) are measured, not opinions.** The boss band's z-index sits above every sheet. The Sell button spills out of its box at 360x600.

## How it was run
- `node tools/playtest-dec3/shots.js` writes the stills to `/tmp/pt-dec3/` (PNGs are not committed). `SMALL=1` gives 360x600. Each scenario starts with an empty `localStorage` in `?pins=new`. `first-game` and `shop-first` add `&tips=on&progress=on`, so a brand-new player sees the first-time tips.
- The order each player was shown: game 1 (ball 1, after 2 balls, after 4 balls with the red-line tip) → win card → first shop with its tip → a mid-run shop with powers on pins (`sellmove`, `sell`, `move-to-full`, `power-buy-full`) → buying a pin onto a special pin (`pin-replace`) → tiers (`tiers`) → gear and balls (`gear`) → Your rack (`rack`) → a pin read on the lane (`midboard`) → the boss path played on the game's own timers: shop → Next → boss intro → boss lane → boss beaten card → prize counter (`boss-flow`) → Shake (`claw`) → Run over (`run-over`).
- Each player said what they thought each control did before the next still showed what it actually does. When a player wanted to tap something no still showed, the facilitator said what the code would do.

## The five players

### Rosa: has never played a roguelike (word games, Wordle)
- Game 1: "Bowl at the pins, beat 70." The banner reads "boss Flat rate", and she thought she was playing the boss now. The red-line tip made sense once the -2 popped.
- Win card: clear. "I got $9. Next is a League game, 85. Then a boss, Cold lane."
- First shop: "Fit a power to a pin" was clear. She bought Rent and tapped a ringed pin.
- Mid-run shop, pin tapped: she read the card. She took the three small squares under the text for "my three slots", the same as the rings beside the name, and did not tap them. She would never have found Sell or Move on her own.
- Once shown: "Sell +$3, so I get $3 back. Move $1, I pay a dollar to... move it where?" The Move card says "Move Spark $1" and repeats the rule. She did not see the red rings as "now tap a pin" until she was told.
- Buying Echo with the Twin's spot ringed: "It goes next to it? Do I get eleven pins?" When the Twin disappeared: "Where did my green one go? Did I get money for it?" (She didn't.)
- "×2" by Spark and Rent: "Those ones are double strength?"
- Prize counter: "BOSS Flat rate" sat across "1 FREE PRIZE", so she didn't know it was free until she read EVERY GRAB WINS. She thought Shake cost money.

### Dev: Balatro fan (several hundred hours)
- Went looking for sell straight away. "Every shop roguelike lets you sell." He found it by tapping a rack pin, then a band square. About ten seconds, two guesses.
- Sell: "Half price, rounded up. Fine, that's Balatro." He wanted to see the money arrive: the only sign was the cash chip going from $4 to $7. The struck-through offers lit up again, and he liked that.
- Move: "$1 now. In Balatro this would scale." He moved Spark, then opened Move again: $2. "So it climbs. Per shop or forever?" Nothing on screen says. (In the code it climbs for the whole run: `run.moves` is never reset.)
- Then: "Why pay to move a power when I could move the pin?" Told that dragging a pin is free and swaps whole pins with their powers: "Then Move only matters for splitting a stack. Nobody's going to find the drag, though."
- Tiers: read blue as uncommon and gold as rare at once. The rare card has a pink gem on a gold frame with a peach RARE tag: "Three colours for one tier." Common has no gem in the shop, but its read-out says COMMON.
- Replacing a pin: "Does Echo keep the Twin's powers?" It does, and the bands show on the new pin afterwards. "Say that before I tap, not after."
- "×2" on power offers: guessed "you own two" from the Rent he had already bought. "Every other × in this game is a multiplier, though."

### Kim: casual phone gamer (one hand, on the bus)
- Game 1 to the win card: fine. Didn't read the score breakdown; saw "Paid +$9".
- Shop: buys by colour and price. Never tapped a pin on the lane except during "Fit a power". "Why would I tap a pin I already have?" She would not find Sell or Move.
- Shown the band squares: "Those look like stickers, not buttons."
- Move: did not expect to be charged. She tapped Move expecting "pick it up and drop it". Then she tapped the full Twin, got "All three slots are full.", and the move was gone. "Do I have to start again?"
- Replacing a pin: tapped the ringed Twin spot. "Oh, it swapped. Where's the old one, in my bag?" She expected an inventory.
- 360x600: the Sell button pokes out of its box and over the gear card. "Is that a different button?"

### Frank: league bowler (190 average, not much of a gamer)
- The lane reads as a lane. Pins advancing after ball 1 is "not bowling, but OK, it's a game". The red line is clear after the tip.
- Shop: "Move the Spark to the head pin, sure. In my league you can't move pins for a buck, so this is cheating." He understood Move as "put the power on a different spot". Why a spot matters only made sense when he read Spark's "first ball up" and Lantern's "pins next to it". Nothing on the lane shows which spot a power would like.
- Replacing a pin: "You've got ten pins. You buy one, something comes off." He was the only one who guessed a replacement. He still expected to be asked which one.
- Encore, "Knock it down on ball 8, 9 or 10": "There's no ball 10 in a frame." He thinks in frames, and the game counts balls per game.
- Boss intro (Pin quota): the "BOSS Pin quota" band covered the title and the top of the picture. At 360 the Flat rate picture's "×2" sign sits under the band.

### Ines: skims everything, taps first
- Tapped the gold Furnace card twice to buy it. Tapped a pin with a full set of powers: "All three slots are full." Closed it and tapped somewhere else.
- Tried to drag a power band off a pin onto another pin, since dragging is how you'd do it in other games. Dragging on the shop's lane moves the whole pin instead (free, a swap), so what she'd get is a different change from the one she meant. Not tried in a browser.
- Sell: tapped it at once. No confirm, no undo. "I just wanted to see what it did." The $3 back was fine, but "I want it back now."
- "SOLD" on the pin card she had just bought: "I sold it?" Next to a Sell button, SOLD reads two ways.
- Prize counter: pressed Shake before anything else, and all three prizes changed. "Cool, but did I lose the Rent?" She grabbed the middle one without reading.
- Run over: read "STOPPED BY Flat rate" and the twelve pips and was ready for New run. Clear.

## Findings, ranked
Ranked by how many of the five hit a finding and how badly it hurt. Each has a suggested fix within Josh's rules: minimal text, show don't tell, no scrolling, descriptive names, no text explaining misses.

### F1. Sell and Move are behind two taps on squares that don't look like buttons (5 of 5; 3 would never have found them)
The row only appears after you tap a pin on the shop's lane and then one of its small band squares. The squares repeat the rings beside the pin's name, so they read as slot indicators. Only the player who was hunting for sell found it.
- **Fix: Move and Sell in view whenever a pin with powers is open.** Show both buttons dimmed as soon as the card opens. Tapping one before a band is picked lights the bands. The squares get a raised, pressable look, and the picked one lifts.
- **And: one ghost touch, once.** The first time a player opens a pin with a power in the shop, send the walkthrough's existing ghost touch to a band square, then to Sell. No new text.

### F2. Buying a pin onto a special pin replaces it without warning (5 of 5; 4 didn't expect it)
While a pin offer is picked, every spot gets the same red ring. Tapping a Twin's spot removes the Twin: no question, no money back, and the new pin quietly keeps the Twin's powers. Only Frank guessed a replacement. Gear already says "Replaces Catch net." Pins say nothing (the walkthrough says it once, and only to tutorial players).
- **Fix: Tap twice to replace a special pin.** While a pin offer is picked, a spot holding a special pin is ringed in the pin's own colour. The first tap there shows the swap: the old pin tips over and the new one stands with the old bands on it, under a callout reading "Echo replaces Twin" with the band icons. A second tap buys. Plain spots still buy on one tap.

### F3. "×2" on power offers reads as a multiplier (4 of 5)
The badge counts how many you already own. Everywhere else in the game, × means a multiplier (Spark ×2, strike ×2, Cold lane ×2).
- **Fix: Owned pips instead of ×N.** Show one small band pip per copy you own under the offer's ring. Your rack can keep ×N, where it sits beside the band itself.

### F4. Move's price climbs for the whole run, and nothing says so (4 of 5 noticed it only when the second move cost $2; none guessed it never resets)
`moveCost = 1 + run.moves`, and `run.moves` is never reset.
- **Fix: The price ticks up where you see it.** When a move lands, the Move price flips $1 → $2 on the button, like the cash chip, before the card closes.
- **Josh's call: when the price resets.**
  - **Reset each shop (recommended):** Move stays a small cost, not a trap.
  - **Reset each level.**
  - **Never (as today):** then a run's fifth move costs $5.

### F5. Nobody could tell when they'd want to move or sell (4 of 5)
Only Frank tied a spot to a power ("Spark on the head pin"). Selling read as "get cash for something I don't want", which is fine. Moving had no reason anyone could see. Dragging a pin (free) also moves all of its powers, so Move only earns its price when you split a pin's powers. Of the five, only Dev reached that (once told about the drag), and the drag can't be discovered.
- **Fix: Show the reach while moving.** While a move is pending, light the pins a power would act on from each spot: Lantern's neighbours, Spark's "first ball up" row. Do this only for powers that care about position.
- **Josh's call: whether Move needs to exist next to a free drag.**
  - **Keep both (recommended for now):** more play decides.
  - **Drop Move:** the drag carries powers, and selling covers the rest.
  - **Make the drag cost what Move costs.**

### F6. The boss band covers the boss intro, the win card, Run over and the prize counter (5 of 5 saw it; 3 were confused by it). This is a bug.
`#bossBand` has `z-index:3`, and the sheets have `z-index:2`. In a boss game the band floats over every sheet. It covers the intro's title and picture (at 360x600, Flat rate's "×2" sign), "PIN QUOTA BEATEN" on the card, and "1 FREE PRIZE" on the prize counter's marquee, which is the one line that tells a new player the prize is free. Seen on the game's own timers (`boss-flow`), not only in scripted states.
- **Fix:** put the band under the sheets (`z-index:1`, then check that it still sits over the lane canvas), or hide it while any sheet is up.

### F7. At 360x600 the Sell button spills out of the pin card (2 of 5 noticed; layout rule)
With three bands, the row is 3 band squares, then Move $1, then Sell +$3. That is wider than the callout, so Sell sticks out over the gear card.
- **Fix:** shrink the band squares, or put Move and Sell on their own line under the bands. Check at 360x600 with three bands and two-digit prices.

### F8. Sell is instant, with no undo and no sign of the money arriving (2 of 5; Ines sold by accident)
The only feedback is the cash chip changing. Struck-through offers lighting up again is a nice side effect, and Dev noticed it.
- **Fix: Buy back until you leave.** The sold band stays in its slot, greyed. Tapping it buys it back for what you got for it, until you leave the shop. Optional: a short "+$3" that flies into the cash chip and is gone (the earlier fly was removed because it sat over the bosses; this one would not linger).

### F9. Moving onto a full pin drops the move (2 of 5)
The full pin opens with "All three slots are full." and the pending move is gone. You have to start again from the source pin.
- **Fix:** keep the move pending, shake the full pin's three slots, and leave the red rings up on the pins that can take it.

### F10. "SOLD" on a bought pin card, next to a Sell button (1 of 5, briefly)
- **Fix:** an empty card slot, or the bought pin's silhouette dimmed, instead of the word.

### F11. Tier looks are mostly read, but don't agree with each other (2 of 5 commented)
Everyone read the gold glow as special. Blue reads as "something". The rare card mixes three colours: pink gem, gold frame, peach RARE tag. Common has no gem in the shop, but its read-out says COMMON. Nobody but Dev changed what they'd buy because of a tier.
- **Fix:** one colour per tier on the gem, frame and tag (gold for rare). Either give common a plain gem too, or drop the word COMMON from read-outs.

### F12. The game 1 banner names the level's boss (2 of 5; also seen in round 3, 29 November)
"Open play · beat 70 · boss Flat rate" made Rosa think game 1 was the boss.
- **Fix:** show the boss's icon alone, dimmed, on the game 1 and 2 banners, and name it only on the boss game's own banner.

### F13. Smaller things (1 player each)
- **Shake, before you press it.** The "1" over SHAKE read as a price. Pressing it replaced all three prizes, which was fine.
- **Encore: "ball 8, 9 or 10".** A bowler counts frames, not balls in a game. This is only a problem for real bowlers, and the counter boxes along the top do show balls.
- **Prize counter names.** It says "Encore pin" and "Runner pin". The shop says "Encore" and "Runner". Harmless, but pick one.

## What worked
- Win card and Run over: every player could say what they earned, what's next and what stopped them.
- Gear's "Replaces Catch net." and the ball's "Swap it with the house ball on the lane": clear. The same pattern would fix F2.
- "Hard on lone hits", "Hard on fast growth" on boss cards: Frank and Dev planned around them.
- Struck-through offers lighting up after a sale: the clearest sign that selling gives you money to spend.

## What this round can't tell
- Whether real people find Sell and Move. One model played five people after reading the code. Have two or three real new players open a mid-run shop and see if they find Sell without help.
- Anything about feel: throws, timing, how a run's money really flows, whether moving or selling ever pays off in a real run.
- Touch: drags, long presses, mis-taps on a real iPhone, iOS Safari. Nothing here has automated coverage of real touch input.
- The pin drag (free swap) was not exercised at all.
