# Theo: trying to break the 31 pins and 9 bosses (23 December 2026)

**The answer**
- **Refuse as written:** Showpiece, Handicap, Regular, Lock-in and Sponsor.
- **The worst number I measured is Showpiece.** Level 1 on a $33 rack with no gear averages 824 where the same rack without it averages 298. Foul line on that rack gives 436.
- **Fix two pins already in the game first.** Shield and Crown pay with no cap. Shield turns Pledge, Boiler and Hog into problems, and Crown does the same for Pick-up and Clean-up.
- **One pair needs no aim at all:** Regular with Edge. A gutter ball fells it every frame, so its bonus climbs every ball.
- **Most of the listed caps hold.** The trouble comes from rules with no cap, rules that skip the cap, and prices nobody pays (the last ball, the last game, the league).

**How I know.** **[bot]** is my own measurement: 8 seeds a build, game 10 (target 340), all ten frames played. The bot aims better than people and does not plan around a new rule, so differences under about 40 points are noise. **[probe]** is one ball or one advance given to the game's own scoring code. **[code]** is read in the game file. **[team]** is another team's number. **[reasoned]** is everything else. Nothing was played by hand and nothing tested real touch input. I changed nothing in the repository.

I prototyped six pins: Boiler, Pledge, Pocket, Showpiece, Deep end and Lock-in. String and Clean-up ran on the Backlog team's existing prototype. My earlier report (11 December) covered an older version of the game. Its Re-spot, Fuse, Brake and Gutter fine fixes are now in the code.

## 1. What I measured

The ordinary rack is Quick growth 2, Lantern, Target and Survivor, $24, no gear. It averages **298 ±14**.

