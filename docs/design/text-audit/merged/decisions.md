# Merged rule text: decisions

Inputs: the three writer rewrites, five blind new players (round 1), and the code where writers disagreed. Outputs: `corpus-mult.md` and `corpus-multiplier.md` (identical except the notation in table 1), `changes.md`.

## 1. The only thing the two corpus files vary

| Concept | Mult variant | Multiplier variant | From |
|---|---|---|---|
| Add to the ball's multiplier | `+1 Mult` | `multiplier +1` | card-roguelike / plain-language |
| Strike gear's extra add | `+1 more Mult` | `multiplier +1 more` | merge |
| The one real doubling (Late harvest) | `×2 Mult` | `multiplier ×2` | card-roguelike; plain variant keeps "×2" so the word "double" stays a pin word |
| Its size | `Mult 6`, pops `×7` | `×6`, pops `×7` | both |
| Named in definitions | `Mult` | `the ball multiplier` | plain-language |
| Short labels and log notes | `+1 Mult` | `mult +1` (only place it's shortened) | plain-language |
| The stop | `Stops at Mult 6.` | `Stops at multiplier ×6.` | rules-notation's grey line, shortened |
| Outside it | `with no Mult` | `with no multiplier` | card-roguelike |

Rejected: rules-notation's "ball ×+1" (new punctuation to learn; it is a third variant if Josh wants one).

## 2. Shared vocabulary (one meaning each)

| Term | Means | Replaces | From · why |
|---|---|---|---|
| **points** | Values of pins that fell, plus what pins and powers add. Multiplied. | "bonus points", "scores" for extras | all three |
| **count again** | That pin's value is added once more, before Mult | "scores twice" (read as ×2 by all five players) | rules-notation · shortest phrase that can't read as Mult |
| **count 1½ times** | Bomb's blasted pins | "score half again" (idiom; 3 of 5 players stalled) | plain-language |
| **Growth N** | A standing pin's value is multiplied by N each ball. `+1 Growth` adds a step. Never written with ×. | "grows ×3", "×2 becomes ×3", "instead of ×2" | card-roguelike · stacks honestly (Quick growth and Lantern add to any rate; four lines were wrong because they assumed ×2). Rejected "value ×4" (uses ×) and "4-fold" (hard for ESL). |
| **doubles** | Pin growth only (Plain pin, walkthrough, Fuse) | "double" for the ball | merge rule: no growth word or symbol is ever used for the ball's multiplier |
| **up to N** | A limit on a value or on an add | — | all |
| **Stops at Mult 6** | This piece adds nothing past Mult 6 (it never lowers a ball already higher) | Open roof was the only mention | rules-notation (per-piece line) · every player flagged the hidden cap |
| **next to it** | The touching spots, up to six | "neighbours" (kept only in short labels) | all three |
| **within 1½ / 2 spaces** | Level 2/3 reach; a space is one pin gap | "under 1½ spaces away" | card-roguelike · Bomb and Pull back say **1⅓ / 1⅔**, their true reach (design problem 9) |
| **Left standing when pins fall:** | This ball knocked pins down and this pin is still up | "each ball that knocks pins down while it stands" | rules-notation · self-explaining; card-roguelike's bare "Left standing:" needed a tap keyword |
| **While it stands,** | Ongoing, only while this pin is up (Lantern, Tall) | — | rules-notation |
| **its first ball** | The first ball each game and after each time it comes back | "first ball up" (4 of 5 players asked) | merge; spelled out in a bracket on Spark |
| **comes back** | A fallen pin returns on the back row, worth 1 unless said | "returns" | plain-language, card-roguelike · the walkthrough already says it |
| **crosses the red line** | Advances past it; costs its value | "breaks through", "break-through" | all three |
| **red-line row** | The row of spots just before the red line; "the one behind it" for two rows | "front row", "front two rows" | merge · the bowler reads "front" as the head pin, and it is a lane position, not a pin. Anchored to the line players already know. |
| **back row** | The row farthest from the bowler, where pins come back | — | kept; bowlers already say it |
| **advance** | Pins move toward the bowler | (never "step") | Josh |
| **counts** | Gives its effect on this ball | "pays" (read as money) | plain-language |
| **since you got it** | While this pin has been in your rack (Trophy, Grudge, Furnace) | "this run" (wrong: a pin bought late counts from then) | merge (code) |

## 3. Sentence shapes per trigger

Effect never states a resulting ×; it states the add. No bracketed "(×3)" totals, because those are what broke Q3 (Spark and Lane bell both said "×3").

| Trigger | Shape | Example |
|---|---|---|
| Falls | `When it falls[ condition]: effect.` | When it falls with 5 or more other pins: +1 Mult. |
| Ball hit | `The ball knocks it down first: effect.` | Target |
| First fall in a game | `First time it falls in a game: effect.` | Burner, Pennant |
| Ball number | `Knocked down on ball N or later: effect.` | Encore |
| Per ball, standing | `Left standing when [N or more] pins fall: effect.` | Crowd, Rent, Savings, Untouched |
| Ongoing | `While it stands, effect.` | Lantern, Tall |
| Red line | `When it crosses the red line, effect.` | Runaway |
| Comes back | `Comes back worth N.` / `Starts each game and comes back worth N.` | Twin, Head start |
| Run counter | `When it falls: +1 X for each Y since you got it, up to N.` | Trophy, Grudge |
| Strike gear | `Each strike: +1 more Mult.` | Lane bell, Strike night |
| Conditional level-3 bonus | `If any do: +1 Mult.` | Echo, Ringer, Gutter L3 |
| Tail lines, in order | dupes (`Only one X counts per ball.` / `At most two X count.`), then `Stops at Mult 6.` | Huddle |

## 4. Stacking: how it is stated

| Fact | Where it is said |
|---|---|
| Mult starts at 1; every +Mult adds; nothing multiplies Mult except ×2 Mult | Walkthrough strike line ("+1 Mult, so the ball scores ×2"), the Mult-adds-up lane tip, score card line 2 |
| The 6 stop | On each of the 12 pieces it holds; score card line 3; Open roof |
| ×2 Mult comes after the stop | Score card line 4 |
| Kingpin after Mult | Kingpin card ("with no Mult"), score card's third box and line 5, log note |
| Same pin twice | Default "both count" on score card line 6; the exceptions on the 14 cards they apply to |
| Harvest bell overrides | Its own card |

Answers the player tests now get from the text: Q3 Spark + Lane bell strike = 1+1+1+1 = ×4 (120). Q7/Q14 Burner or Front line + Target = ×3. Q15 Lane bell strike + Trophy +2 + Burner L2 +2: 3, then the two capped pieces stop at 6 → 240.

## 5. Where one-time explanations live

| What | Where | Show, not tell |
|---|---|---|
| Mult and the first-ball ×4 | Walkthrough **strike** line (and the same lane tip) | ×N pop on the lane |
| Mult adds up | Lane tip, first ball with two or more adds | the log notes sum to the ×N |
| Order of operations, 6 stop, Kingpin, dupes default | **How a ball scores** (tap the score card; walkthrough **card** line points there) | score card equation every ball |
| Growth | Plain pin "(Growth 2)"; lane tip the first time a pin with Growth above 2 is on the lane | the Next preview |
| Reach ("next to", spaces) | No text | Recommended: ring the pins a tapped pin reaches (not in the game today; the corpus does not mention it) |
| Fallen pins' worth | Walkthrough **advance** ("worth 1") | — |

## 6. Score card and log notes

- Card after each ball: `24 × 3 + 40 = 112`, labels `points · Mult · no Mult · ball`; then it folds to the total. The third box only shows when Kingpin paid.
- Lane pops: `+4` at a pin (points); `+1 Mult` at a pin that adds; `×7` once on the ball (total); Kingpin's `+40` after the × pop, in another tint.
- Log notes: `<source> +N` points · `<source> +N Mult` adds (a `Strike +1 Mult` note is added so notes sum to the ×N) · `Late harvest ×2 Mult` · `Cap: Mult 6` when the stop held a ball back · `Low ceiling: Mult 3` · `<source> +N, no Mult` · `+$N` · `Fading: now plain`. Today's `Burner ×2`, `Front line ×2`, `Clean pick ×3` and the rest become `+N Mult` (they were always adds).

## 7. Facts settled against the code (where writers disagreed or missed)

| Question | Answer | Writers |
|---|---|---|
| Slow power raises the limit to 64? | No; only Quick growth (and Tall) do. The 64 was the retired Slow pin. | card-roguelike was wrong |
| Fuse doubles after every ball? | Only when the Fuse itself crosses, after a ball that knocked pins down; capped at each limit | card-roguelike missed |
| Pennant "per boss beaten" | Game index ÷ 3 (games count from 0) = bosses beaten, during a boss game too | card-roguelike unsure; holds |
| Huddle | 3 or more pins next to it that also fell; pays once at its best level | rules-notation, card right |
| Trophy, Grudge, Furnace | Count only while the pin is in your rack | none caught it |
| Encore, Late harvest | "Ball 8 or later": Overtime's balls 11-12 count | none caught it |
| Shield | Its +1 Mult is once a ball, whatever the number of Shields | none caught it |
| Bomb / Pull back reach | 1, 1⅓, 1⅔ spaces (not 1½, 2) | rules-notation, plain right |
| Lantern | Each Lantern reaching a pin adds +1 Growth; copies only widen reach | rules-notation, plain right |
| Warm start, Hothouse | Only pins that double change (Runner keeps 4); they don't stack (design problem 5) | plain, card right on Warm start |
| Fresh wood | "At least 2": Head start pins stay higher | none |
| Last stand | The waiting pin grows at its own rate that ball, not "once more" | rules-notation, plain right |

## 8. Length

Pin and power callouts: 87 of 120 at 20 words or fewer in both variants; the longest are Huddle and Fuse L3 at 29 words. Design problems 1 and 2 would take 4 to 10 words off the 33 longer ones.
