// ================= the god fight, after a league win (docs/design/god-fight-2.md; Josh's words in docs/decisions/bosses-and-difficulty.md, 24 and 25 December) =================
// Ten frames at the pins. Everything you score drains its meter. Empty, its eye opens: your pins leap into the ball and you have one free throw at it, with nothing else on the lane. The gold or the ball of its eye is a hit; anything else and it takes back half a meter.
// A set is one meter, with one attack: it takes the pin it stares at, stones block your throws, its own ball rolls. Three hits put it down. Ten frames gone and it is still awake: one more try, its wounds kept. Then you have lost, and the league is yours all the same.
// It lives in game 18's place: run.god19 is on, run.bosses' last is 'god', and the league win's own end, totals and top pins wait in run.end18, tot18 and top18.
// This file is put into the game by tools/god/install.py. The edits it needs in the game's own functions are in the game file; look for godF() and g.k3.
const GF={roll:1.25,gather:2.6,px:[14,25],Y:47,r:56},GFNOCUT=/[?&]godcut=off/.test(location.search);
const godF=()=>!!(BOSS&&BOSS.god==='fight');
let GFS={act:0,t0:0,hurt:0,flash:-9,dead:0},GODFLASH=-1e9;   // what only the picture needs
// the pins that crossed the line in this run (the newest 40): the films show them
const gfKeep=it=>{if(!run||!it||it.rot||it.duck||typeof it.t!=='string')return;(run.lost=run.lost||[]).push(it.t2?{t:it.t,lv:it.lv||1,t2:it.t2,lv2:it.lv2||1}:{t:it.t,lv:it.lv||1});if(run.lost.length>40)run.lost.shift();};
// a black pin: yours, its own kind remembered
const gfBlack=was=>({t:'plain',rot:1,lv:1,pw:[],was:was||undefined});
const gfSlips=it=>isT(it,'runaway')||isT(it,'fuse')||isT(it,'rent');   // these cross by themselves and stay yours
const notRot=p=>!(p.item&&p.item.rot);
const gfBallX=x=>90+(x-180)*212.5/(851-G.BACK);
function gfGatherTick(dt){const a=g.gath;a.t+=dt;if(a.t<(still?.6:GF.gather))return;g.gath=null;g.mode='aim';g.t0=performance.now();hint();setBtn();board();k3Plan();saveRun('aim');}
// where this ball met the eye: 1 the ball of it, .5 the gold, .25 the white, 0 not at all
function gfPart(){const b=g.sim&&g.sim.ball;if(!b||b.gutter||b.stuck)return 0;const d=Math.abs(gfBallX(b.x)-k3X());return d<=GF.px[0]?1:d<=GF.px[1]?.5:d<=GF.r-4?.25:0;}
// the ball goes up off the end of the lane into the eye
function gfLeap(dt){g.leap.t+=dt;if(g.leap.t<(still?.1:.42))return;const L=g.leap;g.leap=null;g.part=L.part;if(L.part){g.scar={X:L.X,at:lastT};GFS.hurt=lastT;GFS.hp0=L.part;gfPlay('blow',{part:L.part});}else gfPlay('miss');g.mode='settle';g.wait=still||BOTPAGE?.05:L.part?.9:.4;}
// ---- the picture's state ----
// the scene's still drawings are made ahead, one a frame while nothing moves, so no act opens with a hitch
let GWARM=1;const gfWarm=()=>{try{if(GWARM<4&&typeof GODSC!=='undefined'&&GODSC.warm&&GODSC.warm(GWARM))GWARM++;}catch(_){GWARM=4;}};
function gfState(){if(g.mode==='aim')gfWarm();const act=g.gath||g.pw?3:g.k3&&g.k3.hits?2:1,now=lastT/1000;if(GFS.act!==act){GFS.act=act;GFS.t0=now;}
  const S={act,at:g.gath?g.gath.t:now-GFS.t0,t:now,open:act===1?.12:act===2?.5:1,look:[0,.2],hurt:clamp(1-(lastT-GFS.hurt)/900,0,1),line:{y:LINEY(),flash:clamp(1-(lastT-GODFLASH)/900,0,1)},strip:null,bowl:null,charge:g.gath?clamp(g.gath.t/(GF.gather*.8),0,1):g.pw?1:0,power:g.pw||0,hp:1,dead:GFS.dead?clamp((lastT-GFS.dead)/4200,0,typeof GODEND==='undefined'?1:.65):0,still,eye:null,lost:(run.lost||[]).length};
  if(act===3){const x=k3X();S.eye={X:Math.round(x),Y:GF.Y,r:GF.r};}
  const st=g.step&&g.step.rv?{c:g.step.rv.c,after:g.frame}:k3Strip(g.frame);if(st&&g.mode!=='over'&&act<3){S.strip={c:st.c,warn:st.after===g.frame+1||g.step&&g.step.rv?1:.45};S.look=[st.c/3,.5];}
  if(g.step&&g.step.rv&&g.step.t<GF.roll)S.bowl={c:g.step.rv.c,u:clamp(g.step.t/GF.roll,0,1)};if(g.k3)k3State(S);return S;}
