# Prize machine: three looks (13 December 2026)

Stage 3 of the PixelLab round, before any spend: how the prize counter's claw machine is drawn now, and three directions as words and a quick mock. Picks page: `labs/pixellab-machine/`. Nothing is in the game.

## Today
`clawDraw` in `labs/grown-pins/index.html` (prize counter section) draws the cabinet in code on a 264x300 grid, mapped to the screen's own pixels each frame: a red cabinet with a gold top and a right side face, a marquee box with 19 chasing bulbs and "1 FREE PRIZE" (PRIZE WON once taken) in Fugaz One, the case (back wall, floor boards, side walls, a rail the claw rides front to back), three stands with name tags, the claw (cable, carriage, three prongs, drawn at its depth among the prizes), a clear chute box front left, glass glints, a gold frame, the control ledge (joystick that leans as the claw moves, the one-shake NEW button with its digit, the coin button), the prize tray that lights as a prize lands, a taped EVERY GRAB WINS card and the coin door. `mocks/today-390-screen.png` is the whole phone screen.

## The mocks
`tools/machine-mocks/mocks.js` paints only the shell over the game's own drawing (marquee, side, glass frame, lower panel round the tray), so the claw, prizes, stands, tags, controls and tray in the pictures are the game's, working. `node tools/machine-mocks/shots.js <dir>` (puppeteer) opens the prize counter in Grown pins with the same three prizes each time and writes `<look>-<390|360>-screen.png` and `-case.png` into `mocks/`.
- **Carnival chrome**: today's red cabinet dressed up: an arched chrome marquee, red sunburst, a ring of chasing bulbs, chrome trim, a starburst on the side.
- **Pin-deck cabinet**: built like the alley: lane-wood body, a marquee shaped like a pin deck's green and cream hood with pin-shaped bulbs, brass trim like the bell, a pin inlay, a ball-return hood over the tray.
- **Deco jackpot**: black lacquer and gold, a stepped crown with a fan of rays and bulbs up its steps, thin double gold lines, chevrons on the side.

## If one is picked
PixelLab draws the static parts in the bell style (Pro Flash with the style strip, the recipe that won the backdrops), the game keeps drawing everything that moves or changes (claw position and prongs, prizes, bulbs lit in turn, the marquee words, the joystick, the NEW digit, the tray light, the glass) on top. Rough cost a take: marquee 6, cabinet shell 6, claw head 5, chute 5, about 22; two takes about 44. The cabinet's grid is twice the lane's pixel density; the parts would be drawn at the lane's size (half the grid) so their pixels match the rest of the game.

## Picked (13 December, night)
Deco jackpot Yes (parts in `deco/`, picks page `labs/pixellab-machine-deco/`), Pin-deck cabinet Redo (`mocks/pindeck2-*`, `pindeck2` in `tools/machine-mocks/mocks.js`, on the same page), Carnival chrome No.

## Deco parts and Pin-deck redo: all No (14 December)
Josh: "start a bit fresh with the machine". Fresh looks in `fresh/`.
