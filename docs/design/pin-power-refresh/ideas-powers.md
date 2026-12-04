# Powers: ideas for the refresh (4 December)

Aim: pull the floor up from +0 to +17 to about **+30 to +50 a copy**, so each power is worth buying alone and has at least one partner that lifts it past +80. Lantern and Spark stay the strongest single copies, but by about 1.5×, not 4×.

Two facts from the code shape every idea here. Multipliers add (Spark +1×, strike ×2, so a Spark strike is ×3). And Rent, Crowd and Spark already pay nothing on a gutter ball. Every idea below keeps that: **nothing new pays on a ball that knocks nothing down**, so none of it feeds run 20's free gutter balls directly.

## 1. The weak powers

### Shield (−36 → target +40)
**"Stands through one hit, and scores its value anyway."** More copies: two hits, three.
- **Alone:** today a pin that won't fall just walks to the line, unpaid. Now a 16 that shrugs off a hit scores 16, then stands at 32.
- **Partners:** Lantern on the same pin (the Lantern survives a hit and keeps lighting its neighbours; this is the reason to buy it), Glass (any touch would drop it; Shield turns that touch into points), Slow (stays back and gets paid twice), Ringer, Echo.
- **Could break:** three Shields on a pin give three paid saves a life, and that fills all its slots. It recharges only when the pin falls and returns, as now. No gutter-ball pay.
- **Build:** no physics (the sim already restores the pin). Small UI: the save shows the pin's value pop.

### Rent (0 → target +35; +80 or more on Anchor or Glass)
**"While it stands, each ball that knocks pins down: +half its value."** Twice: its full value. Three times: 1½ times its value. At most two Rent pins pay a ball (replaces the +8 cap).
- **Alone:** flat +2 is nothing on a doubling board. Letting a pin stand is the half of the core tension that pays nothing today; Rent should pay for it. A Rent pin at 16 adds 8 to each ball that hits around it.
- **Partners:** Anchor (never advances, sits at 32: +16 a ball), Glass (up to 81; hit around it, never touch it), Quick growth, Tall neighbours, Slow, Shield.
- **Could break:** Glass or Tall with Rent ×3 pays 120 or more before multipliers. The two-pin cap limits it; check it in the bot. On run 20's scoring ball a 32 Rent pin adds +16 before Pennant's ×: ordinary points, not a new loop. The old Rent pin type (`fixed`, worth 1) would pay nothing under this rule; give it its own value or retire it.
- **Build:** none; the lane already draws Rent from `paid`.

### Slow (+8 → target +25)
**"Advances every 2nd ball; grows ×3 on balls it waits."** Twice: every 3rd ball. Three times: never advances, always ×3.
- **Alone:** today it trades distance for nothing on a plain pin (the 32 cap arrives before the line matters). Now waiting grows the pin faster.
- **Partners:** Glass (already +92 with Slow; now ×4 on waits, toward 81), Lantern pin (the light stays on the board longer), Rent, Runner (Slow is what makes Runner work: run 18).
- **Could break:** gutter balls count as waits, so the run 20 opening grows Slow pins faster. The 32 cap holds it down. Glass + Slow may need checking.
- **Build:** none.

### Tap → **Untouched** (+16 → target +45)
**"Left standing while 5 or more fall: that ball +1×."** Twice: 4 or more. Three times: 3 or more. At most two count a ball.
- **Alone:** "only pin left standing" almost never happens with a physics ball (88 offers, 3 bought). Untouched mirrors Spark: Spark pays you to knock a fresh pin, Untouched pays you to hit hard *around* one, which keeps growing while it pays. New name because the old one described a single-pin leave.
- **Partners:** Lantern (you already aim around your Lanterns; now that pays ×), Glass, Rent, Shield, Pegged pin (only the ball can knock it down, so it is easier to leave standing).
- **Could break:** it can never fire on a strike, so it competes with Crown and Trophy, which is healthy. A back-corner Untouched pin might fire nearly every ball; if it does, raise the count to 6.
- **Build:** none; replaces the `tap` line in `oddScore`.

