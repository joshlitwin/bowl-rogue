#!/usr/bin/env python3
"""Builds labs/last-game/index.html: the last game of a run against an ancient god, on top of the New pins lab's page (it has the black pins). Three gods to compare; nothing is in the game.
Every edit must match exactly once. usage: python3 tools/new-pins/build.py && python3 tools/god/build.py"""
import json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';sys.path.insert(0,H)
import eye
NEW=R+'/tools/new-pins';OUT=R+'/labs/last-game/index.html'
rd=lambda f:open(f,encoding='utf8').read()
s=rd(R+'/labs/archive/new-pins/index.html')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
def after(a,b):r(a,a+b)
def before(a,b):r(a,b+a)
# ===== the three gods =====
before("  oneway:{name:'One way'","""  godline:{name:'The red line moves',god:'line',black:true,kills:'hold'},
  godfaces:{name:'Three faces',god:'faces',kills:'plan'},
  godtake:{name:'Tribute',god:'take',kills:'bigpin'},
""")
r("function advance(left,fell,rnd,ballNo,ctx){ctx=",rd(H+'/rules.js')+"function advance0(left,fell,rnd,ballNo,ctx){ctx=")
r("const back=fell.concat(BOSS&&BOSS.oneway?[]:broke,","const back=fell.concat(BOSS&&BOSS.oneway?[]:BOSS&&BOSS.black?broke.map(p=>p.item&&(p.item.rot||p.item.duck)?p:{item:{t:'plain',rot:1,lv:1,pw:[]}}):broke,")   # a pin that crosses comes back black
r("return -Math.min(16+16*l,p.v*l);}\n","return -Math.min(16+16*l,p.v*l);}\n    if(BOSS&&BOSS.black)return 0;\n")
r("if(BOSS&&BOSS.rotten){fell=fell.filter","if(BOSS&&(BOSS.rotten||BOSS.black)){fell=fell.filter")
before("  let shuffled=false;if(BOSS&&BOSS.shuffle","""  let taken=null;if(BOSS&&BOSS.god==='take'&&(godTakes(ballNo)||ctx.burn&&godTakes(ballNo+1))){const M=kept.filter(p=>!(p.item&&p.item.duck));if(M.length){taken=M.reduce((a,p)=>p.v>a.v||p.v===a.v&&p.k>a.k?p:a);kept.splice(kept.indexOf(taken),1);}}   // Tribute: the dearest standing pin leaves for the rest of the game
""")
r("tollUsed,picked,shuffled,","tollUsed,picked,taken,shuffled,")
r("(lx||0)+(ctx&&ctx.forf||0));   // forf","(lx||0)+(ctx&&ctx.forf||0)+godUp());   // forf")
r("lantern(p,up)+pennant(p,up));if(BOSS&&BOSS.cold)","lantern(p,up)+pennant(p,up)+godUp());if(BOSS&&BOSS.cold)")
# ===== the flow: its rule is set as a game opens, after every ball and after a look ahead =====
r("else if(BOSS)delete BOSS.side;   // One side","else if(BOSS)delete BOSS.side;if(!TIPHOLD)run.god=0;godAct(1);   // One side")
r("if(d.boss&&BOSS){BOSS.tent=d.boss.tent;","godAct((d.g.frame||0)+1);if(d.boss&&BOSS){BOSS.tent=d.boss.tent;")
r("  if(st)tipsResolve(fell,left,st,r);\n","""  if(st&&st.taken)run.god=(run.god||0)+1;
  {const w=godSays(g.frame+1,g.frame+2+(burn?1:0),st);GODSAID=w;if(w){$('toast').insertAdjacentHTML('beforeend','<p class="god">'+w+'</p>');if(!g.toast){$('toast').innerHTML='<p class="god">'+w+'</p>';g.toast='x';}g.toastT=Math.max(g.toastT,2.4);g.toastHold=true;try{SND.bossAppear();}catch(_){}GODFLASH=lastT;}}
  if(st)tipsResolve(fell,left,st,r);
""")
before("function resolve(){","let GODFLASH=-1e9;\n")
r("  st.swept.forEach(p=>{p.y0=p.y;p.swept=true;","  if(st.taken){const o=leftB.find(q=>q.item===st.taken.item);if(o){o.y0=o.y;o.y1=o.y-110;o.broke=true;o.godt=1;st.broke.push(o);}}   // it goes up into the dark\n  st.swept.forEach(p=>{p.y0=p.y;p.swept=true;")
r("p.alpha=(p.caught?1-clamp((S.t-.3)/.18,0,1):S.t<.3?1:0);","p.alpha=(p.godt?1-clamp((S.t-.2)/.4,0,1):p.caught?1-clamp((S.t-.3)/.18,0,1):S.t<.3?1:0);")
r("redPick(st.pins);g.frame+=burn?2:1;climbSet();","redPick(st.pins);g.frame+=burn?2:1;godAct(g.frame+1);climbSet();")
r("toastEl.classList.add('lastf');g.toastT=2.2;","toastEl.classList.add('lastf');g.toastT=2.2;if(GODSAID){toastEl.insertAdjacentHTML('beforeend','<p class=\"god\">'+GODSAID+'</p>');g.toastT=3.4;}")   # the last frame's card replaced the god's line
# ===== what you see: where the line goes next, which pin it wants =====
r("'#c8321f');}\n    if(BOSS&&BOSS.lastk)drawShortLine(o,cm,ly);}","""'#c8321f');}
    if(BOSS&&BOSS.god)drawGod(o,cm,ly);else if(BOSS&&BOSS.lastk)drawShortLine(o,cm,ly);}""")
