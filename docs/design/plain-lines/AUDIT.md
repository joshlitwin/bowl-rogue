# Plain lines: plain-language audit (17 December 2026)

Josh (17 December, 07:37): "Can you run the same kind of plain language audit that we did on the rules before for things like “A gutter ball costs two frames: this one and the next.” Let’s make sure it’s all in plain language that a new user can understand."

Every line a new player reads in Grown pins today (the game on the cover), taken from `labs/grown-pins/index.html` at `7221f8d`: the guide (`GUIDEW`), the lane and shop tips (`TIPW`), the coach lines still in play (`COACHV`), How a ball scores, shop lines, the 55 pins on sale (level 1 cards; levels 2 and 3 follow whatever wording is picked), the 16 gear on sale and the 16 boss rules. Nothing in the game was changed.

Pick in the lab: `labs/plain-lines/` (one line at a time, Today / Plain / Spoken / None, rewrite; Copy the Results log and paste it back). Ids are the game’s keys: `guide:`, `tip:`, `coach:`, `pin:`, `gear:`, `boss:`.

## How to read it

- **change**: stiff, packed or misread by a new player (round 5 cited where a tester tripped). **minor**: readable, could be smoother. **fine**: leave it.
- **Plain**: closest to today, de-stiffened. One word for a pin’s number (value), Growth said as ×N, the front row for the red-line row. **Spoken**: how a friend at the alley would say it.
- The first five questions are the words used everywhere (Growth, value/worth/number, reach, the red-line row, strikes). Pick those first: the card rewrites follow the Plain answer, and the build applies the pick across every card and level.
- Kept: advance, frame, red line, strike, the pin names, no explaining misses, no cute tone.

## Count

147 lines audited: **42 change**, 42 minor, 63 fine. The lab asks about the 84.

## The patterns

1. **Growth N.** "Growth 4", "Growth +1 (2 → 3)" on 11 cards and two bosses. Testers learned it late or from a pop-up. Say the multiplier: "grows ×4 a frame".
2. **Three words for one number.** value, worth, the number over it. Pick one.
3. **Label-colon rule-speak.** "Knocked down on frame 7 or later: …", "Three a game: …", "Same type on yours: …". A verb first reads like a person.
4. **The red-line row.** Reads as a line drawn on the floor; it is the front row.
5. **Strikes said two ways.** "worth 2" in the guide, "worth double" and "twice as much" in the tips and How a ball scores.
6. **Rules and kinds.** "Two rules at most", "the same kind", "pin rule that paid": the game never says what a rule is.

## Words used everywhere

**`pat-growth`** · Pin cards, gear, bosses, lane tips · **change**
- Today: "Growth 4, up to 32. / Pins next to it get Growth +1 (2 → 3)."
- What’s wrong: “Growth 4” and “Growth +1 (2 → 3)” are rule-book terms. Kai only learned what Growth means from a pop-up (round 5). Pick how every card says it; the rewrites below follow the Plain choice.
- Plain: "Grows ×4 a frame, up to 32. / Pins next to it grow one step faster (×2 becomes ×3)."
- Spoken: "Quadruples each frame, up to 32. / Pins next to it grow faster: triple instead of double."

**`pat-number`** · Everywhere a pin’s number is meant · **change**
- Today: "scores its worth · lose points equal to its value · the number over it"
- What’s wrong: The same thing is called “its value”, “its worth”, “worth 2” and “the number over it”. One word, everywhere, is easier. The red-line wording (“lose points equal to its value”) was your pick on 9 December.
- Plain: "scores its value · lose its value in points · its value (one word, everywhere)"
- Spoken: "scores the number on it · lose that number · the number on it"

**`pat-reach`** · Cards with a reach (Lantern, Bomb, Echo, Charity, Mirror …) · **minor**
- Today: "next to it · within 1½ spaces · within 2 spaces"
- What’s wrong: “Within 1½ spaces” and “within 2 spaces” never say what a space is (Kai). The rack now lights the pins a card reaches, so the words only have to say near or far.
- Plain: "next to it · near it · in a wide ring around it"
- Spoken: "touching it · close to it · anywhere around it"

**`pat-front`** · Fare, Foul line, Hothouse · **change**
- Today: "Knocked down on the red-line row"
- What’s wrong: “The red-line row” reads as a row drawn on the floor (Dana). It means the front row, the one about to cross.
- Plain: "Knocked down in the front row, at the red line"
- Spoken: "Knocked down right at the red line"

**`pat-strike`** · Lane tips, How a ball scores, rack sheet · **change**
- Today: "A strike brings every pin back worth double."
- What’s wrong: The guide says pins come back “worth 2” after a strike; the tips and How a ball scores say “worth double” and “twice as much”. They mean the same, 2, but read as different rules.
- Plain: "A strike brings every pin back worth 2."
- Spoken: "Strike! Every pin comes back, worth 2 each."

