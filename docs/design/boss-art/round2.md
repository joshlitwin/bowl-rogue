# Team crests, round 2 (3 December)

Josh, on round 1: he picked Team crests. "Team icons still need to be improved in a better style, but I like that idea." Round 1's review: at top-bar size (9 px) the crests were told apart by colour alone, and some (Krakens, Rams) looked friendly.

Sheet: `labs/crests-2/` (not yet on the labs page; the lead adds it). Picker captures: `labs/crests-2/pick-patch.png`, `pick-pin.png`, `pick-stamp.png` (the seven crests in a row at 36 CSS px on the dark background, 2x). Nothing is wired to the game. Teams, bosses and rules are unchanged: Short line, the Gators; Sweep bar, the Rams; Bolted rack, the Bulldogs; Rising tentacle, the Krakens; Pin quota, the Wolves; Flat rate, the Sharks; Cold lane, the Polar Bears.

## How they are drawn
Every crest is drawn by hand pixel by pixel, twice:
- a **9-pixel sign**, used at 9 (top bar, 1x), 18 (boss button, prize counter, toast, 2x) and 27 (3x);
- an **18-pixel crest**, used at 36 (2x, the game's ART=2) and 108 (6x, the beaten moment).

Each style has one edge rule applied the same way to all seven, so the family matches: the patch's felt edge, the pin's brass rim (lit on the top and left, as the pins are), the stamp's round field and paper edge. Everything inside is placed by hand.

The places a boss shows, and the size each uses on the sheet. Three are changed from the game so the pixels stay square:
| Place | Game now | Sheet |
|---|---|---|
| Top bar pips | 9 | 9 (sign 1x) |
| Boss button, prize counter, toast | 18 (prize counter 15 on a 360-wide phone) | 18 (sign 2x) |
| Boss game band | 22 | **27** (sign 3x) |
| Boss wall | 22 | **27** (sign 3x) |
| Win card's next boss, intro card strip | 27 | **36** (crest 2x) |
| Beaten moment | 112 | **108** (crest 6x) |

The wall's states come from the sign. **Met** now keeps the crest's darkest ink dark inside the chalk, so the creature still shows (the game today fills the whole sign in chalk); **dark** is the outline only, faint.

## The three styles
**Varsity felt patch** (`patch`). Cut along the creature, like a letter-jacket patch: no badge, one felt edge (cream, or the team colour), the creature shaded in its team's colours. The outline is the creature, so the seven outlines differ.
- Gators: profile, jaws open on the red bar. Rams: front, heavy gold curls, red slit eyes. Bulldogs: square jowls, underbite fangs, a steel collar with studs and spikes. Krakens: a pointed mantle, angled brows, arms spread. Wolves: tall ears, a snarl. Sharks: breaching, a mouth of teeth, the fin. Polar Bears: a roar, icicles under the chin.

**Enamel league pin** (`pin`). A brass-rimmed pin with a ribbon across. Each team's badge has its own shape, so the outline tells them apart before the colour: Gators a shield, Rams a roundel, Bulldogs a hex nut (a square at 9 px), Krakens a pointed arch, Wolves a diamond, Sharks a shield with a bite out of it, Polar Bears an ice block with icicles. The Gators' ribbon is red (the short red line); the rest are cream.

**Two-ink stamp** (`stamp`). Black ink and one team colour, like a screen print: the creature in black over a round stamp in the team colour, ears, horns, fins and jaws breaking out of it with a paper edge. The Polar Bears are the one paper-coloured head (black linework). The Sharks' stamp has a bite out of its edge.

Rule hints that read at 36 px:
| Boss | Patch | Pin | Stamp |
|---|---|---|---|
| Short line | red bar in the jaws | red ribbon, bar in the jaws | paper bar in the jaws |
| Sweep bar | horns (to butt the rack) | horns | horns |
| Bolted rack | studded steel collar | hex-nut badge, collar | studded collar |
| Rising tentacle | arms spread | arms | arms |
| Pin quota | none | none | none |
| Flat rate | none | a bite out of the badge | a bite out of the stamp |
| Cold lane | icicles | ice block with icicles | none |

## Readability review (a cold pass, after all three were drawn)
Looked at the seven at 9 px in the top bar's red boxes and at 22 px (the game's band and wall size), in colour, in grey and as bare outlines, then at 27 and 36. Measured how alike each pair of signs is (grey difference and outline overlap).

