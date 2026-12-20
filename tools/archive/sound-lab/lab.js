// ---------------- the lab: a picker, one sound at a time, starting from the game's sounds ----------------
// Refreshed 13 December 2026 (Josh: "Pls refresh sound lab based on the sounds in the game today"): the sound block above is the game's own
// (labs/archive/grown-pins/index.html, between //SND-START and //SND-END), with the game's picks, levels and band. Every event the game plays is here,
// its sound in the game marked "in the game" and played first; the other candidates are the ones the block still has. Built by
// tools/sound-lab/refresh.py: re-run it after the game's sounds change.
const $=id=>document.getElementById(id);
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/*GAME-SETUP*/
const GAMEPICK=Object.assign({},SND.pick);   // what the game plays, set just above by the game's own SND.use

// Moments: a sound heard where the game plays it. Each takes an SND and a start time and returns its length.
const TEN=[1,2,1,4,2,8,4,16,2,32],TEN_AT=[0,30,55,90,140,180,240,300,370,450];
const card=(s,t,n,score,need)=>{for(let j=0;j<n;j++)s.tick(j,{at:t+j*.09});const ts=t+n*.09+.12;s.slam({at:ts,score,need});s.bar({at:ts+.55,down:score<0});return ts+.9-t;};
const SEQ={
  throwHit(s,t){s.newBall();s.release({at:t});s.roll(1.2,{at:t+.06});s.impact(.85,{at:t+1.26});[2,1,4].forEach((v,k)=>s.pin(v,{n:k,at:t+1.28+k*.07}));return 2.4;},
  gutter(s,t){s.release({at:t});s.roll(1.0,{at:t+.06});s.gutter({at:t+1.08});return 2.1;},
  cascade(s,t){s.impact(.85,{at:t});[2,1,4,2,8,1,16].forEach((v,k)=>s.pin(v,{n:k,at:t+.03+k*.06}));return 1.6;},
  power(s,t){s.release({at:t});s.roll(1.0,{at:t+.06});s.impact(.85,{at:t+1.06});s.pin(4,{n:0,at:t+1.08});s.power({at:t+1.2});s.pin(8,{n:1,at:t+1.32});s.pin(8,{n:2,at:t+1.4});return 2.3;},
  advance(s,t){s.impact(.85,{at:t});[2,4,1].forEach((v,k)=>s.pin(v,{n:k,at:t+.03+k*.08}));s.advance(6,{at:t+1.0,near:true});return 1.8;},
  breach(s,t){s.advance(6,{at:t});s.breakThrough(4,{at:t+.32});return 1.2;},
  comeBack(s,t){s.ballReturn({at:t});s.release({at:t+1.6});s.roll(.8,{at:t+1.66});return 2.6;},
  lastFrame(s,t){s.ballReturn({at:t});s.last({at:t+1.2});return 2.2;},
  strike(s,t){s.newBall();s.release({at:t});s.roll(1.3,{at:t+.06});s.impact(.85,{at:t+1.36});TEN.forEach((v,k)=>s.pin(v,{n:k,at:t+1.38+TEN_AT[k]/1000}));return 2.38+s.strike(2,{at:t+2.38});},
  card(s,t){s.impact(.85,{at:t});[2,1,4,8].forEach((v,k)=>s.pin(v,{n:k,at:t+.03+k*.08}));return .9+card(s,t+.9,4,15,40);},
  bigCard(s,t){s.impact(.85,{at:t});TEN.forEach((v,k)=>s.pin(v,{n:k,at:t+.03+TEN_AT[k]/1000}));return 1.1+card(s,t+1.1,10,72,40);},
  win(s,t){s.impact(.85,{at:t});[4,2,8,16].forEach((v,k)=>s.pin(v,{n:k,at:t+.03+k*.09}));const L=card(s,t+.8,4,30,20);s.win({at:t+.8+L,over:1.5});return .8+L+1.8;},
  boss(s,t){s.tap({at:t});s.bossAppear({at:t+.2});return 2.6;},
  bossBeaten(s,t){s.impact(.85,{at:t});TEN.forEach((v,k)=>s.pin(v,{n:k,at:t+.03+TEN_AT[k]/1000}));const L=s.strike(2,{at:t+1.0});s.bossBeaten({at:t+1.0+L+.1});return 4.5;},
  runWon(s,t){s.impact(.85,{at:t});TEN.forEach((v,k)=>s.pin(v,{n:k,at:t+.03+TEN_AT[k]/1000}));s.runWon({at:t+1.0});return 4.9;},
  runOver(s,t){s.advance(6,{at:t});s.breakThrough(8,{at:t+.32});s.runOver({at:t+1.1});return 3.6;},
  taps(s,t){s.tap({at:t});s.tap({at:t+.3});s.tap({at:t+.75});return 1;},
  buy(s,t){s.pickUp({at:t});s.buy({at:t+.45});return 1.1;},
  pair(s,t){s.pickUp({at:t});s.place({at:t+.45});s.coin({at:t+.57});return 1.3;},
  level(s,t){s.pickUp({at:t});s.levelUp(2,{at:t+.45});s.pickUp({at:t+1.5});s.levelUp(3,{at:t+1.95});return 2.9;},
  sell(s,t){s.tap({at:t});s.sell({at:t+.28,value:6});return 1;},
  deny(s,t){s.pickUp({at:t});s.deny({at:t+.4});s.pickUp({at:t+1.1});s.buy({at:t+1.5});return 2.2;},
  reroll(s,t){s.reroll({at:t});s.reroll({at:t+.9});return 1.6;},
  undo(s,t){s.pickUp({at:t});s.buy({at:t+.45});s.undo({at:t+1.3});return 1.6;},
  claw(s,t){s.clawMove(.9,{at:t});s.clawMove(.5,{at:t+1.0});s.clawGrab({at:t+1.55});s.clawMove(1.0,{at:t+2.0});s.prize({at:t+3.1});return 5;},
  shake(s,t){s.clawShake({at:t});s.clawMove(.8,{at:t+1.0});s.clawGrab({at:t+1.85});return 2.4;},
  // "Play a whole ball" and "Play a whole shop and claw turn", with the picks
  ball(s,t){s.ballReturn({at:t});const L=SEQ.strike(s,t+1.5),L2=card(s,t+1.5+L+.1,10,90,60);s.win({at:t+1.5+L+.1+L2,over:1.5});return 1.5+L+L2+2;},
  shop(s,t){let x=t;for(const k of ['buy','deny','pair','level','reroll','undo','sell'])x+=SEQ[k](s,x)+.2;return x-t+SEQ.claw(s,x);}
};
function wholeBall(s){s=s||SND;return SEQ.strike(s,s.now()+.05);}   // used by tools/sound-test.js