## Tutorial (the guide)

**`guide:bend`** · Guide, ball 1 · **change**
- Today: "Drag the diamond: the ball bends through it on its way to the ring."
- What’s wrong: A colon chain, and “bends through it” is hard to picture.
- Plain: "Drag the diamond to bend the ball. It curves through the diamond to the ring."
- Spoken: "Drag the diamond to curve the ball. It rolls through the diamond, then the ring."

**`guide:gutter`** · Guide, ball 1 (new today) · **minor**
- Today: "A gutter ball costs two frames: this one and the next."
- What’s wrong: A colon, and “costs two frames” is abstract the first time you hear it.
- Plain: "A gutter ball uses up two frames, this one and the next."
- Spoken: "Throw it in the gutter and you lose this frame and the next one."

**`guide:score`** · Guide, after the first ball · **minor**
- Today: "Each pin you knock down scores its worth. A new pin is worth 1."
- What’s wrong: “Its worth” is stiff, and “a new pin” can read as a pin you bought.
- Plain: "Each pin you knock down scores its value. Pins start at 1."
- Spoken: "Knock a pin down to score the number on it. Every pin starts at 1."

**`guide:advance`** · Guide, after the first ball · **change**
- Today: "Pins left standing advance a row and double, up to 32."
- What’s wrong: “Double” reads as two pins, not a bigger number (round 5 of the old tour: all five).
- Plain: "Pins left standing advance a row and double in value, up to 32."
- Spoken: "Pins you miss move a row closer and double their number, up to 32."

**`guide:redline`** · Guide, a pin about to cross · **minor**
- Today: "This pin crosses the red line next frame. Knock it down, or lose points equal to its value."
- What’s wrong: Your 9 December pick; only the word for a pin’s number would change.
- Plain: "This pin crosses the red line next frame. Knock it down, or lose its value in points."
- Spoken: "This pin crosses the red line next frame. Knock it down now, or its number comes off your score."

**`guide:cap`** · Guide and lane tip, a pin reaching 32 · **change**
- Today: "Pins stop growing at 32."
- What’s wrong: Not true for every pin: Dana’s Slow with Quick growth L2 said 64 and sat at 32 (round 5).
- Plain: "Most pins stop growing at 32."
- Spoken: "Most pins top out at 32. Some cards let them go higher."

**`guide:swap`** · Guide, shop · **minor**
- Today: "Drag your NAME onto a plain pin: they trade places."
- What’s wrong: A colon chain.
- Plain: "Drag your NAME onto a plain pin to swap their places."
- Spoken: "Drag your NAME onto a plain pin and they swap spots."

**`guide:verbs`** · Guide, shop, once you own a pin · **change**
- Today: "Pick up a pin: the word on each of yours says what the drop does. The same kind levels it up, a new kind pairs with it, a third rule replaces the pair. Your call."
- What’s wrong: Three ideas in one breath; “kind” and “rule” are never explained; “Your call.” is a tagline.
- Plain: "Pick up a pin. Each of your pins shows what dropping it there does: the same pin levels it up, a different pin pairs with it, and on a pair it replaces both."
- Spoken: "Pick up a pin and look at yours: each says what happens if you drop it there. Same pin: level up. Different pin: they pair. Already a pair: it replaces them."

**`guide:home`** · Guide, when your pin falls · **minor**
- Today: "A knocked-down NAME comes back at the back, on a free spot."
- What’s wrong: “Back at the back” trips the reader.
- Plain: "A knocked-down NAME comes back in a free spot in the back rows."
- Spoken: "When your NAME is knocked down, it comes back somewhere free at the back."

**`guide:over`** · Run over, during the tutorial · **minor**
- Today: "Start a new run. The tour picks up where it left off."
- What’s wrong: “The tour” is a name the game doesn’t use anywhere else.
- Plain: "Start a new run. The tutorial picks up where it left off."
- Spoken: "Start a new run. The tutorial carries on from here."

## Lane tips

**`tip:controls`** · First time on the lane, tips on · **minor**
- Today: "Drag a handle, then tap READY."
- What’s wrong: “A handle” is never named.
- Plain: "Drag the ring or the diamond, then tap READY."
- Spoken: "Move the ring or the diamond, then tap READY."

**`tip:advance`** · First advance · **change**
- Today: "Pins left standing advance and double."
- What’s wrong: Same as the guide’s: “double” reads as two pins.
- Plain: "Pins left standing advance and double in value."
- Spoken: "Missed pins move up and double their number."

**`tip:redline`** · First crossing · **minor**
- Today: "A pin past the red line takes its value off your score."
- What’s wrong: One word for a pin’s number.
- Plain: "A pin that crosses the red line takes its value off your score."
- Spoken: "Let a pin cross the red line and you lose its number."