before("function drawShortLine(","""// the god on the lane. The red line: thin dotted lines where it will stand, each with the frame it moves after. Tribute: an eye over the pin it wants, on the frames it takes one
function drawGod(o,cm,ly){const f=g.frame+1,fl=clamp(1-(lastT-GODFLASH)/900,0,1);if(BOSS.god==='line'){
    if(fl>0&&!still){c.globalAlpha=fl*.7;for(let d=-6;d<=6;d+=1.5){const a=cm.proj(G.L,ly+d),b=cm.proj(G.R,ly+d);plotLine(c,Math.round(a.X),Math.round(a.Y),Math.round(b.X),Math.round(b.Y),'#ff4a32');}c.globalAlpha=1;}
    for(const [k,n] of [[3,4],[2,7]])if(f<=n){const y=ADV.BACKY+k*ADV.STEP+30;for(let x=G.L;x<=G.R;x+=14){const a=cm.proj(x,y);px(c,Math.round(a.X),Math.round(a.Y),2,1,f===n?'#ff6a4a':'#8a2a20');}
      const e=cm.proj(G.R,y),X=Math.round(e.X)+3,Y=Math.round(e.Y)-3;px(c,X-1,Y-1,5,7,f===n?'#c8321f':'#3a120e');txt(c,String(n),X,Y,'#fff2d8');}}}
function drawGodEye(o,cm){if(!BOSS||BOSS.god!=='take'||g.mode!=='aim'||!godTakes(g.frame+1))return;const U=g.pins.filter(p=>!p.down&&!p.broke&&!(p.item&&p.item.duck));if(!U.length)return;const p=U.reduce((a,q)=>q.v>a.v||q.v===a.v&&q.k>a.k?q:a),a=cm.proj(p.x,p.y),X=Math.round(a.X),Y=Math.round(a.Y)-(cm.id==='lane'?33:20),b=!still&&Math.floor(lastT/1400)%4===3&&lastT%1400<140;
  px(c,X-4,Y-1,9,b?1:3,'#1a0808');px(c,X-3,Y-(b?0:2),7,b?1:5,'#1a0808');px(c,X-3,Y,7,1,'#d83a2a');if(!b){px(c,X-2,Y-1,5,3,'#ffd866');px(c,X,Y-1,1,3,'#1a0808');}}
""")
before("  if(TIP&&TIP.draw&&!sheetUp())TIP.draw(o,cm,TIP.t);","  drawGodEye(o,cm);\n")   # over the effects
# with two or three rows left a returning pin could find no spot and leave the game: a third pass stands it a little closer
r("for(const loose of [0,1]){if(put)break;","for(const loose of BOSS&&BOSS.black?[0,1,2]:[0,1]){if(put)break;");r("if(b.post)return d>=40;if(loose)return d>=40;","if(b.post)return d>=40;if(loose)return d>=(loose>1?30:40);")
# ===== its card =====
before("  oneway:{rule:","""  godline:{rule:'The red line moves up one row after frame 4, and again after frame 7. Crossing it costs you nothing, but the pin comes back black. Knocking a black pin down costs you its value.',hard:'letting pins cross',short:'<b>The red line moves up one row after frame 4, and again after frame 7.</b> A pin that crosses comes back black, and knocking a black pin down costs you its value.'},
  godfaces:{rule:()=>{const F=godFaces();return 'It brings back three bosses. '+F.map((k,i)=>'Frames '+GSPAN[i]+' are '+BOSSES[k].name+'.').join(' ');},hard:'having one plan',short:'<b>It brings back three bosses, one after the other.</b> The first rule holds for frames 1 to 3, the second for frames 4 to 6, and the third for frames 7 to 10. You see all three before you start.'},
  godtake:{rule:'After frames 3, 6 and 9 it takes your most valuable standing pin for the rest of the game. Every time it does, all your pins grow one step faster. If nothing is standing, it takes nothing.',hard:'one big pin',short:'<b>After frames 3, 6 and 9 it takes your most valuable standing pin</b> for the rest of the game. Every time it does, all your pins grow one step faster.'},
""")
r("reach ${BOSS&&BOSS.climb?tgtOf(run.game):run.target}</h3><p>${bossRule(k)}</p></div>`;","reach ${BOSS&&BOSS.climb?tgtOf(run.game):run.target}</h3><p>${k==='godfaces'?'It brings back three bosses, one after the other.':bossRule(k)}</p>${k==='godfaces'?'<ul class=\"gfl\">'+godFaces().map((f,i)=>`<li><b>${GSPAN[i]}</b> ${bossImg(f)} <span>${bossText(f)}</span></li>`).join('')+'</ul>':''}</div>`;")
r("al?'Champions of '+al:BOSSES[k].name","al?(BOSSES[k].god?'Beneath ':'Champions of ')+al:BOSSES[k].name")
r("pool=fixed?BOSS7:Object.keys(BOSSES).filter(k=>!heldBack(k))","pool=fixed?BOSS7:Object.keys(BOSSES).filter(k=>!heldBack(k)&&!BOSSES[k].god)")
GODS=['godline','godfaces','godtake'];pj=lambda d:json.dumps(d,separators=(',',':'))
r("Object.assign(TEAM,{rival:'The Bulls',","Object.assign(TEAM,{"+''.join(f"{k}:'The ancient god'," for k in GODS)+"rival:'The Bulls',")
r("oneway:{T:3,still:1},",''.join(k+":{T:3,still:1}," for k in GODS)+"oneway:{T:3,still:1},")
r("for(const k of ['rival','rotten','oneway','climb'])CR_SMALL[k]","for(const k of ['rival','rotten','oneway','climb','godline','godfaces','godtake'])CR_SMALL[k]")
M=dict(godline='line',godfaces='faces',godtake='take')
r('<script>window.BOSSART={','<script>window.BOSSART={'+pj({k:eye.url(eye.eye(64,1,M[k])) for k in GODS})[1:-1]+',')
r("// bosses: the crest (36 css px), the small icon (18) and the dimmed wall icons","Object.assign(PLB,"+pj({k:eye.idx(eye.eye(34,1,M[k])) for k in GODS})+");\n// bosses: the crest (36 css px), the small icon (18) and the dimmed wall icons")
# ===== the lab: its own saves, its own sheet, straight to game 18 =====
r("k.indexOf('advten-')===0&&k.indexOf('advten-np-')!==0?'advten-np-'+k.slice(7):k","k.indexOf('advten-')===0&&k.indexOf('advten-god-')!==0?'advten-god-'+k.slice(7):k")
r('<title>New pins lab · Temperance Lanes</title>','<title>The last game · Temperance Lanes</title>')
r(rd(NEW+'/setup.html'),rd(H+'/setup.html'));r(rd(NEW+'/setup.js'),rd(H+'/setup.js').replace('{__RACKS__}',rd(H+'/racks.js').strip()))
r("var LABPICK={pins:[],boss:'rival',at:0};","var LABPICK={boss:'godline',rack:'growers'};")
a=s.index("// the lab: the boss you picked comes first");b=s.index("function pickBosses0(){");s=s[:a]+"function pickBosses(){return pickBosses0();}\n"+s[b:]
s,n=re.subn(r"LABPICK\.pins\.forEach\(.*?if\(LABPICK\.at\)run\.game=2;","{const K=GRACKS[LABPICK.rack];run.game=17;run.cash=0;run.bosses[5]=LABPICK.boss;for(const [i,t,l,t2,l2] of K.pins)run.rack[i]=Object.assign(newItem(t),{lv:l},t2?{t2,lv2:l2}:{});for(const k of K.gear)run.gear[k]=true;run.seen.push('last game: '+BOSSES[LABPICK.boss].name+', '+K.name);}",s,flags=re.S);assert n==1,n
r("function askRun(back){if(!lenPickOn())return newRun();","function askRun(back){if(!lenPickOn())return newRun();if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',labOpen);return;}return labOpen();")
r("#labSheet .row button{flex:1}","#labSheet .row button{flex:1}\n.gfl{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px;text-align:left;font:400 14px/1.22 var(--body)}.gfl li{display:grid;grid-template-columns:52px 22px 1fr;gap:6px;align-items:center}.gfl b{color:var(--chalk)}.gfl img{width:18px;height:18px}")
os.makedirs(os.path.dirname(OUT),exist_ok=True);open(OUT,'w',encoding='utf8').write(s);print('labs/last-game/index.html',len(s)//1024,'KB')
