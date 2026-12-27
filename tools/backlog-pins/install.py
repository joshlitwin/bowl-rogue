#!/usr/bin/env python3
"""Put the backlog pieces into the game (27 December): Picket fence, Captain, Banner, Last call and Overkill are on; Leadoff and Early bird are in the file but never offered (gone:1)
until Josh picks their animations. Run once, on the game as it was before; it stops if the pieces are already there. After it the game file is the source: rules.py, fx.js and build.py are history."""
import os,re
H=os.path.dirname(os.path.abspath(__file__));F=H+'/../../labs/first-run-guide/index.html'
import sys;sys.path.insert(0,H)
from rules import apply,look
s=open(F,encoding='utf8').read();assert 'nbCapt' not in s,'already in the game';s=look(apply(s))
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
for k,o in dict(captain=2,picket=3,banner=5,lastcall=6).items():r("  %s:{fam:1,"%k,"  %s:{open:%d,fam:1,"%(k,o))
for k in ('leadoff','early'):r("  %s:{fam:1,"%k,"  %s:{gone:1,fam:1,"%k)   # waiting for his animation pick: give it open:3 or 4 in place of gone:1
r("  overkill:{name:","  overkill:{open:4,name:")
r("// the backlog pieces' numbers, by level (the bot changes these; tools/backlog-pins/)","// ---------- the backlog pieces of 27 December (Josh's picks; docs/design/backlog-pins/). Leadoff and Early bird wait for his animation pick: gone:1 until then. Numbers by level, in one place ----------")
# out of the league until the friends release has them, and out of a new player's first run
r("const heldBack=k=>NEW24.has(k)&&","// The same for the pieces of 27 December: TN_27FROM is the first night after the friends release that has them\nconst NEW27=new Set(['picket','captain','leadoff','early','banner','lastcall']),TN_27FROM='';\nconst heldBack=k=>NEW27.has(k)?typeof run!=='undefined'&&!!run&&(run.night?!(TN_27FROM&&run.night>=TN_27FROM):typeof frRun1==='function'&&frRun1()):NEW24.has(k)&&")
# open:n on a gear piece, as on a pin
r("return OPENP={pin:P,gear:split(Object.keys(GEAR).filter(k=>!GEAR[k].gone),6)};}","const E=split(Object.keys(GEAR).filter(k=>!GEAR[k].gone&&!GEAR[k].open),6);for(const k of Object.keys(GEAR))if(GEAR[k].open&&!GEAR[k].gone)E[GEAR[k].open-1].push(k);\n  return OPENP={pin:P,gear:E};}")
r("const DEMOS=new Set('anchor arrow","const DEMOS=new Set('banner captain lastcall picket anchor arrow")
open(F,'w',encoding='utf8').write(s);print('in the game')
