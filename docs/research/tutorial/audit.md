# Tutorial audit: what the game teaches today, and what it leaves out (29 November 2026)

Why this exists: Josh, 29 November: "the tutorial sucks. We need a full tutorial walk through that explains the game and explains the shop." This audit is read-only on the game. It records what the teaching system is now, every coach message with its trigger and place on screen, every concept a new player needs and how well each is taught (with playtest evidence), the UI a walkthrough would point at, and what the code allows. It ends with the gaps ranked by impact. It recommends no design yet.

Sources: `labs/advancing-ten-pin/index.html` (read from a snapshot taken during this audit; another session was editing the file, so line numbers will drift), `docs/design/tutorial/plan.md` and `research.md` (the 22 November first-time-tips design), `docs/playtests/2026-11-29-round-3.md`, `docs/design/playtest-fixes/README.md` (rounds 1 and 2), `docs/history/STATE-to-2026-11-28.md`, and Josh's earlier remarks. Checked by running `tools/tutorial-walk.js 4` (390x700, timeline and stills in /tmp/tutwalk-audit), `tools/advancing-tips-test.js` (39 checks, all passed) and `tools/tutorial-mode-test.js` (10 checks, all passed) on the snapshot.

## The short version

1. **There is no tutorial, only a first run with tips.** The cover's Tutorial button (`?tutorial=1&new=1`) starts an ordinary first run with first-time tips reset, the starter shop and its own storage keys. It scripts, explains and holds back nothing that a brand-new player tapping Play wouldn't also get.
2. **The only visible text is four tip lines, one shop line and one win-card note.** Everything else is pictures, pulses and labels. The throw instructions ("Drag the ball…", "The needle is live. Stop it in the green. Touch the lane to go back.") and the summary line "Standing pins advance and double. Past the red line they cost you. Reach the target to end the game early." are in `#hint`, which is screen-reader only (`.hint{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}`). **A sighted player never sees them.**
3. **The shop is taught in one line:** "Fit a power to a pin." Nothing teaches pins (replacing a pin), the "×N you have" badge, Move or Sell (hidden behind tapping a powered pin, then a band), money (what a game pays, balls left), the boss row, conditions, or what to buy. Balls, gear and Reroll are not in the starter shop, so a first run never meets them and nothing teaches them when they open on later runs.
4. **Nothing in the first screens says what the game is:** that a run is 12 games in 4 levels with a boss at each third game, that the target ends the game early, that the board never resets, or that the rack is your build.
5. **The playtest evidence on teaching is weaker than it looks.** Agents never drag the handles or stop the needle (`tools/play.js` sets the line from numbers and draws the release timing from Josh's throws), so nothing has tested whether a person can learn the throw. And `docs/playtests/HARNESS.md` tells every agent "you can tap a standing pin … to read what it is", so the "found Tap a pin on their own" results are not discovery.

## 1. How the teaching system works now

### The pieces
| Piece | Where in the code | What it is |
|---|---|---|
| First-time tips ("moments") | Block headed `first-time tips` near the end of the script (`TIPS_KEY` … `tipNew`) | `moment(k,o)` runs one lane moment at a time, at most one per ball (`tipKey=ballKey()`), never during the roll, paused while a sheet is up. A moment draws on the lane canvas (`o.draw`), can slow the advance (`o.slow`), ends on its own (`o.dur`), when the board is back to aiming (`o.aim`), or on any tap (capture-phase `pointerdown` on `document`, so the tap still starts the drag). |
| Flags | `localStorage['advten-tips']` = `{seen:{…},shops:n}` (`advten-tut-tips` in tutorial mode) | Separate from the run save. `tipMark(k)` sets a flag and adds it to the Results log's `tips` column. `TIPS.shops` is counted by `tipsShopVisit()` but no longer gates anything (shop gating moved to run-to-run progress, `gate()`). |
| Tip line | `<div class="tipline" id="tipLine">` inside `.stage`, CSS `.tipline` | The only visible tip text on the lane: one line in Jost 14 px, chalk on ink with a gold border, pinned to the top of the lane (over the hall's back wall). `tipLine(s)`. |
| Hint | `<p class="hint" id="hint">`, `hint(t)` | Screen-reader only. Holds the throw instructions and the first-game summary; never visible. |
| Shop tip | `SHOPTIP` (`'shop'`, `'pick'`), classes `tipshop`/`tippick` on the shop box, `tipGhost()`, `tipNew()` | The first shop's header line, the power cards lifting in turn (`@keyframes tipLift`), the rack's rings pulsing (`tipRing`), a touch mark travelling from the picked power to a pin (`.tipghost`, Web Animations), a gold dot on power offers never picked (`.tnew`). |
| Boss badge pulse | class `tip` on `#bossBtn` (`@keyframes tipPulse`) | 2.4 s pulse as the level opens, the first time each boss is the level's boss. |
| First-throw labels | `draw()`: `if(!tipSeen('throw')){label(o,'AIM',…);label(o,'BEND',…);label(o,'START',…)}` | Pixel labels beside the three handles until the first throw ever. |
| Tips again | `#rackTips` in the Your rack sheet's header | Two taps ("Replay all tips?") clear `seen` and `shops`. |
| Tutorial mode | `TUT` (`?tutorial=1`); cover link `labs/advancing-ten-pin/?tutorial=1&new=1` | Own keys `advten-tut-save`, `advten-tut-log`, `advten-tut-tips`; `new=1` resets the tips; `progLoad`/`progSave` do nothing, so the shop stays the starter shop for the whole run and nothing is written to `advten-progress`. Same game, same tips. |
| URL switches | `?tips=reset`, `?tips=off`, `?tips=on` (needed under jsdom or a driven browser), `?rings=on`, `?toast=high`, `?progress=on/off` | Testing. |

Always-on teaching surfaces (not first-time): the game-start toast, the boss intro card, the condition and boss buttons' rule toasts, tap-to-read pins on the lane (`peek`), the shop's callouts, the win card, the claw cabinet's painted text, the lane effects each piece plays when it acts (`fxRoll`, `fxScore`, `fxAdvance`), the score card.

### What there is no mechanism for
- **No overlay, dimming or spotlight.** Nothing darkens the screen around a target or blocks input outside it. The closest things are the `tipghost` circle (shop only), CSS pulse classes on three elements, and canvas drawing on the lane.
- **No step that waits for an action.** Moments end on any tap, on the throw or on a timer; nothing asks the player to do a thing and waits until it's done.
- **No text on any sheet beyond the first shop's line and the win card's note.** The tip line lives inside `.stage`, so it can't appear over the shop, the win card or the Your rack sheet.
- **No replay of one tip, and no screen that lists the rules.** Tips again replays everything.

## 2. Every coach message, in the order a first run meets it

Order from `tools/tutorial-walk.js` (390x700, a fixed line down the middle with good timing; its first ball struck) and the code. The order shifts with play: the advance tip waits for a ball that leaves pins standing, and the strike line never fires if you struck first.

| # | Flag | When it fires | Where | Text (exact) | Covers | Ends |
|---|---|---|---|---|---|---|
| 0 | (none: game-start toast) | Every game opens | Toast card on the lane, low (covers the BEND label on the first screen) | Game 1: "Open play" / "beat 70 · boss [icon] Flat rate". A game with a condition: "[icon] Fresh wood" / "League game · beat 85. Pins come back worth 2." | Target; the level's boss by name; the condition's rule | 2.6 s |
| 1 | `boss:<boss>` | Game 1 (and 4, 7, 10) opens, the first time that boss leads a level | `#bossBtn` pulses (top bar, right of the target) | none | Where the boss lives | 2.4 s |
| 2 | `throw` | First aim ever, until the first throw | Lane canvas: pixel "AIM", "BEND", "START" beside the handles | none visible. `#hint` (hidden) holds "Drag the ball, the bend handle and the aim ring. Only the one you touch moves. Then press Ready." | Names of the three handles | First throw |
| 2b | (none) | Pressing READY | `#hint` (hidden) | "The needle is live. Stop it in the green. Touch the lane to go back." | READY/THROW, the needle, cancelling | never visible |
| 2c | (none) | After the first throw, game 1, balls 1-3 | `#hint` (hidden) | "Standing pins advance and double. Past the red line they cost you. Reach the target to end the game early." | The core loop | never visible |
| 3 | `advance` | The first ball that leaves pins standing (as it settles) | Tip line; the advance plays 3× slower, each standing pin shows old then new value with a gold "x2" (or "x3") above; fallen pins return showing "1" | "Standing pins advance and double." | Advance, growth, return | Board back to aiming, or a tap |
| 4 | `onlane` | Next aim from game 1 ball 2 on (if no red-line or strike tip claims the ball), or the first game that opens with powers on pins, or after the boss intro closes | Tip line; rings blink round every standing pin (or round powered pins, with their band shown above) | "Tap a pin to see what it does." | Tap-to-read | 3.2 s or a tap |
| 5 | `redline` | First aim with a pin on the front row, after `advance` | Tip line; the red line blinks, a ghost of the dearest front pin slides past, a red "-N" flies to the score panel on the back wall; twice | "Past the red line, a pin costs you its value." | The red line's cost | 3.2 s or a tap |
| 6 | `strike` | First aim from ball 3 of a game, if the player hasn't struck yet (a strike marks it seen silently) | Tip line | "Knock every pin down for a strike: that ball scores ×2." | Strike ×2 | 3.2 s or a tap |
| 7 | `broke` | First ball where a pin crosses the line and costs points | Advance 2× slower; the cost flies from the line to the score panel; the score number (`#tot`) turns red until aim | none | The cost, again | Back to aim |
| 8 | `fx:<piece>` | First time each piece acts | Nothing extra: the lane effect plays as it always does; the moment only records it and takes the ball's one slot | none | (record only) | 0.6 s |
| 9 | `early` | First win card with balls left | Win card: "+$1" rises off each ball-left coin | none | Balls left pay | Win card's own animation |
| 10 | `earlyend` | First win card with balls left | Win card note `#winNote` under the pay rows | "Target reached, so the game ends here. Each ball left pays $1, up to $4." | Early end; balls-left pay | Stays on that card |
| 11 | `shop` | First shop | Shop header `#shopMsg` (replaces the result strip and the bosses row); power cards lift in turn; after 1.1 s the rack's dashed rings light | "Fit a power to a pin." | Powers go on pins | First tap in the shop |
| 12 | `pick`, `pw:<power>` | First tap on a power offer; each power's first pick | Rack rings pulse; a touch mark travels from the picked card to the first pin with a free slot; gold dot on every power offer not yet picked | none (the power's callout shows its rule) | Where a power goes | Placing it |
| 13 | `boss:<boss>` again | Later levels, a boss not seen before | `#bossBtn` pulse | none | | 2.4 s |
| 14 | (none: boss intro card) | Every boss game opens | Sheet `#intro`: boss name, looping picture `#introPic`, "Match play · beat 90", rule, "Hard on …", Bowl | e.g. "Multipliers count half: a strike is ×1.5, not ×2. Hard on multipliers." | The boss's rule | Bowl |
| 15 | `bossgo:<boss>` | The boss game's first ball, the first time each boss is met | Lane: Short line's line slides nearer; Sweep bar drops and lifts; Bolted rack's plates glint; the tentacle rises with a ghost one row ahead | none | The boss on the real lane | 2.2 s or a tap |
| 16 | (none: prize counter) | After each boss beaten | Sheet `#claw`: marquee "1 FREE PRIZE", card "EVERY GRAB WINS", a "SHAKE" label, strip "Pick a prize." | | Free, pick one, Shake | |

Other always-on text that teaches:
- Tap a pin on the lane: the pin's name, rule and "worth N"; on a Spark: "Spark is live: knock it down this ball." / "Spark is spent until it's knocked down and returns."
- `#condBtn` tap: the condition's name and rule. `#bossBtn` tap: "Boss in game N. " plus its rule.
- Game dots tap (`#title`): the target ladder (`#ladder`), twelve targets with the four bosses.
- Shop: tap a card for its callout (name, price, rule, the "Twice on a pin…" note); a pending ball: "Yours for the run…"; Next without buying: "Leave with nothing?"; the shop's next-game button names the next game, boss and target.
- Win card: "N balls · N strikes", per-row pay, Next game and target, the next boss with its rule (tap to open).

### Defects found in the tips themselves
- **`bossgo` has a lane effect for only 4 of 7 bosses** (`BOSSGO` has short, sweep, bolted, tentacle). Pin quota, Flat rate and Cold lane fire a silent 2.2 s moment that shows nothing. Three of the four level-1 bosses (`BOSSL1=['tentacle','quota','flat','cold']`) are in that set, so most first runs get no lane preview of their first boss.
- **The first shop's line hides the bosses.** While `SHOPTIP==='shop'` the header shows "Fit a power to a pin." in place of `#shopResult`, which carries the score, the win pay and the run's four bosses. That's the one shop where a new player most needs to see them. (The bosses expert in round 3 flagged this.)
- **Level 1's boss can contradict the strike tip.** If game 3 is Flat rate (it was in this audit's walk), the first boss halves the ×2 the player was just told about.
- **The first screen stacks three things, and none of them says what to do:** the AIM/BEND/START labels, the game-start toast (which sits on the BEND label) and the boss badge pulse. The instruction text is hidden.
- **`fx:<piece>` moments take the ball's one slot without showing anything**, so a later moment with a line can be pushed back a ball.
- **`TIPS.shops` is counted but unused** since the progress track replaced first-shop gating; `?gate=on` from the 22 November plan no longer exists.
- **`tools/tips-shots.js` is stale** (HANDOFF: one screen waits on the old first-time power pop).