| Build | Average | Read |
|---|---|---|
| Ordinary rack + Foul line 1 (today, for scale) | 436 ±38 | |
| **+ Showpiece 1** ($33 in all) | **824 ±55** | +526. Its "price" costs almost nothing |
| + Showpiece 1, extra capped at 64, 48, 32 | 725, 640, 505 | Even 32 beats Foul line |
| + Showpiece 3 | 1,255 ±83 | |
| Built for it: Showpiece 3 with Slow 3, Tall, Glass, two Quick growths, Lantern, Headliner, Last stand | 1,523 ±101 | 312 without Showpiece, 1,910 without its cap |
| The same with Survivor 3 paired with Shield 3 | 2,261 ±211 | |
| **+ Survivor 3 with Shield 3 (today's pins)** | **577 ±73** | 458 if Shield's extra stops at 96 |
| + Pledge after 4 quiet shops | 283 ±44 | Nothing gained by itself |
| **+ Pledge after 4 quiet shops, with Shield 3** | **826 ±60** | 623 with Shield's extra at 96. The pair costs $20 |
| + Pledge (4) with Anchor | 373 ±12 | 436 if its limit really rises to 96 |
| + Boiler 1, alone or with Shield 3 | 304, 328 | It almost never passes 32 without help |
| + Boiler with Shield 3, Lantern 3, Forfeit 2 | 617 ±33 | 489 with Shield alone in that spot |
| + Deep end 1, level 3 | 248, 315 | A trap on an ordinary rack |
| Deep end 3 with Slow 3, five Anchor 2s ($83) | 687 ±39 | 236 without it. Foul line 3 there gives 348 |
| + String 1 | 342 ±16 | +44 |
| String with Tall, Glass, Quick growth, Encore, Headliner | 441 ±49 | 284 without String |
| Clean-up 2 with Crown 3, Tall, Rebound, Headliner | 329 ±39 | 260 without Clean-up. 3 strikes in 8 games, against 0 |
| Clean-up with Crown and Re-spot 3 | 235 ±35 | No loop found |
| + Pocket 1 | 313 ±17 | The bot does not aim for it, so this says little. See the probe |

**Lock-in, over two games [bot].** The bot won game 9 with Lock-in still up in 3 of 8 tries. From the boards it really left, game 10 gained 8 ±28 at level 1 and 37 ±24 at level 3. When I handed it the ripest board the rule allows (ten 16s), it gained **260 ±16**, about double. At level 3 (ten 32s) it gained **330 ±31**. Played honestly it is weak. Set up on purpose it is worth a whole extra game.

**Single worst balls [probe].**

| Ball | Points |
|---|---|
| Crown 3 worth 128 on a strike | 640, of which 512 is extra |
| Shield 3 on a 128 pin | 384 for each save, and the pin stays up at 128 |
| Wreath 3 with nine 32s | 1,152 |
| Pocket beside Tall, with Encore, stopping at 32 as listed | 784 (Pocket adds nothing to 64s) |
| The same with Pocket following Tall's limit | 1,552 |

## 2. Fix these in today's game first

1. **Cap Shield's extra at 48, 72 and 96.** It is one of the few big bonuses with no cap **[code]**. The pin does not fall, so rules that punish a fall never fire. It meets Pledge at 96, Hog at 64 and Boiler at 128. I tested only a flat 96.
2. **Shield's card is wrong.** It says "The shield comes back every game". A Shield pin that falls comes back in the same game with a full shield **[probe]**. To see it, own a Shield, hit it twice, let it return and hit it again. Change the card or the code.
3. **Cap Crown at 75, 110 and 150**, as Ines asked, before Pick-up or Clean-up. Cap Wreath the same way before Clean-up.
4. **"Limit" leaks.** Collection plate went from 8 to 48 under Low ceiling's limit of 16 **[probe]**, and a Piggy bank passes it too **[code]**. Any new pin that lowers a limit inherits this.
5. **A pin that never advances is held to 32 [code].** The cards for Pledge, Boiler, Ball return and Hog would promise more when paired with Anchor or Slow 3. Say "A pin that never advances stops at 32" on the pair's card.

## 3. The 31 pins

"Holds" means the listed cap stops the build. All rows are [reasoned] unless marked.

### Now or wait
| Pin | Worst build | Cap? | Fix | Verdict |
|---|---|---|---|---|
| **Brink** | Foul line and Last stand. One front-row 32 pays 32, plus 96, plus 64. The other way, Foul line, Steep toll and Overtime make one crossing cost 32 × 4 × 3 × 3 × 2 = 2,304 | Points hold. The cost has no cap | Best of Brink and Foul line, never both. A Brink crossing never costs more than 4 times | **Needs its cap changed** (on the cost) |
| **Boiler** | With Shield 3 it is hit for triple at 64 or 128, never falls, and so never goes out | No | Cap Shield. Going out must also follow a hit it survives | **Safe** once Shield is capped. Weak alone [bot] |
| **Pressure** | Forfeit 3, which counts pins out of the game. Burst it on purpose at 61, when half is cheap, and Forfeit gains a step | Partly | A burst Pressure does not count for Forfeit. Say when the total is checked | **Needs its cap changed** |
| **Ice** | Shield 3 with Ice 3: 16 scored triple three times. With Spare change its 4 and 2 pay 16 and 8 | Holds | Extra growths (Target, Burner, Rush) must not halve it twice. Fuse and Rake must not raise it | **Safe** |
| **Ball return** | Paired with Runaway: gain up to 32 at the line, keep the value, go round and gain again | No. The two rules disagree | On a Runaway pair, the free lap pays nothing | **Safe** with that line |
| **Neon** | Encore on frame 8 or 10, which are lit | Holds at 64 | Encore and Headliner count its plain value, and zero when dark | **Safe** |

### Aim and shot
| Pin | Worst build | Cap? | Fix | Verdict |
|---|---|---|---|---|
| **Pocket** | Six 64s beside Tall, with Encore | Holds [probe], if 32 and 64 beat Tall | Print the limit on the card | **Safe** |
| **Red pin** | Headliner with a ripe rack: +60 and +32 on one pin | Holds. +59 [team] | Save which pin is red, or a reload picks a new one | **Safe** |
| **Hammer** | Gutter guard and deliberate gutters. Every other ball grows the whole board and loads +40. Kingpin alone pays +60 and loads it too | Points hold. The miss is free | Load it with **exactly one** pin down | **Needs its rule changed** |
| **String** | Tall or Glass kept at the back and rung from the front, +157 [bot]. It also pulls down a full Shield for triple | No cap, but a pin only scores itself | "Your best pin" must never mean a black pin or a held-back pin | **Safe** |
| **Trick shot** | Bomb 3 beside Tall, repeated by Doubles | Holds at 30, 50, 75 | A gutter-felled Edge should not count | **Safe** |

### Strikes and the lane
| Pin | Worst build | Cap? | Fix | Verdict |
|---|---|---|---|---|
| **Clean-up** | Paired with Wreath 3. It empties the lane, so Wreath ends up the only pin standing and pays 4 times. Fallen pins also never reach the red line | No | Cap Wreath and Crown. Release the pins if Clean-up is ever the only pin left, or a player can sit facing one pin with an empty lane | **Needs its cap changed** |
| **Pick-up** | Crown 3 with Tall, 512 extra [probe]. Rebound and Re-spot stop at 16 | Only once Crown is capped | Crown cap first. "At least three" includes Pick-up itself, so say so | **Safe** after Crown |

### Changes the run
| Pin | Worst build | Cap? | Fix | Verdict |
|---|---|---|---|---|
| **Lock-in** | Win on a ball that fells little or nothing: Kingpin, Charity, or a gutter ball paid by a Gutter pin. Ten 16s stay up, +260 [bot] | No. The cap is per pin, not per board | **Your best three standing pins** keep half, up to 16 each. Never in the league's last shop | **Dangerous** |
| **Pledge** | With Shield 3, $20 for the pair, 826 [bot]. Buy everything first, then stop. Prizes and pairing your own pins are free | Only once Shield is capped | Cap Shield. Alone it adds nothing [bot], so let it speed its neighbours as the roguelike team wrote | **Needs its cap changed**, and **dead on arrival** alone |
| **Short rack** | A Forfeit you never have to lose, on all game, every game, plus easy strikes. If the plain pins count for Forfeit 3, that is up to five steps. Selling a pin makes a new plain one to feed it | No | One step at level 1. Two only at level 3. Its pins never count for Forfeit | **Needs its cap changed** |
| **Showpiece** | Any rack with growth. A good ball is often one or two big pins already, so losing the rest is no price | The cap is reached at a 32, every ball | Twice its value, up to 16, 32, 48. Test again before building | **Dangerous** |
| **Deep end** | Five Anchors at the back, 687 for $83 [bot]. In the league you cannot afford it | Holds | None. It needs a hint that it wants pins that stay back | **Safe**, and a trap |
| **Prospect** | With Slow 3 or Anchor it always turns, and you own a rare that never leaves the back | Fine | Never turn into a rule its pair already has, or into Guest bowler, Short rack or Sponsor | **Safe** |
| **Guest bowler** | A level 2 rare for $9 sells for up to $9, so every guest is a free trial. A copy from the shop would level the guest | Caps are the guests' own | It sells for $5, does not pair, and copies do not level a guest | **Needs its price changed** |
| **Regular** | **Paired with Edge.** An Edge falls to every gutter ball and keeps the frame [code]. Every ball is worth +1, then +2, up to +50, with no aim. At the cap that is 500 points a game, or 900 at level 3. Parachute or Piggy bank pays for the crossings | No | Falling to a gutter ball does not count. No pairing with Edge, Gutter, Anchor or Slow. Stop at 25, 35, 50 | **Dangerous** |
| **House minimum** | Level 3 with Duckpin 3 and Landslide: about 6 a pin, ten pins a ball | Holds on its own | Better of this and Spare change for each pin. "Scores nothing" wins over it | **Safe** |
| **Handicap** | Foul line 3. Three front pins of 16 already fill its 150 cap, so a limit of 16 hurts nothing. Piggy bank grows past 16 anyway. In the league it is 187 free points across the three games | No | 15%, 20%, 25%. A hard limit of 16 on worth from **any** source. Not in the league | **Dangerous** |

### A real price
| Pin | Worst build | Cap? | Fix | Verdict |
|---|---|---|---|---|
| **High stakes** | With Handicap: a quarter of a target raised 20% leaves 90% of the old target to bowl, and pays $4 more. In the league no game can be lost, so it is $4 for nothing much | No | Not in the league. Handicap's quarter counts the unraised target | **Needs its cap changed** |
| **Hangover** | The last game of a run, where there is no next game. The same is true of the league's third game | Holds at 100, 150, 200, but free | If there is no next game, the extra is half. Encore and Hangover each count the pin's own value only | **Needs its cap changed** |
| **Coin-op** | Paired with Fare, which pays the dollar back. In the last game money is worthless | Holds. Fare stops at $3 | None | **Safe** |
| **Sponsor** | $10 for a spot nobody misses, from the last shop. In the league it is $50 to spend, not $40. Worth 1 forever, it is also the safest pin at the red line | No | $6. Not after level 3 and not in the league. A negative price also breaks two things below | **Dangerous** |
| **Lights out** | A player who counts rows. A plain pin is worth 1, 2, 4, 8, 16 by row, so the price falls on players who don't know that | Holds at 32, 48, 64 | None that helps | **Dead on arrival**. Safe on numbers, but it hides the thing the game is about |
| **Hog** | With Shield 3 it is hit at 64 for triple. Put it at the end of a row and few pins are next to it | Only once Shield is capped | Cap Shield | **Safe** after Shield |

### Partners
| Pin | Worst build | Cap? | Fix | Verdict |
|---|---|---|---|---|
| **Caddie** | Paired with Tall, +129 for $12 [team]. It always stands by your best pin and hops back from the red line, so Tall is never lost. Showpiece would add to that | No | Tall's limit is 64 on a Caddie pair. It may not hop to a row further back than it stands | **Needs its cap changed** |
| **Push** | Beside Slow 3 and Anchor. They grow and do not move, so there is no price. With Runaway you choose when it pays | Fine. +56 [team] | Count its growth with the other extra growths, never on top of Burner's two | **Safe** |

## 4. The holes that run across pins

- **The last ball charges nothing.** The board does not advance after a game's last ball **[code]**. Brink's crossing, Pressure's burst, Ball return's second crossing and Fool's gold's wipe all vanish on it.
- **The last game charges nothing.** Hangover, Sponsor and Regular's loss have no tomorrow. Dollars have no use, so Coin-op and Lane fee are free too.
- **Free misses.** Misses feed Hammer and Prospect, and set up Lock-in. The main gutter trick is still today's: Gutter guard, Edge or a Gutter pin makes one cost a single frame.
- **The league.** Its code marks every finished game as won **[code]**, so "each game you win" pays every time. Never deal **Handicap, High stakes, Sponsor, Pledge, Short rack or Guest bowler** there. Keep Lock-in out of the last shop, as Holdover is now.
- **Shop counting.** The game's own "bought something" mark is also set by selling and by pairing your own pins **[code]**. Pledge needs its own. Undo restores the whole run, so buy-then-Undo stays clean if the mark is kept in the run.
- **Selling.** Refunds are half of price times level, rounded up **[code]**. I found no profit loop. Prospect ($5) can sell for $4 or $5 once it is a rare, which is a free try but not money.
- **Sponsor's negative price.** Prize odds use the price raised to a power **[code]**, and a negative price there gives no number at all, so the draw would hand out the last pin on the list every time. Its sale value would be negative too. Give it a normal price and pay the $10 separately.
- **Reloading.** A thrown ball is saved and replays the same throw **[code]**, so there is no second try. But the save lists each pin's fields by name. Anything new is lost on reload unless added: the red pin, Ball return's used lap, Hammer's load, the collar, Pick-up's leftovers, Handicap's opening points. Reopening also runs the start of the game again, so Lock-in and Hangover must not apply twice.

## 5. Rules a lawyer would twist

| Words | The twist | Say this |
|---|---|---|
| **House minimum**, "every pin you knock down scores at least 3" | Against a dark Neon, Deep end's front row, Pin quota and Showpiece, which all say "nothing" | Nothing wins. Add it to the card |
| **Handicap**, "None of your pins can grow past 16" | Survivor, Tall and Boiler name bigger limits. Piggy bank and Collection plate **add**, they don't grow | "None of your pins can be worth more than 16" |
| **Showpiece**, "only the best pin scores" | Is a Kingpin that fell with others now "the only pin"? Do Shield, Charity and Headliner still pay? | "Nothing else scores on that ball" |
| **Regular**, "scores 1 more" | Is that value? Encore, Doubles and Showpiece would multiply it | "Adds 1 point" |
| **Regular**, "gone for good" | Lucky, Parachute and Piggy bank "cost nothing". Does it live? | Crossing loses it, whatever else stands |
| **Pick-up**, "every other pin left from last frame" | Is a pin that Pull back or Rake moved still left? Duckpins? | Every pin that was standing after your last ball |
| **Pledge**, "without buying anything" | Rerolls, prizes, pairing your own, unpairing for $4 | Only pins and gear count |
| **Ball return**, "costs double" | Double the value, or double Foul line's triple? | The dearest rule counts, once |
| **Deep end** beside Foul line | Three times nothing | Fine as nothing. Show it on the lane |
| **Clean-up** beside Huddle, Landslide, Twin | Their return worth, or 2? | The higher one, up to 8 |
| **Hog** beside Lantern or Target | "Grow faster" against "don't grow" | Hog wins |
| **Ice**, "comes back worth 8" at 12 and 16 | Breaks "coming back is capped at 8" | Name it as the one exception |
| **Caddie** paired with Anchor or Slow 3 | "Never advances", yet it moves | A hop is not advancing |
| **Two names** | Handicap (pin) and Handicapper (boss) | Rename one |

**One order settles most of this.** "Scores nothing" beats every bonus. The lowest limit beats every higher one. Only the dearest crossing rule counts. Bonuses read a pin's own value, never another bonus.

## 6. The nine bosses [reasoned]

| Boss | Easiest way round it | Fix | Verdict |
|---|---|---|---|
| **Rival ball** | It clears pins about to cross, free. Shield may pay triple when it blocks | A block pays nothing | **Safe** |
| **Rotten pins** | Kingpin, Charity, String and Mirror using a black 32. House minimum turning a cost into +3 | Black pins never feed or pay your pins | **Safe** with that |
| **One way** | Forfeit 2 and 3 count its victims. Parachute and Ball return say pins come back | Not counted. The boss wins | **Safe** |
| **Fool's gold** | Free on the last ball, and it pays extra to a one-pin plan. With Showpiece it could be 3 times 4 | Cap 30, 60, 100, and never multiplied | **Needs its cap changed** |
| **Handicapper** | A rack of level 1 rares feels nothing | From level 3 on only | **Safe** |
| **Power cut** | Own no gear | Level 4 and up, as Sol says. It is still a free game for that player | **Weak** |
| **Lane fee** | Hold $10. In the last game, money is worth nothing | Levels 2 to 5 only. Not in the league | **Safe** with that |
| **Swing shift** | Own no pairs. An Edge pair chooses its frame with a gutter ball | None needed | **Safe**, hard to read |
| **Red collar** | Half of nothing is nothing, so misses stay free. A collar on a buried pin is a forced half | Only mark a pin with a clear path | **Needs its rule changed** |

## 7. My verdict

**Ten safest and best, in order**
1. **Red pin.** Capped, clear on the lane, and a new question every frame.
2. **Push.** Cheap, and a real price beside the red line.
3. **Ice.** It cannot run away.
4. **String.** The bot found a good plan and not a broken one.
5. **Pocket.** Safe if the card's limit beats Tall.
6. **Neon.** Its cap holds in every pair I tried on paper.
7. **Pick-up.** Only after Crown is capped.
8. **Brink.** Best of it and Foul line, with a capped cost.
9. **Prospect.** No money loop, and its worst case is a rare you own.
10. **Coin-op.** A dollar is an honest price until the last game.

**Five I would refuse to ship as written**
1. **Showpiece.** +526 at level 1, for $9, with no partner and no gear. Even a third of its cap leaves it ahead of Foul line.
2. **Regular.** With Edge it pays every ball with no aim.
3. **Handicap.** It gives away a quarter of every target, and its limit does not touch the capped bonuses that win games.
4. **Lock-in.** Weak played honestly, and worth an extra game when set up. Three pins, not ten, would fix it.
5. **Sponsor.** Its price is a spot you were not using, and the league and the last shop make it free.

**Next on that list:** Pledge, until Shield is capped.

**Test before building:** Showpiece at the lower cap, Regular with Edge and Piggy bank, Short rack with Forfeit 3, Caddie with Tall 3, and Shield at 48, 72 and 96. I have not run those.
