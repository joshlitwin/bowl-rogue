// ================= the god's game (24 December, docs/design/god-fight.md): ten frames after the last boss, in three acts =================
// 1 It wakes, frames 1 to 3 (the line climbs after 2). 2 It bowls back, frames 4 to 7. 3 You bowl at the eye, frames 8 to 10.
// Overtime's two extra frames go to the second act: three balls at the eye, whatever you carry
const gfOver=()=>!!(run&&run.gear&&run.gear.overtime);
const GF={LINE:2,get BOWL(){return gfOver()?[4,5,6,7,8]:[4,5,6];},get EYE(){return gfOver()?9:7;},HP:1200,guards:4,x:2,min:200,start:3,roll:1.25,gather:2.6,blow:1.9,px:[14,25],drift:37,Y:47,r:56};
const godF=()=>!!(BOSS&&BOSS.god==='fight'),gfAct=f=>f<=3?1:f<=GF.EYE?2:3;   // f: the frame being played, 1 for the first
const gfFrame=()=>g?Math.min(g.frame+1,ballsLeftMax()):1;
let GFS={act:0,t0:0,hurt:0,flash:-9,dead:0};   // what only the picture needs
// the pins it kept: every pin that crossed the line in this run (the newest 40), so it can bring them back
const gfKeep=it=>{if(!run||!it||it.rot||it.duck||typeof it.t!=='string')return;run.lostN=(run.lostN||0)+1;(run.lost=run.lost||[]).push(it.t2?{t:it.t,lv:it.lv||1,t2:it.t2,lv2:it.lv2||1,id:run.lostN}:{t:it.t,lv:it.lv||1,id:run.lostN});if(run.lost.length>40)run.lost.shift();};
// a black pin: yours once, its own kind remembered
const gfBlack=was=>({t:'plain',rot:1,lv:1,pw:[],was:was||undefined});
const gfSlips=it=>isT(it,'runaway')||isT(it,'fuse')||isT(it,'rent');
// each lost pin has a number, since a reload makes copies
const gfIds=()=>{for(const o of run.lost||[])if(!o.id)o.id=run.lostN=(run.lostN||0)+1;};
const gfHome=w=>{g.freed=(g.freed||0)+1;if(!w.id)return;(run.freed=run.freed||[]).push(w);run.lost=(run.lost||[]).filter(o=>o.id!==w.id);};
const gfTake=n=>{gfIds();const L=run.lost||[],on=new Set((g&&g.pins||[]).map(p=>p.item&&p.item.was&&p.item.was.id).filter(Boolean)),o=L.slice().reverse().filter(w=>!on.has(w.id)).slice(0,n);while(o.length<n)o.push({t:'plain',lv:1});return o;};   // the ones it took last, none twice at once
// the great ball's strip: it goes for the most worth standing in one column and its neighbours, and says so before you throw
function gfPlan(){if(!godF()||!g)return;run.gs=run.gs||{};const n=GF.BOWL.find(k=>k>g.frame);if(n===undefined||g.frame<3||n>g.frame+2||run.gs[n]!==undefined)return;const last=run.gs[n-1];let best=0,bv=-1;
  for(let c=-2;c<=2;c++){if(c===last)continue;const v=g.pins.filter(p=>!p.down&&!p.broke&&!(p.item&&p.item.rot)&&Math.abs(p.x-colX(c))<=RIVALR).reduce((a,p)=>a+p.v,0)+(2-Math.abs(c))*.1;if(v>bv){bv=v;best=c;}}run.gs[n]=best;}
