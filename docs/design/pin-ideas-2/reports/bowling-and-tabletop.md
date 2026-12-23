# Bowling, tabletop and physics team: pins from ripening, push-your-luck and alley games

## Short version
11 pins, ranked.
- **Top three:** Boiler (a gauge for the whole board that can burst), Ball return (one free trip past the red line, then a second lap), No-tap (nine down is a strike).
- **Boldest:** Tab (it scores nothing until your last ball, and a gutter ball wipes it).
- **The gap they fill:** today the only cliff is the red line, and it takes pins one at a time. The best luck-pushing games also give you a rising total for everything at once, a last beat of danger you can see, and a reason to go small now for a big ball next. Boiler, Hanger and Hammer each add one of those.

## What was checked
**In the code**
- The lane has five rows. A plain pin back at the far end is worth 1, 2, 4, 8, 16 as it advances, then crosses worth 16. 32 needs help such as Slow, Head start or faster growth.
- "Grows an extra time" pins (Target, Survivor, Open frame, Arrow, Split) all add to one set, so two of them on the same pin give one extra growth, not two. Burner is the exception: pins in its reach get two.
- Last stand already has a "waiting on the line" state, and `advance` already accepts a strike decided elsewhere (`ctx.strike`).
- Doubles only repeats bonuses on its own list, so a new bonus isn't doubled unless someone adds it. I suggest leaving all of these off at first.

**Measured:** only Boiler's limit, in a toy model with no lane physics (below). All other numbers are reasoned.

**On the web**
- Pages I read are linked under each pin. I read them through a summarizing tool, so check a page before quoting it to players.
- Five pages didn't load: Wikipedia's Can't Stop, Farkle and Table shuffleboard, and the Stardew wiki's Cask and Giant Crop. Anything about those is **from memory**.
- I used 28 web calls, slightly over the 25 suggested.

---

## The pins, ranked

### 1. Boiler pin (rare, $8). Top three
**Card:** "While it stands, every pin grows one step faster (×2 becomes ×3). If your standing pins add up to more than 60, it bursts. They all lose half their value and it’s out for the game."
- **Levels 2 and 3:** the limit is 90, then 130.
- **How it changes play:** each frame you ask if the whole rack can take one more growth. You trim small pins to make room for a big one, and harvest earlier and more often.
- **Up side:** faster growth everywhere from frame 1. **Down side:** a hard ceiling on the board, half the board lost, and the pin gone.
- **Interactions**
  - **Rake** doubles every standing pin, so it can burst the boiler at once.
  - **Forfeit** should be additive (×4), which reaches 60 very fast.
  - **Pickpocket** halves your best pin, which lets off pressure.
  - **Tall** and Boiler pull in opposite directions, which is good. The strongest known builds need a huge board, and Boiler refuses one.
- **What could go wrong**
  - Cold lane and Flat rate take away the growth but leave the burst.
  - Players need the total on screen, or the burst feels unfair.
  - The limit is sensitive. Toy model, 3,000 games per setting, best hold-or-harvest rule for each:

| Limit | Average score | Games that burst |
|---|---|---|
| No Boiler | 136 | – |
| 40 | 133 | 99% |
| 60 | 174 (+28%) | 71% |
| 80 | 205 (+51%) | 53% |
| 100 | 242 (+78%) | 45% |
| 160 | 329 | 16% |
| 240 | 360 | 0% |

  - Above about 100 it is just free growth, so I set level 1 at 60. The real bots need to confirm it.
