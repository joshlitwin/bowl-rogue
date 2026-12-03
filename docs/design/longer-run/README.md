# The longer run, and which pin is which (2 December)

Two of Josh's open items after his first Pin families run: a longer run eventually (6 or 8 bosses), and remembering which pin is which in a game and when coming back to one. Both are switches in the Pin families lab, so the game from the cover is unchanged.

## The longer run
- **Play it:** `labs/advancing-ten-pin/?pins=new&len=6` or `&len=8` (labs page: New pins, Six bosses / Eight bosses). Each length has its own saved run (`advten-fam6-save`, `advten-fam8-save`), so a four-level lab run waits where it is. `len` does nothing outside the Pin families lab. The log's kit column says "New pins · 8 bosses".
- **Targets.** The first twelve are the four-level run's (70 to 480), so the start plays as Josh knows it. Then about 10% a level: level 5 520, 580, 640; level 6 700, 770, 840; level 7 900, 980, 1,060; level 8 1,120, 1,200, 1,300. Six bosses stops after level 6.
- **Why not steeper.** A first draft climbed to 2,400. The run bot (`QS='?pins=new&len=8' ALL=1 node tools/advancing-run-bot.js 2 60 <build> 60`, targets off, every game played; output in `runbot-len8-first-targets.txt`) shows its builds level off after game 10 at 200 to 400 a game: once a rack is full of a build's pins there is nothing left to buy, pin values stop at 32 and the multiplier at ×6. The bots buy no powers and are weaker than Josh (they don't clear game 12 either), so they say where growth stops, not where the targets should sit. The 10% steps are a guess to adjust from his runs.
- **Bosses.** Level 1 from the milder four as now, then no repeats until all seven are met; an eight-boss run's last boss is one met before (never one of the last three). New boss rules for levels 7 and 8 (or a final boss with two rules) would be the next step if repeats feel flat.
- **Looks.** Six levels: The Rec Room set once, the night and computer sets twice each, Arrival last. Eight: each set twice. A level always has its own backdrop, never the same one twice in a set. Two levels in one set change backdrop without the set's big transition.
- **Screens.** The top bar shows this level and the next in full and every other level as its boss pip; the shop shows four bosses from the next one; the win card and Run over wrap the run's levels to two rows; the target ladder lists every level. Pennant still counts bosses beaten (the ×6 cap holds).
- **Checks:** `node tools/longer-run-test.js` (40 checks, with the names below); screens `node tools/longer-run-shots.js` at 390x700 and 360x600, nothing scrolls or clips.

## Which pin is which
- **Pick on** `labs/pin-memory/` (labs page: Waiting on a pick). Four switches, each tried on Josh's own Pin families run (My run) or a Test rack (`?kit=mix`: Encore, Anchor, Echo, Kingpin, Crown, Burner, Runaway, Veteran, Pennant and a Spark band, its own save `advten-mix-save`). Yes, Maybe or No with a reason, Copy log. Use my Yes picks turns them on in the lab on that device (`advten-memo`); `?memo=` on a URL overrides it for that page.
  - **Hold for names** (`hold`): an Aa button beside Next. Hold it and every standing pin with a type names itself; let go and they go.
  - **Names as a game starts** (`start`): names for about three seconds once each game is ready to throw, and when a run reopens.
  - **Names always on** (`always`): smaller names on every typed pin while you aim; hidden while the ball rolls.
  - **Your rack when you come back** (`back`): reopening a run opens Your rack first.
- **How names sit.** Plain pins get no name. Front pins are named first; a name that would land on another moves up a line (and a little sideways) with a thin thread down to its pin. In the lane view the back row's names climb into the window; in the overhead view they mostly sit right above their pins.
- **Not covered:** how readable the names are on a real phone in play, and whether holding Aa clashes with aiming. The log's kit column shows which switch was on ("names hold").