const gfStrip=f=>{const n=GF.BOWL.find(k=>f<k);return n===undefined||n>f+2||!run||!run.gs||run.gs[n]===undefined?null:{c:run.gs[n],after:n};};
// ---- act 3 ----
let GCL=0,GCP=0;   // its own clock, kept in the save, so a reload throws at the same eye
const gfClock=()=>{const d=lastT-GCP;GCP=lastT;if(d>0)GCL+=Math.min(d,100)/1000;return GCL;};
const gfEyeT=()=>g.et===undefined?gfClock():g.et;   // the eye's clock stops while a ball is landing on it
const gfEyeX=t=>90+GF.drift*Math.sin(t*1.05)+GF.drift*.35*Math.sin(t*2.3+1);
const gfBallX=x=>90+(x-180)*212.5/(851-G.BACK);
const gfGuardAt=[[-1,1],[1,1],[0,2],[-2,2],[2,2],[-3,1],[3,1],[0,0]];
function gfGuards(first){const have=g.pins.filter(p=>p.item&&p.item.rot&&!p.down&&!p.broke),want=GF.guards,out=[],free=gfGuardAt.slice();for(const p of have.slice(0,want)){const s=free.shift();out.push(mkPin(s[0],s[1],first?GF.x*Math.max(4,p.v):p.v,p.item));}
  const more=gfTake(Math.max(0,want-out.length));for(const w of more){const s=free.shift();out.push(mkPin(s[0],s[1],GF.x*gfWorth(w),gfBlack(w)));}return out;}
const gfWorth=w=>w.t==='plain'?8:16*Math.min(3,w.lv||1)+(w.t2?16*Math.min(3,w.lv2||1):0);
// your standing pins leap into the ball: their worth is its power
function gfGather(){const up=g.pins.filter(p=>!p.down&&!p.broke&&!(p.item&&p.item.rot));g.pw=Math.max(GF.min,GF.x*up.reduce((a,p)=>a+p.v,0));g.gath={t:0,from:up.map(p=>({x:p.x,y:p.y,v:p.v,kind:p.kind,item:p.item}))};g.pins=g.pins.filter(p=>p.item&&p.item.rot);const G2=gfGuards(true);g.gath.guards=G2;g.pins=[];g.mode='gather';g.ready=false;setBtn();gfPlay('gather',{count:up.length});
  gfSay('Your pins are in the ball. It hits for '+g.pw+'.</p><p class="god">The black pins were yours. Knock them loose on the way and they add to it.');}
function gfGatherTick(dt){const a=g.gath;a.t+=dt;if(a.t<(still?.6:GF.gather))return;g.pins=a.guards;g.gath=null;g.mode='aim';g.t0=performance.now();g.et=undefined;hint();setBtn();board();saveRun('aim');}
// where this ball met the eye: 1 the pupil, .5 the iris, .25 the white, 0 not at all
function gfPart(){const b=g.sim&&g.sim.ball;if(!b||b.gutter||b.stuck)return 0;const d=Math.abs(gfBallX(b.x)-gfEyeX(gfEyeT()));return d<=GF.px[0]?1:d<=GF.px[1]?.5:d<=GF.r-4?.25:0;}
function gfBlow(){const fell=g.pins.filter(p=>p.down),left=g.pins.filter(p=>!p.down),part=g.part||0,back=fell.reduce((a,p)=>a+p.v,0),pw=g.pw+back,dmg=Math.round(pw*part),   // what it knocks loose on the way in counts at once
  f=g.frames[g.frame];g.live=0;
  f.balls.push(dmg);f.marks.push(part===1?'X':part?String(Math.round(part*4)):'-');f.nt=[];f.pt=f.sc=dmg;f.cs=0;f.pv=[];{const T=runTot();T.pts+=dmg;T.best=Math.max(T.best,dmg);T.balls++;}
  if(part)g.hitEye=true;for(const p of fell)if(p.item.was)gfHome(p.item.was);
  g.pw=pw;if(back)gfPlay('freed',{n:fell.length});
  const name=part===1?'Right in the pupil':part===.5?'You hit the iris':part?'You hit the white':'It missed the eye';
  g.toast='x';toastEl.className='toast ball';$('toast').innerHTML=`<strong>${name}</strong>${dmg?`<b class="one">${dmg}</b>`:''}${back?`<p class="god">${fell.length>1?fell.length+' of your pins came':'One of your pins came'} back.${g.frame<ballsLeftMax()-1&&!(part&&total()>=run.target)?` The ball hits for ${g.pw} now.`:''}</p>`:''}`;g.toastT=2.4;g.toastHold=true;g.tally=null;
  if(g.pend){Object.assign(g.pend,{tips:TIPLOG.splice(0).join(' '),down:fell.length,downValue:back,notes:'ball '+pw+' + '+(part===1?'pupil':part===.5?'iris':part?'white':'missed the eye'),swept:0,points:dmg,mult:1,score:dmg,broke:0,cost:0,net:dmg,result:'eye',after:boardText(left),rules:'',taps:TAPS.lane,top:topLine(run)});TAPS.lane=0;LOG.push(g.pend);g.pend=null;saveLog();}g.last=g.trail;g.sim=null;g.part=undefined;
  const dead=g.hitEye&&part>0&&total()>=run.target,last=dead||g.frame>=ballsLeftMax()-1;
  if(last){g.pins=left;g.mode='over';g.left=Math.max(0,ballsLeftMax()-1-g.frame);board();setBtn();if(dead){GFS.dead=lastT;g.toastHold=false;g.toastT=1.3;for(const p of left)if(p.item&&p.item.was)gfHome(p.item.was);g.pins=[];gfPlay('die');gfMusic(0);}g.endWait=still||BOTPAGE?0:dead?(typeof GODEND==='undefined'?5.2:2.75):2.6;g.wonAt=null;saveRun('godend');if(!(g.endWait>0))endGame();return;}
  g.frame++;g.pins=left;g.pins=gfGuards();g.et=undefined;g.mode='aim';g.ready=false;g.t0=performance.now();board();topBar();hint();setBtn();saveRun('aim');endWarn();}
