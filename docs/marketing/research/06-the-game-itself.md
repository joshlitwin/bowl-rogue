# Temperance Lanes: what's true, distinctive and showable (from the repo, 17 Dec 2026)

Research team 6 of 6 (the game's own marketable truths). Everything here comes from the repo. Josh's quotes are copied exactly from `docs/decisions/*.md` and `docs/STATE.md`, with his dates. Desktop screenshots were taken in headless Chrome outside the repo.

**Read first:** every "player" in `docs/playtests/` is an AI agent (Dana, Rio, Walt, Priya, Kai and the experts in `.claude/agents/`). Their lines can test a hook. They must never appear as testimonials or as real people's words. As far as the repo shows, the only human who has played is Josh, on his iPhone.

## 1. The game in one paragraph
Temperance Lanes is a ten-pin bowling roguelike that runs in a phone browser. To throw, you drag a ring to aim and a diamond to set the bend, then tap READY and THROW while a needle is in the green zone. Tapping early or late pushes the ball off its line. **The board never resets.** After each frame, the pins still standing advance a row toward you and double in value (2, 4, 8, 16, up to 32; some special pins go higher). Knocked-down pins come back on random free spots at the back. A strike brings every pin back worth 2. A pin that crosses the red line at the front breaks apart and takes its value off your score. A gutter ball costs two frames.

Each game gives you 10 frames to reach a target, and losing one game ends the run. The default run is six levels of three games (two games, then a boss): 18 games. Each level is a Toronto-named alley, and its boss is that alley's champion team, whose rule bends play for that game.

Between games you shop at the Pro shop counter: special pins drawn "made of their thing" (Bomb, Lantern, Glass, Anchor, Duckpin…) that you place on your rack. Buying the same kind levels a pin up; a different kind pairs with it (two powers at most). One piece of gear per level sits in a glass case. After each boss, a claw prize machine gives a free pin. Five difficulties: House, Club, Open, Masters, Legend.

Mult was removed on 10 Dec; growth is the only scoring engine. Pins score the instant they fall, their value shown above each, and the score bar fills in real time.

## 2. Hook candidates
**Josh's own words (exact, dated):**
- "Growth is the game, not Mult" (10 Dec, 22:08). Grown pins has him "paying way more attention and planning my throws" rather than "hucking balls" (11 Dec).
- On deliberate gutters in game 1 to let the board grow: "Keep it: it's the drama of letting pins build." (12 Dec, 15:41)
- The red line: "can't wait too long" (22 Nov).
- Scoring should feel "more arcade like and dopamine inducing" (22 Nov).
- First reaction to the advancing board: "Ok this is cool", then "now we're cooking" once powers came in (22 Nov).
- "the lane at 1.3 is actually pretty fun and made the game more interesting and tactical" (16 Dec, 20:54)
- On the new pins: "having them makes it less likely to always have the same opportunities each run so you need to be much more nimble and creative." (16 Dec, 22:37)
- On the gutter rule: "Kind of similar to a hazard in golf." (16 Dec, 20:38)
- "I would love to have more of a challenge." (16 Dec, 20:54); after losing a Club run by 57 on game 18: "I wonder if those higher levels are even possible!!!" (17 Dec, 12:26). His best single game is 1,328.

**What sets it apart:**
- **Restraint is the main action.** In most roguelikes the board or hand resets each round. Here what you choose not to knock down grows toward you and becomes your payday or a debt. The name carries this (the branding write-up, Claude's words: the word suits the choice between knocking pins now and holding back, without being a pun).
- **Aim matters.** `docs/research/roguelike-depth/skill-roguelikes.md`: players shrug when aim is easy but the build is deep (Ultrapool). Here the throw is a real skill and the plan depends on landing it.
- **Nearest rival: Bowlatro** (Steam, March 2025, 3 reviews when researched): pins with effects, special balls, a shop every three frames. "Balatro but bowling" is taken and should not be the pitch. Unknown whether Bowlatro's racks reset; check before claiming the never-resetting board is unique.
- **A real place.** Toronto is where five-pin was invented; each level is a Toronto-named alley, each boss its champion team. None of the comparables in the repo has a place-based frame.
- **Agent lines (internal only, never publish):** Rio named "pins left standing advance a row and double" as the hook and got it at once. Walt: leftover pins stop being a spare and become a debt.
- **Existing tagline candidate:** "Ten pins. Know when to stop." (round-3 branding card). Josh picked the name; the repo doesn't record him adopting the tagline. The live description is "A bowling roguelike."

## 3. Signature moments for footage and screenshots
| Moment | What you see | How to stage it |
|---|---|---|
| Score pops, bar filling | Values pop over falling pins; bar fills live; the ball's total flashes by the back windows | Any run. `tools/tally-shots.js`, `tools/score-pop-shots.js` (`FILM=take:case` CDP screencast) |
| Letting the board grow, then cashing in | 2→4→8→16→32 tags, then one big ball (agents report 54 to 100 point balls) | Play it, or build attempts: `labs/grown-pins/?kit=orchard`, `hold`, `cluster`, `crossing`, `gutterfarm`, `lone`, `strike` (own save) |
| Gold chevrons | Pins growing an extra time (Split, Arrow, Target, Burner, Survivor, Open frame) | Kits, or `labs/pin-fx/` scenes |
| Red line crossing | Line flashes, pin breaks into chunks with its cost; a Catcher's mitt catches it instead | On by default |
| Strike | "Strike! Every pin comes back, worth 2 each." and an X | Hard to stage; new-player agents rarely struck |
| Gutter | Two frame boxes, the second struck, a jolt and a buzz | Throw a gutter |
| Boss card | Team, "Champions of <alley>", rule in large type, PixelLab mascot | Game 3 of any level; `?stage=`; `tools/ship/shots.js`; `labs/boss-intro-mock/` |
| Prize machine | Claw booth with bulbs and bunting; camera pulls back as the prize drops | After each boss; `labs/prize-counter-mock/`; `tools/pick-place/round.js` |
| Backdrops by level | 16 PixelLab alley backdrops with code light effects (rain, bubbles, shimmer, scan line, heat haze, embers, clouds) | `?stage=` or `?looks=` |
| Pro shop counter | Pins on stands with name plates (common, blue uncommon, gold rare), gear behind glass, Level up / Pair / Place | Between games |
| Look closer | Rack zoom, pins redrawn sharp with picture tags | In-game button |
| Pin effect vignettes | Charity, Echo, Fuse, Parachute, Piggy bank, Collection plate, Runaway, Spare change, Wreath | `labs/grown-pins/?scene=<name>` (in-memory save) |
| Fuse doubling the rack, Duckpin popping little pins | Agents' favourite moments | Kits or `?scene=fuse` |
| End screens | Counting tally, Build recap, five colour-coded difficulties | Any run |
| Cover | Roadside at dusk: neon pin sign, alley, old car, lake | Root `index.html` |

Staging tool: `tools/grown-play.js <player> start|newrun [all] [1-5]|tap|drag|hold|throw|wait|look` drives a real run in headless Chrome at 390×700 and saves PNGs at 2×. Screenshots only, no video or sound.

Agents' favourite moments: growing a pin and smashing it, the neon change at level 2, the claw, boss art, a boss win, comebacks.

## 4. What new players struggled with (agents only; no real touch tested)
Rounds: `docs/playtests/2026-12-11-grown/`, `docs/playtests/2026-12-16-tutorial-5/`. Marketing must not promise these:
- **Aim doesn't feel honest:** players put the ring on a pin and watched the ball curve past (edge pins, pins at the line). Don't sell "pinpoint precision"; the first minutes are learning the curve.
- **Strikes are rare early.** A trailer of strike after strike would misrepresent a first session.
- **The guided first game can spiral into a loss** (Josh wants it losable).
- **Reading pins on the lane is hard** (9×18 px). Josh: "reading the pins is a must before testers" (14 Dec).
- **Runs are long** (six games felt "far longer than a commute"); saved at every ball.
- **Uneven difficulty:** early games end with 1 to 5 frames left; games 4 to 6 get easy once a build runs; Short line at game 6 feels like a wall.

Fixed since: gear couldn't be bought, the gutter rule was never said in words, no per-ball breakdown, confusing shop drag, tiny dot maps.

## 5. Assets marketing can use now
- `assets/share.png`: 1200×630 link preview, neon "Temperance LANES" over a brown wall and three lanes; the older code-drawn look, not the PixelLab cover.
- `assets/icon.svg`, `icon-32/180/192/512.png`, `manifest.webmanifest`.
- Cover art 192×344 in `assets/pixellab/cover/raw/` and `reduced/`: `roadside.png` (live; Josh: "Roadside is pretty amazing"), `ball.png` (Josh liked it, "maybe as a loading screen?"), `hall.png` (No). `inplace/roadside-390.png` (780×1400) with title and Play.
- Boss mascots `assets/pixellab/boss-intros/reduced/` (`picks.json`); crests `assets/pixellab/mascots/`.
- Backdrops `assets/pixellab/backdrops/reduced/`, `backdrops-redo/`, `backdrop-steps/` (180×40 strips; small, need upscaling or capture).
- Pins `assets/pixellab/pin-facelift/` (`ship.json`); gear `gear/`, `gear-set/`; prize machine `machine/`.
- Branding board `docs/design/branding/index.html` (`?card=temperance-lanes`), `temperance-lanes/card.png`.
- Fonts: Fugaz One (headings), Jost (numbers and rules), Silkscreen (the cover's "A BOWLING ROGUELIKE"). The neon title is drawn in code (`neonWord`/`textMask` in root `index.html`).

**Missing:** a standalone wordmark (SVG/transparent PNG); a link preview in the PixelLab style; landscape or large key art; clean screenshots, GIFs, video; a maskable icon; any copy longer than four words; a press kit; a share-your-score card (no share feature exists).

## 6. Technical facts that affect marketing
- **URL:** https://joshlitwin.github.io/bowl-rogue/; Play opens `labs/grown-pins/`. Lab traces friends would see: tab title "Grown Pins Lab · Temperance Lanes", "labs" in the address, a locked Labs link on the cover, "Results log" on Run over and "Log" on the rack sheet.
- **Desktop:** built for phones (checks only at 390×700 and 360×600). At 1440×900 the cover is a centred phone column with Play far below the art; in the game the lane centres at about 435 px but top bars and the READY bar stretch full width. A mouse works. Playable, but looks like a stretched phone app.
- **Possible first-screen problem:** in fresh headless browsers at 390×700 and 1440×900, the guide's first box ("Score 60 in 10 frames to win…") appeared on top of the New run sheet. Two overlays on a new player's first screen; confirm on a phone.
- **Installable:** manifest (Temperance Lanes / "Temperance", standalone, #1d100a, icons 192, 512, SVG), apple-touch-icon 180. No service worker (no offline); fonts load from Google.
- **Link preview tags:** og:title "Temperance Lanes", description "A bowling roguelike.", og:image share.png 1200×630, summary_large_image.
- **Load size:** game is one 1.57 MB HTML file (about 650 KB gzipped, 136 embedded PNGs) plus fonts; cover 45 KB.
- **Saves:** localStorage only, per origin. **A frozen friends release on the same site would share the live game's save keys** unless it gets its own prefix (as `labs/preview/` did).
- **No version label** in the UI.
- **Sound:** all code-generated (33 sounds, eight level songs with lane, shop and boss versions), starts on first tap. Headless screencasts have no audio; the trailer needs a real browser recording.
- **Untested:** real touch, iOS Safari, motion.

## 7. History and voice
- Five-Pin Run (20 Nov) → advancing ten-pin board (22 Nov) → name picked 22 Nov after Josh: "Go less cutesy and smart. Something like the name of a street or bowling alley related to the history of Toronto bowling." → Mult and Pieces Lab era → Grown pins main game since 11 Dec → PixelLab art 14 Dec, new pin art 15–16 Dec.
- **Toronto** (`docs/design/branding/toronto-history.md`): Tommy Ryan devised five-pin around 1909 at his Toronto Bowling Club and never patented it. *Unconfirmed:* one account puts his first ten-pin alley above a store at Yonge and Temperance. Marketing must not state it as fact.
- **Alleys:** Harbord, Riverdale, College, Sherbourne (Alley), Queen Street (Alley), Junction, Liberty, Bremner, Leslie Spit, Bluffs, Downsview, Tower, Beacon, Allan Gardens, Lower Bay, Cherry Beach.
- **Champion teams** (varsity felt-patch crests): Gators, Rams, Bulldogs, Night Crew (Mop bucket), Wolves, Sharks, Polar Bears, Moths, Crows, Raccoons, Owls, Bats, Eagles, Turtles, Foxes, Crabs.
- **In-game voice:** plain, second person, short, numbers over adjectives ("Knock a pin down to score its value." "Pins left standing advance and double in value." "A pin that crosses the red line takes its value off your score." "Strike! Every pin comes back, worth 2 each." "Gutter: this frame and the next are lost."). Words: pins "advance", never "step"; "value"; "limit"; "frames"; "Game N".
- **Josh's rules:** no AI taglines, less text (22 Nov); show, don't tell; no ellipses; no cute or chibi art, no effect clutter; descriptive names; "Stay pixel." (12 Dec; comic style dropped: "it ain't it"); style reference a brass lane bell (chunky, lit top left, one dark brown outline, warm, no dithering); mascots are animals in a felt-patch look, not cute.
