# Grown pins: the first-run tips (11 December)

**Since 11 December, evening:** a first run is guided, step by step and locked (`guide.md`). These tips teach what the guide doesn't, and its lines wait while it runs.

Josh, 08:42: "We should also start rewriting aspects of the tutorial so that we talk about how merging works and levelling up and pairing because that might be confusing to a new player."

Built in `labs/grown-pins/index.html`. The tips are **on** in this lab now (they had been off because they taught the power dish and Mult).

- `?tips=off` turns them off. `?tips=reset` plays them all again. So does **Tips again** in Your build: tap it twice.
- What a player has seen is kept in `advten-grown-tips`, apart from the run save, so New run doesn't reset it.
- Under jsdom or a driven browser (the bots, the whole-run tests) the tips are off unless the URL has `?tips=on`. This is the game's rule.
- The walkthrough (the coach that dims the screen) never starts here, even with `?tutorial=1` or `?coach=on`. Its steps teach the Mult game's first run.
- The tips teach this lab's first run instead. Each tip is one line and shows once. None of them blocks a throw, and the line takes no taps.

## The lane: one line over the back wall, at most one tip a ball

Each line sits at the top of the lane. It now stays inside the lane's width, so at 360 wide it wraps to two lines and doesn't spill over the edges. A line stays until the ball is thrown.

The tips below are listed in the order a first game usually meets them.

