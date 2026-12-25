#!/usr/bin/env python3
"""Builds labs/god-fight-2/index.html: the god fight, second round (two versions), on top of labs/god-fight/. usage: python3 tools/god/build_fight.py && python3 tools/god/build_round2.py [OUT]"""
import os,re,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';rd=lambda f:open(f,encoding='utf8').read();OUT=sys.argv[1] if len(sys.argv)>1 else R+'/labs/god-fight-2/index.html'
s=rd(R+'/labs/god-fight/index.html')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:130]);s=s.replace(a,b)
opt=lambda f,d='':rd(H+'/'+f) if os.path.exists(H+'/'+f) else d
for f in('round2','lose'):subprocess.run(['node','--check',H+'/'+f+'.js'],check=True)
r("let GODSAID='';",rd(H+'/round2.js')+"let GODSAID='';")
for m in re.findall(r"'advten-[a-z]+-'\+k\.slice\(7\)",s)[:1]:
    p=m[1:m.index("'+")];s=s.replace(m,"'advten-g2-'+k.slice(7)").replace("k.indexOf('"+p+"')!==0","k.indexOf('advten-g2-')!==0")
s=re.sub(r'<title>[^<]*</title>','<title>The god fight, round two · Temperance Lanes</title>',s,count=1)
# ===== rules =====
r("function tgtOf(i){if(run&&run.god19&&i===17){","function tgtOf(i){if(run&&run.god19&&i===17){if(run.k3on)return Math.round(FIGHTS[g&&g.k3?g.k3.m:K2PICK].hp*(1+(diffOf(run).step||0)*2.5)/50)*50;")
r("else if(BOSS.god==='fight'){if(f>GF.LINE)","else if(BOSS.god==='fight'){if(f>(g&&g.k3?k3F().line:GF.LINE))")
r("const gfStrip=f=>{","const gfStrip=f=>{if(g&&g.k3)return k3Strip(f);")
r("if(S.t>=(GR?GF.roll+.45:","if(S.t>=(g.k3&&(g.k3.on==='line'||g.k3.on==='pull')?Math.max(.65,K3LEN(g.k3.on)):GR?GF.roll+.45:")
r("function gfPlan(){","function gfPlan(){if(g&&g.k3)return;")
r("const gfEyeX=t=>","const gfEyeX=t=>g&&g.k3?k3X():")
r("rush:!!run.gear.rush,","rush:!!run.gear.rush||!!(g.k3&&g.k3.on==='pull'),")
r("if(ROT.length){const n=ROT","if(ROT.length&&g&&g.k3){const n=ROT.reduce((a,p)=>a+p.v,0);flat+=n;notes.push((ROT.length>1?ROT.length+' pins back +':'A pin back +')+n);}\n  else if(ROT.length){const n=ROT")
# a pin it takes is black until you knock it down; then it is yours again
r("  const back=fell.concat(BOSS&&BOSS.oneway?","""  const K3=!!(typeof g!=='undefined'&&g&&g.k3);
  if(K3){fell=fell.map(p=>p.item&&p.item.rot&&p.item.was&&run.rack[p.item.was.own]?Object.assign({},p,{item:run.rack[p.item.was.own]}):p).filter(p=>!(p.item&&p.item.rot));}const brk=K3?broke.map(p=>p.item&&!p.item.rot&&!p.item.duck&&!gfSlips(p.item)?{item:k3Taken(p)}:p):broke;
  const back=fell.concat(BOSS&&BOSS.oneway?""")
