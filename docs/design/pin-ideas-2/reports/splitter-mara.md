# Mara: a way to take a pair apart (23 December 2026)

**Recommendation.** Put an **Unpair · $4** button on a pair's own card, beside Sell. It is there in every shop, at a flat price. The second pin moves to one of your plain pins, both halves keep their levels and memory, and a rack with no plain pin can't do it.

Three things to know first:
- **Don't call the button Split.** There is already a Split pin in the game. "Unpair" is the exact opposite of the word on the Pair button.
- **Fix a pin-memory loss before this ships.** Pairing two of your own pins wipes the memory of the one you drag. With unpairing, that becomes a Fading exploit (section 3).
- **The evidence of need is thin.** In the one pasted run I have from Josh (run 22, 14 shops), he made seven pairs, sold none and replaced none [log]. This is a comfort and planning tool, not a fix for something visibly broken.

**How I checked.** Tags are [code], [log] (run 22), [ran] (the real page in headless Chrome, my script, mouse only) and [reasoned]. I ran no bot and played no game. Nothing here tested real touch input. Line numbers are from `/home/claude/bowl-rogue/labs/first-run-guide/index.html`.

**Since my earlier reports.**
- The frames-left pay cap now rises by level ($4, $5, $6, $7), as I asked.
- Prices moved after my 19 December audit.
- Money is still tight on House. Josh started games 2 to 15 holding $0 to $4.

## 1. How pairing works today

| Question | Answer | Source |
|---|---|---|
| What can pair | Any two different one-rule pins, on any of the ten spots. | [code] `pairVerdict` 6033, `rackMerge` 6042 |
| What can't pair | Two pins that both keep a count: Veteran, Fading, Furnace, Student. | [code] `XPK` 1948 |
| What pairing costs | The shop pin's price. Pairing two pins you already own is free, and the dragged pin's spot turns plain. | [code] 6041, 6064 |
| Levels in a pair | Each half keeps its own level, and **either half can level up while paired**, up to 3. | [code] 6060 |
| A third rule | It replaces the whole pair. | [code] 6037, 6062 |
| What a pair sells for | Half of each rule's cost times its level, rounded up per half. Foul line L2 + Parachute L2 sells for $17, or $9 and $8 apart. | [code] 6068, [ran] |
| Moving pins | Trading places is free. | [code] `shopSwap` |
| Undo | One step, in the same shop. The prize counter has its own until you leave it. | [code] 6082, 4215 |
| A pair onto another pin | It can't merge. The dragged pin must hold exactly one rule. | [code] 6042 |

"No splitting: sell the pin on its card to start over" was a deliberate choice in the 10 December proposal (`docs/design/rares/fusing.md`).

**A trap I found on the way.** Replacing a pair pays nothing, but selling it first pays half [code]. Dropping a pin on that Foul line + Parachute throws away $17.

**How fast a rack fills, run 22** [log]:

| Game | 2 | 4 | 6 | 7 | 9 | 10 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|
| Special pins | 2 | 5 | 7 | 8 | 8 | 9 | 9 | 9 | 10 |
| Pairs | 0 | 0 | 0 | 1 | 3 | 4 | 6 | 7 | 7 |

He had at least one plain pin until game 15, so needing a plain pin would rarely have blocked him. He also began pairing with two plain spots free, so he paired for the combination and not for lack of room.

## 2. What unpairing is for

**Real moments** [reasoned from the rules]:
1. **A better partner turns up.** You own Spare change + Bench and Shield appears.
2. **Two halves of the same kind are stuck in two pairs.** Slow + Tall and Slow + Bomb can't combine their Slows today. Unpair one and drop its Slow on the other to level it up.
3. **A partner drags the other half out.** A pair holding Burner, Forfeit or Rake leaves for the game when it falls, taking the good half with it [code 2017].
4. **The next boss punishes the pair.** All six bosses are visible from the start, so this is a real plan.
5. **You need money but love one half.** Unpair, then sell the other.
6. **You regret it a shop later,** when Undo is gone.