const gfPlay=(n,a)=>{try{if(typeof GODSND!=='undefined')GODSND.play(n,a);}catch(_){}},gfMusic=l=>{try{if(typeof GODSND!=='undefined')GODSND.music(l);}catch(_){}};
const gfRot=p=>godF()&&!!(p.item&&p.item.rot),gfSign=v=>'+'+v;
// a black pin's card
const gfCard=q=>{const w=q.item.was,nm=w&&w.t!=='plain'?short(PINS[w.t].name):'Plain';return pinPic(q.item,30)+`<div><h3>${nm} <small>${gfSign(q.v)}</small></h3><p>The god took this pin from you. Knock it down to score this much and get it back.</p></div>`;};
// your pins on their way into the ball, and the ball on its way into the eye
function gfDraw(cm){if(g.gath){const a=g.gath,B=cm.proj(180,G.SY);a.from.forEach((p,i)=>{const q=cm.proj(p.x,p.y),u=clamp((a.t-.25-i*.07)/.7,0,1),e=u*u*(3-2*u);if(u>=1)return;const X=q.X+(B.X-q.X)*e,Y=q.Y+(B.Y-q.Y)*e-Math.sin(u*Math.PI)*54,sp=pinSprite(p.kind,p.item);if(sp)c.drawImage(sp,Math.round(X-sp.width/2),Math.round(Y-sp.height+2));else px(c,X-3,Y-14,6,14,'#fff2d8');for(let k=1;k<4;k++){const w=clamp(e-k*.05,0,1);px(c,q.X+(B.X-q.X)*w,q.Y+(B.Y-q.Y)*w-Math.sin(w*Math.PI)*54-6,2,2,k%2?'#ffd866':'#ff8a3a');}});}
  if(g.scar&&lastT-g.scar.at<1700&&lastT-g.scar.at>250){const X=Math.round(g.scar.X),Y=GF.Y,b=Math.floor(lastT/120)%2;disc(c,X,Y,4,'#1a0808');disc(c,X,Y,3,b?'#fff6d0':'#ff5a3a');px(c,X-8,Y,4,1,'#fff6d0');px(c,X+5,Y,4,1,'#fff6d0');}   // where the ball went in
  if(g.leap){const u=clamp(g.leap.t/.42,0,1),X=g.leap.X,Y=70+(GF.Y-70)*u,r=Math.max(2,Math.round(5-2*u));disc(c,Math.round(X),Math.round(Y),r+1,'#fff2d8');disc(c,Math.round(X),Math.round(Y),r,'#ffb040');}}
let GFO=null;const pinSprite=(kind,it)=>GFO?GFO.pins[pinKey(GFO,kind,it)]||null:null;
// a kept pin wears its own shape in black: its art by lightness on a cold dark ramp, a dull red at the neck
function gfDark(sp){const k=document.createElement('canvas');k.width=sp.width;k.height=sp.height;const q=k.getContext('2d',{willReadFrequently:true});q.drawImage(sp,0,0);const im=q.getImageData(0,0,k.width,k.height),D=im.data,R=[[8,4,14],[22,14,32],[40,28,56],[66,50,86],[112,92,140]];for(let i=0;i<D.length;i+=4){if(!D[i+3])continue;const l=(D[i]*3+D[i+1]*5+D[i+2]*2)/2550,c=R[Math.min(4,Math.floor(l*5.2))];D[i]=c[0];D[i+1]=c[1];D[i+2]=c[2];}
  {const W=k.width,A=new Uint8Array(W*k.height);for(let i=0;i<A.length;i++)A[i]=D[i*4+3]?1:0;for(let y=0;y<k.height;y++)for(let x=0;x<W;x++){const i=y*W+x;if(A[i]&&(x===0||x===W-1||!A[i-1]||!A[i+1]||y===0||!A[i-W])){D[i*4]=122;D[i*4+1]=98;D[i*4+2]=160;}}}/* a cold rim, so it stands off the dark behind it */q.putImageData(im,0,0);return k;}
