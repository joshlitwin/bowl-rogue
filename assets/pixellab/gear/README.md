# PixelLab gear icons (trial, 13 December 2026)

A trial of PixelLab on the gear icons only. Nothing here is in the game. Compared side by side with the current Bold objects in `labs/gear-icons-pixellab/`.

## What is here
- `current/`: the game's icons now, exported from `labs/grown-pins/index.html`. `<key>-bold13.png` is the 13x13 Bold object (the rack shelf shows it drawn at 26 and sized to 22 px). `<key>-fine26.png` is the 26x26 redraw the shop cabinet shows at 2x (52 px); Headliner, Night shift, Tip jar, Punch card and Seed bag have none, so the cabinet shows the 13x13 at 4x. `gear.json` has names and rules.
- `<key>-a.png`, `<key>-b.png`: the two PixelLab takes per piece, trimmed to the art and centred on a 26x26 canvas (32x32 where the art is taller or wider than 26). `takes.json` says where each came from, its art size and colour count.
- `items.json`: the per-piece prompt used for take A.
- `raw-a/`, `raw-b/`: the 64 frames each call returned and `sheet.png`, the frames stitched back together.
- `refs32/`: the eight reference icons padded to 32x32 for call 2.

## Calls (create_1_direction_object, view sidescroller, transparent background, no palette lock)
Shared description for both calls: "single bold game item icon, one whole object filling the square, chunky dark brown outline, flat four-tone shading lit from the upper left, no background, no text".
Style images (eight, the most the tool takes at this size): the current 26x26 icons of Brake, Deep net, Hothouse, Overtime, Rebound, Rush, Light pins, Heavy pins.

1. **Call 1**, object `d79ed7e0-be15-46cc-9cef-e5b9b5c4bbdb`, 10 generations. Style images at 26x26, so a 26 px canvas, 64 slots; slots 0-14 had the fifteen prompts in `items.json`. PixelLab cut the frames on a 26 px grid but drew the objects on a ~29.7 px grid, so every frame holds parts of its neighbours and the sheet's top row and left column are clipped. Slots 9-14 (Tip jar, Punch card, Seed bag, Wedges, Light pins, Heavy pins) are whole in the stitched sheet and were cropped out as their take A; slots 0-8 were lost.
2. **Call 2**, object `3830a3bf-a72a-467e-8212-baa1dfd275e8`, 10 generations. The same eight icons padded to 32x32, so a 32 px canvas; it cut cleanly. Slots 0-8: take A again for the nine lost pieces (same prompts as call 1). Slots 9-23: take B for all fifteen, each prompt prefixed "simple chunky icon, big flat shapes, readable at tiny size:" and shortened (wording in `takes.json`).

The other 40 to 49 slots of each call are filler the tool draws from the shared description (keys, potions, swords); they were not used.

## Cost
20 subscription generations of the plan's 40 (10 were already used before this trial; 10 remain). USD credits: $0.00 before and after. The account reports its plan as "trial".
