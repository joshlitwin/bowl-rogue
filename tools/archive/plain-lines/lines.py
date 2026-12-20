# Plain-language audit, 17 December 2026 (Josh, 07:37: "run the same kind of plain language audit that we did on the rules before ... make sure it's all
# in plain language that a new user can understand"). Text taken from labs/archive/grown-pins/index.html at main 7221f8d. Ids are the game's own keys:
# guide:<GUIDEW key>, tip:<TIPW key>, coach:<COACHV key>, how:<n>, shop:<line>, pin:<PINS key>, gear:<GEAR key>, boss:<BOSSUI key>.
# v: change | minor | fine. Fine lines are listed in the audit, not asked. t today, p Plain (closest to today: one word for a pin's number, "value";
# Growth said as ×N), s Spoken (how a friend at the alley would say it). x: sample values for placeholders.
L=[]
def a(id,sec,where,v,why,t,p='',s='',**x):L.append(dict(id=id,sec=sec,where=where,v=v,why=why,t=t,p=p,s=s,x=x))
S='Words used everywhere'
a('pat-growth',S,'Pin cards, gear, bosses, lane tips','change','“Growth 4” and “Growth +1 (2 → 3)” are rule-book terms. Kai only learned what Growth means from a pop-up (round 5). Pick how every card says it; the rewrites below follow the Plain choice.',
  'Growth 4, up to 32.\nPins next to it get Growth +1 (2 → 3).','Grows ×4 a frame, up to 32.\nPins next to it grow one step faster (×2 becomes ×3).','Quadruples each frame, up to 32.\nPins next to it grow faster: triple instead of double.')
a('pat-number',S,'Everywhere a pin’s number is meant','change','The same thing is called “its value”, “its worth”, “worth 2” and “the number over it”. One word, everywhere, is easier. The red-line wording (“lose points equal to its value”) was your pick on 9 December.',
  'scores its worth · lose points equal to its value · the number over it','scores its value · lose its value in points · its value (one word, everywhere)','scores the number on it · lose that number · the number on it')
a('pat-reach',S,'Cards with a reach (Lantern, Bomb, Echo, Charity, Mirror …)','minor','“Within 1½ spaces” and “within 2 spaces” never say what a space is (Kai). The rack now lights the pins a card reaches, so the words only have to say near or far.',
  'next to it · within 1½ spaces · within 2 spaces','next to it · near it · in a wide ring around it','touching it · close to it · anywhere around it')
a('pat-front',S,'Fare, Foul line, Hothouse','change','“The red-line row” reads as a row drawn on the floor (Dana). It means the front row, the one about to cross.',
  'Knocked down on the red-line row','Knocked down in the front row, at the red line','Knocked down right at the red line')
a('pat-strike',S,'Lane tips, How a ball scores, rack sheet','change','The guide says pins come back “worth 2” after a strike; the tips and How a ball scores say “worth double” and “twice as much”. They mean the same, 2, but read as different rules.',
  'A strike brings every pin back worth double.','A strike brings every pin back worth 2.','Strike! Every pin comes back, worth 2 each.')

S='Tutorial (the guide)'
a('guide:bend',S,'Guide, ball 1','change','A colon chain, and “bends through it” is hard to picture.',
  'Drag the diamond: the ball bends through it on its way to the ring.','Drag the diamond to bend the ball. It curves through the diamond to the ring.','Drag the diamond to curve the ball. It rolls through the diamond, then the ring.')
a('guide:gutter',S,'Guide, ball 1 (new today)','minor','A colon, and “costs two frames” is abstract the first time you hear it.',
  'A gutter ball costs two frames: this one and the next.','A gutter ball uses up two frames, this one and the next.','Throw it in the gutter and you lose this frame and the next one.')
a('guide:score',S,'Guide, after the first ball','minor','“Its worth” is stiff, and “a new pin” can read as a pin you bought.',
  'Each pin you knock down scores its worth. A new pin is worth 1.','Each pin you knock down scores its value. Pins start at 1.','Knock a pin down to score the number on it. Every pin starts at 1.')
