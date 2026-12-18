# Cinematographer: review of trailer v1 and a motion budget for the next round (trl-cinematographer, 18 December 2026)

From the role's reading, v1's edit.py, lib.js and capture.js, the raw captures in /tmp/trailer-v1 and contact sheets of all three videos (work files in /tmp/trl-cine/). Sound not heard.

## What v1 does
No camera moves inside a lane shot: `compose()` uses a fixed crop per shot and `CAM.lane` is a fixed projection. The "constant zooming and moving" is the cuts: the picture changes scale or position on almost every cut, about once a second.

| | Pins first 9:16 | Pins first 16:9 | Fun cut 9:16 | Loop |
|---|---|---|---|---|
| Shots / length | 43 / 51.6 s | 43 / 51.6 s | 30 / 28.8 s | 7 / 7.5 s |
| Cuts per minute | 49 | 49 | 60 | 48 |
| Median shot | 1.2 s | 1.2 s | 0.8 s | 1.1 s |
| Shots under 1 s | 16 | 16 | 19 | 2 |
| Cuts changing framing or scale | 30 of 42 | 30 of 42 | 16 of 29 | 5 of 6 |
| Lane cuts flipping full lane / close-up | 14 (x6/x12, 2x) | 14 (x4/x12, 3x) | 7 | 5 |
| Rack jump at lane-to-lane cuts (median / max) | 180 / 457 px | 216 / 357 px | 0 / 457 px | 198 / 255 px |
| Average time between scale changes | 1.66 s | 1.66 s | 1.69 s | 1.25 s |

Worst offenders: the climb (0:05–0:17) alternates a 0.8 s x12 close-up per hit with a 1.2 s x6 full lane per advance, 10 size flips in 12 s, and the close crop swaps between x=45 and x=60 so the rack slides 180 px; the cold open is one take cut in three with a 120 px slide; the climax has three scale changes in 2.6 s; claw shot 3 is the only zoom inside a shot (the game's pull-back, about 0.70x over 0.8 s at a non-whole scale, so it shimmers); Runaway and Fuse close-ups crop to the lane's left edge right after the full-screen counter; 16:9 is worse (a 720 px lane column, every close-up full frame, a 3x jump 14 times); five pixel-art scales in 52 s.

Right in v1: the four alleys (0:24–0:31), 7.2 s with no scale change and the readout fixed. Cut everything the way that stretch is cut.

## Motion budget (rules)
1. The camera is locked in every shot. No pans, pushes or zooms inside a shot, the claw pull-back included. Zero planned moves this round.
2. One home framing per orientation; every lane shot uses it unless listed in rule 3.
3. Scale changes only at cuts, whole numbers only. Pins first: at most 3 (close-up open to full lane; the climax ball close-up; a punch-in on the peak score). Fun cut: at most 2. Loop: 0. Full-frame screens (shop, claw, crest cards) are each held at one scale and never zoomed.
4. The rack doesn't move between cuts: 0 px shift between lane shots at the same scale; the lane in the same place across alleys.
5. Lane shots at least 1.5 s; cards, counter and claw at least 1.2 s; nothing under 1.0 s but the black beat. Targets: Pins first about 2.3 s a shot (about 22 shots); fun cut about 1.5 s (about 18). Shorten the fun cut by dropping beats, not by shortening shots.
6. One ball per shot: throw to rest is 3.2–3.6 s (impact ~0.5 s, the advance at 2.5–3.0 s, lasting 0.65 s). Show it in one framing from ~0.3 s before impact through the advance; trim ~1.2 s of settling with a same-framing cut, so a ball takes ~2.2 s.
7. Cuts only, no crossfades.

## Framing plan
- **9:16 (1080x1920):** home is v1's full lane: the readout in a 120 px band at the top, the whole 180x300 lane at x6 from 120 to 1920; the readout never moves. Close-up (x12, a 90x160 crop) for two shots only, the cold open (one locked crop, 2.5 s or more) and the climax ball (about 1.5 s), in the same crop window. Score punch-in at 3x, held at least 1.5 s. Open question: the red line sits below the social safe band (matters for social cuts only).
- **16:9 (1920x1080):** home is the full lane at x3 (540x900) centred under the readout, the sides in the alley's edge colour; or v1's x4 (rows 0–248) if the size is missed, losing the bottom of the lane. Close-up x6, a 180x180 crop as a centred 1080x1080 square (2x the home, not v1's 3x). No x12 full-frame close-up.

## v1 shots: keep, merge, reframe, drop
- **Keep (full lane, locked):** climb-2s with its card; climb-4s, 8s, 16s; cash-won; fuse-doubled; the four alleys (2.0 s each); boss-short and boss-bolted; climax-aim; the crest cards; both counter triplets (~2.0 s); the black beat; the end card.
- **Merge:** red-cross with red-after (2.4 s); boss-sweep-1 with -2; claw-1 with claw-2 (one locked 1.5 s shot).
- **Reframe:** open 1–3 into one locked close-up, then one cut to the full lane; climb-hit2 to 5 and cash-hit into their ball's full-lane shot (the climb as six whole balls in one framing); runaway-fires and fuse-spark as full-lane shots, fuse-spark merged with fuse-doubled; climax 1–3 into one 1.5 s close-up; climax-peak held 1.5 s.
- **Drop:** claw-3 (the resampled pull-back); in the fun cut, the claw beat and one boss pair; the loop's four close-ups (the loop becomes one locked full-lane take of climb frames 1–3, same-framing cuts only).

Not checked: sound, full-speed feel, a real phone.