// The events, in the order a run meets them. c: candidates, variant -> what it sounds like (the game's is put first and marked).
// ctx: the moment it is heard in. fam: a family, played as a ladder; arg(step) is what the game passes for that step.
const GROUPS=['Lane','Score','Games','Shop','Claw'];
const EVENTS=[
 {id:'release',g:0,name:'Ball lands on the lane',c:{thud:'Lane thud',whoosh:'Launch whoosh',mallet:'Low mallet note'},ctx:['In a throw','throwHit']},
 {id:'roll',g:0,name:'Ball rolls down the lane',c:{build:'Rumble that builds',away:'Rumble that fades',riser:'Rising synth tone',boards:'Ticking over the boards'},ctx:['In a throw','throwHit']},
 {id:'impact',g:0,name:'Ball hits the pins',c:{cracks:'Wood crack, three ways',crack:'Wooden crack',punch:'Arcade punch',drum:'Kettle drum and rim'},ctx:['In a throw','throwHit']},
 {id:'pin',g:0,name:'A pin falls',c:{ladder:'Climbing mallet',wood:'Wood and chime',arcade:'Arcade blips',till:'Till bells',pins:'Bare pins, no notes'},ctx:['In a seven-pin cascade','cascade'],
   fam:{steps:[1,2,4,8,16,32],label:v=>'+'+v,gap:.28,head:'By worth'}},
 {id:'gutter',g:0,name:'Gutter ball',c:{clunk:'Hollow clunk',blips:'Two falling blips',mallet:'Two low mallet notes'},ctx:['After a roll','gutter']},
 {id:'power',g:0,name:'A pin’s rule fires',c:{clack:'Relay clack',zap:'Spark zap',chime:'Struck chime'},ctx:['Among falling pins','power']},
 {id:'advance',g:0,name:'Standing pins advance',c:{setter:'Shuffle, a tick near the line',shuffle:'Pinsetter shuffle',synth:'Two quick blips',mallet:'Mallet step up'},ctx:['After three pins fall','advance']},
 {id:'breakThrough',g:0,name:'A pin crosses the red line',c:{bell:'Cracked bell',thud:'Low thud and buzz',alarm:'Alarm blips'},ctx:['As the pins advance','breach'],
   fam:{steps:[1,2,4,8,16,32],label:v=>'−'+v,gap:.3,head:'By cost'}},
 {id:'ballReturn',g:0,name:'Ball comes back',c:{rumble:'Rumble and knock',synth:'Synth sweep and ping',bells:'Three bells and a mallet'},ctx:['Before the next throw','comeBack']},
 {id:'last',g:0,name:'Last frame',c:{bell:'Crossing bell, four strokes'},ctx:['As the ball comes back','lastFrame']},
 {id:'strike',g:1,name:'Strike',c:{stab:'Rack crash, rising stabs',crash:'Crash and chord',arcade:'Arcade jackpot',rattle:'Crash and pinsetter',peal:'Crash and bell peal'},ctx:['After the roll and the hit','strike']},
 {id:'tick',g:1,name:'Points count up',c:{chip:'Small chips up the ladder'},ctx:['After four pins','card'],
   fam:{steps:[0,1,2,3,4,5,6,7,8,9],label:v=>String(v+1),gap:.06,head:'Pin by pin'}},
 {id:'slam',g:1,name:'The ball’s total lands',c:{land:'Thump, more for a bigger ball'},ctx:['After a ten-pin ball','bigCard'],
   fam:{steps:[-1,.1,.3,1,2,5],label:v=>v<0?'lost':v<1?Math.round(v*100)+'%':'×'+v,gap:.5,head:'Against what the game needed',arg:v=>({score:Math.round(v*40),need:40})}},
 {id:'bar',g:1,name:'Score bar fills',c:{chunk:'Register ka-chunk'},ctx:['After four pins','card'],
   fam:{steps:[1,-1],label:v=>v>0?'up':'down',gap:.4,arg:v=>({down:v<0})}},
 {id:'win',g:2,name:'Target reached',c:{vibes:'Four notes up, organ chord',bells:'Rising bells and chord',arcade:'Arcade fanfare',alley:'Pins and counter bell'},ctx:['After the last ball','win'],
   fam:{steps:[1,2],label:v=>v<2?'just made':'twice the target',gap:.6,arg:v=>({over:v})}},
 {id:'bossAppear',g:2,name:'Boss appears',c:{rivals:'Snare roll and two brass hits',lights:'Arena lights, bank by bank',grind:'Low hit and grind',siren:'Arcade warning',toll:'Tolling bell'},ctx:['After a tap','boss']},
 {id:'bossBeaten',g:2,name:'Boss beaten',c:{chords:'Crash and three chords',arcade:'Arcade victory run',peal:'Bells in turn, then all'},ctx:['After the winning strike','bossBeaten']},
 {id:'runWon',g:2,name:'Run won',c:{band:'The whole band'},ctx:['After the last pins','runWon']},
 {id:'runOver',g:2,name:'Run over',c:{dusk:'One soft low chord',lights:'Four falling notes',powerdown:'Arcade power-down',breakers:'Breakers off, hum dies'},ctx:['After a crossing','runOver']},
 {id:'tap',g:3,name:'Button tap',c:{click:'Short dry click',tick:'Soft tick',knock:'Wood knock',bell:'Small bell'},ctx:['Three taps','taps']},
 {id:'pickUp',g:3,name:'Lift a piece',c:{lift:'Light lift tick'},ctx:['Then it is bought','buy']},
 {id:'buy',g:3,name:'Purchase',c:{register:'Clack, register key, coin',till:'Till drawer and bell',coin:'Coin blip',mallet:'Mallet chord',slot:'Coin in the slot'},ctx:['After a lift','buy']},
 {id:'place',g:3,name:'Two pins paired',c:{clamp:'Ratchet and clamp',snap:'Snap, rise and bell',arcade:'Arcade power-up'},ctx:['After a lift, with the coin','pair']},
 {id:'coin',g:3,name:'Coin as a pair is paid',c:{ching:'Coin, two notes'},ctx:['After a lift and the pair','pair']},
 {id:'levelUp',g:3,name:'A pin levels up',c:{converge:'Two notes meet on a bell'},ctx:['Level 2, then level 3','level'],
   fam:{steps:[2,3],label:v=>'L'+v,gap:.4}},
 {id:'sell',g:3,name:'A pin is sold',c:{coins:'Coins in the till, drawer',till:'Drawer and coins',coin:'Falling coin blip',mallet:'Mallet notes down'},ctx:['After a tap','sell'],
   fam:{steps:[2,6,10],label:v=>'$'+v,gap:.4,arg:v=>({value:v})}},
 {id:'deny',g:3,name:'Can’t afford it',c:{flat:'Two low muffled notes',buzz:'Two low buzzes',knock:'Knock on the counter',mallet:'One damped note'},ctx:['Then a purchase','deny']},
 {id:'reroll',g:3,name:'Reroll',c:{wheel:'Ratchet wheel and coin'},ctx:['Twice','reroll']},
 {id:'undo',g:3,name:'Undo',c:{back:'Quick sweep back'},ctx:['After a purchase','undo']},
 {id:'clawMove',g:4,name:'Claw moving',c:{motor:'Geared motor',blips:'Stepping blips',pulse:'Two soft notes in turn'},ctx:['In a claw turn','claw']},
 {id:'clawGrab',g:4,name:'Claw grabs',c:{servo:'Servo and two clicks',pinch:'Arcade pinch',clang:'Metal jaws ring'},ctx:['In a claw turn','claw']},
 {id:'clawShake',g:4,name:'Reshuffle',c:{rattle:'Prizes rattle',jiggle:'Arcade jiggle',bells:'Bell-tree shake'},ctx:['Then the claw goes','shake']},
 {id:'prize',g:4,name:'Prize drops into the tray',c:{bells:'Bell trill and coins',arcade:'Rising payout run',coins:'Thunk and coin pour'},ctx:['In a claw turn','claw']}
];
// the game's candidate first; any candidate the block doesn't have is dropped, any it has and the list doesn't name is added by its key
for(const e of EVENTS){const g=GAMEPICK[e.id],have=SND.variants[e.id]||[],c={};e.game=g;if(have.includes(g))c[g]=e.c[g]||g;for(const k of Object.keys(e.c))if(have.includes(k))c[k]=e.c[k];for(const k of have)if(!c[k])c[k]=k;e.c=c;}
const EV={};EVENTS.forEach((e,i)=>{e.i=i;EV[e.id]=e;});
// music: one song per level look, in the arrangement for the lane, the shop (and the cards around it) or a boss game
const LOOKS={rec:['The Rec Room','Walking bass and vibes, swung, 92'],night:['After Close','Sparse and cool: long bass, electric piano, 76'],computer:['The Computer','Square arpeggio and a short tune, 104'],
  arrival:['Arrival','Bells turning high, a slow pad, 80'],beacon:['The Weather Beacon','Rolling arpeggio, a horn, a blinking bell, 100'],palm:['The Palm House','Bossa: electric piano, vibraphone, rim, 96'],
  sinkhole:['The Sinkhole','Low held bass, slow drips, a heartbeat, 84'],lake:['The Lake Goes Out','Upbeat shuffle: organ stabs, mallet riff, 112']};