a('guide:advance',S,'Guide, after the first ball','change','“Double” reads as two pins, not a bigger number (round 5 of the old tour: all five).',
  'Pins left standing advance a row and double, up to 32.','Pins left standing advance a row and double in value, up to 32.','Pins you miss move a row closer and double their number, up to 32.')
a('guide:redline',S,'Guide, a pin about to cross','minor','Your 9 December pick; only the word for a pin’s number would change.',
  'This pin crosses the red line next frame. Knock it down, or lose points equal to its value.','This pin crosses the red line next frame. Knock it down, or lose its value in points.','This pin crosses the red line next frame. Knock it down now, or its number comes off your score.')
a('guide:cap',S,'Guide and lane tip, a pin reaching 32','change','Not true for every pin: Dana’s Slow with Quick growth L2 said 64 and sat at 32 (round 5).',
  'Pins stop growing at 32.','Most pins stop growing at 32.','Most pins top out at 32. Some cards let them go higher.')
a('guide:swap',S,'Guide, shop','minor','A colon chain.',
  'Drag your NAME onto a plain pin: they trade places.','Drag your NAME onto a plain pin to swap their places.','Drag your NAME onto a plain pin and they swap spots.',NAME='Runner')
a('guide:verbs',S,'Guide, shop, once you own a pin','change','Three ideas in one breath; “kind” and “rule” are never explained; “Your call.” is a tagline.',
  'Pick up a pin: the word on each of yours says what the drop does. The same kind levels it up, a new kind pairs with it, a third rule replaces the pair. Your call.',
  'Pick up a pin. Each of your pins shows what dropping it there does: the same pin levels it up, a different pin pairs with it, and on a pair it replaces both.',
  'Pick up a pin and look at yours: each says what happens if you drop it there. Same pin: level up. Different pin: they pair. Already a pair: it replaces them.')
a('guide:home',S,'Guide, when your pin falls','minor','“Back at the back” trips the reader.',
  'A knocked-down NAME comes back at the back, on a free spot.','A knocked-down NAME comes back in a free spot in the back rows.','When your NAME is knocked down, it comes back somewhere free at the back.',NAME='Runner')
a('guide:over',S,'Run over, during the tutorial','minor','“The tour” is a name the game doesn’t use anywhere else.',
  'Start a new run. The tour picks up where it left off.','Start a new run. The tutorial picks up where it left off.','Start a new run. The tutorial carries on from here.')

S='Lane tips'
a('tip:controls',S,'First time on the lane, tips on','minor','“A handle” is never named.',
  'Drag a handle, then tap READY.','Drag the ring or the diamond, then tap READY.','Move the ring or the diamond, then tap READY.')
a('tip:advance',S,'First advance','change','Same as the guide’s: “double” reads as two pins.',
  'Pins left standing advance and double.','Pins left standing advance and double in value.','Missed pins move up and double their number.')
a('tip:redline',S,'First crossing','minor','One word for a pin’s number.',
  'A pin past the red line takes its value off your score.','A pin that crosses the red line takes its value off your score.','Let a pin cross the red line and you lose its number.')
a('tip:strikeTell',S,'Before the first strike','change','A colon chain, and “worth double” against the guide’s “worth 2”.',
  'All pins down is a strike: they come back worth double.','Knock every pin down for a strike. They all come back worth 2.','Knock them all down for a strike, and every pin comes back worth 2.')
a('tip:growN',S,'First pin with faster growth','minor','Label-colon rule-speak. (grow3 says the same with 3.)',
  'Growth N: this pin grows ×N each frame it stands.','This pin grows ×N each frame it stands.','This pin’s number goes up N times over each frame you leave it.',N='4')
a('tip:gutter2',S,'On the gutter card, the first two times','minor','Label-colon.',
  'Gutter: this frame and the next are lost.','Gutter ball: you lose this frame and the next.','Gutter! That costs you this frame and the next one.')