### Bomb (+17 → target +35)
**"When it falls, its neighbours fall too and score twice."** More copies: wider, as now.
- **Alone:** today Bomb only cashes neighbours early, which loses their growth. Scoring them twice makes the blast a payoff. Aim at it when the pins beside it are ripe.
- **Partners:** Lantern on the same pin (grow the neighbours, then cash them in one shot), Glass (81 blasted is 162), Tall, Quick growth on the neighbours.
- **Could break:** Echo already makes neighbours score twice. Decide whether the two add (three times) or cap at twice; the bot should measure Echo + Bomb both ways. Bomb adds points to run 20's last ball like any point source, but nothing to the gutter balls.
- **Build:** a "×2" mark on blasted pins (Echo's mark can serve). The blast already lives in the sim.

### Head start (+11 → target +30; three copies about +130)
**"Starts each game and returns worth 4."** Twice: 8. Three times: 16. Price $5.
- **Alone:** worth 2 is one ball ahead; worth 4 is two. Stacking already pays best (three copies +95); this lifts the bottom.
- **Partners:** Spark (Spark pays on a fresh pin, and fresh pins are worth 1; Head start makes the fresh pin worth having), Glass (4, 12, 36, 81), Kingpin, Veteran and Furnace (start values; the higher one wins).
- **Could break:** two run 20 gutter balls turn 16 into 64 before the cap; Head start ×3 reaches 32 at the start of ball 2. Watch with Fuse.
- **Build:** none.

### Quick growth (+16 → target +35)
**"Grows ×3 a ball, up to 64."** Twice: ×4. Three times: ×5 (cap stays 64).
- **Alone:** today the 32 cap eats the gain (×3 reaches 27 by ball 3, then stops). With the Lantern change below it is also the only way past ×3.
- **Partners:** Anchor (never advances: a safe 64), Slow, Shield, Rent, Full grown. Glass (81) and Tall (128) already have higher caps; the higher cap wins.
- **Could break:** Runner + Quick stays risky (a 64 at the line costs 64), and that is the point. Fuse doubles a 32 to 64, so run 20's last ball gets bigger.
- **Build:** none; `famCap` takes 64 for a Quick pin.

## 2. Lantern and Spark

**Lantern needs a small ceiling cut, not a floor cut.** Keep the rule and the +71 single copy. Two changes:
- **"A pin lit by several Lanterns still grows one step faster."** Today two Lanterns either side of a pin give it ×4 (+101 for two). With the cap, a second Lantern spreads light to more pins instead of stacking it. More copies on one Lantern pin still reach further. This gives Quick growth the stacking role (×4, ×5) and stops Lantern from being the answer to every slot.
- **Price $6.** Bought 70% of the time, it is cheap for something that speeds up six pins.

**Spark needs no cut; it needs to be seen.** +72 in the bot, bought 23% of the time: that gap is readability, not power. It already counts at most two a ball, and run 20's gutter openings disarm it (a pin that stood a ball is spent), so a visible Spark is a plan that scores every ball.
- **UI:** a lit band while armed that dims when spent, so "first ball up" can be read from the board.
- **Watch:** Head start + Spark once Head start returns at 4.

## 3. New powers

### Full grown (multiplier route) — $5
**"Falls worth 32 or more: that ball +1×."** Twice: 16 or more. Three times: 8 or more. At most two count a ball.
- **Alone:** a multiplier that pays for the core tension: let it stand, cash it before the line. Not tied to bosses (Pennant) or a once-a-game fall (Burner).
- **Partners:** Quick growth, Lantern neighbours, Head start ×3, Glass, Anchor (32 in the back row, never near the line).
- **Could break:** run 20's two gutter balls make 32s cheaply, so the loop's last ball gets +2× more. The two-a-ball cap is what holds it; check it against the loop in the lab before release.
- **Build:** none; the pin's number already shows whether it is at 32.

### Pull back (advancing) — $4
**"Falls: standing pins next to it go back a row."**
- **Alone:** a lever on the red line. Hit it and the grown pins beside it get another ball before they can break through. Aimed like a Bomb, but it saves pins instead of cashing them.
- **Partners:** Lantern neighbours, Glass, Quick growth at 64, Rent, Full grown (more balls to reach 32).
- **Could break:** a pin pulled back every ball could sit near the cap forever. But the Pull back pin itself falls each time and returns elsewhere, so it can't do this every ball. A gutter ball moves nothing.
- **Build:** no physics. The `advance` function moves pins back, using the existing "stop if blocked" rule. A short slide animation is new UI.

### Whole row (combo enabler) — $4
**"Its next-to rules reach its whole row."**
- **Alone:** almost nothing, and the line says so. A rule-bender like Balatro's Four Fingers: every "next to" rule on this pin (Lantern, Bomb, Ringer, Echo, Gutter, Huddle) reaches across its row.
- **Partners:** Lantern (lights a whole row), Bomb (clears a row and scores it twice), Echo, Ringer, Crowd.
- **Could break:** Lantern + Whole row brings back a version of Lantern's breadth. With the one-step cap it still can't stack. Gutter pin + Whole row pays on a gutter ball and feeds the loop. Either leave Gutter out of this power or accept that pairing as rare and sought-after.
- **Build:** new UI, a faint line along the row when the pin is picked. Bomb reaching a row needs a change in the sim's blast, not in the throw.

## 4. Target table (for the bot check)

| Power | Role | Price | Bot now | Target, one copy | Target with best partner |
|---|---|---|---|---|---|
| Lantern | growth, breadth | $5 → **$6** | +71 | +65 to +70 | +150 (three, spread) |
| Spark | multiplier, knock fresh | $5 | +72 | +70 | +100 (Crown, Head start) |
| Untouched (Tap) | multiplier, leave standing | $6 → **$5** | +16 | +45 | +90 (Lantern) |
| Full grown | multiplier, from growth | **$5** | new | +40 | +90 (Quick, Head start) |
| Shield | paid save | $4 | −36 | +40 | +80 (Lantern, Glass) |
| Rent | pays while standing | $3 → **$4** | 0 | +35 | +80 (Anchor, Glass) |
| Quick growth | growth, height | $4 | +16 | +35 | +70 (Anchor, Glass) |
| Bomb | cash-out | $5 | +17 | +35 | +80 (Lantern pin) |
| Head start | start value | $4 → **$5** | +11 | +30 | +130 (three on one pin) |
| Slow | distance | $3 | +8 | +25 | +110 (Glass) |
| Pull back | line control | **$4** | new | +20 | +60 (Lantern neighbours) |
| Whole row | rule-bender | **$4** | new | +5 | +60 (Lantern, Bomb) |
| Fare | money | $3 | $ | unchanged | — |

Multipliers sit near the top, growth in the middle, enablers low alone by design. If any one copy lands above +75, cut that power's number, not Lantern's. The bot can't judge Pull back's aim or Whole row's builds; those want a lab with a Results log.

## 5. Top five changes, ranked

1. **Shield → a paid save** ("stands through one hit, and scores its value anyway"). It fixes the only power that costs points and gives Lantern a defence.
2. **Tap → Untouched** ("left standing while 5 or more fall: +1×"). A second everyday multiplier that, like Spark, never pays on a gutter ball.
3. **Rent pays half the pin's value while it stands.** It pays for the half of the core tension that pays nothing today, and makes Anchor and Glass build-arounds.
4. **Lantern: no stacked light, $6; Quick growth up to 64.** One change trims the top, the other gives Quick the job of going higher.
5. **Full grown** ("falls worth 32 or more: +1×"). A non-Pennant multiplier that pays for growth. Lab-check it against the run 20 loop first.

Head start at 4/8/16, Bomb scoring twice, the faster-growing Slow and the Spark band are cheap number or UI changes; ship them alongside. Pull back and Whole row are second-wave pieces.
