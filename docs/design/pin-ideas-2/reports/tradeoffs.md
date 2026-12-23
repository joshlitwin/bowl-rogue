# Tradeoffs team: twelve pins that cost you something

**Top three:** Brink (common), High stakes (uncommon), Hangover (rare). **Boldest:** Lights out (rare). **Painful enough to hesitate over in the shop:** High stakes, Hangover, Sponsor, Short rack. **Commons a new player could understand:** Brink, Tab, Hog.

## What was checked and what is reasoned
- **Read in the code:** there are five rows. A pin that comes back at the back reaches the front row worth 16 and crosses on the next frame if left. The score can go below zero. The game stops when you reach the target. A win pays $5, $6 or $8, plus $1 a frame left up to $4 to $7 by level. A gutter ball crosses out a frame box and advances the board once.
- **Measured by me** (bot, 8 whole games per stage at level 1 or 2, never stopping at the target; scratch in `/tmp/pins2/tradeoffs/`). It is a small sample, and the bot aims better than people.

| Stage and rack | Points a game | Points a ball | Pins down a game | Their value | Lost to crossings | Best ball | Last two balls* |
|---|---|---|---|---|---|---|---|
| Early: game 4, all plain (target 100) | 49 | 6 | 18 | 107 | 59 (3.4 pins) | 40 | about 45 |
| Middle: game 10, four special pins (target 340) | 308 | 36 | 24 | 344 | 28 (2.1 pins) | 119 | about 130 |
| Late: game 18, eight special pins (target 990) | 856 | 97 | 27 | 676 | 52 (2.8 pins) | 425 | about 345 |

*From a separate set of 5 games a stage.*

- **From Mara's audit (19 December):** a dollar buys 5 to 8 points a game (I use 6). An average pin adds 29 to 50. Head start (one pin starting at 4) adds 37.
- **Reasoned:** every sum below. No pin here was built or run in the bot.

## The prices this game can charge

| Price | How it feels to pay here | Today |
|---|---|---|
| **Frames** | Heavy and physical. A box is crossed out. An early frame scores little but is growing time, and a late one can be the whole game. | Only gutter balls. No pin charges it. |
| **Balls** | The same as frames, except a lost ball can still let the board grow. I treat them as one price. | Early close (boss) |
| **Points** | A number going down stings more than a smaller gain. It is worst near the target. | Only through crossings. No pin has you borrow points. |
| **Money** | Sharp early, when every dollar is a pin. Close to nothing late, when players pile it up. | No pin costs money after you buy it. |
| **The target** | Dread across the whole game. It is easy to read because the bar is always there. | **Untouched** |
| **Crossings** | The best price here. You watch it coming for four frames. | Foul line, Runner, Overtime, Steep toll |
| **A rack spot** | Quiet. Painless with plain pins, painful once every spot is built. | Burner, Forfeit and Rake, for part of a game. Never for a whole game. |
| **Growth of other pins** | Jealousy. You see neighbours stay small. | **Untouched** by pins (Cold lane and Flat rate are bosses) |
| **Return value, or coming back at all** | A thin, empty lane and fewer targets next frame. | Bare rack (boss) only |
| **Where things stand** | Loss of a plan. Fair only if you choose the moment. | Shuffle (boss) only |
| **Information** | Tension and memory. It feels unfair if it hides the aim, fair if it hides something you could have counted. | **Untouched** |
| **The next game** | Borrowing from yourself. Easy to say yes to, and you regret it later. | **Untouched** (Holdover is the good half) |
| **The rest of the run** | The strongest hesitation, because there is no undo. | Fading (a pin wears out). Nothing scars the run. |