// ---- from the last win into the god's game ----
// a film over the whole page: the cutscene, the ending. It cleans up after itself however it ends
const gfFilmO=()=>{const kinds=L=>(L||[]).map(o=>o.t).filter(k=>k&&PINS[k]);return{rack:run.rack.map(it=>it.t),lost:kinds(run.lost),freed:kinds(run.freed),pin:k=>{try{return bigPin(42,PINS[k]?k:'plain',[]).cv;}catch(_){return null;}},art:window.GODART||{},still,snd:gfPlay,rect:()=>$('lane').getBoundingClientRect()};};
// the film is made ready a job at a time while the last boss is being played
let GCW=null,GEW=false,GWT=0;function gfCutWarm(){if(!run||run.game!==TARGETS.length-1||run.night||BOTPAGE||g.mode!=='aim'||lastT-GWT<300)return;GWT=lastT;if(run.god19){if(g.pw&&!GEW&&typeof GODEND!=='undefined')try{GEW=GODEND.step(gfFilmO());}catch(_){GEW=true;}return;}if(GCW===true||typeof GODCUT==='undefined'||!GODCUT.warm)return;try{if(!GCW){GCW=gfFilmO();if(typeof GODSND!=='undefined'&&GODSND.prep)GODSND.prep();}if(GODCUT.warm(GCW))GCW=true;}catch(_){GCW=true;}}
function gfFilm(F,then,begin){if(!F||BOTPAGE||GFNOCUT){then();return;}const host=document.createElement('div');host.id='godcut';document.body.appendChild(host);let ended=false;
  const done=()=>{if(ended)return;ended=true;try{F.stop();}catch(_){}host.remove();then();};
  const o=gfFilmO(F);o.host=host;o.done=done;if(begin)o.begin=begin;
  const wt=setInterval(()=>{gfWarm();if(ended||GWARM>1)clearInterval(wt);},40);
  try{F.start(o);}catch(e){console.error('film',e);done();}}
// after the god: the league is yours either way, so its own end card comes back, with a line about the god
// 26 December: in the friends build the films come in a file of their own, so each film waits a moment for it and is left out if it never comes. The main game has them in the page: nothing waits
const gfWait=then=>window.TL_NEEDFILMS?TL_NEEDFILMS(then):then();
function gfAfter(won){gfMusic(0);g.mode='over';saveRun('godend');gfWait(()=>gfAfter1(won));}
function gfAfter1(won){gfFilm(typeof GODEND==='undefined'||typeof GODLOSE==='undefined'?null:won?GODEND:GODLOSE,()=>{gfMusic(0);gfBack();run.gfw=won?1:0;showChamp();});}
function gfBack(){if(run.b18)run.bosses[run.bosses.length-1]=run.b18;if(run.end18)run.end=run.end18;if(run.tot18)run.tot=run.tot18;run.top=run.top18;}
// the champions card says how it went
function gfCardLine(){let e=$('champGod');const h=$('champ').querySelector('.chHead'),w=run&&run.gfw,t=h.querySelector('h2'),k=h.querySelector('.lb');t.textContent=w===1?'The god sleeps':champName(run);k.textContent=w===1?champName(run):'Temperance Lanes';/* beaten, the title you won stands over it */if(w===undefined){if(e)e.remove();return;}if(!e){e=document.createElement('p');e.id='champGod';h.appendChild(e);}
  const n=g&&g.k3?g.k3.hits:0;e.textContent=w?'You put the god under the lanes back to sleep.':'You beat all six bosses, but the god under the lanes is still awake.'+(n?' You hit its eye '+(n>1?'twice':'once')+'.':'');}
function gfOpen(){saveRun('godopen');gfWait(gfOpen1);}
function gfOpen1(){const go=()=>{$('champ').hidden=true;$('over').hidden=true;run.b18=run.b18||run.bosses[run.bosses.length-1];run.bosses[run.bosses.length-1]='god';run.god19=1;if(!run.end18){run.end18=run.end;run.tot18=Object.assign({},run.tot);run.top18=run.top&&JSON.parse(JSON.stringify(run.top));}stage=stageOf(run.game);setChrome(stage);GFS={act:0,t0:0,hurt:0,flash:-9,dead:0};delete run.k3try;startGame();g.toast=null;g.toastT=0;gfMusic(1);k3Open();saveRun('aim');};
  if(BOTPAGE||GFNOCUT){go();return;}try{if(GODSND.setCut&&GODCUT.MARKS)GODSND.setCut(GODCUT.MARKS);}catch(_){}
  saveRun('godopen');gfFilm(typeof GODCUT==='undefined'?null:GODCUT,()=>{try{GODSND.cutMusic(false);}catch(_){}go();},()=>{try{GODSND.cutMusic(true);}catch(_){}});}
// it follows any league win: not the nightly league, a build attempt or the bots
const gfNext=()=>!BOTPAGE&&!run.night&&!run.kit&&!run.lvl&&!run.god19&&(typeof GODCUT!=='undefined'||!!window.TL_NEEDFILMS)&&!/[?&]god=off/.test(location.search);
// ---- the god's health, where the score bar is in other games ----
let GHP=null,GCAM=null;   // the fight is only drawn in the lane view; the top view comes back after it
function gfBar(){gfCutWarm();const on=godF()&&!!run&&!!run.god19;if(document.body.classList.contains('gf')!==on)document.body.classList.toggle('gf',on);if(on&&T.cam!=='lane'){GCAM=T.cam;T.cam='lane';drag=null;topBar();}
  if(!on){document.body.classList.remove('gf3');if(GCAM){T.cam=GCAM;GCAM=null;topBar();}return;}if(!GHP){const el=document.querySelector('.goal');if(!el)return;const d=document.createElement('div');d.id='godhp';d.innerHTML='<i><u></u><s></s></i><b></b>';d.setAttribute('role','img');el.appendChild(d);GHP={d,u:d.querySelector('u'),s:d.querySelector('s'),b:d.querySelector('b'),v:null};}
  if(document.body.classList.contains('gf3')!==!!(g.pw||g.gath))document.body.classList.toggle('gf3',!!(g.pw||g.gath));
  if(!g.k3)return;const HP=g.k3.hp,left=g.k3.free||g.k3.hits>=3?0:k3Left();k3Board();if(left===GHP.v)return;GHP.v=left;const w=clamp(left/HP*100,0,100)+'%';GHP.s.style.width=w;GHP.u.style.width=w;GHP.b.textContent=left;GHP.d.setAttribute('aria-label','The god has '+left+' of '+HP+' left');}
