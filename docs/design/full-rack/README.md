# When the rack is full (3 December)

Josh, 3 December: "once I've bought ten pins then buying pins is less meaningful — wonder what we can do about that?" In run 14 (six bosses, won 848 of 840 on the last game) every spot held a special pin by game 9 of 18. After that, his two pin buys were swaps (Kingpin, Tall) and the rest of his money went on powers. Earlier runs fill by mid-run too.

This folder has the diagnosis, nine pitches, a model of the top three, and the lab to build first. Nothing in the game changed.

- Shop model: `node tools/full-rack/shop-model.js [runs] [bosses]`. It uses the Pin families lab's own pin pool, tiers, prices, targets and pay, but no physics. Results: `results-shop-6-bosses.txt`, `results-shop-4-bosses.txt`.
- Value model: `node tools/full-rack/kits.js [strike|harvest] > k.json; QS='?pins=new' node tools/ideas-bot.js k.json 36 40 60`, with `ROUND=2` for round two. Results: `results-levels-round1.txt`, `results-levels-round2.txt`.

## Why pin buys go flat

1. **A late pin buy destroys a pin.** Placing a pin replaces whatever is on that spot, and the old pin is simply gone. A replaced ball pays back half its price and a sold power pays back half, but a pin has no exit value. The spot's powers stay where they are, so the swap only exchanges one type for another.
2. **The pins you already own keep coming back, and a copy does nothing.** In the model, 75% of shops after the rack fills offer at least one type you already own, and 36% of all late pin offers are such copies. Commons are 60% of offers, so racks fill with commons and commons are what comes back. A second copy rarely adds anything: only one Crowd pays a ball, only two Crowns count, and a second Veteran is just another Veteran.
3. **Powers grow; pins don't.** A power stacked on a pin gets stronger (Quick growth ×3, ×4, ×5; Head start 2, 4, 8), and you never run out of slots. The model's shopper has filled only 20 of the 30 slots by the end of a six-boss run. Late money always has a place to go that only adds and never takes away. Pins have no such path. Pin levels did exist in Five-Pin Run (`newItem` still carries `lv`, and readouts still call `text(lv)`), but they were dropped when the ten-pin rack moved to types plus powers.
4. **Where a pin sits hardly matters.** After the first ball the board reshuffles, and only Mirror reads a spot. Placing a pin is not a decision either.
5. **The pool is the same all run.** A common offered at game 15 is the same offer as at game 2.
6. **The longer run exposes the problem.** At one pin a shop plus the prize counter, the rack fills after game 10 (model median; Josh's run: game 9). In a four-boss run that leaves 2 to 3 shops with a full rack. In a six-boss run it leaves 8.

One thing the value model says against the obvious story: **swaps aren't weak, they just don't look like a decision.** On a full strike rack, turning Ringer into a plain pin cost nothing (+23, noise), and swapping Ringer for Furnace (four powers sold) gave +268, as big as anything tested. The pin you would replace is often worth close to zero. What's missing is a reason, visible in the shop, for any particular pin buy.

## The pitches

These are written as independent takes, but there was no designer agent available, so all nine come from one author. Each pitch has one line on how it plays, then the decision it creates late in a run, how it works with powers and tiers, risks, and build cost.

### 1. Copies level up
Drop a pin onto a pin of the same type and that pin goes up a level (to 3). Its own number grows (Kingpin up to +60, then +80; Burner ×3, then ×4), and no spot is used.
- **Late decision:** the copies that are dead offers today (36% of late offers) become a fork between levelling a core pin and taking a new type at the cost of a pin. The fork also arrives early: fill a plain spot, or level the pin you have?
- **Powers and tiers:** levels and powers compete for the same money (in the model, powers bought fall from 20 to 11 in a six-boss run). A level-3 pin with three powers is the run-breaking piece. Commons are offered most, so they level most often and their steps should be small. Rares rarely level, so theirs can be big.
- **Risks:** 23 level rules to write. Level 3 is easy to reach (98% of modelled runs have one), so steps must be modest. A flat-value level is strong on the strike build. In Five-Pin Run, level-up versus swap was hard to tell apart while placing (`docs/IDEATION.md`).
- **Build:** medium. `lv` is already on every pin, saved, and read by `text(lv)`.

### 2. Graft a second type onto a pin
Drop a bought pin onto a special pin of another type and the pin carries both rules (two-tone body), for example a Crown Kingpin or a Glass Anchor. A pin takes at most two types.
- **Late decision:** which two rules to fuse. No pin is lost, but everything rides on one pin (a grafted Burner that is out for the game takes both rules with it).
- **Powers and tiers:** the pin keeps its three powers. Limit it to one rare per pin.
- **Risks:** contradictory rules (Runner and Anchor; Glass's cap against Tall) need a precedence table. The code checks `item.t` in 96 places. There are 253 pairs, most of them untested. This is the most Balatro-like pitch and the most likely to break.
- **Build:** large.

### 3. Retire to the wall
Drag a pin off the rack onto a wall of three frames above the lane. A plain pin takes its spot and keeps the spot's powers, and the retired type gives a small passive for the rest of the run (a wall Crown: every strike +1×; a wall Veteran: every pin returns worth 1 more).
- **Late decision:** each retirement reopens a spot, so the next pin buy is a full gain again. You can buy a pin to play it now and retire it later. The choice is the pin's lane value against its wall value.
- **Powers and tiers:** powers stay on the spot, as with today's swap. A rare's passive is bigger.
- **Risks:** a second rulebook of 23 passives. Passives are invisible unless each one shows on the lane. Wall frames need room on a 360x600 shop that can't scroll. The wall fills too. Most of all, see the model: retiring the weakest pin is nearly free, so the obvious play is always the weakest pin.
- **Build:** medium to large.

### 4. A bench of two spares
Two bench spots beside the rack hold pins that don't play, and in the shop you drag pins between bench and rack for free.
- **Late decision:** buy pins as answers to the next boss or condition (all the run's bosses are shown from the first shop), then swap them in for that game.
- **Powers and tiers:** powers stay on the spot, so a swap moves only types.
- **Risks:** fiddly swapping every shop. Benched pins do nothing on the lane. It answers bosses rather than building anything.
- **Build:** small to medium.

### 5. One-game guest pins
A fourth tray sells cheap guest pins ($2 to $3, rares included) that take one of your spots for the next game only, then leave.
- **Late decision:** a one-game spike for a boss, such as a borrowed Pennant or Encore, against a power you keep.
- **Powers and tiers:** the guest uses the spot's powers for that game. A guest rare is a way to try a rare before committing.
- **Risks:** it builds nothing, which goes against Josh's Balatro point. It adds a fifth tray.
- **Build:** small.

### 6. Seasoned pins
Each pin earns a mark every time its own rule pays (a Crown in a strike, Kingpin on a lone hit, Echo when it scores) and goes up a level at set counts. A new pin starts with none.
- **Late decision:** a swap now costs the old pin's seasoning, so a fresh rare against a seasoned common becomes a real trade, and early pins become investments.
- **Powers and tiers:** powers that make a pin trigger season it faster. It shares its level rules with Copies level up.
- **Risks:** it makes late buys rarer, not richer. Trigger rates differ sevenfold between types (Echo fires 7 times a game, Encore 3, Burner 1), so each type needs its own counts. It overlaps the run-scaling family. The counters need to be shown.
- **Build:** medium (on top of the level rules).

### 7. Family sets
Pins of one family light a set: 4 of a family gives that family's bonus and 6 gives a bigger one, shown as a band on the rack.
- **Late decision:** swaps get a direction. Replace an off-family pin to complete a set, or keep a strong pin from another family.
- **Powers and tiers:** rares could count as two. Families need to cover today's pins: two new families, growers (Runner, Anchor, Glass) and crowd (Huddle, Crowd, Crown), with Kingpin and Pegged pin joining the rule-benders.
- **Risks:** see the model. A threshold of 3 is free, and aiming makes sets near-certain, which pushes every run toward one family (less variety, not more). It adds seven more bonus rules.
- **Build:** medium.

### 8. Trade-in
A replaced pin pays back half its price, as a replaced ball does, and you can sell a pin back to plain.
- **Late decision:** small. It only lowers the cost of a swap. Pin sales could also feed Furnace.
- **Risks:** it creates no new reason to buy, only a smaller penalty.
- **Build:** small. It fits alongside any other pitch.

### 9. The rack grows a fifth row
After the second boss, the shop offers more spots (an 11th, then a 12th, at the back corners), so the rack grows past ten.
- **Late decision:** a spot is a big buy against powers. More pins mean more points, but a strike needs every pin.
- **Risks:** it changes the board's geometry, strike odds, boss rules and Huddle's placement, and it stops being ten-pin.
- **Build:** large.

Also considered and folded in: editions (Balatro's foils) overlap powers; tier upgrades are Copies level up under another name.

## The top three, pressure-tested

### Shop model (no physics; 4,000 runs)
Assumptions: every game is won, with $2 a game for balls left. One pin is bought per shop while a spot is open (the dearest tier affordable). The prize counter gives a pin half the time while a spot is open. Everything else goes on powers. Rerolls aren't modelled. With this shopper the rack fills when Josh's did, which is the calibration.

| Six bosses (18 games) | Rack full after game | Late shops | Powers bought (of 30) | Late pin buys | Late shops with a copy on offer |
|---|---|---|---|---|---|
| Today | 9.6 (median 10) | 8.4 | 20.2 | 0 | 75% (36% of offers) |
| Copies level up | 13.2 | 4.8 | 10.6 | 3.4 (7.7 levels a run) | 81% |
| Retire to the wall | 9.6 | 8.4 | 16.0 | 3.0 | 69% |
| Family sets (aiming) | 9.6 | 8.4 | 16.4 | 3.1 | 67% |

- **Copies level up** moves the fork earlier and takes money from powers, so pins and powers really compete. In a four-boss run the rack fills at game 11.6, so nearly the whole run is the fill-or-level choice. Level 3 shows up in 98% of runs, so the steps must stay small. A "one offer is always a type you own" lean isn't needed: without it, 81% of late shops already show a copy.
- **Retire to the wall** adds three late pin buys a run and no more, after which the wall is full and the old problem is back.
- **Family sets:** a rack bought without aiming already ends with 3+ of one family in 89% of runs, so a 3-set is free. A shopper who aims has 4 of a family by game 8 in 97% of runs and 5+ by the end in 92%. Sets would make racks converge.

### Value model (physics bot, fixed kits)
Two full racks like Josh's late runs. Strike: Crown with Spark, Crown, Huddle, Trophy, Burner with Spark, Veteran, Encore, Echo with Bomb, Twin, Ringer, with Strike chain. Harvest: Veteran with Head start, Runner with Quick growth, Glass with Quick growth, Anchor, Crowd, Huddle with Lantern, Twin, Encore, Ringer, Burner, with Hothouse. The runs used 36 games a kit, 40 lines, a 60 ms spread, a game-4 board, no boss and no condition. These racks score 750 to 950 and swing a lot, so differences under about 100 are noise.

| Strike rack (892; 943 in round 2) | Gain |
|---|---|
| Veteran level 2, +2 a level (cap 8) | +136 |
| Veteran, +4 a level (cap 10; cap 14) | +204 to +282; +542 |
| Trophy, +2 a level (cap 8); +4 (cap 10) | +42; +168 |
| Swap Ringer for Furnace (4 sold); for Grudge | +268; +80 |
| A power: Head start on Trophy | +78 |
| Retire Ringer (to plain) | +23 |

| Harvest rack (783; 743 in round 2) | Gain |
|---|---|
| Glass grows ×4; its cap 243 | +70; +14 |
| Anchor cap 64; Runner grows ×5; Veteran cap 10 | +31; +18; +13 |
| Swap Ringer for Echo; for Trophy | +50; −63 |
| A power: Quick growth on Anchor | −8 |
| Retire Ringer (to plain) | −52 |

What this says:
- **A level is worth about a power, so it's a real choice.** On the strike build a flat-value level of +2 is worth one to two powers (Veteran +136 against Head start +78). A step of +4 is too much (level 3 at +542). On harvest, a single level on a grower is worth about what a power is there (little in one game).
- **A level that only raises a cap does nothing** (Glass to 243: +14), because pins rarely reach the cap within a game. Level rules should change a rate, a reach or a multiplier, not a cap.
- **The wall's weak spot is confirmed.** Retiring the weakest pin costs nothing on either rack, so with any wall passive at all, the late move is always to retire the weakest pin. That makes it free income, not a trade.
- **Family sets** have no physics test, because a set bonus needs new code. The shop model alone argues against a low threshold.

## Build first: a Copies level up lab

Why this one:
- It turns the most common dead offer (a pin you already own) into a decision, and it does so from game 2, not only once the rack is full.
- It makes pins and powers compete for money, which is the trade-off Josh asked for, and each level costs about what a power gives.
- It is the clearest route to Balatro-style builds that break a run (a level-3 Kingpin or Burner carrying powers), and the bosses' "Hard on" rules still bite those builds.
- It is the cheapest of the three, because `lv` is already in every pin, the save and the readouts.
- Retire to the wall degenerates (retire the weakest pin, for free), and family sets converge, so both are worse first labs. Retire to the wall gets better once levels exist (retire a levelled pin), so it is the natural second lab if six- and eight-boss runs still go flat.

**The lab:** `labs/advancing-ten-pin/?pins=new&lv=on`, with its own save.
- Placing a bought pin: pins of the same type on the rack show an up-arrow, and dropping on one levels it up. Dropping anywhere else swaps, as today. The shop card of a type you own carries a small up-arrow. This is the fix for Five-Pin Run's old upgrade-or-swap confusion.
- Level pips (one to three) at the pin's base on the rack and in Your rack. The readout title reads "Kingpin · L2" and the rule text shows the level's number.
- A level costs the pin's price. Level 3 is the cap; at the cap the card shows no arrow.
- The log's shop column gets "levelled Kingpin to L2"; the kit column reads "Levels".
- Checks: a levels section in `pin-families-test`, `save-test` (lv already saved), and shots at 390x700 and 360x600.

**First-draft level rules** (level 2 / level 3). These are starting numbers for the lab: tune them with the bots and Josh's runs. Flat-value steps are +2 a level, following the model.

| Pin | Level 2 | Level 3 |
|---|---|---|
| Runner | grows ×5 | ×6 |
| Anchor | grows ×3 | ×4 |
| Glass | grows ×4 | ×5 |
| Huddle | returning pins come back worth 2 | worth 4 |
| Crown | counts as two Crowns | three (×6 cap) |
| Crowd | up to +9 | up to +12 |
| Pegged pin | grows ×3 | ×4 |
| Kingpin | up to +60 | up to +80 |
| Mirror | the 1 and 2 pins' powers | the 1, 2 and 3 pins' |
| Twin | up to 24 | up to 32 |
| Echo | reaches 1½ spaces | 2 spaces |
| Encore | balls 7 to 10 | 6 to 10 |
| Ringer | reaches 1½ spaces | 2 spaces |
| Sleeper | its strike scores 1× more | 2× more |
| Runaway | scores twice its value crossing | three times |
| Tall | reaches 1½ spaces | 2 spaces |
| Veteran | up to 8 | up to 10 |
| Trophy | up to +8 | up to +10 |
| Grudge | up to +10 | up to +12 |
| Pennant | 1× more | 2× more |
| Fuse | standing pins ×3 | ×4 |
| Burner | ×3 | ×4 |
| Furnace | up to 8 | up to 10 |

Trade-in is small and could ride along as a separate switch (`&trade=on`) if Josh wants swaps to sting less as well. It's kept out of the first lab so the lab answers one question: does a copy on offer feel like a choice?

## Not covered
- The shop model's shopper is simple: no rerolls, no saving up, every game won. It counts offers and decisions. It doesn't judge whether a choice feels good; only Josh's runs can.
- The value model covers only levels expressible with existing knobs (caps and growth rates). Crown, Kingpin, Echo, Burner and the other levels need code. As in every earlier model, the bots don't play Kingpin, Sleeper, Runaway or Fuse on purpose.
- No physics test of wall passives or set bonuses.
- Nothing here touches real touch input.