**Two moments on the list that don't hold up:**
- *Levelling one half:* you can already do that inside the pair.
- *Freeing a spot:* unpairing **uses** a spot. Pairing is what frees one.

**What permanence gives the game today:**
- A pause before you tap Pair.
- A reason to leave a good pin alone and wait.
- Racks that end up different because of what came early.

**What is lost if undoing is cheap.** Every pair becomes a loan. You pair everything at once, then re-cut the rack for each boss. That weakens "bosses should threaten plans" and adds a chore before every boss. So unpairing should cost enough that you skip something else, and it should need room.

## 3. Where the second pin goes

**Rule: it takes the place of a plain pin.**
- The first pin (the one that was there first) stays put. The second one leaves.
- Which one leaves barely matters, because trading places is free afterwards.
- It never lands on a special pin. Pairing it again is a second, free move with its own confirm.
- **Every spot special:** the button is dim and the card says "Needs a plain pin". You sell something first. That keeps a full rack a commitment.

**The plain-pin rule also limits rebuilding.** Turning A+B and C+D into A+C and B+D takes two plain pins and $8, most of a shop's money. With one plain pin you can only move one half to a pin that stands alone.

**What each half keeps:**

| Memory | Goes with |
|---|---|
| Level | Its own half |
| Veteran, Fading and Furnace counts (`xp`) | That half. Only one half can own a count, so it is never unclear. |
| Turkey's strikes (`tk`) | Turkey |
| Holdover's kept value (`hld`) | Holdover |
| Relay's gift, +1 or +2 (`leg`) | The pin that stays. Copying it to both would create value from nothing. |
| Student's count (`rk`) | Nothing to do. It clears at each game start. |

**The memory loss to fix first** [ran, on the real page]. Pairing two of your own pins keeps the memory of the pin you drop *on* and wipes the one you *drag*:

| Drag | Result |
|---|---|
| Veteran with 5 falls onto Tall | Comes back worth **1** |
| Tall onto that same Veteran | Comes back worth **6** |
| Turkey with 6 strikes onto Tall | Its strikes are gone |
| Holdover holding 32 onto Tall | The 32 is gone |
| Pin with Relay +2 onto Slow | The +2 is gone |
| Fading with 1 fall left onto Tall | Six fresh falls |

- **To reproduce:** in a shop, drag the first pin onto the second and tap Pair. The cause is `shopRackPair` (6064), which copies only the type and level.
- **Today** it quietly punishes Veteran and Turkey players and refreshes a Fading once.
- **With unpairing** it would refresh a Fading for $4 forever.
- **Fix:** move `xp`, `tk` and `hld` with their rule, and keep the higher `leg`.

## 4. The price

**What players hold.** In run 22 the money on hand in each shop was $9 to $15, median $11.50, and he spent about $10 of it [log]. Some pins were cheaper then (Foul line $7, Spare change $4), so today's money buys a little less. Sol's estimate on 17 December agrees, at about $9.70 a game. At the other end, Ines finished a Legend run with $52 unspent.

**What a pair is worth.** Josh's seven final pairs at today's prices:

| Pair | Cost to build | Sells for |
|---|---|---|
| Foul line L2 + Parachute L2 | $34 | $17 |
| Spare change L3 + Shield L2 | $32 | $16 |
| Lantern L3 + Huddle L2 | $23 | $12 |
| Open frame + Fuse L2 | $21 | $11 |
| Student L3 + Doubles | $21 | $11 |
| Pull back L2 + Tall | $18 | $9 |
| Veteran L2 + Runaway | $15 | $8 |
| **Average** | **$23** | **$12** |

Selling to start over loses about $11 *and* both pins. Finding one again is unlikely, because a given uncommon showed in about 6% of shops and a rare in 3% (my 19 December count).

