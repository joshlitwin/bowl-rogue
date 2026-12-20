#!/usr/bin/env python3
# Builds labs/first-run-quiet/index.html from labs/grown-pins/index.html (never edits grown-pins): python3 labs/first-run-quiet/build/build.py
# quiet.js (the quiet first run, the cover, Start over) and quiet.css are inserted whole; everything else is a small exact replacement.
# Plan: "Quiet first game, a shop that grows" (labs/first-run-picks/, Josh's Maybe, 19 December).
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent.parent
src = (ROOT / 'labs/grown-pins/index.html').read_text()
s = src

def rep(old, new, count=1):
    global s
    n = s.count(old)
    if n != count:
        sys.exit(f'anchor found {n} times (want {count}): {old[:80]!r}')
    s = s.replace(old, new)

# ---- own storage: advten-… is kept as advten-quiet-…
rep("k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k;", "k.indexOf('advten-quiet-')!==0?'advten-quiet-'+k.slice(7):k;")
rep("// Grown pins lab (10 December, night; docs/design/grown/): every key this page keeps is its own.",
    "// First-run lab, quiet (19 December): every key this page keeps is advten-quiet-…, so the game's saves, the friends build and the other labs are never touched.\n// Grown pins lab (10 December, night; docs/design/grown/): every key this page keeps is its own.")
s = re.sub(r'<title>[^<]*</title>', '<title>Quiet first game · Temperance Lanes</title>', s, count=1)
rep("'Temperance Lanes Grown pins lab log (labs/grown-pins/, 10 December, night; docs/design/grown/).'",
    "'Temperance Lanes first-run lab log: quiet first game, a shop that grows (labs/first-run-quiet/, 19 December). '+(typeof qOn==='function'&&qOn()?'Quiet first run: on.':'Quiet first run: off (full game).')+' Built on the Grown pins lab (labs/grown-pins/).'")

# ---- plain lines (tips, the Tutorial's first box)
rep("  advance:'Pins left standing advance and double in value.',", "  advance:'Standing pins advance and double.',")
rep("  worth:'Knock a pin down to score its value.',", "  worth:'Knock pins down: each scores its number.',")
rep("  redline:'A pin that crosses the red line takes its value off your score.',", "  redline:'If a pin crosses the red line, its number comes off your score.',")
rep("  cap:'Most pins top out at '+ADV.CAP+'. Some special pins can go higher.',", "  cap:'Pins stop growing at '+ADV.CAP+'. Some special pins go higher.',")
rep("  goal:COACHV.goal,", "  goal:'Each pin you knock down scores its number. Reach T in B frames to win.',   // first-run lab: the scoring line comes before the first throw")

# ---- the guide never starts by itself here (the quiet first run takes its place); ?tutorial=1 and ?guide=on still run it
rep("let fresh=GQ==='on'||TUT;try{fresh=fresh||TQ.get('tips')===null&&", "let fresh=GQ==='on'||TUT;try{fresh=fresh||false&&TQ.get('tips')===null&&")

# ---- Play with no save: no New run sheet the first time (House, the house ball, straight onto the lane)
rep("if(!loadRun()){newRun(lenPickOn()?6:undefined);if(lenPickOn())askRun(false);}",
    "if(!loadRun()){newRun(lenPickOn()?6:undefined);if(lenPickOn()&&!qOn())askRun(false);}")

# ---- the run: the quiet run is the fixed first run (its first boss is the plainest), and a new run after it is the full game
rep("const rs=(TUT||", "const rs=(TUT||qOn()||")
rep("function newRun(n){if(typeof n!=='number')n=undefined;", "function newRun(n){if(typeof n!=='number')n=undefined;qNewRun();")

# ---- the game's twist (a condition) waits until game 4; no prize machine after boss 1 (it comes at boss 2)
rep("function condFor(n){if(!run||n<=0||", "function condFor(n){if(!run||n<=0||qOn()&&n<3||")
rep("if(won&&BOSS&&!final)run.claw=", "if(won&&BOSS&&!final&&!(qOn()&&run.game<3))run.claw=")

