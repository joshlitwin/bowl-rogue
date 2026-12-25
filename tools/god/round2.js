// ================= the god fight (Josh, 25 December, 07:21: "eye behind the pins to get enough score to open its eye (drain the score meter) and then you get a free throw at its eye (doesn't cost a frame), then the meter refills and you do that until you hit it's eye three times. On the third hit it goes down for good. We can save the ball charges up animation too") =================
// Ten frames at the pins. Everything you score drains its meter. Empty, its eye opens: your pins leap into the ball and you have one free throw at it. In the gold or the ball of its eye is a hit; anything else and the lid comes down on half a meter.
// One attack to each meter, after every throw, so it never changes while you are learning it: it takes the pin it stares at, stones come up, its own ball rolls. Ten frames gone and it is still awake: one more try, its wounds kept. Then you have lost.
// State: g.k3 (saved): hits so far; base the score when this meter began, hp its size; on the attack coming after this throw, c its strip, at the stones' spots, want the pin it stares at (rack index); stones standing, left how long; free the eye is open; kept your pins while they are in the ball; seen what she has already said.
const K3HP=[90,150,220],K3ACT=['stare','stones','ball'],K3AGAIN=.5;   // the three meters, their attacks, and how much of a meter a miss gives back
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
const k3=()=>g&&g.k3||null,K3LINE=99;   // the red line stays where it is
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
const k3Posts=()=>{if(!BOSS||BOSS.god!=='fight')return;if(g.k3&&g.k3.stones)BOSS.posts=g.k3.stones.map(o=>({x:o.x,y:o.y,r:13}));else delete BOSS.posts;};
// what it will do after this throw, on show from now. quiet: it is planned but she says nothing yet
function k3Plan(quiet){const k=g.k3,last=g.frame>=ballsLeftMax()-1,q=[];k.on=k.free||last?null:K3ACT[Math.min(k.hits,2)];k.c=null;k.at=null;k.want=-1;k.safe=false;
  if(k.on==='ball'){let best=0,bv=-1;const M=k3Own();for(let c=-2;c<=2;c++){if(c===k.pc)continue;const v=M.filter(p=>Math.abs(p.x-colX(c))<=RIVALR).reduce((a,p)=>a+p.v,0)+(2-Math.abs(c))*.1;if(v>bv){bv=v;best=c;}}k.c=k.pc=best;}
  else if(k.on==='stones'){if(k.stones&&k.left>1)k.on=null;else{const h=k.sn=((k.sn===undefined?k.seed:k.sn)+1)%3,X=[[-58,8],[-8,58],[-36,36]][h];k.at=X.map((x,i)=>({x:180+x,y:398+(i?-16:0)}));}}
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
  o.innerHTML='<div><i style="background-image:url('+K3POSE[again?'12':'17']+')"></i><p><b>'+say[0]+'</b>'+(say[1]?'<span>'+say[1]+'</span>':'')+'</p><div class="row">'+(again?'<button class="main" data-k="go" type="button">One more try</button>':'<button data-k="notes" type="button">Show me</button><button class="main" data-k="go" type="button">Let’s go</button>')+'</div></div>';
  document.body.appendChild(o);gfPlay('notebook');const t0=performance.now(),go=()=>{o.remove();const q=g.k3.owed||[];g.k3.owed=null;g.t0=performance.now();k3Talk(q);saveRun('aim');};
  o.addEventListener('pointerdown',e=>e.stopPropagation());o.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b||performance.now()-t0<300)return;if(b.dataset.k==='notes'){o.hidden=true;k3Notes(go);}else go();});}
const k3Strip=f=>g.k3.on==='ball'&&f===g.frame?{c:g.k3.c,after:f+1}:null;
const k3Taken=p=>gfBlack({t:p.item.t,lv:p.item.lv||1,t2:p.item.t2,lv2:p.item.lv2,own:run.rack.indexOf(p.item)});
// all ten are always somewhere: a pin that found no room on a full lane is set in the nearest free place from the back
function k3Whole(P){const at=new Set(P.map(p=>p.c+','+p.k)),on=new Set();for(const p of P)if(p.item){const i=p.item.rot?(p.item.was&&p.item.was.own):run.rack.indexOf(p.item);if(i!==undefined&&i>=0)on.add(i);}
  run.rack.forEach((it,i)=>{if(on.has(i))return;for(let k=0;k<=LK();k++)for(const c of[0,-1,1,-2,2,-3,3]){if((c+k)%2!==0||at.has(c+','+k))continue;at.add(c+','+k);P.push(mkPin(c,k,1,it));return;}});return P;}
