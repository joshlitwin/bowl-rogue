// ================= the god fight, second round (Josh, 24 December, 21:45: the four were "more confusing than the original"; "Eye should be open in a different spot each time but stationary and then it does depend where you hit it but you can make that choice") =================
// Ten ordinary frames. Everything you score hurts it. It makes one attack a throw, shown before you throw. The eye never moves while you aim.
// last: the first fight, cleared up: seven throws at the pins, then three at the eye with your standing pins in the ball. glimpse: the eye opens behind the pins every third throw, and a ball that reaches it counts three times (the middle) or twice.
// State: g.k3 (saved): m the fight, on the attack coming after this throw, c its strip, at the stones' spots, want the pin it wants (rack index), stones standing, seen the attacks already explained.
const FIGHTS={
  last:{name:'Three throws at the eye',hp:1400,min:120,at:{1:'ball',2:'line',3:'stones',4:'stare',5:'pull',6:'ball',7:'stare',8:'ball'},line:2,
    line1:'You have ten throws, and everything you score hurts it. For the last three its eye is open. The pins still standing go into your ball.'},
  glimpse:{name:'The eye behind the pins',hp:1000,at:{1:'ball',2:'stare',4:'line',5:'stones',7:'pull',8:'ball',10:'stare',11:'ball'},line:4,
    line1:'You have ten throws, and everything you score hurts it. Every third throw its eye is open behind the pins.'}};
// ---- the mechanic, beside you (Josh, 24 December, 22:50: "Maybe the mechanic needs to be there with you so she can narrate from her notes and it's a bit less clunky. Like, watch out! It's about to do X!!!") ----
// She stands under your ball while you aim, one short line a throw, and ducks when you press READY, so she is never over your aim or the needle. The first line is for the first time she sees a thing, the others for later.
const K3SIDE=()=>{const x=k3X();return x<82?'on the left':x>98?'on the right':'straight ahead';},K3STRIP=()=>g.k3.c<0?'on the left':g.k3.c>0?'on the right':'down the middle';
const K3SAY={
  hello:[['17','The old god from my notes is awake! Everything you knock down hurts it.']],
  plan:[['17','Its eye opens for your last three throws. Pins still standing by then go into your ball!'],['17','Its eye opens soon. Leave your big pins standing for your ball!']],
  ball:[['05','Watch out! After this throw its ball rolls down the red strip and halves what it hits!'],['05',()=>'Its ball is coming again, '+K3STRIP()+'! Clear the strip!'],['05',()=>'Here it comes, '+K3STRIP()+'! Get those pins out of the way!']],
  line:[['05','It’s dragging the red line up a row after this throw! Get your front pins!']],
  stones:[['17','Something’s moving under the boards! Two stones come up there after this throw.']],
  stand:[['16','Those stones will stop your ball. Go around them.']],
  stare:[['05','It’s staring at your best pin! Hit that one, or it takes it!'],['05','It wants your best pin again! Hit it first!']],
  pull:[['05','It’s breathing in! After this throw every pin slides two rows toward you!']],
  took:[['16','It took it! Knock the dark one down and it’s yours again.'],['16','There goes another one. Knock the dark ones down to get them back.']],
  safe:[['06','Ha! It can’t have that one.']],
  lost:[['16',()=>g.pins.filter(gfRot).length>1?'It got some pins over the line. Knock the dark ones down and they’re yours again.':'It got a pin over the line. Knock the dark one down and it’s yours again.']],
  eye:[['12','It’s open! Hit the black of its eye and everything you knock down counts three times!'],['12',()=>'It’s open again, '+K3SIDE()+'! Go through your pins and hit the black!']],
  lastEye:[['12',()=>'Last throw, and it’s wide open '+K3SIDE()+'! Give it everything!']],
  save:[['17','Its eye opens after this throw. Every pin you leave standing goes into your ball!']],
  inball:[['12',()=>'They’re in! Your ball hits for '+g.pw+'. Aim for the black of its eye!']],
  again:[['05',()=>'It moved! Now it’s '+K3SIDE()+'. Go again!']],
  final:[['12','Last throw! Right in the black of its eye!']],
  calm:[['16','It’s catching its breath. Go for the big ones.']],
  near:[['12','It’s nearly asleep! One more good one!']]};
