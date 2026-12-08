# Porting the Pro shop counter into the game

Written 7 December 2026 against `main` at `8d975b8`. Josh settled the shop on `labs/shop-final/` ("This will do, let's build it in"). This maps what the port touches in `labs/advancing-ten-pin/index.html` (the game) and lays out the port. Nothing in the game was changed.

Line numbers are as of `8d975b8` and will drift. Each one comes with a search string; use `grep -nF '<string>'` (the file has long lines, so don't read it whole).

## 0. In short
- The game's shop is a tap-first sheet (`#shop`) with a confirm step for every buy. The counter is drag-first: a drop buys at once, and Undo takes it back. The **rules and the saved state stay as they are** (`run.pinOffers`, `powOffers`, `ballOffers`, `gearOffer`, `rerolls`, `moves`, `cash`, `rack`, `hook`, `gear`). The **render, the input and the confirm flow get replaced.**
- The save needs no migration. Undo is never saved, and no new run fields are needed.
- The lab's art is all exported from the game, so the port draws it live from the game's own functions (`bigPin`, `BALLART`, `LOOKS`, `FLOORS`). Two things are new art with no game source yet: the 26x26 gear (`gear-fine.json`) and the bare rings (`ring-only.json`).
- The lab's code clashes with the game on many global names (`pick`, `T`, `L`, `D`, `S`, `preview`, `place`, `drawFloor`, `floorRing` and more), on DOM ids (`cash`, `win`, `next`, `log`, `logText`) and on CSS classes. It has to go in as one closure under `#shop`.
- Three bots and about 10 test suites drive the old flow (`pending` + `shopTap` + `REPL/REPLOK`, `#shopBuy`, `#shopRepl`, `#shopFit`, `.bd`, `#pwSellOk`). A small logic API takes their place, and the UI suites get rewritten.

## 1. The game's shop today

### 1.1 Where it lives
| What | Where (line ~, search string) |
|---|---|
| HTML | 1008 `<div class="sheet" id="shop"`: `.shead` (`#shopResult` tally strip, `#shopMsg` info strip, `#shopCash` chip), `.ptray #shopList` (Pins), `.wtray #shopPows` (Powers), `.trays` (`#shopBallTray #shopBalls`, `#shopGearTray #shopGearBuy`), `#shopLayTray #shopLays` (Next rack, off), `.deck #shopDeck` (`#shopMap` rack canvas + spot buttons, `.shelf #shopGear` your ball and gear, `#shopInfo` callout), `.row` (`#shopNew`, `#shopReroll`, `#shopNext`) |
| CSS | Spread over lines ~234–933. Shop-only rules are under `#shop`, `.offer`, `.ptray/.wtray/.btray/.gtray/.trays/.ltray`, `.lays`, `body.shopnew`, `.sghost`, `body.sdragging`, `.tipshop/.tippick/.tipghost`, `.pwact`, `.bd`. **Shared, keep:** `.sheet`, `.sheet .box`, `.strip`, `.shead` (win card `.eg .shead`), `.deck` (`.sheet:not(#shop) .deck`), `.rackmap` (overMap), `.pinfo` (`#laneInfo`), `.shelf` (Your rack) |
| Stock | 3164–3189 `function randLayout(` … `function rollOffers(`: `rollPins`, `tierPick`, `composeOffers`, `rollOffers`. 3672 `function rollShelf(` |
| Render | 3494 `function showShop(` (redraws everything and calls `saveRun('shop')` on every change). 3535 `const SHOPCLASSIC` reorders the trays (`?shop=classic`). 3376 `function layoutRack(`, 3383 `function paintMap(`, 3400 `function drawMap(` (perspective rack, rings, level pips, up-arrows, tap and swap-drag). 3422 `setInterval(` marching dashes. 3423 `function repaintSheets(` + ResizeObserver |
| Cards | 3583 `function shopInfo(`, 3615 `function placeCallout(`, 3630 `function placeInfo(`, 3571 `function pwActs(` (Move / Sell / Level up buttons), 3642 `function replInfo(`, 3442 `function lvDiff(`, 3440 `function itemInfo(`, 3453 `function powInfo(`, 3476 `function ballInfo(`, 3477 `function gearInfo(`, 3458 `function bossRow(`, 3459 `function bossInfo(`, 3456 `function condInfo(` |
| Input | 3649 `function shopTap(` (the state machine for every rack tap), 3540 `let SDRAG=null` … 3563 (`sdragStart/Move/Up/End`, `mapNear`: drag a shop pin or power onto the rack to open the preview, nothing paid) |

### 1.2 State
Saved in `run` (`saveRun` drops only `run.offers`, which `composeOffers()` rebuilds on load):
- `pinOffers[≤3]`, `powOffers[3]`, `ballOffers[≤2]` with `ballStock` (keys), and `gearOffer` (one or null). Each offer is `{kind,t,name,text,cost,bought}`. **`bought` is the lab's `sold`.**
- `rerolls`: a reroll costs `2+rerolls`; reset in `endGame` after a win. `moves`: a power move costs `1+moves` (`moveCost`), reset each shop.
- `cash`, `bought` (anything bought this shop: drives "Leave with nothing?"), `rack[10]` (`{t,lv,gain,pw[],xp?}`), `hook` (the bought ball; `ball` is the one in hand), `gear` (**an object: you can own many**), `pay` (`{t,target,earn,…}`: the header's Won), `seen[]` (log lines), `changed[]` (`?rings=on`), `claw`.
- Not saved (UI globals, 2647 `let pending=null`): `pending` (picked pin/power/move), `pick` (picked ball/gear), `sel` (tapped rack pin), `gsel`, `bsel` (boss), `csel` (condition), `psel` (picked power on a pin, `ask` = sell confirm), `REPL/REPLOK`, `FITAT/FITOK`, `FULL`, `SHOPTIP`, `skipAsk`, `shopNewAsk`.
- **No freeze or hold.** Balls stay on the shelf for a level (`ballStock`, restocked at `run.game%3===2`), and a bought ball's slot is refilled next shop. Gear not bought stays until the level's boss is beaten (`stay` in `rollOffers`). Reroll redraws pins, powers, the unbought balls and the unbought gear (`rollShelf`+`rollPins`).
- Gating: 5031 `function gate(`. With progress on, offers come from `STARTER` (line ~4997 `const PROG_KEY='advten-progress',STARTER=`) plus `TRACK[0..PROG.open)`. Fam pins are always open. Reroll is hidden until `['shop','reroll']` opens. **A first-time player gets no balls and no gear** (STARTER has none). Off under jsdom/webdriver (`PROGOFF`) unless `?progress=on`. Other pool filters: `labOn`/`labPick` (lab lean), `tierPick` (rarity, `famRun()` only), `anchorsFull`, `gearFree` (owned or retired), `OPT.balls` (on), `OPT.layout`/`OPT.spots` (off: the Next rack tray is dead).

### 1.3 Actions
| Action | Function | Money | Side effects that must survive the port |
|---|---|---|---|
| Buy a pin onto a spot (Place/Replace) | `shopTap(i)` with `pending` pin, after `REPL` preview + `REPLOK` | −cost | `run.rack[i]=Object.assign(newItem(t),{pw:old.pw})` (level and `xp` go, powers kept), `o.bought`, `run.bought`, `pstat(pkey('pin',t),'b')`, `progSave`, `tipsChanged(i)`, `run.seen` "bought X $N at SLOTN" |
| Level up (copy onto same type, `lvTarget`) | `shopTap(i)` after `REPL` preview ("Pay $N", `lvDiff`) | −cost | `it.lv++`, same stats; "levelled X to Ln". **At L3 nothing happens** (it only reads the pin). Off when `LVQ_()` is false (tutorial, kits): then it is a Replace |
| Fit a power | `shopTap(i)` with `pending` pow, after `FITAT` preview + Fit | −cost | `it.pw.push`, a full pin (3) refuses with "All three slots are full" (`FULL`), `SHOPTIP=null`, stats, "bought X $N on SLOTN" |
| Move a power | 3639 `function pwMove(` (Move button on the pin card) then `shopTap(to)` | −`moveCost()` | `run.moves++`, full target refuses, "moved X from A to B $N" |
| Sell a power | 3637 `function pwSell(` after the `psel.ask` confirm (`#pwSellOk`) | +`sellVal(k)`=ceil(cost/2) | **`famSold()`** (Furnace xp), `pstat(...,'s')`, "sold X from A +$N" |
| Swap rack pins | 3669 `function shopSwap(` (drag on `#shopMap`) | 0 | "moved X from A to B" |
| Buy a ball | 3482 `function buy(` → 3479 `function hookBall(` | −cost, **+`ballBack(old)` refund** | `run.hook=run.ball=t`, `ballStock` minus t, `applyKit()`, `swapBtn()`, "replaced X +$N" |
| Buy gear | `buy(o)` → 1954 `function takeGear(` | −cost | `run.gear[k]=true`; Live wood ↔ Dead wood and Deep net → Catch net **replace**; `applyKit()` |
| Reroll | 3670 `$('shopReroll').addEventListener` | −(2+rerolls) | `rerolls++`, `rollShelf()`, `rollPins()`, pstat 'o' for new offers |
| Next game | 3680 `$('shopNext').addEventListener` | 0 | First tap asks "Leave with nothing?" if nothing was bought and something is affordable (`skipAsk`). Then `run.game++`, `startGame()` (hides `#shop`), `startFx` at a new level, `showIntro()` for a boss |
| New run | 5076 `$('shopNew').addEventListener` | — | Second tap confirms; `askRun(true)` or `newRun()` |
| Undo | **none in the game** | | |

### 1.4 Header, cash, footer
- `#shopResult` (3525): `<b>t<small> / target</small></b><span><i>Won</i>+$earn</span>`, then the next game's condition chip `#shopCond` (`condFor(run.game+1)`, tap → `condInfo` in `#shopMsg`), then `bossRow(run.game+1)` (every boss of the run, beaten dimmed, next ringed, a 4-wide window for 6/8 bosses; tap → `bossInfo` in `#shopMsg`).
- `#shopMsg` replaces `#shopResult` while it shows info: a picked ball or gear with Buy (`?info=strip`), gear/boss/condition rules, the first-shop tip line.
- `#shopCash` bumps when cash changes. No "+$" fly (removed: it covered the bosses; `fixes-r3-test` checks that).
- `#shopNext` has two lines: the boss crest + name, or `kindName(n)`, then "reach N ▸"; `fitLabel` shrinks it. `#shopReroll` reads "⟳ Reroll / $N next $N+1".

### 1.5 In and out
- Win → shop: `endGame()` (2586) pays, resets `rerolls/moves/bought`, `rollOffers()`, sets `run.pay`, and sets `run.claw` after a boss. Win card → `$('winNext')` (2391) → `showClaw()` if a prize is waiting, else `showShop(); tipsShop()`. `clawDone()` (2475) → `showShop(); tipsShop()`.
- Reopen: `loadRun()` (5059) with `screen==='shop'` → `showShop()`.
- Out: `#shopNext` → `startGame()`, which hides every sheet. `#shopNew` → `newRun()`.

### 1.6 What the lab simplified or faked
| Game rule | Lab |
|---|---|
| Owns **many gear** (`run.gear` object, 24 kinds; today's deck `.shelf` 88 px wide, 26 px squares). Two pairs replace each other | One gear slot, Buy/Replace |
| Ball: house ball + one on the hook; replacing pays back half (`ballBack`) | One ball slot, no refund shown |
| L3 copy on same type: nothing (no Replace) | Replace |
| Level-up off in tutorial and kits (`LVQ_`) | Always on |
| Rarity only in fam runs (`famRun()`, `PINS[t].tier`) | Fixed `TIER` table |
| Stock from `rollOffers/rollPins/rollShelf` with gate, lean, tiers, anchors, gear stays, ball shelf per level | `fresh()` fixture, `restock()` random from everything |
| Next game plays the game; pay from `endGame` | +$9 and restock |
| Trophies | `?trophies=` (default 2) |
| Header: tally + Won + condition chip + boss row | Tally + Won only |
| Starter shop: no balls/gear, no Reroll | Always full |
| Pin card: level text, `famCount` (xp), dupe line, tier tag, Mirror line | `meta.text`/`t2` |
| Sell feeds Furnace (`famSold`); buys feed `pstat`, `tipsChanged`, `run.seen`, `saveRun` | Log line only |
| New run in the shop; Log in Your rack | Log button, no New run |
| `?power=swatch` look | Rings only |

## 2. What reads or drives the shop from outside

### 2.1 Walkthrough (`?tutorial=1`, coach, 5172 `const COACH=`)
- `{id:'pows'` (5208): target `$('shopPows').closest('.tray')`, line `COACHV.pows` "Powers go on your pins. Tap one.", done when `pending.kind==='pow'` or `run.bought`.
- `{id:'fit'`: target `#shopMap`, `COACHV.fit` "Tap the pin it goes on to buy it.", shown while `pending` pow, done on `run.bought`.
- `{id:'pins'`: target `$('shopList').closest('.tray')`, `COACHV.pins` "A new pin replaces one of yours and keeps its powers.", closes `sel` first.
- `{id:'bosses'`: target `#shopResult .bosses` (or `#shopMsg`), Next.
- `{id:'dupe'` (float, urgent): `onSheet('shop')&&pending&&dupeOf(pending)`, target `#shopMap`. **It never shows under a finger** (`CO.down`), so with drag-to-buy it can only come after the buy.
- Helpers: `coachCards()` (5244) reads `#shopInfo`, `pending/pick/sel/psel/gsel`. `coachOpenR` reads `#shopInfo`. `coachKeep()` (5291) keeps `#shop .tray` (except the one with `#shopMap`) and `#shop .row` clear. `coachDocks()` (5293) docks on `#shop .shead` / `#shopMap`. `coachSheet`, `onSheet('shop')`, `coachMoment`, `coachSheets` use `$('shop').hidden` and `$('shop').firstElementChild`. `coachMarks()` pulses `#shopNext`.
- The coach's hand marks are points (`hand:()=>[[x,y]]`), not paths. Teaching a drag needs a moving hand.

### 2.2 First-time tips (4970)
`tipsShop()` sets `SHOPTIP='shop'` (header line "Fit a power to a pin.", `.tipshop`, and after 1.1 s `drawMap` with a fake `{kind:'pow',t:'tip'}` to light the rings). `tipsPick(o)` handles the first power pick (`SHOPTIP='pick'`), and `tipGhost()` sends a touch mark from `.offer.pend` in `#shopPows` to the first free pin in `#shopMap._hit`. `tipNew(o)` puts a `.tnew` dot on unseen powers. A pointerdown on `#shop` clears `SHOPTIP` and `FULL`.

### 2.3 Bots (all poke globals, not the DOM, apart from two buttons)
- `tools/advancing-run-bot.js` (`npm run advancing-run-bot`) `shopBuy()`: `pending=o; shopTap(i); if(REPL===i){REPLOK=true; shopTap(i)}`, `buy(o)`, clicks `#shopReroll`, `#winNext`, `run.bought=true;skipAsk=true;$('shopNext').click()`, `rollOffers()`.
- `tools/advancing-powers-bot.js` (`npm run powers-bot`): `pending=o;shopTap(i)` (a single tap buys a power today, because `FITAT` is null), `buy(o)`, the same buttons.
- `tools/mult-balance-bot.js`: `pending/shopTap/REPL/REPLOK`, `buy`, the same buttons.
- `npm test` and `npm run bot` run **Five-Pin Run** (`game/index.html`), not this file. The port doesn't touch them.

### 2.4 Tests (baseline on `8d975b8`, all passing)
- **UI flow, to rewrite:** `shop-fixes-test` (60, confirms, `pwActs`, `.bd`, `#pwSellOk`, `#pinLv`, `#shopRepl`), `shop-drag-test` (40, Chrome, `sdrag`, `#shopFit`, `#shopRepl`), `level-up-test` (28, `#shopRepl` "Pay", `.lvup`), `drag-pins-test` (22, `#shopMap._hit` swap), `coach-test` (106; its shop cases click `#shopPows .offer`, `#shopList .offer`, read `#shopResult .bosses`, `#shopMsg`, `#shopInfo`, `pending`), `advancing-tips-test` (39; `.tipshop`, `#shopMsg` "Fit a power to a pin.", `.tnew`, the `bandcard` in `#shopInfo`), `ballsgame-test` (105; `#shop .offer[data-oi]`, `#shopBuy` "Buy"/"Replace", "Replaces Small ball +$3" in `#shopInfo`, `#shopGear`), `pieces-lab-test` (77; `shopTap`, `pwMove`, `pwSell`, `.bd`, `#shopCond`, `buy`), `bosses-track-test` (7; `#shopResult .bosses button`, rule in `#shopMsg`), `progress-test` (39; `shopKinds()` reads `#shopReroll`/`#shopBallTray`/`#shopGearTray` hidden, `.ptray`), `pin-families-test` (41; `#shopList .offer.pin` has `r-r` and `.tier.t-r`), `advancing-save-test` (4; `pending=o;shopTap(0)`), `fixes-r3-test` (`#shopCash` no `.fly`, Won in `#shopResult`), `longer-run-test` (`#shopResult .bosses button[data-l]`).
- **Logic only, should pass untouched:** `gear-stays-test`, `refresh-test`, `anchor-trials-test`, `replay-test`, `tutorial-mode-test`, `kit-test`, `balance-nov29-test` (clicks `#shopReroll`), `endgame-test`, `powersfx-test`, `gutter-pin-test`.
- **Chrome scripts:** `tools/coach-walk.js` and `tools/tutorial-walk.js` (click `.offer`, `#shopNext`), `tools/shop-play.js` (new-player harness; it already has `drag`, and its `SETUP` is the lab's fixture), `tools/ui2-shots.js`, `tools/gamefonts-shots.js`, `tools/playtest-dec3/shots.js`, `tools/refresh-shots.js` (shop screenshots).

### 2.5 Save and load
`saveRun(screen)` (5054) writes `{v:1,screen,run (minus offers),stage,boss,g}` to `advten-save` (`advten-kit-save`, `advten-mix-save`, `advten-fam*-save`, `advten-tut-save` by mode). `showShop()` calls `saveRun('shop')` after every change. `loadRun()` (5059) rebuilds offers and reopens the shop.

### 2.6 Progress (`advten-progress`)
`pstat(key,'o'|'b'|'s')` counts offered/bought/sold per piece. `progSave()` runs on every buy and sell. `progMark('beat',boss)` (lifetime boss wall, set in `endGame`) is **not** this run's trophies. This run's beaten bosses at shop time = `Math.floor((run.game+1)/3)`, and their keys are `run.bosses.slice(0, that)`. `progress-test` checks every piece is in `STARTER` or `TRACK`.

### 2.7 Results log
The shop writes only `run.seen` lines. `startGame` moves them into `run.offerNote`, which fills the `offers` column on the next game's first-ball row (`logText`, 3754). The wording is part of Josh's log analysis: keep it. There are no sounds (`SND` is not in the game) and no haptics.

### 2.8 Other users of the shop's code
`drawMap/paintMap/layoutRack/floorRing/floorShadow` also draw `#overMap` (Run over build recap) and `#clawMap` (the prize counter, which places by tap). Keep them. `bigPin`, `drawCard`, `pinPic`, `pwPic` are used across the file.

## 3. Look per level
- Stage: `stageOf(gi)` (1426) → one of `STAGES=['rec','night','computer','arrival']`. `setChrome(s)` (1924) sets `body[data-stage]`. The lab's counter tokens (`--ctop … --dimwin`, `--gback`, `--dish*`) are written for the same four stages, so they work as they are under `#shop`. In the shop, `stage` is still the level just played. The level change happens on Next (`startFx` fades it in), so the counter shows the level you are in.
- Window: `lookOf(THEME[stage])` (4595) returns this run's backdrop for the level (`run.looks`, from `pickLooks(run.rs)`; `?looks=` forces it). Draw `lk.wall(q, s)` on an `LW×68` (180×68) canvas, with `s = clamp(hallIdx(THEME[stage]) - lvBase(THEME[stage]), 0, 2)` (the game's step within the level: it runs, runs hot, has stopped; see `hallBg`, 4050). Optionally animate with `lk.live(q, s, t)` (skip when `still`). If there's no look, fall back to the lab's `WINDEF` per stage. The lab's crop (`BDCROP=10`, top/bottom row colours past the edges) carries over.
- Floor: `FLOORS[stage]` (3229) is the lab's `FL`. Pin cards stay `FLOORS.rec`.

## 4. The lab, part by part

### 4.1 Ports as is (inside one closure)
- Layout `layout()`, every size and the row maths. It must measure the sheet's box, not `innerWidth/innerHeight` (see risk 2).
- Drag: `down/lift/follow/put/move/pick/judge/preview/up/drop/back/tween/ease/swapStep`, `CATCH=54`, `HYST=8`, `LIFT=36`, lift 48 ms, settle 80–100 ms, return 120–196 ms, 6 px start, a held piece at 70%, the shadow `#hsh`, pointer capture, the cached spots `SP`.
- Cues: `holdOn/holdOff/drawLit` (faint rings), `drawOv` (target ring, gold Level up ring with hollow pip, slot rings, home ring, level pips), the `#pvg` Place/Replace ghost, the `PVTOP` Fit preview, `.lvup` / `.lvmk` arrows, the Sell chute `.on`, `readout()` with Full / gold / sell.
- Furniture CSS: scene, ledge, slab, front slats, footprints, name tags with rarity edge, gear case, dish, holes, rail and cups, plates (price pills).
- The lab's `drawFloor`, `floorShadow(q,bx,by,wd,hw)` and `floorRing(q,bx,by,col,dash,hw)`. The game has functions with these names and **different signatures** (`floorShadow(q,x,y,sp,wd)`, `floorRing(q,x,y,sp,col,dash,phase)`), so rename the lab's or keep them private to the closure.

### 4.2 Must be rewired to the game
| Lab piece | Game replacement |
|---|---|
| `S` (`fresh()`) | `run`: `S.pins[i]`→`run.pinOffers[i]` (`sold`→`bought`), `S.pows`→`run.powOffers`, `S.balls`→`run.ballOffers`, `S.gearO`→`run.gearOffer` (may be null), `S.ball`→`run.hook`, `S.gear`→`run.gear` (many), `S.rack`→`run.rack`, `S.moves/rerolls/cash`→`run.*` |
| `commit(d,t)` | The logic API (§5 step 2), which has every side effect in §1.3 |
| `judge(s)` | The same verbs, from game rules: `lvTarget(o,it)` and **L3 → bad**; `LVQ_()`; `pwOf(it).length>=3` → Full; `moveCost()`; `sellVal()`; ball `Replace` when `run.hook`, plus `ballBack`; gear `Buy` (Replace only for the Live/Dead wood and Deep/Catch net pairs) |
| `restock()` / Reroll handler | `rollShelf(); rollPins();` + `rerolls++`; hide when `gate().reroll` is false |
| Next (+$9) | The game's `#shopNext` handler, "Leave with nothing?", and the label (boss/kind, reach N) |
| `ART` JSON, `pinArt`, `loadArt`, `imgOf` (async) | `bigPin(40, kindOf(it), pwOf(it), {slots: pw.length>0})` (canvas, sync; the export is checked pixel-exact to it), `BALLART.get(k,10)`, `lookOf` + `wall`. **The name `ART` is already the game's scale constant (`const ART=2`).** |
| `RINGS` (`ring-only.json`) | Port `ring()` from `tools/shop-look-r4/export-rings.js` as a game function (built on `bandCol`/`drawCollar` colours), cached at 28x27 and 24x20, with the export's self-check as a test. Or embed the JSON (13 KB) |
| `GEARF` (`gear-fine.json`) | Embed as `const GEARFINE={…}` (16 KB of 26x26 PNGs; `gear-fine.js` runs in node with `@napi-rs/canvas`, so it can't run in the page). Fall back to `GEARBOLD.draw(k,26)` for a missing key. Add the key check to `progress-test` or the new counter test |
| `TIER` | `famRun()&&PINS[t].tier` |
| `TROPH` (`?trophies=`) | `Math.floor((run.game+1)/3)` |
| `LOOK`/`BD`/`WINDEF` (`?look=`, `?bd=`) | `stage`, `lookOf(THEME[stage])` |
| `M()` meta names/costs/text | `short(PINS[t].name)`, `o.cost`, `POWERS[k].name`, `ballOf(b).name`, `GEAR[k].name`; card bodies from `itemInfo` / `powInfo` / `ballInfo` / `gearInfo` / `dupeNote` / `tierTag` / `lvLine` (the Move/Sell buttons in `pwActs` go: rings are dragged) |
| `#card` | Keep the id **`#shopInfo`** (the coach and tests read it) |
| `#tally` | Keep **`#shopResult`** with the game's content (tally, Won, condition chip, boss row); see decision 2 |
| `#cash`, `#roll`, `#next`, `#sell`, `#undo` | `#shopCash`, `#shopReroll`, `#shopNext`, new `#shopSell`, new `#shopUndo` (`cash`, `next`, `win`, `log` and `logText` are taken by the HUD, the Next preview, the win card and the Results log) |
| `log()`, `LOGKEY`, Log sheet, Pick / Not this, look/rack/trophy switches, `?rack=`, `?lift=` | Gone. Log lines become `run.seen` with today's wording |
| `UNDO=JSON.stringify(S)` | Snapshot `JSON.stringify(run)` and `JSON.stringify(PROG.ps)` before a commit. Undo restores both, then `applyKit(); swapBtn(); composeOffers(); topBar(); progSave(); saveRun('shop')`. Clear it on Reroll, Next, a reload, or opening another sheet |
| `buzz()` | Stays a no-op |
| `color-mix()` (two uses) | Precompute (the game uses none; it needs iOS 16.2+) |
| Tweens | Instant when `still` (reduced motion) |

### 4.3 Clashes to avoid
- Globals the lab declares that the game already has: `preview`, `step`, `T`, `L`, `D`, `S`, `P`, `M`, `place`, `up`, `down`, `drop`, `back`, `ease`, `rest`, `put`, `pips`, `fresh`, `plate`, `box`, `pc`, `head`, `floorShadow`, `floorRing`, `drawFloor`, and `pick` (the lab's function vs. the game's `let pick`). Wrap everything in `const COUNTER=(()=>{…; return {open, render, …}})()`.
- CSS classes in both: `.sp .bump .poor .fly .gold .nm .lvup .on .gone .ro .nx .tri .up .x .box .row`. Scope every lab rule under `#shop` (e.g. `#shop .lvup`) and delete the old `#shop`-only rules.
- Pointer handlers: the lab listens on `document`/`window`. In the game, act only when `!$('shop').hidden` and no sheet above it (`#log`, `#rackSheet`, `#labSheet`, `#lenSheet`). Drop the old `SDRAG_EAT` document click-eater and the `#shop` pointerdown that clears `SHOPTIP`/`FULL`, or move them inside.

## 5. Port plan, step by step
Work on a branch (`shop/counter`). Only this branch edits the game file until it merges.

1. **Fixture and harness first, before any change.** Add `tools/counter-fixture.js`: shop-play's `SETUP`, without the webdriver seed. That gives Runner/Huddle/Burner; Lantern/Bomb/Slow; Big/Small; Catch net; $25; the lab's rack. Use it under jsdom and in Chrome. Extend `tools/shop-feel-r3/review.js` with `SETUP=<file>` (evaluated after every `goto`/`reload`) and write `tools/shop-final/adapter-game.js`: the pinsetter adapter with the renamed ids (`#shopSell`, `#shopRead`, `#shopInfo`, `#shopCash`). The game exposes `window.__sf` only under `?sf=1`: a read-only `S` mapped from `run` into the lab's shape, plus `held()`, `target()`, `lift`, `pm`, `t`. Run the 20 items now against the lab as a baseline.
2. **The logic API, still on the old UI.** Pull the rules out of `shopTap/pwMove/pwSell/buy/shopSwap/Reroll` into plain functions that do one thing each and return a short message or `null`. They do no rendering and ask no questions:
   - `shopPlacePin(oi,i)`: Place, Replace or Level up by `lvTarget`. Refuses L3 and too little cash.
   - `shopFitPow(oi,i)`, `shopMovePow(from,j,to)`, `shopSellPow(i,j)`.
   - `shopBuyBall(oi)`, `shopBuyGear()`, `shopSwap(a,b)`, `shopReroll()`.
   - `shopUndo()`: a snapshot taken inside each call.

   Each keeps the stats, `run.seen` wording, `famSold`, `tipsChanged`, `saveRun('shop')`. Point the old `shopTap` at them. Switch the three bots to the API (`advancing-run-bot`, `advancing-powers-bot`, `mult-balance-bot`), and `advancing-save-test` and `pieces-lab-test` too. **All existing tests must still pass here.** That proves the rules didn't move before the UI does.
3. **Art in the game.** Add `GEARFINE` (embedded), `ringArt(k,size)` (from export-rings), and `counterPin(it)` = `bigPin(40,…)` as a canvas/dataURL cache. Test: `ringArt` matches `ring-only.json` pixel for pixel, and every `GEAR` key has a fine drawing.
4. **The counter render.** Replace the inside of `#shop .box`: `.shead` (`#shopResult` content as today, `#shopMsg`, the readout `#shopRead`, `#shopCash`), the scene (window canvas from `lookOf`, dim, ledge, trophies, slab, front), the furniture and pieces (`.pc[data-k][data-i]`), the deck (`#shopDeck` floor and rack), `#shopSell`, the overlay canvas, `#shopInfo` (the lab's card, filled by game text helpers), and `.row` (`#shopUndo`, `#shopReroll`, `#shopNext`, plus New run if kept). `showShop()` becomes `COUNTER.render()`: it keeps `saveRun('shop')`, `skipAsk` reset, the Next label and the gate. Handle 0–3 pins and powers, 0–2 balls and no gear (empty furniture, decision 6). Re-render on resize and `document.fonts.ready` (the game already has `repaintSheets`).
5. **Drag and cues** from the lab, wired to `judge`→API. Rack pin tap → card with draggable rings (Move to a pin, Sell to the chute). Shop piece tap → card. Rack pin drag → Swap. Boss/condition chips → card. Delete `SDRAG`, `REPL/FITAT` flows, `pwActs` buttons, `placeCallout/placeInfo`, `SHOPCLASSIC` and the shop's `drawMap` use (keep `drawMap` for `#overMap`/`#clawMap`), the marching-dash `setInterval`, `?info=`, `?shop=classic`.
6. **Sheet frame.** Give `#shop` the lab's own frame: full-bleed, margins 4/2 px, inside `env(safe-area-inset-*)`. Not the `.sheet` 20/22 px padding and 380×660 cap. Under `#shop` only.
7. **Tips and walkthrough.**
   - `tipsShop`: light the faint rings under free pins for a moment, then a ghost ring that travels from the dish to the first free pin (`tipGhost` re-aimed).
   - `tipNew`: dot on the dish ring.
   - Coach:
     - `pows` + `fit` become one drag step (decision 5), done on `run.bought`, target the dish.
     - `pins` targets the counter's pins.
     - `bosses` stays on `#shopResult .bosses`.
     - `dupe` moves after the drop (and the card).
     - `coachKeep`/`coachDocks` learn the counter (header, scene, deck, `.row`).
     - Add a drag hand (a path) to the coach overlay.
8. **Lane under the shop.** Skip `draw()` and `tagsDraw()` in `loop()` (4849) while `#shop` is open and no `fx` is running, so the drag gets the frame budget the lab had.
9. **Tests rewritten** on the fixture (see §6), then the full list in `docs/HANDOFF.md` ("Tests to run after any change"), `npm run -s advancing-run-bot`, and the screenshots at 390×700 and 360×600 on all four stages. The review harness 20/20 at both sizes, run one at a time (item 19 is load-sensitive).
10. **Docs and links.** Take `labs/shop-final/` off `labs/index.html` (the question is settled). Keep the URL and the README row. Update `STATE.md` and `HANDOFF.md`. Ask before merging (this is not a small fix).

Save format: unchanged (no new `run` fields; Undo and UI state aren't saved). An old save at `screen:'shop'` opens in the counter. A save made by the counter opens in the old build. The keys `advten-save` and `advten-progress` are untouched.

## 6. New and changed tests
- `tools/counter-test.js` (jsdom, the fixture): every API verb with money, stats, `run.seen` and `saveRun`; L3 refusal; level-up off in `?tutorial=1` and `?kit=`; Full; ball refund; gear pairs; Furnace on sell; Undo restores `run` and `PROG.ps` and survives no reload; the gate hides Reroll and empties the ball and gear furniture; 0-offer cases; a reload at `screen:'shop'` renders the counter.
- `tools/counter-drag.js` (Chrome, CDP touch, adapted from `labs/shop-final/test.js` items 21–23): faint rings (gold for Level up, none under full pins), the Place ghost, Fit on the hovered pin only, Full and back, slot rings, Sell chute, Swap, Undo, the readout and cash in view, no scroll at 390×700 and 360×600, all four stages, a 6- and 8-boss header.
- The review harness with `ADAPTER=tools/shop-final/adapter-game.js SETUP=tools/counter-fixture.js node tools/shop-feel-r3/review.js labs/advancing-ten-pin/index.html`.
- Rewrite: `shop-fixes-test`, `shop-drag-test`, `level-up-test`, `drag-pins-test` (fold into `counter-test`/`counter-drag`, or retire with a note). Update the shop cases in `coach-test`, `advancing-tips-test`, `ballsgame-test`, `pieces-lab-test`, `bosses-track-test`, `progress-test` (`shopKinds`), `pin-families-test` (rarity on the name tag), `fixes-r3-test`, `longer-run-test`, `coach-walk`, `tutorial-walk`, the screenshot scripts.
- Not covered: real touch on an iPhone, iOS Safari's safe areas in the home-screen app, motion feel. Say so in the report.

## 7. Risks
1. **Name clashes** (§4.3). One leaked global (`pick`, `T`) breaks the lane or the bots without a visible error. Use the closure, and add a test that `typeof pick` and `T.win` are unchanged after the shop opens.
2. **Less room in the game's sheet.** `.sheet` padding (20/22 px plus safe areas) and the `max-height:660px` cap take about 40 px off what the lab had at 360×600, where rack rows are already about 21 px apart. Step 6 handles this; check with real safe areas on the phone.
3. **Lane drawing under the shop.** `loop()` draws the lane every frame behind the sheet. The lab never had that load (step 8).
4. **Confirms go.** Each one came from a playtest (accidental buys, the lost L2 Runner, the hooked ball replaced). The counter's answer is the ghost preview, the readout and Undo. Bots and agents will exercise this; Josh's own touch is the real test.
5. **Undo reach.** It restores `run` and stats, but not `TIPS.seen`, the coach's progress, or a `run.seen` line. Keep it one step, and limit it to the shop.
6. **Test churn.** About 10 suites and 450+ checks touch the shop, and most of the UI ones assert the old confirm flow. Step 2 (the API first, all green) keeps the rules from moving at the same time as the UI.
7. **The walkthrough** was tuned over five rounds of new players on tap wording and tap timing. Drag changes both. Plan a new-player tour re-test (`docs/playtests/2026-12-06-prompts/`) after the port.
8. **The header** has to fit the tally, Won, the condition chip, up to 4 crests and the cash in 32 px at 360 wide.
9. **Art drift.** `GEARFINE` is a frozen export. A new gear piece needs `gear-fine.js` run again (with a fallback and a test).

## 8. Decisions for Josh
1. **Gear you own.** The game keeps every gear piece you buy (up to about 20); the counter has one gear slot. Proposal: your gear stands on a small shelf in the deck's right corner, as in today's shop, and a held gear lights the shelf. "Buy" always, except Live wood ↔ Heavy wood and Deep net over Catch net, which say "Replace".
2. **Bosses and the next game's twist.** Today's shop header shows the run's bosses (tap for the rule) and the next game's condition. The counter's header has only score, Won and cash. Proposal: keep both in the header strip after Won, as now. The readout covers them only while a piece is held. Trophies stay plain cups on the shelf. Alternative: the shelf shows every boss of the run as its crest, a gold cup under the beaten ones.
3. **Drop buys, Undo takes back.** The Place/Replace/Pay/Fit/Sell confirms and "replacing a ball asks first" all go. Proposal: Undo (last drop only), plus two readout details the confirms used to give: "Replace L2 · $5" when a levelled pin would lose its level, and "Replace · $6 +$3" for a ball (the refund).
4. **Shop buttons.** Lab: Log, Undo, Reroll, Next. Game: New run, Reroll, Next. Your rack (with Log and New run) can't be opened from the shop. Proposal: New run · Undo · Reroll · Next game (the Log stays in Your rack).
5. **Walkthrough wording for drag.** Proposal: one step, "Drag a power onto one of your pins." (it replaces "Tap one." and "Tap the pin it goes on to buy it."). Keep "A new pin replaces one of yours and keeps its powers." The second-copy warning can no longer come before the buy: show it on the piece's card when tapped, and as the coach line right after the drop, where Undo is in reach.
6. **Before pieces open** (a first-time player has no balls or gear in the shop, and no Reroll). Proposal: show the ball rack and gear case empty, so the counter has the same shape every visit. Alternative: leave them out.
7. **A copy of a pin already at L3** can't level it further. Proposal: no ring under that pin, and the readout says "Top level".
8. **Art outside the shop.** The counter uses the new 26×26 gear and bare rings; the lane buttons, Your rack, the prize counter and the cards keep the older gear and power tokens. Proposal: counter first, then one pass to bring the rest in line.
9. **Night windows** show the backdrops' neon signs (you said no to signage). Proposal: accept for now. Alternative: draw the shop's window without the signs.
10. **Log.** Proposal: add one short note per shop to the log's offers column (drags that went back, and "not enough cash" tries), in the lab's spirit. Today's lines stay.

## 9. Josh's answers (8 December)
1. Gear you own: a small gear shelf by the rack (drag gear there to buy; the pair rules say Replace).
2. Bosses and the next game's twist: in the top bar after Won, hidden only while a piece is held.
3. Confirms: dropped. A drop buys; one Undo takes it back; the readout warns first ("Replace L2 · $5", "Replace · $6 +$3").
4. Before balls and gear unlock for a new player: leave the ball rack and gear case out.
Defaults taken for the rest (from section 8's proposals): buttons New run · Undo · Reroll · Next game; one walkthrough drag step for powers; level-3 copy gets no ring and "Top level"; new gear/ring art only in the shop for now; night windows unchanged; one short shop line per shop in the Results log.