## 3. Concepts a new player must understand

Ratings for how well each is taught: **Good** (taught visibly at the right time, and playtesters got it), **Partial** (taught, but late, thinly, or missed by some), **Hidden** (only in screen-reader text or behind a tap nobody is told about), **None**.

Evidence keys: R3 = playtest round 3 (29 Nov, agent new players Mara, Theo, Bev, Sam, Jun; experts). R1/R2 = rounds 1 and 2 (23 and 24 Nov, summarised in `docs/design/playtest-fixes/README.md` and `docs/history/`). Some R3 complaints were fixed after the round (Tap a pin from game 1, "Hard on" boss lines, the win card's cash chip, no "+$" over the bosses, "×" on multiplier triggers).

| Concept | Taught now? | When and how | How well | Evidence |
|---|---|---|---|---|
| **Throw: the three handles** (START ball, BEND diamond, AIM ring) | Labels only | First aim ever: pixel labels AIM/BEND/START. The sentence saying to drag them is hidden. | Partial | No playtester has ever dragged a handle (play.js sets the line by numbers). No evidence either way. |
| **Throw: READY then THROW, the needle, the green zone** | Hidden | `#hint` only ("Stop it in the green. Touch the lane to go back.") | Hidden | Untested (play.js draws timing). Josh's rule: don't change the throw's feel; teaching it is not changing it. |
| **Touch the lane to cancel READY** | Hidden | `#hint` only | Hidden | Untested. |
| **Camera button** (`#camBtn`, top right) | None | | None | R3 Mara never learned "the cup (top right)". |
| **Advancing board: standing pins advance a row each ball** | Yes | First ball leaving pins standing: slowed advance plus "Standing pins advance and double." | Good | R3 Jun learned it "without reading"; Bev and Mara did too. Bev still asked for "a short look before game 1 at what happens after the first ball (pins stay, advance, cost at the red line)". |
| **The board never resets between balls; a game is up to 10 balls** | None | Only the frame boxes (10 cells) imply it | None | Bev (league bowler): "after ball 1 it stops being bowling". |
| **Pin values and growth (×2 a ball, caps 32)** | Yes (×2); caps no | The same advance tip shows "x2" over each pin. Caps only in each pin's tap text. | Partial | R3 Theo: "Nothing told him pins grow until he tapped one" (he may have missed the slowed advance). Sam: Quick growth text never mentions the 32 cap. A value-1 pin shows no number (Mara). |
| **Fallen pins come back at the back, worth 1** | Shown, not said | Advance tip shows "1" on the returning pins | Partial | No playtester named it as learned or missed. Sam: Anchor's "never advances" can't be checked because returning pins land in scattered rows. |
| **Red line: a pin past it costs its value** | Yes | First aim with a front-row pin: ghost pin, "-N" fly, "Past the red line, a pin costs you its value." Then `broke` shows a real cost. | Good | R3: "red line" was the most helpful tip for Mara, Theo, Bev, Jun. R1: four of five had to infer the penalty from a bare minus (fixed since). |
| **Strikes and ×2** | Yes, conditionally | "Knock every pin down for a strike: that ball scores ×2." from ball 3 of a game, only if you haven't struck. The score card shows "×2". | Partial | R1: two of five never learned what a strike is worth. R3: noticed by Mara, Theo, Jun. A first-ball striker (Bev struck ball 1 of games 1-5) never sees it. |
| **Multipliers in general** (strike, Spark, Crown, conditions, Flat rate) | Score card only | Score card shows "×3 Spark +1×" | Partial | R3 Sam: Spark read as "+1"/"+2", wanted it as ×; changed since to "Spark +1×". Theo: "score card bonuses unclear". |
| **Balls per game and the target; reaching it ends the game early** | Partly | Game-start toast "beat 70"; the goal bar; `earlyend` note on the first early win | Partial | R3 Bev: win card's early end clear. The early-end rule arrives only after it has happened. |
| **Balls left pay $1 each, up to $4** | Yes, after the fact | `early` coins and the `earlyend` note | Good once seen | R3 Mara, Sam, Jun: confused by the win card's $ badge vs the top bar (fixed since). |
| **Run structure: 12 games, 4 levels of Open play, League game, Match play (boss)** | None | Game dots in the top bar; the ladder on tap (untold); the win card's level pips | None | R3 Sam: game 1's banner "boss Rising tentacle" confusing when the boss is game 3. Mara: shop says "Pin quota" where the intro says "Match play". R1: "LAST GAME" sign read as the run ending (now MATCH PLAY). |
| **The score card (toast)** | None | Shows points, base, multipliers, add-ons, costs | Partial (self-evident in part) | R3 Jun: "score card breakdown showed powers working". Mara: frame boxes show pin counts while the card shows points. Bev: box shows 4 for a +7 ball. Sam: Rent listed as an add-on but already in the total. |
| **Frame boxes and the goal bar** | None | | Partial | Mara, Bev (above). |
| **Your rack** (`#rackBtn` → `#rackSheet`) | None | Never pointed at | None | No R3 player mentioned opening it. Josh (22 Nov) couldn't keep track of what he'd bought; this sheet is the answer to that and nothing points at it. |
| **Tap a pin to read it** | Yes | `onlane`: "Tap a pin to see what it does." from game 1 ball 2 | Good (now) | R3 Sam and Bev: came too late in game 2 (fixed since). Bev, Theo tapped pins on their own, but the harness briefing told every agent they could. |
| **Pin types** (Runner, Anchor, Crown in the starter shop; 15 in all) | Tap text only | Shop callout; tap on lane | Partial | R3 Mara: "Slow says 'Still doubles every ball' while Runner says x4"; growth texts read as contradicting. Pin types share names with powers (Slow pin and Slow power, Spark pin and Spark, Shield, Bomb, Rent, Fare), a known source of muddle. |
| **A pin offer replaces one of your pins (its powers stay)** | None | No text; the rack lights when a pin is picked | None | Josh, 20 Nov (five-pin game): left a shop with nothing bought because he didn't realise a pin had to be bought then placed on a spot. |
| **Powers: three slots per pin, bands on the neck, stacking** | Partly | "Fit a power to a pin."; the travelling touch mark; each power's callout has its "Twice on a pin…" note | Partial | R3 Jun: "Missed: what most powers do (bought by colour and price)". Mara: "fit a power" helpful. Josh, 22 Nov: "still hard to remember what he'd bought for his pins and what each power is"; later "still tough to remember which pins do what". |
| **Power bands' colours on the lane** | None | Bands drawn on pins; `onlane` shows them once | Partial | R3 Theo: neon and green themes hide power bands. |
| **Each power when it acts** | Lane effect every time | Since 29 Nov each type and power draws its own effect | Not yet playtested | R3 ran before or alongside. |
| **Spark is live / spent** | Tap text only | "Spark is live: knock it down this ball." on tap | Good for those who tap | R3 Theo: "Spark is live" very useful. |
| **Shop: Pins tray** | None | | None | |
| **Shop: Powers tray** | Yes | First shop | Partial | above |
| **Shop: "×N" badge (powers you already hold)** | None | | None | |
| **Shop: Balls tray, swap button, the hook** | None in a first run (not in the starter shop) | Ball callout "Yours for the run: swap it…" once balls open | None | STATE 28 Nov: "Balls are among the most confusing pieces." |
| **Shop: Gear tray, the gear shelf, pips** | None in a first run | Gear callouts | None | Economy and builds experts: gear is the least reachable piece. |
| **Shop: Reroll** | None in a first run | Opens on the track's 4th piece | None | |
| **Shop: cash, prices, greyed offers** | Implied | Price tags, greyed when too dear | Partial | R1: unaffordable offers unreadable (fixed). |
| **Moving and selling powers** | None | Tap a powered pin in the shop, tap a band, then Move $N / Sell +$N | None | No playtester reported using or finding it. |
| **Placing on a pin** (tap card, then tap pin; the dashed rings) | First power only | `pick` ghost and ring pulse on the first power | Partial | R3 Jun: the placed-power bubble covered the power cards and a mis-tap swapped two pins. |
| **"Leave with nothing?"** | Text only | Second tap needed | Partial | R3 Sam: "vague". |
| **Game conditions** (Strike night, Fresh wood, Late harvest, Soft line, Warm start) | Toast | Game-start toast names it and its rule; `#condBtn` tap repeats it | Partial | R3 Jun: missed condition rules. Sam: Warm start applies unevenly. |
| **The Next preview** (`#next`, hold) | None | Icon only (a pin over two chevrons); aria-label explains | None | R3 Mara never learned "the pin-with-arrows (bottom right)". Josh's runs: looked at before 35 of 176 balls (28 Nov). |
| **Brake** (gear, once a game, `#brake`) | None | Gear text in the shop only | None | Not in a first run. |
| **Bosses: what each does** | Yes | Intro card at the boss game (picture, rule, "Hard on …"); `bossgo` lane effect (4 of 7); `#bossBtn` tap | Good at the boss game; thin before it | R3: Mara and Theo changed buys for the bosses. Bev and Mara: Cold lane names Lanterns and Quick growth they'd never seen. Bosses expert: nothing said which plan a boss hurts (now "Hard on …"). Josh, 22 Nov: didn't understand what the bosses did (led to the intro card). |
| **The boss track: all four bosses on view, planning for them** | None | Top bar icons; the shop's boss row (tap a boss for its rule); the win card's next boss | Partial | R3 Bev: saw the icons from game 1 but their meaning only in the shop. Jun: top bar icons didn't register in run 1. Theo: "Bosses on view helped him plan". |
| **The prize counter** | Cabinet text | "1 FREE PRIZE", "EVERY GRAB WINS", "SHAKE", "Pick a prize." | Partial | R3 Mara: Shake not explained. Jun: tapped grey Grab first. Bev: "1 FREE PRIZE" still lit after claiming. |
| **Run-to-run progress: starter shop, pieces opening, records** | Run over only | Run over's "Pro shop" row shows pieces opened; the cover shows records | Partial | Not playtested (agents' runs didn't end in R3). In tutorial mode nothing opens, so the tutorial can't show it. |
| **Results log and Tips again** | None | Your rack sheet | None | Josh's tool, not a player concept. |

## 4. UI a walkthrough would point at, by screen

Element ids from the markup. Canvas things have no id; their screen position comes from the camera (`CAM[T.cam].proj(x,y)` in lane units, scaled by `#lane`'s `getBoundingClientRect().width/LW`, as `peek()` does).

**Lane (game screen)**
- `#rackBtn`: Your rack (opens `#rackSheet`).
- `#title`: the twelve game dots with the four boss icons; tap opens `#ladder` (the target ladder).
- `#cash`: money. `#camBtn`: change view.
- `#board`: frame boxes (pins per ball, X for a strike).
- `#goal`: `#tot` (score), `#fill` (bar), `#bonus` (the six pips past the target), `#tgt` (target).
- `#condBtn`: this game's condition (hidden on boss games and game 1). `#bossBtn`: this level's boss.
- `#lane` (canvas). On it, without ids: the ball (START handle), the bend diamond (BEND), the aim ring (AIM), the dotted path, the red line (`LINEY()`), each pin and its value tag, the front row (`p.k===LK()`), the returning pins at the back, the hall's score panel (`scoreSpot()`), boss objects (tentacle post, sweep bar, bolts).
- `#toast`: game-start card and the score card. `#tipLine`: tip caption. `#laneInfo`: a read pin's callout.
- `.controls`: `#throw` (READY/THROW), the needle and green zone (drawn on the canvas, under the lane), `#swap` (ball swap, once a ball is hooked), `#hand`, `#brake` (once Brake is owned), `#next` (hold for the Next preview).

**Win card** (`#win`): `#winTitle`, `#winCash`, `#winPanel` (score, target, meter, balls and strikes), `#winPay` (pay rows), `#winNote` (first early end), `#winAhead` (next game, next boss with its rule), `#winTrack` (level pips), `#winRecap`, `#winNext`.

**Prize counter** (`#claw`): `#clawCase` (canvas: prizes, marquee, SHAKE light, tray), `#clawMsg`, `#clawShake`, `#clawGo` (Grab), `#clawDeck`/`#clawMap` (placing a won power or pin).

**Shop** (`#shop`): `#shopResult` (last game's score, win pay, the next game's condition chip `#shopCond`, the four bosses `.bosses button`), `#shopMsg` (the header strip: a picked ball or gear with Buy `#shopBuy`, a boss or condition rule, the first-shop line), `#shopCash`; `.ptray` with `#shopList` (pin offers) and `#shopReroll`; `.wtray` with `#shopPows` (power offers, `.tnew` dots, `.have` ×N badges); `#shopBallTray`/`#shopBalls`; `#shopGearTray`/`#shopGearBuy`; `#shopDeck` with `#shopMap` (the rack to place on), `#shopGear` (shelf: your ball and gear) and `#shopInfo` (callout; with a powered pin tapped it holds the band buttons `.pwact .bd` and `#pwMove`/`#pwSell`); `#shopNew`, `#shopNext`.

**Boss intro** (`#intro`): `#introName`, `#introCash`, `#introPic` (looping canvas), `#introRule`, `#introGo` (Bowl).

**Your rack** (`#rackSheet`): `#rackTitle`, `#rackTips` (Tips again), `#rackAll` (Lab pieces), `#rackCash`, `#rackGrid` (pins with bands), `#rackGear` (shelf), `#rackPows` (every power held with its count; tap lights the pins holding it), `#rackMsg`, `#rackLog`, `#rackNew`, `#rackClose`.

**Run over** (`#over`): `#overTitle`, `#overCash`, `#overBar`, `#overStop`, `#overMap`/`#overGear` (the build), `#overMsg`, `#overProg`/`#overNew` (Pro shop: pieces opened), `#overTrack`, `#overLog`, `#again`.

## 5. Technical constraints and levers for a guided first game

**How tips render**
- Lane moments paint on the 180x300 lane canvas inside `draw()` through `TIP.draw(o,cm,t)`, in both cameras. Pixel text helpers exist (`txt`, `tipTxt`, `label`, `ringPx`, `plotLine`).
- Text goes in `#tipLine`, a DOM caption at the top of `.stage`. It's one line; at 360 px a longer line would wrap. It can't sit over sheets (they cover `.stage`).
- Sheets (`.sheet .box`) are full-screen DOM panels. The rule "no scrolling at 390x700 or 360x600" applies to every one; the shop is already full at 360x600.
- One moment per ball, none during the roll, none while a sheet is up (`sheetUp()`); any `pointerdown` ends a moment. A walkthrough that needs several messages on one screen, or one that waits for an action, needs a new runner; the present one is built not to stack or block.

**What a spotlight would need (none exists)**
- An overlay element above everything with a hole cut round a target rect (a box-shadow ring or an SVG mask) and a callout. DOM targets give their rect directly; canvas targets (handles, a pin, the red line, the needle) need the camera projection as in `peek()`.
- Input gating: either let taps through only inside the hole, or hook the few actions a step waits on. Natural hooks already exist: `throwBall()` (READY, then the throw), `resolve()`/`tipsResolve()` (after a ball), `stepAnim()` end/`tipsAim()` (back to aim), `startGame()`/`tipsGame()`, `showWin()`/`tipsWin()`, `showShop()`/`tipsShop()`, the offer click handler (`tipsPick`), `shopTap` (placing), `closeIntro()`, `clawDone()`.
- `navigator.webdriver` and jsdom turn tips off unless `?tips=on`; tests and tools must pass it.

**Making the first game predictable**
- **Seeded run.** `rng()` is a mulberry32 stream on `run.rs`; `newRun()` sets `rs` from `Math.random()`. Setting `rs` to a fixed value (for example from `?seed=` or in tutorial mode) fixes the run's bosses (`pickBosses`, first from `BOSSL1`), backdrops (`pickLooks`), conditions (`condFor`), shop offers (`rollOffers`/`rollPins`), the prize counter's prizes and shake, and Called shot. That gives a fixed level-1 boss (say, one with a lane preview) and a fixed first shop.
- **The physics has no randomness.** The sim (`//SIM-START` … `//SIM-END`) uses no `rng()`; a throw's result depends on the line and the release error. The only randomness in a throw is the needle's start phase (`g.phase=Math.random()` on READY) and when the player stops it. Changing the needle or green zone for a tutorial would change the throw's feel, which needs Josh's say-so.
- **Rigging the rack.** `KITS` and `kitApply(run,id)` already set pins, powers, gear and a ball on the rack at a run's start (build attempts). A tutorial kit could do the same. `boardStart(run.rack)` builds the opening triangle; `g.pins` values and positions can be set after `startGame()` (the save code's `mkPin(c,k,v,item,…)` rebuilds a board from data), so a first game could open on a staged board (pins already grown, one on the front row) to show advance, growth and the red line at once.
- **Targets and pay.** `TARGETS` and `PAY` are plain arrays; `run.target` is set in `startGame()`. A first game could carry a lower target or a set number of balls without touching the real run's balance.
- **Shop contents.** `gate()` decides what's open from progress; tutorial mode already forces the starter shop. Offers come from `rollOffers()`; a fixed seed or a scripted first-shop offer list would let the walkthrough name exactly what's on the shelf.
- **Storage.** Tutorial mode keeps its own save, log and tips and writes no progress; a scripted walkthrough fits there without risk to the real run. `saveRun`/`loadRun` must keep working with any new tutorial state (`npm run save-test`); reopening mid-tutorial should resume at the right step.
- **Tests that would need changing:** `tools/advancing-tips-test.js` (flags and order), `tools/tutorial-mode-test.js` (keys, starter shop), `tools/tutorial-walk.js` (timeline), `tools/play.js` (agents) and the stale `tools/tips-shots.js`.
- **Not testable here:** real touch, iOS Safari, motion timing, whether a person can learn the drag and the needle. Agent playtests can't answer the throw question because they don't use the handles.

## 6. Gaps, ranked by impact

1. **Nobody is told how to throw.** The drag instructions and the needle line are screen-reader only; the first screen shows three labels, a toast over one of them and a pulsing badge. Every later lesson depends on getting a ball down the lane on purpose. Nothing has tested a person learning it, because the agent harness skips the handles and the needle.
2. **The shop is barely explained.** One line ("Fit a power to a pin.") and a touch mark on the first power. Not taught: that a pin offer replaces one of your pins, the ×N badge, money and prices, the boss row (hidden by that very line in the first shop), conditions in the shop, Move and Sell, "Leave with nothing?". Balls, gear and Reroll open on later runs with no lesson at all. Josh asked for this by name; Jun bought powers "by colour and price"; Josh himself once left a shop empty-handed because he didn't know a bought pin had to be placed.
3. **No overview of the game.** Nothing says a run is 12 games in four levels with a boss each third game, that the board carries ball to ball, that the target ends a game early, or what the top bar's dots and icons mean. Bev asked for "a short look before game 1"; Sam was confused by game 1 naming the game-3 boss; Jun didn't register the boss icons.
4. **The Tutorial button isn't a tutorial.** It's a first run with first-time tips, identical to a fresh Play. A walkthrough needs a seeded, staged first game and a runner that can hold a step until the player acts, show more than one line, and point at DOM and canvas targets. None of these exist; the levers do (section 5).
5. **What you own and what it does is never pointed at.** Your rack (`#rackBtn`) answers "what did I buy" and nothing leads the player to it. Josh named this twice (22 November). Same-named pin types and powers (Slow, Spark, Shield, Bomb, Rent, Fare) add to it.
6. **Bosses are explained at the boss game, not in time to plan.** The intro card is good, but the four bosses on view in the top bar and the shop are never introduced; three of four level-1 bosses have no lane preview (`BOSSGO` lacks quota, flat, cold); a level-1 Flat rate halves the strike ×2 that the tip just taught; Cold lane names pieces a starter player has never seen.
7. **Multipliers and the score card.** The strike line is skipped for anyone who strikes first; the score card's parts (base, ×, add-ons, costs) and how the frame boxes differ from points are never explained. Mara, Bev and Sam each hit a mismatch.
8. **Growth details:** caps (32, 64, 81), per-type growth (Runner ×4, Glass ×3, Slow), and that a value-1 pin shows no number. Theo, Mara and Sam.
9. **Conditions:** a toast at game start, then only behind `#condBtn`. Jun missed them; Sam found Warm start uneven.
10. **The Next preview, the camera button and Brake** have icons only. Mara never learned two of them; Josh's runs used Next on 35 of 176 balls.
11. **The prize counter:** Shake and Grab-before-pick still trip players (Mara, Jun); "1 FREE PRIZE" stays lit after the grab (Bev).
12. **Run-to-run progress** is shown only on Run over, and tutorial mode can't show it at all.
13. **Housekeeping:** the silent `fx:` moments take the ball's one tip slot; `TIPS.shops` is unused; `tools/tips-shots.js` is stale; the playtest harness tells agents to tap pins, so their tap-to-read results overstate discovery.
