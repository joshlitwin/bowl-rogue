# Strategy round 1: named takes for Josh

Marketing strategist, 17 December 2026. Built on [`docs/decisions/marketing.md`](../../decisions/marketing.md) and the knowledge base in [`research/`](../research/README.md); report numbers in brackets (01–06). Each question has two to four takes, the trade-off of each, and my pick (★). The picks page is built from [`round-1.json`](round-1.json).

---

## 1. The one-sentence pitch
The line under the logo, in link previews and in the press kit. The research says lead with the board, not with "bowling roguelike": every other bowling roguelike sells the throw (01). Strike-free: a first session has few strikes (06).

| Take | The line | Trade-off |
|---|---|---|
| **★ Hook, then the flat claim** | *The pins don't reset. A bowling roguelike.* | Hook and anchor in seven words; a bowler hears what's different at once. Plain to the point of dry; it says nothing about the choice, which the video and the three lines carry. |
| **The rule as the pitch** | *Pins you leave standing advance and double.* | The game's own rule, exact and repeatable. No anchor: a stranger doesn't learn it's a roguelike, so it needs the category beside it (the cover's "a bowling roguelike" does that). |
| **The rule and the catch** | *The pins don't reset. They grow, and you can't wait too long.* | Carries the tension in Josh's own words ("can't wait too long", 22 Nov). Longer, and "grow" is vaguer than "advance and double". |
| **The existing candidate** | *Ten pins. Know when to stop.* | The round-3 branding card; good mood, and it suits the name. It doesn't say the pins stay, so it fails the brief's test (lead with the board) and reads more like a tagline. Better as the end-slate line of the video than the pitch. |

Why my pick: it is the Balatro pattern (01) with the hook put first, and it is the sentence we most want friends to say back when the form asks "how would you describe it to a friend?" (02). No bowling roguelike found words itself this way (01).

---

## 2. How it plays, in three lines
The block below the Play button. All wording from the game (06); "value", "advance", "red line".

**★ Rule, risk, rack**
> Pins left standing advance and double in value.
> A pin that crosses the red line takes its value off your score.
> Between games, buy special pins and place them on your rack.

Trade-off: covers the board, the way to lose and the roguelike part. Leaves the choice (let them grow or clear the lane) to be found, as Josh wants ("show, don't tell").

**The game's own first lines**
> Knock a pin down to score its value.
> Pins left standing advance and double in value.
> A pin that crosses the red line takes its value off your score.

Trade-off: verbatim from the game, so nothing new to keep in step. Spends a line on the obvious and never says what makes it a roguelike.

**Rule, risk, run**
> Pins left standing advance and double in value.
> A pin that crosses the red line takes its value off your score.
> Ten frames to reach each target. Lose a game and the run is over.

Trade-off: says the stakes plainly (the tutorial already says the last sentence). No shop, so the build side, half of why people replay, is missing.

---

## 3. The name story
Only the checked facts in report 05: Ryan's Toronto Bowling Club, a ten-pin club, sat above a shop at Yonge and Temperance in downtown Toronto; five-pin was first played there around 1909, when some players found the ten-pin balls too heavy; five-pin is a Canadian game. **Not** "first alley", an exact date, the building surviving, or the pins-out-the-window story.

### Dateline (under the logo)
| Take | Text | Trade-off |
|---|---|---|
| **★ Place and year** | *Yonge & Temperance, Toronto · c. 1909* | Reads like a sign or a datestamp, matches the cover; the Alley Rats pattern of opening on a place and time (01). Cryptic until the colophon explains it, which is the point of having one. |
| **Says what happened there** | *Named for Yonge & Temperance, Toronto, where five-pin began around 1909.* | Explains itself with no colophon needed, so it also works as a preview description. Twice as long, and it puts five-pin next to a ten-pin logo without the wrinkle explained. |

### Colophon (three sentences, lower on the page)
**★ The wrinkle first**
> A ten-pin game, named for where five-pin began. In downtown Toronto, above a shop at Yonge and Temperance, Tommy Ryan ran the Toronto Bowling Club, a ten-pin club. Around 1909, when some of his players found the balls too heavy, five-pin bowling was first played there.