# ---- lane: banner, tips
rep("if(BOSS){g.toast='boss';$('toast').innerHTML=",
    "if(!BOSS&&qOn()&&run.game<2&&!run.cond)$('toast').innerHTML=`<strong class=\"nm\">${kindName(run.game)}</strong><b>reach ${run.target}</b>`;   /* quiet run: no champions line before the bosses row is up */\n  if(BOSS){g.toast='boss';$('toast').innerHTML=")
rep("function tipsGame(){if(TIPS.off||TIPHOLD)return;", "function tipsGame(){if(TIPS.off||TIPHOLD||QCOVER)return;")
rep("const k=lvlBoss(run.game);if(moment('boss:'+k", "const k=lvlBoss(run.game);if(!(qOn()&&run.game<2)&&moment('boss:'+k")
rep("moment('controls',{dur:0,line:TIPW.controls,", "moment('controls',{dur:0,line:qCtl(false),")
rep("tick(){const l=g.ready?TIPW.needle:TIPW.controls;", "tick(){const l=qCtl(g.ready);")
rep("if(r&&r.strike&&moment('strike'", "if(r&&r.strike&&!tipSeen('worth')&&moment('worth',{slow:2,dur:0,aim:1,line:TIPW.worth}))return;   // first-run lab: what a pin scores comes before any strike line\n  if(r&&r.strike&&moment('strike'")
rep("g.ready=true;g.phase=Math.random();setBtn();", "g.ready=true;g.phase=Math.random();setBtn();qReady();")
# the tip line is placed clear of the magnifier every time either moves (qTipPlace); a magnifier the quiet run hides doesn't count
rep("zr=z&&!z.hidden?z.getBoundingClientRect():null", "zr=z&&!z.hidden&&getComputedStyle(z).visibility!=='hidden'?z.getBoundingClientRect():null")

# ---- the boss card's second line: a plain one where a boss has it
rep("${BOSSUI[k].hard?` <i class=\"hard\">Hard on ${BOSSUI[k].hard}.</i>`:''}", "${BOSSUI[k].plain?` <i class=\"hard\">${BOSSUI[k].plain}</i>`:BOSSUI[k].hard?` <i class=\"hard\">Hard on ${BOSSUI[k].hard}.</i>`:''}")
# ---- win card
rep("show=p.left>0&&!tipSeen('earlyend');","show=p.left>0&&!tipSeen('earlyend')&&!(qOn()&&run.game===0);")   # game 1's card has its own line; the early-finish note waits for a later card
rep("winRecap(false);egPlayWin();saveRun('win');}", "qWin();winRecap(false);egPlayWin();saveRun('win');}")

# ---- shop: 2 pins, then 3 and Reroll, then the full counter and the case after boss 1; no shop tips in the quiet run
rep("shuffle(out,rng);run.pinOffers=out.map(mk);", "shuffle(out,rng);qShelf(out);run.pinOffers=out.map(mk);")
rep("rb.hidden=!!gt&&!gt.reroll;", "rb.hidden=!!gt&&!gt.reroll||qOn()&&run.game===0;")
rep("gear:!!run.gearOffer||!gt||gt.gear.length>0,balls:", "gear:!(qOn()&&run.game<2)&&(!!run.gearOffer||!gt||gt.gear.length>0),balls:")
rep("  rollPins();}", "  if(qOn()&&run.game<2){run.gearOffer=null;run.gearOffer2=null;}\n  rollPins();}")
rep("function tipsShop(){if(TIPS.off||", "function tipsShop(){if(TIPS.off||qOn()||")
rep("${brkO(o)?' · '+(o.brk||o.brkF):''}</span></div>`;",
    "${brkO(o)?' · '+(o.brk||o.brkF):''}</span></div>`;\n    if(qOn()&&run.game<2&&QSHELF[o.t])c+=`<div class=\"ncol qsl\" style=\"left:${cx-l.PC/2+1}px;top:${l.tagY+21}px;width:${l.PC-2}px\">${QSHELF[o.t]}</div>`;   // quiet run: what the pin does, in a few words, under its name")

# ---- the quiet run itself, before the boot
rep("guideLoad();\n(function guideLoop()", (HERE / 'quiet.js').read_text() + "\nguideLoad();\n(function guideLoop()")
rep("</head>", (HERE / 'quiet.css').read_text() + "\n</head>")

out = ROOT / 'labs/first-run-quiet/index.html'
out.write_text(s)
print('built', out, len(s), 'bytes')