const K3POSE=__POSES__;
let K2PICK='last',K3T0=0,K3E=0;
const k3=()=>g&&g.k3||null,k3F=()=>g&&g.k3?FIGHTS[g.k3.m]:null;
const k3Say1=k=>{const L=K3SAY[k],S=g.k3.seen,n=S[k]=(S[k]||0)+1,v=L[Math.min(n-1,L.length-1-(n>2&&L.length>2?(n%2):0))];return[v[0],typeof v[1]==='function'?v[1]():v[1]];};
const k3IsEye=n=>g.k3.m==='glimpse'&&(n%3===0||n===ballsLeftMax());   // n: 1 for the first throw
const k3Eye=()=>!!(g&&g.k3&&g.k3.m==='glimpse'&&g.mode!=='step'&&g.mode!=='atk'&&g.frame<ballsLeftMax()&&k3IsEye(g.frame+1));
const k3Kind=n=>!g.k3||n>=ballsLeftMax()||g.k3.m==='last'&&n>=GF.EYE||g.k3.m==='glimpse'&&k3IsEye(n)?null:k3F().at[n]||null;
// where the eye is for throw n: never the same place twice running, always within a throw's reach
const k3X=()=>{const n=g.frame+1,S=[-21,20,0,17,-18,4],o=(g.k3.seed||0)%6,at=k=>S[(k+o)%S.length];return 90+at(g.k3.m==='glimpse'?(n===ballsLeftMax()?Math.floor((n-1)/3)+1:Math.floor(n/3)):n);};
const k3Own=()=>g.pins.filter(p=>!p.down&&!p.broke&&p.item&&!p.item.rot&&!p.item.duck);
const k3Best=()=>k3Own().reduce((a,p)=>!a||p.v>a.v||p.v===a.v&&p.k>a.k?p:a,null);
function k3Open(){g.k3={m:K2PICK,seed:Math.floor(Math.random()*6),on:null,c:null,at:null,want:-1,stones:null,left:0,seen:{}};run.target=tgtOf(17);k3Posts();board();goalBar(0);k3Plan();}
const k3Posts=()=>{if(!BOSS||BOSS.god!=='fight')return;if(g.k3&&g.k3.stones)BOSS.posts=g.k3.stones.map(o=>({x:o.x,y:o.y,r:13}));else delete BOSS.posts;};
// what it will do after this throw, on show from now
function k3Plan(quiet){const k=g.k3;k.on=g.pw?null:k3Kind(g.frame+1);k.c=null;k.at=null;k.want=-1;K3T0=lastT;
  if(k.on==='ball'){let best=0,bv=-1;const M=k3Own();for(let c=-2;c<=2;c++){if(c===k.pc)continue;const v=M.filter(p=>Math.abs(p.x-colX(c))<=RIVALR).reduce((a,p)=>a+p.v,0)+(2-Math.abs(c))*.1;if(v>bv){bv=v;best=c;}}k.c=k.pc=best;}
  else if(k.on==='stones'){const h=(k.seed||0)%3,X=[[-58,8],[-8,58],[-36,36]][h];k.at=X.map((x,i)=>({x:180+x,y:398+(i?-16:0)}));}
  else if(k.on==='stare'){const p=k3Best();if(p)k.want=run.rack.indexOf(p.item);else k.on=null;}
  k.safe=false;const eye=k3Eye()&&!g.pw,lastT1=g.frame===ballsLeftMax()-1,q=[];if(eye)gfPlay('open');
  if(g.frame===0){q.push('hello');if(k.m==='last')q.push('plan');}if(k.news){q.push(k.news);k.news=null;}
  if(g.pw)q.push(lastT1?'final':g.frame===k.eye0?'inball':'again');else if(eye)q.push(lastT1?'lastEye':'eye');else if(k.m==='last'&&g.frame+1===GF.EYE)q.push('save');else if(k.on){q.push(k.on);if(k.m==='last'&&g.frame===4)q.push('plan');}else q.push(run.target-total()<run.target*.15?'near':k.stones?'stand':'calm');
  k3Talk(q.map(k3Say1));
  const pg=k.m==='glimpse'?eye:g.frame+1===GF.EYE&&!g.pw;if(pg&&!k.page){k.page=1;let been=false;try{been=LSX.getItem('advten-gnote-'+k.m)==='1';LSX.setItem('advten-gnote-'+k.m,'1');}catch(_){}if(!been&&!BOTPAGE)k3Note('before');}}