Trade-off: answers the bowler's "but this is ten-pin?" before they ask it, and ends on the fact. The first sentence isn't a full sentence; fine in this voice, but it's the only one.

**History first**
> Tommy Ryan's Toronto Bowling Club sat above a shop at Yonge and Temperance in downtown Toronto. Around 1909, when some of his players found the ten-pin balls too heavy, five-pin bowling was first played there, a Canadian game. Temperance Lanes is a ten-pin game named for that corner.

Trade-off: a straight story told in order; the wrinkle lands as the last line. Slightly longer to the point.

Both avoid the Tom Ryan photo (© Toronto Star, 05). If a picture is wanted, TPL's Queen City Bowling Club photo is marked public domain (05), but it is a different club, so it can't be captioned as Ryan's.

---

## 4. The credit line
Josh's call: plain, on the site, not a making-of. Never "hand-drawn" or "all original pixel art" (05).

| Take | Wording | Trade-off |
|---|---|---|
| **★ Two facts** | *Made by Josh Litwin with Claude. Art made with PixelLab.* | Exactly his brief; short enough for the footer and the end slate. Doesn't say who did what. |
| **Who did what** | *Designed by Josh Litwin. Built with Claude. Art made with PixelLab.* | Names his part (design, direction) rather than just that Claude was involved. "Built with" is broader than "coded with", so it stays true however the work was split. One more line to keep in step. |
| **A film-style credit** | *A Josh Litwin game. Made with Claude; art made with PixelLab.* | Reads as authorship and suits a studio hub with several games. A touch grander than a friends-and-family site needs. |

All three also cover a later itch.io or Steam disclosure, since the PixelLab art is named (05).

---

## 5. The friends-and-family launch plan
A structured playtest, not a broadcast (02).

**Before round 1 (game-side, already in the plan):** the frozen release on its own link with its own saves and a visible version label; lab traces off; the share-your-score card; the feedback form that carries the version; the text-free link preview checked on a real iPhone; Josh plays the frozen release start to finish on his own phone (real touch has never been tested by anything but him, 06). Fix the guide box that showed over the New run sheet in headless browsers (06) if it shows on a phone.

**Rounds** (each about a week; change the game only between rounds; bump the version; act on at least one thing per round; one tester sheet):
1. **Round 1, the blunt ones (3 people):** people who play games on their phones and have given Josh usable, critical notes on an earlier game. They find the breakage and say whether it has legs.
2. **Round 2, roguelike players (3–5):** people who have played Balatro or Slay the Spire, ideally one or two friends-of-friends who don't know Josh well. This is the audience the pitch is for; their "how would you describe it?" answers test the pitch line.
3. **Round 3, family and non-gamers (3–5):** after the first two rounds' fixes, so they meet the cleanest first five minutes. Tests the guided first game and whether the site alone makes sense.
4. **Then open it up:** everyone else, and watch whether it travels past people Josh knows.

**Sending:** one person at a time by text, not a group chat (a group invites polite replies and turns it into a broadcast).

**The one ask:** *when you stop playing, tell me why* (through the notes link). It feeds the form's "where did you stop, and why?" and needs no homework.

**The note Josh sends** (his voice; short; link, version, one ask, permission to be blunt):

**★ Says what's different**
> I've been making a bowling game. The pins don't reset: the ones you leave standing advance and double. This is the version I'm sharing with a few people (v1): [link]. When you stop playing, tap the notes link and tell me why. Blunt helps more than nice.

Trade-off: the pitch does the selling, and they arrive knowing what to look for. Four sentences.

**Just the ask**
> Made a bowling roguelike and you're one of the first people I'm sending it to: [link] (v1). When you stop playing, tell me why. Harsh is useful.

Trade-off: shorter, feels more personal ("one of the first"), and lets the game make the first impression. "Roguelike" may mean nothing to family; use this one for rounds 1–2.

