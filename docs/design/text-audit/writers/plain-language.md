# Rule text rewrite: plain-language lens

Writer's lens: people skimming on a phone, and readers whose first language isn't English. Everyday words over symbols where the word is clearer. No idioms. One idea per sentence. Most important effect first. Facts checked against `how-scoring-works.md` and `scoreAdv` / `oddScore` / `pinMult` / `famMult` / `advance` in `labs/advancing-ten-pin/index.html`.

## 1. Vocabulary

The one rule behind every choice: **every × names what it multiplies.** A bare "+1×" or "scores ×2" never appears.

| Concept | Write | Never write | Why / notes |
|---|---|---|---|
| The ball's multiplier | **multiplier** in rules; **mult** only in short shop labels and log notes | "×" alone, "scores ×2", "that ball" | A full everyday word. ESL readers know "multiply". The card keeps its "×7"; that's the multiplier's *size*. |
| Adding to it | **multiplier +1** | +1×, ×2 (when it means +1) | Noun first, then the change, like a stat line. Always true, whatever else is on the ball. |
| Its size | **×2, ×3** (only after "multiplier" or on the card) | "a strike is ×3" | Sizes go wrong when other pieces add. Use them only where the size is fixed (a plain strike, Low ceiling, the ×6 limit). |
| Doubling it (Late harvest only) | **the multiplier doubles** | "score double" | The only true ×-of-the-multiplier in the game. Words keep it apart from "+1". |
| A pin's number | **value** | points (for the pin) | Matches the number shown above the pin. |
| A pin's growth | **doubles** for ×2; **value ×3 a ball** for anything else | "grows ×3" with no noun | "value" next to × tells the reader it's the pin, not the ball. |
| Faster growth | **grows one step faster (value ×2 → ×3)** | "instead of ×2" | Quick growth, Lantern: they add one step to *whatever* the pin had. "Instead of ×2" is false on a Runner. |
| Points counted again | **count twice**, **count 1½ times** | "score twice", "score half again", "on top" | "Score twice" sounds like the multiplier. "Half again" and "on top" are idioms. |
| Bonus points (as a group) | **extra points** (only needed in Single count) | bonus points | Players never see the term elsewhere. |
| Next to | **next to** = the touching spots, up to 6. Wider: **within 1½ spaces / 2 spaces** | "neighbours" in rules (ok in short labels) | Explain by showing, not text: when a pin is tapped, light up the pins it reaches. |
| While it stands (per-ball pay) | **each ball that knocks down other pins but not this one** | "while it stands" | Says exactly when it pays. Used by Crowd, Rent, Savings. |
| While it stands (state) | **while it stands** (Lantern, Tall) | | Fine where it means "is on the lane right now". |
| First ball up | **its first ball** | "first ball up" | Show it: a glow on a pin whose Spark is live. Glossary line: "Its first ball: the first ball after it is placed or comes back." |
| Comes back | **comes back** | returns | One phrasal verb, used everywhere. |
| Red line | **crosses the red line** | breaks through, break-through | One phrase. Bosses and conditions say "break" today. |
| A save | **survives a hit** | a save | Concrete verb. |
| Advance | **advances** | steps | Josh's rule. |
| Knocked down | **knock down** (player), **falls** (pin) | fells | "Fells" is rare English. |

### One-time explanations, and where they live

| What | Where | Text |
|---|---|---|
| The multiplier | Walkthrough `strike` line, and the ball's result on the score card | Card: `38 × 2 = 76` after each ball. Showing the sum teaches it better than any sentence. |
| The ×6 limit | Tap the ×N on the score card (glossary card); a log note the first time it bites; Open roof text | "Pieces marked ▲ can raise the multiplier to ×6 at most." See design problem 1. |
| Next to / reach | Tap a pin: the pins it reaches light up | No text. |
| Its first ball | Glow on a live Spark | No text beyond the glossary line. |

### Multiplier notation: two real choices

| Name | Rule text | Log / short label | Pin growth | Trade-off |
|---|---|---|---|---|
| **Spelled-out "multiplier"** (recommended) | multiplier +1 | mult +1 | value ×3 a ball | Clearest for ESL and new players. Lines run 1–2 words longer. "mult" is an abbreviation, but it only appears where space is tight, next to the full word in the rule. |
| **Balatro "Mult"** | +1 Mult | +1 Mult | value ×3 a ball | Shortest. Balatro players read it instantly. Josh likes it. But "Mult" is jargon to everyone else, and a capitalised made-up word is hard for ESL readers. |

