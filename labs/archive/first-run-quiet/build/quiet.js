// ---------- the quiet first run (first-run lab, 19 December; labs/first-run-picks/, "Quiet first game, a shop that grows") ----------
// A phone with no progress, no saved run and no tip seen plays its first run quietly: no guide boxes, a smaller screen, one-line tips just before
// they matter, and a shop that grows (two pins, then three and Reroll, then the full counter and the glass case after boss 1). Pieces of the top bar
// come back as they start to matter: $, RACK and the magnifier at game 2, the bosses row and boss icon with game 3's boss card, the preview button
// when a pin first reaches the front row (one pulse, no words), the triangle and the game's twist at game 4, the prize machine at boss 2.
// Kept in advten-firstrun (advten-quiet-firstrun); the next run is the full game. ?quiet=on starts it on any phone, ?quiet=off never.
var QUIET=null,QCOVER=false;
const QL={
  score:'Knock pins down: each scores its number.',
  gutter:'A gutter ball costs two frames.',
  money:'Spend it on pins that score more.',
  run:'Beat 6 bosses to win. Lose a game and the run ends.'};
// what each pin the quiet shops can sell does, in a few words, under its name on the shelf
const QSHELF={quick:'Grows ×3, not ×2',slow:'Advances every 2nd frame',anchor:'Never advances',runner:'Advances 2 rows, grows ×4',head:'Starts at 4, not 1',
  bench:'Waits 3 frames to advance',bomb:'Knocks down pins next to it',glass:'Grows ×3, falls at a touch',shield:'Takes a hit, scores ×3',
  kick:'Flies off and hits harder',huddle:'Fallen pins come back by it',lantern:'Pins next to it grow ×3'};
// the first boss's second line, said plainly (the quiet run always meets Pin quota first)
if(BOSSUI.quota)BOSSUI.quota.plain='Balls that knock down 1 or 2 pins score nothing.';
// two first-run pins' cards in the same words as their shelf lines
if(PINS.quick)PINS.quick.text=(l=1)=>['Grows ×3 a frame, not ×2.','Grows ×4 a frame, not ×2, and can grow to 64, not 32.','Grows ×5 a frame, not ×2, and can grow to 64, not 32.'][Math.min(3,l)-1];
if(PINS.lantern)PINS.lantern.text=(l=1)=>['While it stands, pins next to it grow ×3 a frame, not ×2.','While it stands, pins near it grow ×3 a frame, not ×2.','While it stands, pins in a wide ring around it grow ×3 a frame, not ×2.'][Math.min(3,l)-1];
function qOn(){return!!(QUIET&&QUIET.on);}
function qSave(){try{LSX.setItem('advten-firstrun',JSON.stringify(QUIET));}catch(e){}}
(function qLoad(){const q=TQ.get('quiet');if(TUT||KIT||q==='off')return;let d=null;try{d=JSON.parse(LSX.getItem('advten-firstrun')||'null');}catch(e){}
  if(d){QUIET=d;return;}
  let fresh=q==='on';try{fresh=fresh||!TIPS.off&&TQ.get('tips')===null&&!LSX.getItem('advten-progress')&&!LSX.getItem(SAVE)&&!Object.keys(TIPS.seen).length;}catch(e){}
  if(!fresh)return;QUIET={on:1,started:0,front:0,ghost:0};qSave();})();
const qLog=k=>{if(typeof TIPLOG!=='undefined')TIPLOG.push('quiet:'+k);};
// newRun: the first call starts the quiet run; the next (New run, after a loss, a win or from the menu) ends it, and the full game starts
function qNewRun(){if(!qOn())return;if(QUIET.started){QUIET.on=0;qSave();qLog('over');document.body.classList.remove('q-g1','q-nobo','q-nocam','q-nonext','q-w1','q-notrack');
    for(const k of ['sh:buy','sh:prize'])tipMark(k);return;}   // bought pins already: the shop's "drag a pin" tip would tell what they did
  QUIET.started=1;qSave();}
// the first look's line, then the first READY's: what a pin scores, then the gutter rule (every player in this lab gets both before the first throw)
function qCtl(ready){if(!ready){tipMark('worth');return QL.score;}
  if(TIP&&TIP.gut===undefined){TIP.gut=GUT2&&!tipSeen('gutterrule');if(TIP.gut)tipMark('gutterrule');}
  return TIP&&TIP.gut?QL.gutter:TIPW.needle;}
