# Backlog team: what to build from the 16 December list (23 December 2026)

## The short answer
- **Build first:** Prospect, Clean-up and Red pin. **Boldest:** Clean-up. Then Caddie, String, Picket fence, Push, Fill ball, Candlepin and Baker.
- **Drop the four remaining "earns its start" pins** (Ditch, Line judge, Early bird, Banner). Six pins already do that job, all stopped at 8.
- **Strike payoffs have no enabler.** In my bot games an ordinary rack got no strikes in 12 full games, so Crown added nothing. Clean-up on the same rack gave 7 strikes in 12.
- **Leadoff as written is far too strong.** It added 291 points to a 297-point game, even capped at 60 extra a ball.
- **Matched set is close to dead.** Three equal pins worth 4 or more fell together on about 1 to 3 balls in 100.
- **Counter pin and Rotten pins are bosses, not pins.** They belong in the round of new bosses Josh asked about.

## How I checked
- **Read in the code:** the hooks named below, in `labs/first-run-guide/index.html`.
- **Measured:** rough versions of 12 pins, patched in memory; nothing in the repository changed. The rack was the tournament's mixed one (Quick growth 2, Lantern, Target, Survivor), at game 13, all ten frames, on 12 seeds. It scores 297 without the new pin.
- **Limits:** 12 games on one rack is a small sample. The bot aims better than people, and it does not know the plan behind a pin. "+59 ±20" means the average gain and its standard error.
- **Only reasoned:** everything not marked measured. Fill ball and Last call were not prototyped. Nobody has played any of this.

| Pin, level 1 unless said | Gain on 297 | Note |
|---|---|---|
| Leadoff, extra capped at 60 | +291 ±26 | +144 ±19 capped at 24 |
| Clean-up, returns worth 2 | +39 ±26 | +148 ±30 when returns are worth 4; 7 strikes both times |
| Baker, extra capped at 64 | +73 ±38 | |
| Red pin, extra capped at 60 | +59 ±20 | level 3 +91 ±24, same cap |
| Captain, my version | +58 ±23 | +1 ±32 on an all-plain rack |
| Picket fence | +56 ±18 | level 3 +45 ±16, so levels showed no gain |
| Push, my version | +56 ±27 | with Runaway +59 ±27; Runaway alone +21 ±9 |
| Mixer, extra capped at 64 | +39 ±24 | |
| String | +32 ±17 | with Anchor +74 ±18; Anchor alone +23 ±23 |
| Caddie | −6 ±11 | with Tall +129 ±29; Tall alone +62 ±19. With Lantern −8 ±36 |
| Candlepin, on the 5th fall | 0 | never reached five falls in one game; on the 3rd fall +12 ±11 |

## 1. Every idea on the list

### Yes, not built
| Idea | Verdict | Why |
|---|---|---|
| Picket fence | **Build, changed** | Rows of 4 or more stood after only 3 to 30% of balls, rows of 3 or more after 43 to 81%. Ask for 2 others, not 3. |
| Leadoff | **Change, later** | A clear aiming rule, but the first pin touched is about a third to a half of a ball's points. Cap it near 20 extra. Headliner and Target sit close by. |
| Red pin | **Build** | Nothing else asks a new question every frame. Needs a cap. |
| Called shot | **Hold** | The aim line shows only the first pin, so an exact count is mostly luck. |
| Mixer | **Build second** | A simple common, and a starter for Share, Kickback and Light pins. About half of fallen pins are felled by other pins. Cap it because of Tall. |
| Push | **Build, changed** | As written it only hurts unless you own a crossing pin. Give the pushed pins a growth too. |
| Caddie | **Build** | Nothing alone, strong in the right pair. |
| Sandbag | **Hold** | Slow, Bench, Pull back and Brake cover holding. It also feeds Tall with Foul line, just reined in. |
| Hand-off | **Drop** | Collection plate and Piggy bank already build one carrier. |
| Prospect | **Build** | The clearest "this changes my run" pin on the list. |
| Powder keg | **Drop** | It harvests for you, which removes the decision. It also needs scoring outside a ball, which is new state. |
| Scratch | **Drop** | The limit of 32 hides ×5 growth, and Runner and Fading already give ×4. |
| Matched set | **Drop** | Measured as nearly dead. |
| Guard | **Drop** | A good hit that scores nothing feels bad. Shield protects and pays. |
| Last call | **Build second** | Good drama. The standing board was worth about 35 to 75 against targets of 100 to 760, so it only saves close games. |
| Fill ball | **Build, changed** | As written it is a free frame every game. Tie it to your last frame. |
| Collection | **Merge into Baker** | Same idea, and the name clashes with Collection plate. |
| Baker | **Build, changed** | Takes Collection's gentler payout and a cap. |
| Mentor | **Drop** | Landslide, Huddle, Relay and Seed bag all raise what pins come back worth. |
| Captain | **Change, then test** | Its own growth hits 32 at once. I tried "plain pins grow one step faster". It helped a mixed rack and did nothing on an all-plain one, so the plain-rack plan is unproven. |
| Ditch | **Drop** | A gutter ball now costs two frames, and the start-worth group is full. |
| Line judge | **Drop** | Start-worth again. Parachute and Piggy bank reward crossings better. |
| Early bird | **Drop** | Start-worth again, and it helps runs that are already winning. |
| Banner | **Drop** | Start-worth again, and Pennant already counts bosses. |
| Bumpers | **Drop** | Gutter guard, Lucky, Edge and Gutter cover it. A bounce would also change the ball's path. |
| Overkill | **Build as gear** | "Points past the target pay $1 for every 25, up to $3." It pulls against finishing early. The numbers are a guess. |
| Second wind | **Drop if Last call is built** | Same job. |
| Spare bag | **Build with the pin splitter** | A split needs somewhere to put the second pin when no plain pin is left. |
| Counter pin | **Boss round, softened** | "Pins score half until the marked pin falls." Scoring nothing is too harsh given real aim. |
| Rotten pins | **Boss round** | A good threat to plans that knock everything down. |
| Stacking boss rules | **Hold** | Five difficulties arrived since. Keep it for a level above Legend. |