const K3HP=[90,200,220],K3ACT=['stare','stones','ball'],K3AGAIN=.5;   // the three meters, their attacks, and how much of a meter a miss gives back
// ---- the mechanic (Josh, 07:21: "It doesn't make sense that she knows the game mechanics." "Just: It's eyeing that pin! Something's moving under there!") ----
// She only says what she sees, a few words, and only when something is new: null is saying nothing. She stands under your ball while you aim and ducks at READY.
const K3SAY={
  stare:[['05','It’s eyeing that pin!'],['05','Now it likes that one!'],null],
  stones:[['05','Something’s moving under there!'],null],
  ball:[['05','It’s got a ball of its own!'],null],
  took:[['05','Hey! That one was yours!'],['05','It got another one!'],null],
  safe:[['06','Ha! It can’t have that one.'],null],
  back:[['12','You got it back!'],null],
  open:[['12','It’s looking right at you! Get it in the eye!'],['12','There it is again! Go!'],['12','This is it! Right in the eye!']],
  hit:[['06','It felt that!'],['12','It’s hurt! One more!'],null],
  miss:[['05','So close! Right in the middle!'],['05','Ooh, just missed it!']],
  end:[['16','Take your time with this one.']]};
const K3POSE=__POSES__;
let K3E=0;
const k3=()=>g&&g.k3||null,K3RISE=1.1;   // seconds of moving boards before the stones shoot up
const k3Say1=k=>{const L=K3SAY[k],S=g.k3.seen,n=k==='open'?g.k3.hits+1:S[k]=(S[k]||0)+1;return L[Math.min(n,L.length)-1];};
const k3Free=()=>!!(g&&g.k3&&g.k3.free);
const k3Eye=()=>k3Free()&&g.mode!=='gather';
// where the eye opens: never the same place twice running, always within a throw's reach. It holds still
const k3X=()=>90+[-20,19,-9,21,-17,10][((g.k3.seed||0)+(g.k3.opens||0))%6];
const k3Own=()=>g.pins.filter(p=>!p.down&&!p.broke&&p.item&&!p.item.rot&&!p.item.duck);
const k3Best=()=>k3Own().reduce((a,p)=>!a||p.v>a.v||p.v===a.v&&p.k>a.k?p:a,null);
const k3Hp=i=>Math.round(K3HP[Math.min(i,2)]*(1+(diffOf(run).step||0)*2.5)/5)*5;
const k3Aim=()=>{run.target=g.k3.base+g.k3.hp;};   // the total that empties this meter
const k3Left=()=>clamp(g.k3.base+g.k3.hp-Math.round(liveTot()),0,g.k3.hp),k3Life=()=>clamp((2-g.k3.hits+(k3Free()?0:k3Left()/g.k3.hp))/3,0,1);
function k3Open(o){g.k3=Object.assign({hits:0,opens:0,seed:Math.floor(Math.random()*6),base:0,on:null,c:null,at:null,want:-1,stones:null,left:0,seen:{},free:false,kept:null},o||{});g.k3.hp=k3Hp(g.k3.hits);k3Aim();k3Posts();board();goalBar(0);if(BOTPAGE)k3Plan();else if(o){k3Plan(true);k3Card('again');}else{k3Plan(true);k3Card('meet');}}
const k3Posts=()=>{if(!godF())return;if(g.k3&&g.k3.stones)BOSS.posts=g.k3.stones.map(o=>({x:o.x,y:o.y,r:13}));else delete BOSS.posts;};
// what it will do after this throw, on show from now. quiet: it is planned but she says nothing yet
// "Something's moving under there!", and up they come, before you throw. READY brings them up at once, so no throw gets past them
function k3Up(){const k=g.k3;k.stones=k.at;k.left=3;k.at=null;k.on=null;k.rt=undefined;k.born=-1e6;k3Posts();}
function k3Rise(dt){const k=g.k3;if(k.on!=='stones'||!k.at)return;if(g.mode==='roll'){k3Up();return;}if(g.mode!=='aim'||$('k3card'))return;if(k.rt===undefined||k.rt<-9)k.rt=0;const a=k.rt;k.rt=g.ready?Math.max(k.rt,K3RISE)+dt:k.rt+dt;if(a<K3RISE&&k.rt>=K3RISE){BOSS.posts=k.at.map(o=>({x:o.x,y:o.y,r:13}));gfPlay('land');}if(k.rt>=K3RISE+(still?.05:GODATK.LEN.stones)){k3Up();saveRun('aim');}}
function k3Plan(quiet){const k=g.k3,last=g.frame>=ballsLeftMax()-1,q=[];k.on=k.free||last?null:K3ACT[Math.min(k.hits,2)];k.c=null;k.at=null;k.want=-1;k.safe=false;
  if(k.on==='ball'){let best=0,bv=-1;const M=k3Own();for(let c=-2;c<=2;c++){if(c===k.pc)continue;const v=M.filter(p=>Math.abs(p.x-colX(c))<=RIVALR).reduce((a,p)=>a+p.v,0)+(2-Math.abs(c))*.1;if(v>bv){bv=v;best=c;}}k.c=k.pc=best;}
  else if(k.on==='stones'){if(k.stones)k.on=null;else{const h=k.sn=((k.sn===undefined?k.seed:k.sn)+1)%3,X=[[-58,8],[-8,58],[-36,36]][h];k.at=X.map((x,i)=>({x:180+x,y:398+(i?-16:0)}));k.rt=(k.news?-1.9:0)-(quiet?9e9:0);if(BOTPAGE)k3Up();}}
  else if(k.on==='stare'){const p=k3Best();if(p)k.want=run.rack.indexOf(p.item);else k.on=null;}
  if(k.news){q.push(k.news);k.news=null;}if(k.free)q.push('open');else if(last)q.push('end');else if(k.on)q.push(k.on);
  if(!quiet)k3Talk(q);else k.owed=q;}