S='Shop tips'
a('tip:sh:buy',S,'Shop, first visit','minor','“Onto yours” leaves out the noun.',
  'Drag a pin onto yours, tap Place.','Drag a pin onto one of yours, then tap Place.','Drag a pin onto one of your pins and tap Place.')
a('tip:sh:level',S,'Shop, first level-up chance','change','Label-colon rule-speak.',
  'Same type on yours: it levels up.','Drop a pin on one of the same type to level it up.','Drop a pin on its twin to level it up.')
a('tip:sh:pair',S,'Shop, first pair chance','minor','“A new type on yours” is clipped.',
  'A new type on yours makes a pair.','Drop a different pin on one of yours to pair them.','Drop a different pin on one of yours and they team up.')
a('tip:sh:replace',S,'Shop, first drop on a pair','change','Kai and Dana didn’t understand it (round 5). “Rules” is never explained.',
  'Two rules at most: it replaces both.','A pin can hold two pins’ powers at most. Dropping a third replaces both.','That pin is already a pair. Drop on it and the new pin replaces both.')
a('tip:sh:merge',S,'Shop, merging your own pins','minor','Label-colon, though short.',
  'Same kind: level up. New kind: pair.','The same pin levels up. A different pin makes a pair.','Same pin? Level up. Different pin? A pair.')
a('tip:sh:prize',S,'Prize machine, first prize','minor','“A pin” could be any pin.',
  'Drop your prize on a pin, tap Place.','Drop your prize on one of your pins, then tap Place.','Drop your prize on one of your pins and tap Place.')

S='Other lines in play'
a('coach:dupePin',S,'Shop, buying a second of the same pin','minor','“Your best NAME” assumes you know you have two.',
  'Only your best NAME counts each frame.','If you have two NAMEs, only the better one counts each frame.','Two NAMEs don’t stack: only the better one counts.',NAME='Lantern')
a('coach:end',S,'End of the tutorial','minor','“The tour” again.',
  'That’s the tour. Tap anything to find out more.','That’s the tutorial. Tap anything to find out more.','That’s the end of the tutorial. Tap anything to learn more.')
a('how:1','How a ball scores','Tap the score card','minor','“The worth of the pins” and “what your pins add” are vague.',
  'A ball scores the worth of the pins it knocks down, plus what your pins add.','A ball scores the value of the pins it knocks down, plus any bonuses from your pins.','A ball scores the numbers on the pins it knocks down, plus your pins’ bonuses.')
a('how:3','How a ball scores','Tap the score card','change','“Twice as much” against the guide’s “worth 2”.',
  'After a strike, every pin comes back worth twice as much.','After a strike, every pin comes back worth 2.','After a strike, every pin comes back worth 2.')
a('how:4','How a ball scores','Tap the score card, with two of a pin','minor','Backwards sentence.',
  'Two of the same pin don’t both count, only your best.','If you have two of the same pin, only the better one counts.','Two of the same pin don’t stack: only the better one counts.')
a('shop:geardrag','Shop lines','Gear card, tips off and no gear owned','minor','“Down by your pins” is vague.',
  'Drag it down by your pins to buy it.','Drag it onto your rack to buy it.','Drag it down onto your pins to buy it.')
a('shop:diffline','Shop lines','New run sheet, under the difficulty','change','“Level” isn’t a word the player sees (they see games and bosses), and “×N” is notation.',
  'Targets up to ×N by the last level.','Targets rise to N times today’s by the last game.','The scores you need climb to N times as high by the end.',N='2.6')

S='Pin cards'
a('pin:shield',S,'Shield pin, L1','change','“Stands through 1 hit” and “Refills” are hard to picture.',
  'Stands through 1 hit. When it does, it scores 3 times its value. Refills each game and when it comes back.','The first hit doesn’t knock it down, and that hit scores 3 times its value. It gets its shield back each game and each time it comes back.','Takes one hit without falling, and that hit scores triple. The shield comes back every game.')
a('pin:runner',S,'Runner pin, L1 (a starter)','change','Growth.',
  'Advances two rows a frame. Growth 4, up to 32.','Advances two rows a frame. Grows ×4 a frame, up to 32.','Moves two rows a frame and quadruples each frame, up to 32.')
