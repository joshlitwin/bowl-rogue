# Ines, Combinations team: pins that wake up other pins (23 December 2026)

This was design work, so I played no runs and ran no bot, and nothing here tested touch input. I read BRIEF, ROSTER, BACKLOG, the tournament README and data, Mara's tier audit of 19 December, my own reports of 11 and 17 December, and the rules code (scoring, growth, advance, hit physics).

I also built a scratch rig in `/tmp/pins2/combos/`. It loads the game under jsdom and rolls single balls in its real physics. I chose each line by hand and scored the new rules in the rig.

Tags: **[code]** read in the code, **[data]** tournament or audit files, **[rig]** rolled in my scratch rig, **[reason]** only reasoned.

**Since my last report (17 December):** Foul line, Burner and Forfeit have been reined in, and Rake and Crown have changed. My old complaint still stands: most power sits in one harvest ball that everything stacks on.

---

## 1. The map: plans the 55 pins support

| Plan | Pins and gear that carry it | What it is missing |
|---|---|---|
| **Grow, then one big harvest** (crowded) | Quick growth, Glass, Runner, Fading, Lantern, Pennant, Forfeit, Burner, Prize fund, Tall, Encore, Rake; Hothouse, Night shift, Rush, Last stand | Nothing. It has the most pins and wins every bred group. New pins should not feed it. |
| **Front-row harvest** | Foul line, Fare, Tall; Last stand, Hothouse | A second reason to be in the front row. Foul line is in 18 of the 21 bred champion builds, Fare in none **[data]**. |
| **Crossings on purpose** | Runaway, Fuse, Parachute, Piggy bank; Catcher's mitt | A way to make a pin cross when you want it to, and a payoff you can see building. Foul line's triple crossing cost fights this plan. Push and Line judge in the backlog fill most of it. |
| **Strikes** | Crown, Turkey, Re-spot; Rebound, the Strike night condition | **Strikes themselves.** A strike needs all ten pins down, including the ones that came back a second ago. So strikes happen on young boards, where Crown (needs 8) and Rebound (returns half of 1) pay nothing. |
| **Few pins at a time** | Kingpin, Charity, Survivor, Open frame, Collection plate, Target | Healthy. Pin quota is a fair predator. |
| **All but one** | Wreath, with Shield | One rare and one pairing. Nothing else rewards a nine-pin ball. |
| **Neighbours** | Lantern, Pennant, Mirror, Tall, Echo, Charity, Bomb, Huddle, Relay | Something that keeps a cluster together after it falls. Only Huddle does. Caddie in the backlog helps. |
| **Returns** | Head start, Twin, Student, Veteran, Turkey, Furnace, Relay, Huddle, Landslide; Rebound, Seed bag | A payoff for low, quick boards. Nine pins raise the number a pin comes back at, nearly all capped at 8, and only Spare change scores young pins better. |
| **Pins hitting pins** | Bomb, Share, Kickback, Glass; Light pins | A payoff for the whole ball. On the opening rack, 53% of falls are already pin-on-pin (2.26 of 4.23 a ball) **[rig]**. Nothing but Share and Bomb notices. |
| **Gutter** | Gutter, Edge, Lucky; Gutter guard | Payoff after the second gutter ball. Ditch in the backlog is enough. I would not go further, because free growth is the plan you have been reining in. |
| **Money** | Fare, Prize fund, Furnace; Tip jar, Punch card | **A way to spend money on the lane**, and a reason to sell. My 17 December run ended holding $52 with nothing to do with it. |
| **Whole-run growth** | Veteran, Relay, Turkey, Furnace, Pennant, Holdover | Fine once Banner, Early bird and Line judge arrive. It needs no more. |

### Three things in the rules that explain the dead spots
1. **Five growth pins cancel each other [code].** Target, Survivor, Open frame, Arrow and Split all give "one extra growth", and a pin takes only one a frame however many ask. Burner uses the same slot but gives two. Lantern does not stack with Lantern. A rack of these looks like a plan and works like one pin. Nothing tells the player. No new pin should use this slot.
2. **A gutter fall triggers nothing [code].** When Edge or Gutter falls to a gutter ball, Bomb, Echo, Twin, Rake, Burner and Doubles all ignore it. That is why Edge pairs with nothing.
3. **An Anchor holds back the pins behind it in its own column [code].** A pin that would advance into an occupied spot stops there. That is a real, undocumented combination, and worth a tip line.

