#!/usr/bin/env python3
"""Builds labs/god-fight/index.html: the god's game in three acts, with its cutscene, on top of labs/last-game (docs/design/god-fight.md). Every edit must match exactly once.
usage: python3 tools/new-pins/build.py && python3 tools/god/build.py && python3 tools/god/build_fight.py"""
import base64,json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';OUT=R+'/labs/god-fight/index.html'
rd=lambda f:open(f,encoding='utf8').read()
s=rd(R+'/labs/last-game/index.html')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:140]);s=s.replace(a,b)
def after(a,b):r(a,a+b)
def before(a,b):r(a,b+a)
# ===== the boss and its rules =====
before("  godline:{name:","  god:{name:'The ancient god',god:'fight',black:true,kills:'hold'},\n")
before("  godline:{rule:","  god:{rule:'The red line climbs after frame 2, and a pin that crosses goes black. From frame 4 it bowls back at you. In the last three frames your standing pins go into your ball, and you bowl at its eye.',hard:'everything',short:''},\n")
r("Object.assign(TEAM,{godline:","Object.assign(TEAM,{god:'The ancient god',godline:");r("godline:{T:3,still:1},","god:{T:3,still:1},godline:{T:3,still:1},")
r("for(const k of ['rival','rotten','oneway','climb','godline',","for(const k of ['rival','rotten','oneway','climb','god','godline',")
i=s.index('"godline":"data:image');j=s.index('"',s.index('data:image',i));s=s[:i]+'"god":'+s[i+len('"godline":'):j+1]+','+s[i:]
i=s.index('Object.assign(PLB,{"godline":')+len('Object.assign(PLB,{');k=s.index(',"godfaces"',i);s=s[:i]+'"god":'+s[i+len('"godline":'):k]+','+s[i:]
FIGHT=rd(H+'/eye.js')+'\n'+rd(H+'/fight.js')
import subprocess
for f in('eye','fight','setup_fight','scene','cut','end','sound'):   # a file that doesn't parse stops the build
    if os.path.exists(H+'/'+f+'.js') and f!='setup_fight':subprocess.run(['node','--check',H+'/'+f+'.js'],check=True)