a('pin:anchor',S,'Anchor pin, L1','minor','“Growth 2” is the normal rate; it reads like a bonus.',
  'Never advances. Growth 2, up to 32.','Never advances. Still doubles each frame, up to 32.','Never moves forward, but still doubles each frame, up to 32.')
a('pin:glass',S,'Glass pin, L1','change','Growth.',
  'Growth 3, up to 81. Falls if any pin touches it.','Grows ×3 a frame, up to 81. Falls if any pin touches it.','Triples each frame, up to 81, but falls if another pin even touches it.')
a('pin:huddle',S,'Huddle pin, L1','minor','“Fallen pins” is stiff.',
  'Fallen pins come back around it, worth 2.','Knocked-down pins come back around it, worth 2.','Pins you knock down come back next to it, worth 2 each.')
a('pin:crown',S,'Crown pin, L1','minor','“If it’s worth 16 or more … its value” mixes the two words.',
  'On a strike, if it’s worth 16 or more, it scores 3 times its value.','On a strike, if its value is 16 or more, it scores 3 times its value.','Strike while it’s at 16 or more and it scores triple.')
a('pin:toll',S,'Fare pin, L1','change','Label-colon; “red-line row” (Dana couldn’t follow it).',
  'Knocked down on the red-line row: +$1. All Fares together: up to $3 a game.','Knock it down in the front row, at the red line, for $1. Fares pay up to $3 a game.','Knock it down right at the red line for $1. Up to $3 a game from all your Fares.')
a('pin:king',S,'Kingpin, L1','minor','“+60” is notation.',
  'If it’s the only pin you knock down, the standing pins score too, up to +60. They stay standing.','If it’s the only pin you knock down, the standing pins score too, up to 60 points. They stay up.','Knock down only the Kingpin and every standing pin scores too (up to 60), and they stay up.')
a('pin:mirror',S,'Mirror pin, L1','minor','Ends on a fragment.',
  'After each ball, it copies the value of the best pin next to it, if that’s more. Not other Mirrors.','After each ball, it takes the value of the best pin next to it, if that’s higher. It won’t copy another Mirror.','After each ball it copies the biggest number next to it, if that’s bigger. Mirrors don’t copy Mirrors.')
a('pin:twin',S,'Twin pin, L1','minor','Who fell with whom is unclear.',
  'Comes back worth half the best pin that fell with it, up to 8.','When it comes back, it’s worth half the best pin knocked down with it, up to 8.','It comes back worth half the biggest pin you knocked down with it, up to 8.')
a('pin:echo',S,'Echo pin, L1','minor','“Count again” means score again.',
  'When it falls, fallen pins next to it count again.','When it falls, the pins knocked down next to it score again.','Knock it down and the pins that fell next to it score twice.')
a('pin:encore',S,'Encore pin, L1','change','Label-colon.',
  'Knocked down on frame 7 or later: every pin that fell counts again.','Knock it down on frame 7 or later and every pin that fell with it scores again.','Knock it down late (frame 7 on) and every pin that fell scores twice.')
a('pin:ringer',S,'Charity pin, L1','minor','“Add their value too” is stiff.',
  'When it falls, standing pins next to it add their value too. They stay up.','When it falls, the standing pins next to it score their value too. They stay up.','Knock it down and the pins standing next to it score too, without falling.')
a('pin:sleeper',S,'Survivor pin, L1','change','Label-colon.',
  'Left standing when pins fall: it grows once more. Up to 32.','If it’s left standing when other pins fall, it grows one extra time, up to 32.','Every time you knock pins down around it and it stays up, it grows an extra time, up to 32.')
a('pin:pennant',S,'Pennant pin, L1','change','Growth +1, and “for each boss beaten … up to +3” is a formula.',
  'While it stands, pins next to it get Growth +1 for each boss beaten this run, up to +3.','While it stands, pins next to it grow one step faster for each boss you’ve beaten this run, up to 3 steps (×2 becomes ×5).','Each boss you beat makes the pins next to it grow faster: double becomes triple, then ×4, then ×5.')