### The orphans, checked

| Pin | Verdict | Evidence |
|---|---|---|
| **Crown** | True orphan | In no bred champion **[data]**. Fired 0 times in 64 games at the old threshold of 16, and still about once in 32 at 8 (decisions log, 19 December). |
| **Furnace** | True orphan | Needs three special pins sold before it tops out **[code]**. Replacing a pin does not count as a sale. Bought 0 of 5 times offered. |
| **Kickback** | Broken, not lonely | On the opening rack level 1 adds 0.02 to 0.14 pins a ball, and **level 3 adds 0.04 to 0.16**, to 4.23. Ten level 3 Kickbacks add 0.57 **[rig]**. Bought 0 of 20 offers. No partner can fix this. It needs a new rule. |
| **Edge** | Orphan by code | See point 2 above. Bots carried it in 5 of 21 champions, mostly for the one-frame gutter ball or as half of a pair. |
| **Fare** | Orphan | Nothing reads it, and it shares one $3 cap a game with itself. |
| **Landslide** | Half orphan | It has one very good unadvertised partner: Spare change. Eight pins falling came back at 2 every time **[rig]**, and Spare change pays 2s four times over. |
| **Re-spot, Rebound, Turkey** | Orphans of the missing strike | Same cause as Crown. |
| **Duckpin** | Half orphan | −6% in the audit. In a full rack its little pins found no room and none appeared on the ball I rolled **[rig]**. Bots keep it for Piggy bank to eat. |
| **Student, Echo, Bench, Anchor, Runaway, Gutter, Wreath, Shield** | Never in a bred champion, but not dead | Echo is +30% and Shield +26% in the audit. Wreath and Shield are a known human pair. |
| **Target** | Alive but needs a partner | See the warning below. |

**A warning about "No measurable help" in the tournament README.** Part of that list is a test problem.
- The mixed test rack already held Lantern, Target, Quick growth and Survivor (`audit.js` line 5). Adding a second Lantern or Target could never show anything.
- On the plain rack, which the README calls badly played, Lantern was +62 and Target +70 over 52.
- Turkey, Fare, Holdover, Furnace, Doubles, Re-spot and Rebound scored **exactly 0 with no spread**, so they never fired at all. Several cannot fire in a single game with that rack.
- Please don't cut any of these on that table.

---

## 2. Ten pins

### 1. Pick-up pin, uncommon, $6 (top three)
**Rescues Crown, Turkey, Re-spot and Rebound.**
- **Rule:** "If it falls along with every other pin left from last frame, that ball counts as a strike. It takes at least three." Level 2: "all but one of the other pins". Level 3: "all but two".
- **How it changes play:** strikes become a two-ball plan, as in real bowling. You leave a bunch on purpose and then clear it. On every ball you ask what you are leaving for next time.
- **Up and down:** the up side is strikes worth having on a ripe board. The down side is that Pick-up must be left up too, and the pins you leave keep heading for the red line. After a big clear almost nothing is left over, so you cannot strike twice running. That is a built-in brake.
- **Interactions:** Crown can finally be worth 8 on a strike. Rebound returns ripe pins at half their worth, not at 1. Turkey climbs. **Open frame clashes on purpose**, because a strike turns it off. **Mop bucket** blocks the clear.
- **What could go wrong:** easy early strikes make Turkey fast, but Turkey stops at 8. A player may expect the new pins to matter, so the left-over pins need a mark.
- **Source:** the spare in ten-pin bowling. An old in-house pitch had the same name with a different rule (+1 Mult), in `docs/design/rares/pitches.md`.
- **Seen:** left-over pins get a thin ring at their base. When they all go, the strike star plays.
- **Build:** small to medium. Pins already count frames since they came back, and `advance()` already takes a strike flag from outside **[code]**. `scoreAdv` needs the same flag, because it works out strikes itself.

