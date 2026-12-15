# PixelLab boss intros (14 December 2026)

Stage 4 of the PixelLab round: each boss mascot drawn at 64 px for the boss card (the intro sheet before a boss game), with the picked 32 px mascot as the reference so it stays the same character. Nothing here is in the game. Picks page: `labs/boss-intro-mock/`.

## What is here
- `raw/<key>-<0..15>.png`: every candidate PixelLab returned, 64x64, 16 per boss. Keys are the game's boss keys; the Mop bucket (`tentacle`) is `mop0` (the "Wringer, face" crest) and `mop5` ("Bucket and sign"), because Josh hadn't chosen between them.
- `reduced/`: the same at 16 colours at most (`python3 tools/pixellab-reduce.py raw reduced 16`; raw frames have 20 to 30). `counts.json` has the counts.
- `takes.json`: the three candidates picked from each boss's 16 for the page (four for the Mop bucket, two of each direction), as `<key>-<index>`. Chosen by eye for likeness to the 32 px mascot, a clean silhouette and the mascot's pose.
- `prompts.json`: each job id, its subject, its reference and the shared wording. `jobs.txt`: the job ids.

## The calls
`create_image_pro`, 64x64 (10 generations, 16 candidates a call), one call per boss plus a second Mop bucket call: 17 calls, 170 generations. Reference image: the picked 32 px mascot, reduced (no felt edge), "the character to redraw larger: same design, pose and colours". Style image: the brass bell, copying outline and shading only, so the colours come from the mascot. The raccoon (Pickpocket) was refused twice by PixelLab's content filter with no reason given (refusals were not charged); a third wording went through. Balance 1,360 before, 1,190 after.

## Notes
- Low ceiling's bat came out red-brown on every candidate, where the 32 px bat is dusky purple.
- Bare rack's mascot is the locust picked for the crests; the game's team name still says The Moths.

## The picks page
`node tools/boss-intro/build.js` copies Grown pins to `labs/boss-intro-mock/` (saves under `advten-bim-`), opening the real boss card. The mascot sits over the card's picture, which keeps playing dimmed behind it, at a whole-number scale (4x, 256 px, at 390x700; 3x, 192 px, at 360x600) with a short step-in. Top bar: the 16 bosses; bottom: Today or a take, then Yes/No/Redo. Bowl only keeps the card open. `tools/boss-intro/shots.js` checks both phone sizes.

## Round 2 (14 December)
Josh's log: a pick for 14 bosses (in decisions, look-and-art), Pickpocket and Low ceiling Redo, and "Let's lose the illustration underneath though?". Round 1's takes are kept in `takes-round1.json`; `takes.json` now holds each pick (shown as Picked) and three takes for each redo:
- Pickpocket (`pick2-*`): round 1 put the raccoon in jackets and turned it; the redo asks for just the animal, snarling, as the 32 px one is.
- Low ceiling (`ceil2-*`): round 1 came out red-brown; the redo asks for the reference's dusky purple and copies only the outline from the bell, so the colour comes from the mascot. It is purple now.
The page no longer draws the card's picture under a take: the mascot stands alone on the card's dark box with a faint warm glow. Today still shows the card as the game draws it. 2 calls, 20 generations; 1,170 left.

## Picked (14 December)
Every boss has a pick: `picks.json` maps each boss key to its 64 px frame in `reduced/` (Pickpocket `pick2-1`, Low ceiling `ceil2-12` from round 2). Nothing is in the game.
