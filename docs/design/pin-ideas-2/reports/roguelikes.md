# Roguelike research team: pins from other games (round 2)

**Top three:** Boiler, Pledge, Ice. **Boldest:** Handicap.

## What I checked, and how far to trust it
- **Read on a page (27 searches and fetches):**
  - Raccoin's coin list
  - Slay the Spire 2's relic list, plus articles on its enchantments, Ancients, wax relics and cut cards
  - Nubby's Number Factory items
  - CloverPit builds and patch 1.1
  - Monster Train 2's Lost Arsenal Q&A
  - StarVaders review
  - Blue Prince (GMTK)
  - Roguebook design interview

  My fetch tool returns a summary of each page, so effects are close paraphrases. Check the wording before quoting any of it.
- **Not found or not used:** I found no usable effect list for Bingle Bingle. A Balatro design video transcript would not open. I did not look at The Bazaar again, because round 1 covered it. Nothing below rests on any of these.
- **Read in the game file:** growth, limits, returns, crossings, scoring and the "out for the game" list.
- **Measured:** I prototyped six pins in a scratch copy, using the tournament engine at level 1.
  - Setup: 12 whole games on the same seeds. The rack was Quick growth, Lantern, Target and Survivor, plus the new pin.
  - The errors are 6 to 33 points, so a gap under about 40 is not a finding. The bots also aim better than people.
  - Two limits: no bosses and no gear.

| On that rack | Points a game | | On that rack | Points a game |
|---|---|---|---|---|
| Nothing added | 234 ±16 | | Ice, back at 8 | 272 ±19 |
| Lantern (second one) | 238 ±21 | | Ice, back at 12 | 309 ±17 |
| Bomb | 251 ±19 | | Ice, back at 16 | 348 ±16 |
| Head start | 262 ±20 | | Ice at 8, paired with Spare change | 378 ±16 |
| Slow | 275 ±21 | | Ice at 16, paired with Spare change | 415 ±11 |
| Spare change | 355 ±14 | | Ice at 16, paired with Bomb | 290 ±15 |
| **Boiler** | 249 ±23 | | **Underdog** | 310 ±33 |
| **Boiler paired with Slow** | 317 ±26 | | **Amateur** (whole lane) | 255 ±21 |
| **Equalizer** | 264 ±15 | | **Handicap**, before its free points | 193 ±8 |

Handicap paired with Spare change scored 295 ±6, also before its free points.

---

## The pins, ranked

### 1. Boiler pin (uncommon, $6). TOP THREE
- **Card:** "It can grow to 128. If you knock it down when it's worth more than 32, it's out for the rest of the game."
  - L2: more than 64.
  - L3: it can grow to 256, and it's out if it's worth more than 64.
- **How it changes your play:** Every frame past 32 asks a question. Cash it now and keep a pin that returns, or let it boil for one big ball. It is the game's central drama on one pin.
- **Up and down:** One hit is worth up to four normal full pins. After it you bowl with nine pins, and an accidental clip at 64 spends it early.
- **Interactions:**
  - **Slow** is the natural pair: 317 against 275 for Slow alone.
  - **Forfeit L2 and L3** count every pin that is out of the game, so a burst Boiler speeds up the rack (read in the code).
  - **Anchor, or Slow at L3:** the game holds any pin that never advances to 32, so Boiler does nothing there. The card or the pair preview must say so.