### 2. Pocket pin, uncommon, $6 (top three)
**Rescues Target, helps Crown, and gives that pair a reason.**
- **Rule:** "If the ball hits it first, the pins that fall next to it grow once before they score." Level 2: near it. Level 3: a wide ring.
- **How it changes play:** you keep a clear path to one pin while its neighbours ripen. The aim line already shows the first pin touched, so the decision is readable before the throw.
- **Up and down:** up to six pins score double. Hit anything else first and it does nothing, and it falls every time it works.
- **Interactions:**
  - **Target** has the same trigger for the other half of the ring. Paired, the pins that fall grow and the pins that stand grow.
  - **Twin** and Rebound read the bigger number.
  - **Crown** at 4 grows to 8 and qualifies if it stands next to Pocket.
  - **Single count cannot cancel it**, because the pin really is worth more. That boss needs something like this.
- **What could go wrong:** Low ceiling caps it. With Tall it can turn 64 into 128 (see section 4). Leadoff in the backlog asks for the same aim, so ship one first. I prefer Pocket because it is about a cluster and its cap comes from the pin limit.
- **Source:** the pocket in bowling. An old in-house power had the name, with a different rule.
- **Seen:** the neighbours' numbers roll up as they tip over.
- **Build:** small. It is Target's check, run before scoring.

### 3. House minimum pin, uncommon, $6 (top three)
**Rescues Duckpin and Landslide, and gives Wreath a second friend.**
- **Rule:** "While it stands, every pin you knock down scores at least 3." Level 2: at least 4. Level 3: at least 6.
- **How it changes play:** you can play fast and young. You sweep often, never fear the red line and never wait. Late in a run you must decide when to sell it, because ripe boards ignore it.
- **Up and down:** strong in levels 1 and 2 and fades honestly. It has to be left standing, so you never strike with it up.
- **Interactions:** Duckpin's little 1s score 3. Landslide's returning 2s score 3. Wreath wants the same nine-pin ball. **Bare rack stops hurting**, because pins that come back at 1 still score 3. Beside Spare change only the better of the two should count.
- **What could go wrong:** at level 1 the extra can never pass 18 a ball, or 45 at level 3, so no written cap is needed. It could make game 1 too easy (24 of the 60 on one good ball **[rig]**), so it should not be in the first run's pins.
- **Source:** the "house minimum" at a card table or bar tab. From memory.
- **Seen:** a small "3" flips over each young pin as it falls.
- **Build:** small.

### 4. Side bet pin, uncommon, $6
**Rescues Fare and gives late money a use.**
- **Rule:** "When it falls, you pay $1 and the pins that fell with it score again, up to 30 points. With no money, nothing happens." Level 2: up to 60. Level 3: up to 90.
- **How it changes play:** a real price on a ball, without a button. You choose by hitting it or missing it.
- **Up and down:** the up side is an Encore that works from frame 1. The down side is real money. Mara found you start most games with $0 to $4, and it charges you for clumsy hits too.
- **Interactions:** **Fare** pays for the bets. **Prize fund** and Tip jar want you to hold cash, so they pull the other way. Doubles repeats it, up to its own cap.
- **What could go wrong:** rich late runs bet every ball. That is why the point cap matters more than the dollar.
- **Source:** the side bet in cards and league bowling. From memory.
- **Seen:** a coin hops off the pin and the fallen numbers fly twice.
- **Build:** small.

### 5. Trick shot pin, uncommon, $6
**Rescues Edge, and lifts Bomb, Glass and Share.**
- **Rule:** "While it stands, pins that fall without the ball touching them score twice, for up to 30 extra a ball." Level 2: up to 50. Level 3: up to 75.
- **How it changes play:** you aim to drive one pin into others, not to plough through. A thin hit can beat a full one.
- **Up and down:** steady income for good angles. It must stay up, and heavy ball contact earns nothing.
- **Interactions:** **Edge** falls to a gutter ball untouched, so it counts. Everything a Bomb fells counts. Light pins help. **Bolted rack** and Heavy pins shut it down.
- **What could go wrong:** pin action is partly luck, so some balls will pay by accident. Mixer in the backlog is the one-pin version, so build one or the other. It does **not** save Kickback.
- **Source:** trick-shot bowling. A wider take on Mixer.
- **Seen:** an untouched pin gets a small spark as it goes over.
- **Build:** small. Each pin already records what knocked it down.