## 2. Rewrites

"Wrong" = the current text is false against the code.

### Pins (level 1; then what changes at L2 / L3)

| Pin | Current (L1) | Proposed (L1) | L2 / L3 | Why |
|---|---|---|---|---|
| Plain | Doubles each ball it stands, up to 32. | keep | same | |
| Runner | Advances two rows a ball and grows ×4, up to 32. | Advances two rows a ball. Value ×4 a ball, up to 32. | ×5 / ×6 | Names what grows. One idea a sentence. |
| Anchor | Never advances. Doubles up to 32. | Never advances. Doubles each ball, up to 32. | Value ×3 a ball / ×4 | "Doubles up to 32" misses "each ball". |
| Glass | Grows ×3 a ball, up to 81. Falls if any pin touches it. | Value ×3 a ball, up to 81. Falls if any pin touches it. | ×4 / ×5 | Names what grows. |
| Huddle | Knocked-down pins return around it. When it falls with 3 pins next to it: that ball +1×. | When it falls with 3 or more pins next to it: multiplier +1. Fallen pins come back around it. | +2 / +3 | Effect first. "3" is really "3 or more". |
| Crown | A strike is ×3, not ×2, if it stood on the front two rows. Two Crowns there: ×4. | On a strike, if it stood in the front two rows: multiplier +1. Up to two Crowns count. | +2 / +3 | **Wrong**: ×3 is false with Lane bell, Strike night, Strike chain or a first-ball strike. |
| Crowd | Each ball that knocks pins down while it stands: +1 per other pin standing, up to +6. Only one Crowd pays a ball. | Each ball that knocks down other pins but not this one: +1 for each other standing pin, up to +6. One Crowd counts a ball. | up to +9 / +1½ each, up to +12 | Concrete trigger. "Pays" is an idiom. |
| Bumper | Only the ball knocks it down. Each pin that bounces off it: +1×, up to +2×. | Only the ball can knock it down. Each pin that bounces off it: multiplier +1, up to +2. | up to +3 / +4 | Notation. |
| Kingpin | Knock down only this pin: also score the standing pins' value, up to +40. | Knock down only this pin: also score the standing pins' values, up to +40. | +60 / +80 | Near keep. Not multiplied: see design problem 2. |
| Mirror | After each ball, it matches the best pin next to it, if that's more. | After each ball, it takes the value of the best pin next to it, if higher (not another Mirror). | within 1½ / 2 spaces | "Matches" is vague. Other Mirrors don't count (code). |
| Twin | Comes back worth half the best pin that fell with it, up to 16. | Comes back worth half the best pin that fell on the same ball, up to 16. | 24 / 32 | "With it" is vague. |
| Echo | When it falls, pins next to it that fell on the same ball score twice. | When it falls, pins next to it that fell on the same ball count twice. | within 1½ spaces / within 2, and multiplier +1 | "Score twice" sounds like ×2. |
| Encore | Knock it down on ball 8, 9 or 10: every pin that fell scores twice. | Knock it down on ball 8, 9 or 10: every pin that fell counts twice. | balls 7–10 / 6–10 | Same. |
| Ringer | When it falls, standing pins next to it score their value too. They stay up. | keep | within 1½ / within 2, and multiplier +1 | |
| Sleeper | When it falls: +1× for each ball it stood, up to +3×. Gutter balls don't count. | When it falls: multiplier +1 for each ball it stood through that knocked pins down, up to +3. | +4 / +5 | **Wrong**: any ball that knocks nothing down doesn't count, not only gutter balls. |
| Runaway | Crossing the red line, it scores its value instead of costing it. | If it crosses the red line, you gain its value instead of losing it. | twice its value / 3 times | Plain verbs. |
| Tall | Pins next to it can grow past 32, up to 128. | While it stands, pins next to it can grow to 128, not 32. | within 1½ / 2 spaces | **Missing condition**: only works while Tall is standing. |
| Veteran | Each time it falls, it comes back worth 1 more, for the rest of the run, up to 6. | keep | 8 / 10 | |
| Trophy | When it falls: +1× for every 4 strikes this run, up to +5×. | When it falls: multiplier +1 for every 4 strikes this run, up to +5. | +6 / +7 | Notation. |
| Grudge | Each pin that crosses the red line this run adds 1 to it. When it falls it scores that much on top, up to +8. | Counts every pin that crosses the red line this run. When it falls: +1 for each, up to +8. | +10 / +12 | "On top" is an idiom. |
| Pennant | The first time it falls in a game: +1× for each boss beaten this run. | The first time it falls in a game: multiplier +1 for each boss beaten this run. | +1, plus 1 for each boss / +2, plus 1 for each boss | Notation. |
| Fuse | Crossing the red line costs nothing. After a ball that knocked pins down, it also doubles every standing pin. | Crossing the red line costs nothing. If it crosses after a ball that knocked pins down, every standing pin doubles again. | value ×3 again / ×4 again | **Unclear**: today it reads as every ball. It only fires when Fuse crosses. |
| Burner | The first time it falls in a game, that ball scores ×2, and it's out for the rest of the game. | The first time it falls in a game: multiplier +1. Then it's gone for the rest of the game. | +2 / +3 | **Wrong**: it adds +1 (on a strike: ×3, not ×2). L2 "×3" is +2. |
| Gutter pin | Gutter ball: it falls, and the standing pins next to it score their full value. | On a gutter ball, it falls and the standing pins next to it score their value. | within 1½ / within 2, and multiplier +1 | "Full" adds nothing. |
| Target | Hit it first with the ball: that ball +1×. | If it's the first pin the ball knocks down: multiplier +1. | +2 / +3 | Notation. Matches the code (first to fall, by the ball). |
| Landslide | When it falls with 5 or more other pins: that ball +1×. | When it falls with 5 or more other pins: multiplier +1. | +2 / +3 | Notation. |
| Fading | When it falls: that ball +1×. After 6 falls it's a plain pin. | When it falls: multiplier +1. After 6 falls it becomes a plain pin. | +2 / +3 | Notation. |
| Savings | Each ball that knocks pins down while it stands: +$1, up to $2 a game. | Each ball that knocks down other pins but not this one: +$1, up to $2 a game. | $3 / $4 | Concrete trigger. |
| Furnace | Each power you sell adds 2 to the value it starts each game and comes back at, up to 6. | For each power you sell, it starts each game and comes back worth 2 more, up to 6. | 8 / 10 | Long noun phrase untangled. |

