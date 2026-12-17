# Prompt for the PixelLab session: Gutter guard and the eight new pins (17 December 2026)

Josh pastes this into a Claude Code session that has PixelLab.

---

You're drawing the last stand-in art in Temperance Lanes with PixelLab: one gear and eight pins. Pull `main` in joshlitwin/bowl-rogue first, then read `CLAUDE.md`, `docs/decisions/look-and-art.md` (newest entries at the bottom), `assets/pixellab/gear-set/README.md` and `assets/pixellab/pin-facelift/README.md` (the Round 2 section). Those two READMEs hold the recipes Josh picked; follow them rather than inventing a new look.

**What's a stand-in today** (the game is `labs/grown-pins/index.html`):
1. **Gutter guard** (gear, `GEAR.guard`: "A gutter ball costs one frame, not two."). Its picture in `ART.gear.guard` is a 32x32 bumper rail I drew by hand in the gear format `{w,h,p,s}`.
2. **The eight new pins**: Holdover, Spare change, Wreath, Arrow, Split, Collection plate, Duckpin, Turkey. Their sprites are recoloured Plain pins with a belly mark (`tools/pin-facelift/newpins.py`, `assets/pixellab/pin-facelift/extra.json`). Read each one's card text in the game before you describe it.
3. Optional, only if the budget allows: the **wet floor sign** the Mop bucket boss sets on the lane (`signSpr()`, about 11x16 lane pixels), and Duckpin's **little pins** (`duckSpr()`, 7x11). Both are drawn in code now.

**How to draw them**
- **Gutter guard**: the gear set's Object sheet recipe: `create_1_direction_object`, the brass bell (`assets/pixellab/style-test/ref/brass-bell.png`) as the one style image, 32 px canvas, the shared description from `assets/pixellab/gear-set/prompts.json` word for word. Three or four subjects, e.g. a padded bumper rail along a lane's edge, a rubber gutter bumper with a bowling ball resting on it. Keep 2–4 takes.
- **Pins**: round 2's recipe: `create_1_direction_object`, 48 px canvas, `view: sidescroller`, the padded bell as style image, each slot "a bowling pin made of <its thing>". Same silhouette as the other pins; one bold colour and one big mark so it reads at 9x18 on the lane; never a bottle, sack or pile, no cork (the review round's lesson). Two takes per pin. Pick each pin's material from what its card does; it must not look like any existing pin (compare against `assets/pixellab/pin-facelift/round2/reduced/`).
- Put several subjects on one sheet (the gear and the pins can share one) and keep the spend low. Check the balance before and after, and log every call (tool, object id, slots, generations, balance) in `assets/pixellab/round5-art/README.md`. Raw frames in `raw/`, reduced in `reduced/` (`tools/pixellab-reduce.py`: 8 colours for gear, 16 for pins).

**Then a picks page, not the game**
Nothing goes into the game until Josh picks (his rule). Make `labs/round5-art/`: a copy of Grown pins with each take swapped into the real shop counter, rack, card and lane (the pin-facelift tools under `tools/pin-facelift/` already do this; `sprites.py` makes the shop and 9x18 lane sprites, with hand touch-up at lane size), plus the gear in its cabinet and on the card. Yes/No per take, notes, a Results log with a Copy button. Check it at 390x700 and 360x600 with no scrolling. Add its row to `README.md` and its link to `labs/index.html`. Commit as Josh (`Josh Litwin <312256629+joshlitwin@users.noreply.github.com>`) and push the page to `main` so he can open it at https://joshlitwin.github.io/bowl-rogue/labs/round5-art/. Send him that link.

**When he sends his picks**
Ship them: add the picks to `round2.py`'s `PICK` (or `extra.json`), run `tools/pin-facelift/ship-data.py` then `ship.js` to rewrite the `PINART` block, put the gear frame in `ART.gear.guard`, and drop the new pins from `newpins.py`. Run `npm test`, `npm run bot`, `node tools/grown-lab-test.js`, `node tools/newpins-play-test.js` and `node tools/grown-lab-shots.js shop-newpins newpins-lane tags-tiers`, and look at the shots. Add a dated line to `docs/decisions/look-and-art.md`. He has said to push fixes to `main` when they're ready, so push once the tests pass and tell him what changed.
