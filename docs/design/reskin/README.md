# Reskin: neon pixel art at 360×600

Started 28 November 2026. Josh is trying out a new look before deciding on it.

## Picks so far
- Target: clean, dense neon pixel art (in the spirit of Pixel Jeff and Kirokaze) at 360×600, twice the game's resolution. Same camera, same throw.
- Level 1 look: **Retro Sun with the warm lane**. A locked palette that shifts hue in the shadows, stepped and dithered light, and bloom on bright pixels only.
- Four levels, three games each: Dusk, After Close, The Computer, Arrival. Josh's picks for levels 2 to 4 haven't come in yet.
- Proportions: pins at real width and two-thirds of real height, scaled with depth. Hall props are sized in inches at their depth. The deck runs under and past the back row.
- Pins: body colour shows the type, and each power is a band across the widest part. Pins and ball are drawn outside the palette and light, so type and power colours stay exact.
- Round 6 (reading the pins): band patterns yes; back-row rim no; number as a badge on the head maybe (with or without 1s); digits on the head no. Josh found the pointed heads in the mockups looked wrong, and thinks the game's current number above the pin may be fine.

Mockups: Round 5 (the four levels) https://claude.ai/artifact/78mhsgXvazcPs6VFu9ynav, Round 6 (reading the pins) https://claude.ai/artifact/5SDVx9yhiNc7jC81JjcJCe.

## Dusk Lab (`labs/dusk/`)
The Pieces Lab (claw, game conditions, lab pieces, Next preview) with level 1 in the new look, so the open questions get settled in play:
- Do the numbers read in a real throw: above the pin (`?num=above`, the default) or as a badge (`?num=badge`, `?num=badge1`)?
- How do fallen pins look in the new style? For now a fallen pin is its standing art turned on its side.
- Does the lit hall hold up at game speed? The hall is rendered once per game (about a tenth of a second, the first time a game is drawn), and a frame then costs well under a millisecond.

What's new: the hall, pins and ball for games 1 to 3 on the lane camera. The sun sinks a little each game. The ball number and score sit on two scoreboards hanging from the top beam. Pins use the game's own profile (round head), with patterned power bands split by dark lines.

What's unchanged, drawn at 2x: the throw marks (dots, aim ring, bend handle), the red line, score pops, boss pieces, the top-down view, levels 2 to 4 (After Close from game 4, as today), and every sheet: shop, rack, win card, intro. Shop and rack pin art are still the old pins.

Save, log and tab use their own keys (`dusk-save`, `dusk-log`, `dusk-tab`). Progress (`piecelab-progress`), the lab-piece switches and tips flags are shared with the Pieces Lab, so the shop opens as far as it has there. The Next preview's faint pins are drawn in the new art too.

Checked: the Pieces Lab test, the game's save test, peek test and run bot, all pointed at the lab copy, pass with no page errors. The tips test fails two checks that fail the same way on the Pieces Lab itself (it was written for the game's log and save). The level-4 dissolve and the top-down view draw without errors. `node tools/dusk-shots.js` writes screenshots at 390×700 and 360×600 to `dusk-lab/` (PNGs are not committed). Real touch input has no automated coverage.