**`tip:strikeTell`** · Before the first strike · **change**
- Today: "All pins down is a strike: they come back worth double."
- What’s wrong: A colon chain, and “worth double” against the guide’s “worth 2”.
- Plain: "Knock every pin down for a strike. They all come back worth 2."
- Spoken: "Knock them all down for a strike, and every pin comes back worth 2."

**`tip:growN`** · First pin with faster growth · **minor**
- Today: "Growth N: this pin grows ×N each frame it stands."
- What’s wrong: Label-colon rule-speak. (grow3 says the same with 3.)
- Plain: "This pin grows ×N each frame it stands."
- Spoken: "This pin’s number goes up N times over each frame you leave it."

**`tip:gutter2`** · On the gutter card, the first two times · **minor**
- Today: "Gutter: this frame and the next are lost."
- What’s wrong: Label-colon.
- Plain: "Gutter ball: you lose this frame and the next."
- Spoken: "Gutter! That costs you this frame and the next one."

## Shop tips

**`tip:sh:buy`** · Shop, first visit · **minor**
- Today: "Drag a pin onto yours, tap Place."
- What’s wrong: “Onto yours” leaves out the noun.
- Plain: "Drag a pin onto one of yours, then tap Place."
- Spoken: "Drag a pin onto one of your pins and tap Place."

**`tip:sh:level`** · Shop, first level-up chance · **change**
- Today: "Same type on yours: it levels up."
- What’s wrong: Label-colon rule-speak.
- Plain: "Drop a pin on one of the same type to level it up."
- Spoken: "Drop a pin on its twin to level it up."

**`tip:sh:pair`** · Shop, first pair chance · **minor**
- Today: "A new type on yours makes a pair."
- What’s wrong: “A new type on yours” is clipped.
- Plain: "Drop a different pin on one of yours to pair them."
- Spoken: "Drop a different pin on one of yours and they team up."

**`tip:sh:replace`** · Shop, first drop on a pair · **change**
- Today: "Two rules at most: it replaces both."
- What’s wrong: Kai and Dana didn’t understand it (round 5). “Rules” is never explained.
- Plain: "A pin can hold two pins’ powers at most. Dropping a third replaces both."
- Spoken: "That pin is already a pair. Drop on it and the new pin replaces both."

**`tip:sh:merge`** · Shop, merging your own pins · **minor**
- Today: "Same kind: level up. New kind: pair."
- What’s wrong: Label-colon, though short.
- Plain: "The same pin levels up. A different pin makes a pair."
- Spoken: "Same pin? Level up. Different pin? A pair."

**`tip:sh:prize`** · Prize machine, first prize · **minor**
- Today: "Drop your prize on a pin, tap Place."
- What’s wrong: “A pin” could be any pin.
- Plain: "Drop your prize on one of your pins, then tap Place."
- Spoken: "Drop your prize on one of your pins and tap Place."

## Other lines in play

**`coach:dupePin`** · Shop, buying a second of the same pin · **minor**
- Today: "Only your best NAME counts each frame."
- What’s wrong: “Your best NAME” assumes you know you have two.
- Plain: "If you have two NAMEs, only the better one counts each frame."
- Spoken: "Two NAMEs don’t stack: only the better one counts."

**`coach:end`** · End of the tutorial · **minor**
- Today: "That’s the tour. Tap anything to find out more."
- What’s wrong: “The tour” again.
- Plain: "That’s the tutorial. Tap anything to find out more."
- Spoken: "That’s the end of the tutorial. Tap anything to learn more."

## How a ball scores

**`how:1`** · Tap the score card · **minor**
- Today: "A ball scores the worth of the pins it knocks down, plus what your pins add."
- What’s wrong: “The worth of the pins” and “what your pins add” are vague.
- Plain: "A ball scores the value of the pins it knocks down, plus any bonuses from your pins."
- Spoken: "A ball scores the numbers on the pins it knocks down, plus your pins’ bonuses."

**`how:3`** · Tap the score card · **change**
- Today: "After a strike, every pin comes back worth twice as much."
- What’s wrong: “Twice as much” against the guide’s “worth 2”.
- Plain: "After a strike, every pin comes back worth 2."
- Spoken: "After a strike, every pin comes back worth 2."

**`how:4`** · Tap the score card, with two of a pin · **minor**
- Today: "Two of the same pin don’t both count, only your best."
- What’s wrong: Backwards sentence.
- Plain: "If you have two of the same pin, only the better one counts."
- Spoken: "Two of the same pin don’t stack: only the better one counts."

## Shop lines

**`shop:geardrag`** · Gear card, tips off and no gear owned · **minor**
- Today: "Drag it down by your pins to buy it."
- What’s wrong: “Down by your pins” is vague.
- Plain: "Drag it onto your rack to buy it."
- Spoken: "Drag it down onto your pins to buy it."

