#!/usr/bin/env python3
"""Builds labs/god-rounds/index.html: four versions of the god fight to compare, on top of labs/god-fight/. usage: python3 tools/god/build_fight.py && python3 tools/god/build_rounds.py"""
import os,re,subprocess
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';rd=lambda f:open(f,encoding='utf8').read()
s=rd(R+'/labs/god-fight/index.html')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:130]);s=s.replace(a,b)
subprocess.run(['node','--check',H+'/rounds.js'],check=True)
r("let GODSAID='';",rd(H+'/rounds.js')+"let GODSAID='';")
for m in re.findall(r"'advten-[a-z]+-'\+k\.slice\(7\)",s)[:1]:
    p=m[1:m.index("'+")];s=s.replace(m,"'advten-gr-'+k.slice(7)").replace("k.indexOf('"+p+"')!==0","k.indexOf('advten-gr-')!==0")
s=re.sub(r'<title>[^<]*</title>','<title>Four god fights · Temperance Lanes</title>',s,count=1)
# ===== rules =====
r("function total(){","function total(){if(g&&g.k2)return g.k2.dmg;")
r("function ballsLeftMax(){","function ballsLeftMax(){if(g&&g.k2)return 79;")
r("else if(BOSS.god==='fight'){if(f>GF.LINE)","else if(BOSS.god==='fight'){if(g&&g.k2?g.k2.line:f>GF.LINE)")
r("const gfStrip=f=>{","const gfStrip=f=>{if(g&&g.k2)return k2Strip(f);")
r("function gfPlan(){","function gfPlan(){if(g&&g.k2)return;")
r("if(ROT.length){const n=ROT","if(ROT.length&&g&&g.k2){const n=ROT.reduce((a,p)=>a+p.v,0);flat+=n;notes.push((ROT.length>1?ROT.length+' pins back +':'A pin back +')+n);}\n  else if(ROT.length){const n=ROT")
# a pin it takes is black until you knock it down; then it is yours again
r("  const back=fell.concat(BOSS&&BOSS.oneway?","""  const K2=!!(typeof g!=='undefined'&&g&&g.k2),taken2=p=>({item:Object.assign(gfBlack({t:p.item.t,lv:p.item.lv||1,t2:p.item.t2,lv2:p.item.lv2,own:run.rack.indexOf(p.item)}))});
  if(K2){fell=fell.map(p=>p.item&&p.item.rot&&p.item.was&&run.rack[p.item.was.own]?Object.assign({},p,{item:run.rack[p.item.was.own]}):p).filter(p=>!(p.item&&p.item.rot));}const brk=K2?broke.map(p=>p.item&&!p.item.rot&&!p.item.duck&&!gfSlips(p.item)?taken2(p):p):broke;
  const back=fell.concat(BOSS&&BOSS.oneway?""")