// the pins have moved up: an attack that comes from below or above gets its own moment, then the next throw
const K3LEN=k=>still||BOTPAGE?.05:k==='wait'?1.3:typeof GODATK!=='undefined'?GODATK.LEN[k]||.8:.8;
function k3After(){const k=g.k3;g.pins=k3Whole(g.pins);if(k.stones&&--k.left<=0)k.stones=null;k3Posts();if(k.gotBack){k.gotBack=0;k.news='back';}
  const drained=total()>=run.target;   // its meter is empty: it has no time to strike
  if(!drained&&(k.on==='stones'||k.on==='stare'&&!k.safe&&k3WantPin())){g.atk={kind:k.on,t:0};g.mode='atk';gfPlay(k.on==='stones'?'land':'goblack');return true;}if(k.on==='stare'&&k.safe)k.news='safe';k3Go();return true;}
const k3WantPin=()=>g.k3.want<0?null:g.pins.find(p=>!p.down&&!p.broke&&p.item===run.rack[g.k3.want])||null;
// the pin it stares at is safe once your ball has touched it, a Shield too
function k3Mark(){const k=g.k3;if(!k)return;if(k.want>=0){const p=g.pins.find(p=>p.item===run.rack[k.want]);if(p&&(p.down||p.saved))k.safe=true;}if(g.pins.some(p=>p.down&&p.item&&p.item.rot))k.gotBack=1;}
function k3Tick(dt){const her=$('k3her');if(her&&her.classList.contains('on')&&!(g.mode==='aim'&&!g.ready))k3Hush();if(g.mode!=='atk')return;g.atk.t+=dt;if(g.atk.t<K3LEN(g.atk.kind))return;const k=g.k3;
  if(g.atk.kind==='stones'){k.stones=k.at;k.left=2;k.born=lastT;k3Posts();}
  else if(g.atk.kind==='stare'){const p=k3WantPin();if(p){const i=g.pins.indexOf(p),q=mkPin(p.c,p.k,Math.max(4,p.v>>1),k3Taken(p),p.stand,{shield:0});g.pins[i]=q;k.news='took';}}
  g.atk=null;k3Go();}
function k3Go(){g.step=null;if(total()>=run.target){k3Gather();return;}g.mode='aim';g.ready=false;g.t0=performance.now();k3Plan();hint();setBtn();board();saveRun('aim');endWarn();}
// the last frame emptied its meter: that throw is still yours
function k3Late(left,fell){if(!g.k3||total()<run.target)return false;g.pins=k3Whole(left.concat(fell.filter(p=>p.item&&!p.item.rot&&!p.item.duck).map(p=>mkPin(p.c,p.k,p.v,p.item,p.stand))));g.frame=ballsLeftMax();g.atk={kind:'wait',t:0};g.mode='atk';board();setBtn();return true;}
// ---- its eye opens: your pins go into the ball. The ones it has stay on the lane, in the way ----
const k3Pack=p=>({c:p.c,k:p.k,v:p.v,i:run.rack.indexOf(p.item),stand:!!p.stand,shield:p.shield||0,w:p.w||0,b:p.b||0,wk:p.wk||0,cracked:!!p.cracked,hold:!!p.hold,rb:!!p.rb});
const k3Unpack=o=>{const p=mkPin(o.c,o.k,o.v,run.rack[o.i],o.stand,{shield:o.shield,w:o.w,b:o.b,wk:o.wk});p.cracked=o.cracked;p.hold=o.hold;p.rb=o.rb;return p;};
const k3Clear=()=>{g.toast=null;g.toastT=0;g.toastHold=false;g.tally=null;};   // the last throw's card would sit over the free one
function k3Gather(){const k=g.k3,up=k3Own();k3Hush();k3Clear();k.on=null;k.stones=null;k.at=null;k.free=true;k3Posts();k.kept=up.map(k3Pack);while(!g.frames[g.frame])g.frames.push({balls:[],marks:[]});
  g.pw=Math.max(1,up.reduce((a,p)=>a+p.v,0));g.gath={t:0,from:up.map(p=>({x:p.x,y:p.y,v:p.v,kind:p.kind,item:p.item})),guards:g.pins.filter(p=>p.item&&p.item.rot&&!p.down&&!p.broke)};g.pins=g.gath.guards.slice();g.mode='gather';g.ready=false;setBtn();board();gfMusic(3);gfPlay('open');gfPlay('gather',{count:up.length});}
