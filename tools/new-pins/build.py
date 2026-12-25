#!/usr/bin/env python3
"""Builds labs/new-pins/index.html from the game file: only what is still in the lab, as edits on top of the game. Since 24 December eight pins and three bosses
of this lab are in the game itself; Sleeper, Messenger, Pledge, Handicap and the Rotten pins boss stay here, with the lab's own saves, set-up sheet and shops.
Every edit must match the game's text exactly once, so a change to the game that breaks one is caught here. When Josh ships one, its RULES edits go into the game file.
usage: python3 tools/new-pins/art.py && python3 tools/new-pins/build.py"""
import json,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')
GAME=R+'/labs/first-run-guide/index.html'
OUT=R+'/labs/new-pins/index.html'
s=open(GAME,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
def after(a,b):r(a,a+b)
def before(a,b):r(a,b+a)
# ================= RULES: the pins =================
before("const PINS={\n","""Object.assign(NP,{pledge:[0,4,5,6],handi:[0,.2,.25,.3],handiCap:16,actCap:[0,20,35,50]});
const NPK=['snooze','pledge','handicap','action'];   // still in the lab
// Sleeper (Josh, 23 December, 23:27): it sleeps every second frame it stands, awake when it comes out. Hit asleep it scores nothing and wins nothing
NP.snoozeCap=[0,64,96,128];const asleep=p=>!!p&&!!p.item&&!p.zz&&isT(p.item,'snooze')&&(p.b||0)%2===1,zzz=p=>{if(p.down&&asleep(p)){p.zz=1;p.v=0;}};
// which look it wears: as it advances it keeps the last frame's look for a third of a second, then changes with a hop, so the change is seen
const snz=p=>{const a=!!p&&(asleep(p)||!!p.zz);if(!p||p.dz===undefined||p.down||a===p.dz)return a;if(p.dzt===undefined)p.dzt=lastT;return lastT-p.dzt<330?p.dz:a;},snzHop=p=>{const u=p.dzt===undefined||still||p.down?1:(lastT-p.dzt-330)/260;return u>0&&u<1?Math.round(4*Math.sin(u*Math.PI)):0;};
const ownLv=k=>typeof run!=='undefined'&&run&&run.rack?Math.max(0,...run.rack.filter(it=>isT(it,k)).map(it=>lvOf(it,k))):0;   // the best level of a kind on the rack, 0 with none
const notRot=p=>!(p.item&&p.item.rot);   // a black pin (the Rotten pins boss) is never one of yours
""")
before("  // the twelve rares (ported from the game","""  snooze:{fam:1,tier:'u',name:'Sleeper pin',cost:6,text:(l=1)=>`Grows ×4 a frame, up to ${NP.snoozeCap[l]}. It’s awake one frame and asleep the next. Knocked down asleep, it scores nothing.`},
  pledge:{fam:1,tier:'r',name:'Pledge pin',cost:8,text:(l=1)=>`Each shop you leave without buying a pin or gear makes it grow one step faster and raises its limit by 16, for up to ${['','four','five','six'][l]} shops. Buying a pin or gear takes all of that away.`},
  handicap:{fam:1,tier:'r',name:'Handicap pin',cost:8,text:(l=1)=>`You start each game with ${Math.round(NP.handi[l]*100)}% of the target already scored. None of your pins can be worth more than ${NP.handiCap}.`},
  action:{fam:1,tier:'r',name:'Messenger pin',cost:8,text:(l=1)=>`While it stands, pins knocked down by anything but the ball score twice, for up to ${NP.actCap[l]} extra a ball.`},
""")
r("for(const k of fresh?['tk','hld','leg','rg','xp']:['xp','fu','tk','hld','leg','rg'])","for(const k of fresh?['tk','hld','leg','pl','rg','xp']:['xp','fu','tk','hld','leg','pl','rg'])")
r("return it.t2?Math.max(g1(it.t),g1(it.t2)):g1(it.t);}","return (it.t2?Math.max(g1(it.t),g1(it.t2)):g1(it.t))+(isT(it,'pledge')?it.pl||0:0);}")
before("const LVGROW=","PT.snooze={gx:4,cap:64};\n")
before("  if(neverAdv(p,ctx))c=ADV.CAP;","  if(isT(p.item,'snooze'))c=Math.max(c,NP.snoozeCap[lvOf(p.item,'snooze')]);\n  if(isT(p.item,'pledge'))c=Math.max(c,ADV.CAP+16*(p.item.pl||0));\n")
r("const fl=fell.filter(q=>!q.gfall&&spotNear(P,q))","const fl=fell.filter(q=>!q.gfall&&notRot(q)&&spotNear(P,q))")
r("all.filter(q=>q!==C&&!isT(q.item,'caddie'))","all.filter(q=>q!==C&&notRot(q)&&!isT(q.item,'caddie'))")
before("  return{pins:kept.concat(fresh),kept,fresh,broke,swept,","  if(ownLv('handicap'))for(const p of kept.concat(fresh))if(notRot(p))p.v=Math.min(NP.handiCap,p.v);\n")
r("n:Math.min(SHIELDCAP[Math.max(1,lvOf(p.item,'shield'))],p.v*TUNE.shieldX)})));if(b){","n:asleep(p)?0:Math.min(SHIELDCAP[Math.max(1,lvOf(p.item,'shield'))],p.v*TUNE.shieldX)})));if(b&&b.n){")
r("function scoreAdv(fell,left,gear,ctx){gear=gear||{};ctx=ctx||{};","function scoreAdv(fell,left,gear,ctx){gear=gear||{};ctx=ctx||{};fell.forEach(zzz);const ROT=fell.filter(p=>!notRot(p)&&!p.gfall);if(BOSS&&BOSS.rotten){fell=fell.filter(notRot);left=left.filter(notRot);}   /* black pins count for nothing but their cost: a strike is all of yours down */\n  ")
r("L=real.filter(p=>p.v<m);","L=real.filter(p=>p.v<m&&!p.zz);")
r("'House minimum','house');}\n","""'House minimum','house');
    pay(bestOf(left.filter(p=>isT(p.item,'action')).map(q=>{const L=real.filter(p=>p.by!=='ball');return{src:q,pins:L,n:Math.min(NP.actCap[lvOf(q.item,'action')],L.reduce((a,p)=>a+p.v,0))};})),'Messenger','action');}
""")
before("  return{pts,m:1,score:pts+flat,strike,cleared:strike,","  if(ROT.length){const n=ROT.reduce((a,p)=>a+p.v,0)*(NP.rotX||1);flat-=n;notes.push('Rotten pin −'+n);}\n")
r("'House minimum':'house'};","'House minimum':'house','Messenger':'action'};")
r("House minimum|Doubles: .+?)","House minimum|Messenger|Doubles: .+?)")
r("'House minimum':'house','Spare change':'spare',","'House minimum':'house',Messenger:'action','Spare change':'spare',")
r("function tick(s){stepSim(s,1/240);","function tick(s){stepSim(s,1/240);for(const p of s.pins)if(p.down&&!p.zz)zzz(p);")
r("U=s.pins.filter(p=>!p.down&&!p.gone)","U=s.pins.filter(p=>!p.down&&!p.gone&&notRot(p))")
r("O=P.filter(p=>!p.broke&&!p.down&&!isT(p.item,'red')","O=P.filter(p=>!p.broke&&!p.down&&notRot(p)&&!isT(p.item,'red')")
r("PINS[k].tier==='r'&&pinSold(k)&&pinOpen(k)&&!heldBack(k)&&","PINS[k].tier==='r'&&pinSold(k)&&pinOpen(k)&&!heldBack(k)&&k!=='handicap'&&")
after("  if(arcs)arc(0);\n","  if(snz(p)&&!p.down&&!p.broke&&cm.id==='lane'){const zx=X+4,zy=Y-lift-15-(still?0:Math.floor(lastT/700)%2);px(c,zx-1,zy-1,5,5,'#1a1c48');px(c,zx,zy,3,1,'#dfe6ff');px(c,zx+1,zy+1,1,1,'#dfe6ff');px(c,zx,zy+2,3,1,'#dfe6ff');}   // asleep: one Z by its head, clear of its neighbours\n")
r("const K=pinKey(o,fxWas(p)||p.kind,p.item);","const K=pinKey(o,fxWas(p)?fxWas(p):isT(p.item,'snooze')&&snz(p)?String(p.kind).replace('snooze','dozing'):p.kind,p.item);if(isT(p.item,'snooze')&&!p.down)Y-=snzHop(p);")
r("tn=fxTint(p);if(tn)px(c,X-Math.floor(w/2)-2","tn=fxTint(p),zz=!tn&&isT(p.item,'snooze')&&snz(p);if(tn)px(c,X-Math.floor(w/2)-2")
r("w+2,7,tn||'rgba(20,10,6,.72)');txt(c,s,X-Math.floor(w/2),ty,tn?FXE:col);}","w+2,7,tn||(zz?'#1a1c48':'rgba(20,10,6,.72)'));txt(c,s,X-Math.floor(w/2),ty,tn?FXE:zz?'#a9b8ff':col);}")
r("const tn=fxTint(p);q.fillStyle=tn||'rgba(20,10,6,.88)'","const tn=fxTint(p),zz=!tn&&isT(it,'snooze')&&snz(p);q.fillStyle=tn||(zz?'#1a1c48':'rgba(20,10,6,.88)')")
r("q.fillStyle=tn?FXE:(p.k===LK()","q.fillStyle=tn?FXE:zz?'#a9b8ff':(p.k===LK()")
r("function kindOf(it,slot){","let DOZE=false;\nfunction kindOf(it,slot){if(DOZE&&it&&isT(it,'snooze')){DOZE=false;const k=kindOf(it,slot).replace('snooze','dozing');DOZE=true;return k;}")
r("let ht=itemInfo(q.item,30,`<small>worth ${q.v}</small>`);","DOZE=asleep(q);let ht;try{ht=itemInfo(q.item,30,`<small>worth ${q.v}</small>`);}finally{DOZE=false;}")
before("  if(run.gear.wedges&&ptOf(q).step!==0&&g.frame<ballsLeftMax()-1)","  if(isT(q.item,'snooze')){const i=ht.lastIndexOf('</div>');ht=ht.slice(0,i)+`<p class=\"now\">${asleep(q)?'Asleep now. Awake next frame.':'Awake now. Asleep next frame.'}</p>`+ht.slice(i);}\n")
r("p.y0=o?o.y:p.y-ADV.STEP;if(o&&p.caddied)","p.y0=o?o.y:p.y-ADV.STEP;if(o&&isT(p.item,'snooze'))p.dz=asleep(o);if(o&&p.caddied)")
r("It scores ${it.rg} more now.`:'';","It scores ${it.rg} more now.`:k==='pledge'?`<br>${it.pl?it.pl+(it.pl>1?' shops':' shop')+' so far. It grows ×'+(2+it.pl)+', up to '+(32+16*it.pl)+'.':'No shops yet.'}`:'';")
r("function total(){let t=0;","function total(){let t=g&&g.head||0;")
r("run.bought=false;topBar();tipsShopVisit();rollOffers();","run.bought=false;run.npBuy=false;topBar();tipsShopVisit();rollOffers();")
r("shopSnap();run.cash-=o.cost;o.bought=true;run.bought=true;pstat(pkey('pin',o.t),'b');","shopSnap();run.cash-=o.cost;o.bought=true;run.bought=true;if(!o.prize)run.npBuy=true;pstat(pkey('pin',o.t),'b');")
r("run.bought=true;pstat(pkey('gear',o.t),'b');","run.bought=true;run.npBuy=true;pstat(pkey('gear',o.t),'b');")
before("  if(!run.bought)run.seen.push('bought nothing');","  for(const it of run.rack)if(isT(it,'pledge'))it.pl=run.npBuy?0:Math.min(NP.pledge[lvOf(it,'pledge')],(it.pl||0)+1);   // Pledge counts the shops left without a pin or gear bought\n")
before("  climbSet();redPick(g.pins);\n","""  if(BOSS&&BOSS.rotten)g.pins=g.pins.concat(refill(g.pins,Array.from({length:BOSS.rotten},()=>({t:'plain',rot:1,lv:1,pw:[]}))));
  {const h=ownLv('handicap');if(h){g.head=Math.round(run.target*NP.handi[h]);for(const p of g.pins)if(notRot(p))p.v=Math.min(NP.handiCap,p.v);}}
""")
# ================= RULES: the Rotten pins boss =================
before("  oneway:{name:'One way'","  rotten:{name:'Rotten pins',rotten:3,kills:'spread'},        // black pins among yours: knocking one down costs its value, crossing is free\n")
r("if(ptOf(p).freeBreak||isT(p.item,'fuse')","if(!notRot(p)||ptOf(p).freeBreak||isT(p.item,'fuse')")
r("isT(it,'plain')?'p5':it.t2","it&&it.rot?'rot':isT(it,'plain')?'p5':it.t2")
r("nPins:fell.filter(p=>!p.gfall).length,pinSum:fell.filter(p=>!p.gfall).reduce","nPins:fell.filter(p=>!p.gfall&&notRot(p)).length,pinSum:fell.filter(p=>!p.gfall&&notRot(p)).reduce")
r("g.live=(g.live||0)+p.v;g.pops.push({x:p.x,y:p.y,v:p.v,t:0,","const rot=!notRot(p);g.live=(g.live||0)+(rot?-p.v:p.v);g.pops.push({x:p.x,y:p.y,v:p.v,neg:rot||undefined,t:0,")
before("  oneway:{rule:","""  rotten:{rule:'Three black pins stand among yours and grow like yours. Knocking one down costs you its value. They cross the red line for free.',hard:'wide hits'},
""")
r("for(const k of ['rival','oneway','climb'])CR_SMALL[k]","for(const k of ['rival','rotten','oneway','climb'])CR_SMALL[k]")
r("Object.assign(TEAM,{rival:'The Bulls',","Object.assign(TEAM,{rival:'The Bulls',rotten:'The Skunks',")
r("oneway:{T:3,still:1},","rotten:{T:3,still:1},oneway:{T:3,still:1},")
r("run.rack.includes(p.item)||p.item&&p.item.duck&&!p.down)","run.rack.includes(p.item)||p.item&&(p.item.duck||p.item.rot)&&!p.down)")
r("i:p.item&&p.item.duck?-1:run.rack.indexOf(p.item),red:p.red?1:undefined,duck:","i:p.item&&(p.item.duck||p.item.rot)?-1:run.rack.indexOf(p.item),red:p.red?1:undefined,rot:p.item&&p.item.rot?1:undefined,duck:")
r("q.pins.filter(o=>o.duck||run.rack[o.i]).map(o=>{const p=mkPin(o.c,o.k,o.v,o.duck?","q.pins.filter(o=>o.duck||o.rot||run.rack[o.i]).map(o=>{const p=mkPin(o.c,o.k,o.v,o.rot?{t:'plain',rot:1,lv:1,pw:[]}:o.duck?")
# ================= the art (tools/new-pins/art.py) =================
A=json.load(open(R+'/tools/new-pins/art.json'))
LP=['snooze','dozing','pledge','handicap','action','rot'];LB=['rotten'];pick=lambda d,K:json.dumps({k:d[k] for k in K},separators=(',',':'))
r('<script>window.PINART={','<script>window.PINART={'+pick(A['pins'],LP)[1:-1]+',')
r('<script>window.BOSSART={','<script>window.BOSSART={'+pick(A['bossart'],LB)[1:-1]+',')
r("window.PVART={PLG,PLB,plCanvas};","window.PVART={PLG,PLB,plCanvas};")
r("// bosses: the crest (36 css px), the small icon (18) and the dimmed wall icons","Object.assign(PLB,"+pick(A['crests'],LB)+");\n// bosses: the crest (36 css px), the small icon (18) and the dimmed wall icons")
r("Object.assign(PAL,{peg:PAL.wall,","Object.assign(PAL,"+pick(A['pal'],LP)+");Object.assign(PAL,{peg:PAL.wall,")
r("new Set('anchor","new Set('snooze action anchor")
# ================= LAB: its own saves, everything open, the set-up sheet, new pins in every shop =================
r("k.indexOf('advten-')===0&&k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k","k.indexOf('advten-')===0&&k.indexOf('advten-np-')!==0?'advten-np-'+k.slice(7):k")
i=s.index('<head>')+6
s=s[:i]+"""<script>/* the New pins lab: no first run, no guide, no tips, the whole shop open */(function(){var q=new URLSearchParams(location.search);['fr','guide','progress','tips'].forEach(function(k){if(!q.has(k))q.set(k,'off');});try{history.replaceState(null,'',location.pathname+'?'+q+location.hash);}catch(e){}})();</script>"""+s[i:]
import re
t=re.search(r'<title>[^<]*</title>',s).group(0)
s=s.replace(t,'<title>New pins lab · Temperance Lanes</title>',1)
r("     // pin batch 1: two of the five are new pins\n","""  // the lab: three of the five are new pins, the ones this run hasn't shown yet first
  {const N=k=>NPK.includes(k),seen=run.npSeen=run.npSeen||[],mine=new Set(run.rack.flatMap(it=>rulesOf(it).map(o=>o.k)));let have=out.filter(N).length;const op=shuffle(NPK.filter(k=>!out.includes(k)),rng).sort((a,b)=>seen.filter(x=>x===a).length+(mine.has(a)?1:0)-seen.filter(x=>x===b).length-(mine.has(b)?1:0));
    for(let i=out.length-1;i>=0&&have<3&&op.length;i--)if(!N(out[i])){out[i]=op.shift();have++;}out.filter(N).forEach(k=>seen.push(k));}
""")
r("function pickBosses(){","""// the lab: the boss you picked comes first, then the other new ones, then the rest
const NPB=['rival','rotten','oneway','climb'];
function pickBosses(){if(!run.night&&TARGETS.length>=18){const f=LABPICK.boss,a=shuffle(NPB.filter(k=>k!==f),rng),o=shuffle(Object.keys(BOSSES).filter(k=>!NPB.includes(k)),rng);return[f,a[0],a[1],o[0],a[2],o[1]];}return pickBosses0();}
function pickBosses0(){""")
before("const PINS={\n","var LABPICK={pins:[],boss:'rival',at:0};\n")
r("run.bosses=pickBosses();run.looks=pickLooks(rs);","run.bosses=pickBosses();run.looks=pickLooks(rs);LABPICK.pins.forEach((k,i)=>{run.rack[[4,1,8][i]]=newItem(k);});if(LABPICK.pins.length||LABPICK.at)run.seen.push('lab start: '+(LABPICK.pins.join(' ')||'plain')+', first boss '+LABPICK.boss+(LABPICK.at?', from the boss game':''));if(LABPICK.at)run.game=2;")
r("$('rackSheet').hidden=true;newRun(6);});","$('rackSheet').hidden=true;labOpen();});")
r("function lenPickOn(){return !TUT&&!KIT&&!BOTPAGE&&!TQ.get('len');}","function lenPickOn(){return !TUT&&!KIT&&!BOTPAGE&&!TQ.get('len');}\n"+open(R+'/tools/new-pins/setup.js',encoding='utf8').read())
r('<div class="sheet" id="lenSheet" hidden>',open(R+'/tools/new-pins/setup.html',encoding='utf8').read()+'<div class="sheet" id="lenSheet" hidden>')
os.makedirs(os.path.dirname(OUT),exist_ok=True)
open(OUT,'w',encoding='utf8').write(s)
print('labs/new-pins/index.html',len(s)//1024,'KB')