// ---- the bubble: her face and a few words; a second line follows by itself. It never takes a touch ----
let K3Q=[],K3TM=0;const k3Back=()=>{if(g&&g.k3&&g.mode==='aim'&&!g.ready&&g.k3.free)k3Talk(['open']);};   // back after a reload
const k3Hush=()=>{clearTimeout(K3TM);K3Q=[];const e=$('k3her');if(e)e.classList.remove('on');};
function k3Talk(ks){k3Hush();const L=ks.map(k3Say1).filter(Boolean);if(BOTPAGE||!L.length)return;let e=$('k3her');if(!e){e=document.createElement('div');e.id='k3her';e.setAttribute('role','status');e.setAttribute('aria-live','polite');e.innerHTML='<i></i><p></p>';document.body.appendChild(e);}K3Q=L;
  const next=()=>{const l=K3Q.shift();if(!l)return;e.querySelector('i').style.backgroundImage='url('+K3POSE[l[0]]+')';const p=e.querySelector('p');p.textContent=l[1];e.classList.remove('on');k3Seat(e);void e.offsetWidth;e.classList.add('on');try{SND.tick(3);}catch(_){}if(K3Q.length)K3TM=setTimeout(next,1900);};next();}
// under the ball, over the idle needle, down to the button's top
function k3Seat(e){const c0=cv.getBoundingClientRect(),b=$('throw')?$('throw').getBoundingClientRect():{top:innerHeight-60},y=c0.top+c0.height*(CAM.lane.proj(180,G.SY).Y+11)/300;e.style.top=Math.round(y)+'px';e.style.height=Math.max(64,Math.round(b.top-y-3))+'px';}
// ---- her two entrances: before the first throw, and when ten frames weren't enough ----
function k3Card(kind){k3Hush();const o=document.createElement('div'),again=kind==='again',old=$('k3card');if(old)old.remove();o.id='k3card';o.setAttribute('role','dialog');
  const say=again?[g.k3.hits?'Don’t you dare quit! It’s hurt, I can see it.':'Don’t you dare quit! You’re getting to it.','']:['I knew something was alive down here!','I’ve been taking notes. I can help you take it down.'];
  o.innerHTML='<div><i style="background-image:url('+K3POSE[again?'12':'17']+')"></i><p><b>'+say[0]+'</b>'+(say[1]?'<span>'+say[1]+'</span>':'')+'</p><div class="row">'+(again?'<button class="main" data-k="go" type="button">One more try</button>':'<button class="main" data-k="go" type="button">Let’s go</button>')+'</div></div>';
  document.body.appendChild(o);gfPlay('notebook');const t0=performance.now(),go=()=>{o.remove();const q=g.k3.owed||[];g.k3.owed=null;g.t0=performance.now();k3Talk(q);saveRun('aim');};
  o.addEventListener('pointerdown',e=>e.stopPropagation());o.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b||performance.now()-t0<300)return;go();});}
