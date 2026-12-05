# Rule text rewrite: the card-roguelike lens

Writer's lens: card roguelikes (Balatro, Slay the Spire, Marvel Snap, Luck be a Landlord). Those games teach through a few fixed habits: one named number per pile (Chips, Mult), `+` for adding and `×` only for real multiplying, the trigger before the effect ("When it falls: …"), a small keyword set you can tap for a definition, and one colour per pile used the same way in the text and on the score display.

Checked against `how-scoring-works.md` and the code (`scoreAdv`, `pinMult`, `famMult`, `oddScore`, `grow`). Notes from the code that the ground-truth doc doesn't spell out:
- A pin's growth rate is a number that **adds up**: base (2, Runner 4, Glass 3…) + level + 1 per Quick growth copy + 1 per Lantern that reaches it. Hothouse only turns a 2 into a 3. Warm start makes it at least 3. Cold lane makes it at most 2.
- Fresh rack is always on: a strike on a game's first ball gets +2 more (×4). No player text says so.
- Every `×N` log note from gear and pins (Burner, Front line, Seven-ten, Split pick, Called shot, Clean pick, Down the board, Picket fence, Late frame, Carry) is an **add** of N−1.
- At most two Crown pins count on one strike (the text doesn't say so).
- Level-3 Echo, Ringer and Gutter's +1 and Shield's +1 aren't held to the ×6 ceiling. Spark isn't either.

---

## 1. Vocabulary

| Concept | Term | How it's written | Colour | One-time explanation |
|---|---|---|---|---|
| The ball's multiplier | **Mult** | `+1 Mult` for every addition. `×2 Mult` only for the one real doubling (Late harvest). The running total is shown as `×7` on the lane pop and the score card, never written as a level in rule text. | Orange, the colour of the `×7` crown pop | Score card, the first time Mult goes above 1: label the two boxes `points × Mult`. Also in the walkthrough strike line, and as a tap-for-definition keyword. |
| What pins add before Mult | **points** | `+6 points` or `scores its value` | Cream, the colour of the pin pops (`+4`) | None. "Score their value" is already taught. |
| Added after Mult (Kingpin, Runaway, red line, Gutter fine) | **to the score** | `adds its value to the score (no Mult)` | Cream, or red when it's a cost | None. "(no Mult)" says it in place. Only Kingpin needs it. |
| Bonus points ("scores twice") | **score again** | `fallen pins next to it score again` | Cream | None. It's the retrigger habit, and "again" can't be read as Mult. |
| A pin's growth rate | **Growth** | `Growth 3` = its value triples each ball it stands. Changes are `+1 Growth`. One-off boosts use verbs: doubles, triples, quadruples. Never `×`. | Green (growth) | Plain pin text carries it: "Doubles each ball it stands (Growth 2)". Also a tap keyword. |
| Value ceiling | **up to N** | `up to 32` | n/a | None |
| "next to" | **next to it** (level 1); **within 1½ / 2 spaces** (levels 2 and 3) | Use "within" everywhere. Drop "under … away". | n/a | Show it instead of explaining it: when the player taps a pin with a reach, ring the pins it reaches on the lane. |
| "while it stands" (a ball knocks pins down and this pin stays up) | **Left standing:** (a trigger) | `Left standing: +$1` | Bold trigger head | Tap keyword: "Left standing: a ball knocks pins down and this pin stays up." This takes in Sleeper's "Gutter balls don't count" with no extra words. Lantern keeps "While it stands" because it's always on, not a trigger. |
| "first ball up" | **its first ball on the lane** | `Knock it down on its first ball on the lane` | n/a | None. "On the lane" covers both a game's start and coming back. |
| "comes back" / "returns" | **comes back** | Everywhere. Drop "returns". | n/a | None |
| "break through" / "cross the red line" | **crosses the red line** | Drop "break(s) through" and "break-through" | Red for "red line" | None. The walkthrough already teaches it. |
| "a save" | Drop the noun | `Stands through 1 hit. When it does: …` | n/a | None |
| Mult ceiling (×6, ×10 with Open roof) | **Mult cap 6** | The rule text doesn't say it per piece. It lives in one shared place (see right) and in Open roof's text. | Orange | Glossary entry under Mult, plus a log note `Cap: Mult 6` the first time and every time the cap holds a ball back. See the design flag in §4. |

**Trigger heads** (always first, always bold, always end in a colon): `When it falls:` · `Left standing:` · `Strike:` · `Gutter ball:` · `When it crosses the red line:` · `First time it falls in a game:` · `Once a game:` / `Three a game:`.

**Keywords you can tap** (four in total, each one line): Mult, Growth, Left standing, score again.

### The Mult notation: two real choices

| Choice | Written as | For | Against |
|---|---|---|---|
| **"Mult" as a named number** (recommended) | `+1 Mult`, `×2 Mult` | Names what grows, which answers Josh's "what is multiplied?". Balatro players read `+` vs `×` Mult instantly. Once every add says `+N Mult`, the strike-plus-Spark cases stop being wrong. | A borrowed word, not a bowling one. Non-Balatro players need the score-card label once. |
| **The ball's "×" as a coloured symbol** | `+1×` in orange; growth never uses `×` | Shortest, and it matches the `×7` pop exactly. It's what the game has now, so less churn. | "+1×" still doesn't say *of what*, which is the complaint. It leans on colour before the player has learned the colour, and it fails for colour-blind players unless the symbol is also distinct. |

If "Mult" feels too borrowed, the fallback is `+1 ball ×` (it names the thing, but it's clunkier). Every rewrite below uses **Mult**. Switching to the symbol is a search-and-replace of `+N Mult` → `+N×`.

---

## 2. Rewrites

**⚠ = the current text is factually wrong against the code.** The word counts are for level 1.

### Pins

| Pin | Current (L1) | Proposed L1 | L2 / L3 | Why |
|---|---|---|---|---|
| Plain | Doubles each ball it stands, up to 32. | Doubles each ball it stands (Growth 2), up to 32. | same | Teaches Growth on the pin everyone reads |
| Runner | Advances two rows a ball and grows ×4, up to 32. | Advances two rows a ball. Growth 4, up to 32. | Growth 5 / 6 | Growth word, no `×` |
| Anchor | Never advances. Doubles up to 32. | Never advances. Growth 2, up to 32. | Growth 3 / 4 | Same |
| Glass | Grows ×3 a ball, up to 81. Falls if any pin touches it. | Growth 3, up to 81. Falls if any pin touches it. | Growth 4 / 5 | Same |
| Huddle | Knocked-down pins return around it. When it falls with 3 pins next to it: that ball +1×. | Fallen pins come back around it. When it and 3+ pins next to it fall: +1 Mult. | +2 / +3 Mult | "falls with 3 pins next to it" could mean *standing* pins. The code counts pins next to it that fell. |
| Crown ⚠ | A strike is ×3, not ×2, if it stood on the front two rows. Two Crowns there: ×4. | Strike, with it on the front two rows: +1 Mult. Two Crowns count at most. | +2 / +3 Mult (drop "counts as two Crowns") | "×3" is wrong with Lane bell, Strike night, Chain, Fresh rack and Harvest bell. The two-Crown limit was missing. |
| Crowd | Each ball that knocks pins down while it stands: +1 per other pin standing, up to +6. Only one Crowd pays a ball. | Left standing: +1 point per other standing pin, up to +6. One Crowd pays a ball. | +9 / L3 "+1½ points per…, up to +12" | Trigger keyword cuts 8 words. "point" says it gets Mult. |
| Bumper | Only the ball knocks it down. Each pin that bounces off it: +1×, up to +2×. | Only the ball knocks it down. +1 Mult per pin that bounces off it, up to +2. | up to +3 / +4 | Notation |
| Kingpin | Knock down only this pin: also score the standing pins' value, up to +40. | Knock down only this pin: add the standing pins' value to the score (no Mult), up to 40. | 60 / 80 | It's the one piece that adds to the score directly. Say so. |
| Mirror | After each ball, it matches the best pin next to it, if that's more. | keep | keep | Clear |
| Twin | Comes back worth half the best pin that fell with it, up to 16. | keep | keep | Clear |
| Echo | When it falls, pins next to it that fell on the same ball score twice. | When it falls, fallen pins next to it score again. | within 1½ / 2 spaces; L3 adds "+1 Mult." | "score again" ≠ Mult; −4 words |
| Encore | Knock it down on ball 8, 9 or 10: every pin that fell scores twice. | Knock it down on ball 8, 9 or 10: every fallen pin scores again. | ball 7–10 / 6–10 | Same term as Echo |
| Ringer | When it falls, standing pins next to it score their value too. They stay up. | keep | within 1½ / 2 spaces; L3 adds "+1 Mult." | Clear |
| Sleeper | When it falls: +1× for each ball it stood, up to +3×. Gutter balls don't count. | When it falls: +1 Mult per ball it was left standing, up to +3. | up to +4 / +5 | The keyword takes in the gutter clause (the code counts balls that knocked pins down) |
| Runaway | Crossing the red line, it scores its value instead of costing it. | When it crosses the red line, it adds its value to the score instead of costing it. | twice / three times its value | "adds to the score" (after Mult, like the cost) |
| Tall | Pins next to it can grow past 32, up to 128. | keep | within 1½ / 2 spaces | Clear |
| Veteran | Each time it falls, it comes back worth 1 more, for the rest of the run, up to 6. | keep | up to 8 / 10 | Clear |
| Trophy | When it falls: +1× for every 4 strikes this run, up to +5×. | When it falls: +1 Mult per 4 strikes this run, up to +5. | +6 / +7 | Notation |
| Grudge | Each pin that crosses the red line this run adds 1 to it. When it falls it scores that much on top, up to +8. | When it falls: +1 point per pin that has crossed the red line this run, up to +8. | +10 / +12 | Trigger first; 22 → 17 words |
| Pennant | The first time it falls in a game: +1× for each boss beaten this run. | First time it falls in a game: +1 Mult per boss beaten this run. | L2 "+1 Mult, plus 1 per boss beaten this run." L3 "+2 Mult, plus 1 per…" | Notation. (Code: `floor(run.game/3)`. I didn't check that it equals bosses beaten at every point.) |
| Fuse | Crossing the red line costs nothing. After a ball that knocked pins down, it also doubles every standing pin. | Crossing the red line costs nothing. After a ball that knocks pins down, it doubles every standing pin. | "triples" / "quadruples" | One-off boosts use verbs, not `×` |
| Burner ⚠ | The first time it falls in a game, that ball scores ×2, and it's out for the rest of the game. | First time it falls in a game: +1 Mult. Then it's out for the game. | +2 / +3 Mult | "×2" is +1 (a strike with Burner is ×3). The L2 "×3" is +2. |
| Gutter pin | Gutter ball: it falls, and the standing pins next to it score their full value. | Gutter ball: it falls, and standing pins next to it score their value. | within 1½ / 2 spaces; L3 adds "+1 Mult." | "full" adds nothing |
| Target | Hit it first with the ball: that ball +1×. | The ball hits it first: +1 Mult. | +2 / +3 Mult | Trigger first; notation |
| Landslide | When it falls with 5 or more other pins: that ball +1×. | When it falls with 5+ other pins: +1 Mult. | +2 / +3 Mult | Notation |
| Fading | When it falls: that ball +1×. After 6 falls it's a plain pin. | When it falls: +1 Mult. After 6 falls it's a plain pin. | +2 / +3 Mult | Notation |
| Savings | Each ball that knocks pins down while it stands: +$1, up to $2 a game. | Left standing: +$1, up to $2 a game. | $3 / $4 | Keyword; 15 → 7 words |
| Furnace | Each power you sell adds 2 to the value it starts each game and comes back at, up to 6. | Each power you sell: +2 to the value it starts and comes back at, up to 6. | up to 8 / 10 | Trigger first |

Retired pins (still shown in old saves): Slow pin "Advances every other ball. Growth 2, up to 64." · Spark pin, same as the Spark power · Shield pin, same as the Shield power · Bomb pin, same as the Bomb power · Rent pin "Left standing: +2 points. Never grows. Crossing the red line costs nothing." (drop "Counts as a Rent pin") · Fare pin keep.

### Powers

| Power | Current 1 copy | Proposed 1 copy | Short label: current → proposed | "More" line | Why |
|---|---|---|---|---|---|
| Quick growth ⚠ | Grows ×3 a ball instead of ×2, up to 64. | +1 Growth, and it can grow up to 64. | grows ×3 → **+1 Growth** | Each copy: +1 more Growth. | "×3 instead of ×2" is wrong on Runner, Glass and levelled Anchor (code: +1 to whatever rate the pin has) |
| Head start | Starts each game worth 4, and returns worth 4 after it's knocked down, instead of 1. | Starts each game and comes back worth 4, not 1. | returns at 4 → **comes back at 4** | keep | 17 → 11 words |
| Spark ⚠ | Knock it down on its first ball up: that ball scores ×2 (a strike ×3). | Knock it down on its first ball on the lane: +1 Mult. | ×2 if down on first ball → **+1 Mult on first ball** | Twice on a pin: within its first 2 balls. Three times: 3. Two Sparks count a ball at most. | "(a strike ×3)" is wrong with Lane bell, Strike night, Crown, Chain and Fresh rack (a first-ball strike is ×5) |
| Lantern ⚠ | While it stands, pins next to it grow one step faster: ×2 becomes ×3. | While it stands, pins next to it get +1 Growth. | neighbours grow faster → **neighbours +1 Growth** | keep | "×2 becomes ×3" is wrong next to any pin that isn't Growth 2 (Runner 4 → 5). "One step" was undefined. |
| Slow ⚠ | Advances only every 2nd ball. Still doubles every ball. | Advances only every 2nd ball. Still grows every ball, up to 64. | keep | keep | "doubles" is wrong on non-Growth-2 pins. The 64 cap was missing (a dropped condition). |
| Shield | Stands through one hit. A save: that ball +1×, and it scores three times its value. Resets each time it's knocked down and returns. | Stands through 1 hit. When it does: +1 Mult, and it scores three times its value. Refills when it comes back. | stands through 1 hit, scores → **stands through 1 hit** | keep | No "save" noun. 26 → 22 words. |
| Bomb | When it falls, the pins next to it fall too and score half again. | When it falls, pins next to it fall too and score 1½ times their value. | keep | keep; L2/L3 "within 1½ / 2 spaces" (drop "under … away") | "half again" was ambiguous |
| Rent | While it stands, each ball that knocks pins down: +half its value, at least +5. | Left standing: + half its value in points, at least 5. | +half its value a ball → **standing: +½ its value** | keep | Keyword |
| Fare | Knock it down on the front row: +$1, up to $3 a game. | keep | keep | keep | Clear |
| Untouched | Left standing while 5 or more pins fall: that ball +1×. | Left standing while 5+ pins fall: +1 Mult. | stands, 5+ fall: +1× → **stands, 5+ fall: +1 Mult** | keep | Notation |
| Pull back | When it falls, standing pins next to it go back two rows. | keep | keep | keep; L2/L3 "within" | Clear |

### Gear

| Gear | Current | Proposed | Why |
|---|---|---|---|
| Lane bell ⚠ | Strikes are ×3, not ×2. | Strike: +1 more Mult. | "×3" is wrong on a game's first ball (×5) and with Chain or Crown |
| Strike chain ⚠ | Strikes in a row climb: ×2, ×3, ×4, up to ×5. | Strikes in a row: +1, +2, then +3 more Mult. | The totals are wrong with Lane bell, Strike night and Fresh rack |
| Home rack | Once a game: after a strike, pins return as the full triangle. | Once a game: after a strike, pins come back as the full triangle. | "comes back" |
| Overtime | 12 balls a game, but pins that cross the red line cost double. | keep | |
| Last stand ⚠ | A pin about to cross the red line waits one ball on it and doubles once more. | A pin about to cross the red line waits one ball on it and grows once more. | "doubles" is wrong on non-Growth-2 pins |
| Hothouse | Pins on the front two rows grow ×3, not ×2. | Front two rows: pins that would double triple instead. | No `×`. The code only turns a 2 into a 3. |
| Catch net | The first pin to cross the red line each game costs nothing. | keep | |
| Harvest bell | Strikes are ×1, but ×5 on a game's last two balls. | Strikes add no Mult, except +4 on a game's last two balls. | Notation. See §4: it also silently cancels Lane bell, Strike night and Fresh rack. |
| Rebound | After a strike, pins return worth half what they fell at. | After a strike, pins come back worth half what they fell at. | "comes back" |
| Full front ⚠ | A strike's ×2 goes up 1 for each front-row pin it takes, up to ×6. | Strike: +1 Mult per front-row pin it takes, up to +4. | "up to ×6" is wrong with Lane bell or Strike night (the code caps the add at +4) |
| Steady hands / Slow breath / Strong wrist | (throw feel) | keep | |
| Rush | Pins advance two rows a ball. A pin that advances grows twice. | keep | |
| Brake | Once a game: press Brake, then throw. Pins grow but don't advance that ball. | keep | |
| Deep net | Three a game: a pin that crosses the red line costs nothing. Replaces Catch net. | keep | |
| Short strike | Knock down every pin in front of the back row: it counts as a strike. | keep | |
| Seed | Twice a game: after a strike, the whole rack comes back worth at least 2. | keep | |
| Wedges | Three a game: tap a pin, then Hold. It doesn't advance this ball. | keep | |
| Live wood / Dead wood | … | keep | |
| Front line ⚠ | Clear the front row (2+ pins) without a strike: ×2. | Clear the front row (2+ pins) without a strike: +1 Mult. | "×2" is +1, so it's wrong next to any other add |
| Open roof | Pins and powers that add to a ball's × can take it to ×10, not ×6. | Mult cap 10, not 6. | Names the cap with the term the glossary uses |
| Split pick ⚠ | Knock down just two pins with a gap between them: ×2. | Knock down just two pins with a gap between them: +1 Mult. | Same as Front line |

### Balls
All keep. None of them mention scoring. (Plastic, Reactive and Drop are clear as written.)

### Bosses

| Boss | Current | Proposed | Why |
|---|---|---|---|
| Short line, Sweep bar, Bolted rack, Rising tentacle, Pin quota, Pickpocket, Early close, Shuffle, One side | … | keep | Clear |
| Flat rate | Multipliers count half: a strike is ×1.5, not ×2. | All Mult added counts half: a strike gives +½. | Code: `1 + (m−1)/2`. That's exactly "adds count half". |
| Cold lane | Nothing grows faster than ×2 a ball. | No pin grows faster than doubling. | No `×` for growth |
| Gutter fine | A ball that knocks nothing down costs 20. | keep | |
| Low ceiling | No ball scores more than ×3. | Mult can't go above 3. | "scores more than ×3" mixes score and Mult |
| Steep toll | A break-through costs three times its value. | A pin that crosses the red line costs three times its value. | One term |
| Single count | Pins score only their own value: no bonus points. | Fallen pins score only their own value. Nothing scores again or adds points. | "bonus points" is never defined. The code also cancels Kingpin, Runaway and the level-3 +1 Mult. |
| "Hard on" tags | "ripening", "late harvests" | "growing pins", "big late pins" | "ripening" and "harvest" aren't rule words anywhere else |

### Conditions

| Condition | Current | Proposed | Why |
|---|---|---|---|
| Strike night ⚠ | A strike scores ×3. | Strike: +1 more Mult. | "×3" is wrong with Chain, Crown and Fresh rack. With Harvest bell it does nothing (§4). |
| Fresh wood | Pins come back worth 2. | keep | |
| Late harvest | Balls 8 to 10 score double. | Balls 8 to 10: ×2 Mult. | The one true multiply, written the Balatro way. "Score double" is slightly wrong because Kingpin and Runaway (added after Mult) aren't doubled. |
| Soft line | A pin that breaks through costs half. | A pin that crosses the red line costs half. | One term |
| Warm start | Pins grow ×3 for the first three balls. | First three balls: every pin at least triples. | Code: `max(rate, 3)`, so a Runner stays at 4 |

### Walkthrough and lane tips (scoring lines only)

| Line | Current | Proposed | Why |
|---|---|---|---|
| advance | Pins you miss stay up. Each ball they advance a row and double. Fallen pins come back at the back. | keep | |
| redline | A pin that crosses the red line costs you its value. A red number crosses next ball. | keep | |
| score | Knock pins down to score their value. Reach the target and the game ends early. | keep | |
| strike ⚠ | Knock every pin down at once for a strike: that ball scores ×2. | Knock every pin down for a strike: +1 Mult (+3 on a game's first ball). | A first-ball strike is ×4 (Fresh rack is always on and explained nowhere). This line also introduces "Mult". |
| (new, score card) | — | `points × Mult` as labels under the two boxes, the first time Mult is above 1 | The one place Mult is defined, at the moment it means something |
| Lane tip: strike ⚠ | Knock every pin down for a strike: that ball scores ×2. | Same as the walkthrough strike line | Same |
| Lane tip: advance | Standing pins advance and double. | keep | |
| Lane tip: red line | Past the red line, a pin costs you its value. | keep | |

---

## 3. Score card and in-play notes

The habit that matters most: **in Balatro you can watch the score being built.** Copy that.

- **The card shows `points × Mult`** as two boxes (cream × orange) that fill while the pins pop, then the product. The lane already pops `+4` in cream on pins and `×7` in orange on the ball. Give those two colours names on the card.
- **The Mult notes add up to the ×.** List `Strike +1 Mult` as a note so that 1 + the notes = the shown `×7`. A player can then check the sum, and every note teaches the notation.

| Kind | Note format | Examples (current → proposed) |
|---|---|---|
| Adds to Mult | `<source> +N Mult` (orange) | `Spark +` → `Spark +1 Mult` · `Burner ×2` → `Burner +1 Mult` · `Front line ×2` → `Front line +1 Mult` · `Seven-ten ×2` → `Seven-ten +1 Mult` · `Down the board ×3` → `Down the board +2 Mult` · `Picket fence ×2`, `Late frame ×3`, `Carry ×2`, `Clean pick ×`, `Called shot ×`, `Split pick ×` → all `+N Mult` (the code adds N−1) · `Bell +1×` → `Lane bell +1 Mult` · `Harvest ×5` → `Harvest bell +4 Mult` · `Strike night` → `Strike night +1 Mult` · `Echo L3 +1×` → `Echo +1 Mult` |
| New: the strike itself | `Strike +1 Mult` | so the notes sum to the shown × |
| Real multiply | `<source> ×N Mult` | `Late harvest ×2` → `Late harvest ×2 Mult` |
| Limits on Mult | `<source>: Mult N` | `Low ceiling ×` → `Low ceiling: Mult 3` · new `Cap: Mult 6` when the cap held a ball back · `Flat rate` → `Flat rate: adds count half` |
| Points (before Mult) | `<source> +N` (cream) | `Echo +12` · `Crowd +4` · `Rent +8` · `Shield +24`: keep |
| To the score (after Mult) | `<source> +N score` | `Kingpin +40` → `Kingpin +40 score` · `Runaway +16 score` · `Gutter fine −20 score` |
| Money | `+$N` | keep |
| State | plain words | `Fading spent` → `Fading: now plain` · `Burner out` (new, once) |

---

## 4. Top 5 changes, and the rules that are too complex for one line

### Top 5 by impact on a new player
1. **Write every addition to the ball's multiplier as `+N Mult`.** This kills "that ball scores ×2" and "a strike is ×3". It fixes 11 lines that are wrong today (Spark, Burner, Crown, Lane bell, Strike chain, Full front, Front line, Split pick, Strike night, the walkthrough strike line and lane tip) without adding words.
2. **Give pin growth its own word (Growth N) and never write it with `×`.** This removes the collision with the ball's ×. It also fixes Quick growth, Lantern, Slow and Last stand, which are wrong on any pin that doesn't double.
3. **Show `points × Mult` on the score card, with notes that add up to the shown ×.** This is the one-time teach for Mult, done by showing instead of telling.
4. **Use the "Left standing:" trigger and "score again".** Together they make Crowd, Savings, Rent and Sleeper about half as long, and they remove "while it stands" and "scores twice".
5. **Make the strike line tell the truth: "+1 Mult (+3 on a game's first ball)".** Fresh rack doubles the first-ball strike and is explained nowhere, so a new player's first ×4 contradicts the tutorial.

### Design problems (the text can't fix these)
- **The ×6 cap follows no rule a player can guess.** It caps Untouched, Front line and Burner, but not Spark or Shield (powers like Untouched), not the level-3 Echo/Ringer/Gutter +1, and not anything tied to strikes. It also never lowers a ball: after Chain takes a strike to ×5, a +3 piece gives only +1. No per-piece wording carries this. Suggestion: pick one rule a player can say back, such as "pieces cap Mult at 6, strikes don't", and apply it to Spark, Shield and the level-3 bonuses too. Or drop the cap. Until then, the `Cap: Mult 6` log note is the only honest place for it.
- **Harvest bell silently replaces Lane bell, Strike night and Fresh rack.** Its line can't also say that. Suggestion: make it add (+0 / +4 on top of the normal strike), or block buying it alongside Lane bell.
- **Kingpin is the one piece that adds to the score after Mult.** Every other gain from knocking pins down is multiplied. If it became points, "to the score" would only ever mean the red line, and "(no Mult)" could go.
- **Pennant's "per boss beaten"** is computed from the game number (`floor(run.game/3)`). I didn't verify it matches bosses beaten during a boss game. Check it before trusting the text.
