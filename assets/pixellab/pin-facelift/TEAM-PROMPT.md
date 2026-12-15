# Prompt for the PixelLab session: pin facelift and tier names (14 December 2026)

Josh pastes this into the Claude Code session that has PixelLab. It runs the whole round: drawing, team reviews, bot quiz, picks page.

---

You're running the pin facelift for Temperance Lanes, start to finish: the PixelLab drawing and the team review rounds. Pull main first, then read
`CLAUDE.md`, `docs/decisions/look-and-art.md` (newest entries at the bottom), `assets/pixellab/pin-facelift/README.md` and `docs/HANDOFF.md` (top).

**Why.** Josh, 14 December: "pins do need a facelift - they are the weak spot in the visual right now … the current pins are terrible unfortunately."
Today's pins are code-drawn "materials" from each pin's picture (`tools/pin-from-icon/design.js`), with blocky textures. Next to the PixelLab gear,
boss mascots, backdrops and cover they look crude. He chose two directions for round 1: **Classic + emblem** and **Material pins, redrawn** (see the README),
and the whole team: you on PixelLab, the style artist, design reviewers and the bot quiz.

**Where pins are drawn in the game** (`labs/grown-pins/index.html`, one self-contained file; the main game since tonight's ship):
- `bigPin(H,key,pw,opt)`: the shop counter, rack and card pin, built per pixel at height H (counter: H=40, about 18x46, shown at 2 screen px). Returns {cv,w,h,base,baseHW}.
- `matSprite(kind,…)` / `pinKey(o,kind,it)`: the 9x18 lane sprites (drawn at X-4,Y-17), fallen sprites via `turned()`. The Look closer zoom (Soft pixels)
  magnifies these lane sprites, so they set the zoom's quality too.
- `PMAT`, `POWN`, `ptex()`: the materials and textures; `kindOf(item)` gives a pin's key; pairs are split left/right with `PAIRSEAM`.
- `ICONS`, `iconPic()`: the 47 pin pictures (32 px PixelLab icons) on the card and the zoom tags.
- Names under counter pins: `span.ntag` with tier classes `r-u` (uncommon) and `r-r` (rare); the card's tier badge: `tierTag()`.

**Round 1: samples.**
1. Draw the samples the README lists, both directions, at shop size (draw at 36x92 if that's what PixelLab does well, then reduce), in the style of the
   picked gear and boss art (the brass bell style image and the picked Object sheet recipe). Keep it to one or two object sheets per direction;
   log every call, object id, slot and generation cost in the README. Josh is on a $12 plan; spend economically.
2. Make lane versions (9x18) of each sample by reduction plus hand touch-up in code, and a second lane size to compare (about 12x24 drawn at the same
   footprint), since 9x18 is what makes pins hard to read and caps the zoom.
3. Build a picks page as a lab: copy Grown pins (own save keys, like `tools/boss-intro/build.js` does), override `bigPin` and the lane sprites for the sample
   types, and open on the shop with those pins on the counter and rack, plus a lane with them standing, at 390x700 and 360x600. Top bar to switch
   direction (descriptive names, never "Option 2"), Yes / No / Redo per sample, a Results log with Copy. No scrolling at either size.
4. **Team, before Josh sees it** (agents in `.claude/agents/`; subagents can't write files: save their reports yourself under
   `docs/playtests/2026-12-14-pin-facelift/reports/`):
   - the **style artist** places the samples, checks them at both phone sizes and fixes fit (scale, outline, shadow, how they sit on the counter and lane);
   - three **design reviewers** (general agents given a role each): pixel craft (clean edges, consistent light, palette), reading at phone size
     (can you tell the types apart on the lane and the counter?), and fit with the gear, boss, backdrop and cover art. They critique screenshots; fix
     what they agree on;
   - the **bot quiz**: the five new-player playtesters name sample pins from lane and counter screenshots. Reuse `tools/pin-looks/quiz.js` and
     `score-pins.js` (see `docs/playtests/2026-12-13-pin-from-icon/` for how the last three rounds ran). Report per pin.
5. Send Josh the picks link plus one comparison image, with the reviewers' and bots' findings in a few lines. Record his picks in
   `docs/decisions/look-and-art.md` the same day, in his words.

**Round 2 (after his picks):** the full set of 47 types plus pairs in the picked direction, the same review and quiz, then a picks page. Only after he
says so do the pins go into `labs/grown-pins/index.html` (on a branch; run `node tools/grown-lab-test.js`, `grown-dec12-test`, `grown-dec12b-test`,
`grown-guide-test`, `grown-tips-test`, `node tools/preview/read-check.js` with `PAGE=labs/grown-pins/index.html`, and `OUT=/tmp/ship node tools/ship/shots.js`).

**Also in this round: tier names.** Josh, 21:34: "we can still iterate on how to show the names so they clearly read as premium and ultra premium when
uncommon or rare." Today uncommon names get a blue border and rare a gold-ish one (`.ntag.r-u`, `.ntag.r-r`), which barely reads. Mock three or four
treatments in the same picks page (for example: a silver foil plate for uncommon and a gold foil plate with a slow shine for rare; gem or star marks;
a coloured plate with a sheen), restrained, no effect clutter, in the game's look. Same review by the style artist and the readability reviewer.

**Rules** (CLAUDE.md): don't change the throw's feel; no scrolling at 390x700 and 360x600; minimal text; no opaque labels; no cute or chibi art; every lab has a
Results log with Copy; commit as Josh (`Josh Litwin <312256629+joshlitwin@users.noreply.github.com>`), branches for anything beyond a small fix, push with
`git -c push.negotiate=true push origin main`. The other session (cloud) also pushes to main: pull before you start and before you push, keep both
sides in merge conflicts in docs, and don't touch `labs/grown-pins/index.html` or the root `index.html` until Josh has picked.