// the bubble: her face and the line; a second line follows by itself. It never takes a touch
let K3Q=[],K3TM=0;const k3Back=()=>{if(!g||!g.k3||g.mode!=='aim'||g.ready)return;const k=g.k3,w=g.pw?'final':k3Eye()?'eye':k.on||'calm';if(k.seen[w])k.seen[w]--;k3Talk([k3Say1(w)]);};   // back after a reload
const k3Hush=()=>{clearTimeout(K3TM);K3Q=[];const e=$('k3her');if(e)e.classList.remove('on');};
function k3Talk(L){k3Hush();if(BOTPAGE||!L.length)return;let e=$('k3her');if(!e){e=document.createElement('div');e.id='k3her';e.setAttribute('role','status');e.setAttribute('aria-live','polite');e.innerHTML='<i></i><p></p>';document.body.appendChild(e);}K3Q=L.slice();
  const next=()=>{const l=K3Q.shift();if(!l)return;e.querySelector('i').style.backgroundImage='url('+K3POSE[l[0]]+')';const p=e.querySelector('p');p.textContent=l[1];p.classList.remove('pop');void p.offsetWidth;p.classList.add('pop');k3Seat(e);e.classList.add('on');try{SND.tick(3);}catch(_){}if(K3Q.length)K3TM=setTimeout(next,Math.max(3200,l[1].length*62));};next();}
// under the ball, over the idle needle, down to the button's top
function k3Seat(e){const c0=cv.getBoundingClientRect(),b=$('throw')?$('throw').getBoundingClientRect():{top:innerHeight-60},y=c0.top+c0.height*(CAM.lane.proj(180,G.SY).Y+11)/300;e.style.top=Math.round(y)+'px';e.style.height=Math.max(64,Math.round(b.top-y-3))+'px';}
const k3Strip=f=>g.k3.on==='ball'&&f===g.frame?{c:g.k3.c,after:f+1}:null;
// the pins that will be over the line after this throw: two rows of them when it breathes in or drags the line
const k3Red=p=>!!(g&&g.k3&&(g.k3.on==='pull'||g.k3.on==='line')&&p.k>=LK()-1);
const k3Part=()=>g.k3&&g.k3.m==='glimpse'&&g.part===.25?0:g.part;
const k3Taken=p=>gfBlack({t:p.item.t,lv:p.item.lv||1,t2:p.item.t2,lv2:p.item.lv2,own:run.rack.indexOf(p.item)});
// all ten are always somewhere: a pin that found no room on a full lane is set in the nearest free place from the back
function k3Whole(P){const at=new Set(P.map(p=>p.c+','+p.k)),on=new Set();for(const p of P)if(p.item){const i=p.item.rot?(p.item.was&&p.item.was.own):run.rack.indexOf(p.item);if(i!==undefined&&i>=0)on.add(i);}
  run.rack.forEach((it,i)=>{if(on.has(i))return;for(let k=0;k<=LK();k++)for(const c of[0,-1,1,-2,2,-3,3]){if((c+k)%2!==0||at.has(c+','+k))continue;at.add(c+','+k);P.push(mkPin(c,k,1,it));return;}});return P;}
// the pins have moved up: an attack that comes from below or above gets its own moment, then the next throw
const K3LEN=k=>still||BOTPAGE?.05:typeof GODATK!=='undefined'?GODATK.LEN[k]||.8:.8;
function k3After(){const k=g.k3;g.pins=k3Whole(g.pins);if(k.stones&&--k.left<=0){k.stones=null;}k3Posts();if(!k.news&&!k.seen.lost&&!k.seen.took&&g.pins.some(p=>p.item&&p.item.rot))k.news='lost';
  if(k.on==='stones'||k.on==='stare'&&!k.safe&&k3WantPin()){g.atk={kind:k.on,t:0};g.mode='atk';gfPlay(k.on==='stones'?'land':'goblack');return true;}if(k.on==='stare'&&k.safe)k.news='safe';k3Go();return true;}
