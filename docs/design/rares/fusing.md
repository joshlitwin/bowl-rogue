# Pins only, with pairing (proposal, 10 December 2026)

Josh, 9 December: "maybe a simplification would be just to have pins but also let you combine pins the way Ultrapool lets you combine balls." A lab proposal; nothing is bot-modelled yet.

**Name.** The game already has a Fuse pin, so the word players see is **Pair** (a paired pin, the Pair drop label). "Fusing" is only this file's name.

## How other games combine pieces

- **Ultrapool.** Once you know the game, a cocktail bar opens: "Ask the bartender to mix any two balls and he will serve you something special!" ([Steam](https://store.steampowered.com/app/4195110/_Ultrapool/)). Cocktails "combine the effects of two balls together into one mega sphere" ([Pocket Gamer](https://www.pocketgamer.com/ultrapool/demo-hands-on/)). A review summary calls "the limitation of mixing only two balls" a weakness ([Vaporlens](https://vaporlens.app/app/4195110/ultrapool)). **Not confirmed:** price, re-mixing, what happens to upgrades; the wiki (ultrapool.wiki) couldn't be reached.
- **Ball x Pit.** Two compatible balls at level 3 evolve into a named ball that keeps both powers and frees a slot; evolved balls can fuse again ([Deltia's](https://deltiasgaming.com/?p=381498), [guide](https://ballxpit-org-astro.pages.dev/guides/evolution-guide)). Recipes, gated by max level.
- **From memory, not checked:** Vampire Survivors evolutions are fixed recipes (max-level weapon plus a named passive), so players must know them. Super Auto Pets merges only copies of one pet, as our Level up does. The Bazaar merges identical items up a tier and lets an enchantment add one extra effect per item, the nearest match to this proposal.
- **Backpack Hero:** builds come from adjacency; I'm not sure it fuses items. **Ballionaire:** I couldn't confirm a combine system.

**Taken from them:** free combination of any two (Ultrapool), not recipes, which are more to remember. Two rules per pin at most. Levels stay how one rule gets stronger.

## Which powers become pins

Each power's stacking line ("twice on a pin…") is already a level table, so its levels are its stacks. Slow, Spark, Shield, Bomb, Rent and Fare were pins once (still in `PINS` with `gone:1`).

| Power (times bought) | Pin rule, level 1 → 3 |
|---|---|
| Lantern (40, the most of any piece) | While it stands, neighbours get Growth +1; reach 1, 1½, 2 spaces |
| Quick growth (30) | Growth +1/+2/+3, can grow to 64 |
| Head start (26) | Comes back worth 4/8/16 |
| Slow (14) | Advances every 2nd frame / every 3rd / never |
| Spark (14) | Knocked down within its first 1/2/3 frames: +1 Mult |
| Fare (12) | Knocked down on the red-line row: +$1/2/3 |
| Bomb (9) | Neighbours fall too and count 1½ times; reach grows |
| Shield (6) | Stands through 1/2/3 hits; each save scores 3 times its value, +1 Mult |
| Rent (4) | Left standing while others fall: ½ / all / 1½ times its value. Drops the old Rent pin's "never grows" so it can pair with growth rules |
| Pull back (2 of 14 offered) | When it falls, standing neighbours go back two rows; reach grows |

**Dropped** (Josh decides; not for low buy counts, per STATE.md 28 November):
- **Untouched:** Shield already pays Mult for staying up through a hit.
- **Crowd pin:** Rent covers "left standing, score points".
- **Savings pin:** Fare covers money.

That gives 36 rules (26 kept pins plus 10 new ones), down from 39 (28 pins plus 11 powers). The bigger cut is on each pin: today a pin can carry four rules (its type plus three powers); here it carries at most two.

## The pairing rule

**The gesture is today's power drop:** drag a shop pin onto a rack pin.

| Dropped on | Readout | What happens |
|---|---|---|
| A plain pin | Buy | It becomes that pin |
| The same type, alone or in a pair | Level up (gold) | That rule goes up a level, up to 3 |
| A one-rule pin of another type | **Pair** (teal ring) | It holds both rules and keeps the old rule's level |
| A pair of two other types | Replace pair | Both rules go; it becomes the new pin |

- **Cost:** the dropped pin's price, no fee. A Lantern pin costs what the power did.
- **Limit:** two rules. The same rule twice is a level, not a pair.
- **Free combination:** any two rules can pair. No recipes, no named results.
- **No splitting:** sell the pin on its card to start over.
- **Levels:** each half levels on its own (Runner L2 + Lantern L1). No max-level gate; Ball x Pit's would push pairs to the run's end.

**When two rules clash**, three fixed rules decide:
- **Movement:** "never advances" wins. Otherwise both apply (Runner + Slow advances two rows every 2nd frame).
- **Growth:** the higher of the two, with Quick and Lantern adding on top.
- **Value limit:** the higher of the two (Glass 81, Quick 64, Tall 128).

**How a pair is drawn** (a lab switch, settled in play):
- **Split body:** the head and neck in one rule's material, the belly in the other's. Level pips under the pin, left group for the head rule.
- **Body and band:** the first rule's material for the body, with one wide belly band in the second rule's material. Keeps the band look Josh picked on 28 November.

## Eight pairs that do something neither pin does alone

1. **Cluster bomb (Huddle + Bomb):** fallen pins come back around it. When it falls, the cluster goes at 1½ times, nearly guaranteeing Huddle's Mult.
2. **Safety glass (Glass + Shield):** grows to 81 and survives the first touch, which scores 3 times its value: up to 243 a game. Probably needs a limit.
3. **Crossing engine (Runner + Fuse):** Fuse crosses free and doubles every standing pin after a hit; Runner gets it there in half the frames, so it goes off every few frames.
4. **Gutter farm (Gutter + Lantern):** neighbours grow faster while it stands; a deliberate gutter ball harvests them without touching the board.
5. **Smuggler (Runaway + Mirror):** takes the best neighbour's value, then pays it on crossing the red line.
6. **Double blast (Echo + Bomb):** blasted neighbours count 1½ times, then count again.
7. **Patient sleeper (Sleeper + Shield):** Shield lets it take hits and stay up, so every hit around it adds Sleeper's Mult.
8. **Reset button (Kingpin + Pull back):** a lone hit cashes every standing value and pushes its neighbours two rows back from the red line.

Safety glass and Crossing engine are the most likely to run away with a game.

## What gets simpler, what is lost, the risks

**Simpler for a new player:** one kind of piece; at most two rules a pin; no power dish; levels and stacking become one idea; Move power and two special cases go (a power on its own-named pin counting one more, "Spark on a Spark pin adds nothing").

**Lost:** three different powers on one pin (an Anchor with Quick, Head start and Lantern); cheap add-ons several times a shop (powers were Josh's most-bought pieces, and "now we're cooking" came with them); moving and selling a power; the Furnace pin as written (it would count pins sold).

**Risks:**
- **Memory may not improve:** fewer rules a pin, but about 36 materials to tell apart at lane size. Untested fix: colour by what a rule does (growth, Mult, money, movement), material within that.
- **Overpowered pairs:** 36 rules make 630 possible pairs, and the bots must sweep them all first.
- **Shop rhythm:** fewer, bigger buys could feel slower, against what Josh liked in Ultrapool (buying often).
- **Rack spots get scarce:** good for decisions, but a pair can't grow past two rules.

## Lab spec: Paired Pins Lab

- **Page:** `labs/pair-pins/index.html`, a copy of `labs/advancing-ten-pin/index.html`. Own save key (`advten-pair-save`), never touches records or the track, every piece open. Link on the labs page, row in `README.md`.
- **Run:** four bosses (12 games), one sitting; `?len=6` for longer.
- **Shop:** more pin offers where the power dish was. Readouts: Buy, Pair, Level up, Replace pair, Top level, with the teal ring for Pair. Reroll and Undo work as today.
- **Cards:** a pair's card has two lines, each with material swatch and level pips; same on the lane.
- **Code:** rack items gain `t2` and `lv2`; a helper `has(it,k)` replaces the 88 `.t==='…'` checks; the former powers read from the pair where `pc(p,k)` reads powers today; each rule keeps its lane effect.
- **Switches:** the pin look (Split body or Body and band). `?rackpair=on` adds Ultrapool's bar: drag one rack pin onto another for $3, and the freed spot becomes a plain pin.
- **Kits:** `?kit=cluster`, `?kit=crossing` and `?kit=gutterfarm` start with that pair already on the rack.
- **Results log with Copy:** the game's columns, plus:
  - shop lines (`paired Runner+Fuse $6 at 3`, `levelled Lantern half to L2`)
  - for each ball, which rules fired and what each paid, tagged by pair
  - pin-card taps per game and per shop: a rough measure of "I can't remember what this does", comparable with the main game's log
  - at the end of the run, the pairs owned and the best pair by points.
- **Before Josh plays:** a bot sweep of every pair against a plain rack (method in `docs/design/pin-power-refresh/built.md`), outliers capped; a save test for the lab's key; screenshots at 390x700 and 360x600, no scrolling. Real touch input has no automated coverage.
- **What it should answer:** does he remember what his pins do better than today; does he build a pair on purpose by level 2; do shops feel as busy as with powers.
