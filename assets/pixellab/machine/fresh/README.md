# Prize machine, fresh looks (14 December 2026)

After the Deco parts and the Pin-deck redo were all No, Josh: "start a bit fresh with the machine". Three new directions, mocked in code, no PixelLab spend. Unlike the first mocks (`../mocks/`, which painted only the shell), each look here recolours the game's own `clawDraw` (case inside, floor, rail, stands, frame, ledge, tray, coin door) by swapping its colour literals, then draws a new sign on top (`tools/machine-mocks/fresh.js`). The claw, prizes, controls and timing are the game's own; each look was grabbed once (`-390-grab.png`) and the claw carried the prize.

`node tools/machine-mocks/fresh-shots.js <dir> [neon,penny,trophy]` writes `<look>-<390|360>-screen.png`, `-case.png` and the grab.
- **Neon night**: black cabinet, pink and cyan tube outlines, a neon sign, a violet case with a pink floor grid.
- **Penny arcade**: oak and nickel, an arched cream glass sign lettered in red with amber bulbs, red velvet case, cream tiled floor.
- **Trophy case**: walnut, green felt floor, brass rail and frame, an engraved brass nameplate, spotlights on the prizes.

Picks page: `labs/pixellab-machine-fresh/`. Nothing is in the game.
