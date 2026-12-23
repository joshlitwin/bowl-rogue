# Sol: more bosses for Temperance Lanes (design round, 23 December 2026)

I played nothing and ran no bot this round, and nothing here tests real touch input. Tags: **[code]** read in `labs/first-run-guide/index.html`, **[bot]** an earlier measured result, **[Josh's log]** his House run of 18 December, **[reasoned]** my judgement. Every number inside a new boss is a starting guess.

**In short**
- Build Rival ball, Rotten pins and One way first.
- Levels, pairs, gear and money have no boss that bites them today.
- Whole-run growth, neighbours and crossing on purpose are barely touched.
- Shuffle and Gutter fine do almost nothing in the bots.
- Low ceiling's card shows the wrong number in levels 5 and 6, and three cards change their number during a run.

**Since my 17 December report:** Low ceiling, Cold lane and Single count are gentler in levels 5 and 6. Legend's last level is ×2.3 (it was ×2.6). The Gutter fine, Foul line and Strike night clarity fixes went in.

## 1. The 16 bosses today

**When they appear [code].** Level 1 draws from Mop bucket, Pin quota, Gutter fine and One side. Levels 2 to 6 draw from everything left, with no repeats and no regard to level. League nights draw all six slots from the whole pool.

**How hard [bot].** The 12 December matrix counts boss games won across eight plans. The planner doesn't know the boss, so it plays like someone ignoring the rule. Cells are 6 to 8 seeds, so treat them as signals. With no boss the wins were **61/64, 48/64 and 38/48** at levels 2, 3 and 4. All four level 1 bosses lost no game (96 of 96 each).

| Boss | Plan it bites | L2 /64 | L3 /64 | L4 /48 | Verdict |
|---|---|---|---|---|---|
| Pickpocket | One big pin | 46 | 38 | 19 | Best of the set. You see it happen and can answer it |
| Cold lane | Fast growers | 48 | 33 | 21 | Strong. Feels like Flat rate |
| Low ceiling | Big pins | 56 | 27 | 7 | Was the hardest. Its level 4 limit has since gone from 16 to 32, so the 7 is probably out of date |
| Single count | Bonus pins | 59 | 31 | 23 | Strong and fair. Little to see |
| Mop bucket | Strikes | 55 | 43 | 25 | Measured before the wet floor sign and the pass-through fix, so probably harder now |
| Early close | Slow plans | 49 | 38 | 28 | Good. It ended Josh's run at game 15, 635 of 965 |
| Short line | Growing pins | 45 | 36 | 35 | Good early, soft at level 4 |
| Pin quota | One-pin balls | 48 | 41 | 33 | Good. 16 of Josh's 88 balls felled one pin **[Josh's log]** |
| Sweep bar | Pins held late | 53 | 43 | 31 | Good. The only big lane event |
| Flat rate | Fast growers | 51 | 41 | 37 | The dull one of the growth pair |
| Steep toll | Letting pins cross | 58 | 42 | 31 | Fair, but misses the real crossing plan (below) |
| Bolted rack | Strikes | 59 | 47 | 36 | Soft |
| One side | One throwing line | 60 | 44 | 35 | Soft. Fine at level 1 |
| Gutter fine | Gutter balls | 60 | 54 | 38 | Soft. The bot rarely gutters, so only people can judge it |
| Shuffle | Placement | 63 | 46 | 35 | **Does nothing** at any level |
| Bare rack | Pins that come back worth more | – | – | – | Not in that matrix. At Legend game 18, 2 of 6 with Ines's build, level with Gutter fine as her easiest |

**Feel the same [reasoned]:**
- Flat rate, Cold lane and Low ceiling all say "your pins grow less". One run can draw all three.
- Bolted rack and Mop bucket are both about strikes.

**Which plans have a boss**