const MODES={lane:'Lane',shop:'Shop',boss:'Boss game'};
const WHY=['too harsh','too soft','too long','too cute','too plain','not bowling','other'];
const ARG={roll:1.4,impact:.85,advance:6,breakThrough:4,pin:8,strike:2,clawMove:1.0,tick:3,levelUp:2};   // what a single audition plays

// ---- what he has chosen (its own keys, from 13 December; nothing here touches the game's) ----
// picks[event] = {c:'variant'} | {none:'reason'} | {off:1}; songs[look] = {keep:1} | {none:'reason'} | {off:1}
let ST=Object.assign({picks:{},songs:{},climb:true,at:0,view:'pick',page:0,song:'rec',mode:'lane'},LS.get('soundlab2-picker',{}));
let HIST=LS.get('soundlab2-history',[]);
Object.assign(SND.vol,LS.get('soundlab2-levels',{}));
let aud={},why=null,timer=null;
function save(){LS.set('soundlab2-picker',ST);LS.set('soundlab2-levels',SND.vol);LS.set('soundlab2-history',HIST.slice(-300));}
function usable(){const u=Object.assign({},GAMEPICK);for(const e of EVENTS){const p=ST.picks[e.id];if(p&&p.off)u[e.id]='off';else if(p&&p.c)u[e.id]=p.c;}u.climb=!!ST.climb;return u;}
function apply(){SND.use(usable());}
const state=(p,e)=>!p?'todo':p.off?'off':p.c?(e&&p.c===e.game?'kept':'picked'):'none';
function label(e){const p=ST.picks[e.id],s=state(p,e);
  return s==='todo'?'as in the game ('+e.c[e.game]+')':s==='kept'?'keep, as in the game ('+e.c[e.game]+')':s==='picked'?'change to '+e.c[p.c]:s==='off'?'no sound':'none of these'+(p.none?' ('+p.none+')':'');}