// the ball goes up off the end of the lane into the eye
function gfLeap(dt){g.leap.t+=dt;if(g.leap.t<(still?.1:.42))return;const L=g.leap;g.leap=null;g.part=L.part;if(L.part){g.scar={X:L.X,at:lastT};GFS.hurt=lastT;GFS.hp0=L.part;gfPlay('blow',{part:L.part});}else gfPlay('miss');g.mode='settle';g.wait=still||BOTPAGE?.05:L.part?.9:.4;}
// ---- the picture's state ----
// the scene's still drawings are made ahead, one a frame while nothing moves, so no act opens with a hitch
let GWARM=1;const gfWarm=()=>{try{if(GWARM<4&&typeof GODSC!=='undefined'&&GODSC.warm&&GODSC.warm(GWARM))GWARM++;}catch(_){GWARM=4;}};
function gfState(){if(g.mode==='aim')gfWarm();const f=gfFrame(),act=g.gath||g.pw?3:gfAct(f),now=lastT/1000;if(GFS.act!==act){GFS.act=act;GFS.t0=now;}
  const S={act,at:g.gath?g.gath.t:now-GFS.t0,t:now,open:act===1?.12:act===2?.5:1,look:[0,.2],hurt:clamp(1-(lastT-GFS.hurt)/900,0,1),line:{y:LINEY(),flash:clamp(1-(lastT-GODFLASH)/900,0,1)},strip:null,bowl:null,charge:g.gath?clamp(g.gath.t/(GF.gather*.8),0,1):g.pw?1:0,power:g.pw||0,hp:clamp(1-total()/Math.max(1,run.target),0,1),dead:GFS.dead?clamp((lastT-GFS.dead)/4200,0,typeof GODEND==='undefined'?1:.65):0,still,eye:null,lost:(run.lost||[]).length};
  if(act===3){const x=gfEyeX(gfEyeT());S.eye={X:Math.round(x),Y:GF.Y,r:GF.r};}
  const st=g.step&&g.step.rv?{c:g.step.rv.c,after:g.frame}:gfStrip(g.frame);if(st&&g.mode!=='over'&&act<3){S.strip={c:st.c,warn:st.after===g.frame+1||g.step&&g.step.rv?1:.45};S.look=[st.c/3,.5];}
  if(g.step&&g.step.rv&&g.step.t<GF.roll)S.bowl={c:g.step.rv.c,u:clamp(g.step.t/GF.roll,0,1)};return S;}
