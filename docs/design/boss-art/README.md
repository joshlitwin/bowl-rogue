# Boss art (3 December)

Josh: "Boss icons could also use an upgrade… and maybe we can give them more personality."

Sheet: `labs/boss-art/` (not yet on the labs page; the lead adds it). Nothing is wired to the game. The rules, names and what each boss is hard on are unchanged.

## Where boss icons show today
One 9-pixel sign per boss (`BOSSG`, drawn on a dark square by `bossIcon`), scaled to every size:
top bar level pips 9 px (1 art pixel to 1 CSS pixel, the smallest), the boss button and a tapped boss's toast 18, the prize counter's boss row 18 (15 on a 360-wide phone), the win card's next-boss button and the intro card's rule strip 27, the boss game's red band 22, the ladder's boss wall 22 (lit, met in chalk, dark), the beaten moment 112 (split and falling).
22 px is not a whole multiple of 9, so those two places draw the sign at uneven pixel sizes; 18 or 27 would keep the pixels square.

## The three directions
Each was drawn from its own brief, one after another, without revising earlier ones toward later ones. Each has a 9-pixel sign (for every place up to 27 px) and a portrait (the intro card at 56 px, the beaten moment at 112 px). Portraits use the gear lab's drawing engine in the pins' look (light from the upper left, four tones, the brown outline), the look Josh picked for gear.

**Rival bowlers.** Brief: the bosses are the house team you meet in Match play, seven adults in league shirts, each one's habit is the rule. Bust portraits, no big heads or big eyes. Headwear and shirt tell them apart at 9 px; the one prop each holds carries the rule. Intro: the portrait and a name line. Beaten: the same person, eyes down, the prop dropped.
- Short line: the league ref, holding a red line up across his chest. Sweep bar: the night porter, push broom. Bolted rack: the mechanic, goggles, wrench and a bolt. Rising tentacle: the fisherman, sou'wester, a tentacle rising behind him. Pin quota: the scorekeeper, green eyeshade, a 3 on the card (on the sign, a 3 on the shirt). Flat rate: the taxman, bowler hat, glasses, half a coin. Cold lane: the iceman, toque, frosty breath.

**The alley wakes.** Brief: no faces. Each boss is a piece of the building turning on you, drawn as an object. Each machine has one live light in its own colour; that light is its presence. Intro: the machine awake. Beaten: the light flickers and goes out, one puff of smoke.
- Short line: the foul-line lamp, shining the line right in front of the pins (the old line dashed behind; the sign is the line, the pins and the dashed old line). Sweep bar: the pinsetter, hazard bar and amber warning light. Bolted rack: the deck bolts, a pin bolted to a steel plate with a red lock light. Rising tentacle: the pit, a tentacle up through the grate. Pin quota: the score computer, 3+ in amber. Flat rate: the till, a half coin in its display (the sign is the half coin). Cold lane: the vents, icicles and a cold blue light.

**Team crests.** Brief: each boss is a rival team's emblem, a fierce creature head on a badge in the team's colours, read like a sports logo (bold shapes, two or three colours, not a mascot costume). The creature hints the rule. Intro: the crest and the team name. Beaten: the crest splits and falls, as today's sign does.
- Short line: the Gators, jaws over a short red line. Sweep bar: the Rams, horns to butt the rack back. Bolted rack: the Bulldogs, underbite and a spiked collar. Rising tentacle: the Krakens. Pin quota: the Wolves, scored by three claw marks (portrait only). Flat rate: the Sharks, a bite out of their shield. Cold lane: the Polar Bears.

## The sheet
Tabs: Today's signs, Rival bowlers, The alley wakes, Team crests. Views: **Sizes** (the chosen boss in the top bar, all seven at top-bar size, the prize counter's row, the boss game's band, the win card's button, the tap-the-boss toast, the boss wall with met and dark states; a switch for the four looks: Rec Room, After Close, The Computer, Arrival), **Intro card** (the game's intro sheet with its real rule picture, captured from `drawBossPic`; the portrait in the rule strip and the name line under the boss's name; the picture is shorter than in the game to fit the sheet), **Beaten** (the moment over a lit lane; tap to replay). Under them: the seven bosses, Yes / Maybe / No for the direction (No asks why), Needs another go for the chosen boss, Copy log.

Checked at 390x700 and 360x600 in headless Chrome, every tab and view: nothing scrolls or clips. Touch input is not covered by any automated test.

## Readability review (a fresh pass, after all three were drawn)
Looked at the seven signs at top-bar size (9 CSS px, 2 device pixels per art pixel, as on an iPhone), in colour and in grey, and measured how alike each pair is.

First look:
- **Today's signs** are the clearest about the rules (3+, the slashed ×2, the snowflake) but have no character.
- **The alley wakes** has the most distinct silhouettes, even in grey; five of seven say their rule at 9 px (3+ monitor, half coin, icicles, tentacle in the pit, pin on a bolted plate). Worst: Short line's lamp read as a red table, then as a red face.
- **Rival bowlers** read as seven faces told apart by hat colour; in grey they are nearly one shape. Only three props said the rule (the ref's red line, the fisherman's tentacle, the iceman's breath). Worst: the scorekeeper's card showed no 3, the mechanic's goggles read as ears, the taxman's coin was one pixel.
- **Team crests** shared one shield outline, so only colour told them apart (a problem in grey and for colour-blind players). Worst: the Gators read as a hamburger; the Krakens and Wolves were the closest pair.

Fixed before finishing:
- The alley wakes: Short line's sign is now three pins standing on a thick red line with the old line dashed behind (the rule picture's own message); the portrait's beam is two edges, not a filled cone.
- Rival bowlers: the scorekeeper wears a big 3 on the shirt; the mechanic's goggles sit inside the head with a bolt on the chest; the taxman holds a visible half coin.
- Team crests: three badge shapes (shield: Gators, Wolves, Sharks; round: Rams, Krakens, Polar Bears; square: Bulldogs); a new croc in profile; angry brows and fangs on the Polar Bears.

Still weak after the fixes:
- Rival bowlers at 9 px: the rule is still only a hint for Sweep bar (the broom bar is two pixels tall) and Flat rate; the direction's personality lives in the 56 and 112 px portraits.
- Team crests at 9 px: the creature rarely says the rule (the Wolves' claw marks are too small to show; the Gators' short line is three pixels). Some heads still lean friendly at portrait size (Krakens, Rams).
- All three: 9 px is very small for anything but a strong silhouette and colour. A boss pip at 11 or 13 art pixels would help any direction.

## If one is picked
The signs are 9-row strings with one palette (`SIGN_PAL`), a drop-in for `BOSSG` (they draw on a clear background, not the dark square). The portraits need the gear lab's engine (`paint`, `toCanvas`, `RAMP`) and each direction's drawing functions, which take one flag: beaten. The intro card puts the portrait (28 art pixels at 2x) in place of the 27 px icon in the rule strip and a name line under the boss's name. The beaten moment: Rival bowlers swap to the beaten portrait as it shakes; The alley wakes flickers its light out; Team crests split and fall as today.