### Powers (1 copy; short shop label; "more" line)

| Power | Current (1 copy) | Proposed (1 copy) | Short label | "More" line | Why |
|---|---|---|---|---|---|
| Quick growth | Grows ×3 a ball instead of ×2, up to 64. | Grows one step faster (value ×2 → ×3, ×4 → ×5), up to 64. | grows faster | Twice on a pin: two steps faster. Three times: three. | **Wrong**: on a Runner it gives ×5, not ×3. It adds a step. |
| Head start | Starts each game worth 4, and returns worth 4 after it's knocked down, instead of 1. | Starts each game worth 4, not 1. Comes back worth 4 too. | comes back at 4 | keep | Shorter, one idea a sentence. |
| Spark | Knock it down on its first ball up: that ball scores ×2 (a strike ×3). | Knock it down on its first ball: multiplier +1. | first ball: mult +1 | Twice on a pin: its first 2 balls. Three times: 3. At most two Sparks count a ball. | **Wrong**: with Lane bell or Strike night a strike is ×4, not ×3. "Two Sparks: ×3" is false on a strike. |
| Lantern | While it stands, pins next to it grow one step faster: ×2 becomes ×3. | While it stands, pins next to it grow one step faster (value ×2 → ×3). | neighbours grow faster | More on a pin: reaches further. Two Lanterns on one pin: two steps. | Names value. Lanterns add up (code); worth saying. |
| Slow | Advances only every 2nd ball. Still doubles every ball. | Advances only every 2nd ball. Still grows every ball. | keep | keep | **Wrong**: a Runner or Glass pin doesn't double. |
| Shield | Stands through one hit. A save: that ball +1×, and it scores three times its value. Resets each time it's knocked down and returns. | Survives one hit. When it does: multiplier +1, and it scores 3 times its value. Resets when it falls and comes back. | survives 1 hit | keep | "A save" is jargon. Shorter. |
| Bomb | When it falls, the pins next to it fall too and score half again. | When it falls, pins next to it fall too and count 1½ times. | knocks neighbours down | More on a pin: wider. | "Half again" is an idiom. See design problem 5 on reach. |
| Rent | While it stands, each ball that knocks pins down: +half its value, at least +5. | Each ball that knocks down other pins but not this one: + half its value, at least +5. | +½ value a ball | Twice on a pin: all its value, at least +10. Three times: 1½ times, at least +15. At most two Rent pins count a ball. | Concrete trigger. "Pay" removed. |
| Fare | Knock it down on the front row: +$1, up to $3 a game. | Knock it down on the front row: +$1. All Fares together: up to $3 a game. | keep | keep | The $3 is shared across all Fares (code). |
| Untouched | Left standing while 5 or more pins fall: that ball +1×. | Stays standing while 5 or more pins fall: multiplier +1. | stays up, 5+ fall: mult +1 | Twice on a pin: 4 or more. Three times: 3 or more. At most two count a ball. | Notation. "Two count" needs its noun. |
| Pull back | When it falls, standing pins next to it go back two rows. | keep | keep | keep | |