### 6. Short rack pin, rare, $8 (my boldest)
**Rescues Split and Crown, and bridges few pins with strikes.**
- **Rule:** "When it falls, it is out for the game, and so are up to three plain pins that fell with it. Your other pins come back worth 3 for the rest of the game." Level 2: worth 4. Level 3: worth 5.
- **How it changes play:** you trade width for quality. Six or seven pins means real strikes and lonely pins. You choose which ball to spend it on, and early is better.
- **Up and down:** up to four fewer pins all game, for a rack that comes back three times as big. This is the clearest trade in the set.
- **Interactions:** **Split** is finally alone. **Crown** and Re-spot get honest strikes. **Forfeit** counts it as one pin out. **Bare rack** and Pin quota both punish it hard.
- **What could go wrong:** a player with a full special rack loses only this pin, which is all gain. If that proves too good, have it take any pins. The text is the longest here and may need three lines.
- **Source:** the short-rack plan in our own notes (`docs/design/grown/`). Thinning a deck for quality is from memory, not checked.
- **Seen:** the plain pins slide off to the side and stay there, small and grey.
- **Build:** medium. An "out for the game" set exists but holds only named pins.

### 7. Red carpet pin, uncommon, $6
**Rescues Fare, and gives the front row a plan that is not Foul line.**
- **Rule:** "While it stands, pins you knock down in the front row come back worth 4." Level 2: worth 6. Level 3: worth 8.
- **How it changes play:** waiting to the last moment now pays next time, not this ball. You harvest late and start the next wave high.
- **Up and down:** steady growth with no extra points today. It must be kept up. Waiting for the front row risks the crossing cost.
- **Interactions:** Fare falls in the front row anyway, so it returns at 4 and pays again sooner. **Foul line** wants the same ball, so you would own two pins that both need to stand. Short line moves the front row nearer, which helps. **Bare rack** kills it.
- **What could go wrong:** it could be one more Foul line partner. It adds no points itself, so it speeds the build up and does not multiply it.
- **Source:** new. A pin that has earned its welcome.
- **Seen:** a short red strip rolls out where the pin lands.
- **Build:** small.

### 8. Lost and found pin, uncommon, $5
**Turns Steep toll, and gives Overtime a friend.**
- **Rule:** "When it falls, you win back what crossings have cost you since it last fell, up to 40." Level 2: up to 70. Level 3: up to 100.
- **How it changes play:** a crossing becomes a loan. You can let two ripe pins go to save a better board, as long as you collect.
- **Up and down:** it only ever gives back what you lost. With no crossings it is a plain pin, which is fair for an insurance pin.
- **Interactions:** **Steep toll** and Overtime make crossings dear, so the refund is bigger. **Foul line's** triple cost is softened, which needs watching. Parachute and Piggy bank make crossings free, so they cancel it.
- **What could go wrong:** Runaway's gain must not count as a cost. It is a poor buy for careful players.
- **Source:** the lost-and-found box behind an alley's counter. New.
- **Seen:** the red crossing numbers fly back out of the pin in green.
- **Build:** small, with one counter a game.

### 9. Coach pin, uncommon, $5
**Gives a pair a reason, and suits the pin splitter you raised.**
- **Rule:** "Paired with another pin, that pin works one level higher. On its own, it comes back worth 2." Level 2: two levels higher. Never past level 3.
- **How it changes play:** do you want two rules on a pin or one rule done better? With a splitter in the shop you could move your Coach to a better pin as the run changes.
- **Up and down:** a cheap level for a rare you have seen only once. The cost is the pair's second rule, for good unless you split it.
- **Interactions:** it lifts Slow from level 2 to "never advances", Edge to twice its value, and Landslide's returns to 3. Two Coaches level up as normal.
- **What could go wrong:** it is a shortcut to Foul line 3 and Burner 3 (see section 4). It is also the least visible pin here. It copies no rule, so it is not Stand-in, but it is the nearest thing to it.
- **Source:** new. "Upgrade next door" effects are common in deck-builders. From memory.
- **Seen:** a small whistle on the pair, and the level mark shows the higher level.
- **Build:** small to medium. Levels are read in one place, but the card text must follow.

