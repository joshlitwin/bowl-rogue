# Tour lines: plain-language audit (8 December 2026)

Josh (8 December, 21:00): "I also want to audit the tutorial for stiff or jargony language that's clearly AI coded and hard to parse. Even things like 'Every +Mult adds on: that frame made Mult N.' seem a bit odd to me."

Every line a new player reads in the tour and the first run, in the order they meet it: the coach lines (`COACHV`, the `say:` strings in `COACH`, `goalLine`, `freshLine`, `strikeLine`, `cardLine`, `dupeLine`), the first-time lane tips (`moment(...)`), `strikeTip`, How a ball scores, the score card, the win card, Run over, the shop's drag readouts, and the cards of the starter pins and powers (Runner, Anchor, Crown; Quick growth, Head start, Spark, Rent, Slow). Text taken from `labs/advancing-ten-pin/index.html` at `bf71ae6`. Nothing in the game was changed.

Pick in the lab: `labs/tour-lines/` (one line at a time, Today / Plain / Spoken / None, rewrite; Copy the Results log and paste it back). Ids are the game's own keys where it has one (`COACHV` keys, `COACH` step ids), so a pick maps straight to the code.

## How to read it

- **change**: stiff, packed or misread by a new player. **minor**: readable, could be smoother. **fine**: leave it.
- **Plain rewrite**: closest to today, just de-stiffened. **Spoken rewrite**: how a friend at the alley would say it; may restructure.
- Capital placeholders (T, B, N, G, NAME, PARTS, LEVELS, NUM) are filled in by the game, as today. The lab shows them with sample numbers.
- Rewrites run longer than today only where today leaves something out: a readout verb with no object ("Fit", "Place"), "double" with no "in value", "Growth 4" with no words, a fragment ("+3 instead: Mult 4").
- Kept: Mult (Josh's Balatro word), "advance" for pins, "frame" for a turn, no explaining misses, no cute tone.

## Count

90 lines audited: **47 change**, 14 minor, 29 fine. The lab asks about the 61 that aren't fine.

## Five worst

1. `tip-mult`: "Every +Mult adds on: that frame made Mult N." → "Mult bonuses stack. Last frame you had Mult N."
2. `strikeX`: "That X is a strike: every pin down. Mult +1: it scored double its points." → "That X is a strike. Every pin went down, so it scored double."
3. `cardS`: "A ball scores its points times its Mult. Mult starts at 1; a strike: +1, or +3 on frame 1." → "Each ball scores points times Mult. Mult starts at 1. Strikes add 1, or 3 on frame 1."
4. `pin-crown`: "On a strike, if it stood on the red-line row or the one behind it: +1 Mult." → "Strike while this pin is in the two rows nearest the red line for +1 Mult."
5. `harvest`: "Pins that stood pay more. Knock the big ones down before they reach the red line." → "Missed pins grow. Take out the big ones before they hit the red line."

## The patterns

1. **Colon chains.** "Mult +1: it scored double its points." "Every +Mult adds on: that frame made Mult N." Two clauses glued by a colon, often twice in one line. Fix: a full stop and a "so".
2. **Label-colon rule-speak.** "Twice on a pin: Growth +2." "A power on two pins: only one counts each frame." It reads like a rules table, not a person. Fix: a verb up front ("Put it on twice for +2").
3. **Notation in prose.** "a strike: +1, or +3 on frame 1", "+half its value", "Growth 4, up to 32". Fix: say the number as a number ("adds 1", "half its value", "4 times as much").
4. **"+Mult" as a noun.** "Each +Mult pops on the lane." Fix: "Mult bonuses" (Spoken) or keep "+Mult" with a plain verb (Plain).
5. **"Each frame it stands."** Rule-speak for "each frame you miss it". It also hides who acts: you miss it.
6. **"Its" puzzles.** "keeps its powers" (whose?), "its value comes off" (now or after it doubles?), "its ball". Fix: name the thing ("that pin's powers", "the number on it").
7. **One-word readouts.** "Fit", "Place", "Full", "Top level" name a state or a verb with no object. Fix: add the object ("Add power", "Pin full") or say "Buy".
8. **Bowling words that mean something else.** "Open play", "Pro shop", "Ball" (where the game says frame), "Stopped by" for a plain game.

## Game 1, before the first ball

**`gamename`** · Game-start card; also win card, shop button, Run over · **change**
- Today: "Open play · reach T"
- What's wrong: Bowlers read "Open play" as bowling outside league and "open" as a frame with no mark; "League game" and "Match play" say nothing to anyone else about how the games differ (round 5: Lena, Gord, Ruth, Omar; round 6: Ron).
- Plain rewrite: "Small game · reach T"
- Spoken rewrite: "Game N · reach T"
- Note: Plain is already in the game as `?names=small-big-boss` (Small game, Big game, Boss game). Spoken numbers the games in the run; a boss game keeps its boss's name, as today.

**`goal`** · Coach, ball 1 · **change**
- Today: "Reach T within B frames to win. / A strike (every pin down) on frame 1 scores N times its points."
- What's wrong: "Within" is form language; the bracket breaks the sentence; "its points": a strike has no points, the ball does.
- Plain rewrite: "Score T in B frames to win. / A strike (every pin down) on frame 1 scores N times the points."
- Spoken rewrite: "Score T in B frames to win. / Knock every pin down on your first frame for N times the points."

**`aim`** · Coach, ball 1 · fine: "Drag the ring sideways to aim." Rated 1 by everyone.

**`ready`** · Coach, ball 1 · fine: "Tap READY."

**`needle`** · Coach, ball 1 · fine: "Tap THROW while the needle is in the green."

**`card-labels`** · Score card after each ball · fine: "+N · points × Mult · Frame F · P pins" The labels are single words on the numbers they name; every recap frame tapped added up (round 5).

## Game 1, balls 2 and 3

**`advance`** · Coach, ball 2 · **change**
- Today: "Pins left standing advance a row and double."
- What's wrong: "Double" reads as two pins, not a bigger number. Rated 2 by all five in round 5.
- Plain rewrite: "Pins left standing advance a row and double in value."
- Spoken rewrite: "Missed pins advance a row, and their numbers double."

**`tip-advance`** · Lane tip, players who skip the tour · **change**
- Today: "Standing pins advance and double."
- What's wrong: "Double" reads as two pins, not a bigger number.
- Plain rewrite: "Standing pins advance and double in value."
- Spoken rewrite: "Missed pins advance, and their numbers double."

**`bend`** · Coach, ball 2 · fine: "Drag the diamond to curve the ball." Ruth wanted to know which way it curves; the drag shows that.

**`peek`** · Coach, ball 3 · fine: "Tap a pin to read it."

**`pin-plain`** · Pin card (Plain pin) · **change**
- Today: "Doubles each frame it stands (Growth 2), up to 32."
- What's wrong: "Each frame it stands" is rule-speak; "Growth 2" was read as +2 by Lena, Omar, Zoe and Ruth.
- Plain rewrite: "Doubles each frame it's left standing (Growth 2), up to 32."
- Spoken rewrite: "Doubles every frame you miss it, up to 32."
- Note: Spoken drops the "Growth 2" tag. Quick growth's card would then need its own words (see that line).

**`peekclose`** · Coach, pin card open · **change**
- Today: "Powers you buy go in these three boxes. Tap the lane to close."
- What's wrong: "Boxes" here, "slots" on the full-pin card; it talks about buying before the player has seen a shop. Rated 2 by three of five.
- Plain rewrite: "Powers you buy go in these three slots. Tap the lane to close."
- Spoken rewrite: "A pin holds up to three powers. Tap the lane to close."

**`start`** · Coach, ball 3 · fine: "Drag the ball to start from another spot."

## Any ball: red line, tips, tapped boxes

**`rednum`** · Coach, one pin about to cross · **change**
- Today: "This pin crosses the red line next frame. Knock it down, or its value comes off your score."
- What's wrong: "Its value": now, or after it doubles? (Omar, Ruth; it is the number showing now.) Zoe rated it 3.
- Plain rewrite: "This pin crosses the red line next frame. Knock it down, or lose the number on it."
- Spoken rewrite: "Hit this pin now. Next frame it crosses the red line and you lose the number on it."

**`rednum2`** · Coach, two or more about to cross · **change**
- Today: "These pins cross the red line next frame. Knock them down, or their values come off your score."
- What's wrong: "Their values": now, or after they double? It is the numbers showing now.
- Plain rewrite: "These pins cross the red line next frame. Knock them down, or lose the numbers on them."
- Spoken rewrite: "Hit these pins now. Next frame they cross the red line and you lose their numbers."

**`tip-redline`** · Lane tip, players who skip the tour · **minor**
- Today: "A pin that crosses the red line costs you its value."
- What's wrong: "Costs you its value" is close to plain, but "value" again leaves when unsaid.
- Plain rewrite: "A pin that crosses the red line costs what it shows."
- Spoken rewrite: "A pin past the red line costs what it’s worth."

**`tip-onlane`** · Lane tip · fine: "Tap a pin to see what it does."

**`box-frame`** · A frame box, tapped · **change**
- Today: "Each box is one frame: the pins its ball knocks down, or X for a strike."
- What's wrong: Colon chain, and "its ball" makes you work out whose ball.
- Plain rewrite: "Each box is one frame. It shows the pins that fell, or X for a strike."
- Spoken rewrite: "Each box shows how many pins fell that frame. X is a strike."

**`box-fresh`** · Frame 1's box (X×4), tapped · **change**
- Today: "A strike on frame 1: PARTS, so Mult N."
- What's wrong: A colon, then a packed list of symbols ("Mult +3 instead of +1, +1 for Lane bell").
- Plain rewrite: "A strike on frame 1 makes Mult N (PARTS)."
- Spoken rewrite: "A strike on this frame makes Mult N."
- Note: PARTS is built in code ("Mult +3 instead of +1", plus "+1 for Lane bell" or "+1 for the twist"); Spoken drops it.

**`box-freshN`** · Frame 1's box, tapped (short form) · fine: "A strike on frame 1 makes Mult N."

**`goal-tap`** · The score bar, tapped · fine: "Reach T to win. F frames left. / Target reached."

## Game 1, from ball 4

**`strikeX`** · Coach, after a strike · **change**
- Today: "That X is a strike: every pin down. Mult +1: it scored double its points."
- What's wrong: Two colons; "Mult +1" as notation before the card step explains Mult.
- Plain rewrite: "That X is a strike: every pin down. Mult went up 1, so it scored double."
- Spoken rewrite: "That X is a strike. Every pin went down, so it scored double."

**`strike1`** · Coach, after a frame-1 strike · **change**
- Today: "That X is a strike on frame 1: Mult +3 instead of +1. It scored 4 times its points."
- What's wrong: Colon plus notation ("Mult +3 instead of +1") for one idea: it scored 4 times.
- Plain rewrite: "That X is a strike on frame 1. Mult went up 3, not 1, so it scored 4 times."
- Spoken rewrite: "That X is a strike on your first frame. That ball scored 4 times the points."

**`strikeN`** · Coach, after a strike with other Mult · **change**
- Today: "That X is a strike: every pin down. Its Mult was N: it scored N times its points."
- What's wrong: Two colons in a row; reads like a log line.
- Plain rewrite: "That X is a strike: every pin down. With Mult N, it scored N times its points."
- Spoken rewrite: "That X is a strike. Its Mult was N, so the ball scored N times the points."

**`cardS`** · Coach, score card · **change**
- Today: "A ball scores its points times its Mult. Mult starts at 1; a strike: +1, or +3 on frame 1."
- What's wrong: Semicolon then colon; "a strike: +1" is notation, not a sentence. Rated 2 by four of five in round 5.
- Plain rewrite: "A ball scores its points times Mult. Mult starts at 1. A strike adds 1, or 3 on frame 1."
- Spoken rewrite: "Each ball scores points times Mult. Mult starts at 1. Strikes add 1, or 3 on frame 1."

**`cardSX`** · Coach, score card, strike not yet taught · **change**
- Today: "A ball scores its points times its Mult. Mult starts at 1; this strike: +1 (+3 on frame 1)."
- What's wrong: Semicolon, colon and a bracket inside the notation.
- Plain rewrite: "A ball scores its points times Mult. Mult starts at 1, and this strike added 1."
- Spoken rewrite: "Each ball scores points times Mult. This strike took Mult from 1 to 2."

**`cardN`** · Coach, score card, with other Mult · **change**
- Today: "A ball scores its points times its Mult. Each +Mult pops on the lane where it came from."
- What's wrong: "+Mult" used as a noun; "pops on the lane where it came from" is hard to picture.
- Plain rewrite: "A ball scores its points times Mult. Each +Mult shows on the lane, over what gave it."
- Spoken rewrite: "Each ball scores points times Mult. Anything that adds Mult flashes on the lane."
- Note: The game-2 card step (card2) uses these same three lines.

**`how-1`** · How a ball scores, item 1 · fine: "A ball scores its points × its Mult."

**`how-2`** · How a ball scores, item 2 · **minor**
- Today: "Points: what the fallen pins are worth, plus points your pins and powers add."
- What's wrong: Label-colon style; "points your pins and powers add" circles back on itself.
- Plain rewrite: "Points: the fallen pins’ values, plus what your pins and powers add."
- Spoken rewrite: "Points are what you knock down, plus extras from your pins and powers."

**`how-3`** · How a ball scores, item 3 · **minor**
- Today: "Mult starts at 1. Knock every pin down for a strike: Mult +1."
- What's wrong: Ends on notation after a colon.
- Plain rewrite: "Mult starts at 1. A strike (every pin down) adds 1."
- Spoken rewrite: "Mult starts at 1. Each strike adds 1."

**`how-4`** · How a ball scores, item 4 · **change**
- Today: "On a game’s first frame, +3 instead: Mult 4."
- What's wrong: A fragment: +3 of what, instead of what? Only readable straight after item 3.
- Plain rewrite: "On a game’s first frame, a strike adds 3 instead, for Mult 4."
- Spoken rewrite: "A strike on a game’s first frame adds 3, so Mult 4."

**`how-5`** · How a ball scores, item 5 · **change**
- Today: "Every +Mult adds on: a strike and +1 Mult make Mult 3."
- What's wrong: The same "+Mult adds on:" construction Josh flagged in the lane tip.
- Plain rewrite: "Every +Mult adds up. A strike and +1 Mult make Mult 3."
- Spoken rewrite: "Mult bonuses stack. A strike and a +1 make Mult 3."

**`how-6`** · How a ball scores, item 6 (two of a pin owned) · **minor**
- Today: "Two of the same pin: only your best one counts each frame."
- What's wrong: Label-colon rule-speak.
- Plain rewrite: "With two of a pin, only your best one counts each frame."
- Spoken rewrite: "Two of the same pin don’t both count, only your best."

**`how-7`** · How a ball scores, item 7 (two of a power owned) · **change**
- Today: "A power on two pins: only one counts each frame. Powers that change their own pin work on both."
- What's wrong: Label-colon, then "their own pin", a pronoun puzzle.
- Plain rewrite: "The same power on two pins counts once a frame. Powers that change their own pin work on both."
- Spoken rewrite: "One power on two pins counts once a frame. Powers that change the pin they’re on work on both."

**`how-8`** · How a ball scores, item 8 · **change**
- Today: "Twice on a pin, a power gets stronger."
- What's wrong: Rule-speak: the condition comes first with no verb.
- Plain rewrite: "A power twice on one pin gets stronger."
- Spoken rewrite: "Put a power on one pin twice and it gets stronger."

**`harvest`** · Coach, game 1, big pins standing · **change**
- Today: "Pins that stood pay more. Knock the big ones down before they reach the red line."
- What's wrong: "Stood" (past tense) and "pay" (a money word, in a game with money). Jay rated it 3 in round 6.
- Plain rewrite: "Pins left standing grow. Knock the big ones down before they reach the red line."
- Spoken rewrite: "Missed pins grow. Take out the big ones before they hit the red line."

**`pace`** · Coach, game 1, when behind · fine: "You need about N a frame from here. Go for the biggest numbers." Mia: "always told me where I stood".

**`tip-strike`** · Lane tip, players who skip the tour · **change**
- Today: "Knock every pin down for a strike: Mult +1. On a game’s first frame, +3 instead: Mult 4."
- What's wrong: Three colons across two sentences; the second is a fragment.
- Plain rewrite: "A strike (every pin down) adds 1 to Mult. On a game’s first frame it adds 3, for Mult 4."
- Spoken rewrite: "Strikes add 1 to Mult. A strike on a game’s first frame adds 3, so Mult 4."

**`tip-mult`** · Lane tip, the ball after two things added Mult · **change**
- Today: "Every +Mult adds on: that frame made Mult N."
- What's wrong: Josh's example. Colon chain; "+Mult" as a noun; a frame doesn't "make" anything, and it shows on the ball after, so "that frame" is vague.
- Plain rewrite: "Each +Mult adds up. Last frame’s Mult was N."
- Spoken rewrite: "Mult bonuses stack. Last frame you had Mult N."

**`tip-growth`** · Lane tip, players who skip the tour · **change**
- Today: "Growth 3: a pin triples each frame it stands. Growth 4: 4 times."
- What's wrong: Glossary style: term, colon, definition, twice.
- Plain rewrite: "Growth 3 means a pin triples each frame. Growth 4 means 4 times."
- Spoken rewrite: "Growth 3 triples a pin each frame you miss it. Growth 4, four times."

## Win card

**`win-note`** · Win card, first early win · **minor**
- Today: "Target reached, so the game ends here. Each frame left pays $1, up to $4."
- What's wrong: Clipped and formal at the start.
- Plain rewrite: "Target reached, so the game ends. Each frame left pays $1, up to $4."
- Spoken rewrite: "You hit the target early. Each frame you didn’t need pays $1, up to $4."

**`win-labels`** · Win card labels · fine: "F frames · S strikes · +M · Fare · Paid · Next · Boss · game 3" Ruth read the +M chip as the margin over the target, which is right.

**`track`** · Coach, win card · **minor**
- Today: "This is your run: G games. Lose one and the run ends."
- What's wrong: "This is your run: G games." is a caption, not a sentence. Rated 1.
- Plain rewrite: "Your run is G games. Lose one and the run ends."
- Spoken rewrite: "A run is G games. Lose one and it’s over."

**`winnext`** · Coach, win card · fine: "Spend your winnings in the shop."

## First shop

**`pows`** · Coach, shop · fine: "Drag a power onto one of your pins."

**`ro-fit`** · Shop readout, a power held over a pin · **change**
- Today: "Fit · $N"
- What's wrong: "Fit" is tailor's talk; Dev: "it's just buying a ring". Ron, Mia and Jay all flagged the readouts.
- Plain rewrite: "Add power · $N"
- Spoken rewrite: "Buy · $N"

**`ro-place`** · Shop readout, a pin held over a Plain pin · **change**
- Today: "Place · $N"
- What's wrong: A verb with no object; new players couldn't tell Place from Replace.
- Plain rewrite: "Place pin · $N"
- Spoken rewrite: "Buy · $N"
- Note: Spoken makes every plain purchase read "Buy", as balls and gear already do.

**`ro-replace`** · Shop readout, a pin held over a pin with powers or a type · **minor**
- Today: "Replace · $N"
- What's wrong: Doesn't say the powers stay (Dev).
- Plain rewrite: "Replace pin · $N"
- Spoken rewrite: "Replace this pin · $N"

**`ro-replace-lv`** · Shop readout, over a levelled pin · **change**
- Today: "Replace L2 · $N"
- What's wrong: Reads as "replace with an L2 pin"; it means your L2 pin loses its level.
- Plain rewrite: "Replace L2 pin · $N"
- Spoken rewrite: "Replace, lose L2 · $N"

**`ro-levelup`** · Shop readout, over a pin of the same type · fine: "Level up · $N"

**`ro-top`** · Shop readout, over a level-3 copy · **change**
- Today: "Top level"
- What's wrong: A state, not what happens; the drop does nothing.
- Plain rewrite: "Already top level"
- Spoken rewrite: "Already L3"

**`ro-full`** · Shop readout, a power over a pin with three · **change**
- Today: "Full"
- What's wrong: Full of what? (One word; the drop does nothing.)
- Plain rewrite: "Pin full"
- Spoken rewrite: "No room"

**`ro-move`** · Shop readout, a power dragged to another pin · **minor**
- Today: "Move · $N"
- What's wrong: Fine once you know it costs; "Move" alone doesn't say what moves.
- Plain rewrite: "Move power · $N"
- Spoken rewrite: "Move it · $N"

**`ro-swap`** · Shop readout, a rack pin over another · **minor**
- Today: "Swap"
- What's wrong: Clear enough; says nothing about what swaps.
- Plain rewrite: "Swap pins"
- Spoken rewrite: "Trade places"

**`ro-sell`** · Shop readout, a power over the chute · fine: "Sell · +$N"

**`ro-buy`** · Shop readout, a ball or gear over its slot · fine: "Buy · $N"

**`ro-leave`** · Shop Next button, nothing bought · fine: "Leave with nothing?"

**`pw-quick`** · Power card: Quick growth · **change**
- Today: "Growth +1 (2 → 3), and it can grow to 64, not 32."
- What's wrong: Opens on notation; "it" is the pin, which isn't named.
- Plain rewrite: "Growth +1 (2 → 3), and the pin can grow to 64, not 32."
- Spoken rewrite: "The pin triples instead of doubling, and can reach 64."
- Note: Spoken is right for a Growth 2 pin, which is what the shop card shows today (2 → 3).

**`pw-quick-more`** · Power card: Quick growth, second line · **minor**
- Today: "Twice on a pin: Growth +2. Three times: +3."
- What's wrong: Label-colon, twice.
- Plain rewrite: "Twice on a pin, Growth +2. Three times, +3."
- Spoken rewrite: "Put it on twice for +2, three times for +3."

**`pw-head`** · Power card: Head start · **change**
- Today: "Starts each game and comes back worth 4, not 1."
- What's wrong: Ruth: "comes back worth 4: back from where?"
- Plain rewrite: "Starts each game, and comes back after it falls, worth 4, not 1."
- Spoken rewrite: "Worth 4, not 1, each game and each time it’s set back up."

**`pw-head-more`** · Power card: Head start, second line · fine: "Twice on a pin: 8. Three times: 16."

**`pw-spark`** · Power card: Spark · **change**
- Today: "+1 Mult if this pin falls on its first frame. Each time it comes back, it has a new first frame."
- What's wrong: Ruth understood "its first frame" only after watching; Jay bought it twice without knowing what it did.
- Plain rewrite: "+1 Mult if this pin falls on its first frame. Each time it comes back, that starts over."
- Spoken rewrite: "Knock this pin down the first frame it’s up for +1 Mult. Works again each time it’s set back up."

**`pw-spark-more`** · Power card: Spark, second line · **change**
- Today: "Twice on a pin: its first 2 frames. On two pins: only one counts each frame."
- What's wrong: Two label-colons; "its first 2 frames" is a fragment.
- Plain rewrite: "Twice on a pin: its first 2 frames count. On two pins, only one counts."
- Spoken rewrite: "Twice on one pin gives it 2 frames. On two pins, only one counts."

**`pw-rent`** · Power card: Rent · **change**
- Today: "Left standing when pins fall: +half its value in points, at least +5."
- What's wrong: "+half" fuses a sign and a word; the condition comes first as a label.
- Plain rewrite: "Left standing while others fall: half its value in points, at least +5."
- Spoken rewrite: "Miss it but hit others, and it scores half its value (at least 5)."
- Note: The name "Rent" reads as a cost to an accountant (Ruth); naming is outside this pass.

**`pw-rent-more`** · Power card: Rent, second line · **minor**
- Today: "Twice on a pin: all of it, at least +10. Three times: 1½ times, at least +15."
- What's wrong: "All of it": all of what?
- Plain rewrite: "Twice on a pin: all its value, at least +10. Three times: 1½ times, at least +15."
- Spoken rewrite: "Twice: its full value (10 or more). Three times: 1½ times (15 or more)."

**`pw-slow`** · Power card: Slow · fine: "Advances only every 2nd frame. Still grows every frame."

**`pw-slow-more`** · Power card: Slow, second line · fine: "Twice on a pin: every 3rd frame. Three times: never."

**`pins`** · Coach, shop · **change**
- Today: "A new pin replaces one of yours and keeps its powers."
- What's wrong: "Its powers": the new pin's or the old one's? Ruth rated it 3.
- Plain rewrite: "A new pin replaces one of yours and keeps that pin’s powers."
- Spoken rewrite: "Drop a new pin on one of yours to replace it. Powers stay."

**`pin-runner`** · Pin card: Runner pin · **change**
- Today: "Advances two rows a frame. Growth 4, up to 32."
- What's wrong: "Growth 4" on its own says nothing to a new player.
- Plain rewrite: "Advances two rows a frame. Is worth 4 times as much each frame (Growth 4), up to 32."
- Spoken rewrite: "Advances two rows a frame, and is worth 4 times as much each frame you miss it, up to 32."
- Note: Both are longer than today: the short form is the problem.

**`pin-anchor`** · Pin card: Anchor pin · **change**
- Today: "Never advances. Doubles each frame it stands (Growth 2), up to 32."
- What's wrong: "Each frame it stands" is rule-speak for "each frame you miss it".
- Plain rewrite: "Never advances. Doubles each frame it’s left standing (Growth 2), up to 32."
- Spoken rewrite: "Never advances. Doubles every frame you miss it, up to 32."

**`pin-crown`** · Pin card: Crown pin · **change**
- Today: "On a strike, if it stood on the red-line row or the one behind it: +1 Mult."
- What's wrong: Condition, condition, colon, payoff; Omar didn't know which row "red-line row" was.
- Plain rewrite: "+1 Mult on a strike, if it was in the red-line row or the row behind it."
- Spoken rewrite: "Strike while this pin is in the two rows nearest the red line for +1 Mult."

**`lvline`** · Shop pin card, when you own that type · **change**
- Today: "Place it, or level up your NAME (LEVELS)."
- What's wrong: "Place it" where? And the levels in brackets read like a code.
- Plain rewrite: "Use it as a new pin, or level up your NAME (LEVELS)."
- Spoken rewrite: "Drop it on your NAME to level it up, or use it as a new pin."

**`dupePow`** · Coach / shop card, a second copy of a power · **change**
- Today: "NAME on two pins: only one counts each frame. Twice on a pin, it gets stronger."
- What's wrong: Two rules as label-colon and condition-first; Ruth: it came after she had paid.
- Plain rewrite: "NAME on two pins counts once a frame. Twice on one pin, it gets stronger."
- Spoken rewrite: "NAME on two pins won’t both count. Put both on one pin to make it stronger."

**`dupePin`** · Coach / shop card, a second copy of a pin · fine: "Only your best NAME counts each frame."

**`dupePinLv`** · Coach / shop card, a copy that could level up · **minor**
- Today: "Only your best NAME counts each frame. Put this on yours to level it up."
- What's wrong: "Put this on yours" is fine; the first half reads like a rule book.
- Plain rewrite: "Only your best NAME counts each frame. Drop this on yours to level it up."
- Spoken rewrite: "Two NAMEs won’t both count. Drop this on yours to level it up."
- Note: Spoken needs the plural of NAME ("Crown pins"); the game already has `plN` for that.

## Game 2

**`cond`** · Coach, game 2 · **minor**
- Today: "This game has a twist. Tap it to read it again."
- What's wrong: "Tap it to read it": two "it"s for two things.
- Plain rewrite: "This game has a twist. Tap to read it again."
- Spoken rewrite: "There’s a twist this game. Tap to see it again."

**`nextball`** · Coach, game 2 · fine: "Hold this to see where the pins will stand next frame."

**`rack`** · Coach, game 2 · fine: "Your rack: every pin and power you own." Rated 1.

**`grow3`** · Coach, a Growth 3 pin standing · **change**
- Today: "This pin triples each frame it stands (Growth 3)."
- What's wrong: "Each frame it stands" is rule-speak for "each frame you miss it".
- Plain rewrite: "This pin triples each frame it’s left standing (Growth 3)."
- Spoken rewrite: "This one triples every frame you miss it."

**`growN`** · Coach, a faster-growing pin standing · **change**
- Today: "This pin is worth N times as much each frame it stands (Growth N)."
- What's wrong: "Each frame it stands" is rule-speak, as on the pin cards.
- Plain rewrite: "This pin is worth N times as much each frame it’s left standing (Growth N)."
- Spoken rewrite: "This one is worth N times as much every frame you miss it."

## Second shop, prize counter, game 3

**`bosses`** · Coach, second shop · fine: "The run’s NUM bosses. Tap one to see its rule."

**`claw`** · Coach, prize counter · fine: "A free prize. Tap one, then Grab."

**`end`** · Coach, game 3 · **minor**
- Today: "That’s the tour. Tap anything to read what it does."
- What's wrong: "Read what it does": you read a card, not a thing. The lane tip says "see what it does".
- Plain rewrite: "That’s the tour. Tap anything to see what it does."
- Spoken rewrite: "That’s the tour. Tap anything to find out more."

## Run over

**`over`** · Coach, Run over · fine: "Start a new run from here."

**`overOn`** · Coach, Run over before the first shop · **change**
- Today: "Start a new run from here. The tour carries on in it."
- What's wrong: "Carries on in it" is stiff; Jay didn't believe it until the shop.
- Plain rewrite: "Start a new run from here. The tour goes on in it."
- Spoken rewrite: "Start a new run. The tour picks up where it left off."

**`over-stopped`** · Run over, a lost non-boss game · **change**
- Today: "Stopped by · Open play"
- What's wrong: Reads as if something stopped you (Lena, Gord, Zoe). Right for a boss, wrong for a plain game.
- Plain rewrite: "Lost in · Open play"
- Spoken rewrite: "Ended in · Open play"
- Note: Boss games keep "Stopped by" and the boss's name.

**`over-records`** · Run over, records · **change**
- Today: "Game · Ball · Run, each with Best or best N"
- What's wrong: "Ball" where the game says "frame" everywhere else; "Best" on all three of a lost first run felt odd (Lena).
- Plain rewrite: "Game · Frame · Run, each with New best or best N"
- Spoken rewrite: "This game · Top frame · Run total, each with New best or best N"

**`over-proshop`** · Run over, new pieces tag · **change**
- Today: "Pro shop"
- What's wrong: Gord: a pro shop is where you get a ball drilled. The tag means these are new in the shop.
- Plain rewrite: "New in the shop"
- Spoken rewrite: "Now in the shop"

**`over-pips`** · Run over, next-piece pips, tapped · **change**
- Today: "Bosses, levels and your lifetime points, pins, strikes and cash fill these."
- What's wrong: A stacked list of six nouns before the verb.
- Plain rewrite: "Bosses, levels and your all-time points, pins, strikes and cash fill these."
- Spoken rewrite: "These fill as you beat bosses, reach levels and pile up points, pins, strikes and cash."

**`over-log`** · Results log sheet · fine: "Every throw is recorded here and kept between runs. Copy it and paste it into our chat." Zoe read it as meant for developers. It is: the log is for Josh's testing.

## Not in this pass

- Twist and boss rules (game 2 on), balls and gear (not open on a first run), pieces off the starter list, button labels (Shop, Grab, New run, Undo, Reroll).
- Piece names that tripped players (Rent, Spark, Prize counter, Pin quota): naming, not phrasing.
- Where the words come from: round 5 `docs/playtests/2026-12-08-tour-r5/` (Lena, Gord, Zoe, Omar, Ruth; shop testers Dev, Nell) and round 6 `docs/playtests/2026-12-08-tour-r6/README.md` (Mia, Jay, Ron). Earlier choices: `docs/design/tutorial/tour-language-pass.md`, `docs/design/text-audit/`.

## Built 9 December

Josh's picks, built into `labs/advancing-ten-pin/index.html`: the first 25 in the morning (`picks-2026-12-09.json`), the other 36 in the afternoon (`picks-2026-12-09-all.txt`, 15:39). All 61 are built.

- `gamename` → "Game N · reach T": games are numbered through the run (game-start card, win card, Next, shop button, Run over, Results log); a boss game keeps its boss's name. The old names stay at `?names=bowling` (Open play, League game, Match play); the other `?names=` sets still work.
- `goal` → "Score T in B frames to win. / A strike (every pin down) on frame 1 scores N times the points."
- `advance` → "Pins left standing advance a row and double in value."
- `tip-advance` → "Standing pins advance and double in value."
- `pin-plain` → "Doubles each frame it’s left standing (Growth 2), up to 32."
- `peekclose` → "A pin holds up to three powers. Tap the lane to close."
- `rednum` → "This pin crosses the red line next frame. Knock it down, or lose points equal to its value."
- `rednum2` → "These pins cross the red line next frame. Knock them down, or lose points equal to their value."
- `tip-redline` → "A pin that crosses the red line costs points equal to its value."
- `box-frame` → "Each box shows how many pins fell that frame. X is a strike."
- `box-fresh` → "A strike on this frame makes Mult N." (`box-freshN` stays "A strike on frame 1 makes Mult N.")
- `strikeX` → "That X is a strike. Every pin went down, so it scored double (added 1 to your Mult)."
- `strike1` → "That X is a strike on your first frame. It scored 4 times the points (added 3 to your Mult)." ("That ball scored" made 21 words; the tour's cap is 20.)
- `strikeN` → "That X is a strike. Its Mult was N, so the ball scored N times the points."
- `cardS` → "Each ball scores points times Mult. Mult starts at 1. Strikes add 1, or 3 on frame 1."
- `cardSX` → "A ball scores its points times Mult. Mult starts at 1, and this strike added 1."
- `cardN` → "Each ball scores points times Mult. Anything that adds Mult flashes on the lane."
- `how-2` → "Points are what you knock down, plus extras from your pins and powers."
- `how-3` → "Mult starts at 1. A strike (every pin down) adds 1."
- `how-4` → "A strike on a game’s first frame adds 3, so Mult 4."
- `how-5` → "Every +Mult adds up. A strike and +1 Mult make Mult 3."
- `how-6` → "Two of the same pin don’t both count, only your best."
- `how-7` → "The same power on two pins counts once a frame. Powers that change their own pin work on both."
- `how-8` → "Put a power on one pin twice and it gets stronger."
- `harvest` → "Pins left standing grow. Knock the big ones down before they reach the red line."

Built in the afternoon (the other 36):

- `tip-strike` → "A strike (every pin down) adds 1 to Mult. On a game’s first frame it adds 3, for Mult 4."
- `tip-mult` → "Mult bonuses stack. Last frame you had Mult N."
- `tip-growth` → "Growth 3 means a pin triples each frame. Growth 4 means 4 times."
- `win-note` → "You hit the target early. Each frame you didn’t need pays $1, up to $4."
- `track` → "Your run is G games. Lose one and the run ends."
- `ro-fit` → "Buy · $N" (a power held over a pin; a third band still reads in gold)
- `ro-place` → "Buy · $N" (a shop pin over a bare Plain pin)
- `ro-replace` → "Replace this pin · $N" (a ball or gear over the one you have still reads "Replace · $N")
- `ro-replace-lv` → "Replace L2 pin · $N"
- `ro-top` → "Already top level"
- `ro-full` → "No room"
- `ro-move` → "Move power · $N"
- `ro-swap` → "Trade places"
- `pw-quick` → "Growth +1 (2 → 3), and the pin can grow to 64, not 32."
- `pw-quick-more` → "Put it on twice for +2, three times for +3."
- `pw-head` → "Worth 4, not 1, each game and each time it’s set back up." (twice and three times on a pin: 8, 16)
- `pw-spark` → "Knock this pin down the first frame it’s up for +1 Mult. Works again each time it’s set back up." (two or three on one pin: "in the first N frames it’s up"; a pin's card shows the first sentence only)
- `pw-spark-more` → "Two Sparks on one pin means it counts for its first 2 frames." (Josh's note, in his words; the code agrees: the Spark pays once, if the pin falls before it has stood 2 frames. The two-pins half is gone from this line, so a second Spark's card now shows the `dupePow` line, as every other power's does.)
- `pw-rent` → "Left standing while others fall: half its value in points, at least +5." (twice on a pin: "all its value … at least +10")
- `pw-rent-more` → "Twice: its full value (10 or more). Three times: 1½ times (15 or more)."
- `pins` → "Drop a new pin on one of yours to replace it. Powers stay."
- `pin-runner` → "Advances two rows a frame. Is worth 4 times as much each frame (Growth 4), up to 32." (levelled: 5, 6)
- `pin-anchor` → "Never advances. Doubles each frame it’s left standing (Growth 2), up to 32." (levelled: Triples …, Growth 3)
- `pin-crown` → "+1 Mult on a strike, if it was in the red-line row or the row behind it." (levelled: +2, +3)
- `lvline` → "Drop it on your NAME to level it up, or use it as a new pin." (the level in brackets, L1 → L2, is gone)
- `dupePow` → "NAME on two pins won’t both count. Put both on one pin to make it stronger."
- `dupePinLv` → "Two NAMEs won’t both count. Drop this on yours to level it up." (Two Crown pins)
- `cond` → "There’s a twist this game. Tap to see it again."
- `grow3` → "This pin triples each frame it’s left standing (Growth 3)."
- `growN` → "This pin is worth N times as much each frame it’s left standing (Growth N)."
- `end` → "That’s the tour. Tap anything to find out more."
- `overOn` → "Start a new run. The tour picks up where it left off."
- `over-stopped` → "Ended in · Game N" (games are numbered since the morning; "Ended in · Open play" at `?names=bowling`; a boss game keeps "Stopped by" and the boss's name)
- `over-records` → "This game · Top frame · Run total", each with "New best" or "best N"
- `over-proshop` → "Now in the shop"
- `over-pips` → "These fill as you beat bosses, reach levels and pile up points, pins, strikes and cash."