| Plan | Bitten today by | Gap? |
|---|---|---|
| Strikes | Mop bucket, Bolted rack | No, though Bolted is soft |
| One big pin | Pickpocket, Low ceiling | No |
| Few pins a ball | Pin quota | No |
| Playing slow | Early close, Sweep bar | No |
| Neighbours | Shuffle | **Yes.** Pins trade spots, so a Lantern simply gets new neighbours |
| Crossing on purpose | Steep toll | **Half.** It still charges under Parachute and Piggy bank, but Runaway keeps its full gain and Fuse still crosses free **[code]** |
| Front-row harvest (Foul line, Last stand, Fare) | Steep toll, Short line, indirectly | **Mostly** |
| Whole-run growth (Veteran, Turkey, Furnace, Relay) | Bare rack | **Half.** It resets returning pins but not the starting rack **[code]** |
| Levelling up | None | **Yes** |
| Pairs | None | **Yes** |
| Gear | None | **Yes.** Growth gear took one rack from 726 to 2,343 **[bot, 17 December]** |
| Money | None | **Yes** |

**Card problems [code].** Neither was reported before.
1. **Low ceiling's card is wrong late.** It only ever says 16 or 32. In levels 5 and 6 the real limit is 64, then 96.
2. **Three cards show today's number, not the boss game's.** Low ceiling, Cold lane and Single count read the current game. At game 1, a level 6 Cold lane says ×2 when it will be ×4. A player who shops for the boss is misled. The card should use the level where that boss sits.

Also, Sweep bar's card says pins go "to the back" but not that they come back worth 1.

**Cheap changes to today's bosses, before any new one [reasoned]**
- **Bare rack** also starts the rack at 1. That closes the whole-run gap for one line of code.
- **Shuffle** sends your special pins to the outside columns, where they have fewer neighbours.
- **Draw by family.** Allow at most one of Flat rate, Cold lane and Low ceiling in a run.

**More bosses dilute the counters.** This is the chance that a run's five later slots hold at least one boss biting your plan:

| Bosses that bite your plan | Pool of 16 | Pool of 19 | Pool of 24 |
|---|---|---|---|
| 1 | 33% | 28% | 22% |
| 2 | 57% | 49% | 40% |
| 3 | 74% | 65% | 54% |

So add bosses that fill gaps, and either retire dull ones or draw by family. Don't add eight and stop there.

### Josh's two unbuilt yeses
- **Rotten pins: yes, build it.** It is visible, plainly a bowling idea, and a new way to bite strikes and big harvests. Full design below.
- **Counter pin: yes to the idea, no to the rule as written.** "Nothing scores unless the marked pin falls first" becomes an aim test, and people don't hit exactly what they aim for. A mark behind other pins can't be touched first at all.
  - A fairer card: "One pin wears a red collar each frame. If it is still standing after your ball, the ball scores half."
  - Mark only pins with a clear path in front of them. It would bite Kingpin, Foul line and anyone repeating one shot.
  - It looks like the unbuilt **Red pin** (a red head that pays 4 times). Build one or the other. I would hold this for a second wave.

## 2. Eight bosses

Teams in use, so avoided: Gators, Rams, Grizzlies, Night Crew, Wolves, Sloths, Polar Bears, Vultures, Raccoons, Roosters, Bats, Eagles, Turtles, Foxes, Crabs, Locusts. I also skipped the retired Crows, Owls, Sharks, Bulldogs and Moths.

Every new boss also needs a crest in two sizes, an intro picture and a place on the boss wall. The build sizes below cover the rule only.

