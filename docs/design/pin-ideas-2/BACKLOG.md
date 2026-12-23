# The backlog: ideas from 16 December

Made by script from `tools/archive/pin-ideas/data.py` and Josh's answers that day (docs/decisions/scoring-and-growth.md).

## Yes, not built (31)
- **Picket fence pin** (uncommon): After each ball, if 3 or more other pins stand in its row, they all grow once more. *A row build: keep a full row standing and shave the rows in front of it.*
- **Leadoff pin** (uncommon): While it stands, the first pin the ball touches scores 3 times. *Aim your first contact at your best pin; the aim line already shows which pin that is.*
- **Red pin** (uncommon): While it stands, one random pin gets a red head each frame. Knock that pin down this frame and it scores 4 times. *A new question every frame: chase the red head now, or keep building.*
- **Called shot pin** (uncommon): It shows a number from 2 to 5. Knock down exactly that many pins and they score twice; then it shows a new number. *Precision over power: taking fewer pins on purpose lets the rest keep growing.*
- **Mixer pin** (common): Knocked down by another pin, not the ball, it scores 3 times. *Play for pin action: hit pins into it. Good with Kickback.*
- **Push pin** (common): When it falls, standing pins next to it advance one more row. *Choose when pins reach the red line: feeds Runaway, Piggy bank, Fare, Foul line, Parachute.*
- **Caddie pin** (uncommon): After each ball, it moves to a free spot next to your most valuable standing pin. *Pair it with Lantern, Bomb or Charity and that rule always sits beside your big pin.*
- **Sandbag pin** (uncommon): While it stands, pins next to it advance only every 2nd frame. They still grow. *A nursery: ripe pins wait back from the red line until you want them.*
- **Hand-off pin** (uncommon): When it falls, the standing pin nearest to it adds this pin’s value to its own. *Invest points in a pin that keeps doubling.*
- **Prospect pin** (uncommon): Left standing 4 frames in a row, it turns into a random rare pin for the rest of the run. *A gamble that changes your run: protect it with Slow, Bench, Anchor or Pull back.*
- **Powder keg pin** (common): When it grows to 16, it falls on its own and knocks down the pins next to it. *A harvest on a schedule: four frames after it comes back, its neighbours go with it.*
- **Scratch pin** (uncommon): It grows 5 times a frame, 1 less for every 3 special pins in your rack. *A lean rack: every shop becomes a choice between buying wide and levelling deep.*
- **Matched set pin** (uncommon): When 3 or more pins of the same value (4 or more) fall on one ball, each scores 3 times. *Knock pins down together so they come back and grow in step, then sweep them.*
- **Guard pin** (uncommon): While it stands, pins next to it stand through their first hit each game. *Protect a ripe cluster from stray hits; knock the Guard first when you want to cash in.*
- **Last call pin** (rare): If your last ball leaves you short of the target, every standing pin scores its value. Then this pin is gone. *Insurance that lets you be greedy against boss walls.*
- **Fill ball pin** (uncommon): The first time it falls each game, you get one more ball. *The only pin that gives balls: more growing time, and more money for balls left.*
- **Collection pin** (rare): When it falls, it scores its value again for each different kind of pin that fell with it. *A reason to own odd pins instead of levelling one kind: hit a mixed cluster.*
- **Baker pin** (uncommon): When 3 different kinds of pin fall with it on one ball, they all score twice. *Keep your special pins near each other and take them together.*
- **Mentor pin** (uncommon): Plain pins that fall with it come back worth 4, not 1, for the rest of the game. *Lifts your plain pins: hit it into a crowd of plains early in a game.*
- **Captain pin** (uncommon): For every 3 plain pins standing, it grows one extra time each frame (up to 3 extra). *Makes a rack of plain pins a plan, not a placeholder. Duckpins could count.*
- **Ditch pin** (common): Each gutter ball this run adds 1 to the worth it starts and comes back at (up to 6). *A reason for the gutter build: misses that grow the board also grow this pin.*
- **Line judge pin** (uncommon): Each pin that crosses the red line this run adds 1 to the worth it starts and comes back at (up to 8). *Turns the crossing cost into an investment: with Runaway and Parachute, a crossing build.*
- **Early bird pin** (uncommon): Each game you win with 3 or more balls left adds 2 to the worth it starts and comes back at (up to 8). *Win fast, start strong: finishing early pays twice.*
- **Banner pin** (rare): Each boss you beat adds 2 to the worth it starts and comes back at (up to 8). *A slow build-up that pays in the last levels; Pennant’s cousin for worth, not growth.*
- **Bumpers** (not a pin): The first gutter ball each game bounces back onto the lane. **
- **Overkill** (not a pin): Points past the target pay money. **
- **Second wind** (not a pin): Once a run, a lost game gets one more ball. **
- **Spare bag** (not a pin): A shop slot that holds one spare pin for later. **
- **Counter pin** (not a pin): Nothing scores unless the marked pin falls first. **
- **Rotten pins** (not a pin): Black pins appear; knocking one down costs points. **
- **Stacking boss rules** (not a pin): On harder runs, one boss rule carries into every game of the next level, and they add up. **

