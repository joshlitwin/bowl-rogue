# Rule text, written as a rules template (rules/notation writer)

Lens: board-game rulebooks and Magic templating. One meaning per term, a fixed sentence shape per trigger, stacking and order of operations written down once, and each limit stated where a player needs it. Facts not settled by `how-scoring-works.md` were checked in `labs/advancing-ten-pin/index.html` (`scoreAdv`, `oddScore`, `pinMult`, `famMult`, `famScore`, `famReach`, `spotNear`, `grow`, `advance`, `refill`, `fxScore`). Each such fact is marked **[code]**.

---

## 1. Vocabulary

### 1a. Terms (one meaning each)

| Concept | Write it as | Defined meaning | Retire these | Where it is explained once |
|---|---|---|---|---|
| A pin's value | **worth N** | The number above the pin. | — | Walkthrough "score" line (keep). |
| Points | **points** | The values of the pins that fell this ball. | "scores" for points | Walkthrough "score". |
| Extra points | **+N**, **counts again**, **add their value** | Points added *before* the ×, so they get multiplied. "Counts again" = its value is added once more. | "scores twice", "score their full value", "bonus points" | Glossary tap (see 1c). |
| The ball's multiplier | **the ball's ×**, written **×N** | The ball's current multiplier. Starts at ×1; a strike makes it ×2. **The × sign means only this.** | "that ball scores ×2", "a strike is ×3", × for pin growth | Walkthrough "strike" line + the ×N pop on the lane. |
| Adding to it | **ball ×+N** | Add N to the ball's ×. Never multiplies: ×2 then ball ×+1 is ×3. | "+1×", "that ball scores ×2/×3", "Burner ×2" | Same strike line, the first time a ball ×+ piece pays (pop shows ×+1, then the new ×N). |
| Doubling the ball's × | **the ball's × doubles** | The only true doubling (Late harvest). | "score double" | Its own card. |
| Points the × skips | **+N after the ×** | Added after the multiplier, never multiplied (Kingpin). | (no text today) | On Kingpin itself. |
| Pin growth | **doubles / triples / grows 4-fold** (5-fold, 6-fold) | What a standing pin's value is multiplied by each ball, before its limit. | "grows ×3", "×2 becomes ×3" | Walkthrough "advance" (already says "double"). |
| A growth step | **one step faster** | Doubles → triples, triples → 4-fold. Steps add (two Lanterns = two steps). [code: `grow` adds 1 to the factor per Quick copy and per Lantern] | "×3 instead of ×2" | On Lantern / Quick growth themselves (they show the example). |
| Value limit | **up to N** | The most the pin's value can reach. | — | — |
| ×6 limit | **Can't lift the ball past ×6.** | Grey second line on every limited piece (list in 1b). | (hidden today) | On each limited piece + Open roof. |
| Falls | **falls** | Knocked down this ball: by the ball, a pin, or a blast. | "knock it down" in triggers (keep for the player's action) | — |
| Next to | **next to** | The touching spots: either side in its row, the diagonals ahead and behind, straight ahead and behind. Centre to centre about one pin-space, measured where pins stand on that ball. Never includes itself. [code: `famReach` ≤75 units, pin spacing 69, row 60; excludes itself] | — | Glossary; the highlight ring when you tap a pin shows the reach (cheapest "show"). |
| Wider reach | **within 1½ spaces / within 2 spaces** | Level 2 / 3 reach. | "under 1½ spaces" (see design flag D2) | Glossary. |
| Per-ball standing trigger | **Left standing when pins fall:** | This ball knocked at least one pin down and this pin is still up. | "Each ball that knocks pins down while it stands", "while it stands" for payouts | — |
| Ongoing standing effect | **While it stands,** | Applies as pins advance, only if this pin is still up after the ball (Lantern, Tall). | — | — |
| A pin's first ball | **its first ball on the lane** | The first ball after it returns, or the game's first ball. [code: `sparkLive`, `p.b` resets on return and at game start] | "first ball up" | — |
| Coming back | **returns** | A fallen pin is put back at the back row, worth 1 unless said. | "comes back", "come back" | Walkthrough "advance". |
| The red line | **crosses the red line** | A pin advancing past it costs its value. | "breaks through", "break-through", "Breaking through" | Walkthrough "redline" (keep). |
| A save | **a save** | A hit that a Shield pin stays up through. | — | On Shield. |
| Scope | **this ball / this game / this run** | Always say which. | "that ball" (ambiguous when read in the shop) | — |
| Stacking | **Two count a ball at most.** / **One pays a ball.** / **They add up.** | Fixed phrases for duplicates (table 1d). | "more still count as two" | On the piece. |

### 1b. Sentence shapes per trigger

| Trigger | Shape | Example |
|---|---|---|
| On fall | **When it falls[ condition]: effect.** | When it falls with 5+ other pins: ball ×+1. |
| Hit by the ball | **[Ball condition]: effect.** | First pin the ball knocks down: ball ×+1. |
| Per ball, standing | **Left standing when pins fall: effect.** | Left standing when pins fall: +$1, up to $2 a game. |
| Ongoing, standing | **While it stands, effect.** | While it stands, pins next to it grow one step faster. |
| On crossing | **When it crosses the red line: effect.** | When it crosses the red line: +its value, not −. |
| On return | **Returns worth N.** | Returns worth half the best pin that fell with it, up to 16. |
| Run-long counter | **Gains N for each X this run, up to M. When it falls: effect.** | Grudge. |
| Strike gear | **Strikes: ball ×+N.** (typical result in brackets) | Strikes: ball ×+1 (×3, not ×2). |
| Limited piece, 2nd line | **Can't lift the ball past ×6.** | Grey, same size as the "more" line. |

Rule: the effect half never states a final × ("×3"), only the add ("ball ×+1"). A final × is only shown as a bracketed typical case on strike gear, where the result is what the player plans around.

### 1c. Order of operations (one shared place)

Lives in a **"How a ball scores" glossary tap** (a "?" on the score card and in any callout), five lines:

1. **Points**: values of the pins that fell.
2. **+ extras**: everything that counts again or adds its value.
3. **× the ball's ×**: starts ×1; a strike makes it ×2 (×4 on a game's first ball); every ball ×+ adds. Pieces marked "Can't lift the ball past ×6" stop at ×6 (×10 with Open roof). Late harvest then doubles it.
4. **+ after the ×**: Kingpin.
5. **Bosses last**: Flat rate, Low ceiling, Pin quota, Single count, Gutter fine.