r("BOSS&&BOSS.black?broke.map(p=>p.item&&","BOSS&&BOSS.black?brk.map(p=>p.item&&")
r("broke,swept,rivaled).map(p=>p.item)","broke,swept,K2&&g.k2.m==='last'?rivaled.map(p=>p.item&&!p.item.rot&&!p.item.duck?taken2(p):p):rivaled).map(p=>p.item)")
r("burn=!(godF()&&g.frame+1>=GF.EYE)&&","burn=!(godF()&&(g.k2||g.frame+1>=GF.EYE))&&")
r("const f=g.frames[g.frame];f.balls.push(net);","const f=g.frames[g.frame];f.balls.push(net);if(g.k2)k2Ball(net,fell,st);")
r("else if(godF()&&g.frame+1<=GF.LINE&&","else if(godF()&&!g.k2&&g.frame+1<=GF.LINE&&")
r("if(godF()&&g.frame+1<=3&&","if(g.k2){const w=k2Note(net);if(w){$('toast').insertAdjacentHTML('beforeend','<p class=\"god\">'+w+'</p>');g.toast=g.toast||'x';g.toastT=Math.max(g.toastT,1.6);g.toastHold=true;}}\n   if(godF()&&!g.k2&&g.frame+1<=3&&")
r("g.pins=S.pins;g.step=null;gfPlan();if(godF()&&g.frame>=GF.EYE&&!g.pw){gfGather();return;}","g.pins=S.pins;g.step=null;if(g.k2){if(k2Next())return;board();}else gfPlan();if(godF()&&!g.k2&&g.frame>=GF.EYE&&!g.pw){gfGather();return;}")
r("function stepAnim(dt){const S=g.step;","function stepAnim(dt){const S=g.step;if(g.k2&&g.k2.m==='rally'&&S.rv&&S.t<GF.roll){S.t=GF.roll;S.gs=1;}")
r("rv=BOSS&&(BOSS.rival||BOSS.god==='fight')&&rivalAt(ballNo-1)","rv=BOSS&&(BOSS.rival||BOSS.god==='fight')&&!(g&&g.k2&&g.k2.m==='rally'&&g.k2.hit)&&rivalAt(ballNo-1)")
r("rv=BOSS&&(BOSS.rival||BOSS.god==='fight')&&rivalAt(g.frame)","rv=BOSS&&(BOSS.rival||BOSS.god==='fight')&&!(g.k2&&g.k2.m==='rally'&&g.k2.hit)&&rivalAt(g.frame)")
r("r.notes.push('Rival ball: '+plural(st.rivaled.length,'pin'))","r.notes.push((g.k2?'Its ball: ':'Rival ball: ')+plural(st.rivaled.length,'pin'))")
# ===== the eye =====
r("if(part)g.hitEye=true;","if(part)g.hitEye=true;if(g.k2){k2Struck(dmg);g.k2.back=(g.k2.back||[]).concat(fell.map(p=>p.item.was).filter(Boolean));}")
r("last=dead||g.frame>=ballsLeftMax()-1;\n  if(last){","last=dead||g.frame>=ballsLeftMax()-1;\n  if(g.k2){if(dead){g.pins=left;k2End(true);return;}g.frame++;g.pins=left;if(g.k2.shots>0)g.pins=gfGuards();else if(!k2Shut())return;g.et=undefined;g.mode='aim';g.ready=false;g.t0=performance.now();board();topBar();hint();setBtn();saveRun('aim');return;}\n  if(last){")
r("${g.frame<ballsLeftMax()-1&&!(part&&total()>=run.target)?` The ball hits for ${g.pw} now.`:''}","${!g.k2&&g.frame<ballsLeftMax()-1&&!(part&&total()>=run.target)?` The ball hits for ${g.pw} now.`:''}")
# ===== picture =====
r("const f=gfFrame(),act=g.gath||g.pw?3:gfAct(f),","const f=gfFrame(),act=g.gath||g.pw?3:g.k2?(g.k2.round>1||g.k2.m==='rally'?2:1):gfAct(f),")
r("S.bowl={c:g.step.rv.c,u:clamp(g.step.t/GF.roll,0,1)};return S;}","S.bowl={c:g.step.rv.c,u:clamp(g.step.t/GF.roll,0,1)};if(g.k2)k2State(S);return S;}")
r("gfSign=v=>(g.pw?'+':'-')+v","gfSign=v=>(g.pw||g.k2?'+':'-')+v")
r("col=gfRot(p)?(g.pw?'#6ee08a'","col=gfRot(p)?(g.pw||g.k2?'#6ee08a'")
r("<p>${g.pw?'This pin was yours. Knock it loose","<p>${g.k2&&!g.pw?(w?'This pin is yours. Knock it down to get it back, and its worth goes into your ball.':'The god has this pin. Knock it down and its worth goes into your ball.'):g.pw?'This pin was yours. Knock it loose")
r("function gfCharge(cm){","function gfCharge(cm){if(g.k2){k2Meter();return;}")
r("  gfRings();\n","  gfRings();if(g.k2)k2Draw(cm);\n")
r("function board(){let h='';","function board(){if(g&&g.k2){k2Hud();return;}$('board').classList.remove('k2');let h='';")
r("left=clamp(HP-Math.round(liveTot()),0,HP)","left=clamp(HP-Math.round(g.k2?total():liveTot()),0,HP)")
# ===== flow =====
r("g:{eye:GCL,pw:g.pw,","g:{k2:g.k2?Object.assign({},g.k2,{keep:g.k2.keep?g.k2.keep.map(p=>({c:p.c,k:p.k,v:p.v,stand:p.stand,shield:p.shield,w:p.w,b:p.b,wk:p.wk,i:p.item.rot?-1:run.rack.indexOf(p.item),was:p.item.was})):null,took:[]}):undefined,eye:GCL,pw:g.pw,")
r("Object.assign(g,{pw:q.pw,","if(q.k2){g.k2=q.k2;g.k2.took=[];if(g.k2.keep)g.k2.keep=g.k2.keep.map(o=>Object.assign({},o,{item:o.i<0?gfBlack(o.was):run.rack[o.i]}));if(g.k2.thr)g.k2.thr={c:g.k2.thr.c,t:null,done:false};if(g.k2.m==='rally'&&d.screen==='thrown')d.screen='aim';run.target=k2Lvl(k2F().hp);}Object.assign(g,{pw:q.pw,")
r("if(godF()&&!TIPHOLD){run.gs={};","if(godF()&&!TIPHOLD&&!run.k2on){run.gs={};")
r("  if(g.endWait>0){g.endWait-=dt;if(g.wonAt","  if(g.k2)k2Tick(dt);\n  if(g.endWait>0){g.endWait-=dt;if(g.wonAt")
r("else if(g.mode==='settle'){g.wait-=dt;if(g.wait<=0)resolve();}","else if(g.mode==='settle'){if(g.k2&&g.k2.m==='rally'&&g.k2.thr&&!g.k2.thr.done)g.wait=Math.max(g.wait,.25);g.wait-=dt;if(g.wait<=0)resolve();}")
r("run.freed=[];GFS={act:0","run.freed=[];run.k2on=1;GFS={act:0")
r("startGame();g.toast=null;g.toastT=0;gfMusic(1);saveRun('aim');gfSayOpen();","startGame();k2Open0();g.toast=null;g.toastT=0;gfMusic(1);saveRun('aim');gfSayOpen();")
r("const gfSayOpen=()=>","const gfSayOpen=()=>g.k2?k2Say():")
r("'You won the league, but the god under the lanes is still awake. It had '+Math.max(1,run.target-total())+' health left.'","(g.k2?k2F().lose+' ':'You won the league, but the god under the lanes is still awake. ')+'It had '+Math.max(1,run.target-total())+' health left.'")
# ===== losing has its own film, then her page =====
r("const F=won&&typeof GODEND!=='undefined'?GODEND:null;gfFilm(F,()=>{gfMusic(0);","const F=won?(typeof GODEND!=='undefined'?GODEND:null):typeof GODLOSE!=='undefined'?GODLOSE:null;gfFilm(F,()=>{if(!won&&g.k2&&typeof GODNOTE!=='undefined'&&!BOTPAGE&&!run.noted){run.noted=1;const go=()=>gfAfterCard(won);k2Note0('after',go);return;}gfAfterCard(won);});}\nfunction gfAfterCard(won){{gfMusic(0);")
r("fitEg($('champ').firstElementChild);});}","fitEg($('champ').firstElementChild);}}")
i=s.rindex("const GODEND=");i=s.index("</script>",i);s=s[:i]+"\n"+rd(H+"/notes.js")+"\n"+rd(H+"/lose.js")+"\n"+s[i:]
# ===== the sheet =====
a=s.index('<h3>Your rack</h3><div id="labRack">');s=s[:a]+'<div id="k2Fights"></div>'+s[a:]
s=s.replace('<div class="sheet" id="labSheet" hidden>',rd(H+'/rounds_setup.html')+'<div class="sheet" id="labSheet" hidden>',1)
r("<h2>The god under the lanes</h2>","<h2>Four god fights</h2>")
r('<button id="labWin" type="button">Win game 18 first</button><button class="main" id="labGo" type="button">Play it all</button></div><div class="row"><button id="labFight" type="button">The fight</button><button id="labEye" type="button">The eye</button><button id="labEnd" type="button">The ending</button></div>','<button id="labGo" type="button">With the opening</button><button class="main" id="labFight" type="button">Fight</button></div><div hidden><button id="labWin" type="button"></button><button id="labEye" type="button"></button><button id="labEnd" type="button"></button></div>')
r("function labRender(){$('labLine').innerHTML='You have just won the league with one of these racks. Every pin that crossed the red line on the way is down there.';","function labRender(){$('k2Fights').innerHTML=Object.keys(FIGHTS).map(k=>`<button type=\"button\" data-k=\"${k}\" aria-pressed=\"${K2PICK===k}\">${FIGHTS[k].name}</button>`).join('');$('labLine').textContent=FIGHTS[K2PICK].say.join(' ');")
r("$('labRack').addEventListener('click',","$('k2Fights').addEventListener('click',e=>{const b=e.target.closest('button');if(b){K2PICK=b.dataset.k;try{LSX.setItem('advten-k2',K2PICK);}catch(_){}labRender();}});try{const q=LSX.getItem('advten-k2');if(FIGHTS[q])K2PICK=q;}catch(_){}\n$('labRack').addEventListener('click',")
r("'Temperance Lanes, the god under the lanes (labs/god-fight/, 24 December; docs/design/god-fight.md). The last three throws of its game are at the eye.'","'Temperance Lanes, four god fights (labs/god-rounds/, 24 December; docs/design/god-rounds.md). Last fight '+(g&&g.k2?FIGHTS[g.k2.m].name+', harm done '+g.k2.dmg+' of '+run.target+', '+(g.k2.lost?'lost':g.mode==='over'?'won':'not finished'):'none')+'.'")
os.makedirs(R+'/labs/god-rounds',exist_ok=True);open(R+'/labs/god-rounds/index.html','w',encoding='utf8').write(s);print('labs/god-rounds/index.html',len(s)//1024,'KB')