// the free throw has landed
function k3Blow(){const k=g.k3,hit=(g.part||0)>=.5,own=g.pins.filter(p=>p.down&&p.item&&p.item.rot).length,_=k3Clear(),rot=g.pins.filter(p=>!p.down&&!p.broke&&p.item&&p.item.rot);g.live=0;
  if(g.pend){Object.assign(g.pend,{tips:'',down:own,downValue:0,notes:'free throw at its eye, '+(hit?'hit '+(k.hits+1)+' of 3':'missed'),swept:0,points:0,mult:1,score:0,broke:0,cost:0,net:0,result:'eye',after:'',rules:'',taps:TAPS.lane,top:topLine(run)});TAPS.lane=0;LOG.push(g.pend);g.pend=null;saveLog();}
  g.last=g.trail;g.sim=null;g.part=undefined;g.pw=0;g.et=undefined;k.free=false;k.opens++;
  if(hit&&k.hits>=2){k.hits=3;k3Down();return;}
  if(hit){k.hits++;k.hp=k3Hp(k.hits);k.base=total();k.news='hit';}else{k.base=total()-Math.round(k.hp*(1-K3AGAIN));k.news='miss';}
  k3Aim();g.pins=k3Whole(rot.concat((k.kept||[]).map(k3Unpack)));k.kept=null;gfMusic(2);
  if(g.frame>=ballsLeftMax()){g.mode='over';g.left=0;board();setBtn();g.endWait=still||BOTPAGE?0:1.6;g.wonAt=null;if(!(g.endWait>0))endGame();return;}
  g.mode='aim';g.ready=false;g.t0=performance.now();board();topBar();hint();setBtn();k3Plan();saveRun('aim');endWarn();}
function k3Down(){g.hitEye=true;run.target=Math.max(1,total());GFS.dead=lastT;g.k3.stones=null;k3Posts();g.pins=[];g.mode='over';g.left=Math.max(0,ballsLeftMax()-g.frame);board();setBtn();gfPlay('die');gfMusic(0);g.toastHold=false;g.toastT=0;g.endWait=still||BOTPAGE?0:2.75;g.wonAt=null;saveRun('godend');if(!(g.endWait>0))endGame();}
// ten frames gone (Josh, 07:25: "maybe we give players "one more try" so it doesn't feel like a let down. Two losses and you really lose"): the same god, its wounds kept, ten new frames
function k3Again(){if(!g||!g.k3||g.k3.hits>=3||run.k3try)return false;run.k3try=1;const k=g.k3;startGame();g.toast=null;g.toastT=0;gfMusic(k.hits?2:1);k3Open({hits:k.hits,opens:k.opens,seed:k.seed});saveRun('aim');return true;}
// ---- the picture ----
function k3State(S){const k=g.k3,now=lastT,dt=clamp((now-(k3State.p||now))/650,0,.1);k3State.p=now;S.hp=k.hits>=3?0:k3Life();if(k.free||g.mode==='over'&&k.hits>=3)return S;
  S.open=[.16,.3,.42][Math.min(2,k.hits)];if(k.on==='stare'){const p=k3WantPin();if(p)S.look=[clamp((p.x-180)/90,-1,1),.8];S.open=Math.max(S.open,.34);}return S;}
function k3Atk(){const k=g.k3,h=g.mode==='atk'&&g.atk.kind!=='wait'?g.atk.t/K3LEN(g.atk.kind):null,p=k.on==='stare'?k3WantPin():null,aim=g.mode==='aim'||g.mode==='roll'||g.mode==='settle';
  return{kind:k.free||g.mode==='over'||h===null&&!aim&&g.mode!=='step'?null:k.on,phase:h===null?'warn':'hit',u:h===null?0:clamp(h,0,1),t:lastT/1000,still,line:{y:rowY(4)+30,next:rowY(3)+30},at:k.at||[],pin:p?{x:p.x,y:p.y,spr:pinSprite(p.kind,p.item)}:null,stones:(k.stones||[]).map(o=>({x:o.x,y:o.y,age:(lastT-(k.born||0))/1000,sink:k.left===1&&g.mode==='step'?clamp(g.step.t/.5,0,1):0}))};}
