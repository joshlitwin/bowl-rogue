# Pin and power refresh: shortlist (4 December)

Merged from the research round (`research.md`) and three ideation agents (`ideas-standalone.md`, `ideas-combos.md`, `ideas-powers.md`). Nothing here is built or bot-tested; numbers are starting points for a lab.

One warning before the list: almost every agent reached for **+1× pins**. If all of them go in, multipliers stop being special and the ×6 ceiling makes most of them redundant late in a run. Pick a few.

## The five weak pins

| Pin | Recommended | Rule as shown | Why | Alternative |
|---|---|---|---|---|
| Pegged pin | **Bumper pin** (both pin agents' pick) | Only the ball knocks it down. Each pin that bounces off it: +1×, up to +2×. | The only multiplier paid while a pin stands. The sim already detects the bounce (`clank`). | Ball-only payout: "Only the ball knocks it down; then it scores triple." |
| Huddle | **Huddle hub** (both agents) | Pins come back around it. Falls: +1× per neighbour down with it, up to +2×. (L2 +3×, L3 +4×) | Builds its own target, then pays for hitting it. A common route to × that isn't Pennant. | Simpler: "Falls with 3 pins next to it: +1×." |
| Sleeper | **Waking Sleeper** | When it falls: +1× per ball it stood, up to +3×. Gutter balls don't count. | Pays for the core choice (let it stand, then cash it). The gutter clause keeps it out of the loop. | Strike Sleeper: "Only the ball knocks it down. Strikes don't need it." (keeps the strike identity) |
| Mirror | **Value mirror** | After each ball, it matches the best pin next to it, if that's more. | Works from ball 1, readable (two equal numbers), doesn't feed Lantern. | Full copy (rare, $9): "A copy of your 1 pin: its type and powers." Wild, Blueprint-style. |
| Gutter pin | **Gutter harvest** | Gutter ball: it falls, and the pins next to it score their full value. | Turns the gutter ball into a deliberate cash-in instead of free growth. Pays once per placement. | Cash-out: neighbours score and fall (weaker, more anti-loop). |

## The run 20 loop
**Fuse only after a hit**: "Crosses the red line after a hit: costs nothing, and standing pins double." One condition in `advance`. Keeps Fuse + Pennant + Burner as a build but takes away the free input (two gutter balls). Pennant untouched.

## Powers (raise the floor; trim Lantern a little)
| Power | Change | Rule as shown |
|---|---|---|
| Shield | paid save | Stands through one hit, and scores its value anyway. |
| Tap → **Untouched** | everyday × for hitting around it | Left standing while 5 or more fall: that ball +1×. |
| Rent | pays for standing | While it stands, each ball that knocks pins down: +half its value. (two Rent pins a ball) |
| Bomb | blast pays | When it falls, its neighbours fall too and score twice. |
| Head start | bigger start | Starts each game and returns worth 4 (8, 16). $5. |
| Quick growth | higher cap | Grows ×3 a ball, up to 64. |
| Slow | waiting pays | Advances every 2nd ball; grows ×3 on balls it waits. |
| Lantern | small trim | A pin lit by several Lanterns still grows one step faster. $6. |
| Spark | readability only | A lit band while armed. |

New powers, second wave: **Full grown** (falls worth 32 or more: +1×), **Pull back** (falls: standing pins next to it go back a row), **Whole row** (its next-to rules reach its whole row).

## New pins worth a slot
- **Target pin** (common, $5): Hit it first with the ball: that ball +1×. Aim, every ball, never on a gutter.
- **Feeder pin** (uncommon, $6): When it falls, standing pins next to it double. Growth on a hit.
- **Trophy rework** (uncommon, $6): Falls: +1× for every 4 strikes this run, up to +5×. A skill-fed Pennant.
- **Grudge rework** (uncommon, $6): Falls: +1× per pin that crossed the red line this game, up to +4×.
- Held back: Landslide (+1× with 5 others down), Fading (×2, six uses), Savings (money for standing), Collection (rare, × per kind), Open roof (gear: lifts the ×6 ceiling to ×10).

## Recommended first lab (one page, each change switchable, Results log with Copy)
Pins: Bumper, Huddle hub, Waking Sleeper, Value mirror, Gutter harvest, Fuse only after a hit.
Powers: Shield paid save, Untouched, Rent half value, Bomb scores twice, Head start 4/8/16, Quick to 64.
Then a bot check of each power against the target table in `ideas-powers.md` (aim: every power +30 to +50 a copy, Lantern and Spark about +70).

## Josh's picks (4 December, 19:01)
Pegged pin: Bumper pin. Huddle: Huddle hub. Sleeper: Waking Sleeper. Mirror: Value mirror. Gutter pin: Gutter harvest. Fuse: only after a hit. Weak powers: Shield paid save, Tap becomes Untouched, Rent half its value, Bomb blast scores twice. Power numbers: Head start 4/8/16, Quick growth to 64. New powers: Pull back. New pins: Target (common $5), Landslide (uncommon $5), Fading (common $4), Savings (common $4), Trophy rework. Open roof: try it (rare gear $10).

Josh's principle: like Balatro, early in a run certain pins and powers make sense, and as the run goes on the strategy has to change. Balatro rewards raising the base early, then +mult, then ×mult jokers later.

### How the picks map onto that (proposal)
- **Base, early** (raise what pins are worth): Head start 4/8/16, Quick growth to 64, Rent half value, Lantern, Savings pin, Fading pin, Twin, Veteran, Runner.
- **+×, mid** (add to the ball's ×): Target, Landslide, Huddle hub, Bumper, Waking Sleeper, Untouched, Spark, Crown, level-3 Echo/Ringer/Gutter.
- **××, late** (multiply the ball's whole ×): today nothing does; every multiplier adds. Candidates: Pennant, Trophy rework, Burner, with Open roof lifting the ×6 ceiling. Open question to Josh before building.

**Josh's answer (4 December, 19:13): no third layer for now.** Build the picks above as they are; every multiplier keeps adding. "I was already scoring pretty well above the benchmarks in some of my runs." Revisit the ×× layer only if runs show the need.

### Build notes for the next session (where each rule lives in `labs/advancing-ten-pin/index.html`)
- Bumper (key stays `peg` for saves): the bounce is already detected in the sim (`clank`, `simEv(s,'clank',q)`, ~line 1122, drawing only today); count distinct pins per ball and pay in `scoreAdv`.
- Waking Sleeper: drop the old strike rule in `scoreAdv` (`left[0].item.t==='sleeper'`, two places); count balls stood that knocked pins down (sibling of `p.b` in `advance`'s `ex`).
- Huddle hub: `famReach` for neighbours down with it; L2/L3 caps +3×/+4×.
- Value mirror: remove the power copy in `famP` and `mirrorLine`; after `advance`, raise a Mirror to its best neighbour's value.
- Gutter harvest: the gutter branch at the top of `scoreAdv` (TUNE.gutterX → full value); move the Gutter pin itself into `fell` in `resolve` before `advance` so it returns at the back.
- Fuse: in `advance`, the doubling only when `fell.length>0`; crossing stays free.
- Shield paid save: the shield block in the fall check (~line 1884, `p.shield--`) marks the pin; `scoreAdv` adds its value.
- Bomb scores twice: blasted pins carry `q.blast=1` (~line 1890); add their value again in `scoreAdv`.
- Untouched (key stays `tap`): `oddScore`'s tap line; 5/4/3 or more fall, at most two a ball.
- Rent: the Rent block in `scoreAdv` (half the pin's value per copy step; two Rent pins a ball).
- Head start: `startV` (2**(n+1)), price $5. Quick growth: `famCap` gives 64 to a pin with Quick.
- New: Pull back power (in `advance`), Target pin (`by==='ball'&&ord===1`), Landslide, Fading (item.xp, keep `saveRun` in step), Savings (cash like Fare, own $2 a game), Trophy rework (+1× per 4 strikes, up to +5×, uncommon $6), Open roof gear (the `Math.min(6,…)` in `scoreAdv` → 10).
- Each new pin needs a material in `POWN`; each new power and gear needs art and a place on `TRACK`/`STARTER` (`npm run progress-test`); update `LVTXT`, the Single count boss's paid list, `saveRun`/`loadRun`, tests and the bots.

**Built (4 December, evening):** all of the above is in the game and merged; see `built.md` for what changed from the notes (Rent's +4 floor), the bot values and what is open.