## Maybe (6)
- **String pin** (uncommon): When it falls, your most valuable standing pin falls too and scores. *Grow one huge pin somewhere hard to reach, then cash it by hitting an easy one.*
- **Hot streak pin** (rare): Each frame it stands it grows faster: 2 times, then 3, then 4 (up to 64). It goes back to 2 when it falls. *Weak early, explosive by frame 4: build around Slow, Anchor or Sandbag to keep it up.*
- **Clean-up pin** (uncommon): While it stands, pins you knock down stay off the lane. When it falls, they all come back at once, worth 2. *Thin the board, then flood it back when you choose.*
- **Wood pin** (uncommon): When it falls, it lies on the lane for your next ball. Pins it knocks over then score twice. *Plan two balls ahead: drop it in front of a cluster, then roll through it.*
- **Candlepin** (rare): Each time it falls it lights a candle. On the fifth, every standing pin falls and scores, and the count starts again. *You control the count: save the fifth fall for a ripe board.*
- **Crosswind** (not a pin): Every pin slides one column each frame. **

## No (do not bring back) (6)
- **Bingo card pin** (uncommon): It marks each different kind of pin you knock down this game. At 5 kinds, every standing pin grows twice. *A card to fill: spread your hits across your special pins each game.*
- **Partner pin** (uncommon): Each game it names one other pin on your rack. When the two fall on the same ball, both score 4 times. *A new pairing to aim for every game.*
- **Den mother pin** (uncommon): It grows one extra time each frame for each special pin standing next to it. *Gather your special pins around it and let it get huge.*
- **Fresh oil** (not a pin): Every pin starts each game worth 2. **
- **Five-pin values** (not a pin): The centre column scores 5 times, the next 3, the outer 2. **
- **Formation goals** (not a pin): Each game shows a goal, like “leave a row of 4”; meet it for a free pin. **

## Built since (8)
- **Arrow pin** (uncommon): While it stands, pins in its column grow one extra time each frame. *A column build: grow a whole column, then take it with one straight ball.*
- **Split pin** (uncommon): With no pin next to it, it grows twice as fast. *A loner build, the opposite of Huddle and Lantern: snipe the pins around it.*
- **Wreath pin** (rare): If it is the only pin left standing after a ball, every pin that fell scores twice. *Everything but one: the reverse of the Kingpin build.*
- **Collection plate pin** (rare): While it stands, each pin next to it that falls adds its value to this pin (up to 128). *One carrier: clip the pins around it, then cash the plate late.*
- **Holdover pin** (uncommon): If it is standing when a game ends, it starts the next game at the value it had (up to 32). *Links games: finish early with a ripe pin and walk into the next game, boss games too, with it.*
- **Spare change pin** (common): While it stands, pins worth 2 or 4 that fall score 4 times. *The reverse of the growth game: take pins young and often, and stay clear of the red line.*
- **Duckpin** (uncommon): When it falls, two little duckpins worth 1 pop up next to it. They grow and advance, but never come back once down. *A crowded board: more bodies for Landslide, Bomb and Kingpin, and more pins heading for the line.*
- **Turkey pin** (uncommon): Each strike this run adds 1 to the worth it starts and comes back at (up to 8). *Rewards a strike habit without making strikes the whole game.*
