# Pin and power refresh: build-arounds and combinations (4 December)

Lens: pieces that are modest alone and strong with the right partners, so the player plans a rack. Rules are written as the shop would show them.

## One fact from the code that shapes everything here

Pin multipliers (Pennant, Burner, Kingpin and the lab pieces) add to the ball's × but stop at ×6 (`oddScore`: `m = max(m, min(6, m + o.m))`). Strike, Crown, Spark and the level-3 +1× sit below that ceiling. So late in a run **any piece that reliably gives +4× already matches Pennant**. What made run 20 so big was not Pennant's size. It was the Fuse doubling the whole board for free. Every new multiplier below is a pin multiplier inside the ×6 ceiling. One rare gear, Open roof, lifts the ceiling as the deliberate key to a wild build.

## 1. Reworks of the five weak pins

**Sleeper pin**: uncommon, $6. *"Only the ball knocks it down. Strikes don't need it."*
- Partners: Crown and Short strike (strikes), Quick growth, Lantern and Slow on the Sleeper itself (a pin that grows while you strike), Tall, Clean pick.
- Build it anchors: Strike build, and the "one big pin" plan. It is the only way to strike and grow the same board.
- Why it's fun: today you have to knock down nine pins exactly, which a physics ball almost never does. Under this rule you throw past one pin you can see. It keeps doubling behind the strikes until it reaches the front row, then you take it down on purpose.
- What could break: two Sleepers make strikes easy. Only one Sleeper is excused per ball, as only one Crowd pays a ball. Sleeper with three Slows never advances and sits at 32. That is fine, because the payoff still needs a ball to hit it.
- Needs: no new physics, because Pegged's knock rule (`knockAt` returns 1e9) already exists. One change to the strike test.
- Smaller fallback: *"Nine down counts as a strike"* (research idea 1). This removes the pin's identity, though.

**Bumper pin** (was Pegged pin): uncommon, $6. *"Only the ball knocks it down. +1× per pin that bounces off it, up to +3×."*
- Partners: Huddle (packs pins around it), Bomb (blasted pins fly into it), Live wood, Reactive ball, Echo.
- Build it anchors: Pinball (archetype D).
- Why it's fun: the physics is the payoff. You aim to send pins into it, and every clank is a multiplier you can see.
- What could break: Huddle around a Bumper may give +3× nearly every ball. The cap holds it. Watch it in the bots.
- Needs: no new physics. The sim already fires a `clank` event when a pin that would have fallen bounces off a Pegged pin. Needs a count and a flash on the pin.
- Variant, Backstop pin: *"Pins that bounce off it score twice."* This puts it in the score-twice family.

