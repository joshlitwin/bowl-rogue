# The four new bosses in PixelLab (24 December 2026)

Josh, 11:21: "all of the new bosses need a PixelLab round so they look like the game's bosses." The Bulls (Rival ball), the Skunks (Rotten pins), the Geese (One way) and the Hares (Head to head). Made in his Chrome on pixellab.ai, Pro, 1 direction, with three of the game's own bosses (Wolves, Foxes, Roosters) as style images, in `ref/`. The wording is the crests' (`../mascots/README.md`), head and shoulders, three-quarter to the left.

| Sheet | Frames | Generations |
|---|---|---|
| Large, 64 px, for the boss card | 16, four designs a boss, `large/` | 10 |
| Small, 32 px, for the crest | 64, the same four designs a boss, four takes each, `small/` | 10 |

The balance wasn't read. Both sheets are still in review there. `raw/` was read from the review window; teeth that came back see-through in two hares were filled. The small geese's grey beaks are recoloured orange to match the large ones.

`python3 tools/new-pins/bosses.py` pairs them, adds the felt edge, builds `labs/boss-designs/` and writes `tools/new-pins/bosses.json`, which `art.py` puts in the pins lab. `NOW` in that file says which design shows.
