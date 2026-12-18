# Editor's review of trailer v1 (trl-editor, 18 December 2026)

Measured from v1's edit.py and checked against the MP4s (ffmpeg scene detection matches the shot list). Work files in /tmp/trl-edit/. Sound not heard; beats from the game's song code.

## What makes it "constant zooming and moving"
- The camera never moves inside a shot (except the game's own claw pull-back in claw-3). The "zoom" is cutting between two scales of the same lane: x6 wide and x12 close (x4 and x12 in 16:9, a 3x jump).
- Pins first, 0–17 s: 11 scale-changing cuts in 12.8 s, about one every 1.1 s. Each hit-to-advance cut also jumps about 1.5 s forward (the close shot ends 0.5 s after impact, the wide picks up at the advance), so every cut is a zoom and a time jump at once and the pins lurch.
- The open-2 to open-3 reframe slides 10 game pixels (120 px) mid-action.

| | Pins first (51.6 s) | Fun cut (28.8 s) |
|---|---|---|
| Edit entries / cuts as listed | 43 / 42 | 30 / 29 |
| Visible cuts | 37 (0.72 a second) | 26 (0.90 a second) |
| Mean / median gameplay shot | 1.31 / 1.20 s | 1.02 / 0.90 s |
| Shots under 1 s | 9 | 13 |
| Shots of 2 s or more (not the end card) | 2 | 0 |
| Cuts that change scale | 15 | 8 |

How long things stay readable: settled pin values after an advance stay 0.43 s (Pins first) and 0.03–0.13 s (fun cut); hit pops are cut 0.5 s after impact while pins still fall; crest cards 1.2 s (the fun cut's bare crests 0.8 s); "LAST FRAME need 257" 1.4 s, then 0.8 s in the fun cut (over 17 characters a second); the peak score 1.0 s; the advance card 2.4 s (fine); end card 4.0 / 3.0 s. The readout shows only in wide shots, so the climb is never seen moving in one place.

Against the music: Pins first has 12 music sections, 11 starting a new song at a cut, mean 3.9 s, 9 of 12 lasting 1.1 bars or less; the alleys change song every 1.8 s mid-bar; the fun cut has 11 sections, mean 2.3 s. Pins first: 24 of 42 cuts off the beat by 175 ms on average; fun cut 13 of 29 by 166 ms. What worked: the alley run (24–31 s), four cuts at one scale, each at the same moment of the throw (0.3 s before impact), 1.8 s apiece.

## Rules for the next round's rhythm
1. One scale for the lane all the way through; the one exception, a close shot on the peak score. No reframing inside a take.
2. No time jumps inside a ball; cut between balls. The first ball plays whole: hit, settle, advance.
3. Minimums: gameplay 1.9 s; crest cards 1.5 s; text 1.5 s and no faster than 13 characters a second; the peak score 2.25 s; end card 3–4 s.
4. A number that changes stays settled at least 1 s before the cut.
5. About 0.4 cuts a second on average; never faster than 2 a second.
6. Edit to the music: two songs at most a cut (hall, 92 bpm, for the core loop, special pins and alleys; orbit, 80 bpm, for bosses and the climax); song changes only at section boundaries on a downbeat; shot lengths in whole beats, cut times from the running beat count; each hit shot starts one beat before impact. The sound designer decides whether alleys keep their own songs.
7. Keep the matched-moment cut (same point in the throw) for every montage.

## Sample cut lists (seconds; 60 fps frame in brackets)
Assumes v1's captures: about 2.07 s impact to advance, 0.67 s advance.

**45 s cut** (45.09 s; 17 cuts, 0.38 a second; mean 2.42 s; 1 scale change; 1 song change)
Hall (40 beats, 10 bars): 1. 0.00 (0) 8 beats 5.22 s, frame 1, fresh rack, impact 0.65 s, first advance, card from 2.0 s; 2. 5.22 (313) 4 beats 2.61 s, frame 2 advance, 4s hold 1.3 s; 3. 7.83 (470) 4 beats 2.61 s, frame 4 advance, 16s; 4. 10.43 (626) 3 beats 1.96 s, a pin crosses the red line; 5. 12.39 (743) shop counter, Runaway triplet; 6. 14.35 (861) Runaway fires; 7. 16.30 (978) shop, Fuse triplet; 8. 18.26 (1096) Fuse sparks and doubles; 9–11. 20.22 (1213), 22.17 (1330), 24.13 (1448) alleys one to three, 3 beats 1.96 s each.
Orbit (20 beats, 5 bars): 12. 26.09 (1565) 2 beats 1.5 s, Gators crest; 13. 27.59 (1655) 3 beats 2.25 s, Gators' lane; 14. 29.84 (1790) Rams crest; 15. 31.34 (1880) Rams' lane; 16. 33.59 (2015) 7 beats 5.25 s, Roosters climax in one take (Last frame card, release, cascade); 17. 38.84 (2330) 3 beats 2.25 s, peak score close (the only scale change). End card 41.09 (2465), 4.0 s.

**30 s cut** (30.26 s; 11 cuts, 0.36 a second; mean 2.48 s)
Hall (28 beats, 7 bars): 1. 0.00 (0) 7 beats 4.57 s, frame 1 hit and first advance; 2. 4.57 (274) 3 beats 1.96 s, frame 3 advance, 8s; 3. 6.52 (391) red line; 4. 8.48 (509) Runaway fires; 5. 10.43 (626) Fuse doubles; 6–8. 12.39 (743), 14.35 (861), 16.30 (978) alleys one to three.
Orbit (12 beats, 3 bars): 9. 18.26 (1096) 2 beats 1.5 s, Roosters crest; 10. 19.76 (1186) 7 beats 5.25 s, climax take; 11. 25.01 (1501) 3 beats 2.25 s, peak score. End card 27.26 (1636), 3.0 s.

## Not checked
The mix; a real phone; how much pins and pops move inside shots; whether the climax's release-to-impact fits 7 beats (assumed from the frame-2 roll, ~1.9 s); which alleys and bosses (placeholders for the director).
