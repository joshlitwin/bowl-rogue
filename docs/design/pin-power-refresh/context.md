# Pin and power refresh: brief for the research and ideation agents (4 December)

Read this first. It is everything you need about the game; the code is there if you need a detail.

## The game in one paragraph
Temperance Lanes is a bowling roguelike (single-file HTML, `labs/advancing-ten-pin/index.html`, physics between `//SIM-START` and `//SIM-END`). You throw a ball with real physics at a board of ten pins. **The board never resets inside a game**: after each ball, pins left standing **advance** one row toward you and **double** in value (1, 2, 4, 8, 16, 32 cap); pins that fell come back worth 1 at the back. A pin that would advance past the red line (5 rows) **breaks through**: it costs its value and comes back at the back. A strike (every pin down) is ×2. A game is up to ten balls and ends when the target is reached. A run is 6 levels × 3 games (small, big, boss) or 18 games with six bosses. Between games is a shop: pins (replace one of your ten pins with a typed pin), powers (each pin has 3 slots; a power goes in a slot), balls (change the hit), gear (rules). Levelling: buying a pin type you already have levels it up (L2, L3). Shop pin offers roll a tier: common 60%, uncommon 30%, rare 10%.

The core tension: **let pins stand to grow them (×2 each ball) versus knock them down before they break through.** Score of a ball = (value of the pins knocked down + bonus points) × multiplier.

## Rules from the designer (Josh) that every idea must respect
- Balatro lineage: many pieces that combine into wild, sometimes game-breaking builds. Each piece should be worth taking on its own OR be an obvious build-around.
- Minimal text. Show, don't tell. A pin's rule must fit one short line on a phone and be readable from the board.
- Don't change the throw's feel (aiming, needle timing, ball speed).
- Use "advance", never "step", for pins moving toward the bowler.
- No cute art, no effect clutter.
- Descriptive names only.

## Pin types now (rare 10%, uncommon 30%, common 60% of offers)
Common: Runner ($6, advances two rows a ball, grows ×4 to 32), Huddle ($4, knocked-down pins return in a tight group around it), Crowd ($7, +1 per other standing pin, up to +6, when a ball knocks pins down; one Crowd pays a ball), Twin ($4, comes back worth half the best pin that fell with it, up to 16), Ringer ($4, when it falls, standing neighbours score their value too and stay up), Veteran ($5, +1 to its return value each time it falls, up to 6 for the run), Burner ($4, first fall each game: that ball ×2, then it's out for the game).
Uncommon: Anchor ($5, never advances, doubles to 32), Glass ($6, grows ×3 to 81, falls if any pin touches it), Crown ($7, a strike is ×3 if it stood on the front two rows; two Crowns ×4), Pegged pin ($5, only the ball knocks it down; pins bounce off it), Mirror ($7, has your 1 pin's powers as well as its own), Echo ($6, when it falls, neighbours that fell on the same ball score twice), Sleeper ($6, knock down every pin but this one: counts as a strike), Tall ($6, neighbours can grow past 32, up to 128), Trophy ($6, +1 per strike this run, scores that on top when it falls, up to +6), Grudge ($5, +1 per pin that broke through this run, scores that on top when it falls, up to +8), Fuse ($6, crossing the red line costs nothing and doubles every standing pin), Gutter ($5, on a gutter ball, standing neighbours score half their value).
Rare: Kingpin ($8, knock down only this pin: also score the standing pins' value, up to +40), Encore ($9, knock it down on ball 8–10: every pin that fell scores twice), Runaway ($8, crossing the red line scores its value instead of costing it), Pennant ($9, first fall each game: +1× per boss beaten this run), Furnace ($8, each power you sell adds 2 to its start/return value, up to 6).
Done 4 December (in the game now): tier moves Burner and Veteran to uncommon, Trophy to common, Kingpin and Encore to uncommon, Crowd to $5. Levelled ×: Echo, Ringer, Gutter at L3 also give +1× on a ball where they pay. (Josh turned down Harmony, a rule giving +1× when two score-twice kinds pay together, as hard to explain, and an Echo chamber pin as too like Echo.)

## Powers now (3 slots per pin; same power stacks)
Quick growth $4 (this pin grows one step faster: ×3, ×4, ×5), Head start $4 (starts each game and returns worth 2, 4, 8), Spark $5 (knocked down on its first ball up: that ball ×2, strike ×3; re-arms each time the pin returns; at most two Sparks count a ball), Lantern $5 (while it stands, neighbours grow one step faster; more copies reach further), Slow $3 (advances every 2nd / 3rd ball / never; still grows), Shield $4 (stands through one ball that would knock it down), Bomb $5 (when it falls, neighbours fall too; more copies, wider), Rent $3 (+2 points a ball that knocks pins down while it stands; all Rent capped at +8), Fare $3 (knocked down from the front row: +$1, up to $3 a game), Tap $6 lab (only pin left standing: that ball ×3).

## The evidence
- Bot values (`docs/design/tiers-and-powers/README.md`): points one copy adds to a level-1 game where a plain rack scores ~170: Lantern +71, Spark +72, Bomb +17, Quick +16, Tap +16, Head start +11, Slow +8, Rent 0, Shield −36. Three Lanterns on three pins +157. Glass with Head start + Quick + Lantern +217 (best set). Runner + Quick −19.
- Josh's buying since 26 Nov (offered → bought): Lantern 44→31, Quick 43→25, Head start 49→24, Slow 44→12, Fare 46→12, Spark 42→8, Bomb 45→6, Rent 40→4, Shield 39→2, Tap 88→3. Pins: Pegged 54→1, Crowd 39→1, Mirror 8→1, Huddle 43→10 (mostly early runs), Sleeper 2→0, Gutter 5→0.
- **Josh's verdict (4 Dec): "rethink the useless pins: Sleeper, Pegged, Huddle and Mirror. Even Gutter is mid and I never found it paid off enough. Powers too, they shouldn't be THIS lopsided."** Some may be fine in the right combination; some are so situational or marginal he never takes them.
- **Run 20 (4 Dec, 12,749, best ever)** won games 7–18 the same way every game: ball 1 a deliberate gutter (whole board doubles, nothing scores), ball 2 another gutter so a Fuse crosses the line (doubling the board again), ball 3 one hit with Pennant +4 to +6× and Burner ×2: 1,002 to 1,818 a ball. Three balls a game. Gutter balls are free except under the Gutter fine boss. Run 18 won without any multiplier, by hairline margins. Run 14 won on Pennant. Run 11 was a wall of Anchors + Kingpin.

## What to produce
Answer in markdown to the file path you're given. No preamble. Be concrete: name, tier, price, one-line rule as it would appear in the game, why it's worth it alone, what it combines with, what could break. Flag anything that needs new physics or new UI.