function songLabel(k){const p=ST.songs[k];return !p?'not heard yet':p.keep?'keep':p.off?'no music':'none of these'+(p.none?' ('+p.none+')':'');}
function counts(){let chosen=0,none=0;for(const e of EVENTS){const s=state(ST.picks[e.id],e);if(s==='picked'||s==='kept'||s==='off')chosen++;else if(s==='none')none++;}return {chosen,none,todo:EVENTS.length-chosen-none};}
function note(s){HIST.push({t:new Date().toTimeString().slice(0,8),s});}
function hint(s){$('hint').textContent=s;clearTimeout(timer);timer=setTimeout(()=>{$('hint').textContent='Phone silent switch off, volume up.';},2500);}

// ---- playing ----
function fire(e,v,step,at){const o={variant:v,at};let a=step;if(e.fam&&e.fam.arg&&step!=null){Object.assign(o,e.fam.arg(step));a=undefined;}
  if(a==null&&ARG[e.id]!=null&&!(e.fam&&e.fam.arg))a=ARG[e.id];return a!=null?SND[e.id](a,o):SND[e.id](o);}
function fresh(){SND.unlock();SND.cut();SND.newBall();return SND.now()+.04;}
function audition(e,v){let t=fresh();if(e.fam)for(const st of e.fam.steps){const L=fire(e,v,st,t);t+=(L||.3)+e.fam.gap;}else fire(e,v,null,t);}
function inContext(e,v){const t=fresh(),keep=SND.pick[e.id];apply();SND.pick[e.id]=v;SEQ[e.ctx[1]](SND,t);SND.pick[e.id]=keep;}
function sequence(name){const t=fresh();apply();return SEQ[name](SND,t);}
const current=e=>aud[e.id]||(ST.picks[e.id]&&ST.picks[e.id].c)||e.game;
const BD=SND.band;
function playSong(k,m){SND.unlock();if(!SND.ctx)return;if(BD.on)BD.stop(.05);BD.song=SND.band.songs[k]||'hall';BD.mode=m||ST.mode;setTimeout(()=>{BD.start(m||ST.mode);paint();},BD.on?0:60);}