**`shop:diffline`** · New run sheet, under the difficulty · **change**
- Today: "Targets up to ×N by the last level."
- What’s wrong: “Level” isn’t a word the player sees (they see games and bosses), and “×N” is notation.
- Plain: "Targets rise to N times today’s by the last game."
- Spoken: "The scores you need climb to N times as high by the end."

## Pin cards

**`pin:shield`** · Shield pin, L1 · **change**
- Today: "Stands through 1 hit. When it does, it scores 3 times its value. Refills each game and when it comes back."
- What’s wrong: “Stands through 1 hit” and “Refills” are hard to picture.
- Plain: "The first hit doesn’t knock it down, and that hit scores 3 times its value. It gets its shield back each game and each time it comes back."
- Spoken: "Takes one hit without falling, and that hit scores triple. The shield comes back every game."

**`pin:runner`** · Runner pin, L1 (a starter) · **change**
- Today: "Advances two rows a frame. Growth 4, up to 32."
- What’s wrong: Growth.
- Plain: "Advances two rows a frame. Grows ×4 a frame, up to 32."
- Spoken: "Moves two rows a frame and quadruples each frame, up to 32."

**`pin:anchor`** · Anchor pin, L1 · **minor**
- Today: "Never advances. Growth 2, up to 32."
- What’s wrong: “Growth 2” is the normal rate; it reads like a bonus.
- Plain: "Never advances. Still doubles each frame, up to 32."
- Spoken: "Never moves forward, but still doubles each frame, up to 32."

**`pin:glass`** · Glass pin, L1 · **change**
- Today: "Growth 3, up to 81. Falls if any pin touches it."
- What’s wrong: Growth.
- Plain: "Grows ×3 a frame, up to 81. Falls if any pin touches it."
- Spoken: "Triples each frame, up to 81, but falls if another pin even touches it."

**`pin:huddle`** · Huddle pin, L1 · **minor**
- Today: "Fallen pins come back around it, worth 2."
- What’s wrong: “Fallen pins” is stiff.
- Plain: "Knocked-down pins come back around it, worth 2."
- Spoken: "Pins you knock down come back next to it, worth 2 each."

**`pin:crown`** · Crown pin, L1 · **minor**
- Today: "On a strike, if it’s worth 16 or more, it scores 3 times its value."
- What’s wrong: “If it’s worth 16 or more … its value” mixes the two words.
- Plain: "On a strike, if its value is 16 or more, it scores 3 times its value."
- Spoken: "Strike while it’s at 16 or more and it scores triple."

**`pin:toll`** · Fare pin, L1 · **change**
- Today: "Knocked down on the red-line row: +$1. All Fares together: up to $3 a game."
- What’s wrong: Label-colon; “red-line row” (Dana couldn’t follow it).
- Plain: "Knock it down in the front row, at the red line, for $1. Fares pay up to $3 a game."
- Spoken: "Knock it down right at the red line for $1. Up to $3 a game from all your Fares."

**`pin:king`** · Kingpin, L1 · **minor**
- Today: "If it’s the only pin you knock down, the standing pins score too, up to +60. They stay standing."
- What’s wrong: “+60” is notation.
- Plain: "If it’s the only pin you knock down, the standing pins score too, up to 60 points. They stay up."
- Spoken: "Knock down only the Kingpin and every standing pin scores too (up to 60), and they stay up."

**`pin:mirror`** · Mirror pin, L1 · **minor**
- Today: "After each ball, it copies the value of the best pin next to it, if that’s more. Not other Mirrors."
- What’s wrong: Ends on a fragment.
- Plain: "After each ball, it takes the value of the best pin next to it, if that’s higher. It won’t copy another Mirror."
- Spoken: "After each ball it copies the biggest number next to it, if that’s bigger. Mirrors don’t copy Mirrors."

**`pin:twin`** · Twin pin, L1 · **minor**
- Today: "Comes back worth half the best pin that fell with it, up to 8."
- What’s wrong: Who fell with whom is unclear.
- Plain: "When it comes back, it’s worth half the best pin knocked down with it, up to 8."
- Spoken: "It comes back worth half the biggest pin you knocked down with it, up to 8."

**`pin:echo`** · Echo pin, L1 · **minor**
- Today: "When it falls, fallen pins next to it count again."
- What’s wrong: “Count again” means score again.
- Plain: "When it falls, the pins knocked down next to it score again."
- Spoken: "Knock it down and the pins that fell next to it score twice."

**`pin:encore`** · Encore pin, L1 · **change**
- Today: "Knocked down on frame 7 or later: every pin that fell counts again."
- What’s wrong: Label-colon.
- Plain: "Knock it down on frame 7 or later and every pin that fell with it scores again."
- Spoken: "Knock it down late (frame 7 on) and every pin that fell scores twice."

