# Temperance Lanes

A bowling roguelike (working title was bowl-rogue; the repo keeps that name so the Pages address stays the same). Name and identity: `docs/design/branding/` (round 3, Toronto alleys); icons and share card in `assets/`.

A five-pin bowling roguelike for phones, built with Claude. Pixel art, a 1974 rec-room hall that gets stranger as a run goes on.

Everything playable is a single self-contained HTML file. Open any `index.html` in a browser, or play from https://joshlitwin.github.io/bowl-rogue/ (GitHub Pages, served from `main`).

| Path | What it is |
|---|---|
| `game/index.html` | **Five-Pin Run** (Classic), the first game, now under Labs: six games, a rack of five trigger pins, points × Mult, a shop between games |
| `labs/ten-pin/` | **Ten-Pin Lab**: the Boss Lab with ten pins at real proportions (pins 69 units apart, radius 14, ball 20), two balls a frame, five frames a game. A clear ends the frame; strikes and spares both +1 Mult. Pin values 5 / 3 / 2. Headpin-only layouts, no extra spots |
| `labs/advancing-rack/` | **Advancing Rack Lab**: Ten-Pin's throw on a board that never resets. After each ball, standing pins step one row toward you and are worth 1 more; fallen pins come back worth 1 at the back; a pin past the red line costs its value. Ten balls a game, a strike (the whole board) ×2. Two levels of small, big, boss; bosses Short line (anti-ripening) and Bolted rack (anti-strike). |
| `labs/advancing-ten-pin/` | **Temperance Lanes**, the game (the cover's Play button). Since 29 November this is the Pieces Lab: the advancing ten-pin run (four levels of Open play, League game, Match play; ten pins that keep their type, three power slots each; shop of pins, powers, balls and gear; seven bosses) plus the ten lab pieces (each can be switched off under Your rack, Lab pieces, where the All pieces switch also sits), game conditions, the hold-only Next preview, move or sell a power, and the prize counter after bosses. `?kit=hold`, `?kit=lone` or `?kit=strike` starts a build attempt: a run with a named plan already on the rack, in its own save (`advten-kit-save`), marked in the log's `kit` column, leaving records and the shop track alone. On first load it moves the Pieces Lab's run, log, switches and per-piece numbers into the game's keys once (the game's earlier ones are kept under `advten-before-lab-*`). Knobs: `?cap=`, `?line=`, `?strike=`. Design notes: `docs/design/advancing/`, `docs/design/pieces-lab/` | Since 3 December the new pins (Pin families) are the main game: every run sells them in tiers, and a new run asks four, six or eight bosses (`?len=6`/`8` skips the question; records are kept per length).
| `labs/advancing-ten-pin/?pins=new` | **Pin families lab** (settled 3 December: now the main game; the lab URLs still work, off the labs page): the game with fifteen new pin types (copy, score twice, rule-benders, run scaling, sacrifice) and pin offers drawn by tier (common, uncommon, rare). Its own saved run (`advten-fam-save`), no records, the whole shop. Pitches, bot model and results: `docs/design/pin-families/` |
| `labs/advancing-ten-pin/?pins=new&len=6` or `&len=8` | **The longer run**: the Pin families lab over six or eight levels (bosses). The first twelve targets as in the four-level run, then about 10% a level to 1,300; each look set lasts two levels with its own backdrop; the bosses meet all seven before one comes back. Own save per length. Notes: `docs/design/longer-run/` |
| `labs/pin-memory/` | **Which pin is which**: four ways to keep track of your pins, each a switch in the game (`?memo=hold`, `start`, `always`, `back`), tried on your Pin families run or a Test rack (`?kit=mix`, one of most kinds, its own save), with Yes / Maybe / No, reasons and a Copy log. Use my Yes picks turns them on in the lab on this device. Notes: `docs/design/longer-run/` |
| `labs/gear-art/` | **Gear art**: all twenty-three pieces of gear in four looks (today's glyphs, shaded objects, flat objects, objects on a league patch), on the shop's tag, close up and as a set. Yes / Maybe / No for each look, flag pieces that need another go, Copy log. Nothing is wired to the game yet. Notes: `docs/design/gear-art/` |
| `labs/gear-art-2/` | **Gear art, round 2**: the eleven pieces Josh flagged in round 1 (Shaded objects picked), each as round 1's drawing and two new takes; pick one or None of these, Copy log. Notes: `docs/design/gear-art/` |
| `labs/gear-art-3/` | **Gear art, round 3**: every piece in the pins' look (their light, four tones, one brown outline, two screen pixels to an art pixel), pin pieces drawn with real pins, new drawings where round 2 found none; on the shop's wood floor or on the paper tag, against what the game shows now. Yes / Maybe / No, flags, Copy log. Notes: `docs/design/gear-art/` |
| `labs/gear-art-4/` | **Gear art, round 4**: round 3's drawings in three new finishes (enamel league pins, neon signs, ink stamps) beside round 3's pins' look; on the tag, close up and as the set. Yes / Maybe / No, flags, Copy log. Notes: `docs/design/gear-art/` |
| `labs/gear-art-5/` | **Gear art, round 5** (3 December): one object or symbol per piece, placed pixel by pixel and judged at 22 and 26 px, in three directions: bold objects (13×13, the pins' look, no backing), build badges (the badge's shape and colour say the build, a cream symbol the piece), close crops on build-coloured tiles (16×16, shop tag 8 px taller). An In the game now tab for comparison. Notes and the readability review in `docs/design/gear-art/round5.md`. |
| `labs/boss-art/` | **Boss art** (3 December): the seven bosses in three directions beside today's signs: rival bowlers (the house team; what each holds is the rule), the alley wakes (a machine with one live light, no faces), team crests (a rival team's emblem). Each in every place a boss shows (Sizes, with the four alley looks), on the intro card, and beaten. Yes / Maybe / No per direction, Needs another go per boss, Copy log. Notes in `docs/design/boss-art/README.md`. |
| `labs/pin-patterns/` | **Pin patterns** (3 December): the pin look-alike check. Today's pins beside two fixes, Caps (each family member's head in its own colour) and Marks (one body pattern per member: head, stripe, half, dots), on all four floors with and without powers, plus a Find round (tap the pin asked for; misses shown with rings). Body for type, neck for powers only; clashing family colours moved apart. Audit and results in `docs/design/pin-visibility/`, tools in `tools/pin-visibility/`. |
| `labs/picks/` | **Picks** (3 December): the three waiting looks on one page, one question at a time with no back and forth: gear icons (in the game now, bold objects, build badges, close crops), boss icons (today's signs, rival bowlers, the alley wakes, team crests), pin looks (today, caps, marks; the fifteen new pins with powers and bare). Tap a look to pick it, or None of these; then Your picks and Copy picks. The pictures are captures from `labs/gear-art-5/`, `labs/boss-art/` and `docs/design/pin-visibility/compare-lane.png`, which stay at their URLs. |
| `labs/crests-2/` | **Team crests, round 2** (3 December; Josh picked Team crests in round 1 but wanted a better style): the seven bosses as rival teams in three hand-drawn styles (Varsity felt patch, Enamel league pin, Two-ink stamp), a 9-pixel sign and an 18-pixel crest each, in every place a boss shows, on the intro card and beaten. Proposes boss slots at 27 and 36 px to keep pixels square. Notes `docs/design/boss-art/round2.md`. Asked on `labs/picks/` (rebuilt by `tools/picks/build.py`). |
| `labs/advancing-ten-pin/?lv=on` | **Levels** (3 December, Josh's pick from `docs/design/full-rack/`; the same evening moved into the game, so `?lv=on` is just the game; off in the walkthrough and build attempts): a pin bought onto a pin of the same type levels it (asks first with Level up, showing the next level's rule), up to level 3, for the pin's price. Offers of a pin you have carry a gold up-arrow; while placing, the pins it can level show one; level pips under a levelled pin; the readout says L2 or L3. Every pin's level 2 and 3 rule is in `LVTXT` (growth one step faster; reach 1½ then 2 spaces; caps +2 a level; Kingpin +20; Crown counts as two or three; Burner ×3, ×4; Sleeper's strike 1× or 2× more; Runaway twice or three times). Main save and records. `tools/level-up-test.js`. |
| (game) | **Gutter pin** (3 December): a sixteenth new pin. A gutter ball pays half the value of the standing pins next to it (`TUNE.gutterX`). `tools/gutter-pin-test.js`. |
| `labs/backdrops/` | **Backdrop Study**: the game's lane under its four looks and five new backdrops arranged by level slot, three game-to-game states each. Notes: `docs/design/backdrops/` |
| `labs/fonts/` | **Font Specimen**: round two, ten pairings in different directions on real pieces of the game's UI in all four palettes, with a rule-size switch, Pick and Not this with reasons, and a log. Notes: `docs/design/fonts/` |
| `labs/end-screens/` | **End Screens**: three versions of the win card, boss beaten and Run over on real run data. Study and principles: `docs/research/end-screens/` |
| `labs/ball-art/` | **Ball art**: a first-pass distinct look for every ball beside today's sprites. The audit behind it: `docs/design/balls-audit/` |
| `labs/sound/` | **Sound Lab**: a per-sound picker. 23 game events, three or four synthesized candidates each (Web Audio, one `SND` object with `SND.use(picks)`), three music loops, an overview that plays a ball with the picks, and a Copy log with one line per event. Notes and measurements: `docs/design/sound/`; `node tools/sound-test.js` |
| `labs/dusk/` | **Dusk Lab**: the Pieces Lab with the reskin's level 1 (games 1 to 3) drawn at 360x600: the Retro Sun hall (sun sinking a little each game), real-width pins at two-thirds height scaled with depth, the game's pin profile, a pattern on every power band. The number on a pin by URL: `?num=above` (default, as today), `?num=badge`, `?num=badge1`. Throw, UI marks and levels 2 to 4 are the game's own art at 2x. Its own save, log and tab keys (`dusk-*`); progress and lab-piece switches are shared with the Pieces Lab. Notes and shots: `docs/design/reskin/` |
| `labs/pieces-lab/` | Redirects to the game (the Pieces Lab became the game on 29 November). Write-up of the ten pieces: `docs/design/pieces-lab/` |
| `labs/advancing-ten-pin-v2/` | **The game on 25 November**, before the Pieces Lab became the game. Its own keys (`advten2-*`) |
| `labs/advancing-ten-pin-v1/` | **Advancing Ten-Pin, before powers**: the run as of 22 November, with Slow, Spark, Shield, Bomb, Rent and Toll as whole pins. Its log is kept separately |
| `labs/five-pin-bosses/` | **Five-Pin Boss Lab**: the Variety Lab with the Shelves shop, run as four levels of three games (small, big, boss). Each boss game adds one rule: Bolted 3-pins, Bolted corners, Centre post, Twin posts, Left-side start or Right-side start. Trophy capped at +12 per level. Each level has its own hall look |
| `labs/five-pin-variety/` | **Five-Pin Variety Lab**: Five-Pin Run with three changes, each switchable off by URL (`?layout=0`, `?balls=0`, `?spots=0`): from game 2 the rack moves to a different layout each game; the shop sells pins (three, rerollable), balls (two on the shelf, $10, replace yours) and one piece of gear separately; you can pay $3 to swap the next game's rack layout; an empty spot on the rack map buys a sixth pin (back centre) and then a seventh (left flank). Targets as in Five-Pin Run |
| `labs/five-pin-rules/` | **Five-Pin Rules Lab**: Five-Pin Run with one rule change: clearing the rack ends the frame and strikes and clears give no Mult. Targets 35, 60, 100, 160, 250, 400 |
| `labs/combined/` | **Combined Lab**: five frames, a new rack of 6 to 10 pins each frame, a hand of three balls from a small bag, the pins the drawn line takes outlined with its score, one conditional pin or ball offered between frames |
| `labs/throw/` | **Throw Lab**: the throw on its own, with tuning knobs |
| `labs/big-rack/` | **Big Rack Lab**: ten pins, nine balls, the rack only refills when empty |
| `labs/ball-bag/` | **Ball Bag Lab**: nine one-off balls, pick one before each throw |
| `labs/changing-field/` | **Changing Field Lab**: a different rack shape or lane condition each frame |
| `docs/STATE.md` | Where the game stands, the open decisions, and the plan (history to 28 November in `docs/history/`) |
| `docs/pitches/` | Four blind designer pitches (open `index.html` for all four on one page) |
| `docs/playtest/` | Results logs pasted back from play sessions |
| `tools/` | Headless test scripts |

## Tests

```
npm install
npm test        # plays a scripted six-game run through game/index.html
npm run bot     # scores sample racks with a bot that has human-like timing error
npm run ten-pin-bot    # Ten-Pin Lab: same as boss-bot
npm run advancing-bot  # Advancing Rack Lab: greedy, strike and patient bots per game kind
npm run advancing-run-bot  # Advancing Ten-Pin: whole runs, shopping for one build (strike, ripen, harvest)
npm run powers-bot -- stack|combo|runs  # Advancing Ten-Pin powers: one power stacked on a pin, Lantern with Quick growth, whole runs buying powers
npm run save-test  # Advancing Ten-Pin: saves mid-game, on the win card and in the shop, and opens the page again from each
node tools/dusk-shots.js [name ...]  # Dusk Lab screenshots at both phone sizes (docs/design/reskin/dusk-lab/)
node tools/kit-test.js  # the game: build attempts (?kit=) and the one-time move from the Pieces Lab's storage
node tools/pin-families-test.js  # the Pin families lab (?pins=new): every new pin against its text, tiered offers, its own save, nothing new in the normal game
node tools/pin-families-shots.js [name ...]  # its screens at both phone sizes (to /tmp/famshots)
node tools/pieces-lab-test.js  # the game's lab pieces: shop lean, switches, Live/Dead wood, Wedges, the scoring pieces, Pegged pin, Drop ball
node tools/ideas-bot.js <kits.json> [games] [lines] [sig]  # fixed-kit games with and without a candidate piece (kits: docs/design/pieces-lab/model/)
npm run progress-test  # Temperance Lanes progress from run to run: starter shop, milestones, totals, pieces opening, records, boss wall, All pieces
npm run boss-bot       # Five-Pin Boss Lab: whole runs by a bot that aims the best line each ball (args: runs, timing ms, 'all' to play all 12 games, boss ids)
npm run variety-bot    # Five-Pin Variety Lab: strike lines per layout and ball, and how many of the standard layout's still strike (add 7 for seven pins)
npm run rules-bot      # Five-Pin Rules Lab: best frame per build, strike-only against best plan (add a build name and a ms spread to play games)
npm run combined-bot    # Combined Lab: first-ball clears per rack, and the lines that clear the most racks
npm run combined-flow   # Combined Lab: scripted games through the buttons; outlined pins against pins that fell
```

The scripts load the page in jsdom and drive the game's own functions.