First look:
- **Varsity felt patch** reads best at 9 px. Seven different outlines (open jaws, a horned Y, a square with a collar, a triangle, a V with ears, a round fish with a fin, a bear with ears), so it holds in grey. Worst: the Wolves and Sharks were dark slate and navy on the dark bar and nearly vanished; the Polar Bears had the same square outline as the Bulldogs (0.78 overlap); the first Gators read as Pac-Man with a tongue.
- **Enamel league pin**: at 9 px the creature inside is mush. The pin is read by its badge outline and enamel colour. Worst: the Wolves' diamond rounded into a circle under the rim, the Sharks' bite was two pixels and looked like the Gators' shield, and the Rams and the Polar Bears were both round.
- **Two-ink stamp** is the weakest at 9 px. Seven dark discs; what breaks out is one or two pixels. Worst: the first heads covered the whole stamp and read as black blobs; the Rams, Wolves and Polar Bears had the same eared outline; the black Shark on navy disappeared in grey; the Bulldogs read as a grille.
- **At 22 px** all three blur, because 22 is not a whole multiple of 9: the game scales the sign by 2.44 and the browser smooths it. At 27 (3x) the patches and pins read cleanly. That is why the sheet uses 27 for the band and the wall.

Fixed before finishing:
- Patch: the Gators' mouth filled dark with teeth on both jaws. At 9 px the Wolves and Sharks are lighter; the Polar Bears now taper to the chin (no longer the Bulldogs' square) and have a dark mouth, not a red one (the red read as a clown at 22).
- Pin: at 9 px the rim runs only on the four sides, so the diamond and the arch keep their points; the Sharks' bite is a quarter of the badge; the Bulldogs are a square and the Polar Bears a wide ice block, so only the Rams are round.
- Stamp: heads redrawn smaller so the team colour shows round them; the Sharks' ink lightened; at 9 px the Rams' horns curl down the sides (they had been ears), the Polar Bears' ears are short and set in, and the Bulldogs' collar spikes stick out below; the Bulldogs got a paper muzzle.
- Lab: on a 360x600 phone with No's reasons open, the Sizes rows overlapped. On short phones the toast row (another 18 px place) is hidden, and the line about the style hides while No's reasons are open.

Still weak after the fixes:
- **Two-ink stamp at 9 px** as a whole: the shared disc outline means colour still does most of the work, and in grey the Gators, Bulldogs and Polar Bears have almost the same outline (0.92 to 0.99 overlap). At 36, the Krakens (reads as a hooded mask) and the Bulldogs are its weakest heads. The Wolves, Gators and Sharks are strong.
- **Pin quota has no hint in any style.** A "3" or three claw marks do not read at these sizes; the Wolves are only the Wolves.
- **Enamel league pin at 9 px**: the badge shapes carry it; the creatures inside cannot be read until 27. Inside their badges the Krakens and the Wolves are the smallest heads at 36.
- **Varsity felt patch**: at 9 px the Rams, the Wolves and the Polar Bears are all wide at the top and taper down. In grey the Rams and Wolves are the closest pair; by outline alone, the Rams and Polar Bears (0.84 overlap). The Polar Bears' open red mouth is still a little cartoonish at 36.

## The sheet
Tabs: Varsity felt patch, Enamel league pin, Two-ink stamp. Views: **Sizes** (the top bar with the boss button, all seven at 9 px, the prize counter, the boss game's band, the win card's next-boss button, the tap-the-boss toast, the boss wall lit, met and dark; a switch for the four looks), **Intro card** (the game's intro sheet with the real rule picture as round 1 captured it, the 36 px crest in the rule strip, the team name under the boss name), **Beaten** (the 108 px crest splits and falls; tap to replay). Under them: the seven crests, Yes / Maybe / No for the style (No asks why), Needs another go for the chosen crest, Copy log (it names each flagged crest by team and boss). Picks are kept in `localStorage` under `tl-crests2-picks`.

Checked at 390x700 and 360x600 in headless Chrome, every tab and view, with No's reasons open and closed: nothing scrolls, nothing overlaps. Real touch input is not covered by any automated test.

## If one is picked
In the sheet each crest is plain data: `A_SMALL`/`A_BIG` (patch), `B_SMALL`/`B_BIG` (pin), `C_SMALL`/`C_BIG` (stamp), grids of letters in one palette, `PAL`. The edge rule for each style is one short function (`rimmed`, `brassed`, `stamped`) run on the grid. A drop-in for the game: the 9-pixel sign replaces `BOSSG` in `bossIcon` (drawn on a clear background, not the dark square); the 18-pixel crest goes where the game shows 27 px or more; `bossWallIcon`'s met state keeps the darkest ink, as here. Moving the band and wall from 22 to 27, the win card and intro strip from 27 to 36 and the beaten moment from 112 to 108 keeps the pixels square.