**`pin:ringer`** · Charity pin, L1 · **minor**
- Today: "When it falls, standing pins next to it add their value too. They stay up."
- What’s wrong: “Add their value too” is stiff.
- Plain: "When it falls, the standing pins next to it score their value too. They stay up."
- Spoken: "Knock it down and the pins standing next to it score too, without falling."

**`pin:sleeper`** · Survivor pin, L1 · **change**
- Today: "Left standing when pins fall: it grows once more. Up to 32."
- What’s wrong: Label-colon.
- Plain: "If it’s left standing when other pins fall, it grows one extra time, up to 32."
- Spoken: "Every time you knock pins down around it and it stays up, it grows an extra time, up to 32."

**`pin:pennant`** · Pennant pin, L1 · **change**
- Today: "While it stands, pins next to it get Growth +1 for each boss beaten this run, up to +3."
- What’s wrong: Growth +1, and “for each boss beaten … up to +3” is a formula.
- Plain: "While it stands, pins next to it grow one step faster for each boss you’ve beaten this run, up to 3 steps (×2 becomes ×5)."
- Spoken: "Each boss you beat makes the pins next to it grow faster: double becomes triple, then ×4, then ×5."

**`pin:fuse`** · Fuse pin, L1 · **change**
- Today: "Crosses the red line free, and if pins fell that frame, doubles every standing pin, up to its limit."
- What’s wrong: “Free” and “up to its limit” are unclear.
- Plain: "It crosses the red line without costing you. If you knocked pins down that frame, every standing pin doubles too, up to its top."
- Spoken: "When it crosses the red line it costs nothing, and if you hit pins that frame, every pin still standing doubles."

**`pin:burner`** · Burner pin, L1 · **minor**
- Today: "The first time it falls in a game, standing pins within 1½ spaces grow once more. Then it’s out for the game."
- What’s wrong: Reach words.
- Plain: "The first time it falls each game, the standing pins near it grow one extra time. Then it’s out for the game."
- Spoken: "The first time you knock it down each game, the pins around it grow an extra time. Then it’s gone till the next game."

**`pin:gutter`** · Gutter pin, L1 · **change**
- Today: "On a game’s first two gutter balls, it falls and standing pins next to it add their value."
- What’s wrong: Hard to follow, and gutter balls now cost two frames.
- Plain: "On your first two gutter balls each game, it falls anyway, and the standing pins next to it score their value."
- Spoken: "Your first two gutter balls each game still knock it down, and the pins next to it score."

**`pin:holdover`** · Holdover pin, L1 · **minor**
- Today: "If it’s standing when a game ends, it starts the next game at the value it had, up to 32."
- What’s wrong: “At the value it had” is stiff.
- Plain: "If it’s still standing when a game ends, it keeps its value into the next game, up to 32."
- Spoken: "Still standing at the end of a game? It carries its number into the next one, up to 32."

**`pin:spare`** · Spare change pin, L1 · **minor**
- Today: "While it stands, pins worth 2 or 4 that fall score 4 times."
- What’s wrong: “Score 4 times” can read as four separate scores.
- Plain: "While it stands, knocked-down pins worth 2 or 4 score 4 times their value."
- Spoken: "While it’s up, every 2 or 4 you knock down scores four times over."

**`pin:plate`** · Collection plate pin, L1 · **minor**
- Today: "While it stands, each pin next to it that falls adds its value to this pin, up to 64."
- What’s wrong: Two “its” in a row.
- Plain: "While it stands, each pin knocked down next to it adds its value to the plate, up to 64."
- Spoken: "Knock down pins next to it and their numbers go into the plate, up to 64."

**`pin:turkey`** · Turkey pin, L1 · **change**
- Today: "Each strike this run adds 1 to the worth it starts and comes back at, up to 8."
- What’s wrong: “The worth it starts and comes back at” is hard to parse.
- Plain: "Each strike this run makes it start, and come back, worth 1 more, up to 8."
- Spoken: "Every strike you get this run makes it worth 1 more when it’s set up, up to 8."

**`pin:fading`** · Fading pin, L1 · **change**
- Today: "Growth 4, up to 32. After 6 falls it’s a plain pin."
- What’s wrong: Growth.
- Plain: "Grows ×4 a frame, up to 32. After it’s knocked down 6 times, it turns plain."
- Spoken: "Quadruples each frame, up to 32, but turns plain after you knock it down 6 times."

**`pin:furnace`** · Furnace pin, L1 · **change**
- Today: "Starts each game and comes back worth 1. Each pin you sell while you own it adds 2, up to 6."
- What’s wrong: Two facts in an order that hides the point.
- Plain: "It starts at 1. Each pin you sell while you own it makes it start, and come back, worth 2 more, up to 6."
- Spoken: "Sell pins to power it up: each sale adds 2 to what it starts at, up to 6."