### Rival ball, The Bulls (lane drama)
- **Card:** "After frames 3, 6 and 9, the other team rolls a ball down the marked strip. Pins it hits fall and score nothing."
- **Bites:** pins held to ripen, and clusters around a Lantern, Tall or Pennant.
- **How to beat it:** pins keep their column as they advance, so the strip tells you what is doomed. Harvest there first and grow the other side. You can also let it clear pins about to cross.
- **On the lane:** a chalk strip appears at the start of each three frames. A second ball in Bulls colours rolls down it and the pins go over.
- **Early, late, Legend:** two columns wide in levels 1 and 2, three of the seven after that. In levels 5 and 6 the strip lands on your best pin's column. Same at Legend.
- **Level:** any, including level 1, where it bites a plain rack.
- **Exploit:** it removes ripe pins just before they cross, which saves you points. I would keep that as a reward for reading the strip.
- **Unfair case:** a 128 Piggy bank or a Holdover in the strip is lost with nothing paid. A Shield pin should block it once.
- **Build:** small to medium. Sweep bar already takes standing pins and brings them back worth 1; this takes some columns. The ball should follow a fixed path, not real physics, so the mark never lies.

### Rotten pins, The Skunks (lane drama)
- **Card:** "Three black pins stand among yours and grow like yours. Knocking one down costs its value. They cross the red line for free."
- **Bites:** strikes, Bomb, Landslide and one-ball harvests. A black pin left standing also stops a strike.
- **How to beat it:** knock them down young for 1 or 2 points, or throw around them until they cross. Either way they come back at the back worth 1.
- **On the lane:** black pins with their value in red, and a red minus number when one falls.
- **Early, late, Legend:** two pins at level 1, three after. They cost their value in levels 1 and 2, twice that in 3 and 4, three times in 5 and 6. Legend may need four times.
- **Level:** any, including level 1.
- **Exploit:** Kingpin, Mirror, Charity or Collection plate could count a black 32 in your favour. Black pins must never feed or pay any of your pins.
- **Unfair case:** a pin flying sideways into a grown black pin you aimed around. Test with the cost capped at what the ball scored, so a ball never goes below zero.
- **Also watch:** with six Duckpin bodies the lane may run out of spots. Place fewer black pins if so.
- **Build:** medium. Duckpins already prove that extra bodies outside your rack work.

### Fool's gold, The Magpies (the tempter)
- **Card:** "Your most valuable standing pin turns gold. Knock it down and it scores 3 times, but every pin left standing goes back to worth 1."
- **Bites:** rolling harvests, where you take one ripe pin and leave the next to grow. Also Survivor and Kingpin.
- **How to beat it:** take the gold with everything else that is ripe, or save it for the ball that wins.
- **On the lane:** one pin gleams gold. When it falls, the others visibly drop to 1.
- **Worked example:** a gold 32 stands with 16, 16, 8 and 4. Taking it pays 64 extra and wipes 44 points that would have been 88 next frame. That is a real question.
- **Early, late, Legend:** the extra is capped at 30 in levels 2 and 3, 60 at level 4, 100 in 5 and 6. The card needs that number. If it proves too hard, pins lose half instead.
- **Level:** 2 and up.
- **Exploit:** on the last ball the gold is free, and a strike pays with no loss. The cap limits both.
- **Unfair case:** two pins tie and the gold moves unexpectedly. Use Pickpocket's rule, the frontmost of a tie, and show it before the throw.
- **Risk:** it may make a game easier. That must be measured.
- **Build:** small to medium. Pickpocket already finds the best pin.

### One way, The Geese
- **Card:** "A pin that crosses the red line is out for the rest of the game."
- **Bites:** Runaway, Fuse, Parachute, Piggy bank, Rush, and Foul line builds that ripen the front row.
- **How to beat it:** take front pins on time, or bring Slow, Anchor, Pull back or Rake. One crossing is a price; five is a lost game.
- **On the lane:** the pin leaves and its outline stays past the red line. The gap in the rack is the drama.
- **Evidence:** 18 pins crossed in Josh's 15 games, but only 2 before game 11, and 7 in game 15 alone **[Josh's log]**. It would do little early and a lot late.
- **Early, late, Legend:** out for the game at levels 3 and 4. In levels 5 and 6, out for three frames, and the card says so. Same at Legend.
- **Level:** 3 and up.
- **Exploit:** Forfeit at levels 2 and 3 speeds growth for each pin out of the game. Pins lost this way must not count, or the boss feeds the strongest known engine.
- **Unfair case:** a thin rack spirals. Watch for games that finish with four pins or fewer.
- **Build:** small. Pins already sit out for Forfeit, Burner and Rake; this needs its own list.