- **What could go wrong:** Low ceiling kills it. Foul line and Encore on a 128 pin need a bot check, though Foul line's extra is capped. Alone at level 1 it gains nothing measurable, so it depends on protection.
- **From:** Overheating in [StarVaders](https://www.gamingonlinux.com/2025/05/starvaders-is-deck-building-meets-grid-based-tactics-and-its-basically-perfect/page=1/). You may play past your heat limit, but that card is burned for the rest of the fight.
- **On the lane:** The pin glows hotter from 32 up, then bursts in steam when it falls.
- **Build:** Small. It is a limit plus a condition on the existing "out for the game" rule.

### 2. Pledge pin (rare, $8). TOP THREE
- **Card:** "While it stands, pins next to it grow one step faster for each shop in a row you've left without spending, up to 3 steps. Spending money sets it back to none."
  - L2: near it.
  - L3: a wide ring.
- **How it changes your play:** It makes every shop a real decision. The longer you hold out, the more a purchase costs. A temperance pledge also fits the name of the place.
- **Up and down:** At full strength it equals a full Pennant, three clean shops after you buy it, where Pennant needs three bosses. The price is a rack that stops improving, and one purchase wipes the streak.
- **Interactions:**
  - **Prize fund** and **Tip jar** pay you for the same hoarding, so together they make a "buy nothing" run.
  - **Prize counter** pins are free and don't break the pledge, so bosses become your shop.
  - **Pennant:** take the better of the two; never add them.
- **What could go wrong:**
  - Late in a run, when money piles up, the promise costs little.
  - Cold lane and Flat rate hurt it.
  - The rule must say what counts. I suggest buying, rerolling for money and the pin splitter count, while selling and moving don't.
  - I did not prototype it. Pennant's +47% at level 2 in the 21 December audit is the closest guide to its ceiling.
- **From:** Maw Bank in [Slay the Spire 2](https://www.destructoid.com/all-relics-in-slay-the-spire-2-and-their-effects/). It pays gold every floor until you spend at a shop, then stops. I made it a streak that can be rebuilt.
- **On the lane:** One, two or three ribbons on the pin, and Pennant's glow on its neighbours. The ribbons drop in the shop as you spend.
- **Build:** Small to medium. It uses Pennant's hook and one saved number. The game already sets a "bought" flag per shop, but selling sets it too, so it needs its own.

### 3. Ice pin (uncommon, $5). TOP THREE
- **Card:** "It starts and comes back worth 8, and halves each frame it's left standing."
  - L2: 12.
  - L3: 16.
- **How it changes your play:** It is the one pin you want right away. It sits at the back, so you must reach past your growing pins to get it. That pulls against every other plan on the lane.
- **Up and down:** It gives a steady 8 a ball if you keep hitting it. Ignored for three frames it is worth 1, though it is then almost free to let cross.
- **Interactions:**
  - **Spare change** pays four times on 2s and 4s, and Ice passes through both on the way down (378 together, 355 for Spare change alone).
  - **Mirror** copies its neighbour after each ball, so a Mirror beside a fresh Ice jumps to 8 and then grows.
  - **Cold lane, Flat rate and Low ceiling** barely touch it, so it is an answer to those bosses.
- **What could go wrong:**
  - Coming back at 16 is too strong at level 1 (+49%). At 8 it lands beside Head start, inside today's return cap. L2 and L3 go past 8, as Twin's already do, so they need Josh's yes.
  - Bare rack leaves it worth 1.
  - An extra growth (Target, Survivor) must not halve it twice.
- **From:** Snowman Coin in [Raccoin](https://www.pcgamer.com/games/roguelike/raccoin-special-coins-list/), which loses value and size over time.
- **On the lane:** A clear blue pin that visibly shrinks and drips each frame.
- **Build:** Small.

### 4. Handicap pin (rare, $8). BOLDEST
- **Card:** "You start each game with a quarter of the target already scored. None of your pins can grow past 16."
  - L2: 30% of the target.
  - L3: 35%.
- **How it changes your play:** It turns the run upside down. Big single pins are finished, and bodies, quick returns and frequent hits become the plan. A handicap is a real bowling idea, points given to the weaker bowler.
- **Up and down:** You get about 250 free points at House game 18. You give up everything Tall, Glass, Quick growth and Boiler do.
- **Interactions:**
  - **Spare change, Student, Huddle and Duckpin** hardly feel the limit.
  - **Low ceiling** stops being a threat, because you already live under it.
  - **Tall and Prize fund** go dead, and it should say so when you place it.
- **What could go wrong:**
  - At game 7 (target 190), 20% leaves an ordinary rack level: 193 + 38 = 231, against 234 without it. That is why I suggest 25%.
  - The free share grows with the target, so Legend needs its own check.
  - Buying it only for Low ceiling and then selling it is a cheap dodge.
- **From:** Mannequin Head in [Nubby's Number Factory](https://grindnstrat.com/nubbys-number-factory-items), which cuts the round goal by 30% but halves every peg.
- **On the lane:** The score bar is a quarter full before the first ball, and pins at 16 wear a flat cap.
- **Build:** Small for the rule. Medium with the shop warning and the score bar.

### 5. Tab pin (common, free)
- **Card:** "Take it and get $8 now. It scores nothing until you've knocked it down 8 times. Then the tab is paid and the rule is gone."
  - A second Tab adds $8 and 8 more falls, so it has no levels.
- **How it changes your play:** You borrow early for a build and pay it back by bowling. The number left is on the pin, so "do I spend this ball paying my tab?" is a live choice.
- **Up and down:** $8 is a whole rare pin in level 1. You carry a pin that scores nothing for a game or two.
- **Interactions:**
  - **Paired with Tall, Lantern or Foul line:** those pins earn by standing, so the debt costs less, but standing never pays it off.
  - **Bomb or Kickback** can knock it down for you.
  - **Pledge:** taking a Tab isn't spending.
- **What could go wrong:**
  - It must not be sold, replaced or split off while money is owed, or it is free cash.
  - Taking it in the last level is free money with little left to buy, so stop offering it after level 4.
  - The $8 and the 8 falls are guesses, not measured.
- **From:** Cursed Pearl (a curse plus a lot of gold) in [Slay the Spire 2](https://www.destructoid.com/all-relics-in-slay-the-spire-2-and-their-effects/), and the Creditor and Credition debt coins in [Raccoin](https://www.pcgamer.com/games/roguelike/raccoin-special-coins-list/).
- **On the lane:** A bar tab on its neck, with one line struck off each time it falls.
- **Build:** Medium. It needs a "scores nothing" rule and a lock in the shop.

### 6. Underdog pin (rare, $8)
- **Card:** "If you knock it down while it's worth 2 or less, the best pin that falls with it scores twice, up to 32 extra."
  - L2: 48 extra.
  - L3: 64 extra.
- **How it changes your play:** You hunt the smallest pin instead of the biggest, in the frame or two after it comes back, along a line that also takes your ripest pin.
- **Up and down:** It is a strong, repeatable bonus. Once it grows to 4 it is an ordinary pin until it falls again.
- **Interactions:**
  - **Bare rack** helps it, since everything comes back worth 1.
  - **Huddle L1** brings it back at 2, still small enough. **Huddle L2 (3) breaks it.**
  - **Doubles** can repeat it.
- **What could go wrong:** It scored +33% at level 1, already high, and Headliner does a similar job. Give the two one shared limit, or start this at 24. Single count cancels it.
- **From:** Iron-tongue in [Monster Train 2](https://www.pcgamer.com/games/monster-train-2-lost-arsenal-update/), an equipment you want on your weakest unit.
- **On the lane:** It stands lit while small and goes dark at 4.
- **Build:** Small.

### 7. Patience pin (uncommon, $6)
- **Card:** "Each time you knock down just 1 or 2 pins, it lights a lamp, up to 3. When it falls, it scores its value again for each lamp, up to 64 extra."
  - L2: 4 lamps, 96 extra.
  - L3: 5 lamps, 128 extra.
- **How it changes your play:** Small, careful shots become an investment. You pick around this pin, then take it.
- **Up and down:** It pays you to do what growth already wants, but slowly. If it falls early, the lamps go out.
- **Interactions:**
  - **Kingpin** wants one-pin shots too.
  - **Shield** lets it survive a stray hit with its lamps lit.
  - **Slow or Bench** buys it time.
- **What could go wrong:** Pin quota kills it. A miss must not count, or missing on purpose becomes the plan. It sits close to Called shot in the backlog, so build only one of them first. Not prototyped.
- **From:** Pocketwatch in [Slay the Spire 2](https://www.destructoid.com/all-relics-in-slay-the-spire-2-and-their-effects/): play three cards or fewer and you draw more next turn.
- **On the lane:** Small lamps up its neck.
- **Build:** Medium. It needs one saved count per pin.

### 8. Rental pin (uncommon, $6)
- **Card:** "It works as a random rare pin until you beat the next boss. Then it becomes a different one."
  - L2: the rare pin is level 2.
  - L3: level 3.
- **How it changes your play:** Each level hands you a new rare to plan around. It is the most direct answer to Josh's wish for runs that make you nimble.
- **Up and down:** You get a rare's strength for less, but you don't choose it, and it leaves just as you've built around it.
- **Interactions:**
  - **Foul line** as the draw is a gift or a disaster, depending on your rack.
  - **Pin splitter:** a Rental in a pair makes splitting worth its fee.
- **What could go wrong:**
  - It is near the turned-down Stand-in. Stand-in copied one of your pins. This draws from the rares, but Josh should judge.
  - Prospect also becomes a random rare, once and for good. Choose between them.
  - Keep Relay out of the draw, because its gains stay after it leaves.
- **From:** Toy Box's wax relics in [Slay the Spire 2](https://allthings.how/how-wax-relics-work-in-slay-the-spire-2-and-why-theyre-worth-picking), four extra relics that melt one by one. The guide warns that ones with a permanent effect are the best picks, hence the Relay rule.
- **On the lane:** The rare's own colours with a rental tag. After the boss it spins and changes.
- **Build:** Medium.

### 9. Amateur pin (rare, $8)
- **Card:** "While it stands, every pin grows one step faster (×2 becomes ×3). You win no prize money while you own it."
  - L2: you win half the prize money.
  - L3: you win all of it.
- **How it changes your play:** You choose the moment your build is finished and turn professional pay into growth. Bowling once drew this line between amateurs and pros (from memory).
- **Up and down:** It is Lantern for the whole lane, against your income.
- **Interactions:**
  - **Fare** still pays, which makes a $3 pin matter.
  - **Furnace** pairs well, because selling becomes your income.
  - **Lantern** goes dead beside it, since the two don't stack.
- **What could go wrong:** On my rack, which already had a Lantern, it scored 255 against 234. That is within the noise, so the cost may be too high. Cold lane kills it. At game 17 it costs almost nothing.
- **From:** Ectoplasm in [Slay the Spire 2](https://www.destructoid.com/all-relics-in-slay-the-spire-2-and-their-effects/): more energy every turn, but no more gold.
- **On the lane:** All pins take Lantern's glow, and the win card shows the prize struck through.
- **Build:** Small.

### 10. Equalizer pin (uncommon, $5)
- **Card:** "While it stands, pins worth 1 grow one extra time each frame. Your best standing pin doesn't grow."
  - L2: pins worth 1 or 2.
  - L3: pins worth 4 or less.
- **How it changes your play:** It rewards a broad, even rack and punishes one giant.
- **Up and down:** Every returning pin is a frame ahead, and your top pin is frozen.
- **Interactions:**
  - **Landslide** wants many pins falling together.
  - **Tall and Boiler** fight it.
  - **Pickpocket** hurts less when no pin stands far above the rest.
- **What could go wrong:** It scored 264, no clear gain, and "why did my best pin stop?" will read as a bug unless the freeze is obvious.
- **From:** Plastic Tree in [Nubby's Number Factory](https://grindnstrat.com/nubbys-number-factory-items), which halves the highest peg and doubles the lowest.
- **On the lane:** A small weight sits on the frozen pin.
- **Build:** Small.

---

## Five design lessons
1. **Limit when a strong effect applies before you shrink it.** Monster Train 2's team wouldn't put its strongest keyword on equipment freely. They added a condition that made players use it differently ([Q&A](https://www.pcgamer.com/games/monster-train-2-lost-arsenal-update/)). Boiler and Underdog follow this.
2. **Late growers need help surviving early.** The same team says its lowest-winning paths are often those that scale late, because most runs end early, though they find that risk attractive. Turkey, Veteran and Banner have the same shape here, and the first two showed no measurable help in the 21 December audit.
3. **The best downsides change what you do.** Slay the Spire 2's strongest relics often take away a habit, such as earning gold, drinking potions or playing more than six cards ([list](https://www.destructoid.com/all-relics-in-slay-the-spire-2-and-their-effects/)). Mega Crit says some Ancient blessings "may come with significant tradeoffs" ([PCGamesN](https://www.pcgamesn.com/slay-the-spire-2/ancients)). "Costs a few points" is weaker than "you can't do that any more".
4. **Runaway growth is held by a visible ceiling.** CloverPit's patch 1.1 set a limit of 33 equipped charms, partly for balance and partly so the board stays readable, and removed specific exploits ([report](https://finalboss.io/cloverpit-patch-1-1-turbocharges-big-wins-fixes)). This supports a printed "up to N" on every pin here.
5. **Let players choose their risk, and give them some say in luck.** Roguebook's designer ties staying motivated after a loss to controlling how much risk you took ([interview](https://www.gamedeveloper.com/design/tackling-deckbuilding-design-in-abrakam-s-roguebook)). GMTK's complaint about Blue Prince is that its ways to steer the draw are too limited ([essay](https://gmtk.substack.com/p/blue-prince-can-a-random-puzzle-game)). The pin splitter helps here, because a bad pair stops being permanent.

## Thrown away
- **A pin that boosts everything if it stands at frame 7** (Stone Calendar): too close to Night shift and Encore.
- **Every tenth pin scores big** (Pen Nib): you can't control which pin falls tenth, and Candlepin does it better.
- **Breeding pins** (Bunny Coin): Duckpin already covers it.
- **A pin that eats its neighbours** (Collapsoin): Collection plate and Hand-off.
- **Repeats another pin's rule** (Squid): Stand-in, turned down.
- **A pin that steers what the shop offers** (Blue Prince): nothing to see on the lane, and it works against varied runs.
- **A big pin that takes two rack spots:** Boiler asks the same question without touching the shop's layout.

**Not a pin, but it fits beside the splitter:** a refinishing service. Send one pin away for two games and it returns a level higher, while you bowl with a plain pin in its place. It comes from Pael's Tooth in Slay the Spire 2, which removes cards and returns them upgraded. It may be too near the turned-down Heirloom.

## Suggested next step
Build Boiler, Ice and Pledge first. All three mostly reuse rules the game already has, and they pull in different directions: wait, hurry, and don't buy. Handicap deserves a lab of its own, because it changes the whole run.

The prototype is in `/tmp/pins2/roguelikes/proto/run.js`. Nothing in the repository was changed.