## What other games teach
- **Runic Dome (Slay the Spire)** [gives an extra energy each turn and hides what enemies intend](https://slaythespire.wiki.gg/wiki/Runic_Dome). It suits decks whose defence runs by itself. The lesson is that hidden information is a fair price when a build can stop needing it.
- **Balatro's Spectral cards** charge permanent or total prices. [Wraith makes a rare Joker but empties your money, and Ectoplasm costs a hand size](https://games.gg/balatro/guides/balatro-spectral-cards-guide/). That guide rates both safer early. The lesson is that the same price can be cheap at one point in a run and awful at another.
- **Chaos boons (Hades)** [put the curse first, for a few rooms, and then the blessing lasts](https://primagames.com/gaming/hades-chaos-realm-chaos-blessings). That page is from early access. The lesson is that a price with an end date is easier to accept.
- **Mark Rosewater on Magic's drawbacks** [says players mostly dislike them but enjoy one they can work around](https://podscripts.co/podcasts/magic-the-gathering-drive-to-work-podcast/1212-drawbacks). He warns that recurring costs get forgotten unless they are loud. I read this as a summary of the episode, not the audio. So every price below shows on the lane, the frame boxes or the score bar.

---

## The twelve pins

### 1. Brink pin (common, $4). Price: crossings
**Card:** "In the front row, it scores 4 times its value, for up to 96 extra. If it crosses the red line, it costs 4 times its value."
Level 2 scores 5 times, up to 128 extra. Level 3 scores 6 times, up to 160 extra. The crossing cost stays at 4 times.

- **How it changes play:** one frame decides it. Take it early for little, or wait for the front row and commit the ball to it.
- **Up and down:** at 16 it scores 64 or costs 64.
- **Say no when** your front row is crowded and you can't promise it a ball. **Clear yes when** you hit a lone front pin three times in four. **Turned into an upside by** Catcher's mitt, Parachute or Piggy bank, which make the crossing free. You pay with a gear slot or a rare.
- **Interactions**
  - Last stand gives it a second try, and it doesn't grow while it waits.
  - Foul line should not stack with it. The better of the two counts.
  - Paired with Runaway, use Runaway's own gain and never 4 times it.
- **What could go wrong:** Steep toll could make a miss cost 192, so cap the total cost at 4 times. Anchor stops it reaching the front row, so that pair is dead.
- **From:** Foul line's idea shrunk to one pin. No outside source.
- **On the lane:** its number turns red and swells in the front row.
- **Build:** small. Crossing costs are already worked out pin by pin.

| | Arrives worth | Arrivals a game | Hit 3 in 4 (1.5 hits, 0.5 misses) | Hit 1 in 2 |
|---|---|---|---|---|
| Early | 16 | 2 | +72 − 24 = **+48** | 0 |
| Middle | 24 | 2 | +108 − 36 = **+72** | 0 |
| Late | 32 | 2 | +144 − 48 = **+96** | 0 |

*Extra gain and extra loss are both 3 times its value, so it breaks even at one hit in two.*

### 2. Tab pin (common, $4). Price: points, paid later
**Card:** "The first time it falls each game, it scores 20 extra. If the game then reaches frame 8, you lose 40."
Level 2 is 40 and 80. Level 3 is 60 and 120.

- **How it changes play:** it is a loan. Win by frame 7 and you never pay. You also choose when, or whether, to borrow.
- **Say no when** your build only pays late (Encore, Night shift). **Clear yes in** games 1 to 6, where 20 is up to a third of the target. **Turned into an upside by** a fast build such as Holdover or Head start. Winning early also pays for frames left.
- **Interactions**
  - Doubles repeats the 20 and not the debt.
  - Early close makes the debt land just before your last ball.
  - If it first falls on frame 8 or later, it pays nothing and costs nothing.
- **What could go wrong:** it ages badly, because 20 is 2% of the last target. That is fine for a common. A player may forget the debt, so frame box 8 has to carry the mark.
- **From:** ordinary loans. No game source.
- **On the lane:** a red "−40" appears in frame box 8 when it falls.
- **Build:** small.

| | Win by frame 7 | Reach frame 8 | Break-even |
|---|---|---|---|
| Early, level 1 | +20 (20% of target) | −20 | Win early in half your games |
| Middle, level 2 | +40 (12%) | −40 | Same |
| Late, level 3 | +60 (6%) | −60 | Same |

### 3. Hog pin (common, $4). Price: growth of other pins
**Card:** "It grows ×4 a frame, up to 64. While it stands, pins next to it don't grow."
Level 2 grows ×5. Level 3 grows ×6 and can reach 96.

- **How it changes play:** where you put it on the rack matters, and so does taking it on time. It is full in three frames and starves its neighbours until it falls.
- **Say no when** your rack is a cluster (Lantern, Huddle, Mirror). **Clear yes when** you have an outside spot with plain neighbours. **Turned into an upside by** Spare change, because starved pins stuck at 2 or 4 score 4 times.
- **Interactions**
  - Paired with Split, it wants to be alone twice over.
  - Lantern beside it does nothing for the pins Hog is starving.
  - Starved pins cost little when they cross, which softens Foul line.
- **What could go wrong:** Hog with Spare change could be too good and should be tested first. Coming back in random spots can drop it beside your best pin, so the "next to" reach must stay at every level. Low ceiling flattens it.
- **From:** a tall tree shading the ground. No game source.
- **On the lane:** neighbours lean away and their numbers go grey.
- **Build:** small.

| | Gain (2 falls at 64, not 16) | Cost with 2.5 neighbours, twice | Net | Net with one neighbour |
|---|---|---|---|---|
| Early | +96 | 2.5 × 10 × 2 = −50 | **+46** | +76 |
| Middle | +96 | 2.5 × 21 × 2 = −105 | **−9** | +54 |
| Late | +96 | 2.5 × 28 × 2 = −140 | **−44** | +40 |

### 4. Coin-op pin (uncommon, $5). Price: money
**Card:** "When it falls, you pay $1 and it scores 4 times its value, for up to 45 extra. With no money, it scores nothing."
Level 2 is up to 70 extra. Level 3 is up to 100 extra.

- **How it changes play:** you keep a few dollars back from the shop, and you don't clip it when it is worth 2.
- **Say no** in the first two levels, when $2 a game is half a pin. **Clear yes** from level 4, when money has nowhere to go. **Turned into an upside by** Fare, which earns the coins on the same balls.
- **Interactions**
  - Prize fund pulls against it, since holding money raises your limits.
  - Tip jar pulls against it too.
  - Paired with Shield, a saved hit should cost nothing and pay only Shield's triple.
- **What could go wrong:** a player who spends to zero, as Josh often does, owns a pin that scores nothing. The shop should warn once. It also gives late money a job, a gap raised on 17 December.
- **From:** coin-operated alley machines. No game source.
- **On the lane:** a coin flips out of your money and into the pin.
- **Build:** small.

| | Falls × extra | Gain | Cost |
|---|---|---|---|
| Early | 1.8 × (3 × 8) | **+43** | $1.80, or 11 points in every later game (14 left, about 150 in all) |
| Middle | 2.4 × (3 × 14) | **+101** | $2.40, or 14 points over 8 games (about 115 in all) |
| Late | 2.7 × 45 | **+122** | $2.70, with nothing left to buy |

### 5. Intermission pin (uncommon, $5). Price: a frame
**Card:** "When it falls, every standing pin grows two extra times, and you lose your next frame."
Level 2 makes it three extra times. At level 3 the first fall each game costs no frame.

- **How it changes play:** you want it to fall alone or nearly alone, with a young board standing.
- **Say no when** your pins already reach their limit in time. **Clear yes** on slow racks with room to grow. **Turned into an upside by** Encore or Night shift, because the lost frame brings frame 7 sooner. Tall gives the extra growth somewhere to go.
- **Interactions**
  - The lost frame works as a gutter's does today. The box is crossed out and the board does not move again.
  - Gutter guard does not save it.
  - Forfeit must not speed up its growths, as decided for extra growths on 21 December.
- **What could go wrong:** Tall with Intermission is the combination to test. Early close and a Sweep bar due on the lost frame both hurt. On your last frame it costs nothing, but the growth is wasted too.
- **From:** the gutter rule already in the game, turned into a choice.
- **On the lane:** the house lights dip, every pin jumps in value and the next box is crossed out.
- **Build:** small.

| | Gain (3 pins you go on to take) | Frame lost (average, to a late frame) | Net |
|---|---|---|---|
| Early | 3 × 15 = +45 | −6 to −22 | **+23 to +39** |
| Middle | 3 × 22 = +66 | −36 to −65 | **+1 to +30** |
| Late | 3 × 16 = +48 (with Tall 3 × 60 = +180) | −97 to −172 | **−124 to −49** (with Tall +8 to +83) |

### 6. Clear-out pin (uncommon, $6). Price: fallen pins stay away
**Card:** "When it falls, the pins that fell with it stay off the lane for two frames. Every standing pin grows one extra time in each of them."
Level 2 makes it two extra times. Level 3 adds a third frame of growing, with the pins still away for two.

- **How it changes play:** you choose who stays. A big hit empties the lane, and a small one feeds the pins you kept.
- **Say no when** you live on many pins falling at once (Landslide, Echo). **Clear yes when** two or three good pins need time. **Turned into an upside by** Split and Wreath, which both like an empty lane.
- **Interactions**
  - Twin and Student come back two frames late.
  - Pin quota becomes dangerous with a thin lane.
  - Survivor grows again whenever other pins fall.
- **What could go wrong:** a strike with it leaves nothing standing and two dead frames. Clear-out itself should return at once, and a strike should skip the stay-away. It also sits close to Clean-up, a "maybe" in the backlog, so build only one of them.
- **From:** thinning a forest. Clean-up in our backlog is the nearest relative.
- **On the lane:** fallen pins wait beside the lane with a "2", then a "1".
- **Build:** medium, because pins need a waiting state.

| | Gain (3 pins) | Cost (4 pins × 2 frames × yield per pin a frame) | Net per use |
|---|---|---|---|
| Early | 3 × 16 = +48 | 8 × 1.1 = −9 | **+39** |
| Middle | 3 × 14 = +42 | 8 × 3.4 = −27 | **+15** |
| Late | 3 × 8 = +24 | 8 × 6.8 = −54 | **−30** (positive only with Tall) |

### 7. High stakes pin (uncommon, $5). Price: the target
**Card:** "Every target is 20% higher. Every game you win pays $4 more."
Level 2 pays $6 more. Level 3 pays $8 more. The 20% never changes.

- **How it changes play:** it turns the run into a question of when to get out. Early targets are small and money is worth most. By level 4 you should have sold it.
- **Say no when** the next game is a boss you already fear. **Clear yes** in the first two shops after an easy win. **Turned into an upside by** a build that overshoots early and has a plan for the money (Prize fund, Coin-op).
- **Interactions**
  - Furnace likes it when you sell it.
  - Tip jar and Punch card make it a real money build.
  - If you pair it, you can't sell it by itself. **The pin splitter Josh suggested would be the way out**, which gives that fee a real purpose.
- **What could go wrong:** a player forgets they own it and dies at the level 3 wall. The bar has to show the raised part in another colour at every game start. It is close to dead in the nightly league if money matters less there.
- **From:** poker stakes. Wraith's timing in Balatro (above) is the nearest parallel.
- **On the lane:** a second, higher mark on the score bar with a coin beside it.
- **Build:** small.

| | Cost this game | Gain |
|---|---|---|
| Early | 20% of 100 = **−20** | $4 × 6 = **+24 a game for 14 games** |
| Middle | 20% of 340 = **−68** | +24 a game for 8 games |
| Late | 20% of 990 = **−198** | $0 of use |

*Held for games 4 to 9 it pays $24, about +144 points a game from then on.*

### 8. Short rack pin (rare, $8). Price: two rack spots
**Card:** "The two back corners of your rack stay empty. Pins you knock down come back worth 2."
Level 2 brings them back worth 3. Level 3 brings them back worth 4.

- **How it changes play:** you play with eight pins, all of them stronger. In the shop you stop filling ten spots and start levelling and pairing eight.
- **Say no when** both corners hold pins you paid for. **Clear yes when** they are plain, before level 3. **Turned into an upside by** Split, Wreath, Turkey or Crown, since eight pins are easier to clear.
- **Interactions**
  - Special pins in the corners sit out, so the shop must show that before you buy.
  - Huddle and Seed bag overlap with it. The higher value counts.
  - Bare rack removes all the good and leaves the hole.
- **What could go wrong:** the return value may be worth less than I think. Huddle measured −10 and Landslide +11 in the bot. If so, start at 3. A strike already returns pins at 2, so that should become 3 here.
- **From:** the 7 and 10 pins of a real rack. No game source.
- **On the lane:** two empty chalk rings in the corners.
- **Build:** small to medium.

| | Gain | Cost of the two spots | Net |
|---|---|---|---|
| Early | 8 second falls × 5 = +40 | 2 × 11 = −22 | **+18** |
| Middle | 8 pins × 10 = +80 | 2 plain spots × 20 = −40 | **+40** |
| Late | 8 pins × 16 = +128 | 2 built spots × 68 = −136 | **−8** |

*The middle gain is scaled from Head start. Two doublings on one pin measured +37, so one doubling on returns only is about +10.*

### 9. Shortcut pin (rare, $8). Price: where pins stand, and time
**Card:** "While it stands, pins you knock down come back in the middle row, worth 4."
Level 2 brings them back worth 6. Level 3 brings them back worth 8, which is the return cap.

- **How it changes play:** the game runs at double tempo. A pin is ripe two frames after it falls and crosses on the third. You can't wait any more.
- **Say no when** you leave big pins standing on purpose. **Clear yes when** you hit three or more pins on most balls. **Turned into an upside by** Parachute, Piggy bank or Fuse, which want crossings. Foul line wants a full front row but makes each miss cost triple.
- **Interactions**
  - Slow, Bench and Pull back buy back the lost time.
  - Bomb likes the crowd in the middle.
  - Bare rack turns it into pure harm, with pins returning worth 1 and already halfway to the line. Knock Shortcut down and leave it down.
- **What could go wrong:** the middle row fills up, so pins need a "nearest free spot" rule. Shortcut with Foul line needs a bot test before anything ships.
- **From:** Rush, applied only to pins that return.
- **On the lane:** pins drop from above into the middle row.
- **Build:** medium.

| | Gain | Cost of extra crossings | Net |
|---|---|---|---|
| Early | about +60 | 2.6 more × 17 = −44 | **+16** |
| Middle | 9 pins × 25 = 220, half reached in time = +110 | 2.5 more × 13 = −33 | **+77** |
| Late | about +150 | 3 more × 19 = −57 | **+93** |

*This is the least certain table. The gains for early and late are scaled by eye from the middle.*

### 10. Hangover pin (rare, $7). Price: the next game
**Card:** "Once a game, when it falls, the pins that fell with it score twice, for up to 100 extra. Your next game then starts on frame 3."
Level 2 is up to 150 extra. Level 3 is up to 200 extra.

- **How it changes play:** you steer around it in ordinary games and save it for the ball that wins a boss. Hitting it by accident hurts, so it is an obstacle you own.
- **Say no when** the next game is a boss. **Clear yes** on a boss you would otherwise lose. In game 18 there is no next game, so it is free once. **Turned into an upside by** Encore and Night shift, which switch on by frame number and so arrive two balls sooner after a hangover.
- **Interactions**
  - Bench loses two of its three still frames.
  - Holdover softens it by starting the short game with a ripe pin.
  - A Sweep bar comes two balls sooner.
  - Doubles should repeat the bonus under its own cap.
- **What could go wrong:** using it every game means eight-frame games with a big ball in each. If the bot likes that, raise the price to three frames. With Encore, the two bonuses should each count a pin's own value and never multiply.
- **From:** the name of the alley. Chaos boons (Hades) are the mirror image, with the price first and the reward after.
- **On the lane:** next game opens with frame boxes 1 and 2 crossed out.
- **Build:** small to medium.

| | Gain now | Cost next game (two average frames, to the last two) |
|---|---|---|
| Early | **+40** (best ball 40) | **−12 to −45** |
| Middle | **+100** (best ball 119, capped) | **−72 to −130** |
| Late | **+100** (capped), or +200 at level 3 | **−194 to −345**, and nothing in game 18 |

*It rarely makes points overall. It moves them to the game where you need them.*

### 11. Sponsor pin (uncommon, pays you $10). Price: the rest of the run
**Card:** "Take it and get $10. It never grows. You can't sell it, pair it or replace it."
It has no levels, and the shop never offers a second one.

- **How it changes play:** two extra pins right now, and a dead spot for the rest of the run. You feel clever at game 3 and see it standing there at game 16.
- **Say no when** your rack is nearly full of good pins. **Clear yes** in the first two shops, or when $10 finishes a pair you can already see. **Turned into an upside by** Share, which makes a pin worth 1 score Share's own value. Short rack also hides it in an empty corner.
- **Interactions**
  - Mirror beside it copies nothing.
  - It still counts as a body for Landslide and Pin quota.
  - Crossing costs only 1, even under Steep toll.
- **What could go wrong:** taken before the last shop it is nearly free money, so stop offering it after level 5. A new player may not grasp "can't replace", so keep it out until two bosses are beaten. The pin splitter must not remove it.
- **From:** Balatro's Wraith turned round, with money now and a permanent scar.
- **On the lane:** a pin wrapped in a plain advertising band, always showing 1.
- **Build:** small to medium, because the shop needs a locked spot.

| | Gain | Cost |
|---|---|---|
| Early | $10 × 6 = **+60 a game** | A plain spot, **−11** |
| Middle | +60 a game if spent on pins you still use | **−20** plain, about **−34** built |
| Late | about 0, since the early pins have been replaced | A built spot, **−68** |

### 12. Lights out pin (rare, $8). Price: information
**Card:** "While it stands, the numbers on your pins are hidden. Pins you knock down at 16 or more score twice, for up to 32 extra a ball."
Level 2 is up to 48 extra. Level 3 is up to 64 extra.

- **How it changes play:** you count. A pin doubles each frame, so a plain pin at 16 has stood four frames. The bonus asks the exact question the dark hides. Knocking Lights out down shows the numbers for that moment.
- **Say no when** your growth is uneven (Lantern, Arrow, Pennant), because you will lose count. **Clear yes** on a rack of plain and simple pins. **Turned into an upside by** pins you can read without numbers. Anchor stays put, and Head start always starts at 4.
- **Interactions**
  - Headliner can stack with it, so test the two caps together.
  - Pickpocket and Shuffle become far nastier.
  - Paired with Survivor, it stays up longer, which is good for the bonus and bad for you.
- **What could go wrong:** it could look like a bug, so the lane must visibly darken. The tap card and any crossing preview must hide values too, or the price is fake. It must never hide the aim line or the first pin touched, because that would make the throw harder.
- **From:** Runic Dome in Slay the Spire (linked above).
- **On the lane:** the lamps go down and each number becomes a dark tag. The number flashes as the pin falls.
- **Build:** medium, mostly finding every place a value is shown.

| | Gain | Cost (one misread a game: a crossing, and one pin taken too soon) | Net |
|---|---|---|---|
| Early | 3.4 pins at 16, two balls × 27 = +54 | 17 + 16 = −33 | **+21** |
| Middle | 8 pins, three balls × 32 = +96 | 13 + 32 = −45 | **+51** |
| Late | 9 pins, three balls × 32 = +96 | 19 + 32 = −51 | **+45** |

---

## Ranking
1. **Brink.** One pin, one frame, one clear dare. It teaches the red line better than any text.
2. **High stakes.** The best shop hesitation, and it changes the shape of a run. Its price grows by itself.
3. **Hangover.** It fits the alley's name, and it makes three games in a row one decision.
4. **Coin-op.** Gives late money a use.
5. **Short rack.** The biggest change to how you build.
6. **Sponsor.** The most painful, and cheap to try.
7. **Hog.** A good common, but Spare change needs checking.
8. **Intermission.** Reuses the gutter's crossed-out box.
9. **Lights out.** Boldest. Josh should play it before anyone argues about it.
10. **Shortcut.** Exciting, with the weakest numbers behind it.
11. **Tab.** Simple and fair, but it fades.
12. **Clear-out.** Sound, but the hardest to explain.

**What I would build first:** Brink, High stakes, Coin-op and Hangover. All four look small or nearly so, and they use four different prices.

## Rules to settle for the whole group
- **Single count** cancels bonuses. I would let the prices stand under it, so that boss becomes a real threat to these builds. The card already strikes cancelled bonuses through.
- **Prices should not level away.** Levels raise the good half. The exceptions are Intermission's free first fall at level 3 and Clear-out's extra frame.
- **Pairing locks a price in.** That makes the pin splitter more useful, except for Sponsor.

**Bot tests to run before shipping:**
- Hog with Spare change
- Shortcut with Foul line
- Intermission with Tall
- Hangover with Encore
- Lights out with Headliner

## Thrown away
- **Flip** (front and back rows trade places when it falls). Ripe pins go back to safety and the young ones cross for 1 or 2, so it has no real price. It is also Rake again.
- **Tilt** (standing pins swap at random and grow). This is random punishment, and Shuffle already does it as a boss.
- **Buy-in** (start every game 30 points down for a pin that starts at 8). It is brutal in game 1 and nothing by game 18, the wrong way round. Tab does the job better.
- **Big name** (gains worth each win, and targets rise for good). It is High stakes without the way out, and players would forget the scar.
- **Barrel** (one wide pin on two spots). It needs new physics and changes how the lane plays.
- **A pin that hides the back rows.** That makes the throw harder, which Josh has ruled out.
- **Every pin starts at 2, for a price.** This is Fresh oil, already turned down.

## Not covered
I did not play any of these, and nothing here tests real touch aim. How often a person wins by frame 7, which decides Tab, and how often they hit a lone front pin, which decides Brink, are not in what I read. Josh's Results logs may answer both. Nothing in the repository was changed.