**The ways to charge:**

| Way | What it does | Verdict |
|---|---|---|
| **Flat $4** | About a third of a normal shop's money, the same as a common pin. Two in one shop leaves about $3. | **Pick this** |
| Flat $2 or $3 | Close to a reroll, so you'd re-cut pairs before every boss. | Too cheap |
| Flat $5 or $6 | More than most unwanted halves are worth. Nobody would rescue a $4 pin. | Too dear |
| Rising with each use | Limits rich players, but Reroll already has a climbing price beside it. | Keep in reserve |
| By rarity | Needs a table to explain, and taxes the pairs people most want to rework. | No |
| Half the leaving pin's cost | $2 for a Shield but $8 for a Parachute L2. Punishes levelling and changes each time. | No |
| Free, once a shop | Becomes a chore you do every shop because it costs nothing. | No |

**Why $4.** It makes the choice "a new common pin, or fix the one I have". A cheap unwanted half isn't worth rescuing at that price, and a good one clearly is. It also gives late money somewhere to go. For someone holding $52 the price means little, and the plain-pin rule does the limiting instead.

**When to change it.** If logs show more than about one unpair a level, make it $4, then $1 more each time that shop. If nobody uses it by game 12, try $3.

## 5. Exploits

| Worry | Finding |
|---|---|
| Unpair, then sell both halves | No profit. The halves sell for exactly what the pair does, and you are $4 down. |
| Unpair and sell the unwanted half | Turns a pin into cash at the normal half price. A $4 common brings $2, so it costs you $2 net. A Parachute L2 brings $8, so you net $4. Fair. |
| Dodging a pairing fee | There is none. Pairing your own pins is free. |
| Unpair and re-pair loop | Costs $4 and gains nothing, **except the Fading refresh**. Fix the memory loss first. |
| Furnace | Selling two halves counts as two sales, not one, so the extra count costs $4. Buying a $3 Slow and selling it for $2 already gives a count for $1. No new exploit. Unpairing itself must not count as a sale. |
| Merging freed halves | Levels add up to 3 and never past it. Rounding can move a sale by $1 at most. |
| Relay's gift | Safe only if it stays with one pin. |
| Prize counter | Prizes can already be placed on a plain pin and sold. What changes is that pairing a prize is no longer final, which makes "Pair · free" less scary. Don't offer Unpair on that screen, because it is a shop service. |
| Dodging a boss | Real and intended. It costs $4 and a spot each time. |

**Nightly league** [code]:
- You start with $40, then earn $8 a game plus $4 for reaching the target. There are three games and three shops of ten pins.
- $4 is a tenth of the opening money, and everyone gets the same offer, so it is fair.
- Furnace is not dealt from tonight, so its row above doesn't apply.
- Its likeliest use is the opening shop, where you make many buys and Undo only takes back the last one.
- Turn it on from a set date, as the new league shops were, so no night changes partway through.

## 6. Where it sits in the shop

**How Sell works today.** Tap one of your pins. Its card opens over the counter with the rule and an orange "Sell +$17". One tap sells, and Undo takes it back. Sell used to be a piece of furniture, a chute on the counter. Josh moved it onto the card on 9 December.

### Recommended: Unpair on the pair's card

Only a paired pin shows it, so the shop looks the same until you own a pair.

1. **Tap the pair.** Its card opens with **Sell +$17** and, under it, **Unpair · $4**.
2. **Tap Unpair.** The card closes. The second pin stands, lit, on the nearest plain spot, and your other pins go lighter. The top line reads **"Tap a plain pin to move it."** Nothing is paid yet.
3. **Tap the button under that pin, Unpair · $4.** Money leaves, the two pins stand apart, and Undo lights up.

To choose another spot, tap or drag to a different plain pin before step 3. Tapping the lit pin again cancels, as today.

**Every word the player sees:**

