# Boss research: more bosses for Temperance Lanes (23 December 2026)

**In short**
- Eight bosses below. I would build **Jammed pinsetter, Shared lane and Worn rack** first.
- Strongest outside evidence: Slay the Spire 2 deleted a boss whose win rate was fine, because it shut off some ways of playing and was too complex.
- The three you asked for: **Busy night** changes in phases, **Sucker bet** tempts with money, **Shared lane** acts every frame.
- None of these has been built, played or run through the bot. All numbers are starting guesses.

**How to read the evidence**
- **[page]**: I fetched the page and got a summary of it, not its full text. Page fetching stopped partway through.
- **[memory]**: not checked.
- **[code]**: read in `labs/first-run-guide/index.html`.
- **[reasoned]**: worked out, not measured.
- I read Sol's finished report before writing the designs, to avoid repeating it. The team names below are used by neither the game nor Sol.

## 1. What other games show

### Slay the Spire 2: a boss can be balanced and still fail
- Mega Crit had data from millions of runs showing Doormaker slightly weaker than its fellow Act 3 bosses. Reviews turned negative anyway. Its phases could exhaust the cards you played, stop extra draws or make every card dearer, which hurt draw-heavy decks badly ([GamesRadar, on the win rate](https://www.gamesradar.com/games/roguelike/slay-the-spire-2-devs-say-the-doormaker-boss-that-sparked-so-many-negative-steam-reviews-is-actually-slightly-weaker-than-the-other-act-3-bosses/)) **[page]**.
- After one rework, the May 2026 patch removed it. The studio liked its small decisions but judged it too complex for that slot. The replacement, Aeonglass, has two main mechanics: a penalty card for every four cards played, and a stat drain every other turn ([GamesRadar, on the removal](https://www.gamesradar.com/games/roguelike/slay-the-spire-2-patch-hits-the-nuclear-option-deletes-doormaker-boss-countless-players-hated-he-was-over-the-complexity-threshold-of-what-we-want/)) **[page]**.
- **For us:** win rate alone won't tell you whether a boss is good. Phases should change one thing, not three.

### Slay the Spire: a counter you can watch
- Time Eater reacts once you have played 12 cards. In [one Steam thread](https://steamcommunity.com/app/646570/discussions/0/1699415798768466221), a defender says it tests how you play and not only your deck. Critics say it hits some decks far harder than others **[page]**.
- **For us:** a visible count makes a good boss, if every plan has some way to play around it.

### Balatro: rules you can steer, against a bigger number
- The [28 blinds listed by Gameranx](https://gameranx.com/features/id/495212/article/balatro-every-boss-blind-explained/) are mostly one short rule each. Three useful shapes **[page]**:
  - The Pillar weakens cards already played this ante.
  - The Ox takes your money if you play your favourite hand.
  - Verdant Leaf weakens everything until you sell a Joker.
- Violet Vessel is simply a very large target. In [one Steam thread](https://steamcommunity.com/app/2379780/discussions/0/4346607305581387321), some players call it too strong because no clever play softens it. Others defend it as a fair check on the whole run. One player objects most to blinds that hide cards **[page]**.
- **For us:** give the player something to do about the rule, never hide values, and don't add a boss that is only a higher target.
- These are small threads, not surveys.

### Peglin: the boss lives on the board
- By [a fan wiki's account](https://bloxodes.com/wiki/peglin/enemies), Pigment of Imagination's portraits dull the pegs in their columns. Super Sapper turns pegs into rigged bombs. Demon Wall walks slowly toward you **[page]**.
- **For us:** changing the board leaves the shot alone and shows itself. Burnt lane and Shared lane come from this.

### Monster Train 2: bosses as different kinds of pressure
- [One guide](https://gamerblurb.com/articles/monster-train-2-how-to-fight-the-titans) describes one Titan that clogs the board, one that hits hard early and one that wears you down **[page]**. It gives no counter for each Titan.
- The first game's optional trials, a harder fight for a better reward, are the model for Sucker bet **[memory]**.

### Real bowling
- Balls strip oil from the lane where they roll, and can drag it further down. Players then move or change equipment ([Bowling This Month](https://www.bowlingthismonth.com/quick-tips/breakdown-vs-carrydown/)) **[page]**.
- A foul means the pins from that ball don't count. Pinsetters jam. League teams share lanes. Side pots tempt people into bad bets **[memory]**. The [USBC rulebook](https://images.bowl.com/bowl/media/assets/usbc/rules/general%20pdfs/usbc-playing-rulebook-26-27.pdf) is where to check the foul rule before writing any lore about it. I found it but did not open it.

### Not answered
- I found no checked boss details for other Balatro-likes such as Ballionaire or Nubby's Number Factory, so I make no claims about them.
- [A Game Developer piece on enemies as targeted challenges in deckbuilders](https://gamedeveloper.com/design/enemies-as-targeted-challenges-in-roguelite-deckbuilders) looks like the best next read. I did not open it.

## 2. Eight bosses

The lane has seven columns and five rows, counting the front row **[code]**.

### Jammed pinsetter, The Beavers
- **Card:** "Fallen pins wait in the machine. They all come back after frames 3, 6 and 9, or as soon as the lane is empty."
- **Bites:** taking a few pins each ball, Huddle, and Kingpin or Charity, which want a full lane.
- **How to beat it:** take small bites just before a return, or clear the lane to bring everyone back early.
- **On the lane:** the rack thins, fallen pins queue above the pit, then the machine drops them together.
- **Could be unfair:** a thin lane leaves little to score. It also makes strikes easier, which could feed Crown, Turkey and Rebound. Pins that crossed the line should wait too, and the card may need to say so.
- **Levels:** 2 and up.
- **Build:** medium. It needs a waiting list that is saved with the run.

### Shared lane, The Hounds (acts every frame)
- **Card:** "After each of your balls, the other team bowls down the marked column. The first pin it reaches falls and scores nothing."
- **The mark:** it starts at the left, moves over one column a frame, and turns back at the right edge. It shows before you throw.
- **Bites:** ripe pins held at the front, Anchor and level 3 Slow walls, Foul line and Last stand.
- **How to beat it:** harvest the marked column first, or leave a cheap pin in front to take the hit.
- **On the lane:** a chalk arrow, then a second ball in the Hounds' colours. One pin goes over.
- **Could be unfair:** a 128 Piggy bank falls for nothing. A Shield should block it. A pin about to cross can be removed free, which I would keep as a reward for reading the mark.
- **Levels:** any.
- **Build:** small to medium. Sweep bar already removes standing pins without scoring them. Use a fixed path, not physics, so the mark is always true.
- **Against Sol's Rival ball:** Sol's rolls after frames 3, 6 and 9 and takes everything in its strip. Mine is smaller, constant and can be shielded. **Build one, not both.** Try them side by side.

### Worn rack, The Woodpeckers
- **Card:** "Each pin scores the first three times it falls this game. After that it scores nothing."
- **Bites:** quick harvests, Spare change, and strike after strike. Few bosses today punish taking pins young and often.
- **How to beat it:** let pins ripen so each of the three falls is worth more. Spread your hits.
- **On the lane:** a woodpecker hole appears in the pin at each fall. At three holes it turns grey.
- **Could be unfair:** pins fall by accident, so a wild ball spends falls. A strong early player could also run dry and be stuck. If testing shows that, later falls should score half.
- **Levels:** 2 and up.
- **Build:** small. One count per pin, plus the holes. Decide whether bonus rules on a worn pin still pay. I would say no.

### Burnt lane, The Salamanders
- **Card:** "The column of the first pin you hit burns. Pins in it don't grow for two frames."
- **Bites:** hitting the same place each time, and Arrow columns.
- **How to beat it:** move around, as real bowlers do when the oil goes. Burn a column that is nearly empty.
- **On the lane:** the boards in that column turn dry and pale, then recover.
- **Could be unfair:** needle error can burn the wrong column. The aim line already shows the first pin, so the usual case is clear before the throw.
- **Main risk:** it may be too soft, since only two of seven columns burn at once. Three frames is the first thing to try.
- **Levels:** 1 to 4.
- **Build:** small to medium.

### Busy night, The Hares (phases)
- **Card:** "In frames 5 to 7, pins advance two rows a frame. From frame 8 on, they don't advance at all."
- **Bites:** a ripe rack at frame 5. The still ending also starves Runaway, Fuse and Piggy bank, which need crossings.
- **How to beat it:** harvest by frame 4, survive the rush with small balls, then let the last rack grow for frame 10. Slow, Anchor and Pull back help.
- **On the lane:** the pins lurch forward, then everything stops. The frame boxes are coloured by phase from the start.
- **Worked example [reasoned]:** a plain pin that returns at 1 after frame 4 is at the front worth 4 after frame 6. After frame 7 it crosses.
- **Could be unfair:** with Rush gear, pins might advance four rows. Cap it at two. The last phase could be a gift to growth builds, so measure it.
- **Levels:** 3 and up.
- **Build:** small. Row speed is already one number. Previews must show the coming frame's speed.

### Sucker bet, The Weasels (the tempter)
- **Card:** "Three coin pins stand among yours. Each pays $2 when it falls, but raises the target by a tenth."
- **Bites:** greed, and wide balls such as Bomb and Landslide that take everything.
- **How to beat it:** decide what your build can afford. Take one early if you are ahead, or throw around them.
- **On the lane:** gold pins that advance with yours. When one falls, a coin drops and the target number jumps.
- **Coin pins:** they never grow or come back, cost nothing if they cross, and don't count for a strike.
- **Could be unfair:** an accident raises the target, though you are still paid. The ball that reaches the old target must win at once, even if a coin pin falls with it.
- **Levels:** 2 to 5. At the final boss, money buys nothing.
- **Main risk:** strong runs get richer. $6 for a 30% higher target may be too good or too poor.
- **Build:** medium. It needs extra bodies, as Duckpin has, and a target that can change during a game.
- **Against Sol's Fool's gold:** that one tempts with points inside the game. This tempts with the next shop.

### Short reach, The Hedgehogs
- **Card:** "A pin's rule can reach only one other pin, the most valuable one it could reach."
- **Bites:** Lantern, Tall, Bomb, Echo, Charity, Burner and Arrow, and the levels that widen a reach. Sol found that no boss properly bites neighbour plans.
- **How to beat it:** put one big pin beside your helper, or lean on pins that work alone.
- **On the lane:** each helper has one line to the pin it reaches. The others go dark.
- **Could be unfair:** a build made only of neighbour pins could collapse, which is the Doormaker problem. Reaching two pins is the gentler version.
- **Levels:** 3 and up.
- **Build:** medium to large. Many rules use reach, and each needs a check.

### Foul light, The Cardinals
- **Card:** "Pins you knock down in the front row score nothing."
- **Bites:** Foul line, Last stand, Hothouse and Fare. No boss targets the front-row harvest directly.
- **How to beat it:** harvest one row earlier. You can still clear the front row to avoid the crossing cost.
- **On the lane:** a red light over the front row. Pins under it are tinted red.
- **Could be unfair:** it switches off a $9 Foul line pin. A gentler late version scores half.
- **Too close to Short line?** For a plain rack, yes, nearly. Foul line plans are the ones that feel the difference, because it still pays under Short line, where the front row only moves **[code]**. Never draw both in one run.
- **Levels:** 2 and up.
- **Build:** small.

## 3. Thrown away
- **Only a higher target** (Violet Vessel): no decision to make.
- **Hidden values** (Balatro's face-down cards): makes the throw a guess.
- **A different number of pins each ball** (The Eye): people can't control the count well enough.
- **Bolted corner pins for the 7-10 split:** becomes an aiming test.
- **A different rule every three frames:** the Doormaker mistake.

## 4. The five best lessons
1. **Bite a plan, don't switch it off.** The hurt plan should have a worse game and still have a move.
2. **Give the player a lever.** The best rules are ones you can play around on each ball.
3. **One idea a boss.** If it has phases, change one thing and show the timetable from the start.
4. **Put the threat on the lane before the throw.** A mark, a hole or a dry board beats a line of text afterwards.
5. **Judge feel as well as win rate.** After each boss game, ask whether the loss felt earned and whether the shop changed because of it.

## 5. Ranking

| Rank | Boss | Why |
|---|---|---|
| 1 | **Jammed pinsetter** | Most like bowling, changes the rhythm of the whole game |
| 2 | **Shared lane** | Best drama, a fresh decision every frame. Choose between it and Rival ball |
| 3 | **Worn rack** | Small build, clear picture, bites the quick plan |
| 4 | Busy night | Simple phases and a strong ending |
| 5 | Sucker bet | A real temptation, hardest to price |
| 6 | Burnt lane | True to bowling, may be too soft |
| 7 | Short reach | Fills a real gap, costly to build, could feel harsh |
| 8 | Foul light | Cheapest, but close to Short line |

**Boldest:** Jammed pinsetter.

**With Sol's list:** I would take Jammed pinsetter and Worn rack from here, Rotten pins and One way from Sol, and whichever rival bowler plays better. That is five. Sol's warning about a pool that grows too large still holds, so retire or group some dull bosses at the same time.

**Test first**
- **Jammed pinsetter:** how many more strikes happen, and how many balls face three pins or fewer.
- **Worn rack:** how often pins run out before the target is reached.
- **Shared lane:** value lost per game, with a planner that reads the mark and one that ignores it.