### Maybe
| Idea | Verdict | Why |
|---|---|---|
| String | **Build** | It pays off Anchor, Slow, Tall and Glass, and an accidental hit cashes your best pin early. |
| Hot streak | **Drop** | Quick growth level 2 already grows ×4 to 64. |
| Clean-up | **Build** | It makes strikes possible, which wakes up several quiet pins. |
| Wood | **Hold** | A pin lying in the way is new physics and would bend the aim line's promise. |
| Candlepin | **Build, changed** | Five falls is too slow. Start at four and keep the count between games. |
| Crosswind | **Drop** | Shuffle already moves the board, and sliding pins would collide. |

## 2. The best ten

### 1. Prospect pin (uncommon, $5). Top three
- **Rule:** "If it's left standing for 4 frames in a row, it becomes a random rare pin for the rest of the run."
- **Levels:** level 2, 3 frames. Level 3, 3 frames, and the rare pin arrives at level 2.
- **Decision:** a pin from the back row reaches the front row on its fourth frame. You must bowl around it all the way to the red line, then play the rare you get.
- **Up and down:** a rare for $5, but you don't choose it, and protecting it costs you shots.
- **Works with:** Bench holds it back for three frames. Slow gives it more room. Pickpocket can halve it but doesn't stop the count.
- **Could go wrong:** Bench or Slow makes it certain. In normal-length games it turned in 6 of 12 unaided and 12 of 12 with either. That uses up a pin, so I think it is fair. A late Pennant is great and an early one is useless.
- **From:** Ballionaire's Caterpillar, per the 16 December notes. I did not check it again.
- **On the lane:** four small marks light one by one, then the pin flashes and changes.
- **Build:** medium.

### 2. Clean-up pin (rare, $8). Top three, and the boldest
- **Rule:** "While it stands, pins you knock down stay off the lane. When it falls, they all come back worth 2."
- **Levels:** worth 3, then 4.
- **Decision:** thin the lane until a strike is easy, then choose the ball that brings everyone back.
- **Up and down:** strikes and a strong return, but fewer pins are growing while you wait.
- **Works with:** Crown, Turkey and Re-spot finally get strikes. Wreath likes a nearly empty lane. Pin quota punishes it hard, and Bare rack wipes the return.
- **Could go wrong:** a player may think pins are lost. Huddle and Twin do nothing while pins are off. Crown beside it showed no extra gain (+128 ±39 against +148 ±30 alone, level 3), so the strike build still needs a person to try it.
- **From:** nine-pin bowling and candlepin, per the notes.
- **On the lane:** missing pins wait in a small row at the pit, then drop back together.
- **Build:** medium.

### 3. Red pin (uncommon, $6). Top three
- **Rule:** "While it stands, one other pin has a red head each frame. Knock that pin down and it scores 4 times its value, for up to 60 extra."
- **Levels:** 5 times up to 90 extra, then 6 times up to 120. I measured level 3 only at a cap of 60.
- **Decision:** chase the red head now, or keep building.
- **Up and down:** a bonus on offer every frame. The down side is mild, because chasing it breaks up your plan. That is fine at this size.
- **Works with:** Doubles can repeat it once it is added to that list. Tall makes the red pin huge, which is why the cap matters. Single count cancels it.
- **Could go wrong:** the red head lands on a pin worth 1, or on one you can't reach. The Red pin itself must stay standing.
- **From:** red-headpin nights, Peggle and Peglin, per the notes.
- **On the lane:** one pin wears a red head until the next frame.
- **Build:** small to medium.