### Gear

| Gear | Current | Proposed | Why |
|---|---|---|---|
| Lane bell | Strikes are ×3, not ×2. | Strikes: multiplier +1. | **Wrong** on a first-ball strike (×5) or with Strike night (×4). Does nothing with Harvest bell. |
| Strike chain | Strikes in a row climb: ×2, ×3, ×4, up to ×5. | Strikes in a row: the 2nd gets multiplier +1, the 3rd +2, every one after +3. | **Wrong** with Lane bell (×3 → ×6). |
| Home rack | Once a game: after a strike, pins return as the full triangle. | Once a game: after a strike, pins come back as the full triangle. | One verb. |
| Overtime | 12 balls a game, but pins that cross the red line cost double. | 12 balls a game. Pins that cross the red line cost twice their value. | One idea a sentence. |
| Last stand | A pin about to cross the red line waits one ball on it and doubles once more. | A pin about to cross the red line waits on it for one ball and grows once more. | **Wrong**: it grows at its own rate, not always ×2. |
| Hothouse | Pins on the front two rows grow ×3, not ×2. | In the front two rows, pins that double triple instead. | Only pins that would double are changed (code). |
| Catch net | The first pin to cross the red line each game costs nothing. | keep | |
| Harvest bell | Strikes are ×1, but ×5 on a game's last two balls. | Strikes give no multiplier, except on a game's last two balls: ×5. | "×1" is abstract. Also turns off Lane bell, Strike night and the first-ball bonus: design problem 4. |
| Rebound | After a strike, pins return worth half what they fell at. | After a strike, pins come back worth half their value when they fell. | "Fell at" is awkward. |
| Full front | A strike's ×2 goes up 1 for each front-row pin it takes, up to ×6. | Strike: multiplier +1 for each front-row pin it knocks down, up to +4. | **Wrong** with Lane bell (up to ×7). "Takes" is vague. |
| Steady hands / Slow breath / Strong wrist | (as is) | keep | |
| Rush | Pins advance two rows a ball. A pin that advances grows twice. | Pins advance two rows a ball. A pin that advances grows two times that ball. | "Grows twice" can read as "doubles". |
| Brake | Once a game: press Brake, then throw. Pins grow but don't advance that ball. | keep | |
| Deep net | Three a game: a pin that crosses the red line costs nothing. Replaces Catch net. | keep | |
| Short strike | Knock down every pin in front of the back row: it counts as a strike. | Knock down every pin except the back row: it counts as a strike. | "In front of" confuses with the bowler's view. |
| Seed | Twice a game: after a strike, the whole rack comes back worth at least 2. | keep | |
| Wedges | Three a game: tap a pin, then Hold. It doesn't advance this ball. | keep | |
| Live wood / Dead wood | (as is) | keep | |
| Front line | Clear the front row (2+ pins) without a strike: ×2. | Knock down the whole front row (2 or more pins) without a strike: multiplier +1. | **Wrong**: it is +1. "Clear" is vague. |
| Open roof | Pins and powers that add to a ball's × can take it to ×10, not ×6. | Pieces marked ▲ can raise the multiplier to ×10, not ×6. | Only true for the capped pieces; see design problem 1. |
| Split pick | Knock down just two pins with a gap between them: ×2. | Knock down just two pins that aren't next to each other: multiplier +1. | **Wrong**: it is +1. |