// ---- screens ----
const VIEWS=[['pick','Pick'],['all','All sounds'],['music','Music'],['log','Log']];
function navBar(){$('tabs').innerHTML=VIEWS.map(([id,n])=>`<button role="tab" data-view="${id}" aria-selected="${ST.view===id}">${n}</button>`).join('');}
const noRow=(p,silent,a,b)=>`<div class="row"><button class="no" data-${a||'none'} aria-pressed="${!!(p&&'none' in p)}">${p&&p.none?'None of these: '+esc(p.none):'None of these'}</button><button data-${b||'off'} aria-pressed="${!!(p&&p.off)}">${silent}</button></div>`;
const whyPanel=()=>`<div id="why">${WHY.map(w=>`<button data-why="${w}">${w}</button>`).join('')}<button class="back" data-why="">no reason</button></div>`;
function viewPick(){const e=EVENTS[ST.at],p=ST.picks[e.id];
  return `<div class="pos"><span>${GROUPS[e.g]}</span><b>${e.i+1} of ${EVENTS.length}</b></div><h2>${esc(e.name)}</h2>
   <div class="cands">${Object.keys(e.c).map(k=>`<button class="cand" data-c="${k}" aria-pressed="${!!(p&&p.c===k)}"><i></i><span>${esc(e.c[k])}</span>${k===e.game?'<em>in the game</em>':''}</button>`).join('')}</div>
   ${why?whyPanel():`${e.fam?`<div class="row steps">${e.fam.steps.map(s=>`<button data-step="${s}">${e.fam.label(s)}</button>`).join('')}</div>`:''}
   <div class="row"><button class="play" data-ctx>${esc(e.ctx[0])}</button>${e.id==='pin'&&e.game!=='ladder'?`<button class="tog" data-climb aria-pressed="${!!ST.climb}">Climb with each pin</button>`:''}</div>
   ${noRow(p,'No sound here')}
   <div class="row go"><button data-go="-1"${ST.at===0?' disabled':''}>&lsaquo; Previous</button><button data-go="1"${ST.at===EVENTS.length-1?' disabled':''}>Next &rsaquo;</button></div>`}`;}