before("let GODSAID='';",FIGHT)
r("if(l)BOSS.lastk=l;else delete BOSS.lastk;}\n  else if(BOSS.god==='faces')","if(l)BOSS.lastk=l;else delete BOSS.lastk;}\n  else if(BOSS.god==='fight'){if(f>GF.LINE)BOSS.lastk=3;else delete BOSS.lastk;}\n  else if(BOSS.god==='faces')")
r("if(!BOSS||BOSS.god!=='line')return advance0(","if(!BOSS||BOSS.god!=='line'&&BOSS.god!=='fight')return advance0(")
r("const rivalAt=f=>{","const rivalAt=f=>{if(godF())return gfStrip(f);")
r("rv=BOSS&&BOSS.rival&&rivalAt(ballNo-1)","rv=BOSS&&(BOSS.rival||BOSS.god==='fight')&&rivalAt(ballNo-1)")
r("rv=BOSS&&BOSS.rival&&rivalAt(g.frame)","rv=BOSS&&(BOSS.rival||BOSS.god==='fight')&&rivalAt(g.frame)")
r("{item:{t:'plain',rot:1,lv:1,pw:[]}})","{item:{t:'plain',rot:1,lv:1,pw:[],was:p.item?(p.item.t2?{t:p.item.t,lv:p.item.lv||1,t2:p.item.t2,lv2:p.item.lv2||1}:{t:p.item.t,lv:p.item.lv||1}):undefined}})")
r("return it&&it.rot?'rot':","return it&&it.rot?(it.was&&it.was.t!=='plain'?'blk:'+(it.was.t2?it.was.t+'+'+it.was.t2:it.was.t):'rot'):")
r("function pinKey(o,kind,it){","function pinKey(o,kind,it){if(kind&&kind.slice(0,4)==='blk:'&&!o.pins[kind]){const b=kind.slice(4);pinKey(o,b,null);const s=o.pins[b];if(!s)return'rot';o.pins[kind]=gfDark(s);if(o.pins[b+'r'])o.pins[kind+'r']=gfDark(o.pins[b+'r']);if(o.pins[b+'l'])o.pins[kind+'l']=gfDark(o.pins[b+'l']);}")
r("if(BOSS&&BOSS.rotten)g.pins=g.pins.concat(","if(godF()&&!TIPHOLD){run.gs={};g.pins=g.pins.concat(refill(g.pins,gfTake(GF.start).map(gfBlack)).map(p=>{p.v=4;return p;}));gfPlan();}\n  if(BOSS&&BOSS.rotten)g.pins=g.pins.concat(")
r("function tgtOf(i){","function tgtOf(i){if(run&&run.god19&&i===17){const D=diffOf(run);return Math.round(GF.HP*(1+(D.step||0)*2.5)/50)*50;}")
r("const kindName=gi=>('Game '+(gi+1));","const kindName=gi=>run&&run.god19&&gi===17?'The last game':('Game '+(gi+1));")
# its ball knocks a pin back to the start with half its worth
r("  let bared=0;if(BOSS&&BOSS.bare)","  if(godF()&&rivaled.length)for(const p of fresh){const o=rivaled.find(q=>q.item===p.item);if(o){p.v=Math.max(p.v,o.v>>1);p.rb=p.v>1;}}\n  let bared=0;if(BOSS&&BOSS.bare)")
# a pin made to cross (Runaway, Fuse, Rent) slips past it and stays yours
r("broke.map(p=>p.item&&(p.item.rot||p.item.duck)?p:","broke.map(p=>p.item&&(p.item.rot||p.item.duck||godF()&&gfSlips(p.item))?p:")
# ===== flow =====
r("function resolve(){const hold0","function resolve(){if(g.part!==undefined&&godF())return gfBlow();const hold0")
r("run.target>0&&!run.night&&!(BOSS&&BOSS.climb),bctx","run.target>0&&!run.night&&!(BOSS&&BOSS.climb)&&!godF(),bctx")
r("if(!last&&run.target>0&&!run.night&&!(BOSS&&BOSS.climb)&&total()+net>=run.target)last=true;","if(!last&&run.target>0&&!run.night&&!(BOSS&&BOSS.climb)&&!godF()&&total()+net>=run.target)last=true;")
r("run.target>0&&!run.night&&!(BOSS&&BOSS.climb)&&total()>=run.target))return 0;","run.target>0&&!run.night&&!(BOSS&&BOSS.climb)&&!godF()&&total()>=run.target))return 0;")
r("function endGame(){tallyDone();$('gameWon').classList.remove('on');const t=total(),won=t>=run.target||!!run.night,","function endGame(){tallyDone();$('gameWon').classList.remove('on');const t=total(),won=t>=run.target&&(!godF()||!!g.hitEye)||!!run.night,")
r("const nx=won&&final&&!BOTPAGE?showChamp:showOver;","const nx=won&&final&&!run.god19&&!GFSKIP?gfOpen:won&&final&&!BOTPAGE?showChamp:showOver;if(run.god19&&!BOTPAGE){gfAfter(won);return;}")
before("function endGame(){","let GFSKIP=false;\n")
r("function stageOf(gi){return","function stageOf(gi){if(run&&run.god19)return'rec';return")   # the god's own red, on a reload too
r("function scoreHelp(){ballCardOff();","function scoreHelp(){if(run&&run.god19&&(g.pw||!$('toast').querySelector('strong')))return;ballCardOff();")   # the ball scores differently at the eye