| When | Words |
|---|---|
| Button on the card and under the pin | Unpair · $4 |
| Top line while choosing | Tap a plain pin to move it. |
| No plain pin | Needs a plain pin (button dim) |
| Too little money | Button dim, no words |
| One tip, the first shop after you own a pair | Tap a pair to take it apart for $4. |

**On the lane:** the two-coloured pin comes apart down its seam and each half fills out into its own whole pin.

**Does it fit?** [ran] I put a second button on the real card and measured it. The card must stay above your rack:

| Screen | Card today | With the second button | Rack starts at |
|---|---|---|---|
| 390x700, Foul line L2 + Burner L2 | ends at 301 | 318 | 381 |
| 360x600, Foul line L2 + Burner L2 | ends at 285 | 302 | 333 |

No scrolling at either size. The buttons stack, because the little reach map takes the right side. Two limits: the game's fonts didn't load in my test, and I didn't try the very longest pair of rules. Check Re-spot L3 + Forfeit L3 at 360 wide.

**Build size:** small to medium. It needs one new shop action beside Sell, one new "piece in hand" for the preview, the memory fix, a log line and a test. Saves need no new fields.

### Alternative: a pin vise on the counter

A small wooden bench with a vise stands on the counter front, right of the gear case, with a $4 tag.
- **Taps:** tap the vise ("Tap a pair."), tap a pair, then tap **Unpair · $4** under where the second pin will stand.
- **For it:** it is furniture, it is visible in every shop, and it matches "always available" most literally.
- **Against it:**
  - It stands idle for the first third of a run. Josh's first pair came before game 7.
  - A pair's card covers that part of the counter.
  - The league's second shelf leaves it no room.
  - It repeats the Sell chute he already moved.

There is space, about 95 to 140 px beside the case by my reading of the layout code. If Josh wants the shop to feel more like a workshop, this is the one to draw.

## 7. Two pieces that would make pairing more interesting

Both are my own ideas. Neither was measured.

**Solo pin** (uncommon, $5)
- **Rule:** "While it isn't paired, it scores twice when it falls, for up to 32 extra."
- **Levels 2 and 3:** up to 48 extra, then up to 64.
- **Decision:** it wants a whole spot when every other pin wants a partner. It is the first pin you would unpair on purpose.
- **Down side:** paired, it does nothing.
- **With today's pins:** Tall or Quick growth beside it lets it grow past 32, so the higher caps matter. Doubles could repeat its bonus. Single count cancels it.
- **Risk:** its name sits near the Split pin and the Single count boss.
- **Build:** small.

**Welder** (gear, $8)
- **Rule:** "Your pairs come back worth 2. They can't be taken apart."
- **Decision:** it sells permanence back to you as power. You take it when your pairs are right and refuse it when they aren't.
- **Down side:** no more unpairing, and it does nothing until you have pairs.
- **With today's pieces:** close to Seed bag ($7, pins the ball hits come back worth 2). Weak with Head start, which already comes back higher. Strong on a late rack like Josh's seven pairs.
- **Risk:** a must-buy late. Measure it against Seed bag first.
- **Build:** small.

I threw away gear that gives one free unpair each shop. It is only a discount, and it brings back the re-cut-every-shop chore.

## Top five, in order

1. **Make pins keep their memory when paired.** This is a bug today, and it closes the only exploit I found.
2. **Add Unpair · $4 to the pair's card,** flat, in every shop, moving the second pin onto a plain pin.
3. **Need a plain pin, with no exceptions.** This protects commitment once money is plentiful.
4. **Pay the sell value when a new pin replaces a pair,** or show the money being lost. Up to $17 vanishes silently in Josh's own build.
5. **Log every unpair** (game, pair, money left) and check the price after a few of Josh's runs. The bot won't use it unless it is taught to.

My test script and screenshots are in `/tmp/pins2/splitter/`. `card-long-split-360.png` shows the card at its tightest, with the placeholder word "Split" on the button. I changed nothing in the repository.