- **From:** The Quacks of Quedlinburg. You draw from a bag, each draw raises the chance of a bust, and [this breakdown](https://shippboardgames.blogspot.com/2020/02/design-practicum-dissecting-quacks-of.html) says a bust limits which rewards you keep rather than taking them all. Hence half, not zero.
- **Player sees:** a gauge on the pin's belly fills and reddens. On a burst, steam vents and every number drops.
- **Build:** medium. Growth like Forfeit's, one sum after the board settles, a gauge.

### 2. Ball return pin (uncommon, $6). Top three
**Card:** "The first time it crosses the red line each game, it costs nothing and goes to the back row with its value. It can grow to 64. If it crosses again, it costs double."
- **Levels 2 and 3:** it can grow to 96, then 128.
- **How it changes play:** you let a ripe pin go on purpose, then commit to a second lap. Where you place it matters:

| Starts in | Turns round after | Value at the turn | Then |
|---|---|---|---|
| Back row | Frame 5 | 16 | 64 by frame 8 |
| Front starting row | Frame 2 | 2 | 32 by frame 7, then it crosses |

- **Up side:** a 64 pin without Tall. **Down side:** one stray hit restarts it at 1, and a missed second lap costs up to 128.
- **Interactions**
  - **Encore** (frame 7 on) lines up with the end of the second lap.
  - **Pull back** buys two more rows on lap two.
  - **Rush** runs both laps in half the time.
  - **Steep toll** makes the second crossing brutal.
- **What could go wrong**
  - Parachute or Piggy bank would also cover the second crossing. That is fair, but the double cost should apply first.
  - A full back row needs Rake's "as far back as it fits" rule.
  - An older, unbuilt pitch in `docs/design/rares/pitches.md` had the same name, but it came back worth half. This is a different pin.
- **From:** the alley's own ball return, plus curling. Teams sometimes [pass up a point to keep the last stone](https://defector.com/why-john-shuster-gave-up-a-point), because the later shot is worth more.
- **Player sees:** it drops past the line, rides the ball return up the side, and pops up at the back with the same number and a ring.
- **Build:** medium.

### 3. No-tap pin (uncommon, $6). Top three
**Card:** "If it falls and only one pin is left standing, the ball counts as a strike."
- **Levels 2 and 3:** two or fewer left, then three or fewer.
- **How it changes play:** you choose which pin to spare. Strikes stop meaning "wipe the board", so one ripening pin can live through them.
- **No down side, and that is fine:** it scores nothing itself, and nine down is still hard. It makes the weak strike pins worth buying. The tournament found no measurable help from Crown, Turkey and Re-spot.
- **Interactions**
  - **Wreath** as the pin left standing gives double score and a strike.
  - **Turkey** fills faster.
  - **Re-spot** can fire with your best pin still up.
  - **Bolted rack** makes nine down rare.
- **What could go wrong**
  - Duckpin's little pins count as standing and can spoil it.
  - Level 3 with Crown 3 needs a bot check.
  - **Open frame** pays nothing on a ball that counts as a strike.
- **From:** no-tap league nights (from memory; I found no page to confirm the rules). It was pitched on 9 December as $10 gear, and that note says Josh asked for it on 2 December. As a pin it must fall, so you have to aim for it.
- **Player sees:** the strike flash plays while the last pin stands in a spotlight.
- **Build:** small.

### 4. Hanger pin (common, $5)
**Card:** "It waits on the red line for one frame before it crosses. Knock it down while it waits and it scores 3 times its value. If it crosses, it costs double."
- **Levels 2 and 3:** 4 times, then 5 times. The extra stops at 60, 90, 120.
- **How it changes play:** a private cliffhanger. Take a sure 16 now, or 48 next frame with one ball to do it.
- **Up side:** triple. **Down side:** a miss costs 32 on a plain 16, and you may have to break a good board to reach it.
- **Interactions**
  - **Foul line** also pays on it, but if it crosses the cost is six times.
  - **Runaway** paired with it softens the miss. Runaway's gain should replace the double cost.
  - **Last stand** must not add a second waiting frame.
  - **Short line** brings it to the edge sooner and halves the cost.
- **What could go wrong:** it adds to the Foul line family, which already leads. It overlaps Last stand, but it is one pin, not the whole rack.
- **From:** table shuffleboard. [This guide](https://www.libertygames.co.uk/faq/answer/how-to-play-shuffleboard/) describes hanging a puck over the edge as a gambit. That it scores extra is from memory.
- **Player sees:** it tips forward over the red line and rocks.
- **Build:** small, using Last stand's state.

### 5. Neon pin (uncommon, $5)
**Card:** "Its light is on every second frame, starting with frame 2. Knock it down lit and it scores 3 times its value. Knock it down dark and it scores nothing."
- **Levels 2 and 3:** 4 times, then 5 times. The extra stops at 64, 96, 128.
- **How it changes play:** it gives the game a beat. You plan two balls at a time, one around it and one through it.
- **Up side:** triple every other frame. **Down side:** half your balls must avoid it, and a stray hit wastes it.
- **Interactions**
  - **Shield** stops a dark hit from knocking it down.
  - **Encore** on frame 8 or 10 matches a lit frame.
  - **Bomb** next to it is a hazard on dark frames.
  - **Gutter fine** and gutter balls use up frames and can flip your plan.
- **What could go wrong:** "scores nothing" must be obvious before the throw. The light has to follow the frame number, not the ball count.
- **From:** my own design from the "alternating states" part of the brief. No single source.
- **Player sees:** a neon tube on the pin, clearly on or clearly dead.
- **Build:** small.

### 6. Late bloomer pin (uncommon, $5)
**Card:** "It’s worth 1 until it has stood for four frames. Then it’s worth 40."
- **Levels 2 and 3:** 56, then 72.
- **How it changes play:** all or nothing. From the back row it blooms on the red line and gives you one frame to take it. From the front starting row it crosses first, so its rack spot is a real decision.
- **Up side:** 40 where a plain pin has 16. **Down side:** knocked early it is worth 1 and starts over. Missed ripe, it costs 40.
- **Interactions**
  - **Slow, Bench and Pull back** widen the window.
  - **Lantern and other growth pins** do nothing for it, so it wants a different rack.
  - **Mirror** next to it copies the 40 when it blooms.
  - **Holdover** paired with it should carry 32 at most.
- **What could go wrong**
  - Anchor or Slow 3 gives a 40 pin every four frames with no risk. A pin that never advances should bloom at 32, as the game's limit already says.
  - Low ceiling holds it to 16.
- **From:** ripening games. In Garden Horizons a grown crop left in the ground [rises to 2 times and then 3 times its price](https://www.droidgamers.com/guides/garden-horizons-ripening-mechanic/). The guide's advice is mostly to wait, because waiting costs only time. That is the flaw this pin avoids: here the ripe moment sits on the cliff.
- **Player sees:** a tight closed pin that opens in one pop on the fourth frame.
- **Build:** small to medium.

### 7. Tab pin (rare, $7). Boldest
**Card:** "When it falls, its value goes on the tab instead of your score. After your last ball, the tab pays 3 times over, up to 90. A gutter ball wipes the tab."
- **Levels 2 and 3:** 4 times up to 150, then 5 times up to 220.
- **How it changes play:** you play the whole game behind, trusting the tab. You avoid the gutter, and you give up the money for finishing early.
- **Up side:** a big final payment. **Down side:** no points now, and one gutter ball loses everything on it.
- **Interactions**
  - **Student and Veteran** come back worth more, so each fall adds more.
  - **Overtime** gives two more frames to build it.
  - **Edge and Gutter pins** clash with it, by design.
  - **Early close** still pays it, after eight balls.
- **What could go wrong**
  - If you hit the target early, the tab is lost. The card may need to say so.
  - It is a safety net like the backlog's Last call, so build only one of them.
- **From:** pinball. The end-of-ball bonus builds as you play, and [a tilt forfeits it](https://pinballprimer.github.io/glossary.html).
- **Player sees:** a paper slip by the score with a growing number. It tears on a gutter ball, or pours into the bar at the end.
- **Build:** medium (new saved state and an end-of-game payment).

### 8. Hurry-up pin (common, $4)
**Card:** "It starts and comes back worth 16, and halves each frame it’s left standing. Nothing makes it grow."
- **Levels 2 and 3:** 24, then 32.
- **How it changes play:** it is the one pin that ripens backwards. It pulls you to the back row now while everything else says wait.
- **Up side:** 16 points soon after every return, and it is almost harmless at the red line. **Down side:** it can never be big, and chasing it breaks up your board.
- **Interactions**
  - **Spare change** pays 4 times at worth 4 or 2, so its falls would score 16, 8, 16, 8, 1.
  - **Mirror** next to it copies 16.
  - **Low ceiling** hardly touches it at level 1.
  - **Bare rack** kills it.
- **What could go wrong:** it **breaks the standing rule that pins come back worth 8 at most**, so Josh must agree. At 8 it loses to Head start. Late in a run it is weak, which suits a common.
- **From:** pinball's [hurry-up](https://pinballprimer.github.io/glossary.html), a shot whose value starts high and drains until you make it.
- **Player sees:** a bright pin that visibly dims as its number drops.
- **Build:** small.

### 9. Hammer pin (uncommon, $6)
**Card:** "While it stands, if your ball knocks down one pin or none, the best pin your next ball knocks down scores 3 times."
- **Levels 2 and 3:** 4 times, then 5 times. The extra stops at 40, 64, 90.
- **How it changes play:** a small ball becomes a wind-up. Snipe one pin, let the rest grow, then swing.
- **Up side:** a loaded second ball. **Down side:** the first ball scores almost nothing.
- **Interactions**
  - **Kingpin** alone pays its bonus and loads the Hammer.
  - **Headliner** adds to the same pin.
  - **Heavy pins** make single hits easy.
  - **Pin quota** scores the first ball at zero.
- **What could go wrong:** Kingpin, Hammer and Heavy pins could become a routine. The cap matters, and the bots should try that rack first.
- **From:** curling's hammer and the blanked end, [explained here](https://defector.com/why-john-shuster-gave-up-a-point).
- **Player sees:** after a small ball the pin glows and stays lit until the next hit.
- **Build:** small.

### 10. Strike pot pin (rare, $8)
**Card:** "Each frame without a strike adds 3 to its pot, up to 45. A strike pays you the pot. The pot carries over from game to game."
- **Levels 2 and 3:** adds 4 up to 75, then adds 5 up to 105.
- **How it changes play:** a promise that grows across the run. Cash it in an easy game, or carry it to the boss.
- **Up side:** it builds by itself. **Down side:** a rack slot that pays nothing until you clear the lane.
- **Interactions**
  - **No-tap** makes it far easier to win.
  - **Open frame** works on the same non-strike frames, then the strike cashes both.
  - **Light pins** help the clearing ball.
  - **Single count** should block the payment but keep the pot.
- **What could go wrong:** at 45 it is small by game 12 without levels. Selling the pin loses the pot, and the card must say so.
- **From:** a league strike pot. One entrant a week gets one shot at it and the money rolls over on a miss. In [this story](https://melmagazine.com/en-us/story/bowling-gambling-games) about $400 was tipped onto the lane and had to be bowled through.
- **Player sees:** bills pile up round its base, and the strike scatters them.
- **Build:** medium (saved with the run).

### 11. Fallow pin (uncommon, $6)
**Card:** "While it stands, if every pin you knock down is on one side of the lane, the best pin on the other side grows an extra time. Pins in the middle don’t count."
- **Levels 2 and 3:** the best two, then the best three.
- **How it changes play:** crop rotation. Work the left while the right gets rich, then switch.
- **Up side:** steady growth for tidy aim. **Down side:** it holds you to half-lane balls, and one stray pin cancels it.
- **Interactions**
  - **Heavy pins** keep the fall on one side.
  - **Bomb** and Kickback spoil it.
  - **Arrow** on the resting side adds nothing to the same pin, because extra growths don't stack.
  - **One side** makes one half much harder to work.
- **What could go wrong:** "side" needs a faint light on the lane. It may read as fussy.
- **From:** crop rotation, as named in the brief. No game source checked.
- **Player sees:** the resting half glows softly, and its best pin pops up a size.
- **Build:** small.

---

## What luck-pushing games teach about making the wait feel good
1. **Make the bust hurt, but not take everything.** Quacks limits what you keep. A [Carnegie Mellon student project on daring](https://gamedeveloper.com/design/emotions-and-mechanics-2-lessons-about-daring) found that people stop taking risks when failure is harsh, and that choices stop feeling like risks when nothing is lost. Aim for half, not zero.
2. **Pressure is not daring.** The same project found a timer made people anxious and regretful. Rules that rush the player feel worse than rules that tempt them. Hurry-up works only because leaving it costs so little.
3. **The first danger should be a warning.** In Incan Gold the first hazard of a kind does nothing and the second ends the round ([rules in this review](https://opinionatedgamers.com/2011/11/22/incan-gold-review/)). Hanger's waiting frame and Boiler's gauge do that job here.
4. **Pay something during the wait.** The Quacks breakdown puts its pull down to constant expectation of a reward. A frame spent holding should still show something rising, such as numbers popping, a gauge or a pot.
5. **Waiting must cost more than time.** Garden Horizons' guide mostly says to wait. If one answer is nearly always right, there is no decision. Growth pins with no crossing risk (Anchor, Slow 3) drift that way.
6. **Going early needs its own reward.** In Incan Gold a player who leaves alone takes everything left on the path. Early harvests here mostly just score less. Spare change is one good answer, and Hurry-up and Hammer add two more.
7. **Let progress already banked push you on.** In Can't Stop and Farkle, what you have set aside this turn tempts you to roll again (from memory). Tab and Strike pot work that way.

## Alley history worth using for names and art
- Tommy Ryan's Toronto Bowling Club was [on the fourth floor at Yonge and Temperance](https://5pinbowling.blogspot.com/2010/12/5-pin-bowling-at-beginning.html), with its first bowlers' meeting in October 1905 and 11 lanes. In 1915 it moved to 66–68 Temperance Street.
- The same page says writers of the day called five-pins "little wooden men". Rubber bands were added in 1912 because balls slipped between the pins. Ryan lost his hotel business to prohibition. It says nothing about whether the club served drink, so don't claim it was dry.
- Pinboys sat on a ledge above the pit, pulled their legs up as the ball hit, often worked two lanes, and [were paid by the game](https://vault.si.com/vault/1988/03/14/working-for-pin-money-a-bowling-alley-pinboys-life-wasnt-for-the-indolent).

## Thrown away, and why
- **Handicap pin** (all pins double if you're under half the target at frame 6): rewards playing badly on purpose. An earlier Handicap was also cut as unreadable.
- **Poker hand or straight pin** (bowling poker deals a card per strike or spare): too close to Matched set, and to Ladder, which round 1 left out.
- **Pinboy pin** (fallen pins come back closer): less time to grow and no real gain.
- **Trap crop pin** (pays crossing costs from its own value): Piggy bank and Parachute already cover it.
- **Ball lock pin** (falls are stored, then released together): the backlog's Clean-up and Candlepin.
- **Rubber band pin** (closes the gaps between pins): changes the physics and makes the lane easier for everyone.
- **Crossover pin** (scores more when you switch sides): Fallow is the same idea through growth, which suits this game better.

## For Josh to decide
- **Hurry-up:** may one pin come back worth 16, past the limit of 8?
- **Tab or Last call:** they do a similar job, so I would build one. I prefer Tab because you play toward it all game.
- **Bot order:** Boiler's limit first, then Kingpin with Hammer and Heavy pins, then No-tap 3 with Crown 3 and Strike pot.

Nothing in the repository was changed. The toy model is `/tmp/pins2/tabletop/boiler.py`.