function viewAll(){const c=counts(),g=ST.page||0;
  return `<div class="pos"><span>${c.chosen} of ${EVENTS.length} decided</span><b>${c.none?c.none+' none of these · ':''}${c.todo} to go</b></div>
   <div class="seg">${GROUPS.map((n,i)=>`<button data-page="${i}" aria-pressed="${g===i}">${n}</button>`).join('')}</div>
   <div class="list">${EVENTS.filter(e=>e.g===g).map(e=>{const p=ST.picks[e.id],s=state(p,e);return `<button class="ov ${s}" data-jump="${e.i}"><span>${esc(e.name)}</span><span>${s==='todo'?'as in the game':s==='kept'?'keep':esc(s==='picked'?e.c[p.c]:s==='off'?'no sound':'none of these')}</span></button>`;}).join('')}</div>
   <div class="row"><button class="play" data-seq="ball">Play a whole ball with my picks</button><button class="play" data-seq="shop">Play a whole shop and claw turn</button></div>`;}
function viewMusic(){const k=ST.song,p=ST.songs[k];
  return `<div class="pos"><span>Music · a song per level look</span><b>${BD.on?esc(LOOKS[Object.keys(LOOKS).find(s=>SND.band.songs[s]===BD.song)||k][0])+' · '+MODES[BD.mode]:'stopped'}</b></div>
   <div class="cands two">${Object.keys(LOOKS).map(s=>`<button class="cand" data-song="${s}" aria-pressed="${s===k}"><i></i><span>${esc(LOOKS[s][0])}</span>${ST.songs[s]?`<em>${ST.songs[s].keep?'keep':ST.songs[s].off?'off':'no'}</em>`:''}</button>`).join('')}</div>
   <p class="sub">${esc(LOOKS[k][1])}</p>
   ${why?whyPanel():`<div class="seg">${Object.keys(MODES).map(m=>`<button data-mode="${m}" aria-pressed="${ST.mode===m}">${MODES[m]}</button>`).join('')}</div>
   <div class="row"><button class="tog" data-keep aria-pressed="${!!(p&&p.keep)}">Keep this song</button><button data-stop>Stop music</button><button class="play" data-seq="ball">Play a ball over it</button></div>
   ${noRow(p,'No music here','snone','soff')}`}`;}
