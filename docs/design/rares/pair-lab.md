# Pair lab: built (10 December 2026)

The lab from `fusing.md` ("Pins only, with pairing"), which Josh said Yes to on 10 December. Page: `labs/pair-pins/index.html`, a copy of the game taken on 10 December before that day's changes to it. Nothing in the game file changed.

## What it is
- **Powers are pins.** Ten of the eleven powers are pins (Lantern, Quick growth, Head start, Slow, Spark, Fare, Bomb, Shield, Rent, Pull back). Untouched is gone. Each power's stacking line is its pin's level table: a Lantern pin at L2 is what two Lanterns on one pin were. Each costs what its power cost. Rent drops the old Rent pin's "never grows". Crowd and Savings pins are not sold.
- **Shop:** five pins on the counter top: three pin types drawn by tier as in the game, then two former powers. There is no power dish; the balls and gear sit centred on the counter front. Reroll and Undo work as in the game.
- **Drop a shop pin on a rack pin.** The top bar shows what the drop does:

  | Dropped on | Readout | What happens |
  |---|---|---|
  | A plain pin | Buy | It becomes that pin |
  | A pin holding that rule (alone or half of a pair) | Level up (gold ring) | That half goes up a level, to 3 |
  | That half already at L3 | Already top level | Refused |
  | A one-rule pin of another type | Pair (teal ring) | It holds both; the old rule stays the head rule, at its level; the new half starts at L1 |
  | A pair of two other types | Replace pair | Both rules go; it becomes the new pin |

  The cost is the dropped pin's price. While a pin is held, faint rings show where it can go: gold for Level up, teal for Pair, none under a pin it can't take. The ghost on the target shows the pin it would become.
