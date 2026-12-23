# Run changers: pins that change how you play a whole run

**Evidence labels:** [code] read in the game file. [log] counted from Josh's run 22 (18 December, House, 15 games, 88 balls). [notes] from a playtest report. [sum] simple arithmetic or a small draw simulation. [reasoned] judgement only. No bot was run, and nobody has played any of these. All numbers are first guesses.

**Top three:** Lock-in, Short rack, Pledge. **Boldest:** Showpiece.

## 1. The default run today

**On the ball**
- Josh used 5.9 of 10 frames a game and knocked down 4.2 pins a ball. He threw one strike in 88 balls and never missed everything. [log]
- Ball 1 was worth 5% of the target on average, ball 2 13%, and balls 3 to 5 24% to 29% each. From game 10 he usually took one pin on ball 1 and one on ball 2, then harvested on ball 3 for 107 to 388. [log]
- The lane has five rows. A plain pin left alone is worth 1, 2, 4, 8 and 16 as it advances through them, so the value is at the front. [code]
- Ines, on Legend, used about 25 deliberate clean misses to grow the board. One ball then made 60% to 90% of each game from game 12. [notes]
- Only 7 of 88 balls let a pin cross. [log]

**In the shop**
- A win pays $5, $6 or $8, plus $1 per frame left up to $4, $5, $6 or $7 by level. [code] That is about $10 a game.
- Josh started every game I could read with $0 to $4. He sold one pin in 14 shops. [log]
- His rack went from ten plain pins to ten special ones by game 15, half of them pairs. [log]
- Late on, money has nowhere to go. Ines finished holding $52. [notes]

**Assumptions that never change from run to run**
1. **Waiting is good.** Growth beats tempo.
2. **The first two balls are throwaways.**
3. **More pins down is better.** The best ball is the biggest crowd.
4. **The front is where the value is.** The back rows are a nursery.
5. **A game starts from nothing.** What stands when you win doesn't matter. (Holdover is the one small exception.)
6. **Win as soon as you can.** Frames left are money.
7. **Fill all ten spots.** Every special pin beats a plain one.
8. **Spend everything, every shop.** What you buy is yours for good.

"A strike resets you" is not on the list, because strikes hardly happen in this log.

## 2. The pins

### Lock-in pin · rare, $8 · breaks "a game starts from nothing"
**Rule (L1):** "If it's standing when you win a game, every standing pin keeps its spot for the next game. They keep half their value, up to 16 each."
**L2:** up to 24 each. **L3:** full value, up to 32 each.

- **How it changes play:** The winning ball becomes a choice. You want to win with the smallest clip that reaches the target and leave a good board behind. You read two games at once.
- **Up:** Josh had 4.7 pins standing on average when he won. [log] They would arrive already grown, which saves about two frames of building.
- **Down:** They keep their *spots*. A pin left on the front row crosses after your first ball unless you hit it. Lock-in itself must also survive the winning ball.
- **Interactions:**
  - *Kingpin* is the perfect finish. It falls alone, the standing pins score, and they all stay up. *Charity* does a smaller version.
  - *Holdover* keeps its own full value, so the higher of the two applies.
  - *Early close* (8 balls) becomes the boss you prepare for a game ahead.
- **What could go wrong:** Players may ripen a board with clean misses and then win small. They pay for it in frames-left money, and the 16 cap holds it. Short line starts with pins already near the line. Sweep bar is harmless if you win before frame 5.
- **Where it came from:** Our Holdover pin, widened. The name is the pub custom (from memory).
- **What you see:** The standing pins stay lit through the win card and are still there when the next game opens.
- **Build:** medium. Holdover already carries a value over [code]; this adds positions and must fill in the fallen pins around them.
- **A run with it:**
  - *Shop 2:* you put it in the back corner and stop taking the biggest ball.
  - *Middle:* you win game 8 with a two-pin clip and open game 9 with five grown pins.
  - *Boss:* Shuffle can swap Lock-in into your line on the ball that wins.
  - *Last level:* game 17 is played to set up game 18, and the pins you leave are your head start on 990.