### 4. Caddie pin (uncommon, $6)
- **Rule:** "After each ball, it moves to a free spot next to your most valuable standing pin."
- **Levels:** grows ×3, then ×4, up to 32.
- **Decision:** what to pair it with. The pair's other rule then follows your best pin.
- **Up and down:** very strong in a pair, close to nothing alone.
- **Works with:** Tall lets your best pin pass 32 wherever it goes. Charity scores your best pin while it stays up. Mirror copies it every frame.
- **Could go wrong:** Caddie with Charity beside a Tall pin could score 128 again and again, so test that first. Shuffle breaks the position for a ball. With no free spot it stays put.
- **From:** Ultrapool and Bowlatro, per the notes.
- **On the lane:** it hops to its new place as the pins advance.
- **Build:** medium.

### 5. String pin (uncommon, $6)
- **Rule:** "When it falls, your most valuable standing pin falls too and scores."
- **Levels:** your best 2 pins, then your best 3.
- **Decision:** grow one pin somewhere safe, then cash it by hitting an easier one.
- **Up and down:** it solves reach, but a stray hit cashes your best pin early.
- **Works with:** Anchor at the back becomes a savings account. If the best pin has a Shield, the Shield saves it and pays triple. Kingpin stops paying, since two pins fell.
- **Could go wrong:** with Tall or Glass one easy hit is worth 81 to 128. Pickpocket drains the same pin.
- **From:** Ultrapool's Muffin and string pinsetters, per the notes.
- **On the lane:** a cord snaps tight between the two pins and pulls the second one over.
- **Build:** small.

### 6. Picket fence pin (uncommon, $6)
- **Rule:** "While 2 or more other pins stand in its row, the whole row grows one extra time each frame."
- **Levels:** level 2 needs 1 other pin. Level 3 needs 1 and also covers the row behind.
- **Decision:** leave a row whole, which means it reaches the red line whole.
- **Up and down:** fast growth for three or more pins, then they all threaten to cross together.
- **Works with:** Foul line pays for taking that row at the front. Parachute covers the crossing. Sweep bar resets it.
- **Could go wrong:** it is close to Arrow, turned sideways. My level 3 test needed only 1 other pin and gained nothing over level 1, hence the row behind.
- **Josh's question about reaching the row in front:** I did not test it. The rule doesn't need it, since any whole row grows.
- **From:** Luck be a Landlord and Dorfromantik, per the notes.
- **On the lane:** a rail lights along the row.
- **Build:** small.

### 7. Push pin (common, $4)
- **Rule:** "When it falls, standing pins next to it advance one more row and grow one extra time."
- **Levels:** near it, then in a wide ring around it.
- **Decision:** when to hurry pins toward the red line.
- **Up and down:** growth now, with one frame less to use it.
- **Works with:** Runaway and Fuse arrive sooner. Fare and Foul line want pins at the front. Pull back is its opposite. Steep toll makes it dangerous.
- **Could go wrong:** new players may push pins over the line by accident. Anchor should not move.
- **From:** Into the Breach and The Bazaar, per the notes. The extra growth is mine.
- **On the lane:** its neighbours lurch forward and their numbers jump.
- **Build:** small.

### 8. Fill ball pin (uncommon, $6)
- **Rule:** "Knock it down on your last frame and you get one more frame. Once a game."
- **Levels:** twice a game, then three times.
- **Decision:** keep it reachable for the final frame, when the board is ripest.
- **Up and down:** a real rescue, but your last ball has to go through one particular pin.
- **Works with:** Encore pays on both late balls. Holding a full board for the end suits Anchor and Slow. Early close moves the last frame to 8.
- **Could go wrong:** it does nothing in games you win early. It never adds money for frames left, which the original did.
- **From:** the tenth frame's bonus ball, pinball and Peggle, per the notes. The last-frame trigger is mine.
- **On the lane:** a new frame box slides onto the score board.
- **Build:** medium.

### 9. Candlepin (rare, $8)
- **Rule:** "Each time it falls it lights a candle. On the fourth, every standing pin falls and scores, and the count starts again."
- **Levels:** on the third, then on the second. The count carries between games.
- **Decision:** save the last candle for a ripe board.
- **Up and down:** a guaranteed strike when you choose it, after three falls that do little.
- **Works with:** the full clear counts as a strike, so Crown, Turkey and Re-spot all pay. Bolted pins stay up.
- **Could go wrong:** Encore on the same ball scores the whole board twice, with no cap. Test that before release, especially at level 3.
- **From:** Ultrapool's Candle and real candlepin bowling, per the notes. It also covers Clean sweep from the rares list.
- **On the lane:** candles on the pin's shoulder, then all the pins drop at once.
- **Build:** small to medium.