const k3Strip=f=>g.k3.on==='ball'&&f===g.frame?{c:g.k3.c,after:f+1}:null;
const k3Taken=p=>gfBlack({t:p.item.t,lv:p.item.lv||1,t2:p.item.t2,lv2:p.item.lv2,own:run.rack.indexOf(p.item)});
// all ten are always somewhere: a pin that found no room on a full lane is set in the nearest free place from the back
function k3Whole(P){const at=new Set(P.map(p=>p.c+','+p.k)),on=new Set();for(const p of P)if(p.item){const i=p.item.rot?(p.item.was&&p.item.was.own):run.rack.indexOf(p.item);if(i!==undefined&&i>=0)on.add(i);}
  run.rack.forEach((it,i)=>{if(on.has(i))return;for(let k=0;k<=LK();k++)for(const c of[0,-1,1,-2,2,-3,3]){if((c+k)%2!==0||at.has(c+','+k))continue;at.add(c+','+k);P.push(mkPin(c,k,1,it));return;}});return P;}
// the pins have moved up: an attack that comes from below or above gets its own moment, then the next throw
const K3LEN=k=>still||BOTPAGE?.05:k==='wait'?1.3:GODATK.LEN[k]||.8;
function k3After(){const k=g.k3;g.pins=k3Whole(g.pins);if(k.stones&&--k.left<=0)k.stones=null;k3Posts();if(k.gotBack){k.gotBack=0;k.news='back';}
  const drained=total()>=run.target;   // its meter is empty: it has no time to strike
  if(k.on==='stones'&&k.at){k3Up();k.left=2;}if(!drained&&k.on==='stare'&&!k.safe&&k3WantPin()){g.atk={kind:k.on,t:0};g.mode='atk';gfPlay('goblack');return true;}if(k.on==='stare'&&k.safe)k.news='safe';k3Go();return true;}
const k3WantPin=()=>g.k3.want<0?null:g.pins.find(p=>!p.down&&!p.broke&&p.item===run.rack[g.k3.want])||null;
// the pin it stares at is safe once your ball has touched it, a Shield too
function k3Mark(){const k=g.k3;if(!k)return;if(g.pend)g.pend.go=run.k3try?2:1;   /* the log keeps a second try beside the first */
  if(k.want>=0){const p=g.pins.find(p=>p.item===run.rack[k.want]);if(p&&(p.down||p.saved))k.safe=true;}if(g.pins.some(p=>p.down&&p.item&&p.item.rot))k.gotBack=1;}
function k3Tick(dt){if(typeof GODATK==='undefined')return;/* the page is still arriving */k3Rise(dt);const her=$('k3her');if(her&&her.classList.contains('on')&&!(g.mode==='aim'&&!g.ready))k3Hush();if(g.mode!=='atk')return;g.atk.t+=dt;if(g.atk.t<K3LEN(g.atk.kind))return;const k=g.k3;
  if(g.atk.kind==='stare'){const p=k3WantPin();if(p){const i=g.pins.indexOf(p),q=mkPin(p.c,p.k,Math.max(4,p.v>>1),k3Taken(p),p.stand,{shield:0});g.pins[i]=q;k.news='took';}}
  g.atk=null;k3Go();}
function k3Go(){g.step=null;if(total()>=run.target){k3Gather();return;}g.mode='aim';g.ready=false;g.t0=performance.now();k3Plan();hint();setBtn();board();saveRun('aim');endWarn();}
// the last frame emptied its meter: that throw is still yours
function k3Late(left,fell){if(!g.k3||total()<run.target)return false;g.pins=k3Whole(left.concat(fell.filter(p=>p.item&&!p.item.rot&&!p.item.duck).map(p=>mkPin(p.c,p.k,p.v,p.item,p.stand))));g.frame=ballsLeftMax();g.atk={kind:'wait',t:0};g.mode='atk';board();setBtn();return true;}
// ---- its eye opens: your pins go into the ball. The ones it has go too, out of sight, so there is only the eye to throw at (Josh, 25 December, 09:35: "we could just remove that"); all of them are back after it ----
const k3Pack=p=>({c:p.c,k:p.k,v:p.v,i:run.rack.indexOf(p.item),stand:!!p.stand,shield:p.shield||0,w:p.w||0,b:p.b||0,wk:p.wk||0,cracked:!!p.cracked,hold:!!p.hold,rb:!!p.rb,was:p.item.rot?p.item.was||{t:'plain',lv:1}:undefined});
const k3Unpack=o=>{const p=mkPin(o.c,o.k,o.v,o.was?gfBlack(o.was):run.rack[o.i],o.stand,{shield:o.shield,w:o.w,b:o.b,wk:o.wk});p.cracked=o.cracked;p.hold=o.hold;p.rb=o.rb;return p;};
const k3Clear=()=>{g.toast=null;g.toastT=0;g.toastHold=false;g.tally=null;};   // the last throw's card would sit over the free one
function k3Gather(){const k=g.k3,up=k3Own();k3Hush();k3Clear();k.on=null;k.stones=null;k.at=null;k.free=true;k3Posts();k.kept=g.pins.filter(p=>!p.down&&!p.broke&&p.item&&!p.item.duck).map(k3Pack);while(!g.frames[g.frame])g.frames.push({balls:[],marks:[]});
  g.pw=Math.max(1,up.reduce((a,p)=>a+p.v,0));g.gath={t:0,from:up.map(p=>({x:p.x,y:p.y,v:p.v,kind:p.kind,item:p.item}))};g.pins=[];g.mode='gather';g.ready=false;setBtn();board();gfMusic(3);gfPlay('open');gfPlay('gather',{count:up.length});}