r("BOSS&&BOSS.black?broke.map(p=>p.item&&","BOSS&&BOSS.black?brk.map(p=>p.item&&")
r("else if(godF()&&g.frame+1<=GF.LINE&&","else if(godF()&&!g.k3&&g.frame+1<=GF.LINE&&")
r("if(godF()&&g.frame+1<=3&&","if(g.k3&&g.k3.on==='line'){GODFLASH=lastT;gfPlay('climb');}\n   if(g.k3&&g.frame===2)gfMusic(2);\n   if(godF()&&!g.k3&&g.frame+1<=3&&")
r("g.pins=S.pins;g.step=null;gfPlan();if(godF()&&g.frame>=GF.EYE&&!g.pw){gfGather();return;}","g.pins=S.pins;if(g.k3){g.step=null;k3After();return;}g.step=null;gfPlan();if(godF()&&g.frame>=GF.EYE&&!g.pw){gfGather();return;}")
# ===== the eye =====
r("function resolve(){if(g.part!==undefined&&godF())return gfBlow();","function resolve(){if(g.part!==undefined&&godF()&&g.pw)return gfBlow();")
r("const cost=st?st.cost:0,net=r.score-cost;","const cost=st?st.cost:0,net=k3Mult(r.score-cost);")
r("  g.last=g.trail;g.sim=null;\n  // the game's last ball","  g.last=g.trail;g.sim=null;if(g.k3){k3Said(net);g.part=undefined;if(k3Won())return;}\n  // the game's last ball")
r("if(g.pw&&godF()&&g.et===undefined&&","if((g.pw||k3Eye())&&godF()&&g.et===undefined&&")
r("if(g.sim.done){sndRollStop();if(g.pw&&godF()){","if(g.sim.done){sndRollStop();if((g.pw||k3Eye())&&godF()){")
r("function gfLeap(dt){g.leap.t+=dt;","function gfLeap(dt){g.et=undefined;g.leap.t+=dt;")
# ===== picture =====
r("S.bowl={c:g.step.rv.c,u:clamp(g.step.t/GF.roll,0,1)};return S;}","S.bowl={c:g.step.rv.c,u:clamp(g.step.t/GF.roll,0,1)};if(g.k3)k3State(S);return S;}")
r("gfSign=v=>(g.pw?'+':'-')+v","gfSign=v=>(g.pw||g.k3?'+':'-')+v")
r("col=gfRot(p)?(g.pw?'#6ee08a'","col=gfRot(p)?(g.pw||g.k3?'#6ee08a'")
r("gfRot(p)?(g.pw?'#6ee08a':'#ff5a4a'):(p.k===LK()","gfRot(p)?(g.pw||g.k3?'#6ee08a':'#ff5a4a'):(p.k===LK()",s.count("gfRot(p)?(g.pw?'#6ee08a':'#ff5a4a'):(p.k===LK()")) if "gfRot(p)?(g.pw?'#6ee08a':'#ff5a4a'):(p.k===LK()" in s else None
r("q.fillStyle=tn?FXE:gfRot(p)?(g.pw?","q.fillStyle=tn?FXE:gfRot(p)?(g.pw||g.k3?") if "q.fillStyle=tn?FXE:gfRot(p)?(g.pw?" in s else None
r("<p>${g.pw?'This pin was yours. Knock it loose","<p>${g.k3&&!g.pw?'This pin is yours. Knock it down to get it back.':g.pw?'This pin was yours. Knock it loose")
r("function gfCharge(cm){","function gfCharge(cm){if(g.k3&&!g.pw&&!g.gath)return;")
r("  gfRings();\n","  gfRings();if(g.k3)k3Rings();\n")
r("if(GS)GODSC.back(c,cm,GS);","if(GS){GODSC.back(c,cm,GS);k3Under(cm);}")
r("if(GS){gfDraw(cm);","if(GS){k3Over(cm);gfDraw(cm);")
r("if(BOSS&&BOSS.posts)for(const q0 of BOSS.posts){const q=postNow(q0);if(q)ents","if(BOSS&&BOSS.posts&&!godF())for(const q0 of BOSS.posts){const q=postNow(q0);if(q)ents")
# ===== flow =====
r("g:{eye:GCL,pw:g.pw,","g:{k3:g.k3?Object.assign({},g.k3,{hit:null}):undefined,eye:GCL,pw:g.pw,")
r("Object.assign(g,{pw:q.pw,","if(q.k3){g.k3=q.k3;g.k3.born=0;run.target=tgtOf(17);k3Posts();}else if(run.god19)k3Posts();Object.assign(g,{pw:q.pw,")
r("if(godF()&&!TIPHOLD){run.gs={};","if(godF()&&!TIPHOLD&&!run.k3on){run.gs={};")
r("  if(g.endWait>0){g.endWait-=dt;if(g.wonAt","  if(g.k3)k3Tick(dt);\n  if(g.endWait>0){g.endWait-=dt;if(g.wonAt")
r("run.freed=[];GFS={act:0","run.freed=[];run.k3on=1;GFS={act:0")
r("startGame();g.toast=null;g.toastT=0;gfMusic(1);saveRun('aim');gfSayOpen();","startGame();k3Open();g.toast=null;g.toastT=0;gfMusic(1);saveRun('aim');gfSayOpen();")
r("const gfSayOpen=()=>","const gfSayOpen=()=>g.k3?(BOTPAGE?0:k3Note('before')):")
# ===== losing has its own film, then her page =====
r("const F=won&&typeof GODEND!=='undefined'?GODEND:null;gfFilm(F,()=>{gfMusic(0);","const F=won?(typeof GODEND!=='undefined'?GODEND:null):typeof GODLOSE!=='undefined'?GODLOSE:null;gfFilm(F,()=>{if(!won&&g.k3&&!BOTPAGE&&!run.noted){run.noted=1;k3Note('after',()=>gfAfterCard(won));return;}gfAfterCard(won);});}\nfunction gfAfterCard(won){{gfMusic(0);")
r("fitEg($('champ').firstElementChild);});}","fitEg($('champ').firstElementChild);}}")
i=s.rindex("const GODEND=");i=s.index("</script>",i);s=s[:i]+"\n"+opt("notebook.js","const GODNOTE2={page:()=>{const k=document.createElement('canvas');k.width=180;k.height=300;return k;}};")+"\n"+opt("attacks.js")+"\n"+rd(H+"/notes.js")+"\n"+rd(H+"/lose.js").replace("LEN=10.7,","LEN=6.05,")+"\n"+s[i:]
# ===== the sheet =====
CSS=re.search(r'<style>.*?</style>',rd(H+'/rounds_setup.html'),re.S).group(0)
s=s.replace('<div class="sheet" id="labSheet" hidden>',CSS.replace('</style>','body.gf .toast,body.gf[data-card=top] .toast.ball,body.gf[data-card=top] .toast.ball:has(p.god){top:67%!important}#board.k3 .cell.eyef{border-color:#ff4a32;box-shadow:inset 0 -3px 0 #8a1812}</style>')+'<div class="sheet" id="labSheet" hidden>',1)
a=s.index('<h3>Your rack</h3><div id="labRack">');s=s[:a]+'<div id="k2Fights"></div>'+s[a:]
r("<h2>The god under the lanes</h2>","<h2>The god fight, round two</h2>")
r('<button id="labWin" type="button">Win game 18 first</button><button class="main" id="labGo" type="button">Play it all</button></div><div class="row"><button id="labFight" type="button">The fight</button><button id="labEye" type="button">The eye</button><button id="labEnd" type="button">The ending</button></div>','<button id="labGo" type="button">With the opening</button><button class="main" id="labFight" type="button">Fight</button></div><div hidden><button id="labWin" type="button"></button><button id="labEye" type="button"></button><button id="labEnd" type="button"></button></div>')
r("function labRender(){$('labLine').innerHTML='You have just won the league with one of these racks. Every pin that crossed the red line on the way is down there.';","function labRender(){$('k2Fights').innerHTML=Object.keys(FIGHTS).map(k=>`<button type=\"button\" data-k=\"${k}\" aria-pressed=\"${K2PICK===k}\">${FIGHTS[k].name}</button>`).join('');$('labLine').textContent=FIGHTS[K2PICK].line1;")
r("$('labRack').addEventListener('click',","$('k2Fights').addEventListener('click',e=>{const b=e.target.closest('button');if(b){K2PICK=b.dataset.k;try{LSX.setItem('advten-k2',K2PICK);}catch(_){}labRender();}});try{const q=LSX.getItem('advten-k2');if(FIGHTS[q])K2PICK=q;}catch(_){}\n$('labRack').addEventListener('click',")
r("'Temperance Lanes, the god under the lanes (labs/god-fight/, 24 December; docs/design/god-fight.md). The last three throws of its game are at the eye.'","'Temperance Lanes, the god fight, round two (labs/god-fight-2/, 24 December; docs/design/god-fight-2.md). Last fight '+(g&&g.k3?FIGHTS[g.k3.m].name+', '+total()+' of '+run.target+', '+(g.mode==='over'?total()>=run.target&&g.hitEye?'won':'lost':'not finished'):'none')+'.'")
os.makedirs(os.path.dirname(OUT),exist_ok=True);open(OUT,'w',encoding='utf8').write(s);print(OUT,len(s)//1024,'KB')