a('pin:fuse',S,'Fuse pin, L1','change','“Free” and “up to its limit” are unclear.',
  'Crosses the red line free, and if pins fell that frame, doubles every standing pin, up to its limit.','It crosses the red line without costing you. If you knocked pins down that frame, every standing pin doubles too, up to its top.','When it crosses the red line it costs nothing, and if you hit pins that frame, every pin still standing doubles.')
a('pin:burner',S,'Burner pin, L1','minor','Reach words.',
  'The first time it falls in a game, standing pins within 1½ spaces grow once more. Then it’s out for the game.','The first time it falls each game, the standing pins near it grow one extra time. Then it’s out for the game.','The first time you knock it down each game, the pins around it grow an extra time. Then it’s gone till the next game.')
a('pin:gutter',S,'Gutter pin, L1','change','Hard to follow, and gutter balls now cost two frames.',
  'On a game’s first two gutter balls, it falls and standing pins next to it add their value.','On your first two gutter balls each game, it falls anyway, and the standing pins next to it score their value.','Your first two gutter balls each game still knock it down, and the pins next to it score.')
a('pin:holdover',S,'Holdover pin, L1','minor','“At the value it had” is stiff.',
  'If it’s standing when a game ends, it starts the next game at the value it had, up to 32.','If it’s still standing when a game ends, it keeps its value into the next game, up to 32.','Still standing at the end of a game? It carries its number into the next one, up to 32.')
a('pin:spare',S,'Spare change pin, L1','minor','“Score 4 times” can read as four separate scores.',
  'While it stands, pins worth 2 or 4 that fall score 4 times.','While it stands, knocked-down pins worth 2 or 4 score 4 times their value.','While it’s up, every 2 or 4 you knock down scores four times over.')
a('pin:plate',S,'Collection plate pin, L1','minor','Two “its” in a row.',
  'While it stands, each pin next to it that falls adds its value to this pin, up to 64.','While it stands, each pin knocked down next to it adds its value to the plate, up to 64.','Knock down pins next to it and their numbers go into the plate, up to 64.')
a('pin:turkey',S,'Turkey pin, L1','change','“The worth it starts and comes back at” is hard to parse.',
  'Each strike this run adds 1 to the worth it starts and comes back at, up to 8.','Each strike this run makes it start, and come back, worth 1 more, up to 8.','Every strike you get this run makes it worth 1 more when it’s set up, up to 8.')
a('pin:fading',S,'Fading pin, L1','change','Growth.',
  'Growth 4, up to 32. After 6 falls it’s a plain pin.','Grows ×4 a frame, up to 32. After it’s knocked down 6 times, it turns plain.','Quadruples each frame, up to 32, but turns plain after you knock it down 6 times.')
a('pin:furnace',S,'Furnace pin, L1','change','Two facts in an order that hides the point.',
  'Starts each game and comes back worth 1. Each pin you sell while you own it adds 2, up to 6.','It starts at 1. Each pin you sell while you own it makes it start, and come back, worth 2 more, up to 6.','Sell pins to power it up: each sale adds 2 to what it starts at, up to 6.')
a('pin:prize',S,'Prize fund pin, L1','change','“Grow 8 past its limit … up to +32” is a formula.',
  'While it stands, every pin can grow 8 past its limit for every $5 you have, up to +32.','While it stands, every pin’s top goes up 8 for each $5 you’re holding, up to 32 more.','Hold on to cash and your pins can grow higher: 8 more for every $5, up to 32 more.')
a('pin:forfeit',S,'Forfeit pin, L1','change','Dana couldn’t follow it; at L1 the count is at most one, so the formula says nothing.',
  'When it falls, it’s out for the game. From then on, every pin gets Growth +1 for each pin out for the game, up to +1.','When it falls, it’s out for the game, and every pin grows one step faster for the rest of it (×2 becomes ×3).','Knock it down and it’s gone for the game, but every other pin grows faster from then on: triple instead of double.')