Score card version (one line, under the ball's score): `24 ×3 +40 = 112`.

### 1d. Stacking (verified in code)

| Piece | Two on one ball | Text says so today? | Proposed wording |
|---|---|---|---|
| Spark | Two count at most | yes | Two count a ball at most. |
| Untouched | Two pins count at most | yes | keep |
| Rent | Two pins pay at most | yes | keep |
| Crown | Two Crown pins count; levels add [code `slice(0,2)`] | partly ("Two Crowns there: ×4") | At most two Crown pins count. |
| Crowd | One pays | yes | keep |
| Huddle, Landslide, Fading, Target, Burner, Pennant, Encore | **Only the best one pays** [code `top(...)`, `T[0]`, `some`] | **no** | One pays a ball. (or a global rule, see D3) |
| Bumper, Sleeper | Add up, limited by the best one's cap | no | They add up, to the highest limit. |
| Trophy | **Add up, each to its own limit** | no | Trophies add up. |
| Echo, Ringer | Each pin counted once, however many reach it | no | (natural reading; leave) |
| Lantern | Add up: each Lantern is one step | no | Lanterns add up. |

### 1e. The multiplier notation: real choices

| Notation | Looks like | Gains | Costs |
|---|---|---|---|
| **Ball-× plus (recommended)** | "When it falls: **ball ×+1**." Pop at the pin: ×+1; ball pop: ×7 | × keeps one meaning and matches the ×7 pop; "ball" answers Josh's "what is multiplied?"; 3 characters. | Unusual punctuation; needs the strike line to teach "the ball's ×" once. |
| **Balatro "Mult"** | "When it falls: **+1 Mult**." Card: 24 × 3 Mult | Instantly read by Balatro players; a word, not a symbol, so it can't collide with pin growth. | Jargon for anyone else; the ×7 pop and score card must change to "Mult" to match. |
| **Plain sentence** | "When it falls: **+1 to the ball's ×**." | No notation to learn. | +4 words a line; Shield, Huddle and Sleeper go past 25 words. |

Pin growth has its own choice: **growth words** ("triples", "4-fold"; recommended, no symbol) vs a **value-run line** under the rule ("1 · 3 · 9 · 27 · 81"; shows the limit and the speed at once, but adds a line). The value run is a good grey second line for Glass and Runner if room allows.

---

## 2. Rewrites

**Bold FLAG** = the current text is wrong against the code. "LIM" = add the grey line "Can't lift the ball past ×6."

### Pins (Level 1; then what L2/L3 change)

| Pin | Current (L1) | Proposed | Why |
|---|---|---|---|
| Plain | Doubles each ball it stands, up to 32. | keep | — |
| Runner | Advances two rows a ball and grows ×4, up to 32. | Advances two rows a ball. Grows 4-fold a ball, up to 32. L2/L3: 5-fold, 6-fold. | No × on growth |
| Anchor | Never advances. Doubles up to 32. | Never advances. Doubles each ball, up to 32. L2: triples. L3: 4-fold. | Growth words |
| Glass | Grows ×3 a ball, up to 81. Falls if any pin touches it. | Triples each ball, up to 81. Falls if any pin touches it. L2: 4-fold. L3: 5-fold. | Growth words |
| Huddle | Knocked-down pins return around it. When it falls with 3 pins next to it: that ball +1×. | Fallen pins return around it. When it falls along with 3 pins next to it: ball ×+1. One pays a ball. L2/L3: ×+2/×+3. LIM | Says the 3 must fall too [code `spotNear` on fallen pins]; stacking |
| Crown | A strike is ×3, not ×2, if it stood on the front two rows. Two Crowns there: ×4. | On a strike, if it stood on the front two rows: ball ×+1. At most two Crown pins count. L2/L3: counts as two/three Crowns (×+2/×+3). | **FLAG**: "×3"/"×4" wrong with Lane bell, Strike night, first-ball strike, Harvest bell; 3rd Crown doesn't count |
| Crowd | Each ball that knocks pins down while it stands: +1 per other pin standing, up to +6. Only one Crowd pays a ball. | Left standing when pins fall: +1 per other standing pin, up to +6. Only one Crowd pays a ball. L2: up to +9. L3: +1½ each, up to +12. | Trigger shape |
| Bumper | Only the ball knocks it down. Each pin that bounces off it: +1×, up to +2×. | Only the ball can knock it down. Each pin that bounces off it: ball ×+1, up to ×+2. L2/L3: up to ×+3/×+4. LIM | Notation; limit |
| Kingpin | Knock down only this pin: also score the standing pins' value, up to +40. | Knock down only this pin: + the standing pins' total, after the ×, up to +40. L2/L3: +60/+80. | Payout is never multiplied [code `flat`]; text silent |
| Mirror | After each ball, it matches the best pin next to it, if that's more. | After each ball, it rises to the best value next to it. Other Mirrors don't count. L2/L3: within 1½/2 spaces. | Missing condition [code: `q.item.t!=='mirror'`] |
| Twin | Comes back worth half the best pin that fell with it, up to 16. | Returns worth half the best pin that fell with it, up to 16. L2/L3: 24/32. | "returns" |
| Echo | When it falls, pins next to it that fell on the same ball score twice. | When it falls: fallen pins next to it count again. L2/L3: within 1½/2 spaces. L3 also: ball ×+1 (no ×6 limit). | "counts again"; Echo itself never counts again [code: `famReach` excludes itself] — "next to" already excludes it |
| Encore | Knock it down on ball 8, 9 or 10: every pin that fell scores twice. | Falls on ball 8, 9 or 10: every pin that fell counts again. L2: 7–10. L3: 6–10. | "counts again" |
| Ringer | When it falls, standing pins next to it score their value too. They stay up. | When it falls: standing pins next to it add their value. They stay up. L2/L3: reach; L3 also ball ×+1 (no limit). | Shape |
| Sleeper | When it falls: +1× for each ball it stood, up to +3×. Gutter balls don't count. | When it falls: ball ×+1 per ball it was left standing when pins fell, up to ×+3. L2/L3: ×+4/×+5. LIM | Exact count is "balls that knocked pins down", not "not gutters" [code `wk`] |
| Runaway | Crossing the red line, it scores its value instead of costing it. | When it crosses the red line: +its value, not −. L2/L3: +twice/+three times its value. | Shape |
| Tall | Pins next to it can grow past 32, up to 128. | While it stands, pins next to it can grow past 32, up to 128. L2/L3: reach. | Missing condition: Tall must be standing [code `famTall(left)`] |
| Veteran | Each time it falls, it comes back worth 1 more, for the rest of the run, up to 6. | Each time it falls, it returns 1 higher for the rest of the run, up to 6. L2/L3: 8/10. | "returns" |
| Trophy | When it falls: +1× for every 4 strikes this run, up to +5×. | When it falls: ball ×+1 per 4 strikes this run, up to ×+5. Trophies add up. L2/L3: ×+6/×+7. LIM | Only ×+ pin whose duplicates add [code] |
| Grudge | Each pin that crosses the red line this run adds 1 to it. When it falls it scores that much on top, up to +8. | Gains 1 for each pin that crosses the red line this run, up to 8. When it falls: + that much. L2/L3: 10/12. | Shape; "on top" vague |
| Pennant | The first time it falls in a game: +1× for each boss beaten this run. | First time it falls in a game: ball ×+1 per boss beaten this run. One pays a ball. L2: ×+1, plus 1 per boss. L3: ×+2, plus 1 per boss. LIM | Notation; limit |
| Fuse | Crossing the red line costs nothing. After a ball that knocked pins down, it also doubles every standing pin. | When it crosses the red line: no cost, and if pins fell that ball, every standing pin doubles. L2/L3: triples/4-fold. | **FLAG** (misleading): reads as doubling after every ball; it only fires when the Fuse itself crosses [code `broke`] |
| Burner | The first time it falls in a game, that ball scores ×2, and it's out for the rest of the game. | First time it falls in a game: ball ×+1. Then it's out for the game. L2/L3: ×+2/×+3. LIM | **FLAG**: "×2" is +1; on a strike it gives ×3 |
| Gutter pin | Gutter ball: it falls, and the standing pins next to it score their full value. | On a gutter ball it falls, and standing pins next to it add their value. L2/L3: reach; L3 also ball ×+1 (no limit). | Shape |
| Target | Hit it first with the ball: that ball +1×. | First pin the ball knocks down: ball ×+1. L2/L3: ×+2/×+3. LIM | Exact trigger [code `by==='ball'&&ord===1`] |
| Landslide | When it falls with 5 or more other pins: that ball +1×. | When it falls with 5+ other pins: ball ×+1. One pays a ball. L2/L3: ×+2/×+3. LIM | Notation; stacking |
| Fading | When it falls: that ball +1×. After 6 falls it's a plain pin. | When it falls: ball ×+1. After 6 falls it's a plain pin. One pays a ball. L2/L3: ×+2/×+3. LIM | Notation; stacking |
| Savings | Each ball that knocks pins down while it stands: +$1, up to $2 a game. | Left standing when pins fall: +$1, up to $2 a game. L2/L3: $3/$4. | Shape |
| Furnace | Each power you sell adds 2 to the value it starts each game and comes back at, up to 6. | Starts each game and returns worth 2 more for each power you sell, up to 6. L2/L3: 8/10. | Shape |

Retired (old saves): Spark pin "Falls on its first ball on the lane: ball ×+1." Shield pin as Shield power. Bomb pin as Bomb power. Rent pin: "Left standing when pins fall: +2. Never grows. Crossing the red line costs nothing." Slow pin: "Advances every other ball, grows every ball, up to 64." Fare pin as Fare power.

### Powers

| Power | Current short / 1 copy / more | Proposed short | Proposed 1 copy | Proposed "more" | Why |
|---|---|---|---|---|---|
| Quick growth | grows ×3 / Grows ×3 a ball instead of ×2, up to 64. / Twice on a pin: ×4. Three times: ×5. | grows a step faster | Grows one step faster: doubles → triples. Its limit rises to 64. | Each copy: one more step. | **FLAG**: on Runner (4-fold → 5-fold), Glass, Anchor L2+ it isn't "×3" [code `grow`: +1 per copy] |
| Head start | returns at 4 / Starts each game worth 4, and returns worth 4 after it's knocked down, instead of 1. / Twice: 8. Three: 16. | starts at 4 | Starts each game and returns worth 4, not 1. | keep | Shorter, same facts |
| Spark | ×2 if down on first ball / Knock it down on its first ball up: that ball scores ×2 (a strike ×3). / … Two Sparks in one ball: ×3; more still count as two. | ball ×+1 on first ball | Falls on its first ball on the lane: ball ×+1. | Twice: first 2 balls. Three: first 3. Two Sparks count a ball at most. | **FLAG**: "(a strike ×3)" wrong with Lane bell (×4), Strike night (×4), a game's first ball (×5) |
| Lantern | neighbours grow faster / While it stands, pins next to it grow one step faster: ×2 becomes ×3. / More on a pin: reaches further. | neighbours grow faster | While it stands, pins next to it grow one step faster: doubles → triples. | More on a pin: reaches further. Lanterns add up. | Growth words; stacking [code `lantern()` sums] |
| Slow | advances every 2nd ball / Advances only every 2nd ball. Still doubles every ball. | keep | Advances only every 2nd ball. Still grows every ball. | keep | **FLAG**: on a faster grower it doesn't "double" |
| Shield | stands through 1 hit, scores / Stands through one hit. A save: that ball +1×, and it scores three times its value. Resets each time it's knocked down and returns. | survives a hit | Stays up through one hit. Each save: ball ×+1 and +3 times its value. Resets when it returns. | keep | Notation; 27 → 19 words |
| Bomb | takes neighbours / When it falls, the pins next to it fall too and score half again. | keep | When it falls, pins next to it fall too and count half again. L2/L3: under 1½/2 spaces. | keep | "count"; see D2 on reach |
| Rent | +half its value a ball / While it stands, each ball that knocks pins down: +half its value, at least +5. | keep | Left standing when pins fall: + half its value, at least 5. | keep | Shape |
| Fare | $1 on front row / Knock it down on the front row: +$1, up to $3 a game. | keep | keep | keep | — |
| Untouched | stands, 5+ fall: +1× / Left standing while 5 or more pins fall: that ball +1×. | stands, 5+ fall: ball ×+1 | Left standing when 5+ pins fall: ball ×+1. | keep (+LIM line) | Notation; limit |
| Pull back | falls: neighbours back two rows / When it falls, standing pins next to it go back two rows. | keep | keep | keep | — |

### Gear

| Gear | Current | Proposed | Why |
|---|---|---|---|
| Lane bell | Strikes are ×3, not ×2. | Strikes: ball ×+1 (×3, not ×2). | **FLAG** with Strike night (×4) or first ball (×5) |
| Strike chain | Strikes in a row climb: ×2, ×3, ×4, up to ×5. | Each strike in a row this game: ball ×+1 more, up to ×+3 (×3, ×4, ×5). | **FLAG** with Lane bell it's ×3–×6; resets each game [code `g.chain`] |
| Home rack | Once a game: after a strike, pins return as the full triangle. | keep | — |
| Overtime | 12 balls a game, but pins that cross the red line cost double. | 12 balls a game, but a pin that crosses the red line costs twice its value. | "double" reserved |
| Last stand | A pin about to cross the red line waits one ball on it and doubles once more. | A pin about to cross the red line waits one ball on it and grows once more. | **FLAG**: grows at its own rate, not always double |
| Hothouse | Pins on the front two rows grow ×3, not ×2. | Pins on the front two rows that would double triple instead. | Growth words; faster pins unaffected [code `x===2`] |
| Catch net | The first pin to cross the red line each game costs nothing. | keep | — |
| Harvest bell | Strikes are ×1, but ×5 on a game's last two balls. | Strikes are ×1, but ×5 on a game's last two balls. Lane bell, Strike night and the first-ball strike don't add. | Missing: it overrides them [code] |
| Rebound | After a strike, pins return worth half what they fell at. | keep | — |
| Full front | A strike's ×2 goes up 1 for each front-row pin it takes, up to ×6. | Strikes: ball ×+1 per front-row pin knocked down, up to ×+4. | **FLAG** "up to ×6" wrong with Lane bell etc. |
| Steady hands / Slow breath / Strong wrist | (aim) | keep | — |
| Rush | Pins advance two rows a ball. A pin that advances grows twice. | keep | — |
| Brake / Wedges / Deep net / Short strike / Seed / Live wood / Dead wood | — | keep | — |
| Front line | Clear the front row (2+ pins) without a strike: ×2. | Clear the front row (2+ pins) without a strike: ball ×+1. LIM | Notation |
| Open roof | Pins and powers that add to a ball's × can take it to ×10, not ×6. | Pieces that can't lift the ball past ×6 can take it to ×10. | Matches the limit line; true (Spark/Crown were never limited) |
| Split pick | Knock down just two pins with a gap between them: ×2. | Knock down just two pins with a gap between them: ball ×+1. LIM | Notation |

### Balls
All six: **keep** (no scoring text).

### Bosses

| Boss | Current | Proposed | Why |
|---|---|---|---|
| Short line, Sweep bar, Bolted rack, Rising tentacle, Pin quota, Pickpocket, Early close, Shuffle, One side | — | keep | — |
| Flat rate | Multipliers count half: a strike is ×1.5, not ×2. | The ball's × above ×1 counts half: a strike is ×1.5. | Exact rule [code `1+(m-1)/2`] |
| Cold lane | Nothing grows faster than ×2 a ball. | No pin grows faster than doubling. | Growth words |
| Gutter fine | A ball that knocks nothing down costs 20. | keep | (Edge: also fires on a Gutter-pin gutter ball, see D6) |
| Low ceiling | No ball scores more than ×3. | The ball's × can't go past ×3. | Term |
| Steep toll | A break-through costs three times its value. | A pin that crosses the red line costs three times its value. | One red-line term |
| Single count | Pins score only their own value: no bonus points. | Only fallen pins' own values score: nothing counts again or adds on. | Also kills Kingpin and L3 Echo/Ringer/Gutter ×+1 [code]; "adds on" covers both |

### Conditions

| Condition | Current | Proposed | Why |
|---|---|---|---|
| Strike night | A strike scores ×3. | Strikes: ball ×+1 (×3, not ×2). | **FLAG** with Lane bell ×4 |
| Fresh wood | Pins come back worth 2. | Pins return worth 2. | "returns" |
| Late harvest | Balls 8 to 10 score double. | Balls 8 to 10: the ball's × doubles. | Kingpin's payout isn't doubled [code: `m*=2`] |
| Soft line | A pin that breaks through costs half. | A pin that crosses the red line costs half. | One term |
| Warm start | Pins grow ×3 for the first three balls. | For the first three balls, pins that would double triple instead. | Growth words |

### Walkthrough and lane tips (scoring lines only)

| Line | Current | Proposed | Why |
|---|---|---|---|
| advance | Pins you miss stay up. Each ball they advance a row and double. Fallen pins come back at the back. | Pins you miss stay up. Each ball they advance a row and double. Fallen pins return at the back. | "returns" |
| redline, score | — | keep | — |
| strike | Knock every pin down for a strike: that ball scores ×2. | Knock every pin down for a strike: the ball's points ×2. | Teaches "the ball's ×" once, beside the ×2 pop |
| Lane tip: strike | Knock every pin down for a strike: that ball scores ×2. | Same as walkthrough. | — |
| New lane tip (first strike on ball 1) | (none) | A strike on a game's first ball: ×4. | Fresh rack has no player text anywhere |
| New lane tip (first ball ×+ pays) | (none) | Target: ball ×+1. | Pairs the term with the pop the first time |
| Standing pins advance and double. / Past the red line… / Tap a pin… | — | keep | — |

---

## 3. Score card and in-play notes

The lane already uses two marks: **+N** at a pin (its points) and **×N** with a crown (the ball's ×). Per `fxScore` [code], a pin that raised the × pops the ball's **final** ×N, not its own add, and Kingpin pops "+40" in the same style as points that get multiplied.

| Thing | Now | Proposed | Why |
|---|---|---|---|
| Pin points / extras | +4 | keep | Already the vocabulary |
| A piece that adds to the × | final ×7 at the pin | **×+1** at the pin, then **×7** once on the ball | Teaches the add vs the result |
| Kingpin payout | +40 (looks multiplied) | **+40** after the × pop, in a different tint | It isn't multiplied |
| Score card | +N (the ball's total) | `24 ×3 +40 = 112`, then collapse to the total | Shows the order of operations each ball |
| Log notes: adds | Spark +1×, Crown +2×, Chain +2×, Fresh rack +2×, Untouched +1×, Bumper +1×, Huddle +1×, Target +1× … | **Spark ×+1**, **Crown ×+2** … | One notation |
| Log notes: adds written as results | Burner ×2, Front line ×2, Seven-ten ×2, Carry ×2, Picket fence ×2, Clean pick ×3, Called shot ×3, Split pick ×2, Down the board ×3, Late frame ×3 | **Burner ×+1**, **Front line ×+1** … **Clean pick ×+2**, **Late frame ×+2** | **FLAG**: they say ×2/×3 but add +1/+2 |
| Held ball +N | adds to × with no sign | **Held ball ×+N** | Reads as points today |
| Log notes: sets | Harvest ×5, Strike night | **Harvest bell: ×5**, **Strike night ×+1** | Set vs add |
| Log notes: doubles / caps | Late harvest ×2, Low ceiling ×3, Flat rate | **Late harvest: × doubled**, **Low ceiling: ×3 max**, **Flat rate: × halved above 1** | "×2" here means a different thing from "Front line ×2" |
| Extras | Echo +12, Ringer +8, Rent +5 … | keep | Already "+N" points |
| Kingpin +40 | Kingpin +40 | **Kingpin +40 after ×** | — |

(Gold ×N and Bell +1× come from the older scoring function, not `scoreAdv`; leave them.)

---

## 4. Top 5 changes by impact on a new player

1. **One notation for adding to the ball's multiplier: "ball ×+1"**, in callouts, short labels and logs. It replaces "+1×", "that ball scores ×2" and "Burner ×2". This answers "what is multiplied?" on every line.
2. **No × sign for pin growth.** Use "doubles / triples / 4-fold" and "one step faster". After this change, × always means the ball's multiplier.
3. **Strike pieces state their add, not a result.** Lane bell, Strike night, Crown, Spark, Full front and Strike chain all quote a final × that is wrong once a second strike piece is owned. That is six lines with wrong text today.
4. **Score card shows the sum as an equation:** `points ×N + after = total`, with ×+1 pops at the pins that add. This shows the order of operations, the ×6 limit and Kingpin's unmultiplied payout without any extra rule text.
5. **Put hidden limits on the pieces they limit:** the grey line "Can't lift the ball past ×6" on limited pieces, "after the ×" on Kingpin, and "One pays a ball" where duplicates don't add.

## Design problems (too complex for one line; flag, don't paper over)

| # | Problem | Why text can't fix it | Suggestion |
|---|---|---|---|
| D1 | Two kinds of ball ×+ with the same look: limited (Fading, Target, Burner, Untouched…) and unlimited (Spark, Crown, Shield save, L3 Echo/Ringer/Gutter). | Writing "Can't lift the ball past ×6" on 15 pieces is the best text can do. L3 Echo's ×+1 being unlimited while Fading's is limited has no reason a player could guess. | Limit all non-strike adds, or none. Leave only strike gear and Crown unlimited, so the rule is "strike pieces aren't limited". |
| D2 | Three reach tables share the words "next to / 1½ / 2 spaces": Echo, Ringer, Tall and Mirror (75/112/150), Bomb and Pull back (75/100/125), Lantern (80/115/150). Huddle measures by grid spot, the others by where pins stand [code]. | "Within 2 spaces" means 150 on Echo and under 125 on Bomb. | One reach table for every piece. |
| D3 | Duplicates stack five different ways (table 1d). Huddle, Landslide, Fading, Target, Burner, Pennant and Encore silently pay once. | Adding "One pays a ball." to seven pieces costs words. | Use one global rule in the glossary, Magic-style: "Same-name pieces: only the best pays each ball, unless its text says they add up." Then only Trophy, Bumper, Sleeper and Lantern need a line. |
| D4 | Harvest bell overrides Lane bell, Strike night and the first-ball ×4. Late harvest doubles after the ×6 limit. | These are order-of-operations facts that only the glossary can hold. | Fine if the glossary exists; otherwise fold Harvest bell's override into its card (done above). |
| D5 | A first-ball strike is ×4 (Fresh rack) and no text says so anywhere. | Not a wording problem. | Add the lane tip above, or remove the rule. |
| D6 | Code edges: a Shield save's ball ×+1 is lost if the ball still counts as a strike (Short strike with a saved back-row pin), because the strike sets the × after the Shield adds. A Gutter-pin gutter ball still pays Gutter fine (scoreAdv sees no fallen pins). | These are code-order bugs, not text bugs. | Move the Shield add after the strike block. Decide whether Gutter fine should skip Gutter-pin balls. |