| Tip | When | Words | What it shows |
|---|---|---|---|
| `controls` | The run's first ball | "Drag a handle, then tap READY." Once READY is tapped: "Tap THROW while the needle is in the green." | The AIM, BEND and START labels by the handles. These were already built and show until the first throw. |
| `advance` | The first ball that leaves pins standing, as they advance | "Pins left standing advance and double." | The advance plays at a third of its speed. A ×2 rises over each pin as its number rolls up. |
| `worth` | The next aim with a pin worth more than 1 | "Knock a pin down to score the number over it." | A ring pulses under the three biggest pins. |
| `redline` | The first aim with a pin on the red-line row | "A pin that crosses the red line costs its worth." | The line flashes. A ghost of the pin slides past it, and its −worth flies to the score. |
| `broke` | The first crossing that costs | (no words) | The −cost flies from the line to the score, and the total turns red. |
| `strike` (shown) | The first strike, as the pins come back | "A strike brings every pin back worth double." | A ×2 rises over each pin coming back. |
| `strike` (told) | Ball 4 or later, if no strike has come yet | "All pins down is a strike: they come back worth double." | — |
| `growth` | The first standing pin with Growth above 2 (Glass, Quick growth, a Lantern's neighbour) | "Growth 3: this pin triples each frame it stands." (or "Growth N: this pin grows ×N each frame it stands.") | A ring pulses under that pin. |
| `cap` | The first plain pin that reaches the limit | "Pins stop growing at 32." | A ring pulses under that pin. |
| `onlane` | The first game, or ball, with a pin that has a rule | "Tap a pin to see what it does." | A ring pulses under each pin that has a rule. |
| `boss:…`, `bossgo:…`, `early` | Unchanged | (no words) | The boss badge pulses, the boss's effect plays on its first ball, and the coins of the first early finish land. |

- **Which tip wins:** when two tips are due on the same aim, the most urgent comes first. The order is: red line, the number, strike, growth, limit, a pin with a rule.
- **The strike words follow the URL:**
  - `?strike=seed`: "…worth 2."
  - `?strike=twice`: "A strike counts every pin twice." This one shows no ×2.

## The shop: one tip a visit, when its verb first applies

The line takes the shop's top bar, where the drag readout shows. It has a gold edge, and it goes at the first touch, so the tally comes back.

A ghost of the pin then drags twice from where it stands onto the pin it teaches. That pin wears the chip a real drag would show, pulsing above the ghost: gold ↑L2, teal +, orange ⇄.

The shop looks for a tip when it opens, and again after each drop, Reroll or Undo. Buying a pin can make a pair possible, but only one tip comes in a visit. Each tip below is checked only if the player hasn't seen it yet.

| Order | Tip | When | Words | Ghost |
|---|---|---|---|---|
| 1 | `sh:prize` | A won claw pin waits on the prize platform | "Your prize: drag it onto a pin." | From the platform to a pin it levels up, else one it pairs with, else a plain pin |
| 2 | `sh:buy` | You can afford a counter pin, and you have a plain pin (the first shop) | "Drag a pin onto yours to buy it." | Onto a plain pin (no chip) |
| 3 | `sh:level` | You can afford a counter pin of a type you own (below L3) | "Same type on yours: it levels up." | Onto that pin, gold ↑L2 |
| 4 | `sh:pair` | You can afford a counter pin, and you have a one-rule pin of another type | "A new type on yours makes a pair." | Onto that pin, teal + |
| 5 | `sh:merge` | Two of your one-rule pins can merge | "Merge two of your own pins, free." | From one of yours onto the other, teal + or gold ↑ |
| 6 | `sh:replace` | You can afford a counter pin, and you own a pair | "Dropped on a pair, it replaces both." | Onto the pair, orange ⇄ |
| — | `chip:lv`, `chip:pr`, `chip:rp` | The first real hold that puts up each kind of chip | (no words) | Those chips pulse six times |

A line too long for a narrow top bar takes a smaller type, down to 11 px. At 360 wide every shop line fits on one line at 15 px.

## Lines that taught Mult, powers or copies

- **The lane:** the strike line ("adds 1 to Mult…") and the Mult line that had been switched off are gone. The "Tap a pin" tip now rings pins with rules, not pins with powers.
- **The shop:** the first-shop tip (a power ring travelling from the dish) is replaced by the shop tips above.
- **The walkthrough's lines** (`COACHV`, `strikeTip`, `freshLine`, the rack step) are rewritten in growth's words, though the walkthrough doesn't run:
  - The goal, the card steps and the strike steps no longer say Mult.
  - The steps that talked about powers ("A pin holds up to three powers", "Powers stay", "every pin and power you own") now talk about pins.
- **The shop card's second-copy note** now reads "Only your best Crown pin counts each frame." It had read "Two Crown pins won't both count. Drop this on yours to level it up."
  - It shows only on a counter pin whose type you already own at L3, so "level it up" wasn't true there.
- **Your build's summary** was "Pins double each frame | Strike pins come back doubled". It is now "Pins double each frame | Strike back doubled".
  - At 360 wide the Strike label had been hidden, so the chip read only "pins come back doubled". It now keeps the label.

`tools/grown-tips-test.js` checks every tip line, every walkthrough line, the scoring help and the lane hint for Mult, power(s), dish and copy/copies. All are clean.

These dead lines still mention Mult or powers:
- `LABLINE`, used only by `labSheetOld`, which nothing calls.
- Code comments.

## Tests and shots

- **`node tools/grown-tips-test.js`** (jsdom; 60 checks, all passing). It checks that:
  - the tips are off under jsdom without `?tips=on`;
  - `?tips=off` shows no lane tip and no shop tip, stores nothing and hides Tips again;
  - the walkthrough never starts;
  - no line speaks of Mult, powers, the dish or copies; each line is short; "advance", never "step";
  - the strike words follow `?strike=`;
  - each lane tip fires at its moment with its words, and only once;
  - one lane tip comes a ball, the red line first;
  - each shop tip fires at its visit with its target and chip, and only once;
  - one shop tip comes a visit, with the pair waiting for the next visit;
  - a visit with no tip at its opening gets one after a buy;
  - the line goes at the first touch;
  - Tips again works, and seen tips survive a reload; `?tips=reset` plays them again;
  - a whole run of twelve games with the tips on (every shop and claw) has no page errors, and it meets the throw, growth and shop tips.
- **`node tools/grown-tips-shots.js`**: 36 shots in `/tmp/grown-tips/shots/` at 390x700 and 360x600. They cover each lane tip in place, each shop tip with its ghost mid-drag and its chip, Your build with Tips again, and the first real hold's pulsing chips.
  - Nothing scrolls. Every line is inside the lane or the top bar.
  - The lane line covers the back wall's ball number and score/target displays while it shows. The game's tips have always done this, and the HUD shows both.
  - The rings blink, so some shots catch them off.
- **`node tools/grown-lab-test.js`** still passes.
- **Not covered:** real touch input. The shop's drops are the verbs called directly, and the hold shot is mouse events. Nor do the shots show how the ghost drag reads at speed.

## Open questions for Josh

1. **The throw line:** is "Drag a handle, then tap READY." needed? The AIM, BEND and START labels already show the handles on the first ball. The needle line after READY may be the only one that teaches something new.
2. **The strike told:** players who haven't struck by ball 4 hear what a strike does. Or should a strike only ever be shown, when it happens?
3. **One tip a shop visit:** is that the right pace? A first run sees buy (shop 1), then level up or pair, then the rest. Merge and replace may come late or not at all in a run that never sets them up.
4. **The shop line takes the top bar** until the first touch, so the tally and the boss row are hidden in the meantime. The other place for it is over the counter's window.
5. **The worth tip says "the number over it", not "worth".** "Worth" appears only in the red-line line.
6. **The walkthrough is off here.** If the main game keeps a guided first run, its steps need rebuilding around these tips. Their lines are now growth's, but the steps still point at the power dish.
7. **"Pins stop growing at 32"** is not quite true: Quick growth goes to 64, Glass to 81, and a Tall's neighbours to 128. The tip only fires on a plain pin, but its words are general.
