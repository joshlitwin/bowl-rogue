# Pins worth taking on their own (ideation, 4 December)

Lens: a player with no plan sees the pin in the shop and still wants it, because it helps any rack.

**Two facts from the code that shape everything below.**
- Lab multipliers (`oddScore`/`famMult`: Pennant, Burner, Tap…) lift a ball to ×6 at most, and run 20's third ball already sits at that cap. A new multiplier can't make the loop score more; it can only make it **cheaper to start** by standing in for Pennant before any boss is beaten. The loop's real fuel is **board value grown on free balls** and dodged break-through costs. Every idea is checked against those. Every new × goes through `famMult`, so the cap holds.
- The sim already records `p.by` ('ball' or 'pin') and `p.ord` (fall order), which give first contact, and a `clank` event when a pin bounces off a Pegged pin hard enough to have felled a plain pin (drawing only today). Pins never leave the lane sideways, so "pins knocked into the gutter" would need new physics; dropped.

---

## 1. Reworks of the five weak pins

### Sleeper pin (uncommon, $6)

**Waking Sleeper.** Rule: *"When it falls: +1× per ball it stood, up to +3×. Gutter balls don't count."*
- Worth it alone: let it stand while you hit other pins, then knock it down. That is the core decision, so it pays with no setup. A ball count shows on the pin (three marks that light one per ball).
- Combines with: Slow (it waits behind the line, fully charged), Burner and Spark on the same ball, Crown on a strike.
- Could break: it stacks to the cap with Pennant. Without the gutter exclusion it would be a cheap Pennant for the loop (two gutter balls = +2×), so that clause is essential.
- Build: no new physics. UI: the three marks on the pin. Count balls since it returned that knocked something down (`p.b` counts every ball, so this needs a sibling count that skips gutter balls).

**One-left Sleeper.** Rule: *"Leave just one pin standing, any pin: it counts as a strike."*
- Worth it alone: it bends the rule, as Four Fingers did in Balatro. Nine-down balls happen in ordinary play, though not often.
- Combines with: Tap power (the pin left standing: ×3, plus the strike ×2), Crown, Trophy, Short strike gear.
- Could break: Crown + Tap make ×5 a planned shot. No loop interaction. Build: `scoreAdv`'s strike test only.

**Pick: Waking Sleeper.** It pays every time the Sleeper falls, not on one rare outcome. It also turns "let it stand" into a visible charge. One-left Sleeper is the fallback if the designer wants to keep the strike identity.

### Pegged pin (uncommon, $5)

**Bumper.** Rule: *"Only the ball knocks it down. Each pin that bounces off it: +1×, up to +2×."*
- Worth it alone: knocked pins fly into it in ordinary hits. It is the only multiplier that pays **while the pin stands**, so it adds the multiplier to the "let it stand" side of the core tension. It still grows and advances, so you eventually have to hit it with the ball or pay at the line.
- Combines with: Huddle (it gathers pins around it), Live wood gear, Bomb power on its neighbours, Lantern next to it.
- Could break: a Huddle wrapped round it may hit +2× every ball, which is why the cap is low. There is no loop interaction, because a gutter ball bounces nothing.
- Build: count distinct pins in the existing `clank` event and move that count into scoring. Flash the pin once per bounce.

**Ball-only payout.** Rule: *"Only the ball knocks it down. When it does, it scores triple."*
- Worth it alone: a safe grower that cashes in big, scaling with the board rather than flat points. Combines with Quick growth, Head start, Lantern; Tall + Quick gives 128 × 3 from one pin. Scoring only.

**Pick: Bumper.** Pegged was offered 54 times and bought once. Its physics are the interesting part, and Bumper finally makes them pay.

### Huddle pin (common, $4)

**Huddle that pays.** Rule: *"Fallen pins return around it. Falls with 3 pins next to it: that ball +1×."*
- Worth it alone: its own cluster sets up the payoff, and the start rack already gives it neighbours, so it works from ball 1. Hit the group and you get ×2. It stops being a pure enabler.
- Combines with: Bomb power on it (the cluster always goes), Echo and Ringer in the cluster, Lantern in the middle of it.
- Could break: Bomb makes it a reliable +1× every ball, which is fine at common. There is no loop interaction.
- Build: scoring only, using `famReach`. The rule fits on one line but is near the limit.