**`pin:prize`** · Prize fund pin, L1 · **change**
- Today: "While it stands, every pin can grow 8 past its limit for every $5 you have, up to +32."
- What’s wrong: “Grow 8 past its limit … up to +32” is a formula.
- Plain: "While it stands, every pin’s top goes up 8 for each $5 you’re holding, up to 32 more."
- Spoken: "Hold on to cash and your pins can grow higher: 8 more for every $5, up to 32 more."

**`pin:forfeit`** · Forfeit pin, L1 · **change**
- Today: "When it falls, it’s out for the game. From then on, every pin gets Growth +1 for each pin out for the game, up to +1."
- What’s wrong: Dana couldn’t follow it; at L1 the count is at most one, so the formula says nothing.
- Plain: "When it falls, it’s out for the game, and every pin grows one step faster for the rest of it (×2 becomes ×3)."
- Spoken: "Knock it down and it’s gone for the game, but every other pin grows faster from then on: triple instead of double."

**`pin:doubles`** · Doubles pin, L1 · **change**
- Today: "When it falls, the best other pin rule that paid this frame pays again. Not rare pins."
- What’s wrong: “Pin rule that paid” (Kai and Dana: only clear late).
- Plain: "When it falls, the biggest bonus another pin paid this frame pays again. Rare pins’ bonuses don’t count."
- Spoken: "Knock it down and it repeats the best bonus another pin gave you that ball (not rare pins)."

**`pin:channel`** · Lucky pin, L1 · **change**
- Today: "While it stands, pins grow but don’t advance on a game’s first miss."
- What’s wrong: “A game’s first miss” (Dana): a miss here means a ball that knocks nothing down.
- Plain: "While it stands, the first ball each game that knocks nothing down lets pins grow without advancing."
- Spoken: "While it’s up, your first total miss each game is forgiven: pins grow but don’t move up."

**`pin:respot`** · Re-spot pin, L1 · **change**
- Today: "Once a game: when it falls in a strike, every pin goes back on its own spot, worth half what it was (up to 16)."
- What’s wrong: Label-colon.
- Plain: "Once a game, when it falls in a strike, every pin goes back to its starting spot at half its value (up to 16)."
- Spoken: "Once a game, a strike that knocks it down puts every pin back where it started, at half its number (up to 16)."

**`pin:legacy`** · Relay pin, L1 · **minor**
- Today: "When it falls, pins that fall next to it come back worth 1 more for the rest of the run, up to 2 more."
- What’s wrong: “Up to 2 more” at the end is easy to misread.
- Plain: "When it falls, pins knocked down next to it are worth 1 more for the rest of the run (2 more at most)."
- Spoken: "Knock it down and the pins that fall next to it come back worth 1 more for the whole run (up to 2 more)."

**`pin:messenger`** · Share pin, L1 · **change**
- Today: "Pins it knocks down score its value, if that’s more than theirs. Up to 3 a frame."
- What’s wrong: Whose value and whose “theirs” is hard to track.
- Plain: "When it knocks other pins down, they score its value if that’s higher than theirs. Up to 3 pins a frame."
- Spoken: "Pins it knocks over score its number if that’s bigger (3 pins a frame at most)."

**`pin:foul`** · Foul line pin, L1 · **change**
- Today: "While it stands, pins knocked down on the red-line row score three times. Pins that cross cost three times."
- What’s wrong: “Red-line row”, and “score three times” can read as three scores.
- Plain: "While it stands, pins you knock down in the front row score triple, and pins that cross the red line cost triple."
- Spoken: "While it’s up, front-row pins you knock down score triple, but pins that cross cost triple too."

**`pin:rake`** · Rake pin, L1 · **minor**
- Today: "When it falls, every standing pin goes back to the back row, keeping its value. Then it’s out for the game."
- What’s wrong: “Back to the back row”.
- Plain: "When it falls, every standing pin moves to the back row and keeps its value. Then it’s out for the game."
- Spoken: "Knock it down and every standing pin is pulled to the back row, numbers kept. Then it’s gone till the next game."

**`pin:lantern`** · Lantern pin, L1 · **change**
- Today: "While it stands, pins next to it get Growth +1 (2 → 3)."
- What’s wrong: Growth.
- Plain: "While it stands, pins next to it grow one step faster (×2 becomes ×3)."
- Spoken: "While it’s up, the pins next to it grow faster: triple instead of double."

**`pin:quick`** · Quick growth pin, L1 · **change**
- Today: "Growth +1 (2 → 3)."
- What’s wrong: Growth, with nothing else to read.
- Plain: "Grows one step faster (×2 becomes ×3)."
- Spoken: "Grows faster: triple instead of double."

**`pin:head`** · Head start pin, L1 · **minor**
- Today: "Comes back worth 4, not 1, each game and each time it’s set back up."
- What’s wrong: “Set back up” is a second phrase for “comes back”.
- Plain: "Starts each game, and comes back, worth 4 instead of 1."
- Spoken: "It always starts at 4 instead of 1."