### 10. Baker pin (uncommon, $6)
- **Rule:** "When it falls, it scores its value again for each different kind of special pin that fell with it, for up to 64 extra."
- **Levels:** up to 96 extra, then 128. A pair counts as two kinds.
- **Decision:** own odd pins instead of levelling one, and hit them together.
- **Up and down:** rewards a wide rack, which means lower levels. Weak in the first shops.
- **Works with:** Bomb and Huddle bring a mixed group down together. Doubles can repeat it. Single count cancels it.
- **Could go wrong:** counting kinds is hard to see, so light each pin as it counts.
- **From:** the Baker format in league bowling, plus the Collection idea.
- **On the lane:** each different pin flashes once and adds to the Baker's number.
- **Build:** small.

**Next in line:** Mixer, Last call, then Leadoff with a low cap.

## 3. Three forgotten ideas
I stopped at three; the others repeated a pin we have or needed Mult.

1. **No-tap** (gear, about $8; `docs/design/rares/pitches.md`, A2). "Knocking down every pin but one counts as a strike." The Mult reason is gone. The new reason is that strikes are rare and Crown, Turkey, Re-spot and Rebound all wait for one. The file says Josh asked for something like it on 2 December. It sits well beside Wreath.
2. **Pickup** (gear, about $8; same file, C1 "Spare marks"). "Knock down every pin your last frame left standing and they score twice, for up to 48 extra." It needs at least two pins left. It brings spares into the game: one ball to break the rack, one to clean up. Those pins need a mark on the lane.
3. **Backstop pin** (uncommon, about $5; `docs/design/pin-power-refresh/ideas-combos.md`, a variant of Bumper). "Only the ball can knock it down. Pins that bounce off it and fall score twice, for up to 48 extra." The bounce count is still in the physics code. Warning: Josh bought the old Bumper once in 58 offers, though it paid Mult then.

**Thrown away:** Pocket (a one-pin strike gives almost nothing without Mult), Channel's gutter battery (two-frame gutters), Feeder (Target and Burner), Trade-in (Furnace), Understudy (too close to Stand-in, already turned down).

## 4. How hard the top five are to build
All in `labs/first-run-guide/index.html`. "Prototyped" means a rough version ran in memory.

**One trap for all of them.** `tick()` also runs on copies of the pins, for the bots and for a second, unshown roll inside `throwBall()`. The copies share each pin's `item`. `advance()` also runs for the Next preview. So neither may change a pin's saved data. Counts and transformations belong in `resolve()` or `famAfter()`.

| Pin | Size | What I found |
|---|---|---|
| **Prospect** | Medium | `p.b` already counts frames stood, resets on a fall and is saved. `dropRule()` is the precedent for a pin changing mid-game (Fading). Do the change in `resolve()`, drawing from `rng()` so a reload gives the same rare. It must avoid a rare already in the pair. `openPlan()` opens uncommons before rares, so a new player could own Prospect with no rares open; I would let it draw from all of them. Only the count was prototyped, not the change. |
| **Clean-up** | Medium | Returns go through `back2` and `refill()` in `advance()`. The missing pins can be worked out as the rack, minus the board, minus `g.burnt`, so no new save field is needed. It must also release them when it crosses or is swept. The waiting row is new drawing. Prototyped. |
| **Red pin** | Small to medium | A standing-pin bonus in `scoreAdv()`, like Foul line. The marked pin is new state: pick it once a frame, save it in `saveRun()` and `loadRun()`. Little duckpins have no rack number, so leave them out. Prototyped. |
| **Caddie** | Medium | Move it in `advance()` before `refill()` places returning pins and before Mirror copies. `blockers()` and `RD()` give the free-spot test. The hop is new animation. Prototyped. |
| **String** | Small | Bomb's block in `tick()` already fells other pins, and the same few lines work. Shield saves run by themselves. Prototyped. |

**Also needed for any pin:** its card, art and animation, Doubles' list (`DBLN`) if it pays a bonus, the list of bonuses Single count strikes out, and the log's names. League exclusions are in `TN_OUT`.

**For Fill ball:** `g.frames` holds exactly 12 boxes and Overtime uses all 12, so that array and the board must grow.

**Shop effect:** by the counter's weights, adding all ten (one common, seven uncommon, two rare) makes any one existing pin about 12% less likely per draw, so levelling up gets a little harder. Adding four or five at a time would soften that.

## Suggested first batch
Prospect, Clean-up, Red pin, String and Push. That is one common, three uncommons and a rare. Two are small to build, and each asks something different of the player. Add Caddie once its pair with Charity and Tall has been tested.

Scratch files, including the prototype patches: `/tmp/pins2/backlog/`.