// the free throw has landed
function k3Blow(){const k=g.k3,hit=(g.part||0)>=.5;k3Clear();g.live=0;
  if(g.pend){Object.assign(g.pend,{tips:'',down:0,downValue:0,notes:(run.k3try?'second try, ':'')+'free throw at its eye, '+(hit?'hit '+(k.hits+1)+' of 3':'missed'),swept:0,points:0,mult:1,score:0,broke:0,cost:0,net:0,result:'eye',ball:'eye '+(k.opens+1),go:run.k3try?2:1,after:'',rules:'',taps:TAPS.lane,top:topLine(run)});TAPS.lane=0;LOG.push(g.pend);g.pend=null;saveLog();}
  g.last=g.trail;g.sim=null;g.part=undefined;g.pw=0;k.free=false;k.opens++;
  if(hit&&k.hits>=2){k.hits=3;k3Down();return;}
  if(hit){k.hits++;k.hp=k3Hp(k.hits);k.base=total();k.news='hit';}else{k.base=total()-Math.round(k.hp*(1-K3AGAIN));k.news='miss';}
  k3Aim();g.pins=k3Whole((k.kept||[]).map(k3Unpack));k.kept=null;gfMusic(2);
  if(g.frame>=ballsLeftMax()){g.mode='over';g.left=0;board();setBtn();g.endWait=still||BOTPAGE?0:1.6;g.wonAt=null;if(!(g.endWait>0))endGame();return;}
  g.mode='aim';g.ready=false;g.t0=performance.now();board();topBar();hint();setBtn();k3Plan();saveRun('aim');endWarn();}
function k3Down(){g.hitEye=true;run.target=Math.max(1,total());GFS.dead=lastT;g.k3.stones=null;k3Posts();g.pins=[];g.mode='over';g.left=Math.max(0,ballsLeftMax()-g.frame);board();setBtn();gfPlay('die');gfMusic(0);g.toastHold=false;g.toastT=0;g.endWait=still||BOTPAGE?0:2.75;g.wonAt=null;saveRun('godend');if(!(g.endWait>0))endGame();}
// ten frames gone (Josh, 07:25: "maybe we give players "one more try" so it doesn't feel like a let down. Two losses and you really lose"): the same god, its wounds kept, ten new frames
function k3Again(){if(!g||!g.k3||g.k3.hits>=3||run.k3try)return false;/* the next try is saved before she speaks */run.k3try=1;const k=g.k3;startGame();g.toast=null;g.toastT=0;gfMusic(k.hits?2:1);k3Open({hits:k.hits,opens:k.opens,seed:k.seed});saveRun('aim');return true;}
// ---- the picture ----
function k3State(S){const k=g.k3,now=lastT,dt=clamp((now-(k3State.p||now))/650,0,.1);k3State.p=now;S.hp=k.hits>=3?0:k3Life();if(k.free||g.mode==='over'&&k.hits>=3)return S;
  S.open=[.16,.3,.42][Math.min(2,k.hits)];if(k.on==='stare'){const p=k3WantPin();if(p)S.look=[clamp((p.x-180)/90,-1,1),.8];S.open=Math.max(S.open,.34);}return S;}
function k3Atk(){const k=g.k3,h=g.mode==='atk'&&g.atk.kind!=='wait'?g.atk.t/K3LEN(g.atk.kind):null,ris=k.on==='stones'&&k.at&&k.rt>=K3RISE,p=k.on==='stare'?k3WantPin():null,aim=g.mode==='aim'||g.mode==='roll'||g.mode==='settle';
  return{kind:k.free||g.mode==='over'||h===null&&!aim&&g.mode!=='step'?null:k.on,phase:h===null&&!ris?'warn':'hit',u:ris?clamp((k.rt-K3RISE)/GODATK.LEN.stones,0,1):h===null?0:clamp(h,0,1),t:lastT/1000,still,line:{y:rowY(4)+30,next:rowY(3)+30},at:k.at||[],pin:p?{x:p.x,y:p.y,spr:pinSprite(p.kind,p.item)}:null,stones:(k.stones||[]).map(o=>({x:o.x,y:o.y,age:(lastT-(k.born||0))/1000,sink:k.left===1&&g.mode==='step'?clamp(g.step.t/.5,0,1):0}))};}