// the box shows only what he decided, grouped (every line is in the Copy)
function viewLog(){const c=counts(),by={keep:[],picked:[],off:[],none:[]};
  for(const e of EVENTS){const p=ST.picks[e.id],s=state(p,e);if(s==='kept')by.keep.push(e.name);else if(s==='picked')by.picked.push(e.name+' → '+e.c[p.c]);else if(s==='off')by.off.push(e.name);else if(s==='none')by.none.push(e.name+(p.none?' ('+p.none+')':''));}
  const sg={keep:[],none:[],off:[]};for(const k of Object.keys(LOOKS)){const p=ST.songs[k];if(!p)continue;(p.keep?sg.keep:p.off?sg.off:sg.none).push(LOOKS[k][0]+(p.none?' ('+p.none+')':''));}
  const L=[c.chosen+' of '+EVENTS.length+' decided, '+c.none+' none of these; the rest stay as in the game.'];
  if(by.keep.length)L.push('Keep: '+by.keep.join(', ')+'.');if(by.picked.length)L.push('Change: '+by.picked.join('; ')+'.');if(by.off.length)L.push('No sound: '+by.off.join(', ')+'.');if(by.none.length)L.push('None of these: '+by.none.join(', ')+'.');
  if(sg.keep.length||sg.none.length||sg.off.length)L.push('Music: '+[sg.keep.length?'keep '+sg.keep.join(', '):'',sg.none.length?'none of these '+sg.none.join(', '):'',sg.off.length?'no music '+sg.off.join(', '):''].filter(Boolean).join('; ')+'.');
  return `<pre id="logBox">${esc(L.join('\n\n'))}</pre><div class="row"><button class="play" data-copy>Copy</button><button data-clear>Clear picks and history</button></div>`;}
function paint(){navBar();$('main').innerHTML=({pick:viewPick,all:viewAll,music:viewMusic,log:viewLog})[ST.view]();
  $('mute').setAttribute('aria-pressed',SND.muted);$('mute').textContent=SND.muted?'Muted':'Mute';save();}

// ---- the log: the summary first (one line per event, then each song), the tap-by-tap history after ----
function summary(){const c=counts(),out=['Temperance Lanes sound picks (Sound Lab, refreshed from the game 13 December), '+new Date().toISOString().slice(0,16).replace('T',' ')+' UTC',c.chosen+' of '+EVENTS.length+' decided, '+c.none+' none of these, '+c.todo+' not chosen (the game keeps its sound)'];
  GROUPS.forEach((gn,g)=>{out.push(gn.toUpperCase());for(const e of EVENTS)if(e.g===g)out.push(e.name+': '+label(e));});
  out.push('MUSIC');for(const k of Object.keys(LOOKS))out.push(LOOKS[k][0]+': '+songLabel(k));
  out.push('Levels: all '+SND.vol.master.toFixed(2)+', effects '+SND.vol.fx.toFixed(2)+', music '+SND.vol.music.toFixed(2));
  const ch={};for(const e of EVENTS){const p=ST.picks[e.id];if(p&&p.off)ch[e.id]='off';else if(p&&p.c&&p.c!==e.game)ch[e.id]=p.c;}if(Object.keys(ch).length)out.push('Changes for the game: SND.use('+JSON.stringify(ch)+')');
  return out;}
function logText(){return summary().concat(['','HISTORY ('+HIST.length+' taps)'],HIST.map(h=>h.t+' '+h.s)).join('\n');}
function copyLog(){const s=logText(),done=()=>hint('Copied.');
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(done,()=>fallbackCopy(s,done));else fallbackCopy(s,done);}
function fallbackCopy(s,done){const ta=document.createElement('textarea');ta.value=s;ta.style.cssText='position:fixed;left:-999px';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done();}catch(e){}ta.remove();}

