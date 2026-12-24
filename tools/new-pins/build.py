#!/usr/bin/env python3
"""Builds labs/new-pins/index.html (23 December) from the game file: the 13 new pins and four new bosses Josh said yes to, as edits on top of the game.
Every edit must match the game's text exactly once, so a change to the game that breaks one is caught here. When Josh ships them, the same RULES edits go
into the game file and the LAB edits (its own saves, the set-up sheet, new pins in every shop) stay behind.
usage: python3 tools/new-pins/art.py && python3 tools/new-pins/build.py"""
import json,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');GAME=R+'/labs/first-run-guide/index.html';OUT=R+'/labs/new-pins/index.html'
s=open(GAME,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
def after(a,b):r(a,a+b)
def before(a,b):r(a,b+a)

# ================= RULES: the pins =================
before("const PINS={\n","""// ---------- the new pins (23 December, Josh's picks from labs/pin-ideas-2 plus Push). Numbers by level, in one place ----------
var NP={ice:[0,8,12,16],redX:[0,3,4,5],redCap:[0,40,60,80],prospect:[0,4,3,3],lockCap:[0,16,24,32],pledge:[0,4,5,6],regular:[0,15,20,25],stakes:.2,stakesPay:[0,3,5,7],house:[0,3,4,6],handi:[0,.2,.25,.3],handiCap:16,actCap:[0,20,35,50]};
const NPK=['snooze','red','prospect','lockin','pledge','regular','string','house','handicap','action','caddie','push'];   // Ice and High stakes are out (Josh, 23 December, 23:15); their rules stay below, off the shelf
// Sleeper (Josh, 23 December, 23:27): it sleeps every second frame it stands, awake when it comes out. Hit asleep it scores nothing and wins nothing
NP.snoozeCap=[0,64,96,128];const asleep=p=>!!p&&!!p.item&&!p.zz&&isT(p.item,'snooze')&&(p.b||0)%2===1,zzz=p=>{if(p.down&&asleep(p)){p.zz=1;p.v=0;}};
// which look it wears: as it advances it keeps the last frame's look for a third of a second, then changes with a hop, so the change is seen
const snz=p=>{const a=!!p&&(asleep(p)||!!p.zz);if(!p||p.dz===undefined||p.down||a===p.dz)return a;if(p.dzt===undefined)p.dzt=lastT;return lastT-p.dzt<330?p.dz:a;},snzHop=p=>{const u=p.dzt===undefined||still||p.down?1:(lastT-p.dzt-330)/260;return u>0&&u<1?Math.round(4*Math.sin(u*Math.PI)):0;};
const ownLv=k=>typeof run!=='undefined'&&run&&run.rack?Math.max(0,...run.rack.filter(it=>isT(it,k)).map(it=>lvOf(it,k))):0;   // the best level of a kind on the rack, 0 with none
const notRot=p=>!(p.item&&p.item.rot);   // a black pin (the Rotten pins boss) is never one of yours
// two kinds that can't share a pin: two that count, High stakes with anything (it could never be sold), Ice with a pin whose rule is its own growth (or Mirror, which would refill it)
const ICENO=['quick','runner','fading','glass','pledge','mirror'];
const noPair=(a,b)=>XPK.includes(a)&&XPK.includes(b)||a==='stakes'||b==='stakes'||a==='ice'&&ICENO.includes(b)||b==='ice'&&ICENO.includes(a);
""")
before("  // the twelve rares (ported from the game","""  snooze:{np:1,fam:1,tier:'u',name:'Sleeper pin',cost:6,text:(l=1)=>`Grows ×4 a frame, up to ${NP.snoozeCap[l]}. It’s awake one frame and asleep the next. Knocked down asleep, it scores nothing.`},
  ice:{gone:1,np:1,fam:1,tier:'u',name:'Ice pin',cost:5,text:(l=1)=>`It starts and comes back worth ${NP.ice[l]}. Each frame it’s left standing, it loses half its value. Anything that would help it grow stops it melting that frame.`},
  red:{np:1,fam:1,tier:'u',name:'Beacon pin',cost:7,text:(l=1)=>`While it stands, one other pin gets a red signal each frame. Knock that pin down and it scores ${NP.redX[l]} times its value, for up to ${NP.redCap[l]} extra.`},
  prospect:{np:1,fam:1,tier:'u',name:'Prospect pin',cost:6,text:(l=1)=>`If it’s left standing ${NP.prospect[l]} frames in a row in one game, it turns into a random rare pin for the rest of the run${l>2?', already at level 2':''}.`},
  lockin:{np:1,fam:1,tier:'r',name:'Lock-in pin',cost:8,text:(l=1)=>`If it’s standing when you win a game, your best three standing pins start the next game where they stood. Each keeps ${l>2?'its value':'half its value'}, up to ${NP.lockCap[l]}.`},
  pledge:{np:1,fam:1,tier:'r',name:'Pledge pin',cost:8,text:(l=1)=>`Each shop you leave without buying a pin or gear makes it grow one step faster and raises its limit by 16, for up to ${['','four','five','six'][l]} shops. Buying a pin or gear takes all of that away.`},
  regular:{np:1,fam:1,tier:'u',name:'Snowball pin',cost:6,text:(l=1)=>`Each time it falls, it scores 1 more from then on, for the rest of the run, up to ${NP.regular[l]} more. If it crosses the red line, it turns plain.`},
  string:{np:1,fam:1,tier:'u',name:'String pin',cost:6,text:(l=1)=>l<2?'When it falls, it pulls down your most valuable standing pin, and that pin scores too.':`When it falls, it pulls down your ${l>2?'three':'two'} most valuable standing pins, and they score too.`},
  stakes:{gone:1,np:1,fam:1,tier:'u',name:'High stakes pin',cost:6,text:(l=1)=>`While you own it, every target is 20% higher and every game you win pays $${NP.stakesPay[l]} more. It can’t be paired.`},
  house:{np:1,fam:1,tier:'u',name:'House minimum pin',cost:6,text:(l=1)=>`While it stands, every pin you knock down scores at least ${NP.house[l]}.`},
  handicap:{np:1,fam:1,tier:'r',name:'Handicap pin',cost:8,text:(l=1)=>`You start each game with ${Math.round(NP.handi[l]*100)}% of the target already scored. None of your pins can be worth more than ${NP.handiCap}.`},
  action:{np:1,fam:1,tier:'r',name:'Messenger pin',cost:8,text:(l=1)=>`While it stands, pins knocked down by anything but the ball score twice, for up to ${NP.actCap[l]} extra a ball.`},
  caddie:{np:1,fam:1,tier:'u',name:'Caddie pin',cost:6,text:(l=1)=>`After each ball, it moves next to your most valuable other pin if there’s room.${l>1?` It grows ×${l+1} a frame.`:''}`},
  push:{np:1,fam:1,tier:'c',name:'Bulldozer pin',cost:4,text:(l=1)=>`When it falls, the standing pins ${l>1?REACH(l):'next to it'} advance one extra row and grow one extra time.`},
""")
# pairs
r("if(XPK.includes(k)&&XPK.includes(R[0].k))return","if(noPair(k,R[0].k))return",2)
r("if(rb.length!==1||XPK.includes(k)&&XPK.includes(rb[0].k))return null;","if(rb.length!==1||noPair(k,rb[0].k))return null;")
r("for(const k of fresh?['tk','hld','leg']:['xp','tk','hld','leg'])","for(const k of fresh?['tk','hld','leg','pl','rg']:['xp','tk','hld','leg','pl','rg'])")
# growth and limits
r("const LVGROW={runner:1,anchor:1,glass:1,fading:1};","const LVGROW={runner:1,anchor:1,glass:1,fading:1,caddie:1};")
r("return it.t2?Math.max(g1(it.t),g1(it.t2)):g1(it.t);}","return (it.t2?Math.max(g1(it.t),g1(it.t2)):g1(it.t))+(isT(it,'pledge')?it.pl||0:0);}")
before("const LVGROW=","PT.snooze={gx:4,cap:64};\n")
before("  if(neverAdv(p,ctx))c=ADV.CAP;","  if(isT(p.item,'snooze'))c=Math.max(c,NP.snoozeCap[lvOf(p.item,'snooze')]);\n  if(isT(p.item,'pledge'))c=Math.max(c,ADV.CAP+16*(p.item.pl||0));\n")
r("if(item&&item.leg)v+=item.leg;return Math.min(TUNE.retMax,v);}","if(item&&item.leg)v+=item.leg;return Math.max(iceV(item),Math.min(TUNE.retMax,v));}")
before("const startV=item=>{","const iceV=item=>item&&isT(item,'ice')?NP.ice[lvOf(item,'ice')]:0;   // Ice starts and comes back past the usual 8 at levels 2 and 3\n")
r("const retW=(item,w)=>Math.min(TUNE.retMax,Math.max(startV0(item),w)+(item&&item.leg||0));","const retW=(item,w)=>Math.max(iceV(item),Math.min(TUNE.retMax,Math.max(startV0(item),w)+(item&&item.leg||0)));")
r("const gv=(p,k,gear,ctx,lx,stand)=>{","""const gv=(p,k,gear,ctx,lx,stand)=>{
  if(isT(p.item,'ice')){const help=!!lx||!!(ctx&&(ctx.forf||ctx.rush||ctx.xg&&ctx.xg.has(p)))||!!(gear&&(gear.night&&ctx&&ctx.ballNo>=6||gear.hothouse&&k>=LK()-1));return help?p.v:Math.max(1,p.v>>1);}   // Ice melts once a frame; help only keeps it frozen, so it can never climb
  """)
r("const c=famCap(p,ptOf(p),ctx);if(p.v<c&&!(G2&&G2.has(p.item)))","const c=famCap(p,ptOf(p),ctx);if(!isT(p.item,'ice')&&p.v<c&&!(G2&&G2.has(p.item)))")
r("rx>1&&p.v<famCap(p,ptOf(p),ctx)?","rx>1&&!isT(p.item,'ice')&&p.v<famCap(p,ptOf(p),ctx)?")
# Push
before("  const plateAdd=new Map(),plates=[];","  const pushed=new Set();for(const f of fell)if(isT(f.item,'push')&&!f.gfall)for(const q of left)if(spotNear(f,q,REACHU(lvOf(f.item,'push')))){xg.add(q);pushed.add(q);}   // Push: one extra row and one extra growth\n")
r("?0:st0*(ctx.rush?2:1)*((1));let k=p.k+st;","?0:st0*(ctx.rush?2:1)+(pushed.has(p)&&base>0&&sl<3?1:0);let k=p.k+st;")
r("const fl=fell.filter(q=>!q.gfall&&spotNear(P,q))","const fl=fell.filter(q=>!q.gfall&&notRot(q)&&spotNear(P,q))")
# Caddie and Handicap, at the end of the advance
before("  {const all=kept.concat(fresh);for(const p of all)if(isT(p.item,'mirror'))","""  // Caddie: next to the most valuable other pin, on the nearest free spot that isn't ahead of it (else any), and never moved if it's there already
  for(const C of kept.filter(p=>isT(p.item,'caddie')&&!p.stand)){const all=kept.concat(fresh),O=all.filter(q=>q!==C&&notRot(q)&&!isT(q.item,'caddie'));if(!O.length)continue;const best=O.reduce((a,q)=>q.v>a.v||q.v===a.v&&q.k<a.k?q:a);if(spotNear(C,best))continue;
    const cand=[[-1,-1],[1,-1],[-2,0],[2,0],[-1,1],[1,1]].map(([dc,dk])=>({c:best.c+dc,k:best.k+dk})).filter(o=>o.c>=-3&&o.c<=3&&o.k>=0&&o.k<=LK()&&blockers(all.filter(q=>q!==C)).every(b=>RD(b.x-colX(o.c),b.y-rowY(o.k))>=40)).map(o=>Object.assign(o,{d:(o.k>best.k?1000:0)+RD(colX(o.c)-C.x,rowY(o.k)-C.y)})).sort((a,b)=>a.d-b.d);
    if(cand.length){C.caddied=best;C.c=cand[0].c;C.k=cand[0].k;C.x=colX(C.c);C.y=rowY(C.k);}}
""")
before("  return{pins:kept.concat(fresh),kept,fresh,broke,swept,","  if(ownLv('handicap'))for(const p of kept.concat(fresh))if(notRot(p))p.v=Math.min(NP.handiCap,p.v);\n")
r("return{pins:kept.concat(fresh),kept,fresh,broke,swept,","return{pins:kept.concat(fresh),kept,fresh,broke,swept,rivaled,pushed,")
# scoring
r("n:Math.min(SHIELDCAP[Math.max(1,lvOf(p.item,'shield'))],p.v*TUNE.shieldX)})));if(b){","n:asleep(p)?0:Math.min(SHIELDCAP[Math.max(1,lvOf(p.item,'shield'))],p.v*TUNE.shieldX)})));if(b&&b.n){")
r("function scoreAdv(fell,left,gear,ctx){gear=gear||{};ctx=ctx||{};","function scoreAdv(fell,left,gear,ctx){gear=gear||{};ctx=ctx||{};fell.forEach(zzz);const ROT=fell.filter(p=>!notRot(p)&&!p.gfall);if(BOSS&&BOSS.rotten){fell=fell.filter(notRot);left=left.filter(notRot);}   /* black pins count for nothing but their cost: a strike is all of yours down */\n  ")
before("  if(strike){\n    {const b=bestOf(fell.filter(p=>isT(p.item,'crown')","""  if(fell.length){const pay=(b,nm,rk)=>{if(b&&b.n>0){pts+=b.n;notes.push(nm+' +'+b.n);paid.push({k:'crowd',p:b.src,n:b.n,pins:b.pins||[],rk});}},real=fell.filter(p=>!p.gfall);
    pay(bestOf(left.filter(p=>isT(p.item,'red')).map(q=>{const l=lvOf(q.item,'red'),L=real.filter(p=>p.red);return{src:q,pins:L,n:Math.min(NP.redCap[l],L.reduce((a,p)=>a+p.v,0)*(NP.redX[l]-1))};})),'Beacon','red');
    pay(bestOf(real.filter(p=>isT(p.item,'regular')).map(p=>({src:p,n:p.item.rg||0}))),'Snowball','regular');
    pay(bestOf(left.filter(p=>isT(p.item,'house')).map(q=>{const m=NP.house[lvOf(q.item,'house')],L=real.filter(p=>p.v<m&&!p.zz);return{src:q,pins:L,n:L.reduce((a,p)=>a+m-p.v,0)};})),'House minimum','house');
    pay(bestOf(left.filter(p=>isT(p.item,'action')).map(q=>{const L=real.filter(p=>p.by!=='ball');return{src:q,pins:L,n:Math.min(NP.actCap[lvOf(q.item,'action')],L.reduce((a,p)=>a+p.v,0))};})),'Messenger','action');}
""")
before("  return{pts,m:1,score:pts+flat,strike,cleared:strike,","  if(ROT.length){const n=ROT.reduce((a,p)=>a+p.v,0)*(NP.rotX||1);flat-=n;notes.push('Rotten pin −'+n);}\n")
r("'Share':'messenger','Wreath':'wreath'};","'Share':'messenger','Wreath':'wreath','Beacon':'red','Snowball':'regular','House minimum':'house','Messenger':'action'};")
r("Late harvest|Doubles: .+?) \\+\\d+$/.test(notes[i])","Late harvest|Beacon|Snowball|House minimum|Messenger|Doubles: .+?) \\+\\d+$/.test(notes[i])")
r("const NOTEK={'Spare change':'spare',","const NOTEK={Beacon:'red',Snowball:'regular','House minimum':'house',Messenger:'action','Spare change':'spare',")
# String: when the ball and the pins are still, the best pin left is pulled down (so it is never one the ball was about to hit)
r("function tick(s){stepSim(s,1/240);","""function tick(s){stepSim(s,1/240);for(const p of s.pins)if(p.down&&!p.zz)zzz(p);
  if(s.done&&!s.strung){const S=s.pins.filter(p=>p.down&&isT(p.item,'string'));if(S.length){s.strung=1;const n=Math.max(...S.map(p=>lvOf(p.item,'string'))),U=s.pins.filter(p=>!p.down&&!p.gone&&notRot(p)).sort((a,b)=>b.v-a.v||b.k-a.k).slice(0,n);
    if(U.length){s.done=false;s.strU=U;s.strAt=s.t+.2;simEv(s,'string',S[0],{pins:U});}}}
  if(s.strU){if(s.t<s.strAt)s.done=false;else{s.done=false;for(const q of s.strU){q.by='string';q.ord=s.ord=(s.ord||0)+1;q.down=true;q.vx=0;q.vy=-60;}s.strU=null;}}   // a fifth of a second for the thread to reach them, then the pull
  """)
# Beacon (key red): which pin has the red signal this frame
before("function resolve(){const hold0=","""function redPick(P){for(const p of P)delete p.red;if(!P.some(p=>!p.broke&&!p.down&&isT(p.item,'red')))return;const O=P.filter(p=>!p.broke&&!p.down&&notRot(p)&&!isT(p.item,'red')&&!(p.item&&p.item.duck));if(O.length)O[Math.floor(rng()*O.length)].red=1;}
const rekey=p=>{p.P=famP(p.item);p.kind=kindOf(p.item);};
// after a ball's advance: Prospect turns, a Snowball that crossed turns plain, a Snowball that fell scores more next time
function npAfter(fell,st,r){for(const p of fell)if(isT(p.item,'regular')&&!p.gfall)p.item.rg=Math.min(NP.regular[lvOf(p.item,'regular')],(p.item.rg||0)+1);if(!st)return;
  for(const p of st.broke)if(isT(p.item,'regular')){dropRule(p.item,'regular');delete p.item.rg;st.fresh.concat(st.kept).filter(q=>q.item===p.item).forEach(rekey);r.notes.push('Snowball is plain now');}
  for(const p of st.kept)if(isT(p.item,'prospect')&&(p.b||0)>=NP.prospect[lvOf(p.item,'prospect')]){const it=p.item,l=lvOf(it,'prospect'),mate=rulesOf(it).map(o=>o.k).find(k=>k!=='prospect'),has=new Set(run.rack.flatMap(i=>rulesOf(i).map(o=>o.k))),
      all=Object.keys(PINS).filter(k=>PINS[k].tier==='r'&&pinSold(k)&&k!=='handicap'&&!(mate&&noPair(k,mate))),pool=all.filter(k=>!has.has(k)),k=(pool.length?pool:all)[Math.floor(rng()*(pool.length||all.length))];
      const was=p.kind;if(it.t==='prospect'){it.t=k;it.lv=l>2?2:1;}else{it.t2=k;it.lv2=l>2?2:1;}rekey(p);r.notes.push('Prospect is now '+PINS[k].name);fxAdd('pick',{p,was,t:-.1,dur:2,col:'#ffd866'});}}
""")
r("if(st){famBroke(st,r);topBroke(st);}","npAfter(fell,st,r);if(st){famBroke(st,r);topBroke(st);}")
r("g.frame+=burn?2:1;g.mode='step';board();setBtn();","redPick(st.pins);g.frame+=burn?2:1;climbSet();g.mode='step';board();setBtn();")
# drawn: the red signal; the Caddie slides across
after("  if(arcs)arc(0);\n","  if(snz(p)&&!p.down&&!p.broke&&cm.id==='lane'){const zx=X+4,zy=Y-lift-15-(still?0:Math.floor(lastT/700)%2);px(c,zx-1,zy-1,5,5,'#1a1c48');px(c,zx,zy,3,1,'#dfe6ff');px(c,zx+1,zy+1,1,1,'#dfe6ff');px(c,zx,zy+2,3,1,'#dfe6ff');}   // asleep: one Z by its head, clear of its neighbours\n  if(p.red&&!p.down&&!p.broke){const hy2=Y-lift-(cm.id==='lane'?18:13),t=still?1:Math.floor(lastT/320)%3;for(let n=0;n<2;n++){c.globalAlpha=t===n?.95:.5;const w=2+n*2,y=hy2-n*2;px(c,X-w+1,y-1,w*2-1,1,'#ff3a2c');px(c,X-w,y,1,1,'#ff3a2c');px(c,X+w,y,1,1,'#ff3a2c');if(n)for(const q of [-1,1])px(c,X+q*(w+1),y+1,1,1,'#ff3a2c');}c.globalAlpha=1;}   // Beacon's pick: a signal above it, not a red signal, which a pair would wear like a second pin (Josh, 24 December)\n")
r("const K=pinKey(o,p.kind,p.item);","const K=pinKey(o,fxWas(p)?fxWas(p):isT(p.item,'snooze')&&snz(p)?String(p.kind).replace('snooze','dozing'):p.kind,p.item);if(isT(p.item,'snooze')&&!p.down)Y-=snzHop(p);")
# ================= the new pins' animations (tools/new-pins/fx.js) =================
r("    else if(e.k==='clank')fxAdd('clank',{p:e.p,dur:.3});","    else if(e.k==='clank')fxAdd('clank',{p:e.p,dur:.3});\n    else if(e.k==='string')for(const q of e.pins)fxAdd('thread',{p:q,from:fxHome(e.p),dur:.85});   // String: its thread shoots out, loops the pin and yanks it down")
r("!['encore','messenger','foul'].includes(q.rk)","!['encore','messenger','foul','red','house'].includes(q.rk)")
r("if(D)fxAdd('dice',","if(D&&!NPFX.copy)fxAdd('dice',")
before("  // what comes from the pins that fell, whether or not there is another ball\n","  npMoments(fell,left,st,r,now);\n")
r("'splash','dust','hop'].includes(f.k)).map","'splash','dust','hop','cadrun','earn'].includes(f.k)).map")
r("function pinPose(p){if(still||!g.fx)return null;","function pinPose(p){if(still||!g.fx)return null;for(const f of g.fx)if(f.k==='snowroll'&&f.np===p&&f.t<f.dur*.72)return{hide:1};   // Snowball comes back out of its snowball\n  ")
# Doubles' number comes up at Doubles, not at the pin it copied, which then looked paid twice (Josh, 24 December)
r("const nm=k[1].replace(/^Doubles: /,''),sp=Object.assign({},tallySpot(nm,fell)","const nm=k[1].replace(/^Doubles: /,''),sp=Object.assign({},tallySpot(/^Doubles: /.test(k[1])?'Doubles':nm,fell)")
r("fl.push({at:at+.16,v:+k[2],","fl.push({at:at+.16,nt:k[1],v:+k[2],")
r("if(k==='bow')return{rot:","if(k==='cadrun')return{dy:-Math.round(Math.abs(Math.sin(u*9.42))*4),rot:.12*Math.sin(u*18.85)};if(k==='bow')return{rot:")
fxcode=open(R+'/tools/new-pins/fx.js',encoding='utf8').read()
before("const toastEl=$('toast');\n",fxcode)
# its number: pale blue on midnight while it sleeps, on the lane and in the magnifier
r("tn=fxTint(p);if(tn)px(c,X-Math.floor(w/2)-2","tn=fxTint(p),zz=!tn&&isT(p.item,'snooze')&&snz(p);if(tn)px(c,X-Math.floor(w/2)-2")
r("w+2,7,tn||'rgba(20,10,6,.72)');txt(c,s,X-Math.floor(w/2),ty,tn?FXE:col);}","w+2,7,tn||(zz?'#1a1c48':'rgba(20,10,6,.72)'));txt(c,s,X-Math.floor(w/2),ty,tn?FXE:zz?'#a9b8ff':col);}")
r("const tn=fxTint(p);q.fillStyle=tn||'rgba(20,10,6,.88)'","const tn=fxTint(p),zz=!tn&&isT(it,'snooze')&&snz(p);q.fillStyle=tn||(zz?'#1a1c48':'rgba(20,10,6,.88)')")
r("q.fillStyle=tn?FXE:(p.k===LK()","q.fillStyle=tn?FXE:zz?'#a9b8ff':(p.k===LK()")
# a pin with the red signal wears its number above it
r("  pinLabel(cm,p,X,Y-lift,Y);}","  pinLabel(cm,p,X,Y-lift-(p.red?4:0),Y);}")
r("top=(Math.round(e.Y)-16-v.y)*s;","top=(Math.round(e.Y)-16-(p.red?4:0)-v.y)*s;")
# its card on the lane shows and says which it is, and what comes next
r("function kindOf(it,slot){","let DOZE=false;\nfunction kindOf(it,slot){if(DOZE&&it&&isT(it,'snooze')){DOZE=false;const k=kindOf(it,slot).replace('snooze','dozing');DOZE=true;return k;}")
r("let ht=itemInfo(q.item,30,`<small>worth ${q.v}</small>`);","DOZE=asleep(q);let ht;try{ht=itemInfo(q.item,30,`<small>worth ${q.v}</small>`);}finally{DOZE=false;}")
before("  if(run.gear.wedges&&ptOf(q).step!==0&&g.frame<ballsLeftMax()-1)","  if(isT(q.item,'snooze')){const i=ht.lastIndexOf('</div>');ht=ht.slice(0,i)+`<p class=\"now\">${asleep(q)?'Asleep now. Awake next frame.':'Awake now. Asleep next frame.'}</p>`+ht.slice(i);}\n")
r("p.y0=o?o.y:p.y-ADV.STEP;","p.y0=o?o.y:p.y-ADV.STEP;if(o&&isT(p.item,'snooze'))p.dz=asleep(o);if(o&&p.caddied){p.x0=o.x;p.x=o.x;}delete p.caddied;")
r("else p.y=p.y0+(pinY(p)-p.y0)*e;}","else{p.y=p.y0+(pinY(p)-p.y0)*e;if(p.x0!==undefined)p.x=p.x0+(colX(p.c)-p.x0)*e;}}")
r("{for(const p of S.pins){p.y=pinY(p);p.alpha=1;delete p.y0;","{for(const p of S.pins){p.y=pinY(p);p.x=colX(p.c);delete p.x0;p.alpha=1;delete p.y0;")
# what a pin remembers, on its card
r("const famCountK=(it,k)=>","const npCount=(it,k)=>!it?'':k==='regular'&&it.rg?`<br>It scores ${it.rg} more now.`:k==='pledge'?`<br>${it.pl?it.pl+(it.pl>1?' shops':' shop')+' so far. It grows ×'+(2+it.pl)+', up to '+(32+16*it.pl)+'.':'No shops yet.'}`:'';\nconst famCountK=(it,k)=>npCount(it,k)+")
# High stakes, Handicap, Lock-in, Pledge: outside the board
r("return D.step?Math.round(b*diffMul(D,Math.floor(i/3),Math.floor(TARGETS.length/3))/5)*5:b;}","const t=D.step?Math.round(b*diffMul(D,Math.floor(i/3),Math.floor(TARGETS.length/3))/5)*5:b,x=(ownLv('stakes')?1+NP.stakes:1)*(bossOf(i)&&bossOf(i).climb||1);return x===1?t:Math.round(t*x/5)*5;}")
r("jar=run.gear&&run.gear.jar?Math.min(4,Math.floor(Math.max(0,run.cash)/5)):0,earn=(run.night?TN_PAY:PAY[run.game%3])+extra+jar+hit;","jar=run.gear&&run.gear.jar?Math.min(4,Math.floor(Math.max(0,run.cash)/5)):0,stk=NP.stakesPay[ownLv('stakes')]||0,earn=(run.night?TN_PAY:PAY[run.game%3])+extra+jar+hit+stk;")
r("run.pay={t,target:run.target,extra,jar,earn,","run.pay={t,target:run.target,extra,jar,stk,earn,")
r("+(p.jar||0)+(p.hit||0),first=tipsWin();","+(p.jar||0)+(p.stk||0)+(p.hit||0),first=tipsWin();")
before("  if(p.jar>0){h+=","  if(p.stk>0){h+=`<div class=\"trow toll rv\" data-at=\"${t}\"><span class=\"tl\"><span>High stakes</span></span><i class=\"cs\">${Array.from({length:p.stk},(_,i)=>`<span class=\"pop\" data-at=\"${t+100+i*60}\">${egCoin()}</span>`).join('')}</i><b>$${p.stk}</b></div>`;t+=200+p.stk*60;}\n")
r("function total(){let t=0;","function total(){let t=g&&g.head||0;")
after("it.hld=p?Math.min([0,32,48,64][lvOf(it,'holdover')],p.v):0;}   // Holdover: its value if it stands when the game is won\n","""  // Lock-in: standing when a game is won, the best three standing pins keep their spots for the next one
  {for(const it of run.rack)delete it.lk;const up=g.pins.filter(q=>!q.down&&!q.gone&&!q.broke&&run.rack.includes(q.item)),L=won?up.filter(q=>isT(q.item,'lockin')):[];if(L.length){const l=Math.max(...L.map(q=>lvOf(q.item,'lockin')));up.sort((a,b)=>b.v-a.v||a.k-b.k).slice(0,3).forEach(q=>{q.item.lk={c:q.c,k:q.k,v:Math.max(1,Math.min(NP.lockCap[l],l>2?q.v:q.v>>1))};});}}
""")
r("run.bought=false;topBar();tipsShopVisit();rollOffers();","run.bought=false;run.npBuy=false;topBar();tipsShopVisit();rollOffers();")
r("shopSnap();run.cash-=o.cost;o.bought=true;run.bought=true;pstat(pkey('pin',o.t),'b');","shopSnap();run.cash-=o.cost;o.bought=true;run.bought=true;if(!o.prize)run.npBuy=true;pstat(pkey('pin',o.t),'b');")
r("run.bought=true;pstat(pkey('gear',o.t),'b');","run.bought=true;run.npBuy=true;pstat(pkey('gear',o.t),'b');")
before("  if(!run.bought)run.seen.push('bought nothing');","  for(const it of run.rack)if(isT(it,'pledge'))it.pl=run.npBuy?0:Math.min(NP.pledge[lvOf(it,'pledge')],(it.pl||0)+1);   // Pledge counts the shops left without a pin or gear bought\n")
# a game's start: Handicap's points, the locked-in pins, black pins, the red signal. A reopened save (TIPHOLD) must not spend what the next game is owed
after("  toastEl.className='toast';\n  if(!BOSS&&run.cond){","") if False else None
before("  toastEl.className='toast';\n  if(!BOSS&&run.cond)","""  if(!TIPHOLD){const L=run.rack.filter(it=>it.lk);if(L.length){const put=[];for(const it of L){const o=it.lk,q=mkPin(o.c,Math.min(o.k,LK()),Math.max(startV(it),o.v),it);if(blockers(put).every(b=>RD(b.x-q.x,b.y-q.y)>=30)){q.rb=true;put.push(q);fxAdd('lock',{p:q,t:-.4-put.length*.14,dur:1.95});}delete it.lk;}
      const bl=q=>blockers(put.concat(stay)).every(b=>RD(b.x-q.x,b.y-q.y)>=40),stay=[];for(const p of g.pins)if(!put.some(q=>q.item===p.item)&&bl(p))stay.push(p);const out=put.concat(stay);g.pins=out.concat(refill(out,run.rack.filter(it=>!out.some(q=>q.item===it))));}}
  if(BOSS&&BOSS.rotten)g.pins=g.pins.concat(refill(g.pins,Array.from({length:BOSS.rotten},()=>({t:'plain',rot:1,lv:1,pw:[]}))));
  {const h=ownLv('handicap');if(h){g.head=Math.round(run.target*NP.handi[h]);for(const p of g.pins)if(notRot(p))p.v=Math.min(NP.handiCap,p.v);}}
  climbSet();redPick(g.pins);
""")
r('· reach ${run.target}</h3><p>${bossRule(k)}','· reach ${BOSS&&BOSS.climb?tgtOf(run.game):run.target}</h3><p>${bossRule(k)}')
r('<strong class="nm">${BOSS.name}</strong><b>${kindName(run.game)} · reach ${run.target}</b>','<strong class="nm">${BOSS.name}</strong><b>${kindName(run.game)} · reach ${BOSS.climb?tgtOf(run.game):run.target}</b>')
# ================= RULES: the bosses =================
# Head to head's scoreboard is the score row itself (Josh, 24 December: "Scoreboard covers the lane, should replace the normal score counter"): your score, theirs, the gap and the frames left
r('<div class="goal" id="goal"><b id="tot">0</b>','<style>.hy,#h2h{display:none}body.h2h .goal{gap:8px;padding-top:3px;padding-bottom:3px}body.h2h .goal .bar{display:none}body.h2h .hy{display:block;font:400 14px/1 var(--display);color:var(--dim)}body.h2h .goal b#tot,body.h2h .goal b#tgt{font-size:25px;line-height:26px;min-width:0;color:var(--chalk);text-align:left}body.h2h .goal.debt b#tot{color:#ff6a52}body.h2h #h2h{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;flex:1;min-width:0;white-space:nowrap}#h2h b{min-width:0;font:400 15px/1 var(--display);color:var(--chalk)}#h2h b.up{color:#8fe08a}#h2h b.dn{color:#ff8a70}#h2h span{font:500 13px/1 var(--num);color:#ffd866}#h2h span.last{color:#ff8a70}'
 '.toast.h2t{display:block!important;top:3px!important;transform:none!important;width:min(366px,96%);padding:2px 4px 3px!important;border-width:2px}body .toast.h2t p.bd b,body .toast.h2t p.bd .neg{font-size:12px;line-height:14px}.toast.h2t .gut2{transform:scale(.8);margin:-3px 0}.h2t .hs .neg{color:#ff6a52}.h2c{display:grid;grid-template-columns:1fr 1fr}.h2c .hs{display:flex;flex-wrap:wrap;align-content:flex-start;align-items:center;justify-content:center;gap:0 8px;min-width:0;padding:0 5px}.h2c .hs+.hs{border-left:2px solid var(--panel)}.h2c .hn{font:400 14px/1 var(--display);color:var(--dim)}body .toast.h2t b.one,body .toast.h2t strong{font-size:21px;line-height:22px;color:var(--chalk)}body .toast.h2t em{font-size:21px;line-height:22px}body .toast.h2t p.bd{flex-basis:100%;white-space:normal}.h2c .hs.wait>:not(.hn){visibility:hidden}.h2c i.bn{flex-basis:100%;text-align:center}</style><div class="goal" id="goal"><em class="hy" style="font-style:normal">You</em><b id="tot">0</b>')
r('<b id="tgt">0</b><button id="condBtn"','<div id="h2h" aria-live="polite"></div><b id="tgt">0</b><em class="hy" style="font-style:normal">Hares</em><button id="condBtn"')
r("function goalBar(t){$('tot').textContent=t<0?'−'+(-t):t;","function goalBar(t){$('tot').textContent=t<0?'−'+(-t):t;if(BOSS&&BOSS.climb){const T=run.target,m=Math.max(Math.abs(t),T,1);$('fill').style.width=Math.min(100,Math.abs(t)/m*100)+'%';$('goal').className='goal'+(t<0?' debt':t>=T&&g&&g.frame>0?' made':'');[...$('bonus').children].forEach(e=>e.className='');return;}")
r("if((!g)||g.mode==='over'||(run.target>0&&!run.night&&total()>=run.target))return 0;","if((!g)||g.mode==='over'||(run.target>0&&!run.night&&!(BOSS&&BOSS.climb)&&total()>=run.target))return 0;")
before("  bare:{name:'Bare rack',","""  // four more (23 December, Josh's picks from labs/pin-ideas-2)
  rival:{name:'Rival ball',rival:[3,6,9],kills:'place'},      // after these frames the other team bowls down the marked strip; what it hits falls and scores nothing
  rotten:{name:'Rotten pins',rotten:3,kills:'spread'},        // black pins among yours: knocking one down costs its value, crossing is free
  oneway:{name:'One way',oneway:true,kills:'hold'},           // a pin that crosses is out for the game
  climb:{name:'Head to head',climb:CLIMBX,kills:'fast'},      // the other team's score goes up every frame; have as much after the last one
""")
before("const BOSSES={\n","var CLIMBX=1.25;   // Head to head: the other team's final score, as a share of the game's usual target\n")
r("const lateB=gi=>{","""// Rival ball: the strip's column for its next ball, worked out from the run and the game, so nothing has to be saved. After its last ball there is none
const rivalAt=f=>{if(!BOSS||!BOSS.rival||!run)return null;const i=BOSS.rival.findIndex(n=>f<n);if(i<0)return null;const h=j=>tnHash('rival|'+(run.p0?JSON.stringify(run.lv):'')+'|'+run.n+'|'+run.game+'|'+j)%5-2;let c=h(i);if(i&&c===h(i-1))c=c>=2?-2:c+1;return{c,after:BOSS.rival[i]};};   // f: frames already played
var RIVALR=46;   // how far from the strip's middle its ball reaches (lane units): its own column and the pins either side
// Head to head: their score once they have bowled frame f (from 0), with one bad frame. They bowl first each frame, so the number over the bar is the one to match by its end
const climbAt=f=>{const full=tgtOf(run.game),W=[8,11,9,13,10,12,9,11,8,9];W[3+tnHash('climb|'+run.n+'|'+run.game)%5]=2;const s=W.reduce((a,b)=>a+b,0);return f>=9?full:Math.round(full*W.slice(0,f+1).reduce((a,b)=>a+b,0)/s);};
// the number to match is their score after as many frames as you have bowled; they start on 0 and answer each of your throws (a gutter ball gives them two frames)
const climbNow=f=>f>0?climbAt(f-1):0;
function climbSet(end){if(!BOSS||!BOSS.climb||!g||!run)return;const t=end?climbAt(99):climbNow(g.frame);if(run.target!==t){run.target=t;}}
// the scoreboard: your score and theirs either side of the gap and the frames left. Theirs goes up once yours has landed
let H2H='',H2T=null,H2L=null;const isH2H=()=>!!(BOSS&&BOSS.climb&&g&&run&&g.frames);
function h2hDraw(){const on=isH2H()&&!document.body.classList.contains('shopping'),el=$('h2h');document.body.classList.toggle('h2h',on);if(!on){H2H='';H2T=H2L=null;return;}
  const busy=g.mode==='roll'||g.mode==='settle'||g.tally&&!g.tally.landed,n=g.mode==='over'?ballsLeftMax():g.frame;if(H2T===null||H2T>n||!busy)H2T=n;const f=H2T,you=liveTot(),them=climbNow(f),d=you-them,left=ballsLeftMax()-f;
  if(!busy&&document.querySelector('.h2c')){document.querySelectorAll('.h2c .wait').forEach(e=>e.classList.remove('wait'));h2hNet();}
  if($('tgt').textContent!==String(them))$('tgt').textContent=them;const key=[you,them,f].join();if(key===H2H)return;const was=H2H.split(',')[1];H2H=key;
  el.innerHTML=`<b class="${d>0?'up':d<0?'dn':''}">${d>0?d+' ahead':d<0?-d+' behind':'Level'}</b><span class="${left===1?'last':''}">${left<1?'Final score':left===1?'Last frame':left+' frames left'}</span>`;
  if(was!==undefined&&was!==''&&+was!==them)bumpSoft($('tgt'),1.4);if(H2L!==null&&H2L!==left)bumpSoft(el.lastChild,1.35);H2L=left;}
// what the Hares did in frames a to b: their points are set by climbAt; the pins and the bonus are worked out from the run so they always add up to them
const HAREP=['Echo','Charity','Snowball'];
function h2hHow(a,b){let pins=0,pp=0;const add={};for(let i=a;i<b;i++){const P=climbNow(i+1)-climbNow(i),h=tnHash('hares|'+run.n+'|'+run.game+'|'+i)>>>0;let x=P>=6&&h%5<3?Math.max(1,Math.round(P*(.2+(h>>>4)%4*.08))):0;if(x)add[HAREP[(h>>>8)%3]]=(add[HAREP[(h>>>8)%3]]||0)+x;pp+=P-x;pins+=Math.min(P-x,4+(h>>>12)%6);}
  return{pts:climbNow(b)-climbNow(a),html:`${pins?`<span>${plural(pins,'pin')} <b>${pp}</b></span>`:'<span>No pins</span>'}${Object.entries(add).map(([k,v])=>`<span>${k} <b>+${v}</b></span>`).join('')}`};}
// the card after a throw: your ball and theirs side by side, each with what it came from
function h2hCard(T,a,b,wait){const q=h2hHow(a,b),f=g.frames[a],net=f.balls.reduce((x,y)=>x+y,0),pv=f.pv||[];T.className='toast ball h2t';T.dataset.net=(net<0?'−':'+')+Math.abs(net);
  T.querySelectorAll('.gutl').forEach(e=>e.remove());T.querySelectorAll('p.bd>span').forEach(e=>{if(e.textContent[0]==='=')e.remove();});
  if(!T.querySelector('b.one,strong'))T.insertAdjacentHTML('beforeend','<strong></strong>');if(!T.querySelector('p.bd'))T.insertAdjacentHTML('beforeend',`<p class="bd"><span>${pv.length?plural(pv.length,'pin')+' <b>'+pv.reduce((x,y)=>x+y,0)+'</b>':'No pins'}</span></p>`);T.innerHTML=`<div class="h2c"><div class="hs"><span class="hn">You</span>${T.innerHTML}</div><div class="hs${wait?' wait':''}"><span class="hn">Hares</span><strong>+${q.pts}</strong><p class="bd">${q.html}</p></div></div>`;if(!wait)h2hNet();}
// once it has counted up, your number is what the throw came to, the red line taken off
function h2hNet(){const T=$('toast'),e=T.querySelector('.h2c .hs .tp')||T.querySelector('.h2c .hs>strong');if(e&&T.dataset.net&&e.textContent!==T.dataset.net){e.textContent=T.dataset.net;e.classList.toggle('neg',T.dataset.net[0]==='−');}}
setInterval(()=>{try{h2hDraw();}catch(e){}},120);
const lateB=gi=>{""")
after("{swept=left;left=[];}\n","""  let rivaled=[];{const rv=BOSS&&BOSS.rival&&rivalAt(ballNo-1);if(rv&&(ballNo===rv.after||ctx.burn&&ballNo+1===rv.after)){const on=p=>Math.abs(p.x-colX(rv.c))<=RIVALR;for(const p of left)if(on(p)&&p.shield>0)p.shield--;else if(on(p))rivaled.push(p);left=left.filter(p=>!rivaled.includes(p));}}   // Rival ball: what stands on the strip falls and scores nothing; a shield blocks it and pays nothing
""")
r("const back=fell.concat(broke,swept).map(p=>p.item)","const back=fell.concat(BOSS&&BOSS.oneway?[]:broke,swept,rivaled).map(p=>p.item)")
r("if(ptOf(p).freeBreak||isT(p.item,'fuse')","if(!notRot(p)||ptOf(p).freeBreak||isT(p.item,'fuse')")
r("isT(it,'plain')?'p5':it.t2","it&&it.rot?'rot':isT(it,'plain')?'p5':it.t2")
r("sofar>=run.target&&run.target>0&&!run.night,bctx","sofar>=run.target&&run.target>0&&!run.night&&!(BOSS&&BOSS.climb),bctx")
r("if(!last&&run.target>0&&!run.night&&total()+net>=run.target)last=true;","if(!last&&run.target>0&&!run.night&&!(BOSS&&BOSS.climb)&&total()+net>=run.target)last=true;")
r("g.lastWarned=true;const need=run.target-total();","g.lastWarned=true;if(isH2H()){try{SND.last();}catch(e){}return;}const need=run.target-total();")
before("  const fx0=new Set(g.fx||[]);fxScore(","  if(isH2H()){if(!g.toast&&!burn)$('toast').innerHTML='';h2hCard($('toast'),g.frame,last?ballsLeftMax():g.frame+(burn?2:1),!!g.tally);g.toast='x';g.toastT=Math.max(g.toastT,2);g.toastHold=true;}   // Head to head: every throw shows both\n")
r("ruleToast(`${t} / ${run.target}`,","if(isH2H()){ruleToast('Head to head','Have at least as many points as the Hares after the last frame.',true);return;}ruleToast(`${t} / ${run.target}`,")
r("swept:f.sw||0},`Frame ${i+1} · ${n}`);g.toastT=1.5;","swept:f.sw||0},`Frame ${i+1} · ${n}`);if(isH2H())h2hCard(toastEl0(),i,i+1+(g.frames[i+1]&&g.frames[i+1].burn?1:0));g.toastT=1.5;")
r("board();setBtn();const won=total()>=run.target||!!run.night;","climbSet(true);board();setBtn();const won=total()>=run.target||!!run.night;")
r("nPins:fell.filter(p=>!p.gfall).length,pinSum:fell.filter(p=>!p.gfall).reduce","nPins:fell.filter(p=>!p.gfall&&notRot(p)).length,pinSum:fell.filter(p=>!p.gfall&&notRot(p)).reduce")
r("g.live=(g.live||0)+p.v;g.pops.push({x:p.x,y:p.y,v:p.v,t:0,","const rot=!notRot(p);g.live=(g.live||0)+(rot?-p.v:p.v);g.pops.push({x:p.x,y:p.y,v:p.v,neg:rot||undefined,t:0,")
r("  st.swept.forEach(p=>{p.y0=p.y;p.swept=true;p.broke=true;});st.broke.push(...st.swept);","  if(st.rivaled.length)st.rivaled.forEach(p=>{p.y0=p.y;p.rv=true;p.broke=true;});if(st.rivaled.length)r.notes.push('Rival ball: '+plural(st.rivaled.length,'pin'));st.broke.push(...st.rivaled);\n  st.swept.forEach(p=>{p.y0=p.y;p.swept=true;p.broke=true;});st.broke.push(...st.swept);")
r("g.step={t:0,pins:st.pins,broke:st.broke,sweep:st.swept.length>0,","{const rv=BOSS&&BOSS.rival&&rivalAt(g.frame);if(rv&&(g.frame+1===rv.after||burn&&g.frame+2===rv.after))RVB={c:rv.c};else RVB=null;}\n  g.step={t:0,pins:st.pins,broke:st.broke,rv:RVB,sweep:st.swept.length>0,")
before("function redPick(P){","let RVB=null;\n")
r("b=clamp((S.t-(S.sweep?.75:.3))/.3,0,1);","b=clamp((S.t-(S.sweep||S.rv?.75:.3))/.3,0,1);\n  if(S.rv){const u=clamp(S.t/.7,0,1);S.rv.y=G.SY-(G.SY-G.BACK+20)*u;}   // the other team's ball rolls up the strip")
r("for(const p of S.broke){if(p.swept){","for(const p of S.broke){if(p.rv){const hit=S.rv&&S.rv.y<=p.y0+20;if(hit&&!p.rvHit){p.rvHit=1;fxAdd('shatter',{x:p.x,y:p.y0,t:0,dur:.6,cols:shatterCols(p)});}p.alpha=hit?0:1;}else if(p.swept){")
r("if(S.t>=(S.sweep?1.05:.65)){","if(S.t>=(S.sweep||S.rv?1.05:.65)){")
r("  drawClosed(o,cm);\n","  drawClosed(o,cm);drawRival(o,cm);\n")
before("function drawClosed(o,cm){","""// Rival ball: the strip the other team bowls down next, chalked on the lane, brighter on the frame they bowl after
function drawRival(o,cm){const rv=g.step&&g.step.rv?{c:g.step.rv.c,after:g.frame}:rivalAt(g.frame);if(!rv||g.mode==='over')return;const now=g.mode!=='step'&&g.frame===rv.after-1||g.step&&g.step.rv,x0=colX(rv.c)-RIVALR,x1=colX(rv.c)+RIVALR;
  c.globalAlpha=now?.55:.3;let last=-1;for(let y=G.BACK+6;y<=LINEY();y+=1.5){const a=cm.proj(Math.max(G.L,x0),y),b=cm.proj(Math.min(G.R,x1),y),Y=Math.round(a.Y);if(Y===last)continue;last=Y;const A=Math.round(a.X),B=Math.round(b.X);for(let X=A+((A+Y)&1);X<=B;X+=2)px(c,X,Y,1,1,'#e0281c');}
  c.globalAlpha=1;for(const x of [Math.max(G.L,x0),Math.min(G.R,x1)]){const a=cm.proj(x,G.BACK+6),b=cm.proj(x,LINEY());plotLine(c,Math.round(a.X),Math.round(a.Y),Math.round(b.X),Math.round(b.Y),now?'#ff6a52':'#a83224');}}
function drawRivalBall(o,cm){const S=g.step;if(!S||!S.rv||S.rv.y===undefined||S.t>.75)return;const q=cm.proj(colX(S.rv.c),S.rv.y),r=Math.max(4,Math.round(16*q.k)),X=Math.round(q.X),Y=Math.round(q.Y)-r+2;disc(c,X,Y,r+1,'#12060a');disc(c,X,Y,r,'#7a1420');disc(c,X-Math.round(r*.25),Y-Math.round(r*.25),Math.max(1,Math.round(r*.45)),'#c83a3a');}
""")
r("  drawFellFx(o,cm);\n  if(g.mode==='aim'){const s=cm.proj(g.bx,HY.bend)","  drawFellFx(o,cm);drawRivalBall(o,cm);\n  if(g.mode==='aim'){const s=cm.proj(g.bx,HY.bend)")
before("  bare:{rule:'Knocked-down pins always","""  rival:{rule:'After frames 3, 6 and 9, the other team rolls a ball down the marked strip. Pins it knocks down score nothing.',hard:'big pins left standing'},
  rotten:{rule:'Three black pins stand among yours and grow like yours. Knocking one down costs you its value. They cross the red line for free.',hard:'wide hits'},
  oneway:{rule:'A pin that crosses the red line costs its value as usual, and it’s out for the rest of the game.',hard:'letting pins cross'},
  climb:{rule:'The other team bowls a frame after each of yours, and the scoreboard shows both scores. You need at least as many points as they have after the last frame.',hard:'one big ball'},
""")
before("const TEAM={short:","for(const k of ['rival','rotten','oneway','climb'])CR_SMALL[k]=CR_SMALL.quota;   // covered by the crests below as soon as the page has loaded\n")
before("Object.assign(TEAM,{\"bare\"","Object.assign(TEAM,{rival:'The Bulls',rotten:'The Skunks',oneway:'The Geese',climb:'The Hares'});\n")
r("fine:{T:3.2,still:1.9},pick:","rival:{T:3,still:1},rotten:{T:3,still:1},oneway:{T:3,still:1},climb:{T:3,still:1},fine:{T:3.2,still:1.9},pick:")
# saves: black pins, the red signal
r("run.rack.includes(p.item)||p.item&&p.item.duck&&!p.down)","run.rack.includes(p.item)||p.item&&(p.item.duck||p.item.rot)&&!p.down)")
r("i:p.item&&p.item.duck?-1:run.rack.indexOf(p.item),duck:","i:p.item&&(p.item.duck||p.item.rot)?-1:run.rack.indexOf(p.item),red:p.red?1:undefined,rot:p.item&&p.item.rot?1:undefined,duck:")
r("q.pins.filter(o=>o.duck||run.rack[o.i]).map(o=>{const p=mkPin(o.c,o.k,o.v,o.duck?","q.pins.filter(o=>o.duck||o.rot||run.rack[o.i]).map(o=>{const p=mkPin(o.c,o.k,o.v,o.rot?{t:'plain',rot:1,lv:1,pw:[]}:o.duck?")
r("p.rb=!!o.rb;return p;});","p.rb=!!o.rb;if(o.red)p.red=1;return p;});climbSet();")
# ================= the art (tools/new-pins/art.py) =================
A=json.load(open(R+'/tools/new-pins/art.json'))
r('<script>window.PINART={','<script>window.PINART={'+json.dumps(A['pins'],separators=(',',':'))[1:-1]+',')
r('<script>window.BOSSART={','<script>window.BOSSART={'+json.dumps(A['bossart'],separators=(',',':'))[1:-1]+',')
r("window.PVART={PLG,PLB,plCanvas};","window.PVART={PLG,PLB,plCanvas};")
r("// bosses: the crest (36 css px), the small icon (18) and the dimmed wall icons","Object.assign(PLB,"+json.dumps(A['crests'],separators=(',',':'))+");\n// bosses: the crest (36 css px), the small icon (18) and the dimmed wall icons")
r("Object.assign(PAL,{peg:PAL.wall,","Object.assign(PAL,"+json.dumps(A['pal'],separators=(',',':'))+");Object.assign(PAL,{peg:PAL.wall,")

# ================= LAB: its own saves, everything open, the set-up sheet, new pins in every shop =================
r("k.indexOf('advten-')===0&&k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k","k.indexOf('advten-')===0&&k.indexOf('advten-np-')!==0?'advten-np-'+k.slice(7):k")
i=s.index('<head>')+6
s=s[:i]+"""<script>/* the New pins lab: no first run, no guide, no tips, the whole shop open */(function(){var q=new URLSearchParams(location.search);['fr','guide','progress','tips'].forEach(function(k){if(!q.has(k))q.set(k,'off');});try{history.replaceState(null,'',location.pathname+'?'+q+location.hash);}catch(e){}})();</script>"""+s[i:]
import re
t=re.search(r'<title>[^<]*</title>',s).group(0);s=s.replace(t,'<title>New pins lab · Temperance Lanes</title>',1)
r("     // pin batch 1: two of the five are new pins\n","""  // the lab: three of the five are new pins, the ones this run hasn't shown yet first
  {const N=k=>PINS[k].np,seen=run.npSeen=run.npSeen||[],mine=new Set(run.rack.flatMap(it=>rulesOf(it).map(o=>o.k)));let have=out.filter(N).length;const op=shuffle(NPK.filter(k=>!out.includes(k)),rng).sort((a,b)=>seen.filter(x=>x===a).length+(mine.has(a)?1:0)-seen.filter(x=>x===b).length-(mine.has(b)?1:0));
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
os.makedirs(os.path.dirname(OUT),exist_ok=True);open(OUT,'w',encoding='utf8').write(s);print('labs/new-pins/index.html',len(s)//1024,'KB')