### 10. Layaway pin, common, $4
**Rescues Furnace.**
- **Rule:** "If it is standing when you win a game, it sells for $2 more, up to $10." Level 2: up to $13. Level 3: up to $16.
- **How it changes play:** on the winning ball, can you leave this one up? In the shop, when do you cash it in?
- **Up and down:** it pays for a rare after three or four games. Until then it is a plain pin holding a spot.
- **Interactions:** **Furnace** finally gets a sale you wanted to make. **Holdover** and Wreath want the same pin left standing. It feeds Prize fund when sold.
- **What could go wrong:** buying three is a savings bank. Copies merge into one, which stops most of that. Heirloom was turned down for selling to upgrade; this only pays money.
- **Source:** layaway at a store. New.
- **Seen:** its price tag ticks up on the win card, and the tag shows on the pin.
- **Build:** small.

**Also cheap and worth doing:** let "replace a pin" and "split a pair" count as a sale for Furnace. That may do more than any partner.

### Ranking
Pick-up, Pocket, House minimum, Short rack, Side bet, Trick shot, Red carpet, Coach, Layaway, Lost and found.

**Orphans rescued:** Crown, Turkey, Re-spot, Rebound, Target, Duckpin, Landslide, Fare, Edge, Split and Furnace.

### Thrown away, and why
- **Rain check** (after a miss, the next best pin scores three times): pays you for free misses, the loop I complained about twice.
- **A gutter ball that grows the board more:** same problem. Ditch covers the plan.
- **A pin that holds its column back:** Anchor already does it, and Sandbag is close.
- **Fresh pins score extra the frame after they return:** an older version, Spark, was already folded into Target. House minimum does it more simply.
- **Turnstile** (crossings make neighbours grow): one more pin in the crowded extra-growth slot, and too near Fuse.
- **A decoy that takes the boss's bite:** too vague across 16 bosses.
- **Any partner for Kickback:** the pin itself does nothing. Rework it.

---

## 3. Three walk-throughs
Every fall below came from the game's own physics **[rig]**, with no needle error. Real throws will be looser. "Row 5" is the front row at the red line.

### Pick-up, with Crown and Turkey
Pick-up stands in the 5-pin spot, Crown in the 6 and Turkey in the 8.
1. **Frame 1.** Shave the left side: five pins, 5 points. Pick-up, Crown and three plain pins are left, bunched on the right.
2. **Frame 2.** You could cash in now. Of 1,400 lines tried, 155 clear the left-over pins, where only 15 would be a full strike. But everything is worth 2. You wait, and clip three new pins for 3.
3. **Frame 3.** Clip four more for 5. A 4 crosses the line and costs you 4. Total 9.
4. **Frame 4.** Pick-up 8 and Crown 8 are in the front row, with 8 and 8 behind them and a 4 behind those. Five fresh 1s stand at the back. One bending ball takes nine pins and leaves a single fresh 1. All the left-over pins are gone, so **it counts as a strike**: 40, plus Crown's 16, for **56**. Total 65.
5. **What comes back.** The fallen pins return worth 2 and Turkey 4, so 22 points are standing. With Rebound they return at up to 8, and **48** are standing.

At frame 4 only 9 of the 1,400 lines struck, against 2 without Pick-up. It is possible, not automatic. Taking it early is easy and poor; taking it late is hard and rich.

### Pocket, with Twin and Target
Pocket stands in the 5-pin spot, Twin in the 4 and Target in the 8.
1. **Frame 1.** Take the left side: five pins, 5 points. Pocket is now open from the front.
2. **Frame 2.** Hit Target first and take three pins for 3. Pocket stood next to it, so it grew twice.
3. **Frame 3.** Pocket is worth 8 and stands in row 4. Three choices:
   - Sweep nine pins for **38**. Pocket's rule does nothing, because another pin was hit first.
   - Hit Pocket first and take only four pins for **36**, keeping five standing.
   - Clip three 4s for 12 and wait one more frame.
   
   Four pins score almost as much as nine. That is the decision I want. You wait.
4. **Frame 4.** Pocket is 16 in the front row with a 16 beside it. Hit Pocket first: the neighbour grows to 32 as it falls, and nine pins go for **71** (55 without Pocket). Total 91.

One more frame and Pocket would have crossed, costing 16.