**What counts** (behaviour over compliments, 02):
- Coming back unprompted on another day (the strongest; Balatro's signal was a friend playing for hours unasked, 01).
- Score cards texted back without being asked.
- Forwarding it to someone Josh doesn't know.
- Adding it to the home screen.
- Their one-line description matching the pitch, or not (the form's last question).
- Where people stop, and why.

What doesn't count: "it's great", likes, polite replies. If Josh wants numbers, a cookie-free counter (GoatCounter) with a one-line privacy note (02, 05); that's his call and not needed for round 1.

Hold off on Discord, Reddit, portals and press; keep the press kit ready so a public turn needs no new work (02).

---

## 6. Studio hub names
The hub holds all of Josh's games: Temperance Lanes, Kubb, Dark Lanterns, Felt Solitaire, the rhythm creature-battler and smaller toys. His taste from naming Temperance Lanes: not literal, not cutesy or smart; a real place with real history landed.

**How I checked.** Domains: the registries' RDAP servers from the IANA bootstrap (Verisign for .com, CIRA's server for .ca), each confirmed working against a known-registered domain (google.com, cbc.ca) and a made-up one. "Record" means registered; "no record" means the server returned an error, which usually means unregistered: confirm at a registrar before relying on it. **.games could not be checked:** the bootstrap's .games server (Identity Digital) refused automated lookups. Companies: one or two web searches per name; a search with no hits is not proof. No trademark databases (05 found them unreachable too). The two personal names were **not looked up** at all, so Josh's name isn't sent to outside services; check them at a registrar yourself.

★ = my shortlist of three.

### Toronto's lost amusement grounds (places Toronto went to play)
| Name | Why | Domains | Existing company or game |
|---|---|---|---|
| **★ Scarboro Beach** | A lakeside amusement park in the Beaches, 1907–1925: over a hundred attractions, Shoot the Chutes, a roller coaster; a street name is all that's left ([Wikipedia](https://en.wikipedia.org/wiki/Scarboro_Beach_Amusement_Park)). A real place where the city went to play games, like Temperance Lanes' corner. | scarborobeach.com: no record · scarborobeach.ca: no record · .games: unknown | None found. Near: Scarborough Systems, an old software publisher listed on MobyGames. "Scarboro" can read as a misspelling of Scarborough, a different part of the city. |
| **Hanlan's Point** | The Toronto Island amusement park, 1880s to the 1930s (demolished 1937 for the airport), with a ballpark next door ([Wikipedia](https://en.wikipedia.org/wiki/Hanlan%27s_Point_Amusement_Park)). | hanlanspoint.com: record (registered April 2026) · hanlanspoint.ca: no record · hanlanspointgames.com: no record | None found. **But** today the name means Toronto's clothing-optional beach to most locals ([Globe and Mail](https://theglobeandmail.com/canada/article-toronto-nude-beach-hanlans-point/)): a poor fit for a family audience. |
| **Sunnyside** | The lakeshore amusement park west of downtown. | Not checked | **Taken:** Sunnyside Games is an existing studio ([Gamepressure](https://www.gamepressure.com/companies/sunnyside-games/zb1a3f)), and SunnySide is a farming game. Dropped. |

### Toronto underneath and its old names
| Name | Why | Domains | Existing company or game |
|---|---|---|---|
| **★ Garrison Creek** | A creek that still runs under the west end: sewered from the 1870s, underground by 1920; Christie Pits and the Trinity Bellwoods bowl sit in its old ravine; named for Fort York at its mouth ([Wikipedia](https://en.wikipedia.org/wiki/Garrison_Creek_(Ontario))). Quiet, real, and it sounds like a place, not a pun. | garrisoncreek.com: record (2005) · garrisoncreek.ca: record · garrisoncreekgames.com: no record · garrisoncreekgames.ca: no record | No game studio found. The bare domains are someone else's, so the hub would be "Garrison Creek Games". |
| **Muddy York** | Toronto's old nickname. | Not checked | **Taken locally:** Muddy York Brewing Co., a Toronto-born brewery ([BlogTO](https://www.blogto.com/eat_drink/2023/11/muddy-york-brewery-toronto-stouffville/)). Dropped. |
| **Queen City** | Toronto's old nickname (and round 3's Queen City Lanes). | Not checked | Also the nickname of Regina, Cincinnati and others; a Regina game already plays on it ([Global News](https://globalnews.ca/news/5339182/video-game-queen-city/amp)). Weak. |
| **Laneway** | Toronto's back lanes, with a quiet nod to bowling lanes. | laneway.ca: record · lanewaygames.com: record (June 2026) | No studio found, but both useful domains are taken. Weak. |

### Small batches (how the games are made and shared: a few copies, friends first)
| Name | Why | Domains | Existing company or game |
|---|---|---|---|
| **★ Test Pressing** | The first few copies of a record, pressed to check it before the full run. That is what this launch is, and it fits every game on the hub. | testpressing.com: record (2000) · testpressing.ca: no record · testpressinggames.com: no record | No game studio found. Not Toronto; a borrowed term, so weaker to own than a place name. |
| **Short Run** | A small print run, and a roguelike run that ends early. | shortrun.com: record (1998) · shortrun.ca: record · shortrungames.com: no record · shortrungames.ca: no record | No exact studio found; near: Shortround Games. The double meaning edges toward "smart". |
| **Pilot Light** | The small flame that stays lit between uses. | pilotlightgames.com: record (Sept 2026) | "Pilot Light" is already a game title ([RAWG](https://rawg.io/games/pilot-light)). Weak. |
| **Second Shift** | Games made after the day job. | Not checked | **Taken:** Second Shift Games has a LinkedIn page ([LinkedIn](https://www.linkedin.com/company/second-shift-games)). Dropped. |

### Plain and personal
| Name | Why | Domains | Existing company or game |
|---|---|---|---|
| **Josh Litwin** (games by Josh Litwin) | Needs no explaining, never goes stale, and his itch.io page and GitHub are already under that name. | Not looked up (see above) | Not searched. |
| **Litwin Games** | The same, read as a studio. | Not looked up | Not searched. |

**My shortlist:** Scarboro Beach (the closest match to how Temperance Lanes was named: a real, gone Toronto place where people played, and both main domains look free), Garrison Creek (the quietest; needs "Games" on the domain), Test Pressing (says what the hub is for; not Toronto). If none lands, the personal name is the safe default. Of the three, **★ Scarboro Beach**.

Before anything is bought: confirm at a registrar; check .games there; a trademark search if a paid launch ever happens (⚖️, as in 05).

---

## Couldn't verify
- .games availability for every name (the registry refused automated lookups).
- "No record" is an error from the registry, not a confirmed free domain.
- Trademark databases; app-store and Steam searches per name.
- The personal-name domains (deliberately not looked up).
- Whether any pitch line works on strangers: that's what round 2's "how would you describe it?" answers are for.

---

## Round 1b: studio names about Josh (17 December, 15:22)
Josh: "My studio needs something related to me not the one bowling game." The Toronto-place names above are dropped. New takes, from his work and life (main session; domains via registry RDAP, where "no record" usually means unregistered; .games not checkable):

| Take | Why | Domains | Existing |
|---|---|---|---|
| **★ Think Aloud** | The research method where someone says what they're thinking while they use a thing: how he makes games (rounds of players, notes, the next build) | thinkaloudgames.com and .ca no record; thinkaloud.ca registered 2025 | No game studio found |
| **Open Channel** | His existing practice's name, with games under it | openchannelgames.com no record | No game studio found |
| **Rainy Day Program** | From his camp counsellor years: what ran when the plan got rained out | .com registered since 2015; .ca no record | Many "Rainy Day" games |
| **Hardening Off** | Gardening: seedlings put outside a few hours at a time before planting; a soft launch | .com and .ca no record | None found |

Checked and dropped: Cold Frame (Coldframe Studios exists), Woodshed (woodshedgames.com registered; also his guitar app's name), Small Table and House Rules (the games domains are registered), Fieldwork (fieldworkgames.com registered Jan 2026). Left out on purpose: anything naming his neighbourhood or family.