// READY on any later ball, for a player who hasn't had the gutter rule yet (after the Tutorial's Skip, say): the line, once, before the throw
function qReady(){if(TIPS.off||!GUT2||tipSeen('gutterrule')||typeof guideOn==='function'&&guideOn())return;if(TIP&&TIP.k==='controls')return;
  tipEnd();TIP={k:'gutterrule',t:0,dur:0};tipKey=ballKey();tipMark('gutterrule');tipLine(QL.gutter);}
// the win card: game 1's says what the money is for; boss 1's says what the run is
function qWin(){if(!qOn())return;const nt=$('winNote');if(run.game===0){nt.hidden=false;nt.textContent=QL.money;}else if(run.game===2){nt.hidden=false;nt.textContent=QL.run;}}
// the shelf: two pins first (Quick growth, Slow), then three from the plain pins, one of them a pin you own when you have one (a drop on it levels it up)
function qShelf(out){if(!qOn()||run.game>1)return;if(run.game===0){out.splice(0,out.length,'quick','slow');return;}
  const own=[...new Set(run.rack.flatMap(it=>rulesOf(it).map(r=>r.k)))].filter(k=>QSHELF[k]),pool=Object.keys(QSHELF).filter(k=>!own.includes(k)&&PINS[k]),pick=[];
  if(own.length)pick.push(own[Math.floor(rng()*own.length)]);while(pick.length<3&&pool.length)pick.push(pool.splice(Math.floor(rng()*pool.length),1)[0]);
  shuffle(pick,rng);out.splice(0,out.length,...pick);}
// which pieces are up: body classes, checked every frame
function qApply(){const on=qOn()&&!!run,B=document.body.classList,set=(c,v)=>{if(B.contains(c)!==!!v)B.toggle(c,!!v);};
  set('q-g1',on&&run.game===0);set('q-nobo',on&&run.game<2);set('q-nocam',on&&run.game<3);set('q-nonext',on&&!QUIET.front);
  set('q-w1',on&&run.game===0);set('q-notrack',on&&run.game<2);}
// the ghost finger: in the first shop, once, a picture of a pin dragged onto your rack (no words)
let QSHOP0=0,QHAND=null;
function qGhost(){const a=COUNTER.at('piece','pin',0),d=COUNTER.at('deck');if(!a||!d)return false;let best=null,bd=1e9;
  for(let i=0;i<run.rack.length;i++){if(!isT(run.rack[i],'plain'))continue;const b=COUNTER.at('spot',i);if(!b)continue;const dd=Math.hypot(b.l+b.w/2-(d.l+d.w/2),b.t+b.h/2-(d.t+d.h*.4));if(dd<bd){bd=dd;best=b;}}
  if(!best)return false;const h=document.createElement('div');h.id='qhand';h.innerHTML='<i></i>';document.body.appendChild(h);QHAND=h;
  {const im=document.querySelector('#scPieces .pc[data-k="pin"][data-i="0"] img');if(im){const c=im.cloneNode();c.style.width=Math.round(im.getBoundingClientRect().width*.8)+'px';c.style.height='auto';h.insertBefore(c,h.firstChild);}}   // it carries a faded copy of the shelf pin
  const x0=a.l+a.w/2-15,y0=a.t+a.h/2-15,x1=best.l+best.w/2-15,y1=best.t+best.h*.4-15,T=(x,y)=>`translate(${Math.round(x)}px,${Math.round(y)}px)`;
  const an=h.animate([{transform:T(x0,y0)+' scale(1.25)',opacity:0},{transform:T(x0,y0),opacity:1,offset:.15},{transform:T(x0,y0),opacity:1,offset:.25},{transform:T(x1,y1),opacity:1,offset:.75},{transform:T(x1,y1)+' scale(1.25)',opacity:0}],{duration:1800,iterations:2,easing:'ease-in-out'});
  an.onfinish=()=>{h.remove();if(QHAND===h)QHAND=null;};return true;}