const k3WantPin=()=>g.k3.want<0?null:g.pins.find(p=>!p.down&&!p.broke&&p.item===run.rack[g.k3.want])||null;
// the pin it stares at is safe once your ball has touched it, a Shield too
function k3Mark(){const k=g.k3;if(k&&k.want>=0){const p=g.pins.find(p=>p.item===run.rack[k.want]);if(p&&(p.down||p.saved))k.safe=true;}}
function k3Tick(dt){const her=$('k3her');if(her&&her.classList.contains('on')&&!(g.mode==='aim'&&!g.ready))k3Hush();if(g.mode!=='atk')return;g.atk.t+=dt;if(g.atk.t<K3LEN(g.atk.kind))return;const k=g.k3;
  if(g.atk.kind==='stones'){k.stones=k.at;k.left=2;k.born=lastT;k3Posts();}
  else{const p=k3WantPin();if(p){const i=g.pins.indexOf(p),q=mkPin(p.c,p.k,Math.max(4,p.v>>1),k3Taken(p),p.stand,{shield:0});g.pins[i]=q;k.news='took';}}
  g.atk=null;k3Go();}
function k3Go(){g.step=null;if(g.k3.m==='last'&&!g.pw&&(g.frame>=GF.EYE||total()>=run.target)){g.k3.on=null;g.k3.stones=null;g.k3.eye0=g.frame;k3Posts();k3Hush();gfGather();return;}
  g.mode='aim';g.ready=false;g.t0=performance.now();k3Plan();hint();setBtn();board();saveRun('aim');endWarn();}
// a ball that reached the eye behind the pins: what it knocked down, three times or twice. One that knocked down next to nothing still stings it: 30 in the middle, 15 round it
function k3Mult(net){const p=g.part;if(!g.k3||g.k3.m!=='glimpse'||!(p>=.5))return net;const m=p===1?3:2,flat=p===1?30:15,n=Math.max(net*m,flat);g.k3.hit={m,net,n};return n;}
function k3Said(net,eye){const h=g.k3&&g.k3.hit;if(!h){if(eye){$('toast').insertAdjacentHTML('beforeend','<p class="god">You missed its eye.</p>');g.toast=g.toast||'x';g.toastT=Math.max(g.toastT,1.8);g.toastHold=true;}return;}g.k3.hit=null;const where=h.m===3?'Right in the middle':'You hit its eye';$('toast').innerHTML=`<strong>${where}</strong><b class="one">${h.n}</b>`+(h.n===h.net*h.m?`<p class="god">${h.net} × ${h.m}</p>`:'');g.tally=null;toastEl.className='toast ball';g.toast='x';g.toastT=2.6;g.toastHold=true;}
function k3Won(left){if(!g.k3||g.k3.m!=='glimpse'||total()<run.target)return false;g.hitEye=true;GFS.dead=lastT;g.k3.stones=null;k3Posts();for(const p of g.pins)if(p.item&&p.item.was)gfHome(p.item.was);g.pins=[];g.mode='over';g.left=Math.max(0,ballsLeftMax()-1-g.frame);board();setBtn();gfPlay('die');gfMusic(0);g.toastHold=false;g.toastT=1.6;g.endWait=still||BOTPAGE?0:2.75;g.wonAt=null;saveRun('godend');if(!(g.endWait>0))endGame();return true;}
// ---- the picture ----
function k3State(S){const k=g.k3;if(k.m==='last'&&!g.pw&&!g.gath)S.open=S.act===1?.12:.26;if(k.on==='line'&&g.mode==='step'&&typeof GODATK!=='undefined')S.line=null;if(k.m==='glimpse'){const o=k3Eye()||g.mode==='leap'||g.mode==='settle'&&k3IsEye(g.frame+1);K3E=clamp(K3E+(o?1:-1)*clamp((lastT-(k3State.p||lastT))/650,0,.1),0,1);if(still)K3E=o?1:0;const u=K3E*K3E*(3-2*K3E);S.open=(g.frame<3?.16:.34)+(1-(g.frame<3?.16:.34))*u;if(o)k3State.x=k3X();if(u>0){S.eye={X:Math.round(90+((k3State.x||90)-90)*u),Y:GF.Y,r:Math.round(46+(GF.r-46)*u)};S.look=[0,.1];}}k3State.p=lastT;
  if(k.on==='stare'&&!g.pw){const p=k3WantPin();if(p&&!S.eye)S.look=[clamp((p.x-180)/90,-1,1),.8];}return S;}