a('pin:doubles',S,'Doubles pin, L1','change','“Pin rule that paid” (Kai and Dana: only clear late).',
  'When it falls, the best other pin rule that paid this frame pays again. Not rare pins.','When it falls, the biggest bonus another pin paid this frame pays again. Rare pins’ bonuses don’t count.','Knock it down and it repeats the best bonus another pin gave you that ball (not rare pins).')
a('pin:channel',S,'Lucky pin, L1','change','“A game’s first miss” (Dana): a miss here means a ball that knocks nothing down.',
  'While it stands, pins grow but don’t advance on a game’s first miss.','While it stands, the first ball each game that knocks nothing down lets pins grow without advancing.','While it’s up, your first total miss each game is forgiven: pins grow but don’t move up.')
a('pin:respot',S,'Re-spot pin, L1','change','Label-colon.',
  'Once a game: when it falls in a strike, every pin goes back on its own spot, worth half what it was (up to 16).','Once a game, when it falls in a strike, every pin goes back to its starting spot at half its value (up to 16).','Once a game, a strike that knocks it down puts every pin back where it started, at half its number (up to 16).')
a('pin:legacy',S,'Relay pin, L1','minor','“Up to 2 more” at the end is easy to misread.',
  'When it falls, pins that fall next to it come back worth 1 more for the rest of the run, up to 2 more.','When it falls, pins knocked down next to it are worth 1 more for the rest of the run (2 more at most).','Knock it down and the pins that fall next to it come back worth 1 more for the whole run (up to 2 more).')
a('pin:messenger',S,'Share pin, L1','change','Whose value and whose “theirs” is hard to track.',
  'Pins it knocks down score its value, if that’s more than theirs. Up to 3 a frame.','When it knocks other pins down, they score its value if that’s higher than theirs. Up to 3 pins a frame.','Pins it knocks over score its number if that’s bigger (3 pins a frame at most).')
a('pin:foul',S,'Foul line pin, L1','change','“Red-line row”, and “score three times” can read as three scores.',
  'While it stands, pins knocked down on the red-line row score three times. Pins that cross cost three times.','While it stands, pins you knock down in the front row score triple, and pins that cross the red line cost triple.','While it’s up, front-row pins you knock down score triple, but pins that cross cost triple too.')
a('pin:rake',S,'Rake pin, L1','minor','“Back to the back row”.',
  'When it falls, every standing pin goes back to the back row, keeping its value. Then it’s out for the game.','When it falls, every standing pin moves to the back row and keeps its value. Then it’s out for the game.','Knock it down and every standing pin is pulled to the back row, numbers kept. Then it’s gone till the next game.')
a('pin:lantern',S,'Lantern pin, L1','change','Growth.',
  'While it stands, pins next to it get Growth +1 (2 → 3).','While it stands, pins next to it grow one step faster (×2 becomes ×3).','While it’s up, the pins next to it grow faster: triple instead of double.')
a('pin:quick',S,'Quick growth pin, L1','change','Growth, with nothing else to read.',
  'Growth +1 (2 → 3).','Grows one step faster (×2 becomes ×3).','Grows faster: triple instead of double.')
a('pin:head',S,'Head start pin, L1','minor','“Set back up” is a second phrase for “comes back”.',
  'Comes back worth 4, not 1, each game and each time it’s set back up.','Starts each game, and comes back, worth 4 instead of 1.','It always starts at 4 instead of 1.')

S='Gear cards'
a('gear:hothouse',S,'Hothouse','change','Growth, and “pins that double … on the red-line row and the one behind it”.',
  'Pins that double get Growth +1 (2 → 3) on the red-line row and the one behind it.','Pins in the two front rows grow one step faster (×2 becomes ×3).','Pins in the front two rows grow faster: triple instead of double.')
a('gear:rush',S,'Rush','minor','“Grows twice” can read as ×2.',
  'Pins advance two rows a frame. A pin that advances grows twice that frame.','Pins advance two rows a frame and grow two times each frame.','Pins move two rows a frame, and grow twice each move.')
