# Pin types and powers: do they work, and can you see them?

Audit of 29 November 2026 of `labs/advancing-ten-pin/index.html` (the game). Nothing in the game was changed. Scope: the twelve pin types, the two lab pins, the ten powers, how they stack, and the caps.

**Short answer.** Most of the numbers are right. Four things do not do what their text says, and five texts do not describe what the game does. Almost nothing a pin type or power does is shown on the pin: a power gets one coloured pop the first time ever it acts and never again, a pin type gets none at all, and the scoring ones appear only as a small text note in the score toast.

## What was run

| Tool | What it does | Result |
|---|---|---|
| `node tools/powers-test.js [page]` | 149 checks through the page's own `advance`, `scoreAdv`, `tick` and `resolve` under jsdom. Expected numbers come from the text. | **149 tests, 18 fail** (11 from four bugs, 7 from five text mismatches). Exit code 1 until they are fixed. |
| `node tools/powers-visibility.js [page]` | Plays the same ball twice for each piece on a fresh page with tips on and records the lane moment, the toast notes and any other pops. | Table in section 3. |

Both default to the real page and take another path as the first argument. They were run against a copy taken at the start of the audit (the win card and Run over screen were being rebuilt at the time) and once against the live file, with the same result.

Not run, and it matters: no screenshots were taken and nothing was looked at in a browser, so every statement about what is drawn comes from reading the drawing code and from the visibility probe, not from pixels. Motion cannot be judged this way. Real touch input has no automated coverage. `npm test` and the bots were not run (nothing they cover was changed).

Words used below: a **space** is the distance between two pins side by side in a row (69 lane units, two columns). Rows are 60 apart. "Next to" means the six closest spots: 60 or 69 away.

## 1. Text against code