r("function stepAnim(dt){const S=g.step;","function stepAnim(dt){const S=g.step;const GR=S.rv&&godF();")
r("const a=Math.min(1,S.t/.35),e=a*a*(3-2*a),b=clamp((S.t-(S.sweep||S.rv?.75:.3))/.3,0,1);","const a=clamp((S.t-(GR?GF.roll:0))/.35,0,1),e=a*a*(3-2*a),b=clamp((S.t-(GR?GF.roll+.1:S.sweep||S.rv?.75:.3))/.3,0,1);")
r("if(S.rv){const u=clamp(S.t/.7,0,1);S.rv.y=G.SY-(G.SY-G.BACK+20)*u;}","if(GR){const u=clamp(S.t/GF.roll,0,1);S.rv.y=typeof GODSC!=='undefined'&&GODSC.bowlY?GODSC.bowlY(u):G.BACK-20+(G.SY-G.BACK+60)*u*u;if(!S.gs){S.gs=1;gfPlay('bowlback');}}else if(S.rv){const u=clamp(S.t/.7,0,1);S.rv.y=G.SY-(G.SY-G.BACK+20)*u;}")
r("const hit=S.rv&&S.rv.y<=p.y0+20;","const hit=S.rv&&(GR?S.rv.y>=p.y0-10:S.rv.y<=p.y0+20);if(hit&&GR&&!p.rvHit)gfPlay('crush');")
r("if(S.t>=(S.sweep||S.rv?1.05:.65)){","if(S.t>=(GR?GF.roll+.45:S.sweep||S.rv?1.05:.65)){")
r("g.pins=S.pins;g.step=null;g.mode='aim';g.ready=false;","g.pins=S.pins;g.step=null;gfPlan();if(godF()&&g.frame>=GF.EYE&&!g.pw){gfGather();return;}g.mode='aim';g.ready=false;")
r("if(g.sim.done){g.mode='settle';g.wait=.55;sndRollStop();}}","if(g.pw&&godF()&&g.et===undefined&&g.sim.ball.y<G.BACK+10&&!g.sim.ball.gutter)g.et=lastT/1000;\n    if(g.sim.done){sndRollStop();if(g.pw&&godF()){const p=gfPart();if(g.et===undefined)g.et=lastT/1000;g.leap={t:p?0:9,part:p,X:gfBallX(g.sim.ball.x),ex:gfEyeX(g.et)};g.mode='leap';}else{g.mode='settle';g.wait=.55;}}}\n  else if(g.mode==='leap')gfLeap(dt);\n  else if(g.mode==='gather')gfGatherTick(dt);")
r("if(!notRot(p))","if(!notRot(p))",s.count("if(!notRot(p))")) if s.count("if(!notRot(p))") else None
# a pin that crosses is remembered, in every game of the run
r("function topBroke(st){","function topBroke(st){if(st)for(const p of st.broke)if(!(godF()&&gfSlips(p.item)))gfKeep(p.item);")
r("GODFLASH=lastT;}}","GODFLASH=lastT;}else if(godF()&&g.frame+1<=GF.LINE&&g.frame+2+(burn?1:0)>GF.LINE){GODFLASH=lastT;gfPlay('climb');$('toast').insertAdjacentHTML('beforeend','<p class=\"god\">The red line climbed a row.</p>');g.toast=g.toast||'x';g.toastT=Math.max(g.toastT,2.4);g.toastHold=true;}\n   if(godF()&&g.frame+1<=3&&g.frame+2+(burn?1:0)>3){gfMusic(2);gfPlay('open');$('toast').insertAdjacentHTML('beforeend','<p class=\"god\">Now it bowls back. After your throw, its ball takes the red strip and halves every pin it hits.</p>');g.toast=g.toast||'x';g.toastT=Math.max(g.toastT,2.8);g.toastHold=true;}\n   if(godF()&&st&&st.broke.some(p=>p.item&&!p.item.rot&&!p.item.duck&&!gfSlips(p.item)))gfPlay('goblack');}")
r("function gfGather(){","function gfGather(){gfMusic(3);")
# saved with the game: the power, the freed pins, what it kept
r("g:{phase:g.phase,","g:{pw:g.pw,hitEye:!!g.hitEye,freed:g.freed||0,phase:g.phase,")
r("Object.assign(g,{holds:q.holds===undefined?3:q.holds,","Object.assign(g,{pw:q.pw,hitEye:!!q.hitEye,freed:q.freed||0,holds:q.holds===undefined?3:q.holds,")
r("rot:p.item&&p.item.rot?1:undefined,","rot:p.item&&p.item.rot?1:undefined,was:p.item&&p.item.was||undefined,")
r("o.rot?{t:'plain',rot:1,lv:1,pw:[]}:","o.rot?{t:'plain',rot:1,lv:1,pw:[],was:o.was}:")
r("notes.push('Rotten pin −'+n)","notes.push((BOSS&&BOSS.black?'Black pins −':'Rotten pin −')+n)")
r("const rot=!notRot(p);g.live=(g.live||0)+(rot?-p.v:p.v);","const free=godF()&&!!g.pw,rot=!notRot(p)&&!free;g.live=(g.live||0)+(free?0:rot?-p.v:p.v);")   # in the last act a black pin knocked loose is a gain
r("liveScore(p.v);liveCard(p.v);}","if(!free){liveScore(p.v);liveCard(p.v);}else gfPlay('freed',{n:1});}")
# ===== the picture =====
r("  if(fx)drawFx(cm);else c.drawImage(hallBg(o,cm,hg).cv,0,0);","  GFO=o;const GS=godF()&&lane&&typeof GODSC!=='undefined'?gfState():null;\n  if(GS)GODSC.back(c,cm,GS);else if(fx)drawFx(cm);else c.drawImage(hallBg(o,cm,hg).cv,0,0);")
r("  if(!fx)hallLive(o,cm,hg,(lastT-HALL.t0)/1000);\n  drawClosed(o,cm);drawRival(o,cm);\n  {const ly=LINEY();","  if(!fx&&!GS)hallLive(o,cm,hg,(lastT-HALL.t0)/1000);\n  if(!GS){drawClosed(o,cm);drawRival(o,cm);}\n  if(!GS){const ly=LINEY();")
r("  drawFellFx(o,cm);drawRivalBall(o,cm);","  drawFellFx(o,cm);if(!GS)drawRivalBall(o,cm);")
before("  drawGodEye(o,cm);\n","  if(GS){gfDraw(cm);GODSC.front(c,cm,GS);gfCharge(cm);}\n")
r("function draw(){\n","function draw(){\n  gfBar();\n")
# a black pin says what hitting it does: a loss while it is the god's, a gain once you bowl at the eye
r("pv>1&&g.mode!=='roll'&&g.mode!=='settle'){const s=String(pv),","(pv>1||gfRot(p))&&g.mode!=='roll'&&g.mode!=='settle'){const s=gfRot(p)?gfSign(pv):String(pv),")
r("(p.k===LK()||p.stand)?'#ff6a52':p.v>=4?'#ffd866':'#fff2d8',tn=fxTint(p)","gfRot(p)?(g.pw?'#6ee08a':'#ff5a4a'):(p.k===LK()||p.stand)?'#ff6a52':p.v>=4?'#ffd866':'#fff2d8',tn=fxTint(p)")
r("pv=p.show!==undefined?p.show:p.v,str=String(pv),sx=","pv=p.show!==undefined?p.show:p.v,str=gfRot(p)?gfSign(pv):String(pv),sx=")
r("q.fillStyle=tn?FXE:zz?'#a9b8ff':(p.k===LK()","q.fillStyle=tn?FXE:gfRot(p)?(g.pw?'#6ee08a':'#ff5a4a'):zz?'#a9b8ff':(p.k===LK()")
# ===== the lab: its own saves and sheet =====
r("k.indexOf('advten-')===0&&k.indexOf('advten-god-')!==0?'advten-god-'+k.slice(7):k","k.indexOf('advten-')===0&&k.indexOf('advten-gf-')!==0?'advten-gf-'+k.slice(7):k")
r('<title>The last game · Temperance Lanes</title>','<title>The god under the lanes · Temperance Lanes</title>')
a=s.index('<style>\n#labSheet .box{gap:9px');b=s.index('</div></div>\n',s.index('id="labSheet"',a))+len('</div></div>\n');s=s[:a]+rd(H+'/setup_fight.html').rstrip('\n')+'\n'+s[b:]
a=s.index("// ---------- the last game's set-up sheet");b=s.index("$('labGo').addEventListener('click',labStart);",a)+len("$('labGo').addEventListener('click',labStart);")
s=s[:a]+rd(H+'/setup_fight.js').replace('{__RACKS__}',rd(H+'/racks.js').strip())+s[b:]
r("var LABPICK={boss:'godline',rack:'growers'};","var LABPICK={rack:'growers',at:'cut'};")
r("run.bosses[5]=LABPICK.boss;","run.bosses[5]=LABPICK.boss||run.bosses[5];run.lost=GLOST[LABPICK.rack].map(a=>({t:a[0],lv:a[1]}));")
r("run.seen.push('last game: '+BOSSES[LABPICK.boss].name+', '+K.name);","run.seen.push('god fight, '+K.name);")
css="""#godcut{position:fixed;inset:0;z-index:200;background:#000}
#champGod{margin:4px 0 0;font:400 15px/1.3 var(--body);color:#ffb088}#godhp{display:none}body.gf .goal>*{visibility:hidden}body.gf .goal{position:relative}body.gf #godhp{display:flex;visibility:visible;position:absolute;inset:0 14px;align-items:center;gap:8px}body.gf3 #camBtn,body.gf3 #lens,body.gf3 #zoomBtn{visibility:hidden}
#godhp i{flex:1;height:14px;border:2px solid #2a0c0c;border-radius:2px;background:#1a0808;position:relative;overflow:hidden;box-shadow:0 0 0 2px #8a1812}#godhp i u,#godhp i s{position:absolute;left:0;top:0;bottom:0;width:100%}#godhp i u{background:#ffb088;transition:width .7s steps(14) .35s}#godhp i s{background:linear-gradient(180deg,#ff5a3a 0 4px,#d02c1e 4px 8px,#8a1812 8px)}
#godhp b{min-width:44px;text-align:right;font:500 20px/1 var(--num);color:#ffb088;font-variant-numeric:tabular-nums}
body.gf .toast,body.gf[data-card=top] .toast.ball,body.gf[data-card=top] .toast.ball:has(p.bd),body.gf[data-card=top] .toast.ball:has(p.god),body.gf[data-card=top] .toast.ball:has(p.god):has(p.bd){top:56%;transform:translateY(-50%)}
"""
r("#labLine{min-height",css+"#labLine{min-height")
r("g:{pw:g.pw,","g:{eye:GCL,pw:g.pw,")
r("g.pins=q.pins.filter(o=>o.duck||o.rot","if(run.god19){GCL=q.eye||0;GCP=lastT;}g.pins=q.pins.filter(o=>o.duck||o.rot")
r("    else if(d.screen==='thrown'&&","    else if(d.screen==='godopen'){g.mode='over';g.toastT=0;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>gfOpen());else gfOpen();}   // closed during the opening: it plays again\n    else if(d.screen==='godend'){g.mode='over';g.toastT=0;if(total()>=run.target&&g.hitEye)GFS.dead=-1e5;g.endWait=.4;g.wonAt=null;}   // closed after the last ball: what it did stands\n    else if(d.screen==='thrown'&&")
r("    return true;}catch(e){console.error(e);clearSave();return false;}}","    if(run.god19&&d.screen!=='godend')gfMusic(gfAct(gfFrame()));\n    return true;}catch(e){console.error(e);clearSave();return false;}}")
r("function bigPin(H,key,pw,opt){","function bigPin(H,key,pw,opt){if(key.slice(0,4)==='blk:'){const s=bigPin(H,key.slice(4),pw,opt);return Object.assign({},s,{cv:gfDark(s.cv)});}")
r("DOZE=asleep(q);let ht;try{ht=itemInfo(q.item,30,`<small>worth ${q.v}</small>`);}","DOZE=asleep(q);let ht;try{ht=gfRot(q)?gfCard(q):itemInfo(q.item,30,`<small>worth ${q.v}</small>`);}")
r("'Temperance Lanes Grown pins lab log (labs/grown-pins/, 10 December, night; docs/design/grown/).'","'Temperance Lanes, the god under the lanes (labs/god-fight/, 24 December; docs/design/god-fight.md). The last three throws of its game are at the eye.'")
r("burn=(!run.gear.guard)&&","burn=!(godF()&&g.frame+1>=GF.EYE)&&(!run.gear.guard)&&")   # a gutter ball never costs a throw at the eye
r("else{saveRun('aim');if(BOSS&&","else{saveRun('aim');if(run.god19){if(g.frame===0&&!g.frames[0].balls.length)setTimeout(()=>{if(godF()&&g.mode==='aim'&&g.frame===0)gfSayOpen();},300);}else if(BOSS&&")   # no boss card on the way back in
r("const can=!!(g&&g.mode==='aim');if(!can)THOLD","const can=!!(g&&g.mode==='aim'&&!(run&&run.god19&&g.pw));if(!can)THOLD")   # nothing advances in front of the eye
# ===== the parts =====
opt=lambda f:rd(H+'/'+f) if os.path.exists(H+'/'+f) else ''
ART={}
AD=R+'/assets/pixellab/god-fight/reduced'
if os.path.isdir(AD):
    for f in sorted(os.listdir(AD)):
        if f.endswith('.png'):ART[f[:-4]]='data:image/png;base64,'+base64.b64encode(open(AD+'/'+f,'rb').read()).decode()
parts='<script>window.GODART={};for(const [k,u] of Object.entries('+json.dumps(ART)+')){const i=new Image();i.src=u;GODART[k]=i;}</script>\n<script>\n'+opt('scene.js')+'\n</script>\n<script>\n'+opt('cut.js')+'\n</script>\n<script>\n'+opt('end.js')+'\n</script>\n<script>\n'+opt('sound.js')+'\n</script>\n'
i=s.rindex('</body>');s=s[:i]+parts+s[i:]
os.makedirs(os.path.dirname(OUT),exist_ok=True);open(OUT,'w',encoding='utf8').write(s);print('labs/god-fight/index.html',len(s)//1024,'KB','scene' if opt('scene.js') else '-','cut' if opt('cut.js') else '-','sound' if opt('sound.js') else '-',list(ART))