function k3Atk(){const k=g.k3,h=g.mode==='atk'?g.atk.t/K3LEN(g.atk.kind):g.mode==='step'&&g.step&&(k.on==='line'||k.on==='pull')?g.step.t/K3LEN(k.on):null,p=k.on==='stare'?k3WantPin():null,aim=g.mode==='aim'||g.mode==='roll'||g.mode==='settle';
  return{kind:g.pw||g.mode==='over'||h===null&&!aim&&g.mode!=='step'?null:k.on,phase:h===null?'warn':'hit',u:h===null?0:clamp(h,0,1),t:lastT/1000,still,line:{y:rowY(4)+30,next:rowY(3)+30},at:k.at||[],pin:p?{x:p.x,y:p.y,spr:pinSprite(p.kind,p.item)}:null,stones:(k.stones||[]).map(o=>({x:o.x,y:o.y,age:(lastT-(k.born||0))/1000,sink:k.left===1&&g.mode==='step'?clamp(g.step.t/.5,0,1):0}))};}
const k3Under=cm=>{if(g.k3&&typeof GODATK!=='undefined')GODATK.under(c,cm,k3Atk());},k3Over=cm=>{if(g.k3&&typeof GODATK!=='undefined')GODATK.over(c,cm,k3Atk());};
// what each part of the eye behind the pins is worth, on the eye while you aim
function k3Rings(){if(g.k3.m!=='glimpse'||g.mode!=='aim'||K3E<.95)return;const x=Math.round(k3X()),n=(s,X,Y,q)=>{const w=11,l=Math.round(X-w/2);px(c,l-1,Y-1,w+2,7,'#12080a');px(c,l,Y+1,1,1,q);px(c,l+2,Y+1,1,1,q);px(c,l+1,Y+2,1,1,q);px(c,l,Y+3,1,1,q);px(c,l+2,Y+3,1,1,q);txt(c,s,l+5,Y,q);};n('3',x,GF.Y-13,'#fff6d0');n('2',x-24,GF.Y-11,'#ffd866');n('2',x+24,GF.Y-11,'#ffd866');}
// the throws at the eye wear its red in the row of frames
function k3Board(){const el=$('board');if(!g||!g.k3){el.classList.remove('k3');return;}el.classList.add('k3');[...el.children].forEach((e,i)=>{const on=g.k3.m==='last'?i>=GF.EYE:k3IsEye(i+1);e.classList.remove('e1','e2','e3');e.classList.toggle('eyef',on);});}
// ---- her notebook ----
function k3Note(when,then){const m=g&&g.k3?g.k3.m:K2PICK;let o=$('k2note');if(o)o.remove();o=document.createElement('div');o.id='k2note';o.setAttribute('role','dialog');o.setAttribute('aria-label','The mechanic\'s notes. '+FIGHTS[m].line1);let P=GODNOTE2.page(m,when,0),raf=0;P.className='pg '+when;const fit=()=>{const k=Math.min(innerWidth/P.width,innerHeight/P.height);P.style.width=P.width*k+'px';P.style.height=P.height*k+'px';};fit();o.appendChild(P);document.body.appendChild(o);gfPlay('notebook');const t0=performance.now();
  const tk=()=>{const t=(performance.now()-t0)/1000-.3;if(t>0){const N=GODNOTE2.page(m,when,still?undefined:Math.min(t,2));P.getContext('2d').drawImage(N,0,0);}if(t<1.6&&!still)raf=setTimeout(tk,50);};if(still)P.getContext('2d').drawImage(GODNOTE2.page(m,when),0,0);else tk();
  const go=e=>{e.preventDefault();e.stopPropagation();if(performance.now()-t0<450)return;clearTimeout(raf);o.remove();removeEventListener('resize',fit);then&&then();};o.addEventListener('click',go);o.addEventListener('pointerdown',e=>e.stopPropagation());addEventListener('resize',fit);}
document.addEventListener('DOMContentLoaded',()=>{const b0=board;board=function(){b0();k3Board();};const b=document.createElement('button');b.id='k2book';b.type='button';b.setAttribute('aria-label','The mechanic\'s notes');b.innerHTML='<svg viewBox="0 0 14 14" shape-rendering="crispEdges"><path fill="#2a160e" d="M2 1h10v12H2z"/><path fill="#f3e2b8" d="M3 3h8v9H3z"/><path fill="#8a5a30" d="M3 1h1v3H3zM5 1h1v3H5zM7 1h1v3H7zM9 1h1v3H9z"/><path fill="#d83a2a" d="M4 8h6v1H4z"/><path fill="#6a5a4a" d="M4 6h5v1H4zM4 10h4v1H4z"/></svg>';$('camBtn').after(b);b.addEventListener('click',()=>{if(g&&g.k3&&g.mode!=='over')k3Note('before');});});