### Balls

| Ball | Current | Proposed | Why |
|---|---|---|---|
| House ball | The lane's own. No tricks, always yours. | keep | |
| Big ball | Wider. Strikes more often. | keep | |
| Small ball | Narrower. Easier to pick off one pin. | Narrower. Easier to hit just one pin. | "Pick off" is an idiom. |
| Plastic ball | Light as a pin: it stops on a full hit, so pins behind stay up. | As light as a pin. It stops on a full hit, so pins behind it stay up. | One idea a sentence. |
| Reactive ball | Pins it hits fly out wide. Good on a scattered rack; fewer strikes on a full one. | keep | |
| Drop ball | Pins it hits drop where they stand. Stops after four. | Pins it hits fall where they stand. It stops after four. | "Drop" = fall, but also "drop to 1" elsewhere. |

### Bosses

| Boss | Current | Proposed | Why |
|---|---|---|---|
| Short line | The red line is one row closer to the pins. | keep | |
| Sweep bar | After ball 5, a bar sweeps standing pins to the back. | keep | |
| Bolted rack | Only the ball or a hard hit fells a pin. Bombs can't. | Only the ball or a hard hit knocks a pin down. Bombs can't. | "Fells" is rare. |
| Rising tentacle | A tentacle rises and advances each ball. It stops the ball. | keep | |
| Pin quota | A ball scores only if it knocks down 3 or more pins. | keep | |
| Flat rate | Multipliers count half: a strike is ×1.5, not ×2. | Anything above ×1 counts half: ×2 becomes ×1.5, ×5 becomes ×3. | **Wrong-ish**: "count half" suggests ×5 → ×2.5. Two examples show the rule. |
| Cold lane | Nothing grows faster than ×2 a ball. | No pin grows faster than doubling. | Names what grows. |
| Gutter fine | A ball that knocks nothing down costs 20. | keep | |
| Pickpocket | After each ball, your most valuable standing pin drops to 1. | After each ball, your most valuable standing pin goes back to 1. | "Drops" reads as "falls". |
| Early close | The game ends after ball 7. | keep | |
| Low ceiling | No ball scores more than ×3. | The multiplier can't go above ×3. | Names what is capped. |
| Steep toll | A break-through costs three times its value. | A pin that crosses the red line costs 3 times its value. | One term for the red line. |
| Single count | Pins score only their own value: no bonus points. | Pins score only their own value. No extra points. | Plain term. |
| Shuffle / One side | (as is) | keep | |

"Hard on" labels: "ripening" and "late harvests" are metaphors. Plainer: "pins left to grow", "big late balls".

### Conditions

| Condition | Current | Proposed | Why |
|---|---|---|---|
| Strike night | A strike scores ×3. | Strikes: multiplier +1. | **Wrong** with Lane bell (×4) or on ball one (×5). Same wording as Lane bell on purpose. |
| Fresh wood | Pins come back worth 2. | keep | |
| Late harvest | Balls 8 to 10 score double. | Balls 8 to 10: the multiplier doubles. | The one true doubling of the multiplier. Kingpin payouts aren't doubled. |
| Soft line | A pin that breaks through costs half. | A pin that crosses the red line costs half its value. | One term for the red line. |
| Warm start | Pins grow ×3 for the first three balls. | For the first three balls, pins grow at least ×3 a ball. | Code: at least ×3; a Runner keeps ×4. |

### Walkthrough and lane tips

| Line | Current | Proposed | Why |
|---|---|---|---|
| advance | Pins you miss stay up. Each ball they advance a row and double. Fallen pins come back at the back. | keep | |
| redline | A pin that crosses the red line costs you its value. A red number crosses next ball. | keep | |
| score | Knock pins down to score their value. Reach the target and the game ends early. | keep | |
| strike | Knock every pin down at once for a strike: that ball scores ×2. | Knock every pin down in one ball for a strike. Its points are multiplied by 2 (by 4 on ball one). | **Wrong** on ball one (×4). Teaches the word "multiplied" once. |
| Lane tip: advance | Standing pins advance and double. | keep | |
| Lane tip: red line | Past the red line, a pin costs you its value. | A pin that crosses the red line costs you its value. | One term. |
| Lane tip: strike | Knock every pin down for a strike: that ball scores ×2. | Strike: the ball's points × 2. | **Wrong** on ball one; shorter. |

