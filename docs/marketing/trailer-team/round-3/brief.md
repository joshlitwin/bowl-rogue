# Trailer round 3: the brief (trl-director, 18 December 2026)

Josh on v1: "the constant zooming and moving is impossible to watch." The six reviews agree why: the camera never moved inside a shot, but almost every cut changed scale (x6 wide, x12 close) or slid the rack, about once a second, from the first frame. Every direction this round meets the rules below. Storyboards: `marketing/trailer/round-3/` (picks page `index.html`).

## Hard rules (motion comfort; nothing ships that breaks one)
1. **Locked camera.** No pan, push or zoom inside a shot; whole-frame motion under 0.5% of frame height a second. The game's own camera moves are cut around: the claw's pull-back, and the screen shake under BEATEN (captured with the shake class off).
2. **One frame for the lane.** Every lane shot is the home framing: the score readout in the top 120 px band, the 180x300 lane x6 below (1080x1920). The readout never changes place or size. **No scale changes this round** (the limit is two): no close-ups, no punch-in on the peak score. Full screens (shop, prize machine, crest cards, end card) are at the game's own size (device scale 3), never cropped in.
3. **Pace.** Shortest shot 1.5 s (ours: 1.96 s), median at least 2.5 s, at most 5 cuts in any 10 s, at most 3 shots in a row under 2 s, at most 22 shots in a 50 s cut. Cuts only, no crossfades, no cut to black.
4. **One ball, one shot.** Never cut inside a ball. A shot may cut in late (as the pins settle) because the cut falls between balls; no same-framing trims inside a ball.
5. **Cards.** On screen at least 0.6 s + 0.4 s a word, never over 12 characters a second, caps at least 43 px, numbers at least 30 px; under a card at most 5% of the frame moving. Two stings at most.
6. **Flashes.** In any 1 s, no area over 5% of the screen with more than 3 flashes; no saturated-red flashes. Run `tools/trailer/flash.py` on every render before Josh sees it.
7. **Loop.** At most 3 cuts, one scale, no text, silent; a still poster under reduced motion.

## Settled where the reviewers differed
- **Music: hall alone.** One song, 92 bpm (beat 0.652 s, bar 2.609 s), never restarted; only its arrangements change (lane, bass and drums under a card, shop, the boss drive layer), on bar lines. No orbit for the climax: one tempo is one cut grid, and v1's 12 song changes were part of what felt restless. Shot lengths are whole beats. Because hall belongs to the warm rec alleys, the opening game was replayed at **Harbord Lanes** instead of Queen Street Alley (same seed, same throws, same scores: 4, 7, 9, 21, 11, 147).
- **Length: set by the pace, not a target.** Long cuts 48–51 s (never over 52 s), short cuts 30 s, loops 7–7.5 s. At a 2.6 s median a 45 s cut holds about 15 shots, which would drop the champions or the shop Josh asked for; his round-2 Yes was to a 52 s cut, and the complaint was motion, not length.
- **Layout: the texting and site master only.** Full frame, readout at the top, as above. The social-safe layout (readout down, lane up, text inside y 290–1056, x 120–840) is a separate render made only if a cut goes to TikTok, Reels or Shorts. No 16:9 this round (Steam is a public-launch job).
- **No jump cuts inside a ball** (editor) over same-framing trims (cinematographer, gameplay): a trim inside a ball is still a time jump.
- **The peak** is the game's own: the ball's 321 card over the lane and the readout at 1054 of 990, then the game's BEATEN stamp over The Roosters. It replaces v1's 3x punch-in, which also cut off the 990.
- **Crest cards** at x6 with the team's name (v1 showed crests x12). The game's own boss card was tried: about 110 characters, too much for 2 s.
- **End card:** the cover at the game's size with Play taken off, 6 beats (3.9 s). No drawn Play button anywhere: the tap is the link the video arrives in, or the page's Play. One line under the cover is Josh's pick: **None** (the cover's own words), **"Free. Plays in your browser."** (the platform reviewer's line, new, needs his OK) or **"Bowling, past 300."** (his hero line, new to the video). No address on screen until there is a short one.

## Words
Only the game's own words, except as marked: "Standing pins advance and double." (the game's hint line), the team names, the game's Last frame card and BEATEN stamp, the cover. New lines needing Josh's OK: "This is bowling." (Bowling, then not) and the end-card line he picks. Pins **advance**, never step. No Balatro, no "hand-drawn", no agent playtester quoted.

## What each cut must teach (in this order, shown, not said)
It's bowling → standing pins advance and double → letting them grow is a choice, and past the red line they cost you → reach the target → special pins you place on your rack → alleys change and targets rise → each alley has champions who bend a rule → the last frame, and you beat them → the name.

## Still open
Sound is planned from the band code, not heard. Staged boards (shops, alleys, bosses, climax) are set through the game's own `mkPin` with real throws; Harbord Lanes game 4 is played ball by ball. Nothing checked on a phone or in a Messages bubble.