### Handicap, The Badgers
- **Card:** "Your pins play one level lower. Level 1 pins don't change."
- **Bites:** levelling a few pins deep. Nothing touches that today.
- **How to beat it:** buy wide, and spend the shop before it on new pins, not a third level.
- **On the lane:** badgers take the badges. Level marks go grey when the game starts.
- **Early, late, Legend:** the same throughout. It grows harder as your levels do.
- **Level:** 3 and up. Before that it may do nothing.
- **Exploit:** a wide rack of level 1 pins ignores it. That is the point, but the pool then needs bosses that bite wide racks.
- **Unfair case:** a level 3 Slow pin never advances, and at level 2 it does, so a safe wall suddenly walks. The pin's own card must show the lowered rule during the game.
- **Build:** small. One function reads every pin's level.

### Power cut, The Moles
- **Card:** "The power goes out on every second frame. While it is out, your gear does nothing."
- **Bites:** gear, which carries the late game.
- **How to beat it:** grow in the dark, harvest in the light. Headliner, Night shift and Hothouse want the lit frames.
- **On the lane:** the alley behind goes dark and the gear signs switch off. The pins, ball and aim line stay fully lit, so the throw is no harder.
- **Early, late, Legend:** every second frame at level 4, every third in 5 and 6. Same at Legend.
- **Level:** 4 and up.
- **Exploit:** a player with no gear gets a free boss. Josh had none until game 13 in that run, so this is common.
- **Unfair case:** Last stand is holding a 32 on the red line when the lights go. Show the next frame's light one frame ahead. Overtime keeps its 12 frames.
- **Build:** medium. Gear is read in many places, so each piece needs a check.