const k3Under=cm=>{if(g.k3&&typeof GODATK!=='undefined')GODATK.under(c,cm,k3Atk());},k3Over=cm=>{if(g.k3&&typeof GODATK!=='undefined')GODATK.over(c,cm,k3Atk());};
// three small eyes by its meter: the ones you have hit are shut
function k3Board(){if(!g||!g.k3||!GHP)return;let e=GHP.d.querySelector('span');if(!e){e=document.createElement('span');GHP.d.insertBefore(e,GHP.d.firstChild);}const n=g.k3.hits;if(e.dataset.n===String(n))return;e.dataset.n=n;e.setAttribute('aria-label',n+' of 3 hits on its eye');
  e.innerHTML=[0,1,2].map(i=>i<3-n?'<svg viewBox="0 0 13 9" shape-rendering="crispEdges"><path fill="#8a1812" d="M4 0h5v1h2v1h1v1h1v3h-1v1h-1v1h-2v1H4V8H2V7H1V6H0V3h1V2h1V1h2z"/><path fill="#ffb040" d="M4 2h5v5H4z"/><path fill="#1a0a14" d="M5 3h3v3H5z"/><path fill="#fff6d0" d="M5 3h1v1H5z"/></svg>':'<svg viewBox="0 0 13 9" shape-rendering="crispEdges"><path fill="#a8584a" d="M0 4h1v1h2v1h7V5h2V4h1v2h-2v1H9v1H4V7H2V6H0z"/></svg>').join('');}
// ---- her notebook: what it does, in few words and a drawing. A tap turns the page (Josh, 07:25: "she could offer you to read it before and learn the attacks (cryptic)") ----
const k3Notes=then=>{const L=['pick','under','bowls','thrice'];let i=0;const go=()=>{if(i<L.length)k3Note(L[i++],go);else if(then)then();};go();};
function k3Note(kind,then){let o=$('k2note');if(o)o.remove();o=document.createElement('div');o.id='k2note';o.setAttribute('role','dialog');o.setAttribute('aria-label',{pick:'It picks a favourite.',under:'Something sleeps under the boards.',bowls:'It bowls, too.',thrice:'Hurt it enough and it looks up. Three red marks.',after:'It blinked. Go again.'}[kind]);let P=GODNOTE2.page(kind,0),raf=0;P.className='pg before';const fit=()=>{const k=Math.min(innerWidth/P.width,innerHeight/P.height);P.style.width=P.width*k+'px';P.style.height=P.height*k+'px';};fit();o.appendChild(P);document.body.appendChild(o);gfPlay('notebook');const t0=performance.now();
  const tk=()=>{const t=(performance.now()-t0)/1000-.1;if(t>0){const N=GODNOTE2.page(kind,still?undefined:Math.min(t,2));P.getContext('2d').drawImage(N,0,0);}if(t<1.6&&!still)raf=setTimeout(tk,50);};if(still)P.getContext('2d').drawImage(GODNOTE2.page(kind),0,0);else tk();
  const go=e=>{e.preventDefault();e.stopPropagation();if(performance.now()-t0<300)return;clearTimeout(raf);o.remove();removeEventListener('resize',fit);then&&then();};o.addEventListener('click',go);o.addEventListener('pointerdown',e=>e.stopPropagation());addEventListener('resize',fit);}
document.addEventListener('DOMContentLoaded',()=>{const b0=board;board=function(){b0();k3Board();};const b=document.createElement('button');b.id='k2book';b.type='button';b.setAttribute('aria-label','The mechanic\'s notes');b.innerHTML='<svg viewBox="0 0 14 14" shape-rendering="crispEdges"><path fill="#2a160e" d="M2 1h10v12H2z"/><path fill="#f3e2b8" d="M3 3h8v9H3z"/><path fill="#8a5a30" d="M3 1h1v3H3zM5 1h1v3H5zM7 1h1v3H7zM9 1h1v3H9z"/><path fill="#d83a2a" d="M4 8h6v1H4z"/><path fill="#6a5a4a" d="M4 6h5v1H4zM4 10h4v1H4z"/></svg>';$('camBtn').after(b);b.addEventListener('click',()=>{if(g&&g.k3&&g.mode!=='over')k3Notes();});});