## Gear cards

**`gear:hothouse`** · Hothouse · **change**
- Today: "Pins that double get Growth +1 (2 → 3) on the red-line row and the one behind it."
- What’s wrong: Growth, and “pins that double … on the red-line row and the one behind it”.
- Plain: "Pins in the two front rows grow one step faster (×2 becomes ×3)."
- Spoken: "Pins in the front two rows grow faster: triple instead of double."

**`gear:rush`** · Rush · **minor**
- Today: "Pins advance two rows a frame. A pin that advances grows twice that frame."
- What’s wrong: “Grows twice” can read as ×2.
- Plain: "Pins advance two rows a frame and grow two times each frame."
- Spoken: "Pins move two rows a frame, and grow twice each move."

**`gear:deepnet`** · Catcher’s mitt · **change**
- Today: "Three a game: a pin that crosses the red line costs nothing."
- What’s wrong: Label-colon; “three a game” of what?
- Plain: "The first 3 pins to cross the red line each game cost nothing."
- Spoken: "Catches the first 3 pins that cross the red line each game."

**`gear:night`** · Night shift · **change**
- Today: "From frame 6 on, every pin gets Growth +1 (2 → 3)."
- What’s wrong: Growth.
- Plain: "From frame 6 on, every pin grows one step faster (×2 becomes ×3)."
- Spoken: "From frame 6, every pin grows faster: triple instead of double."

**`gear:jar`** · Tip jar · **minor**
- Today: "After each game you win: +$1 for every $5 you have, up to $4."
- What’s wrong: Label-colon.
- Plain: "After each game you win, get $1 for every $5 you have, up to $4."
- Spoken: "Win a game and get $1 for every $5 you’re holding, up to $4."

**`gear:wedges`** · Wedges · **change**
- Today: "Three a game: tap a pin, then Hold. It doesn’t advance this frame."
- What’s wrong: Label-colon; “Three a game” of what?
- Plain: "Three times a game, tap a pin, then Hold, to keep it from advancing this frame."
- Spoken: "Up to 3 times a game, tap a pin and Hold to keep it where it is this frame."

**`gear:livewood`** · Light pins · **minor**
- Today: "Pins knock each other down more easily. Replaces Heavy pins."
- What’s wrong: Priya had never heard of Heavy pins.
- Plain: "Pins knock each other down more easily. Can’t be used with Heavy pins."
- Spoken: "Pins knock each other over more easily. (Swaps out Heavy pins.)"

**`gear:deadwood`** · Heavy pins · **minor**
- Today: "Pins barely knock each other down. Replaces Light pins."
- What’s wrong: Priya had never heard of Light pins.
- Plain: "Pins barely knock each other down. Can’t be used with Light pins."
- Spoken: "Pins hardly knock each other over. (Swaps out Light pins.)"

## Boss rules

**`boss:flat`** · Flat rate · **change**
- Today: "Growth above 2 counts 1 less: Growth 3 is 2, Growth 5 is 4."
- What’s wrong: A formula in Growth terms.
- Plain: "Pins that grow faster than ×2 grow one step slower: ×3 becomes ×2, ×5 becomes ×4."
- Spoken: "Fast growers slow down a notch: triple becomes double, ×5 becomes ×4."

**`boss:cold`** · Cold lane · **change**
- Today: "No pin’s Growth goes above 2."
- What’s wrong: Growth.
- Plain: "No pin grows faster than ×2."
- Spoken: "Every pin just doubles. Nothing grows faster."

**`boss:fine`** · Gutter fine · **minor**
- Today: "A ball that knocks nothing down costs a tenth of the target."
- What’s wrong: “Costs a tenth of the target” is abstract.
- Plain: "A ball that knocks nothing down takes a tenth of the target off your score."
- Spoken: "Miss everything and you lose a tenth of the target."

**`boss:single`** · Single count · **minor**
- Today: "Only fallen pins’ own values score. Nothing adds points."
- What’s wrong: “Fallen pins’ own values” is stiff.
- Plain: "Only the values on knocked-down pins score. No bonuses."
- Spoken: "You score just the numbers on the pins you knock down. No bonuses."

**`boss:side`** · One side · **minor**
- Today: "One side of the approach is closed."
- What’s wrong: “The approach” is bowling jargon.
- Plain: "You can only start the ball from one side."
- Spoken: "Half of where you start the ball is closed off."

**`boss:bare`** · Bare rack · **change**
- Today: "Pins that fall come back worth 1, whatever would raise them."
- What’s wrong: “Whatever would raise them” is vague.
- Plain: "Knocked-down pins always come back worth 1. Nothing can raise that."
- Spoken: "Every pin you knock down comes back at 1, no matter what."

## Fine (not asked)