a('gear:deepnet',S,'Catcher’s mitt','change','Label-colon; “three a game” of what?',
  'Three a game: a pin that crosses the red line costs nothing.','The first 3 pins to cross the red line each game cost nothing.','Catches the first 3 pins that cross the red line each game.')
a('gear:night',S,'Night shift','change','Growth.',
  'From frame 6 on, every pin gets Growth +1 (2 → 3).','From frame 6 on, every pin grows one step faster (×2 becomes ×3).','From frame 6, every pin grows faster: triple instead of double.')
a('gear:jar',S,'Tip jar','minor','Label-colon.',
  'After each game you win: +$1 for every $5 you have, up to $4.','After each game you win, get $1 for every $5 you have, up to $4.','Win a game and get $1 for every $5 you’re holding, up to $4.')
a('gear:wedges',S,'Wedges','change','Label-colon; “Three a game” of what?',
  'Three a game: tap a pin, then Hold. It doesn’t advance this frame.','Three times a game, tap a pin, then Hold, to keep it from advancing this frame.','Up to 3 times a game, tap a pin and Hold to keep it where it is this frame.')
a('gear:livewood',S,'Light pins','minor','Priya had never heard of Heavy pins.',
  'Pins knock each other down more easily. Replaces Heavy pins.','Pins knock each other down more easily. Can’t be used with Heavy pins.','Pins knock each other over more easily. (Swaps out Heavy pins.)')
a('gear:deadwood',S,'Heavy pins','minor','Priya had never heard of Light pins.',
  'Pins barely knock each other down. Replaces Light pins.','Pins barely knock each other down. Can’t be used with Light pins.','Pins hardly knock each other over. (Swaps out Light pins.)')

S='Boss rules'
a('boss:flat',S,'Flat rate','change','A formula in Growth terms.',
  'Growth above 2 counts 1 less: Growth 3 is 2, Growth 5 is 4.','Pins that grow faster than ×2 grow one step slower: ×3 becomes ×2, ×5 becomes ×4.','Fast growers slow down a notch: triple becomes double, ×5 becomes ×4.')
a('boss:cold',S,'Cold lane','change','Growth.',
  'No pin’s Growth goes above 2.','No pin grows faster than ×2.','Every pin just doubles. Nothing grows faster.')
a('boss:fine',S,'Gutter fine','minor','“Costs a tenth of the target” is abstract.',
  'A ball that knocks nothing down costs a tenth of the target.','A ball that knocks nothing down takes a tenth of the target off your score.','Miss everything and you lose a tenth of the target.')
a('boss:single',S,'Single count','minor','“Fallen pins’ own values” is stiff.',
  'Only fallen pins’ own values score. Nothing adds points.','Only the values on knocked-down pins score. No bonuses.','You score just the numbers on the pins you knock down. No bonuses.')
a('boss:side',S,'One side','minor','“The approach” is bowling jargon.',
  'One side of the approach is closed.','You can only start the ball from one side.','Half of where you start the ball is closed off.')
a('boss:bare',S,'Bare rack','change','“Whatever would raise them” is vague.',
  'Pins that fall come back worth 1, whatever would raise them.','Knocked-down pins always come back worth 1. Nothing can raise that.','Every pin you knock down comes back at 1, no matter what.')

