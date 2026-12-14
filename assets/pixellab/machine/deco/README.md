# Prize machine, Deco jackpot parts (13 December 2026)

Josh picked the Deco jackpot look (Yes) and asked PixelLab to draw the marquee, cabinet, claw and chute. Two takes of each (seeds 1 and 2), in the bell's style. 44 generations; balance 1,598 → 1,554. Words in `prompts.json`. Nothing is in the game.

- `base/`: what PixelLab repainted, made by `tools/machine-mocks/base.js` from the game's own machine with the bare Deco mock over it, at the lane's density (one pixel = 2 grid units of the cabinet's 264x300 grid). Repainting a base (edit) keeps every shape where the working machine needs it.
- `raw/`: as PixelLab returned them. `reduced/`: 16 colours (`tools/pixellab-reduce.py`).
- `parts/`: the reduced pictures with holes cut where the game must keep drawing: the shell loses the glass, the control ledge, the side face and the tray; the marquee loses everything below its sign; the chute keeps its mouth open so the tray's landing light shows; the claw head is the top 17 rows of the claw.
- `inplace/`: `node tools/machine-mocks/deco-shots.js <a|b> <dir>`: the machine in Grown pins with the parts drawn over the game's own drawing, at 390x700 and 360x600, plus `-grab` (the middle prize picked and Grab pressed, the claw carrying it).

How it keeps working: the game's `clawDraw` runs unchanged except for the claw: its head is the picture (scaled with depth as the game scales it); the cable, carriage and three prongs stay code (recoloured gold) so they open, close and carry on the game's own timing. The bulbs, the marquee words, the joystick, the NEW button, the tray light, the prizes and the glass are the game's. The side face is code: both shell takes came back flat-on, without it.

Weak spots: the "1 FREE PRIZE" words sit on the rays (busy, as in the mock); take B's lower right corner has a few stray gold pixels.