### Lane fee, The Pelicans
- **Card:** "Every frame costs $1. When you can't pay, the ball scores half."
- **Bites:** spending to zero, slow play, and Prize fund, which needs money held.
- **How to beat it:** hold some money back in the shop before it, bring a Fare pin, or win fast.
- **On the lane:** a coin slides down the gutter each frame. An empty meter turns red.
- **Evidence:** Josh began every game of that run with $4 or less **[Josh's log]**. The fee would change his last shop.
- **Early, late, Legend:** $1 a frame at levels 2 to 4, $2 after that. Same at Legend.
- **Level:** 2 to 5. At the final boss money is worth nothing else, so the threat disappears.
- **Exploit:** a rich player barely notices it.
- **Unfair case:** losing up to $10 at level 2 can sink the rest of the run. Consider charging only the first five frames.
- **Build:** small.

### Swing shift, The Chameleons
- **Card:** "A paired pin uses one of its two rules at a time. They swap every frame."
- **Bites:** pairs. No boss does.
- **How to beat it:** hit a pair on the frame its falling rule is awake, and let its standing rule work on the other.
- **On the lane:** pairs are drawn as two halves, and the sleeping half goes grey.
- **Early, late, Legend:** the same throughout.
- **Level:** 4 and up, once pairs are common.
- **Exploit:** pairs whose two rules never matter on the same frame lose little.
- **Unfair case:** with six pairs there is too much to track. All pairs must swap together. "Next" must show the coming frame, or nobody will follow it.
- **Build:** medium. Most rules go through one check, but growth reads them another way.

### Thrown away
- **Fog or hidden values:** makes the throw harder.
- **A red line that rises during the game:** too close to Short line. Better saved for the god.
- **Pins frozen in ice:** another "your pins grow less" boss.
- **A gate that sends crossing pins back for free:** a gift to every growth plan.
- **Crosswind:** Josh's maybe. It upsets the one thing a player can rely on, that pins keep their column.

## 3. Ranking and what to build first

| Rank | Boss | Why |
|---|---|---|
| 1 | **Rival ball** | Best drama, fair warning, works at every level, reuses Sweep bar |
| 2 | **Rotten pins** | Josh's yes already, a new kind of thinking, bites one-ball harvests |
| 3 | **One way** | Small build. Bites crossing and Rush, which nothing properly does |
| 4 | Fool's gold | The most interesting choice, and the riskiest to tune. Mock it next |
| 5 | Handicap | Cheap, fills a clear gap, quiet on the lane |
| 6 | Lane fee | Changes the shop. Could snowball |
| 7 | Power cut | Great look, but does nothing to a player without gear |
| 8 | Swing shift | Fills the pairs gap. Hardest to read |

The first three would also give level 1 six possible bosses, up from four. New level 1 bosses need a pair of suggested pins for the first-run guide. The draw needs a "from level" setting, which doesn't exist today.

### How I would measure them
1. **A fresh baseline.** The old matrix is out of date. Run `tools/archive/grown-boss-matrix.js` on today's rules with no boss, Pickpocket (a good hard one), Shuffle (a dead one) and the three new ones. Use levels 1 to 4 and eight seeds first.
2. **More seeds where it matters.** Rerun the cells for the plan each boss aims at with 24 seeds. One win in eight is noise.
3. **Teach the bot the rule.** Run each new boss twice, with a planner that ignores it and one that knows it. If knowing doesn't help, the boss is a tax, not a threat.
4. **Late game.** Test an ordinary level 5 rack and the tournament's $125 build at games 15 and 18, on House and Legend.

**Pass marks I would set now [reasoned]:**
- The target plan loses at least 3 of 8 more games than with no boss at level 3 or 4.
- At least three plans are barely touched.
- No plan that wins 6 of 8 with no boss falls to zero.
- The planner that knows the rule wins back about half of what was lost.
- At level 1 it costs about one extra ball and almost no games.

**Specific checks:**
- **Rival ball:** value lost per roll.
- **Rotten pins:** how many black pins fall by accident.
- **One way:** pins left at the end.

Then Josh plays each from a link that forces the boss. Bots aim better than people, and accidental hits are where Rotten pins could feel unfair. Judge by frames left when won, and whether he says he changed his shop for it.

## 4. The ancient god (pinned for later)

Three shapes, all from pieces that exist or are proposed above. In each, the god's moves are shown from the start of the run, as with every boss.

**The god wears three faces.** The last game is split into frames 1 to 3, 4 to 6 and 7 to 10. Each part has one boss rule, taken from bosses you beat this run. The lane changes its look at each turn. *For:* the run comes back to meet you, and only one rule applies at a time, so it doesn't need stacked rules. *Watch:* some orders are brutal, such as Low ceiling just as your pins ripen. Use a short list of tested orders.

**The god wants tribute.** After every third frame it takes your most valuable standing pin for the rest of the game. In return every pin grows one step faster from then on. *For:* it tempts as well as takes, and you choose what stands when it reaches down. It is Pickpocket and Forfeit together. *Watch:* it could make strong growth builds stronger, so the speed gain needs a cap.

**The red line is older than the alley.** The line moves one row toward the pins after frame 4 and again after frame 7. Pins that cross come back as black pins that cost you when they fall. *For:* the best story, it fits the mechanic's hunch about the line, and it is the most dramatic to see. It uses Short line and Rotten pins. *Watch:* it punishes crossing twice. It also leaves only three rows at the end, so fast growers may be the only answer.

**My lean:** the red line version for the story, borrowing the three-part timing so the player can plan. It depends on Rotten pins, another reason to build those early. Whichever it is, give it its own target and test it on Legend. Game 18 there is already decided largely by which boss you draw.
