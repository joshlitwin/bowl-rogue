# Mara (economy min-maxer): 11 December
Two Tutorial runs (lost game 2, then game 1); two `newrun all` runs (lost game 1; then won games 1-4, lost game 5 at 91/125). Notes, shots, logs and scripts (econ.js, copies.js, pathtest.js, jar.py) were in /tmp/grownplay/Mara/ (not kept). Tags: [play], [code], [bot] (bot or jsdom script), [reasoned]. Line numbers are labs/grown-pins/index.html as of 11 December, night.

## Economy
- **Income is flat once a build works.** Level 1 paid $9 + $10 + $10 = $29 [play], matching economy.md. Bot (6 seeds, levels 1-4): orchard wins in a median 4-5 balls, big pin 4-8. The frames-left pay caps at $4 (a 6-ball win earns it), so from level 2 any working build gets the same ~$31 a level. Overkill earns nothing (+6, +12, +15 tags). The only money decision after level 1 is to win at all.
- **Prices** [bot]: commons avg $4.1 ($3-6), uncommons $6.0, rares $8.0; gear $5-10. First shop opens with $8-9: in run 4, Headliner ($9, all her money) vs one or two pins: "a real decision, and a good one".
- **Rerolls buy little beyond commons.** $2, +$1 each, resets per shop (`rerollAt`, L5555). With the all-random counter, a given type shows on 19% of rolls if common, 6.6% uncommon, 3.5% rare (6,000 rolls). Three rolls ($9) find a second copy of an owned uncommon 19% of the time (rare 10%). She rerolled once.
- **One gear a level** [code, play]: stayed both shops, "Sold out" once bought; planning-friendly (bought pins first, Deep net a shop later). But a 4-boss run sees only 4 draws from 15: each piece (Tip jar, Punch card included) turns up in 23-26% of runs and is the level-1 piece in ~7% (3,000 simulated runs). Nothing tells the player the cabinet holds its piece for the level, or that an unbought piece goes after the boss.
- **Tip jar ($6)** pays +$1 per $5 held, up to $4, after each win but the last (counts cash carried out of the shop, L3907). Holding a $20 floor [reasoned, modelled on the page's pay]: bought before game 2 pays $34 over the run (net +$28); game 4 $28 (+$22); game 5 $22 (+$16); game 7 $16 (+$10); game 10 $4 (−$2). Early, ~30% more than the ~$112 a run earns without jar or claw. Costs: two shops of not spending while the floor builds; ~$34 left for the last shop. A fair interest-style trade, not a loop.
- **Punch card ($5)**: saves at most $2 a shop (~$20 if bought in level 1, ≤$10 from level 3); really buys five more pins to look at, which with the odds above rarely finds a level-up.
- **The prize counter is worth about twice economy.md's estimate.** `rollPrizes` (L3700) always shows a rare and an L2, weights by cost^1.6, rares ×2. The best prize averages $14.9 of shop value (5,000 rolls). Her first claw: Furnace, Messenger L2, Doubles; the Messenger alone worth $16. Three claws ≈ $45, ~40% of a run's cash (economy.md §5 assumed $6-9 a claw, 20%).
- **Which buys paid** [play]: Headliner +20, +17, +27, +16 in games 2-5 (16-26% of each game's score), the best $9 she spent (+1 on a fresh rack). Bomb 6-14 a game. Deep net cancelled three crossings in game 5. Fare ($3) earned $0 in three games (knocked early, came back on the back row). Claw's Messenger L2 never fired in two games.
- **Meaningless or too tight?** Not meaningless in a 4-boss run (ten spots at L3 or paired cost well over $300 vs ~$112 + ~$45). Tight in level 1, a good tension, but losing game 1 means no money: a plain rack lost game 1 in two of her four runs.

## Clarity
1. **Wide aims gutter on a line that seems to pass through the pin**: decided three of her four runs. 9 gutters, all but one at |aim| ≥ 53 with drift 0. [bot, pathtest.js] Dragging the ring sets the bend to −aim; at aim +67 the line crosses the red-line pin's column (col 2, x=249) at lane y=230, a full row behind the pin at y=290; closest approach 33.5 > ball + pin radii (30). The ring sits at G.EY=230 (the row behind the red line) but on screen overlaps the red-line pins (191, 198, 294). Not a physics bug: the roll follows the drawn path; how the line and ring are drawn misleads.
2. In the Tutorial, "Each pin you knock down scores the number over it" came back every ball (007, 015, 024, 032, 040, 047, 079) because she missed its Next: the box closes itself and the step stays unmarked.
3. Deep net's "Replaces Catch net": Catch net is retired, never offered (375).
4. Nothing says the gear stays the whole level or that Reroll leaves it (065).

## Bugs
- With `?win=ticket` or `?win=open`, the win card's itemised rows leave out the Tip jar (L3635) but Paid includes it (L3603): rows won't add up. Not tried in play.
- Comment at L4639 still says "Reroll redraws both".
- The Tutorial nag in clarity 2.

## Top five
1. Make wide aims honest: put the aim ring at the red-line row's depth, draw the ball's width along the line, or stop the bend following −aim at wide aims.
2. Let economy gear be found: two gear in the level-1 cabinet (pick one), or one gear redraw a level at a flat $4.
3. Re-baseline the claw (~$15 a boss): keep it as the payday and re-check level 3-4 targets with it in, or drop the guaranteed rare.
4. Give speed a reason after level 1: raise the frames-left cap by level ($4, $5, $6, $7); check against economy.md's snowball guard.
5. Make levelling non-commons reachable: bring back `?owned=on` from level 2, or show one owned type on a shop's second reroll.