## 3. Score card and log notes

The log should use the rule text's words. Then each ball teaches the vocabulary.

| Kind | Today | Proposed |
|---|---|---|
| Points added | `Echo +12` | keep: `Echo +12` (bare + = points) |
| Money | `Fare +$1` | keep |
| Multiplier added | `Spark +1×`, `Bell +1×`, `Huddle +2×` | `Spark mult +1`, `Lane bell mult +1`, `Huddle mult +2` |
| Additions written as sizes | `Burner ×2`, `Front line ×2`, `Split pick ×2`, `Seven-ten ×2`, `Clean pick ×3`, `Carry ×2`, `Down the board ×3` | `Burner mult +1`, `Front line mult +1`, `Split pick mult +1`, `Seven-ten mult +1`, `Clean pick mult +2`, `Carry mult +1`, `Down the board mult +2` (these are all +N in the code) |
| Strike sets it | (none) | `Strike ×2` (or `Strike ×4` on ball one) |
| Size changes | `Harvest ×5`, `Late harvest ×2`, `Flat rate`, `Low ceiling ×3` | `Harvest bell: strike ×5`, `Late harvest: mult doubled`, `Flat rate: mult halved above ×1`, `Low ceiling: mult held at ×3` |
| Limit reached | (none) | `Limit ×6` the first time a piece is cut off |
| Not multiplied | `Kingpin +40` | `Kingpin +40 (after ×)` |
| Ball result | `×7` with a crown | `38 × 7 = 266`: the one line that explains the whole system |

## 4. Top 5 changes for a new player

1. **"+1×" becomes "multiplier +1"** everywhere (log: "mult +1"). This answers Josh's question "what is multiplied?" in every line.
2. **Fix the lines that state a size instead of an addition.** These are Burner, Spark, Crown, Front line, Split pick, Lane bell, Strike night, Strike chain, Full front, and the walkthrough strike. They are false whenever two pieces combine, and combining pieces is the whole run.
3. **Show the sum on the score card: `points × multiplier = score`.** Show, don't tell. It explains points, extra points and the multiplier without a glossary.
4. **Put the noun on pin growth:** "doubles", "value ×4 a ball", "one step faster". Then × next to "value" is the pin, and × next to "multiplier" is the ball.
5. **"While it stands" becomes "each ball that knocks down other pins but not this one."** Crowd, Rent and Savings stop being riddles.

## Rules too complex for one line (design problems, not text problems)

1. **The ×6 limit applies to some pieces and not others.** Bumper, Huddle, Sleeper, Target, Landslide, Fading, Trophy, Pennant, Burner, Untouched, Front line and Split pick stop at ×6. Spark, Crown, Strike chain, Full front, Shield and the level-3 Echo/Ringer/Gutter +1 have no limit. Both groups read "multiplier +1". No line can carry this honestly. Options: put one limit on every addition, or remove it; failing that, mark limited pieces with a symbol (▲ above) and explain it once on the score-card glossary.
2. **There are three kinds of points.** Pin values and extra points are multiplied. Kingpin's payout and Runaway's gain are added after. A Kingpin with Clean pick doesn't triple its payout, and nothing says so. Simplest fix: make Kingpin's payout extra points (multiplied).
3. **The per-ball limits differ.** One Crowd, two Rent pins, two Untouched, two Sparks, two Crowns. Each needs its own clause. One shared rule ("at most two of a kind count a ball") would cut a clause from four lines.
4. **Harvest bell quietly cancels Lane bell, Strike night and the ball-one bonus.** It needs its own clause, or the pieces shouldn't be offered together.
5. **Reach words don't match reach.** Echo, Ringer, Tall and Mirror reach 1½ and 2 spaces at levels 2 and 3. Bomb and Pull back reach about 1⅓ and 1⅔, written "under 1½" and "under 2". Show reach on tap and use one scale.
6. **Fuse needs two conditions in one sentence**: it must cross the red line, and the ball must have knocked pins down. The rewrite fits, but it is the longest pin line (21 words).