// ---- taps ----
function setPick(key,p,what){ST.picks[key]=p;apply();note(what);}
function setSong(p,what){ST.songs[ST.song]=p;note(what);}
$('main').onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,e=EVENTS[ST.at],mus=ST.view==='music',sk=ST.song,sname=LOOKS[sk][0]+' song';
  if('why' in d){const p=mus?ST.songs[sk]:ST.picks[e.id];if(p&&'none' in p){p.none=d.why;note((mus?sname:e.name)+': none of these ('+(d.why||'no reason')+')');}why=null;}
  else if(d.c){aud[e.id]=d.c;why=null;setPick(e.id,{c:d.c},e.name+': chose and played '+e.c[d.c]+(d.c===e.game?' (in the game)':''));audition(e,d.c);}
  else if(d.step){const v=current(e);note(e.name+': played '+e.c[v]+' '+e.fam.label(+d.step));fire(e,v,+d.step,fresh());}
  else if('ctx' in d){const v=current(e);note(e.name+': played '+e.c[v]+', '+e.ctx[0].toLowerCase());inContext(e,v);}
  else if('climb' in d){ST.climb=!ST.climb;apply();note('Climb with each pin: '+(ST.climb?'on':'off'));inContext(e,current(e));}
  else if('none' in d){const p=ST.picks[e.id];if(p&&'none' in p){why=e.id;}else{SND.cut();setPick(e.id,{none:''},e.name+': none of these');why=e.id;}}
  else if('off' in d){why=null;const p=ST.picks[e.id];if(p&&p.off)setPick(e.id,null,e.name+': cleared');else{SND.cut();setPick(e.id,{off:1},e.name+': no sound here');}}
  else if(d.go){why=null;SND.cut();ST.at=Math.max(0,Math.min(EVENTS.length-1,ST.at+ +d.go));}
  else if(d.page){ST.page=+d.page;}
  else if(d.jump){ST.at=+d.jump;ST.view='pick';}
  else if(d.seq){note('Played '+(d.seq==='ball'?'a whole ball':'a whole shop and claw turn')+' with my picks');sequence(d.seq);}
  else if(d.song){why=null;ST.song=d.song;note(LOOKS[d.song][0]+' song: played, '+MODES[ST.mode].toLowerCase());playSong(d.song);}
  else if(d.mode){ST.mode=d.mode;note(sname+': '+MODES[d.mode].toLowerCase());if(BD.on)BD.setMode(d.mode);else playSong(sk,d.mode);}
  else if('keep' in d){const p=ST.songs[sk];if(p&&p.keep){delete ST.songs[sk];note(sname+': cleared');}else setSong({keep:1},sname+': keep');}
  else if('snone' in d){const p=ST.songs[sk];if(p&&'none' in p){why=sk;}else{setSong({none:''},sname+': none of these');why=sk;}}
  else if('soff' in d){why=null;const p=ST.songs[sk];if(p&&p.off){delete ST.songs[sk];note(sname+': cleared');}else setSong({off:1},sname+': no music here');}
  else if('stop' in d){if(BD.on)BD.stop(.2);}
  else if('copy' in d){copyLog();return;}
  else if('clear' in d){if(b.dataset.sure){ST.picks={};ST.songs={};ST.climb=true;HIST=[];aud={};apply();hint('Cleared.');}else{b.dataset.sure=1;b.textContent='Tap again to clear';return;}}
  paint();};
$('tabs').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;SND.unlock();SND.cut();SND.tap();why=null;ST.view=b.dataset.view;paint();};
for(const [id,k] of [['vMaster','master'],['vFx','fx'],['vMusic','music']]){$(id).value=Math.round(SND.vol[k]*100);$(id).oninput=ev=>{SND.unlock();SND.setVolume({[k]:ev.target.value/100});save();};}
$('mute').onclick=()=>{SND.unlock();SND.mute();paint();};
if(!VIEWS.some(v=>v[0]===ST.view))ST.view='pick';ST.at=Math.max(0,Math.min(EVENTS.length-1,ST.at|0));if(!LOOKS[ST.song])ST.song='rec';if(!MODES[ST.mode])ST.mode='lane';
apply();paint();
// iPhone: the context only runs after a touch; and ask for the "playback" session so the lab is heard even with the silent switch on (lab only)
const wake=()=>{SND.unlock();try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}};
['touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,wake,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(!SND.ctx)return;if(document.hidden){if(BD.on)BD.stop(.1);}else if(SND.ctx.state!=='running')SND.ctx.resume();});