function gfSay(w){g.toast='x';toastEl.className='toast ball';$('toast').innerHTML='<p class="god">'+w+'</p>';g.toastT=3;g.toastHold=true;}
const gfPlay=(n,a)=>{try{if(typeof GODSND!=='undefined')GODSND.play(n,a);}catch(_){}},gfMusic=l=>{try{if(typeof GODSND!=='undefined')GODSND.music(l);}catch(_){}};
// what the ball would hit for if the last act began now: on show from the first frame, so saving pins is a choice
const gfRot=p=>godF()&&!!(p.item&&p.item.rot),gfSign=v=>(g.pw?'+':'-')+v;
const gfWould=()=>g.pw||Math.max(GF.min,GF.x*g.pins.reduce((a,p)=>a+(p.down||p.broke||p.item&&p.item.rot?0:p.v),0));
let GCH={v:0,at:-9e9};
function gfCharge(cm){if(g.mode==='over')return;const u=g.gath?clamp((g.gath.t-.3)/(GF.gather*.7),0,1):1,v=Math.round(gfWould()*u);if(!g.gath&&v!==GCH.v)GCH={v,at:lastT,down:v<GCH.v};const s=String(v),w=s.length*8-2,X=4,Y=262,up=lastT-GCH.at<500;px(c,X,Y-2,w+22,15,'#1a0808');px(c,X,Y-2,w+22,1,'#8a1812');px(c,X,Y+12,w+22,1,'#8a1812');
  disc(c,X+8,Y+5,5.5,'#1c1210');disc(c,X+8,Y+5,4.5,g.pw?'#ffb040':'#d83a2a');px(c,X+6,Y+3,1,1,'#1c1210');px(c,X+8,Y+2,1,1,'#1c1210');px(c,X+8,Y+5,1,1,'#1c1210');txt(c,s,X+17,Y,up?(GCH.down?'#b48cff':'#fff6d0'):g.pw?'#ffd866':'#ffb088',2);}
// what each ring of the eye would take, on the eye itself while you aim
function gfRings(){if(g.mode!=='aim'||!g.pw)return;const x=Math.round(gfEyeX(gfEyeT())),n=(v,X,Y,q)=>{const s=String(Math.round(v)),w=s.length*4-1,l=Math.round(X-w/2);px(c,l-1,Y-1,w+2,7,'#12080a');txt(c,s,l,Y,q);};n(g.pw,x,GF.Y+5,'#fff6d0');n(g.pw/2,x-23,GF.Y-9,'#ffd866');n(g.pw/2,x+23,GF.Y-9,'#ffd866');n(g.pw/4,x-41,GF.Y,'#ffb088');n(g.pw/4,x+41,GF.Y,'#ffb088');}
// a black pin's card
const gfCard=q=>{const w=q.item.was,nm=w&&w.t!=='plain'?short(PINS[w.t].name):'Plain';return pinPic(q.item,30)+`<div><h3>${nm} <small>${gfSign(q.v)}</small></h3><p>${g.pw?'This pin was yours. Knock it loose on the way and your ball hits harder.':w?'This pin was yours until it crossed the red line. Knock it down and you lose its worth.':'The god has this pin. Knock it down and you lose its worth.'}</p></div>`;};
// your pins on their way into the ball, and the ball on its way into the eye
function gfDraw(cm){if(g.gath){const a=g.gath,B=cm.proj(180,G.SY);a.from.forEach((p,i)=>{const q=cm.proj(p.x,p.y),u=clamp((a.t-.25-i*.07)/.7,0,1),e=u*u*(3-2*u);if(u>=1)return;const X=q.X+(B.X-q.X)*e,Y=q.Y+(B.Y-q.Y)*e-Math.sin(u*Math.PI)*54,sp=pinSprite(p.kind,p.item);if(sp)c.drawImage(sp,Math.round(X-sp.width/2),Math.round(Y-sp.height+2));else px(c,X-3,Y-14,6,14,'#fff2d8');for(let k=1;k<4;k++){const w=clamp(e-k*.05,0,1);px(c,q.X+(B.X-q.X)*w,q.Y+(B.Y-q.Y)*w-Math.sin(w*Math.PI)*54-6,2,2,k%2?'#ffd866':'#ff8a3a');}});}
  gfRings();
  if(g.scar&&lastT-g.scar.at<1700&&lastT-g.scar.at>250){const X=Math.round(g.scar.X),Y=GF.Y,b=Math.floor(lastT/120)%2;disc(c,X,Y,4,'#1a0808');disc(c,X,Y,3,b?'#fff6d0':'#ff5a3a');px(c,X-8,Y,4,1,'#fff6d0');px(c,X+5,Y,4,1,'#fff6d0');}   // where the ball went in
  if(g.leap){const u=clamp(g.leap.t/.42,0,1),X=g.leap.X+(g.leap.ex-g.leap.X)*0,Y=70+(GF.Y-70)*u,r=Math.max(2,Math.round(5-2*u));disc(c,Math.round(X),Math.round(Y),r+1,'#fff2d8');disc(c,Math.round(X),Math.round(Y),r,'#ffb040');}}