- **Clash rules** (`ptItem`, `gxOf`): "never advances" wins (Anchor, or a Slow half at L3); otherwise both apply (Runner + Slow advances two rows every second frame). Growth is the higher half's, with each half's level counted (Runner L1 is 4, Glass L3 is 5); Quick and Lantern add on top. The value limit is the higher half's (Glass 81, Quick 64, Tall's 128 for its neighbours). The pin falls as easily as the more fragile half, so a Glass pair still falls when any pin touches it.
- **Pair looks**, a switch: **Split body** (head and neck in the first rule's material, belly in the second's) and **Body and band** (the first rule's material with a wide belly band of the second). It's under Your rack → **Pair look**, or `?look=band`, and stays set on the device. The ten former powers got materials of their own: paper lantern, spring-green chevrons, flag-blue gloss, teal check, orange with sparks, pink with coins, black iron with rivets, polished steel, lavender pinstripe and tan rope. Glass has a clear material when it's half of a pair.
- **Level pips.** On the counter, a pair shows two groups of pips under the pin, the head rule's on the left (a one-rule pin shows pips from L2, as in the game). A pair's card, in the shop and on the lane, has two lines, each with the rule's material swatch, its level pips and its rule at that level. The lane itself shows no level pips, as in the game.
- **Sell on the card.** A rack pin with rules has Sell +$N on its card. N is half of what its rules cost, each level counted. The pin becomes plain. Rules can't be split apart.
- **Run:** four bosses (12 games), no length question; `?len=6` for longer. No records and nothing on the shop track: every piece is open.
- **Kits:** `?kit=cluster` (Huddle + Bomb on the 5 pin), `?kit=crossing` (Runner + Fuse on the 1 pin) and `?kit=gutterfarm` (Gutter + Lantern on the 5 pin). The rest of the rack is plain, with no gear and the house ball. A kit run has its own save.
- **`?rackpair=on`:** drag one rack pin onto another for $3 (both one-rule pins of different types). The dragged pin's rule becomes the target's second half, and its spot becomes a plain pin.
- **Storage:** every key the page keeps is `advten-pair-…`. That's the run (`advten-pair-save`), a kit run (`advten-pair-kit-save`), the log, progress, tips, sound and the look. A small wrapper (`LSX`) maps `advten-x` to `advten-pair-x`. The game's `advten-save`, `advten-progress` and `advten-log` are never read or written. The game's one-time Pieces Lab move was taken out of this copy.
- **Results log** (Copy button as in the game). The heading line names the lab and the pair look. New columns at the end:
  - `rules_fired`: each rule that paid on the ball, what it paid, and the rules of the pin it came from, e.g. `Bomb +3 [Huddle+Bomb] ; Huddle +1 Mult [Huddle+Bomb]`.
  - `card_taps`: lane pin cards opened before that ball.

  Shop lines read `paired Huddle+Bomb $5 at 5`, `levelled Bomb half to L2 $5 at 5`, `replaced pair Huddle+Bomb with Runner $6 at 5` and `sold Runner+Fuse +$6 at 1`. The shop's summary line counts card taps (`shop: 3 card taps, 1 drag back`). After the balls comes a **Pairs by run** table: the pairs each run held at its last ball, each pair's points, Mult and times fired over the run, the best pair by points, lane card taps and the kit.

## What I simplified, and why
- **Five pins on the counter top.** The spec put more pin offers where the power dish was, but a pin is too tall for the dish row. Two of the five are always former powers, so cheap pins come up every shop.
- **Two counting pins don't pair.** These are Veteran, Trophy, Grudge, Fading and Furnace. They keep one count on the pin, and a pair has room for only one. The readout says "These two don't pair". Any other two pair freely.
- **Furnace counts pins sold**, since no powers are sold here.
- **No prize counter after a boss.** It hands out powers, and leaving it out keeps a four-boss run to one sitting.
- **First-time tips are off unless `?tips=on`.** They teach the power dish.
- **Rules fired** names the pin the scoring code credits where it names one. Otherwise it names the pin holding that rule (one that fell first). Rules that pay nothing on a ball aren't listed: Lantern, Quick growth, Head start, Slow, Runner, Anchor, Glass, Tall, Mirror, Twin and Veteran. Their effect shows only in later values. Fuse and Pull back are listed without a number.
- **The Pair look switch replaces the Lab pieces sheet.** The game's lab-piece switches aren't in this copy.
- **Rack pairing is URL-only** (`?rackpair=on`), with no switch.

## Bot sweep (`tools/pair-bot.js`)
Method: the patient policy of `tools/power-value-bot.js` (24 lines a ball, 60 ms timing spread), seeded so every build sees the same lines. One process at a time.

**Value, game 1** (`node tools/pair-bot.js value 12 24`): 12 games, every ball played. The pair (both halves L1) on the 5 pin, against each half alone and a plain rack (155). "Extra" is pair − (A + B − plain). With 12 games, extras within about ±30 are noise.

| Pair | Pair | A alone | B alone | Extra |
|---|---|---|---|---|
| Runner + Fuse (Crossing engine) | +90 | +8 | +2 | **+80** |
| Quick growth + Head start | +133 | +25 | +47 | **+62** |
| Lantern + Quick growth | +147 | +73 | +25 | +49 |
| Target + Spark | +94 | +2 | +60 | +32 |
| Glass + Shield (Safety glass) | +99 | +27 | +42 | +30 |
| Glass + Head start | +104 | +27 | +47 | +31 |
| Sleeper + Shield | +124 | +66 | +42 | +16 |
| Anchor + Rent | +69 | +19 | +37 | +14 |
| Huddle + Bomb (Cluster bomb) | +105 | +62 | +31 | +13 |
| Echo + Bomb | +73 | +30 | +31 | +12 |
| Encore + Bomb | +88 | +47 | +31 | +11 |
| Glass + Quick growth | +62 | +27 | +25 | +10 |
| Tall + Lantern | +84 | 0 | +73 | +10 |
| Runaway + Mirror | +7 | +1 | +5 | 0 |
| Fuse + Head start | +49 | +2 | +47 | 0 |
| Tall + Head start | +47 | 0 | +47 | 0 |
| Crown + Spark | +64 | +9 | +60 | −5 |
| King + Pull back | +43 | +15 | +42 | −14 |
| Bumper + Shield | +103 | +75 | +42 | −14 |
| Echo + Ringer | +26 | +30 | +13 | −17 |
| Ringer + Lantern | +67 | +13 | +73 | −19 |
| Runner + Head start | +24 | +8 | +47 | −30 |
| Huddle + Landslide | +121 | +62 | +98 | −39 |
| Gutter + Lantern (Gutter farm) | −16 | −39 | +73 | −51 |

**Late games, the solved-loop check** (`node tools/pair-bot.js late 6 24`, `APART=1` for the comparison): games 10 and 11 (targets 340 and 425), no boss, no condition, 6 seeds each, the game ending at the target. A pair is flagged when more than half of its 12 late games are won in three balls or fewer. A plain rack won 0 of 12 in both builds.
- **The usual build** has the pair at L3/L3 on the 5 pin and at L1/L1 on the 2 and 3 pins (about $55 of pins). "Apart" is the same rules and levels on six separate pins. **No pair is a solved loop here.** Fastest: Glass + Shield (12/12, median 4 balls, none in three or fewer; apart 10/12 in 7). Then Glass + Head start (12/12 in 6; apart 5/12) and Anchor + Rent (12/12 in 8; apart 5/12). Runner + Fuse won 2/12, so its game-1 value doesn't carry to late games.
- **A rich build** (`STRONG=1`) has all three pairs at L3/L3, about 18 buys, possible by game 10 in a good run. Two pairs are flagged:
  - **Glass + Head start: 11 of 12 won in three balls or fewer, median 2.** Apart: median 5, none in three or fewer.
  - **Quick growth + Head start: 10 of 12, median 3.** Apart: median 5, none.
  - Close but not flagged: Head start + Lantern (1 of 12 in three or fewer, median 5) and Ringer + Lantern (median 5; 2 of 12 apart).
  - Everything else had medians of 6 to 10: Glass + Shield, Huddle + Bomb, Huddle + Landslide, Echo + Ringer, Echo + Bomb, Anchor + Rent, Sleeper + Shield, Bumper + Shield, Runner + Fuse, Glass + Quick growth, Tall + Lantern, Lantern + Quick growth, Fuse + Head start, Runner + Head start, Encore + Bomb, Crown + Spark, Target + Spark, Gutter + Lantern, King + Pull back, Anchor + Head start, Quick growth + Slow, and Runaway + Mirror (0/12).
- **Why Head start pairs loop:** a pin that comes back worth 16, on a pin whose own growth is 5 (Glass L3, or Quick growth L3 on a plain pin), is at 64 to 81 one frame later. With three of them, every harvest is a game. Apart, the 16 grows only ×2 and the fast growers come back worth 1. Possible limits, not built (Josh's call):
  - A Head start half comes back worth 4/8/16 but its pin grows no faster than ×2 in its first frame back.
  - Head start doesn't pair with Glass or Quick growth.
  - Head start L3 comes back worth 8, not 16.
- **What the bot can't judge:** it doesn't aim for gutters, so Gutter + Lantern's −51 says nothing about the gutter farm. It counts no money (Fare, Rent's cash), and Runaway + Mirror needs a plan it doesn't have. It isn't Josh: shop rhythm, memory and the feel of a pair need his play.

## Tests and screenshots
- `node tools/pair-lab-test.js`: 55 checks, all passing. They cover:
  - its own keys, with the game's save, progress and log untouched;
  - the five-pin shop, and every drop verb, Undo included;
  - each half levelling on its own;
  - the clash rules and pairs scoring through the same rules (Huddle, Bomb, Echo, Shield, Fuse, Gutter, Lantern);
  - a pair surviving a reload, and the three kits with their own save;
  - `?rackpair=on`, Sell, the look switch and the lane card;
  - log columns, the pairs table and card taps;
  - a whole twelve-game run through the win card and every shop, with no page errors.
- `node tools/pair-lab-shots.js`: 20 shots at 390x700 and 360x600 in `/tmp/pair-lab/shots/`. They show the shop in both looks, three drags (Pair, Replace pair and Level up readouts), a pair's card with Sell, the lane with pairs, two lane cards and the look switch. None scrolls, and no card leaves the screen; I looked at them.
- Not covered: real touch input (the drags are mouse events in headless Chrome) and sound.

## For the labs page and README (the lead adds these)
Labs page link: `<a href="pair-pins/"><strong>Pair lab</strong><span>Powers are pins; drop one on another to pair them</span></a>`, with offshoots `pair-pins/?kit=cluster` (Cluster bomb), `pair-pins/?kit=crossing` (Crossing engine), `pair-pins/?kit=gutterfarm` (Gutter farm).

README row:

| `labs/pair-pins/` | **Pair lab** (10 December): the game with ten powers as pins (each power's stacking line its level table; Untouched, Crowd and Savings out) and pairing: drop a shop pin on one of your pins of another type to pair them (teal ring, the dropped pin's price, two rules at most, each half levels to L3; a drop on a pair replaces it). Two pair looks on a switch (Split body, Body and band); four bosses; kits `?kit=cluster`, `crossing`, `gutterfarm`; `?rackpair=on`; its own save (`advten-pair-save`). Results log adds rules fired per ball by pair and card taps. Notes: `docs/design/rares/pair-lab.md` |

## Win card looks (10 December, evening)
Josh, playing the Pair lab: "the end of a game page is a bit ugly". The win card now has two new looks, picked with `?win=` and remembered (`advten-pair-winlook`):
- `?win=ticket` (default here): one printed slip on the alley's paper colour, torn edge at the bottom. The score and target, the game's frames as a row of boxes (each ball's mark; frames not needed show a coin when they paid), one dotted line per payout, a double rule and Paid. Under it one Next line and the boss as a single bar (tap for its rule).
- `?win=open`: no boxes. The score centred and large, the same frames row, the pay as one gold +$N with a one-line breakdown under it.
- `?win=boxes`: the old card.
Same timeline as before (score counts up, coins pop into the frame boxes, lines step in, the cash chip counts). Checked at 390x700 and 360x600, no scrolling. When Josh picks one it moves into the game.

## Josh, first play (10 December, 19:29)
"I'm liking this so far. Much simpler to understand." Still needs visual and feel polish.
Backlog for the visual pass: the pins for sale should sit closer to the pins on the rack below (the counter's pins are far from the lane's, with the ball and gear row between them).

## Josh's first log (10 December, 19:32): one run, lost game 9 by 4
Balls used per game (target): 3 (60), 2 (75), 5 (90, Flat rate), 3 (100), 4 (125), 7 (150, Sweep bar), 4 (190), 7 (240), 10 (285, Short line: 281, lost).
- Much tighter than his 9 December runs (late games in 2-5 balls). The Pair lab carries the 10 December targets and first-miss growth, has no prize counter, and its Mult stayed low: ×6 on first-ball strikes, ×1-3 on most late balls.
- Pairs owned: Bomb+Lantern (Bomb to L3, Lantern L2), Huddle+Fading, Fuse+Target. Bomb+Lantern was best: 77 points over 24 balls. Huddle+Fading: +9 Mult over 9 balls; Fading wore out twice (six falls), once inside the pair. Fuse+Target: +3 Mult. No pair changed how he played; each was a small add.
- Game 8: two gutters then a strike for 152 under Strike night. Only the first gutter grew the board (10 to 28), as built.
- Log fix: when Fading wore out on a ball, rules_fired read "Fading +1 Mult [?]"; it now names the pin as it was (e.g. [Huddle+Fading]).

## Josh's second log and notes (10 December, 20:35)
Run 3, the Cluster bomb kit (Huddle + Bomb from the start): all 12 games won. Balls per game: 1, 1, 1, 1, 1, 3, 2, 2, 2, 4, 3, 5. Huddle + Bomb paid 97 points and 33 Mult over 37 balls; a Head start + Veteran pin sat at 16 from game 10. A kit that starts with a levelled engine is well ahead of the targets until level 4.
His notes, and what was done:
- **Win card:** keep the old layout, but the flat colour blocks are ugly. Now dressed in both the lab and the game: a framed panel with grain, the score on a dark scoreboard glass, the meter in pixel segments, the pay lines one recessed tray with dotted rules, Paid a dark plaque with a gold rim, Next a paper ticket with clipped corners, the boss a dark badge with a hazard edge. `?win=flat` shows the old card; the lab's default is the dressed one (`?win=boxes`), Score ticket and Open stay on `?win=ticket` / `?win=open`.
- **Dragging didn't say pair or replace, and a level up only showed after the drop:** while a shop pin is held, each rack pin it would change wears a chip (gold ↑L2, teal +, orange ⇄ for replacing a pair; a plain pin none), the one under the finger grows, and the shop card shows the result (the levelled rule with old → new, the pair's two rules, or the new pin and the pair it replaces).
- **Fading wearing out made the score card look odd:** "now plain" notes stay in the log but no longer show on the score card (lab and game).
- **Levelling a Fading didn't refresh its falls:** levelling a Fading (or a Fading half) starts its six falls again (lab and game); the level-up card says so.
- **League champions:** the last ball's score card sat on top of it; it is cleared when the card opens (lab and game).

## Josh, 10 December, 21:39: the prize counter in a pins-only game
"If we go to only pins (no powers) then the vending machine claw game should only have pins in it." The Pair lab has no prize counter yet (it was left out to keep a run to one sitting). When pins-only moves into the game, or the lab gets a prize counter, its cases hold pins only: no balls or gear in the claw.