document.addEventListener('pointerdown',()=>{if(QHAND){QHAND.remove();QHAND=null;}},true);
// the tip line, placed clear of the magnifier again whenever the line, the lane or the magnifier moves (Kai lost "off" under it)
let QTPK='';
function qTipPlace(){const el=$('tipLine');if(el.hidden||!el.textContent){QTPK='';return;}const z=$('zoomBtn'),zv=z&&!z.hidden&&getComputedStyle(z).visibility!=='hidden',zr=zv?z.getBoundingClientRect():null,cr=cv.getBoundingClientRect();
  const key=(zr?[zr.left,zr.top,zr.width].map(Math.round).join(','):'-')+'|'+[cr.left,cr.top,cr.width].map(Math.round).join(',')+'|'+el.textContent;if(key===QTPK)return;QTPK=key;tipLine(el.textContent);}
(function qLoop(){try{if(run&&g){qApply();qTipPlace();
    if(qOn()&&!QUIET.front&&g.mode==='aim'&&!sheetUp()&&g.pins.some(p=>!p.down&&!p.broke&&p.k===LK())){QUIET.front=1;qSave();qLog('preview');const n=$('next');n.classList.remove('qpulse');void n.offsetWidth;n.classList.add('qpulse');setTimeout(()=>n.classList.remove('qpulse'),2600);}
    if(qOn()&&run.game===0&&!QUIET.ghost&&!$('shop').hidden){if(!QSHOP0)QSHOP0=performance.now();else if(performance.now()-QSHOP0>1100&&!(COUNTER.held&&COUNTER.held())&&qGhost()){QUIET.ghost=1;qSave();qLog('ghost');}}
    else QSHOP0=0;}}catch(e){console.error(e);}requestAnimationFrame(qLoop);})();
// ---------- the lab's cover: Play (or Continue), Start over as a new player, the Results log, back to the labs ----------
// It stands in for the real cover, so the first game starts on Play as it would on a phone. Not shown to the bots and test tools (?cover=on shows it, ?cover=off hides it).
function qFresh(){try{const L=window.localStorage,ks=[];for(let i=0;i<L.length;i++){const k=L.key(i);if(k&&k.indexOf('advten-quiet-')===0)ks.push(k);}ks.forEach(k=>L.removeItem(k));}catch(e){}location.replace(location.pathname);}
(function qCover(){const cq=TQ.get('cover');if(cq==='off'||TQ.get('scene')||BOTPAGE&&cq!=='on')return;QCOVER=true;
  let sv=null;try{sv=JSON.parse(LSX.getItem(SAVE)||'null');}catch(e){}const cont=sv&&sv.run&&!sv.run.done;
  const el=document.createElement('div');el.id='qcover';
  el.innerHTML=`<div class="qbox"><h1>Temperance Lanes</h1><p class="qsub">First-run lab: a quiet first game, a shop that grows</p>`
    +`<button type="button" class="main" id="qplay">${cont?`Continue · game ${sv.run.game+1}`:'Play'}</button>`
    +`<p class="qstate">${qOn()?'This phone plays as a new player.':'This phone has played before: the full game.'}</p>`
    +`<div class="qlinks"><button type="button" id="qfresh">Start over as a new player</button><button type="button" id="qlog">Results log</button><a href="../">Labs</a></div></div>`;
  document.body.appendChild(el);
  el.querySelector('#qplay').addEventListener('click',()=>{QCOVER=false;el.remove();
    if(g&&run&&g.mode==='aim'&&g.frame===0&&!g.frames[0].balls.length&&!sheetUp()){if(!BOSS&&g.toast==='boss')g.toastT=2.6;tipKey='';tipsGame();}});
  const fr=el.querySelector('#qfresh');fr.addEventListener('click',()=>{if(!fr.classList.contains('ask')){fr.classList.add('ask');fr.textContent='Erase this lab’s save? Tap again';return;}qFresh();});
  el.querySelector('#qlog').addEventListener('click',()=>{openLog();});})();
// the same, in the menu (the shop's Menu, or RACK's)
(function qMenu(){const box=$('menuSheet').querySelector('.box'),rows=box.querySelectorAll('.row'),row=document.createElement('div');row.className='row';
  row.innerHTML='<button type="button" id="qMenuFresh">Start over as a new player</button>';box.insertBefore(row,rows[rows.length-1]);
  const b=row.firstChild;b.addEventListener('click',()=>{if(!b.classList.contains('ask')){b.classList.add('ask');b.textContent='Erase this lab’s save? Tap again';return;}qFresh();});})();
