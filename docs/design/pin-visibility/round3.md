# Pin looks, round 3: materials matched to pins (3 December, evening)

Josh's picks from round 2: Materials, "not perfect, but it is the best so far. Let’s run a round of different materials takes and try to match them to actual pins in the game."

- **Play it:** `labs/pin-looks-3/` (labs page: Pin materials lab). The picks page (`labs/picks/`) asks the one question, with all 24 sold types per take.
- **Measured:** `results3.md`, written by `node tools/pin-visibility/audit3.js` (round 2's audit pointed at this page). Don't edit it by hand.
- **Screens:** `node tools/pin-visibility/shots3.js` (both phone sizes, every view); `node tools/pin-visibility/page-test3.js` (Find, flags, picks, Copy log); pick images `node tools/pin-visibility/picks3.js`, then `python3 tools/picks/build.py`.
- The Gutter pin is in this round (score-twice family; squat in round 2's builds).

## Every pin's material, and why

| Pin | Material | Why |
|---|---|---|
| Plain | white paint, red neck band | unchanged |
| Runner | orange racing lacquer | fast and glossy: it advances two rows |
| Anchor | cast iron | heavy: it holds its row |
| Glass | glass | unchanged |
| Huddle | pink knit wool | soft: it gathers pins round it |
| Crown | royal purple enamel, gold flecks | the crown's colours |
| Crowd | blue terrazzo with coloured chips | a crowd of chips: it pays per pin standing |
| Pegged | slate rubber, no shine | pins bounce off it |
| Kingpin | black onyx, white and gold veins | the king of the rack |
| Mirror | mirror, a horizon across it | it copies your 1 pin |
| Twin | half ivory, half ebony | two of a kind |
| Echo | mother-of-pearl, ripple rings | it echoes round it (not jade: jade is the family's in round 2) |
| Encore | magenta sequins | showtime: balls 8 to 10 |
| Ringer | bell bronze, turned rings | it rings the pins next to it |
| Sleeper | blue flannel check | pyjamas |
| Runaway | hi-vis with reflective bands | it crosses the line safely |
| Tall | bamboo with nodes | its neighbours grow tall |
| Veteran | old yellowed maple, scuffed and taped | it's been knocked down before |
| Trophy | polished gold | a trophy |
| Grudge | rusted iron | it holds a grudge |
| Pennant | navy felt, a gold pennant stripe | a team pennant |
| Fuse | red dynamite paper, wrapped | it goes off at the line |
| Burner | charcoal with embers | it burns out |
| Furnace | firebrick | a furnace |
| Gutter | galvanised zinc | the gutter's own metal |

## The three takes
- **Its own:** the material alone, one build for every pin.
- **Own + build:** the material plus round 2's builds (slim, squat, bell) for the fifteen newer pins.
- **Family + head:** round 2's family material (chrome, jade, lapis, walnut, charcoal) on the body, the pin's own material on the head and neck. The older pins wear their own material whole.

## What the audit says (300 pairs; same / collide / weak / clear)
| | Normal vision | Colour-blind | Lightness only |
|---|---|---|---|
| Round 2 | 0 / 0 / 30 / 270 | 5 / 10 / 52 / 233 | 14 / 27 / 56 / 203 |
| Its own | 0 / 0 / 25 / 275 | 1 / 11 / 61 / 227 | 9 / 30 / 95 / 166 |
| Own + build | 0 / 0 / 9 / 291 | 1 / 8 / 23 / 268 | 9 / 17 / 28 / 246 |
| Family + head | 2 / 3 / 21 / 274 | 7 / 11 / 74 / 208 | 11 / 52 / 142 / 95 |

Own + build measures best of any round so far. Family + head is weakest: a head is a few pixels on the lane, so family members still look alike there. The audit measures colour, lightness and outline, not surface texture, so it undersells what a material's pattern adds. Three materials were retuned after the first audit (zinc darker and flannel deeper, apart from the plain pin; Echo from jade to mother-of-pearl). One designer made and checked all of it; nobody has done a blind read.

## Josh's pick (3 December, 23:16)
**Its own material.** "I think the visual dissimilarities of the build will add to the clutter", so one build for every pin. In the game since that night: `PMAT`, `POWN`, `ptex` and `matSprite` in `labs/advancing-ten-pin/index.html`; the lane sprite (bare and with powers) and `bigPin` (shop, rack, close-ups) draw each type in its material. A typed pin has no neck band when bare, so the neck holds only powers; Plain keeps its red band; Glass keeps its colours without a band.
