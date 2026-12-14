# Prize machine, sized up (14 December 2026)

Josh's picks from the five directions: Diner dome A and B, Boardwalk booth A; and the name tags go. Each taken up to the prize counter's size on the working machine, three takes each. 54 generations; balance 1,474 → 1,420. Words in `prompts.json`.

How: `tools/machine-mocks/sized.js` paints each look's shell in code at the counter's exact layout (no lettering anywhere), and `sized-base.js` renders it at the lane's density (132x152, one pixel = 2 grid units of the cabinet's 264x300 grid) with the glass, the ledge and the tray flat: `base/`. PixelLab repainted each base (Pro Flash edit, the picked concept candidate as reference), so every shape stays where the working machine needs it: `raw/`, `reduced/` (32 colours). `parts/` are the reduced pictures with three holes, where the game must keep drawing: the glass, the control ledge, the tray's mouth.

`sized-shots.js <look> <part> <outPrefix>` puts one together in Grown pins: the game's own `clawDraw` with the look's colour swaps (case inside, floor, rail, stands, frame, ledge) and the name tags taken out; everything outside the three holes cleared and replaced by the shell. The claw, prizes, controls and timing are the game's; a grab was run for each take (`inplace/*-390-grab.png`). The NEW button's label and digit stay: they are the shake control.

Gone: the "1 FREE PRIZE" marquee, the chasing bulbs, the EVERY GRAB WINS card, the name tags. Picks page `labs/pixellab-machine-sized/`. Nothing is in the game.