- **What keeps it fair:** rare, the cap, the pin has to stand, and the front row turns on you.

### Short rack pin · rare, $9 · breaks "fill all ten spots"
**Rule (L1):** "After each game you win, one plain pin leaves your rack for good, until six pins are left. For every two that have left, your pins grow one step faster."
**L2:** the first step comes after one pin has left, the second after three. **L3:** both steps come after two have left.

- **How it changes play:** Plain pins become fuel. Every shop asks whether to fill a spot or leave it plain so it can go. If you run out of plain pins, the shrinking stops.
- **Up:** With four gone, every pin grows ×4 instead of ×2 (1, 4, 16, 32).
- **Down:** You lose four spots for good. That means fewer rules, fewer bodies and no way back.
- **Interactions:**
  - *Furnace* is a natural partner. It wants you to sell pins, a sold spot turns plain [code], and the plain pin then leaves.
  - *Split* works on an emptier lane.
  - *Forfeit* must share one limit of two extra steps with it, or this becomes the next Burner with Forfeit.
- **What could go wrong:** Cold lane and Flat rate cancel or cut the reward while the lost spots stay lost. Pin quota gets hard with six pins. The spot about to go must be marked in the shop, or it will feel like theft.
- **Where it came from:** Deck thinning in Slay the Spire, where slim decks are strong (our `docs/research/roguelike-depth/slay-the-spire.md`). Balatro's Joker Stencil pays for each empty slot ([list](https://kosgames.com/balatro-every-joker-with-full-description-53298/)). It is cousin to Scratch in the backlog, but Scratch rewards one pin and this removes spots.
- **What you see:** The leaving pin is carried off at the win, and the rack is visibly smaller next game.
- **Build:** medium to large. "Out for the game" exists [code]; "out for the run" is new, and the shop needs closed spots.
- **A run with it:**
  - *Shop 2:* you stop buying cheap filler and put money into levels.
  - *Middle:* seven pins, all fast, and you can name every one.
  - *Boss:* Pin quota, where three down is nearly half your rack.
  - *Last level:* six pins, probably all pairs, hitting their limits in three frames.
- **What keeps it fair:** rare, permanent, at most two steps, and three bosses that hurt it.

### Pledge pin · rare, $8 · breaks "spend everything, every shop"
**Rule (L1):** "Each time you leave a shop without buying anything, it grows one step faster and its limit goes up 16, up to 4 times. Buy anything and it starts over."
**L2:** up to 5 times. **L3:** up to 6 times.

- **How it changes play:** The shop becomes a test of nerve. You keep the money, so the question is when to break the pledge and what is worth it.
- **Up:** After four quiet shops it grows ×6 with a limit of 96, and you hold about $40.
- **Down:** The rest of your rack stands still while targets climb. One purchase wipes the streak.
- **Interactions:**
  - *Prize fund* and *Tip jar* finally get someone who holds money.
  - *The prize machine* is free, so it doesn't break the pledge and becomes your only source of new pins.
  - *Pickpocket* halves your best standing pin, which will be this one.