**Huddle pin**: common, $5. *"Pins come back around it. Falls: +1× per neighbour down with it, up to +2×."* (L2 up to +3×, L3 up to +4×)
- Partners: Bomb power on the Huddle (its neighbours fall with it), Echo, Lantern on the Huddle, Tall, Ringer.
- Build it anchors: Cluster (archetype C). It is both the enabler and the payoff.
- Why it's fun: you build your own target, a tight group of grown pins, and then hit it. Levelling it is a reason to buy duplicates.
- What could break: Bomb on Huddle almost guarantees the full ×. That is the intended pair, a $5 power for +2×. At L3 it is a non-Pennant +4×.
- Needs: none. The `tick` marks the lane already uses can show the counted neighbours.
- Numbers-only fallback: knocked-down pins return worth 2 around it (L2's current behaviour at L1).

**Mirror pin**: rare, $9. *"A copy of your 1 pin: its type and powers."*
- Partners: anything in slot 1. Crown (two Crowns give ×4 strikes), Burner (two ×2 balls a game), Glass, Echo, Sleeper, Pennant.
- Build it anchors: Copy (archetype E). Its value is always your best pin, and you choose that by dragging pins in the rack.
- Why it's fun: it works like Balatro's Blueprint. It is different every run, and it turns the rack order into a decision.
- What could break: a Mirror of Pennant gives a second Pennant ball in the same game. That needs two rares and the right order, so it is rare and has to be sought out (Giovannetti's Corruption + Dead Branch case). Keep it. A Mirror can't copy a Mirror.
- Needs: `ptOf` has to read the copied type for physics (Glass's light knock). The Mirror wears the copied pin's skin under a mirror band. The "Now copying" line already exists.
- Variant: *"Has the powers of the most valuable pin touching it"* (research idea 5), uncommon, $7.

**Gutter pin**: uncommon, $5. *"Gutter ball: it falls, and its neighbours score their full value."*
- Partners: Glass (no pin touches it, so it can be scored while it keeps growing to 81), Tall (neighbours up to 128), Lantern, Anchor, Ringer.
- Build it anchors: Harvest (archetype F). You score big pins without knocking them down.
- Why it's fun: the gutter ball becomes a deliberate cash-in, not free growth. You place the Gutter pin next to what you're growing.
- What could break: a pure "gutter every ball" farm. The pin falls when it pays, so it comes back at the back with new neighbours, which allows one cash-in per placement. It still counts as a gutter for the Gutter fine boss.
- Needs: no physics. A short animation of the pin tipping into the gutter.

## 2. Build archetypes

| Build | Enablers | Payoff | Late multiplier route |
|---|---|---|---|
| A. Strike | Sleeper (rework), Crown, Short strike, Bomb, Fresh rack | **Trophy (rework)** | yes |
| B. Breach | Runner, Runaway, Rent pin, Deep net, Fuse | **Grudge (rework)** | yes |
| C. Cluster | Huddle (rework), Lantern, Tall, Bomb | Huddle itself, Echo | yes |
| D. Pinball | Bumper, Huddle, Bomb, Live wood, Reactive ball | Bumper itself | to +3× |
| E. Copy | your 1 pin | Mirror | whatever it copies |
| F. Harvest | Glass, Tall, Lantern, Anchor | Gutter pin, Ringer | points, not × |

**Trophy pin (rework)**: uncommon, $6 (back from common). *"Falls: +1× for every 4 strikes this run, up to +5×."*
- Partners: everything in Strike. It is offered only after the run's first strike.
- Why it's fun: a counter you can see, filled by playing well. It is Pennant's run-long growth, fed by skill instead of by bosses.
- What could break: if strikes are cheap with Sleeper and Short strike, it is +5× by mid-run. The ×6 ceiling and Crown sharing that ceiling hold it. The 4 needs checking against real strike counts from the logs.
- Needs: a strike count on the pin.

**Grudge pin (rework)**: uncommon, $6. *"Falls: +1× per pin that crossed the red line this game, up to +4×."*
- Partners: Deep net (three free crossings), Rent pin (crosses free), Runaway (crossing scores), Runner (crosses in two balls; it finally has a home), Fuse.
- Why it's fun: it turns the game's main fear into fuel. Each game you choose how much to let through.
- What could break: gutter balls push pins over the line, and with Deep net the first three crossings are free. That is capped at +4×, and Grudge still has to stand until you hit it.
- Needs: a count on the pin.

**Open roof** (gear): rare, $10. *"Pin multipliers can go past ×6, up to ×10."*
- Partners: any two of Pennant, Trophy, Huddle, Grudge, Bumper, Burner.
- Why it's fun: it is the single, visible piece that lets a build go wild. Without it, stacking multipliers runs into a ceiling the player never sees.
- What could break: run 20 with Open roof gives ×8 balls. It is a rare at the end of a run, which is what Balatro allows.
- Needs: none. It shows the ceiling on the score line.

## 3. Run 20: keep the build, take away the free input

Keep Fuse + Pennant + Burner as a legitimate build: three pieces, two of them uncommon and one rare. The problem is that its input, the gutter ball, is free. On Giovannetti's terms that makes it the boring healing farm, not a rare combo. Don't put a price on gutter balls everywhere: ball-1 gutter is the core "let them grow" choice, and Fresh rack ×4 already answers it.

**Fuse pin (change)**: uncommon, $6. *"Crosses the red line after a hit: costs nothing, and standing pins double."*
- After a gutter ball the Fuse still crosses for free, but nothing doubles. The loop becomes: gutter, then a hit that takes some pins but leaves the Fuse, then Pennant. That needs aim, and the board is smaller by whatever ball 2 took.
- Needs: one condition in `advance` (`fell.length > 0`).
- Leave Pennant alone. With Trophy, Grudge and Huddle each able to reach +4×, Pennant stops being the only late route without being cut.

## 4. Top five, ranked

1. **Huddle as hub** (+1× per neighbour down with it). It fixes the most-offered weak common, gives a non-Pennant multiplier, and needs no new UI.
2. **Fuse after a hit.** One condition ends the free run 20 loop and keeps the build.
3. **Trophy as a strike count** (+1× per 4 strikes this run). A second run-long multiplier, earned by aim.
4. **Sleeper: strikes don't need it.** A reliable strike enabler, and the only way to strike and grow the same board. It reuses Pegged's knock rule.
5. **Bumper pin.** It makes the physics the payoff, and the sim already reports the bounces.

Next in line: Mirror as a full copy (the wildest, and rare), and Open roof (the key that makes all of the above stack).