let GFO=null;const pinSprite=(kind,it)=>GFO?GFO.pins[pinKey(GFO,kind,it)]||null:null;
// a kept pin wears its own shape in black: its art by lightness on a cold dark ramp, a dull red at the neck
function gfDark(sp){const k=document.createElement('canvas');k.width=sp.width;k.height=sp.height;const q=k.getContext('2d',{willReadFrequently:true});q.drawImage(sp,0,0);const im=q.getImageData(0,0,k.width,k.height),D=im.data,R=[[8,4,14],[22,14,32],[40,28,56],[66,50,86],[112,92,140]];for(let i=0;i<D.length;i+=4){if(!D[i+3])continue;const l=(D[i]*3+D[i+1]*5+D[i+2]*2)/2550,c=R[Math.min(4,Math.floor(l*5.2))];D[i]=c[0];D[i+1]=c[1];D[i+2]=c[2];}
  {const W=k.width,A=new Uint8Array(W*k.height);for(let i=0;i<A.length;i++)A[i]=D[i*4+3]?1:0;for(let y=0;y<k.height;y++)for(let x=0;x<W;x++){const i=y*W+x;if(A[i]&&(x===0||x===W-1||!A[i-1]||!A[i+1]||y===0||!A[i-W])){D[i*4]=122;D[i*4+1]=98;D[i*4+2]=160;}}}/* a cold rim, so it stands off the dark behind it */q.putImageData(im,0,0);return k;}
// ---- from the last win into the god's game ----
const gfSeen=()=>{try{return LSX.getItem('advten-god-cut')==='1';}catch(_){return false;}};
// a film over the whole page: the cutscene, the ending. It cleans up after itself however it ends
const gfFilmO=()=>{const kinds=L=>(L||[]).map(o=>o.t).filter(k=>k&&PINS[k]);return{rack:run.rack.map(it=>it.t),lost:kinds(run.lost),freed:kinds(run.freed),pin:k=>{try{return bigPin(42,PINS[k]?k:'plain',[]).cv;}catch(_){return null;}},art:window.GODART||{},still,snd:gfPlay,rect:()=>$('lane').getBoundingClientRect()};};
// the film is made ready a job at a time while the last boss is being played
let GCW=null,GEW=false,GWT=0;function gfCutWarm(){if(!run||run.game!==17||BOTPAGE||g.mode!=='aim'||lastT-GWT<300)return;GWT=lastT;if(run.god19){if(g.pw&&!GEW&&typeof GODEND!=='undefined')try{GEW=GODEND.step(gfFilmO());}catch(_){GEW=true;}return;}if(GCW===true||typeof GODCUT==='undefined'||!GODCUT.warm)return;try{if(!GCW){GCW=gfFilmO();if(typeof GODSND!=='undefined'&&GODSND.prep)GODSND.prep();}if(GODCUT.warm(GCW))GCW=true;}catch(_){GCW=true;}}
function gfFilm(F,then,begin){if(!F||BOTPAGE||GFNOCUT){then();return;}const host=document.createElement('div');host.id='godcut';document.body.appendChild(host);let ended=false;
  const done=()=>{if(ended)return;ended=true;try{F.stop();}catch(_){}host.remove();then();};
  const o=gfFilmO(F);o.host=host;o.done=done;if(begin)o.begin=begin;
  const wt=setInterval(()=>{gfWarm();if(ended||GWARM>1)clearInterval(wt);},40);
  try{F.start(o);}catch(e){console.error('film',e);done();}}