### House minimum, with Landslide and Duckpin
House minimum stands in the back left corner, Landslide in the 5-pin spot and Duckpin in the 2.
1. **Frame 1.** An ordinary ball from the right takes eight pins. They are worth 8 and **score 24**. Landslide fell with more than five others, so all eight come back worth 2.
2. **Frame 2.** The board is 2s with a couple of 1s. A good ball takes nine pins for **27** (18 without it), with Landslide among them again. An easier line takes seven for 21.
3. **Frame 3 onward.** Repeat, or stop. If you wait one frame the board is mostly 4s and House minimum adds almost nothing. So do you keep sweeping for about 25 a ball, or let it grow and drop the plan?
4. **With Wreath paired onto it**, a nine-pin opener leaves only that pin standing and scores **36**.

At about 25 a ball that is roughly 250 a game if every ball lands. That clears the early games and falls short of House's 340 at game 10, so the run makes you change plans **[reason]**.

---

## 4. What would break the game, and the cap that stops it
All reasoned from the code and the tournament. **None of these builds has been run.** I would put the first five through the nightly tournament before shipping.

| New pin | The dangerous combination | What stops it |
|---|---|---|
| **Pick-up** | Rebound with Tall: strike a board of 128s. Re-spot level 3 twice a game, now on demand. | Returns stop at 16 for both **[code]**. Keep "at least three". **Crown has no cap today**: Crown 3 beside Tall could add 512 on one ball. Cap Crown's extra at 75, 110 and 150, like Foul line, before Pick-up ships. |
| **Pocket** | Tall with Last stand, taken by Encore: six neighbours go from 64 to 128, and Encore scores them again. This is the worst case in my set. | The pin limit is not enough beside Tall. **Pocket's growth should stop at 32 (64 at level 3) whatever Tall says.** Then a ball gains at most 16 a neighbour, or 96, before Encore. Foul line's own cap already holds. |
| **House minimum** | Spare change with Landslide and Duckpin. | Take the better of the two for each pin, never both. Leave it out of Encore and Doubles, so those keep reading the pins' own values. |
| **Side bet** | Encore, Doubles and Headliner on the same late ball. | 30, 60, 90 points, added and never multiplied. Doubles stops at 48, 72, 96. |
| **Trick shot** | Bomb 3 beside Tall, where the whole board falls untouched, then Doubles. | 30, 50, 75 a ball. It counts a pin's own value only, not Bomb's half again. |
| **Short rack** | Forfeit 3, which grows faster for each pin out of the game. If Short rack's three plain pins counted, one ball would give the full three steps. | **Only Short rack itself counts for Forfeit.** The plain pins it takes do not. Returns stay under 8. |
| **Red carpet** | Foul line, Last stand and Rush: the front row falls each ball, returns at 8 and is back in two frames. | Returns stop at 8 **[code]**, and Foul line stops at 75, 110, 150. Test with Rush first. |
| **Lost and found** | Foul line with Rush and Overtime: crossings cost six times, all refunded. | 40, 70, 100, and never more than was lost. It cannot turn a profit. |
| **Coach** | Burner 2 with Coach is Burner 3 for less. Foul line 2 with Coach is Foul line 3 for $23, not $27. | Never past level 3. It also takes the pair slot, so **Burner with Forfeit cannot have a Coach too**. If rares prove too cheap, Coach lifts only common and uncommon pins. |
| **Layaway** | Several with Furnace and Prize fund. | $10, $13, $16. Furnace stops after three sales. |

**One rule for the whole batch:** nothing here should add an extra growth or a whole-ball multiplier without a cap. The harvest plan does not need help.

## If you build only three things
1. **Pick-up, with a cap on Crown.** It wakes four dead pieces with one rule.
2. **Pocket, held at 32.** It makes the aim line matter and gives you an answer to Single count.
3. **House minimum.** It is the first real plan for not waiting, and it fades by itself.

Then rework Kickback, let replacing a pin feed Furnace, and add a tip that extra growths don't stack.

**Scratch files:** `/tmp/pins2/combos/walk.js` (single-ball rig), `/tmp/pins2/combos/walk2.js` (same, counting strike lines), `/tmp/pins2/combos/b.js` (the Kickback measurement). I changed nothing in the repository.
