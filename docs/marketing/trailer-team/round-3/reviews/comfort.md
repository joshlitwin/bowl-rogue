# Motion comfort and phone readability review of trailer v1 (trl-comfort, 18 December 2026)

Measured: Pins first 9:16 (51.6 s) and the fun cut 9:16 (28.8 s) at 60 fps, the loop (7.5 s), and the landscape cut from the edit code. Shot boundaries from edit.py's `resolve()`; motion by optical flow on 135x240 frames; flashes by relative luminance on an 8x6 grid. Scripts and data in /tmp/trl-comfort/ (shots.py, motion.py, agg.py, flash.py). Sound not heard, not watched at speed, no real phone.

## 1. The "zooming" is the edit, not camera moves
- Whole-frame motion is 0.0–0.2% of frame height a second in every gameplay shot; only 1–10% of the frame moves (ball and pins). The one real move is claw-3 (40.9 s): 48% of the frame moving at 24% of frame height a second.
- The zoom is the cut between scales: x12 close, x6 wide (2x); landscape x4 and x12 (3x).

| | Pins first | Fun cut | Loop |
|---|---|---|---|
| Shots | 43 | 30 | 7 |
| Median shot | 1.2 s | 0.8 s | 1.1 s |
| Shortest | 0.4 s | 0.3 s | 0.8 s |
| Cuts a second | 0.81 | 1.01 | 0.80 |
| Cuts changing the kind of view | 30 of 42 | 16 of 29 | 5 of 6 |
| Lane-to-lane cuts with a 2x jump | 14 of 24 | 7 of 20 | 5 of 6 |

- Worst stretch: Pins first 3.0–15.8 s, close and wide alternating 11 times in 12.8 s.
- More size jumps: the counter at 1.67x the game's interface scale; the claw at 2x; 64 px crests shown 12x; the climax wide, close, wide, then the score at 3x within 2.1 s (44.1–46.2 s).
- The board's own advance grows pins as they come forward, which reads as a slow push-in on every wide climb shot.
- The page loop repeats the pattern: five 2x jumps in 7.5 s.

## 2. Flashes
Whole screen: one cut to black (47.2 s), a pass. The climax close-ups (44.6–45.6 s) are a probable fail on a phone: 5 of 48 zones (~10% of the screen) flicker at 6–7 luminance flashes a second from the score pops, and ~10% has more than 3 saturated-red changes in that second. WCAG's area limit (25% of a 10° field) is about 6% of a 6.1-inch phone at 30 cm.

## 3. Text size and time on screen (6.1-inch iPhone, 1 px ≈ 0.06 mm)
| Text | Height | On screen | Load |
|---|---|---|---|
| "Standing pins advance and double." | caps 43 px (2.6 mm) | 2.4 s | 13.8 characters a second, tight for slow readers |
| Last frame, "need 257" | 32 px | 1.4 s; 0.8 s (fun cut) | fun cut 22.5 characters a second, over 17 |
| Pin values | 30 px (1.8 mm) wide | ~1.2 s an advance | readable, small |
| Score readout | 37 px digits | throughout | in the covered top band |
| Crest names | 75 px | 1.2 s; fun cut bare crests 0.8 s | |
| Peak score | 115 px | 1.0 s | big enough |
| End card | | 4.0 / 3.0 s | fine |
In a Messages bubble everything is smaller.

## 4. What TikTok, Reels and Shorts cover (1080x1920)
Top ~269–288 px; bottom 672 px on Reels and Shorts (below y 1248), up to 864 px on TikTok (below y 1056); right edge 192 px (Shorts) and 238 px (TikTok). Covered: the score readout (y 18–102, all three); the advance card (y 1134–1327: all of it on TikTok, its second line on Reels and Shorts); the Last frame card (same); crest names (y 1329–1404, all three); end-card title (y 72–281) and Play (~1440–1581), all three. Safe: the red line in wide shots (~927). A texted file or the site has no overlays.

## 5. Hard limits for the next round
1. Locked camera: whole-frame motion under 0.5% of frame height a second in every shot; the claw pull-out cut or trimmed.
2. One lane scale for gameplay (x6 portrait, x4 landscape). At most 2 scale changes in the trailer, each held at least 2.0 s and cut on a still moment, never mid-roll; never alternate close and wide. Shop and claw at the game's own interface scale (full width at device scale 3), not cropped in.
3. Pacing: shortest shot 1.5 s, median at least 2.5 s; no more than 5 cuts in any 10 s; no more than 3 shots in a row under 2 s; a 50 s cut at most 22 shots.
4. The readout keeps one place and size in every gameplay shot.
5. Flashes: in any 1 s window, no area over 5% of the screen with more than 3 flashes; no saturated-red flashes; at most one cut to black. Run tools/trailer/flash.py before anything goes to Josh.
6. Cards: at least 0.6 s + 0.4 s a word (6 words, 3.0 s; 1–2 words, 1.5 s); never over 12 characters a second; caps at least 43 px, other numbers at least 30 px; under a card no more than 5% of the frame moving.
7. Social safe band: any cut for TikTok, Reels or Shorts keeps text, readout, crest names, end-card title and the ask inside y 290–1056, x 120–840 (a rebuilt layout: readout down, lane up). The texting and site master may use the full frame but meets rules 1–6.
8. Page loop: at most 3 cuts, one scale, no card; a still poster under reduced motion.
9. Landscape: the same rules; the 3x close-up jump goes.

Not checked: loudness; real feed apps on a real phone; sharpness after platform re-encodes.