// after the god: the league is yours either way. Beaten, the ending plays first
function gfAfter(won){if(run.end18){if(won){run.end.prog=run.end.prog||run.end18.prog;}else run.end=run.end18;}   // the league was won either way: Your rack says so
  gfMusic(0);g.mode='over';saveRun('godend');if(!won&&run.b18)run.bosses[5]=run.b18;const F=won&&typeof GODEND!=='undefined'?GODEND:null;gfFilm(F,()=>{gfMusic(0);clearSave();if(!won&&!run.end18&&run.end)Object.assign(run.end,{won:true,t:TARGETS[17],target:TARGETS[17],boss:null});   /* the lab's short cuts have no game 18 to show */showChamp();const n=(run.freed||[]).length,k=(run.lost||[]).length,h=$('champ').querySelector('.chHead');if(!h)return;let e=$('champGod');if(!e){e=document.createElement('p');e.id='champGod';h.appendChild(e);}
    $('champAgain').textContent='Fight again';e.textContent=won?'You put the god under the lanes back to sleep.'+(n?(n>1?' '+n+' of your lost pins came home.':' One of your lost pins came home.'):''):'You won the league, but the god under the lanes is still awake. It had '+Math.max(1,run.target-total())+' health left.';fitEg($('champ').firstElementChild);});}
const gfSayOpen=()=>gfSay('Everything you score hurts it.</p><p class="god">Save some pins. For the last three throws, the ones still standing go into your ball at twice their worth.');
function gfOpen(){const go=()=>{$('champ').hidden=true;$('over').hidden=true;run.b18=run.b18||run.bosses[5];run.bosses[5]='god';run.god19=1;run.end18=run.end;stage=stageOf(run.game);setChrome(stage);run.gs={};run.freed=[];GFS={act:0,t0:0,hurt:0,flash:-9,dead:0};startGame();g.toast=null;g.toastT=0;gfMusic(1);saveRun('aim');gfSayOpen();};
  if(typeof GODCUT==='undefined'||BOTPAGE||GFNOCUT){go();return;}try{LSX.setItem('advten-god-cut','1');}catch(_){}
  try{if(typeof GODSND!=='undefined'&&GODSND.setCut&&GODCUT.MARKS)GODSND.setCut(GODCUT.MARKS);}catch(_){}
  saveRun('godopen');
  gfFilm(GODCUT,()=>{try{if(typeof GODSND!=='undefined')GODSND.cutMusic(false);}catch(_){}go();},()=>{try{if(typeof GODSND!=='undefined')GODSND.cutMusic(true);}catch(_){}});}
// ---- the god's health, where the score bar is in other games ----
let GHP=null,GCAM=null;   // the fight is only drawn in the lane view; the top view comes back after it
function gfBar(){gfCutWarm();const on=godF()&&!!run&&!!run.god19;if(document.body.classList.contains('gf')!==on)document.body.classList.toggle('gf',on);if(on&&T.cam!=='lane'){GCAM=T.cam;T.cam='lane';drag=null;topBar();}
  if(!on){document.body.classList.remove('gf3');if(GCAM){T.cam=GCAM;GCAM=null;topBar();}return;}if(!GHP){const el=document.querySelector('.goal');if(!el)return;const d=document.createElement('div');d.id='godhp';d.innerHTML='<i><u></u><s></s></i><b></b>';d.setAttribute('role','img');el.appendChild(d);GHP={d,u:d.querySelector('u'),s:d.querySelector('s'),b:d.querySelector('b'),v:null};}
  if(document.body.classList.contains('gf3')!==!!(g.pw||g.gath))document.body.classList.toggle('gf3',!!(g.pw||g.gath));
  const HP=Math.max(1,run.target),left=clamp(HP-Math.round(liveTot()),0,HP);if(left===GHP.v)return;GHP.v=left;const w=clamp(left/HP*100,0,100)+'%';GHP.s.style.width=w;GHP.u.style.width=w;GHP.b.textContent=left;GHP.d.setAttribute('aria-label','The god has '+left+' of '+HP+' left');}
