# Sound and music review of trailer v1, and a bar map for the next cut (trl-sound, 18 December 2026)

From edit.py, sound.js, cards.js, the game's band code (labs/grown-pins/index.html, about lines 2448–2760) and ffmpeg measures of the v1 MP4s. Nothing heard; every claim comes from code, tables or meters. Work files in /tmp/trl-sound/.

## What v1's sound did wrong (measured)
1. **Music cut to the picture, not the picture to the music.** Pins first starts a new song 12 times in 51.6 s; 11 changes between 17 and 47 s, all but one shorter than a bar (0.63–1.08 bars). Tempo jumps 100, 104, 100, 104, 112, 84, 92, 84, 96, 92, 80 bpm. The fun cut: 11 song starts in 28.8 s, alleys 0.46–0.65 bars each. The game does the opposite: its band never restarts between screens, a new song enters only on a bar line, bosses change the arrangement, not the song.
2. **No cut lands on the beat.** In the opening (hall, 92 bpm, beat 0.652 s) cuts fall up to ±320 ms off the beat; impacts 0.3 s into each close shot, also off the grid.
3. **The boss section is mostly snare roll.** The `rivals` sting ducks the music to 0.2 for 2.6 s; fired at 31.2, 33.9, 36.6 and 41.7 s it holds the music at −14 dB for about 10.5 of 13 s.
4. **The level jumps around.** 1-s RMS swings 10–14 dB; the shop shots drop to −28 and −35 dB against about −21 dB. Pins first measures +0.1 dBTP after AAC; aim for −1 dBTP. Loudness: Pins first −16.8 LUFS, fun cut −14.9 LUFS.
5. **The opening alley's song.** Queen Street Alley (the `night` look) has `cool` (76 bpm) in the game; v1 put `hall` under it. Use `cool` under that footage, or reshoot the opening at a `rec` alley (Harbord, Riverdale, College Lanes), whose song is `hall`.

## The songs as a cut grid (all in modes of C)
| Song (alley look) | bpm | Beat | Bar | 4 bars | Full loop |
|---|---|---|---|---|---|
| hall (rec, swung .62) | 92 | 0.652 | 2.609 | 10.43 | 12 bars, 31.30 s |
| palm (bossa, no kick) | 96 | 0.625 | 2.500 | 10.00 | 8 bars, 20.0 s |
| cool (night) | 76 | 0.789 | 3.158 | 12.63 | 8 bars, 25.3 s |
| orbit (arrival) | 80 | 0.750 | 3.000 | 12.00 | 8 bars, 24.0 s |
| beacon / chip / bright / deep | 100 / 104 / 112 / 84 | | 2.40 / 2.31 / 2.14 / 2.86 | | |

Hall's phrases: C Am Dm G | C Am F G | Em Am Dm G; each 4-bar line ends on G (bars 4, 8, 12); bar 9 (Em, 20.87 s) is the colour change; bar 12's bass walks into the next pass (31.30 s). In the second pass (bars 13–24) the vibes melody drops out (`pass%2`); render with BD.render's `from` argument if that's unwanted (sound.js always passes 0).

## Songs for a calm, readable trailer
hall as the spine; palm for one change if wanted; orbit or cool under the end card; bosses in hall's own boss arrangement (the drive layer), same tempo. Avoid bright and chip and the alley-per-song montage; at most 2–3 songs in 50 s, changing only on a 4-bar line.

## Bar map for a ~52 s cut (20 bars of hall = 52.17 s; a fun cut = 11 bars = 28.7 s)
- Bars 1–2 (0–5.2 s): the ball rolling from frame 1; impact on the bar 2 downbeat (2.61 s), or beat 3 of bar 1 (1.30 s).
- Bars 3–4: the advance under the card, in the `rhythm` arrangement (bass and drums).
- Bars 5–8 (10.4–20.9 s): the climb, one throw a bar; impact on beat 1, the advance on beat 3; the red-line crossing on the bar 8 turnaround (18.3 s).
- Bars 9–12 (20.9–31.3 s): special pins and alleys at the Em turn; shop arrangement 2 bars, lane 2.
- Bars 13–16 (31.3–41.7 s): bosses in the boss arrangement; start a crest card 1.47 s before bar 13 so `rivals`' big hit lands on 31.30 s, cutting to the boss lane on it; one sting, two at most.
- Bars 17–18: the climax; the `last` bell on beat 3 or 4 of bar 16; the biggest hit on the bar 17 downbeat.
- Bars 19–20: start `runWon` 0.75 s early so its chord lands with the end card on the bar 19 downbeat (46.96 s).

Shot rule: one bar (2.6 s) a shot, two bars for wide holds; faster than every 2 beats (1.3 s) only in bars 13–18; cut on beats, never on hall's swung off-beats. About 20–24 shots against v1's 43. In edit.py: shot lengths in beats; anchor impacts to the grid; `new=True` in MUSIC only at bars 1, 9 or 13, and 19.

## What the picture must carry muted
The rule (pins moving forward and doubling, held at least a bar); the red-line cost (the red minus and the score dropping, held); score growth in the readout's fixed place; boss arrivals (the crest card); the last frame (the toast); the win (the readout turning); one ask. Cuts on the grid still read as rhythm with no sound. Test: a 1 fps contact sheet should tell the story.

## Needs a human ear
Hall's swing as a trailer bed; `rivals` over the drive layer; the +4 dB music lift; pin falls (the C pentatonic ladder) over the band; everything on a phone speaker.