FINE=[('guide:goal','Score T in B frames to win. Lose a game and the run is over.'),('guide:aim','Drag the ring to aim.'),('guide:ready','Tap READY.'),('guide:throw','Tap THROW while the needle is in the green.'),('guide:strike','Strike! Every pin comes back worth 2.'),('guide:strikeTell','Knock every pin down at once for a strike. They all come back worth 2.'),('guide:timing','Off the green, the ball drifts: needle left, ball left; needle right, ball right. (Priya: “clear and true”.)'),('guide:start','Drag the ball to start from another spot.'),('guide:track','Your run is G games. Lose one and the run ends.'),('guide:winnext','Spend your winnings in the shop.'),('guide:buy','Drag a pin onto one of yours, then tap Place.'),('guide:peek','Tap your NAME to see what it does.'),('guide:undo','Changed your mind? Undo takes back your last purchase.'),('guide:hold','Hold this to see where the pins will stand next frame.'),('tip:worth','Knock a pin down to score the number over it.'),('tip:onlane','Tap a pin to see what it does.'),('coach:claw','A free prize. Tap one, then Grab.'),('coach:cond','There’s a twist this game. Tap to see it again.'),('coach:bosses','The run’s NUM bosses. Tap one to see its rule.'),('coach:harvest','Pins left standing grow. Knock the big ones down before they reach the red line.'),('coach:pace','You need about N a frame from here. Go for the biggest numbers.'),('how:2','Standing pins grow each frame. The longer you wait, the more they’re worth.'),('shop:clawBuy','NAME takes this spot.'),('shop:nopair','These two don’t pair.'),('shop:top','Already top level.'),('shop:again','Tap it again to buy it.'),
 ('pin:slow','Advances only every 2nd frame. Still grows every frame.'),('pin:bomb','When it falls, pins next to it fall too.'),('pin:runaway','When it crosses the red line, you gain its value instead of losing it, up to 32.'),('pin:tall','While it stands, pins next to it can grow past 32, up to 128.'),('pin:veteran','Each time it falls, it comes back worth 1 more for the rest of the run, up to 6.'),('pin:target','If the ball hits it first, the pins left standing next to it grow an extra time.'),('pin:landslide','When it falls with 5 or more other pins, they all come back worth 2.'),('pin:wreath','If it’s the only pin left standing after a ball, every pin that fell scores twice.'),('pin:arrow','While it stands, pins in its column grow one extra time each frame.'),('pin:split','With no other pin around it, it grows one extra time each frame.'),('pin:duckpin','When it falls, two little pins worth 1 pop up near it. They grow and advance, but are gone once knocked down.'),('pin:breakaway','While it stands, pins that cross the red line cost nothing and come back worth half what they crossed at, up to 8.'),('pin:dwood','While it stands, each pin that crosses the red line adds its value to this one, up to 128.'),('pin:openf','Each frame that isn’t a strike, standing pins next to it grow once more.'),('pin:bench','Doesn’t advance in a game’s first three frames.'),('pin:rookie','Each time it falls, it comes back worth 1 more, for the rest of the game, up to 6.'),('pin:edge','On a gutter ball, it falls and scores its own value.'),('pin:pull','When it falls, standing pins next to it go back two rows.'),('pin:kick','When this pin falls, it flies off harder and knocks pins down more easily.'),
 ('gear:overtime','12 frames a game, but a pin that crosses the red line costs twice its value.'),('gear:stand','A pin about to cross the red line waits on it for one frame, still growing.'),('gear:rebound','After a strike, pins come back worth half what they fell at, up to 16.'),('gear:brake','Once a game: press Brake, then throw. Pins grow but don’t advance that frame.'),('gear:guard','A gutter ball costs one frame, not two.'),('gear:headline','The best pin each ball knocks down counts twice.'),('gear:punch','Your first reroll in each shop is free.'),('gear:seedb','Pins the ball hits come back worth 2.'),
 ('boss:short','The red line is one row closer to the pins. A pin that crosses costs half its value.'),('boss:sweep','After frame 5, a bar sweeps standing pins to the back.'),('boss:bolted','Only the ball or a hard hit knocks a pin down. Bombs can’t.'),('boss:tentacle','A mop bucket rolls out and advances each frame, and a wet floor sign stands in the rack. Both stop the ball.'),('boss:quota','A ball scores only if it knocks down 3 or more pins.'),('boss:pick','After each frame, your most valuable standing pin loses half its value.'),('boss:early','The game ends after frame 8.'),('boss:ceil','No pin grows past 16.'),('boss:steep','A pin that crosses the red line costs 3 times its value.'),('boss:shuffle','After each frame, the standing pins swap places.')]