Where they are defined: `PINS` and `POWERS` (text), `PT` (per-type rules), `grow`, `lantern`, `mkPin`, `refill`, `advance`, `scoreAdv`, `oddScore` (all between `//SIM-START` and `//SIM-END`), `tick` (Shield and Bomb when a pin falls), `resolve` (Fare's $3 a game). A pin's card shows the type's text, then one line per power from `pwText2`, which counts the powers on the pin and does not count the type.

### Pin types

| Piece | Text shown | What the code does | When | Agree? |
|---|---|---|---|---|
| Plain pin | Doubles each ball it stands. | Advances one row and ×2 each ball, to 32 at most. | Advancing | Yes. The 32 limit is not in the text. |
| Slow pin | Advances every other ball but doubles every ball, up to 64. | Holds on its 1st ball up, advances on its 2nd, and so on; ×2 every ball; cap 64. The count restarts when it returns. | Advancing | Yes |
| Spark pin | Knock it down on its first ball up: that ball scores ×2 (a strike ×3). | +1 to the ball's × if it falls having stood no ball since the game started or since it returned. At most two Sparks count on a ball. | Ball scored | Yes |
| Shield pin | Takes one hit without falling. Resets each time it's knocked down and returns. | In `tick`, a pin that has just gone down with a shield left is stood back on its spot and the shield drops by one. Holds against a pin or a Bomb. **Against the ball it does not hold**: the ball is still touching, hits it again on the next 1/240 s, and it falls on the same ball. | Falling | **No (bug 1)** |
| Runner pin | Advances two rows a ball and grows ×4. | Two rows a ball (one if a pin is in the way), ×4, to 32 at most. From row 3 it breaks through. | Advancing | Yes. The 32 limit and "breaks through a row early" are not in the text. |
| Anchor pin | Never advances. Doubles up to 32. | Zero rows; ×2; cap 32; never breaks through. | Advancing | Yes |
| Glass pin | Grows ×3 a ball, up to 81. Falls if any pin touches it. | ×3, cap 81. Falls to a pin closing at 20 or more (a Plain pin needs 62). A pin stops sliding at 14, so only a touch in the last instant of a slide leaves it up. | Advancing, falling | Yes, near enough |
| Bomb pin | When it falls, the pins next to it fall too. | The moment it falls, every standing pin within 75 falls and is thrown outward. Bolted pins are skipped; a Shield takes it as a hit; a Bomb it fells goes off too. **A Pegged pin falls to it.** | Falling | Yes for the Bomb. See bug 2 for the Pegged pin. |
| Huddle pin | Knocked-down pins return in a tight group around it. | Returning pins are still placed as far back as they fit, in random columns. The only change: a spot within 90 of a standing Huddle may be 40 from another pin, not 68. Measured over 200 returns of four pins: 1.8 of 4 land within 90 of a Huddle on the back row, against 1.57 for a Plain pin in the same place; 0 of 4 when it stands on row 2 or further forward. | Advancing (returns) | **No (bug 3)** |
| Crown pin | A strike is ×3, not ×2, if it stood on the front two rows. Two Crowns there: ×4. | On a strike, +1 to the × per Crown that fell from row 3 or 4, two at most. | Ball scored | Yes |
| Rent pin | +2 points each ball that knocks pins down while it stands. Never grows. Breaking through costs nothing. | +2 to the points if it stands and anything fell. Growth ×1. Break-through cost 0. All Rent together is held to +8. The +2 is added before the ball's ×, so a ×2 ball makes it 4. **It does grow** with Quick growth on it (its card says so: "×2 a ball instead of ×1") and next to a Lantern (nothing says so). | Ball scored, advancing, break-through | Mostly. **Mismatch D** for the Lantern. |
| Crowd pin | Each ball that knocks pins down while it stands: +1 per other pin standing, up to +6. Only one Crowd pays a ball. | If any Crowd stands and anything fell: + (pins standing − 1), 6 at most, once. Added before the ×. | Ball scored | Yes |
| Fare pin | Knock it down on the front row: +$1, up to $3 a game. | `scoreAdv` counts $1 if it fell from the front row (row 3 under Short line). `resolve` pays only what is left of $3 for the game. The toast note is written before the limit is applied. | Ball scored | Pays correctly. **Mismatch E**: the toast still says "Fare +$1" when nothing is paid. |
| Pegged pin (lab) | Only the ball knocks it down. Pins bounce off it. | A pin hitting it never fells it (`knockAt` returns 1e9) and bounces off. **A Bomb fells it.** | Falling | **No (bug 2)** |
| Kingpin (lab) | Knock down only this pin: also score the standing pins' value, up to +40. | If it is the only pin that fell: + the value of every pin left, 40 at most, added after the ×. | Ball scored | Yes |

### Powers

| Power | Text shown (once on a pin; the small line under it) | What the code does | When | Agree? |
|---|---|---|---|---|
| Quick growth | Grows ×3 a ball instead of ×2. *Twice on a pin: ×4. Three times: ×5.* | +1 to the pin's growth × per copy (so ×5, ×6, ×7 on a Runner; ×2 on a Rent pin). The card's numbers follow the type. | Advancing | Yes |
| Head start | Starts each game worth 2, and returns worth 2 after it's knocked down, instead of 1. *Twice on a pin: 4. Three times: 8.* | Start and return value 2, 4, 8; also after breaking through. | Game start, return | Yes |
| Spark | Knock it down on its first ball up: that ball scores ×2 (a strike ×3). *Twice on a pin: within 2 balls. Three times: 3. Two Sparks in one ball: ×3; more still count as two.* | Live while it has stood fewer balls than it has Spark copies. +1 to the × per live pin that falls, two at most. On a Spark pin the power adds nothing (see stacking). | Ball scored | Yes |
| Lantern | While it stands, pins next to it grow one step faster: ×2 becomes ×3. *More on a pin: reaches further.* | Each standing Lantern pin within reach (80, 115, 150 for one, two, three copies; measured from where pins stood before advancing) adds +1 to a pin's growth ×. Two Lantern pins reaching one pin add +2. It does not light itself. | Advancing | Yes. Two Lanterns adding up is not in the text. |
| Slow | Advances only every 2nd ball. Still doubles every ball. *Twice on a pin: every 3rd ball. Three times: never.* | As written; the cap stays the type's (32 on a Plain pin). On a Slow pin the type counts as one more copy. | Advancing | Yes alone. **Mismatch C** on a Slow pin. |
| Shield | Takes one hit without falling. Resets each time it's knocked down and returns. *Twice on a pin: 2 hits. Three times: 3.* | Charges = copies (+1 on a Shield pin). Same fault as the Shield pin: one ball takes every charge in consecutive ticks and the pin falls. | Falling | **No (bug 1)** |
| Bomb | When it falls, the pins next to it fall too. *More on a pin: wider.* Twice: "pins up to 1½ spaces away". Three times: "pins up to 2 spaces away". | Reach 75, 100, 125 (a Bomb pin counts as one more copy). 1½ spaces is 104 and 2 spaces is 138, so a pin three columns along the row is missed by two Bombs and a pin four columns along is missed by three. | Falling | **Mismatch A** (reach), **mismatch B** (on a Bomb pin) |
| Rent | +2 points each ball that knocks pins down while it stands. *Twice on a pin: +4. Three times: +6. All your Rent together pays at most +8 a ball.* | +2 per copy on each standing pin (a Rent pin counts as one more), +8 at most in total, added before the ×. | Ball scored | Yes |
| Fare | Knock it down on the front row: +$1, up to $3 a game. *Twice on a pin: $2. Three times: $3.* | $1 per copy (a Fare pin counts as one more) when it falls from the front row; $3 a game in `resolve`. | Ball scored | Pays correctly. **Mismatch E** in the toast. |
| Tap (lab) | If it's the only pin left standing, that ball scores ×3. | If exactly one pin is left, it carries Tap and something fell: +2 to the ×. More copies add nothing. | Ball scored | Yes |

### Stacking and caps

| Rule | Code | Tested |
|---|---|---|
| A power on a pin of the same-named type | Slow, Shield, Bomb, Rent and Fare add to the type (Slow pin + Slow = every 3rd ball; Shield pin + Shield = 2 hits; Bomb pin + Bomb = reach 100; Rent pin + Rent = +4; Fare pin + Fare = $2). **Spark on a Spark pin adds nothing**: the pin is live on its first ball only and counts as one Spark. The card never says which of these happens. | Yes |
| Crowd +6, one Crowd a ball | As documented. | Passes |
| All Rent at most +8 a ball | As documented, types and powers together. | Passes |
| At most two Sparks a ball | As documented, types and powers together. | Passes |
| No pin past 32 | Holds for everything except the two types whose own text says otherwise (Slow pin 64, Glass pin 81). Quick growth, Lantern and Head start cannot push past a type's cap. | Passes |
| Cold lane: nothing faster than ×3 | Growth × is cut to 3 after Quick growth and Lanterns are added. | Passes |
| Flat rate: multipliers count half | × becomes 1 + (× − 1)/2. Rent, Crowd and Kingpin are points, not multipliers, and pay in full. | Passes |
| Lab multipliers add up to ×6 | When any lab multiplier fires, the ball's × becomes min(6, × + lab). When none fires there is no limit. So adding one can lower a ball (**bug 4**). Late harvest doubles after this limit. | **Fails** |

### The four bugs

Each has failing tests in `tools/powers-test.js`. Board, the number the text gives, the number the game gave.

1. **A Shield never survives the ball.** Board: one Shield pin on row 2, centre column, ball dead centre. Text: it stands, shield spent. Game: it falls. With Shield three times, traced tick by tick: charges 3, 2, 1, 0 on ticks 154 to 156, down on tick 157. Each "absorbed" contact also takes speed off the ball. It does hold against a pin (tested at closing speed 200) and against a Bomb. Cause: `tick` stands the pin back on its spot while the ball still overlaps it. Failing tests: "Shield pin alone, the ball dead centre", "… half a pin off centre (16)", "Shield pin as the headpin of a full rack", "Shield power, the ball dead centre", "Shield twice, the ball dead centre" (text: stands with 1 left; game: down, 0 left), "Shield three times, the ball dead centre" (text: stands with 2 left; game: down, 0 left).
2. **A Bomb knocks down a Pegged pin.** Board: Bomb pin on row 2, Pegged pin next to it (one column over, one row forward), the Bomb falls. Text ("Only the ball knocks it down"): stands. Game: falls. Same with the Bomb power. Cause: the blast loop in `tick` skips bolted pins only. Failing tests: "Pegged pin next to a Bomb pin that falls", "Pegged pin next to a pin carrying the Bomb power that falls".
3. **Huddle does almost nothing.** Board: a Huddle standing alone, four pins fall and return, 200 draws. Text: they return in a tight group around it. Game: 1.8 of 4 within 90 of it on the back row (1.57 for a Plain pin there), 0 of 4 when it stands on row 2. Cause: `refill` still fills from the back row in random columns; Huddle only relaxes the gap from 68 to 40, which on this grid only allows a pin straight in front of or behind another. Failing tests: "Huddle on the back row: of four returning pins, at least three come back around it", "Huddle on row 2: …".
4. **A lab multiplier can lower a ball.** Board: Strike night, two Crown pins on the front row at opposite gutters, each with a fresh Spark, both fall for a strike. Without Split pick: ×7 (2 +1 +2 +2). With Split pick, which should add ×2: ×6. Cause: `m=Math.min(6,m+o.m)` in `scoreAdv`. It needs gear or a condition to reach (types and powers alone top out at ×6). Failing test: "A lab multiplier never lowers a ball".

### The five text mismatches

- **A. Bomb's reach is shorter than its text.** Twice says "up to 1½ spaces" (104): the game reaches 100 and misses a pin three columns along the row. Three times says "up to 2 spaces" (138): the game reaches 125 and misses a pin four columns along. Tests: "Bomb twice: a pin 1½ spaces along its row", "Bomb three times: a pin 2 spaces along its row". Either lengthen the reach to 104 and 138 or reword.
- **B. Bomb on a Bomb pin** reaches 100, but the card reads "the pins next to it" on both lines. Test: "Bomb power on a Bomb pin".
- **C. Slow on a Slow pin** advances every 3rd ball, but the card reads "every other ball" and "Advances only every 2nd ball". Text: rows 0,1,1,2 over four balls. Game: 0,0,1,1. Test: "Slow power on a Slow pin". B and C have one cause: `pwText2` passes the count of powers, not powers plus type. Shield on a Shield pin has the same cause (the card says "one hit" twice and the pin takes two), though read as a sum it comes out right.
- **D. A Rent pin next to a Lantern grows** (1 to 2), against "Never grows". Test: "Rent pin beside a Lantern still never grows".
- **E. The toast says "Fare +$1" (or +$2) on a ball that pays less or nothing** because the game's $3 is used up. Tests: "the ball that pays nothing does not show Fare +$1", "the ball that pays $1 of its $2 does not show Fare +$2".

Smaller things, no failing test: the Plain and Runner texts do not mention the limit of 32; Rent and Crowd are multiplied by the ball's × although the text says "+2 points"; Spark is the only power that adds nothing on its own type, and costs $5 there.

## 2. Tests

`tools/powers-test.js`, 149 checks: Plain 3, Slow pin 2, Runner 4, Anchor 3, Glass 4, Bomb pin 4, Huddle 2, Crown 6, Rent pin 7, Crowd 6, Fare pin 3, Spark pin 6, Shield pin 5, Pegged pin 4, Kingpin 4, Quick growth 7, Head start 4, Spark 8, Lantern 8, Slow 7, Shield 6, Bomb 8, Rent 7, Fare 9, Tap 5, stacking and caps 7, Cold lane 4, Flat rate 5, page errors 1.

How each kind is driven: growth and rows through `advance` on a board of one to three pins with nothing falling; scoring through `scoreAdv` on hand-built fallen and standing lists; Shield, Bomb, Glass and Pegged pin through `tick`, either with a real ball rolled dead centre or with one pin knocked down or slid into another; Fare's $3 a game through `resolve` in a started game.

18 fail. Each prints the expected and the given number and is tagged `[bug]` or `[text]`; the list is printed again at the end. Two checks are marked "as coded" because the text does not settle them (Rent is added before the ×; Glass stands a touch slower than 20).

## 3. What the player sees today

Three things exist:

- **Value pops.** Every pin that falls pops its value above it during the roll (`loop`, drawn by `drawPop`), bigger from 4, with a ring from 16. Every time. They say nothing about types or powers.
- **The score toast.** A card a quarter of the way down the screen for 1.5 s (`resolve`): the score, points × multiplier, and one 12 px text note per thing that paid: `Spark +1`, `Crown +1`, `Rent +2`, `Crowd +3`, `Fare +$1`, `Kingpin +8`, `Tap ×3`. Every time, but as text away from the pins.
- **First-time moments.** `tipsResolve` queues one coloured pop or ring on the pin (`drawTipFx`, 1.5 s) the first time ever each of nine powers acts: Spark, Rent, Fare, Bomb, Shield, Quick growth, Head start, Lantern, Slow. Once per browser, one per ball, and it tests only powers in slots (`pc(p,'bomb')` and the like), so **pin types never trigger it**.

Standing state that is always drawn: each type's own body art, each power's band on the neck, a steel arc over a pin with a shield left, the pin's value above it once it is over 1. A pin's card (tap it) says whether its Spark is live.

Measured with `tools/powers-visibility.js` (same ball twice, fresh page, tips on):

| Piece | 1st time it acts | 2nd time | Toast note, every time |
|---|---|---|---|
| Slow pin | nothing | nothing | none |
| Slow (power) | `fx:slow` pop | nothing | none |
| Spark pin | nothing | nothing | Spark +1 |
| Spark (power) | `fx:spark` pop | nothing | Spark +1 |
| Shield pin | nothing | nothing | none |
| Shield (power) | `fx:shield` ring | nothing | none |
| Runner pin | nothing | nothing | none |
| Anchor pin | nothing | nothing | none |
| Glass pin, growing or broken by a touch | nothing | nothing | none |
| Bomb pin | nothing | nothing | none |
| Bomb (power) | `fx:bomb` ring | nothing | none |
| Huddle pin | nothing | nothing | none |
| Crown pin | nothing | nothing | Crown +1 |
| Rent pin | nothing | nothing | Rent +2 |
| Rent (power) | `fx:rent` pop | nothing | Rent +2 |
| Crowd pin | nothing | nothing | Crowd +1 |
| Fare pin | nothing | nothing | Fare +$1 |
| Fare (power) | `fx:toll` pop | nothing | Fare +$1 |
| Pegged pin, a pin bouncing off | nothing | nothing | none |
| Kingpin | nothing | nothing | Kingpin +8 |
| Quick growth | `fx:quick` pop | nothing | none |
| Head start | `fx:head` pop | nothing | none |
| Lantern | `fx:lantern` rings | nothing | none |
| Tap | nothing | nothing | Tap ×3 |

Read from the code, not measured: when a Shield takes a hit the arc disappears and a 2×3 dark crack is drawn until the pins advance (`drawPin`; the crack flag is not carried through `advance`, so it is gone on the next ball). A Bomb's pins fly outward and each pops its own value; no blast is drawn. A Runner slides two rows in the same 0.35 s the others slide one. A Slow or Anchor pin simply does not move. A Lantern's neighbours show a bigger number. A live Spark looks the same as a spent one.

So, invisible each time they act: **Lantern, Quick growth, Head start, Slow, Runner, Huddle, Glass, Pegged pin**. Seen only indirectly: **Bomb** (pins fly), **Shield** (arc vanishes). Seen only as toast text: **Spark, Crown, Rent, Crowd, Fare, Kingpin, Tap**.

## 4. Proposed effects

One effect per piece, on the pin, at the moment it acts, every time, and nothing when it does nothing (including when a cap swallows it). Colours are each power's band colour so the band on the neck and the effect read as the same thing; a type uses the colour of its same-named power, or its body colour if it has none. All in 1 px lines and the existing 3×5 digits, drawn with the helpers already there (`ringPx`, `px`, `tipTxt`, `disc`), in both cameras. None of this was built or looked at; durations are starting points to be tuned by playing.

A ball already has three beats, and each effect belongs to one of them. That is what keeps three on one ball readable: they do not overlap in time.

**During the roll, the instant a pin is hit or falls (beside the value pops)**

| Piece | Effect | Colour | Length |
|---|---|---|---|
| Shield (pin and power) | The steel arc flashes white, then breaks into four pixels that fly outward; the pin shakes 1 px. One arc drawn per hit left (stacked 2 px apart), so two or three can be counted and one breaks each time. | `#f0f4fa` on steel | 0.3 s |
| Bomb (pin and power) | A blast ring grows from the Bomb to exactly its reach (75, 100, 125 lane units through the camera, so it touches the pins it takes and no others); each pin taken flashes white for one frame. A chained Bomb draws its own ring. | `#ff7a3a`, dark edge | 0.25 s |
| Spark (pin and power), falling while live | A six-point star burst on the pin, and its value pop drawn in Spark orange. A spent Spark falling shows nothing. Optional, as state not as an effect: a live Spark carries a 1 px twinkle over its head while aiming, so "which are live" no longer needs a tap. | `#ff9a3a` | 0.3 s |
| Fare (pin and power), falling on the front row | A coin (the win card's 7×7 coin) flips up 10 px from the pin with the amount actually paid. Nothing once the game's $3 is used up. | `#ff86aa`, gold coin | 0.45 s |
| Glass pin, broken by a pin's touch | Five pale shards burst from it, so a break reads differently from a ball hit. | Glass body colour | 0.3 s |
| Pegged pin, a pin bouncing off | The small "clank" ring the Bolted rack already draws when a bolt holds (`drawPinBody`, `p.held`), at half size. | Peg body colour | 0.3 s |

**As the ball is scored (with the toast)**

| Piece | Effect | Colour | Length |
|---|---|---|---|
| Rent (pin and power) | A coin tick and "+2" (or +4, +6) rising 8 px from each Rent pin that paid, showing what that pin really paid after the +8 limit; pins past the limit show nothing. | `#b48aee` | 0.45 s |
| Crowd pin | "+n" over the Crowd pin and a 1 px tick under each pin it counted (six at most). | Crowd body colour | 0.35 s |
| Crown pin, on a strike from the front two rows | A small crown glyph and "×3" (or "×4") where the Crown stood. | Gold `#ffd866` | 0.5 s |
| Kingpin, alone down | Each standing pin's value blinks once and their sum pops as "+n" where the Kingpin stood. | Gold `#ffd866` | 0.5 s |
| Tap, last pin standing | A ring closes in on the lone pin and "×3" sits over it. | `#f08ad8` | 0.45 s |

**As the pins advance (the 0.65 s the board already takes)**

| Piece | Effect | Colour | Length |
|---|---|---|---|
| Lantern | The Lantern pin pulses a halo (ring 5 to 9 px), then each pin it lit glows: a ring at its foot and its new value drawn in yellow. Only pins whose growth it really changed (not at their cap, not already held to ×3 by Cold lane). | `#ffe85a` | 0.4 s |
| Quick growth | The pin's value ticks to its new number in green with a 3 px chevron over it. Nothing at the cap. | `#5ed67a` | 0.35 s |
| Slow (pin and power), on a ball it holds | While the others slide, a 2 px chock under its foot blinks once. Nothing on the ball it advances. | `#4cc4c8` | 0.35 s |
| Runner pin | Three fading afterimages trail it as it slides the two rows; a shorter trail if it is stopped after one. | Runner body colour | the 0.35 s slide |
| Head start | It drops in at the back with its 2, 4 or 8 in blue and a ring at its foot. | `#6aa8f0` | 0.3 s |
| Huddle pin (once bug 3 is fixed) | A ring pulses on the Huddle as pins land in its group. Nothing if none landed there. | Huddle body colour | 0.3 s |
| Anchor pin, Plain pin | Nothing: an Anchor not moving is its permanent state, already carried by its art. | | |

**Keeping it clean**

- One effect per pin per beat. If a pin has two powers acting in the same beat (Lantern and Quick growth on one pin), draw the one with the larger change and let the number carry the rest.
- At most three number pops per beat. Past that, merge the same kind into one pop on the nearest pin with the total ("+8" for four Rent pins). Rings and ticks are not limited but stay 1 px and under 0.4 s.
- The Bomb ring is the largest thing in the set; a chain of three is the worst case. Draw each ring only while it grows and do not fill it.
- Lantern is the clutter risk in the advance beat: three Lanterns can light every pin. Light each pin once however many Lanterns reach it.
- The numbers that pop should be the numbers that scored. Have `scoreAdv` return what paid, per pin, next to `notes`, and draw from that, so the lane and the score cannot disagree (mismatch E is this problem in the toast).
- Shield and Bomb fire inside `tick`, which previews and bots also call on copies. Set a flag on the pin in `tick` and let `loop` turn it into an effect, the way it turns `p.down` into a value pop.
- The first-time moments (`fx:*`) can then be the same effects with nothing extra, or be dropped; today they are the only showing and they skip every pin type.
- The page already has a reduced-motion switch (`still`); with it on, hold each effect's last frame for its length and skip the movement.
- No effect explains a miss or adds words: numbers and shapes only.

## 5. Order of work

Bugs first. Test names are the ones printed by `node tools/powers-test.js`.

1. **Shield holds against the ball** (`tick`, with the ball contact in `stepSim`): one hit per contact, not one per 1/240 s. Tests: the six Shield checks listed under bug 1.
2. **A Bomb leaves a Pegged pin standing** (`tick`, the blast loop: skip Pegged pins as it skips bolted ones). Tests: "Pegged pin next to a Bomb pin that falls", "Pegged pin next to a pin carrying the Bomb power that falls".
3. **Huddle gathers returning pins** (`refill`: try spots around a standing Huddle before the back rows), or reword the pin. Tests: the two Huddle checks. A feel change: build it and let Josh play it.
4. **A lab multiplier never lowers a ball** (`scoreAdv`: limit only what the lab pieces add). Test: "A lab multiplier never lowers a ball".
5. **Fare's toast shows what was paid** (`resolve`: apply the $3 before writing the note, or move the limit into `scoreAdv`). Tests: the two Fare toast checks.
6. **Cards count the type** (`pwText2`: pass powers plus type for Slow, Shield and Bomb). Tests: "Slow power on a Slow pin", "Bomb power on a Bomb pin". Decide at the same time whether Spark on a Spark pin should add a ball, as the other five same-named pairs add.
7. **Bomb's reach or its words** (`tick`: 104 and 138, or `POWERS.bomb.text`). Tests: "Bomb twice: a pin 1½ spaces along its row", "Bomb three times: a pin 2 spaces along its row".
8. **Rent pin and Lantern** (`grow`, or the Rent pin's text). Test: "Rent pin beside a Lantern still never grows".

Then the effects, one list (`g.fx`, drawn after the pins and before the pops in `draw`, aged in `loop` like `g.pops`):

9. Roll beat, triggered in `loop` beside the value pops from flags set in `tick` and `stepSim`: Shield break, Bomb ring, Spark burst, Fare coin, Glass shards, Pegged clank.
10. Score beat, triggered in `resolve` right after `scoreAdv` from its per-pin list: Rent, Crowd, Crown, Kingpin, Tap.
11. Advance beat, triggered in `resolve` where it sets `y0` on `st.kept` and `st.fresh`, drawn through `stepAnim`: Lantern, Quick growth, Slow, Runner, Head start, Huddle.
12. Make `tipsResolve` cover pin types or retire its `fx:*` moments.
13. Screenshot at 390×700 and 360×600 in both cameras with three effects on one ball, then have Josh play it: stills cannot show whether the timing reads.
