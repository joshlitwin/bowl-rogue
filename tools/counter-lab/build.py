#!/usr/bin/env python3
"""Builds labs/counter-pin/index.html from the game file: the Counter pin boss (Josh, 26 December, 18:09: "Bot test and lab"), as edits on top of the game, with the lab's own saves.
Every edit must match the game's text exactly once, so a change to the game that breaks one is caught here. The bot test is tools/backlog-tests/. The crest, the team name and the
boss card's picture are stand-ins. usage: python3 tools/counter-lab/build.py"""
import os,re
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';rd=lambda f:open(f,encoding='utf8').read()
s=rd(R+'/labs/first-run-guide/index.html')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
def before(a,b):r(a,b+a)
# ---- the rule
before("  bare:{name:'Bare rack'","  counter:{name:'Counter pin',counter:.5,kills:'line'},   // a ball scores half unless the marked pin has fallen\n")
before("  bare:{rule:'Knocked-down","  counter:{rule:()=>CMRULE[typeof run!=='undefined'&&run&&run.cmode||'each'],hard:'balls that miss one pin'},\n")
before("const BOSSUI={","""// the Counter pin boss: g.cmk is the marked pin (a rack item, so it stays marked when it advances or comes back), g.cmw the frames until the next mark
const CMRULE={each:'Every frame one pin is marked. If your ball leaves it standing, that ball scores half.',again:'Your balls score half until the marked pin falls. Two frames later, another pin is marked.',once:'Your balls score half until the marked pin falls. After that the game is a normal one.'};
function cmPick(P){const a=P.filter(p=>!p.down&&!p.broke&&run.rack.includes(p.item));g.cmk=a.length?a[Math.floor(rng()*a.length)].item:null;}
function cmAfter(fell,P){if(!BOSS||!BOSS.counter)return;const m=run.cmode||'each';if(m==='each')return cmPick(P);if(g.cmk&&fell.some(p=>p.item===g.cmk)){g.cmk=null;g.cmw=2;}else if(!g.cmk&&m==='again'&&--g.cmw<=0)cmPick(P);}
// over its number, or just over its head while it is worth 1 and has none: any higher and it points at the pin behind
function cmDraw(cm,p,X,Y){const lane=cm.id==='lane',b=still?0:Math.floor(lastT/320)%2,y=Y-(lane?33:28)+((p.show===undefined?p.v:p.show)>1?0:lane?8:7)-b;for(let i=-1;i<5;i++)px(c,X-5+Math.max(0,i),y+i,11-2*Math.max(0,i),1,'#1a1030');px(c,X,y+5,1,1,'#1a1030');for(let i=0;i<4;i++)px(c,X-3+i,y+i,7-2*i,1,'#6ff0ff');}
""")
before("  if(BOSS&&BOSS.fine&&!fell.length&&!gutPaid)","  if(BOSS&&BOSS.counter&&g&&g.cmk&&pts>0&&!fell.some(p=>p.item===g.cmk)){const cut=Math.floor(pts*BOSS.counter);pts-=cut;if(cut)notes.push('Counter pin −'+cut);}\n")
r("  climbSet();redPick(g.pins);\n","  climbSet();redPick(g.pins);if(BOSS&&BOSS.counter)cmPick(g.pins);\n")
r("  redPick(st.pins);g.frame+=","  redPick(st.pins);cmAfter(fell,st.pins);g.frame+=")
r("g:{k3:g.k3||undefined,","g:{cm:g.cmk?run.rack.indexOf(g.cmk):undefined,cmw:g.cmw||undefined,k3:g.k3||undefined,")
r("Object.assign(g,{pw:q.pw||0,","Object.assign(g,{cmk:q.cm>=0?run.rack[q.cm]:null,cmw:q.cmw||0,pw:q.pw||0,")
# ---- how it looks: a ring at its foot and an arrow over its number
r("  let lift=0;{const PS=!p.down&&!p.broke&&pinPose(p);","  const cmk=!!g.cmk&&p.item===g.cmk&&!p.down&&!p.broke;if(cmk){const rx=cm.id==='lane'?9:8,ry=cm.id==='lane'?4:8;ringPx(c,X,Y+1,rx+1,ry+1,'#1a1030');ringPx(c,X,Y+1,rx,ry,'#6ff0ff');}\n  let lift=0;{const PS=!p.down&&!p.broke&&pinPose(p);")
r("  pinLabel(cm,p,X,Y-lift-(p.red?4:0),Y);}","  pinLabel(cm,p,X,Y-lift-(p.red?4:0),Y);if(cmk)cmDraw(cm,p,X,Y-lift-(p.red?4:0));}")
before("Object.assign(TEAM,{god:","CR_SMALL.counter=['...KKK...','..KWWWK..','..KWWWK..','..KKKKK..','.KKWWWKK.','KWKWWWKWK','KWKWWWKWK','.KKWWWKK.','...KKK...'];TEAM.counter='The Magpies';\n")
r("  rival:{T:3,still:1},god:","  counter:{T:3.6,still:.2},rival:{T:3,still:1},god:")
before("  else if(k==='quota'){","""  else if(k==='counter'){   // the first ball takes three pins and misses the marked one; the second takes the marked one too
    const spots=[[-3,0],[-1,0],[1,0],[3,0],[-2,1],[0,1],[2,1],[-1,2],[1,2],[0,3]],d1={'3,0':.75,'2,1':.65,'1,2':.55},d2={'-1,2':2.3,'-2,1':2.4,'-3,0':2.5};
    for(const [c,r] of spots){const x=CX(c),y=RY(r),id=c+','+r,d=t<1.7?d1[id]:d2[id];if(d!==undefined&&t>=d){fellAt(x-2,y-2,c<0);continue;}if(id==='-2,1'){ring(x,y-1,5,'#6ff0ff');R(x-2,y-14,5,1,'#6ff0ff');R(x-1,y-13,3,1,'#6ff0ff');R(x,y-12,1,1,'#6ff0ff');}pinAt(x,y,1);}
    if(t<1.2)ballAt(lerp(C+5,CX(3)-2,seg(.1,1.1)),lerp(H+5,-6,seg(.1,1.1)));if(t>1.8&&t<3)ballAt(lerp(C-2,CX(-3)+2,seg(1.9,2.9)),lerp(H+5,-6,seg(1.9,2.9)));}
""")
# ---- the lab: its own saves, no first run, a sheet to start from
r("k.indexOf('advten-')===0&&k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k","k.indexOf('advten-')===0&&k.indexOf('advten-cp-')!==0?'advten-cp-'+k.slice(7):k")
s=re.sub(r'<title>[^<]*</title>','<title>Counter pin boss · Temperance Lanes</title>',s,count=1)
i=s.index('<head>')+6;s=s[:i]+"""<script>/* the lab: no guide, no tips, the whole shop open */(function(){var q=new URLSearchParams(location.search);['fr','guide','progress','tips'].forEach(function(k){if(!q.has(k))q.set(k,'off');});try{history.replaceState(null,'',location.pathname+'?'+q+location.hash);}catch(e){}})();</script>"""+s[i:]
i=s.index('<div class="sheet" id="champ"');s=s[:i]+rd(H+'/lab.html').rstrip('\n')+'\n'+s[i:]
r("function askRun(back){if(!lenPickOn())return newRun();","function askRun(back){if(!lenPickOn())return newRun();if(typeof labOpen!=='function'){addEventListener('load',()=>labOpen());return;}return labOpen();")
r("if(q==='off'||(!auto&&q!=='on'))return{on:false","if(true)return{on:false")
i=s.rindex('<script id="arrivals">');s=s[:i]+'<script>\n'+rd(H+'/lab.js').rstrip('\n')+'\n</script>\n'+s[i:]
r('!!run&&!run.night&&!run.first&&!BOSS','false&&!!run&&!run.night&&!run.first&&!BOSS')
os.makedirs(R+'/labs/counter-pin',exist_ok=True);open(R+'/labs/counter-pin/index.html','w',encoding='utf8').write(s);print('labs/counter-pin/index.html',len(s)//1024,'KB')