const k3Under=cm=>{if(g.k3)GODATK.under(c,cm,k3Atk());},k3Over=cm=>{if(g.k3)GODATK.over(c,cm,k3Atk());};
// three small eyes by its meter: the ones you have hit are shut
function k3Board(){if(!g||!g.k3||!GHP)return;let e=GHP.d.querySelector('span');if(!e){e=document.createElement('span');GHP.d.insertBefore(e,GHP.d.firstChild);}const n=g.k3.hits;if(e.dataset.n===String(n))return;e.dataset.n=n;e.setAttribute('aria-label',n+' of 3 hits on its eye');
  e.innerHTML=[0,1,2].map(i=>i<3-n?'<svg viewBox="0 0 13 9" shape-rendering="crispEdges"><path fill="#8a1812" d="M4 0h5v1h2v1h1v1h1v3h-1v1h-1v1h-2v1H4V8H2V7H1V6H0V3h1V2h1V1h2z"/><path fill="#ffb040" d="M4 2h5v5H4z"/><path fill="#1a0a14" d="M5 3h3v3H5z"/><path fill="#fff6d0" d="M5 3h1v1H5z"/></svg>':'<svg viewBox="0 0 13 9" shape-rendering="crispEdges"><path fill="#a8584a" d="M0 4h1v1h2v1h7V5h2V4h1v2h-2v1H9v1H4V7H2V6H0z"/></svg>').join('');}
// ---- the charged ball (Josh, 25 December, 09:17: "It would also be nice to have the ball glowing before you throw"): your pins are in it. It heats up as they go in and burns until it lands ----
const K3GL={};
function k3Halo(r,f){const id=r+','+f;if(K3GL[id])return K3GL[id];const R=Math.round(r*2.5),k=document.createElement('canvas');k.width=k.height=R*2+1;const x=k.getContext('2d'),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],C=['#7a1a10','#d8401c','#ff9430','#ffd868','#fff6d0'];
  for(let b=-R;b<=R;b++)for(let a=-R;a<=R;a++){const d=Math.hypot(a,b)/r,w=Math.atan2(b,a),e=(2.3+f*.07+.05*Math.sin(w*7+f*1.6)+.05*Math.sin(w*11-f*2.1)-d)/1.35;if(e<=0)continue;const v=Math.min(4.99,e*e*5.2+e*.5),n=B[(b+R&3)*4+(a+R&3)]/16,q=Math.floor(v+n-.5);if(q<0||v<1&&n>v)continue;x.fillStyle=C[Math.max(0,Math.min(4,q))];x.fillRect(a+R,b+R,1,1);}
  return K3GL[id]=k;}
function k3Glow(cm,b,front){if(!g||!g.k3||cm.id!=='lane'||!(g.k3.free&&g.k3.hits<3)||g.leap||g.mode==='over')return;const u=g.gath?clamp((g.gath.t-.5)/(GF.gather*.65),0,1):1;if(u<=.05)return;const q=cm.proj(b.x,b.y),r=ballR(q.k),X=Math.round(q.X),Y=Math.round(q.Y)-r,t=still?0:lastT/1000;
  if(!front){const m=Math.max(3,Math.round(r*(.55+.45*u))),H=k3Halo(m,still?1:[0,1,2,1][Math.floor(t*7)%4]);c.drawImage(H,X-(H.width>>1),Y-(H.height>>1));return;}
  for(let i=0;i<9;i++){const p=still?(i*.37)%1:(t*(.7+i%3*.16)+i*.37)%1;if(i/9>u||p>.92)continue;const w=i*2.4,d=r*(1.05+p*1.5),z=p<.45&&r>7?2:1;px(c,Math.round(X+Math.cos(w)*d*.8),Math.round(Y-r*.2+Math.sin(w)*d*.45-p*r*1.7),z,z,p<.35?'#fff6d0':p<.65?'#ffd868':'#ff7a2a');}}
document.addEventListener('DOMContentLoaded',()=>{const b0=board;board=function(){b0();k3Board();};const d0=drawBall;drawBall=function(o,cm,b){k3Glow(cm,b,false);const lit=g&&k3Free()&&!g.gath&&!g.leap&&cm.id==='lane',R=d0(lit?Object.assign({},o,{shadow:'rgba(0,0,0,0)'}):o,cm,b);/* a ball that is the light has no shadow over its glow */k3Glow(cm,b,true);return R;};});
// the god's face wherever a boss has one: the same eye as the fight's. bossIcon and bossCrest ask for it, so a page reopened mid-fight has it from the first draw
const GFACE={},gfFace=n=>{if(!GFACE[n]){const k=mk(n,n);godEye(k.getContext('2d'),{x:n/2,y:n/2,r:n/2-2,open:1,look:[0,0],hurt:0,t:0,lash:0});GFACE[n]=k.toDataURL();}return GFACE[n];};
document.addEventListener('DOMContentLoaded',()=>{const c0=bossCrest,i0=bossIcon;bossCrest=k=>k==='god'?gfFace(36):c0(k);bossIcon=k=>k==='god'?gfFace(18):i0(k);if(window.BOSSART)BOSSART.god=gfFace(64);});