**Huddle worth 2.** Rule: *"Fallen pins return around it, worth 2."* (Today's level-2 behaviour, at level 1.)
- Worth it alone: every returning pin starts a ball ahead, which doubles it for the rest of its life (16 becomes 32 on the same row). Combines with Tall and Kingpin. Nothing obvious breaks. One number changes.

**Pick: Huddle that pays.** It gives the pool another common, non-Pennant multiplier. Fold Huddle worth 2 in as its level 2.

### Mirror pin (uncommon, $7)

**Value mirror.** Rule: *"After each ball, it matches the best pin next to it, if that's more."*
- Worth it alone: it works from ball 1 with no powers and no setup, and you can read it straight off the board (two equal numbers). It hands you a second big pin.
- Combines with: Glass (an 81 that doesn't shatter), Tall (128), Lantern, Kingpin (more standing value), Ringer.
- Could break: on the loop's gutter balls it climbs with its doubling neighbours, adding a little board value on free balls. The Pickpocket boss targets it. Its cap should be the copied value, so next to Tall it can pass 32.
- Build: run after `advance`; a short flash links it to the pin it copied.

**Neighbour mirror.** Rule: *"Has the powers of the best pin next to it."*
- Worth it alone: only in racks that already hold powers; dead in the first shops. Copying three Lanterns doubles the strongest piece in the game. Needs a link line in the UI.

**Pick: Value mirror.** Neighbour mirror amplifies Lantern, which is already the lopsided power.

### Gutter pin (uncommon, $5)

**Gutter cash-out.** Rule: *"On a gutter ball, the pins next to it score and fall."*
- Worth it alone: anyone can throw a gutter ball, so this is a free, aim-less hit that banks the pins around it. It is a pressure valve when hot pins sit where the ball can't reach.
- Combines with: Bomb power on a neighbour (the fall spreads), Ringer as a neighbour (it falls and makes its own neighbours score), Lantern feeding the neighbours first. Level 3 keeps its +1×.
- Could break: it **competes** with the loop, because the cashed pins return at 1 instead of doubling. Next to a Fuse it would drop the Fuse before it crosses. It turns some break-through costs into points, which strengthens the loop a little. Under the Gutter fine boss the ball now knocks pins down, so there is no fine. That counter may be too clean, so check it.
- Build: mark the neighbours as fallen at resolve and play a short topple.

**Gutter charge.** Rule: *"Each gutter ball: +1× on its next fall, up to +2×."*
- Worth it alone only because gutter balls are free. It is a cheap Pennant for the loop at level 1. **Not recommended** unless gutter balls stop costing nothing.

**Pick: Gutter cash-out.** Its gutter ball is a choice that costs board growth, not a second free bonus on top of one.

---

## 2. New pins

### Target pin (common, $5)
Rule: *"Hit it first with the ball: that ball +1×."*
- Worth it alone: it repeats every ball and rewards aim. It is easiest to hit first on the front row, which is exactly when it threatens to break through, so it pulls with the core tension.
- Combines with: Spark power on it, Burner, Crown on a front-row strike, Kingpin (aim at the same pin).
- Could break: levelled to +3× it makes every aimed ball ×4, so cap levels at +2×. A Shield or Pegged pin the ball touches first never gets an `ord` and is skipped. No loop interaction: a gutter ball touches nothing.
- Build: no new physics (`by==='ball' && ord===1`). Flash the pin on first contact.

### Fading pin (common, $4)
Rule: *"When it falls, that ball scores ×2. Wears out after 6 falls."*
- Worth it alone: the front-loaded early buy that isn't Lantern. Six marks empty as you use it; then it's a plain pin to replace. Saving charges for a boss is a real decision.
- Combines with: Head start or Spark on it while it lasts, Burner on the same ball.
- Could break: rebuying to refill it, so a second copy should add falls, not reset them. The loop uses one hitting ball a game, so a Fading pin would last six loop games. That is mild.
- Build: a fall count on the item (as Veteran has; check `saveRun`) and six marks on the pin.

### Savings pin (common, $4)
Rule: *"Each ball it stays up: +$1, up to $2 a game."*
- Worth it alone: money helps every build. It is also a pin that wants to stand, and it reaches the line worth 16, so cashing it is a choice.
- Combines with: Slow power (it stands longer, safely), Shield, Furnace (more shopping).
- Could break: the economy (up to $36 a run, against $1 per ball left, up to $4, and Fare's $3). It pays on the loop's gutter balls, but money, not score. Tune against Fare.
- Build: reuse Fare's cash path.

### Feeder pin (uncommon, $6)
Rule: *"When it falls, standing pins next to it double."*
- Worth it alone: knocking it down grows the pins around it, so they go ×4 that ball counting their own doubling. It is the growth twin of Ringer.
- Combines with: Lantern neighbours (×6), Tall (to 128), Glass, Value mirror, Kingpin, Fuse.
- Could break: neighbours reach 32 in two balls (heavy, intended break-through pressure). Hitting the Feeder alone is "a gutter ball that scores", but it takes aim, and the Feeder returns at the back where that is hard. Never on gutter balls.
- Build: scoring only. Show the neighbours' numbers jumping.

### Landslide pin (uncommon, $5)
Rule: *"Falls with 5 or more other pins: that ball +1×."*
- Worth it alone: big hits happen every game, especially on ball 1. It fills the gap between "some pins" and a strike.
- Combines with: Bomb power, Huddle that pays, Crowd (which wants the opposite, a real choice).
- Could break: Bomb + Huddle make it automatic, which is acceptable at +1×. No loop interaction.
- Build: none.

### Collection pin (rare, $8)
Rule: *"When it falls: +1× per 2 kinds of pin in your rack, up to +3×."* (Plain pins count as a kind.)
- Worth it alone: +1× from the moment you buy it (plain + itself), growing as the rack fills. A late multiplier that **needs no bosses or gutters**, and a reason to own odd pins instead of levelling one type.
- Combines with: every pin; pairs with Pennant to reach the cap.
- Could break: Pennant + Collection + Burner may hit ×6 on every ball. As a stand-in for Pennant it could start the loop at level 1 (+3× needs six kinds, though). Test it against Pennant in a lab, and if it dominates, limit it to the first two falls a game.
- Build: show the count on its card ("Now +2×").

**Dropped:** free break-throughs for neighbours, a pin that stops the board advancing while it stands, and Throwback (pays per unused ball). All three feed the loop by making free balls cheaper or short games richer. Streak (+1× per hitting ball in a row) overlaps Waking Sleeper.

---

## 3. Top five, ranked

1. **Bumper** (Pegged rework): fixes the most-offered dud (54 offers, 1 buy); the only multiplier paid while a pin stands; the sim already sees the bounce.
2. **Target pin:** a common, repeatable, aim-based multiplier with no gutter route.
3. **Huddle that pays:** the second most-offered dud (43) becomes its own payoff.
4. **Value mirror:** works from ball 1, reads off the board, lifts Glass and Tall without feeding Lantern.
5. **Feeder pin:** growth on a hit, not on a free ball; sharpens stand-or-knock.

Not covered by any automated check: real touch input. Nothing here was built or played.