- **What could go wrong:** Bought at shop 2 and held too long, it loses at the level 3 boss. Levelling it up from the shop breaks the pledge, which is fair but must be shown before you confirm. The rule should say whether rerolls count; I would let them pass.
- **Where it came from:** The temperance pledge, which suits the alley's name. Its cousins are Slay the Spire's Maw Bank, which pays until you spend at a shop, and Ectoplasm, which gives power but ends gold income ([relics](https://slaythespire.wiki.gg/wiki/Relics_List)).
- **What you see:** A ribbon on its neck with one stripe per quiet shop. The stripes fall off when you buy.
- **Build:** small to medium. A `run.bought` flag exists, but selling sets it too [code], so it needs its own purchase check.
- **A run with it:**
  - *Shop 2:* you walk past a Foul line you can afford.
  - *Middle:* one giant pin and $30, with the level 3 boss visible ahead.
  - *Boss:* Low ceiling caps the giant, so you spend everything the shop before.
  - *Last level:* either one 96 pin carries it, or you broke the pledge and rebuilt in one shop.
- **What keeps it fair:** rare, one pin only, a hard limit, and a real cost to the rest of the rack.

### Showpiece pin · rare, $9 · breaks "more pins down is better"
**Rule (L1):** "If it's still standing after a ball, only the best pin that ball knocked down scores. That pin scores 4 times its value, for up to 96 extra."
**L2:** 5 times, up to 160 extra. **L3:** 6 times, up to 240 extra.

- **How it changes play:** You become a sniper. A good ball is one ripe pin, and everything else you hit is waste. If you want a normal harvest, you take Showpiece down too, so you can choose on every ball.
- **Up:** A single 32 scores 128.
- **Down:** Crowds are worth nothing while it stands. An accidental knock on Showpiece turns your snipe into a plain hit.
- **Interactions:**
  - *Tall*, *Glass* and *Quick growth* matter because one huge pin is the whole plan.
  - *Encore* and *Echo* go dead while it stands, because only one pin scores.
  - *Headliner* also pays the best pin. Its 32 should add once, not be multiplied.
- **What could go wrong:** "Only one pin scores" needs a clear look, or players will think scoring broke. Single count removes the extra and keeps the penalty, and Pin quota forces three down, so both are close to walls.
- **Where it came from:** Original here. It reverses Kingpin and comes from asking what a ball would be if a crowd were bad.
- **What you see:** The best pin's number lands big, and the other fallen pins' numbers go grey.
- **Build:** medium. It changes the scoring order, so every bonus needs checking against it.
- **A run with it:**
  - *Shop 2:* you stop buying Bomb and Charity and look for growth.
  - *Middle:* most balls take one pin for 100 or more.
  - *Boss:* Pin quota makes you knock Showpiece down on purpose.
  - *Last level:* the cap is small against 990 at L1, so you need levels or a change of plan.
- **What keeps it fair:** the cap fades late, and two bosses gut it.

### Deep end pin · rare, $8 · breaks "the front is where the value is"
**Rule (L1):** "While it stands, pins you knock down in the two back rows score 4 times their value, for up to 75 extra a ball. Pins in the front row score nothing."
**L2:** up to 110 extra. **L3:** up to 150 extra.

- **How it changes play:** It turns the lane round. Pins that don't advance, and pins that get sent back, become the engine.
- **Up:** A grown pin held at the back is worth four times.
- **Down:** Your ripe front row is dead weight that still costs you when it crosses.
- **Interactions:**
  - *Rake* sends every standing pin to the back row and doubles it, which makes the dream setup.
  - *Anchor*, *Slow*, *Bench* and *Pull back* all gain a purpose.
  - *Foul line* is its opposite. With both, the front row scores nothing, because nothing tripled is nothing.
- **What could go wrong:** Rake followed by one ball is the exploit, and the 75 cap is there for it. Without holding pins it only multiplies 1s and 2s. Shuffle and Bare rack hurt it.
- **Where it came from:** Our own Foul line, turned round. The cap copies Foul line's settled numbers.
- **What you see:** The back two rows are lit and the front row is dark.
- **Build:** small to medium. It is a Foul line hook on different rows.
- **A run with it:**
  - *Shop 2:* Slow and Anchor go from filler to first picks.
  - *Middle:* you grow a back wall and clear the front only to avoid the cost.
  - *Boss:* Steep toll, because the front row you can't score now costs triple.
  - *Last level:* one Rake, then one ball through the back.
- **What keeps it fair:** it needs two or three partners, and the cap is per ball.

### Regular pin · uncommon, $6 · breaks "waiting is good" and "what you buy is yours for good"
**Rule (L1):** "Each time it falls, it scores 1 more for the rest of the run, up to 50 more. If it crosses the red line, it's gone for good."
**L2:** 2 more, up to 70. **L3:** 3 more, up to 90.

- **How it changes play:** You want to hit it early and often instead of letting it ripen, and you never let it reach the line. You start bending balls to save one pin.
- **Up:** A pin fell 2.4 times a game on average in Josh's run. [log] If you chase it for four falls a game, L1 gets near its cap around game 14 or 15. [sum]
- **Down:** One mistake deletes a run's work.
- **Interactions:**
  - *Last stand* gives you one more frame to save it.
  - *Lucky* protects it on a miss.
  - *Parachute* and *Piggy bank* cancel the crossing cost but should not save it.
- **What could go wrong:** Anchor or Slow L3 on the same pin removes all danger, so it shouldn't pair with them. Existing "these two don't pair" handling covers this kind of case. [code] It sits near Veteran, but Veteran is a small return bonus with no risk.
- **Where it came from:** Balatro's scaling jokers, with permanent loss added. [reasoned]
- **What you see:** A tally mark for each few falls. A dust ring marks the spot when it is lost.
- **Build:** small to medium.
- **A run with it:**
  - *Shop 2:* cheap, and it does almost nothing yet.
  - *Middle:* +25 a fall, and you talk about it by name.
  - *Boss:* Short line brings the line closer.
  - *Last level:* +50 a fall, or the story of how you lost it in game 11.
- **What keeps it fair:** slow, capped, one pin, and it can die.

### Ladder pin · uncommon, $6 · the quest · breaks "more pins down is better"
**Rule (L1):** "Knock it down once in each row of the lane. Then it turns plain, and the prize machine gives you one more prize, a rare pin at level 2."
**L2:** four rows are enough. **L3:** three rows are enough.

- **How it changes play:** Some balls are for the ladder and not the score. It comes back at the back after each fall, so the front rung means waiting for it and hitting it at the last moment.
- **Up:** A level 2 rare, about $16 of shop value.
- **Down:** It does nothing while you climb. At perfect play it takes 15 frames, which is about two and a half games at Josh's pace. [sum] Expect four or five.
- **Interactions:**
  - *Pull back* gives you a missed rung again.
  - *Runner* skips rows, so that pair can stall. *Anchor* can never finish. Both should be refused or warned about.
  - *Short line* has fewer rows, so the front rung can't be done that game.
- **What could go wrong:** A late purchase never pays. It is dead weight in games 16 to 18, so shops should stop offering it around level 5.
- **Where it came from:** Slay the Spire 2's quest cards, such as the Byrdonis Egg and Spoils Map, clog your deck until you complete them ([guide](https://sts2.untapped.gg/en/guides/quest-cards)). The rows idea is ours. It differs from Bingo card (turned down) because it is one pin over several games, with one reward.
- **What you see:** Five rungs painted on the pin that light one by one.
- **Build:** medium. The prize machine exists.
- **A run with it:**
  - *Shop 2:* you take a pin that does nothing.
  - *Middle:* four rungs lit, waiting on the front row with the target close.
  - *Boss:* Sweep bar clears it off after frame 5, just before the last rung.
  - *Last level:* the rare it gave you is in your best pair.
- **What keeps it fair:** it costs a spot and several balls, and it pays once.

### Hustler pin · uncommon, $5 · breaks "win as soon as you can"
**Rule (L1):** "Win a game on its last frame and it pays $12, up to 3 times a run."
**L2:** $16. **L3:** $20.

- **How it changes play:** You hold back on purpose, stay under the target, then need one ball to land.
- **Up:** After the frames-left money you give up, it nets about $8 each time. [sum] That is most of a rare pin.
- **Down:** You are staking the whole run on one throw.
- **Interactions:**
  - *Encore* pays on late frames, so stalling suits it.
  - *Overtime* moves the last frame to 12.
  - *A gutter ball* with two frames left ends the game, which is the disaster.
- **What could go wrong:** Level 1 targets are small enough that good players may take all three quickly. If so, make it one per level. It can also reward dull clean misses.
- **Where it came from:** The pool hustler who keeps it close. Balatro's Acrobat and Dusk also pay on the final hand ([list](https://kosgames.com/balatro-every-joker-with-full-description-53298/)).
- **What you see:** Its stripe glows on the last frame. Coins drop if you win.
- **Build:** small.
- **A run with it:**
  - *Shop 2:* you look at game 3 and wonder if you dare.
  - *Middle:* two payouts have bought you a rare early.
  - *Boss:* Early close moves the last frame up to 8.
  - *Last level:* it is spent, so you sell it or pair over it.
- **What keeps it fair:** three payouts, and the risk is a lost run.

### Matinee pin · uncommon, $5 · breaks "the first two balls are throwaways"
**Rule (L1):** "Your games are 7 frames long. In the first three, the pins you knock down score double, for up to 40 extra a ball."
**L2:** triple, up to 60 extra. **L3:** triple, up to 80 extra.

- **How it changes play:** You want value on the board at frame 1, so you buy pins that start high instead of pins that grow.
- **Up:** On Josh's own first three balls it would have added about 37 in game 2, 56 in game 5 and 108 in game 14. [sum, from the log; an upper estimate]
- **Down:** Three frames gone, and most of your frames-left money with them. Two of his 15 games ran past 7 frames.
- **Interactions:**
  - *Head start*, *Veteran*, *Turkey* and *Relay* make early pins worth something.
  - *Holdover* and *Lock-in* give it a full first ball.
  - *Encore* at L1 needs frame 7, so it gets one chance.
- **What could go wrong:** It is strong in level 1 and fades by level 5, so knowing when to sell it is the skill. *Early close* should still take its two frames, leaving 5, or the boss does nothing.
- **Where it came from:** Original, from the ball 1 and 2 numbers above. A trade of length for power is common in the genre (from memory).
- **What you see:** Three frame boxes in gold and three struck out.
- **Build:** small to medium.
- **A run with it:**
  - *Shop 2:* you win game 2 in three balls.
  - *Middle:* 7 frames start to feel short.
  - *Boss:* Early close leaves you 5.
  - *Last level:* you sold it two shops ago, or you built the whole rack around frame 1.
- **What keeps it fair:** the cap stays flat while targets grow.

### Top shelf pin · rare, $9 · changes the shop · breaks "fill all ten spots"
**Rule (L1):** "Shops hold only two pins, and both are rare. It comes back worth 2 for each rare pin you own, up to 8."
**L2:** three rare pins. **L3:** four rare pins.

- **How it changes play:** Your run stops being about cheap commons and levels. You buy one strong thing a shop.
- **Up:** Steady access to the strongest tier.
- **Down:** No commons or uncommons, so almost no level-ups, and no Tall, Lantern or Survivor except from the prize machine.
- **Interactions:**
  - *Tip jar* matters because rares cost $7 to $9.
  - *Pennant* and *Doubles* turn up often enough to plan for.
  - *Flat rate* and *Single count* punish a rack made of rares.
- **What could go wrong:** This is the riskiest for balance. A given rare goes from about 3% of shops to about 13% [sum], so Foul line becomes easy to find. If that shows in testing, make its pins $2 dearer. It is a dead pin for a new player who has few rares open.
- **Where it came from:** Slay the Spire's Busted Crown narrows your later choices in return for power ([relics](https://slaythespire.wiki.gg/wiki/Relics_List)). This narrows the shop instead.
- **What you see:** In the shop, two gold-plated pins on an otherwise empty counter. On the lane, a pin that returns at 4, 6, then 8.
- **Build:** small to medium.
- **A run with it:**
  - *Shop 2:* you can't afford it and anything else.
  - *Middle:* four rares that don't obviously fit together.
  - *Boss:* Single count, when your rares are mostly bonuses.
  - *Last level:* a strange, strong rack that no other run would give you.
- **What keeps it fair:** money, no levels, and the price if needed.

### Guest bowler pin · rare, $9 · breaks "what you buy is yours for good"
**Rule (L1):** "At the start of each level it becomes a different rare pin, at level 2. Its card shows who is coming next."
**L2:** guests come at level 3. **L3:** a new guest at level 3 after every game.

- **How it changes play:** Your rack has a hole that changes shape every three games. You plan for the next guest while using this one.
- **Up:** A level 2 rare every level, for the price of one level 1.
- **Down:** You can't build around it for long, and some guests won't fit.
- **Interactions:**
  - *Every rare* gets seen, including ones players pass over.
  - *Rake* or *Forfeit* as a guest is a different three games from *Piggy bank*.
  - *Bosses* are visible from the start, so you can see a bad match coming.
- **What could go wrong:** It is the most text to read. It shouldn't pair, to keep it to one rule at a time. The other run changers should be left out of its guest list.
- **Where it came from:** Original, from Josh's "you need to be much more nimble and creative". It is not the Stand-in idea: it copies nothing on your rack.
- **What you see:** The guest's own art with a small name tag.
- **Build:** medium.
- **A run with it:**
  - *Shop 2:* you read who is coming and buy for them.
  - *Middle:* Collection plate leaves just as you learned to use it.
  - *Boss:* the guest for level 4 is Encore and the boss is Early close.
  - *Last level:* you have known the final guest for three games.
- **What keeps it fair:** variety. No guest stays long enough to be the plan.

## 3. How often they should appear
- With these eleven added (seven rare, four uncommon) and no rerolls, about 75% of runs would see at least one in the first three shops. [sum]
- A given rare one would show in about 8% of runs by then, and about 40% over all 17 shops. A given uncommon would show in 16% and 63%. [sum]
- So most runs get an early offer to change plan, but rarely the same one.
- I would add one rule: **never two run changers in the same shop.**
- New pins join the unlock batches by tier and price [code], so a new player would meet the rare ones last. Regular is a good one to open early.

## 4. Ranking
1. **Lock-in.** It changes the most important ball of every game, and uses things already built.
2. **Short rack.** The clearest run story, and it makes plain pins matter.
3. **Pledge.** The best shop change. It fits the alley and gives held money a purpose.
4. **Showpiece** (boldest). A different way to bowl, but it needs careful scoring work.
5. **Regular.** Cheap to build, and players will get attached to it.
6. **Ladder.** The quest.
7. **Deep end.** The answer to Foul line always being right.
8. **Guest bowler.**
9. **Matinee.**
10. **Hustler.**
11. **Top shelf.** Good idea, highest balance risk.

**To try first:** Lock-in, Pledge and Regular. Together they cover the ball, the shop and the whole run, and none needs new physics.

## 5. Thrown away
- **Hidden values for faster growth:** fights readability, and it is Forfeit without the cost.
- **Standing pins pay every frame and fallen ones pay nothing:** makes not bowling the best play.
- **Bar tab (spend money you don't have):** Balatro's Credit Card, and it only matters once.
- **A pin that holds three rules:** breaks the two-rule limit that keeps cards readable.
- **Rerolls make it grow:** useful for late money, but it doesn't change a run.
- **A bonus for changing your line each ball:** pins return in random spots, so lines already change.

## 6. Too big to be a pin
1. **Boss keepsakes.** Beating a boss gives you its rule turned in your favour. Beat Short line and your crossings cost half; beat Sweep bar and you may sweep once a game. It could replace one prize at the machine. Sixteen small rules to write.
2. **Sparring level (gear or a harder mode).** The level's boss rule is on in all three games, and each win pays more. It builds on the stacking boss rules Josh already said yes to.
3. **Opening offer (run mode).** Before game 1 you see three run changers and take one, or none. Every run starts with an identity, and it is the fastest way for Josh to test these.

## Checked and not checked
- **Checked in the code:** five rows, growth, win pay, reroll price, shop weights, sell behaviour, Holdover's carry-over, "out for the game" pins, and unlock batches.
- **Checked on the web:** the Balatro, Slay the Spire and Slay the Spire 2 effects linked above, on the linked pages only.
- **Not checked:** every balance number, how people would read these cards, and real touch play. The log is one run by one player at House.
- The repository is unchanged. The only file I made is `/tmp/pins2/runs/odds.py`, the shop odds draw. It assumes 17 common, 22 uncommon and 16 rare pins, where the roster has 17, 23 and 15, so the odds are approximate.