- `guide:goal`: "Score T in B frames to win. Lose a game and the run is over."
- `guide:aim`: "Drag the ring to aim."
- `guide:ready`: "Tap READY."
- `guide:throw`: "Tap THROW while the needle is in the green."
- `guide:strike`: "Strike! Every pin comes back worth 2."
- `guide:strikeTell`: "Knock every pin down at once for a strike. They all come back worth 2."
- `guide:timing`: "Off the green, the ball drifts: needle left, ball left; needle right, ball right. (Priya: “clear and true”.)"
- `guide:start`: "Drag the ball to start from another spot."
- `guide:track`: "Your run is G games. Lose one and the run ends."
- `guide:winnext`: "Spend your winnings in the shop."
- `guide:buy`: "Drag a pin onto one of yours, then tap Place."
- `guide:peek`: "Tap your NAME to see what it does."
- `guide:undo`: "Changed your mind? Undo takes back your last purchase."
- `guide:hold`: "Hold this to see where the pins will stand next frame."
- `tip:worth`: "Knock a pin down to score the number over it."
- `tip:onlane`: "Tap a pin to see what it does."
- `coach:claw`: "A free prize. Tap one, then Grab."
- `coach:cond`: "There’s a twist this game. Tap to see it again."
- `coach:bosses`: "The run’s NUM bosses. Tap one to see its rule."
- `coach:harvest`: "Pins left standing grow. Knock the big ones down before they reach the red line."
- `coach:pace`: "You need about N a frame from here. Go for the biggest numbers."
- `how:2`: "Standing pins grow each frame. The longer you wait, the more they’re worth."
- `shop:clawBuy`: "NAME takes this spot."
- `shop:nopair`: "These two don’t pair."
- `shop:top`: "Already top level."
- `shop:again`: "Tap it again to buy it."
- `pin:slow`: "Advances only every 2nd frame. Still grows every frame."
- `pin:bomb`: "When it falls, pins next to it fall too."
- `pin:runaway`: "When it crosses the red line, you gain its value instead of losing it, up to 32."
- `pin:tall`: "While it stands, pins next to it can grow past 32, up to 128."
- `pin:veteran`: "Each time it falls, it comes back worth 1 more for the rest of the run, up to 6."
- `pin:target`: "If the ball hits it first, the pins left standing next to it grow an extra time."
- `pin:landslide`: "When it falls with 5 or more other pins, they all come back worth 2."
- `pin:wreath`: "If it’s the only pin left standing after a ball, every pin that fell scores twice."
- `pin:arrow`: "While it stands, pins in its column grow one extra time each frame."
- `pin:split`: "With no other pin around it, it grows one extra time each frame."
- `pin:duckpin`: "When it falls, two little pins worth 1 pop up near it. They grow and advance, but are gone once knocked down."
- `pin:breakaway`: "While it stands, pins that cross the red line cost nothing and come back worth half what they crossed at, up to 8."
- `pin:dwood`: "While it stands, each pin that crosses the red line adds its value to this one, up to 128."
- `pin:openf`: "Each frame that isn’t a strike, standing pins next to it grow once more."
- `pin:bench`: "Doesn’t advance in a game’s first three frames."
- `pin:rookie`: "Each time it falls, it comes back worth 1 more, for the rest of the game, up to 6."
- `pin:edge`: "On a gutter ball, it falls and scores its own value."
- `pin:pull`: "When it falls, standing pins next to it go back two rows."
- `pin:kick`: "When this pin falls, it flies off harder and knocks pins down more easily."
- `gear:overtime`: "12 frames a game, but a pin that crosses the red line costs twice its value."
- `gear:stand`: "A pin about to cross the red line waits on it for one frame, still growing."
- `gear:rebound`: "After a strike, pins come back worth half what they fell at, up to 16."
- `gear:brake`: "Once a game: press Brake, then throw. Pins grow but don’t advance that frame."
- `gear:guard`: "A gutter ball costs one frame, not two."
- `gear:headline`: "The best pin each ball knocks down counts twice."
- `gear:punch`: "Your first reroll in each shop is free."
- `gear:seedb`: "Pins the ball hits come back worth 2."
- `boss:short`: "The red line is one row closer to the pins. A pin that crosses costs half its value."
- `boss:sweep`: "After frame 5, a bar sweeps standing pins to the back."
- `boss:bolted`: "Only the ball or a hard hit knocks a pin down. Bombs can’t."
- `boss:tentacle`: "A mop bucket rolls out and advances each frame, and a wet floor sign stands in the rack. Both stop the ball."
- `boss:quota`: "A ball scores only if it knocks down 3 or more pins."
- `boss:pick`: "After each frame, your most valuable standing pin loses half its value."
- `boss:early`: "The game ends after frame 8."
- `boss:ceil`: "No pin grows past 16."
- `boss:steep`: "A pin that crosses the red line costs 3 times its value."
- `boss:shuffle`: "After each frame, the standing pins swap places."
