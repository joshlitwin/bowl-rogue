// ================= the god fight, second round (Josh, 24 December, 21:45: the four were "more confusing than the original"; "Eye should be open in a different spot each time but stationary and then it does depend where you hit it but you can make that choice") =================
// Ten ordinary frames. Everything you score hurts it. It makes one attack a throw, shown before you throw. The eye never moves while you aim.
// last: the first fight, cleared up: seven throws at the pins, then three at the eye with your standing pins in the ball. glimpse: the eye opens behind the pins every third throw, and a ball that reaches it counts three times (the middle) or twice.
// State: g.k3 (saved): m the fight, on the attack coming after this throw, c its strip, at the stones' spots, want the pin it wants (rack index), stones standing, seen the attacks already explained.
const FIGHTS={
  last:{name:'Three throws at the eye',hp:1400,at:{1:'ball',2:'line',3:'stones',4:'stare',5:'pull',6:'ball',7:'stare',8:'ball'},line:2,
    line1:'You have ten throws, and everything you score hurts it. For the last three its eye is open. The pins still standing go into your ball.'},
  glimpse:{name:'The eye behind the pins',hp:1000,at:{1:'ball',2:'stare',4:'line',5:'stones',7:'pull',8:'ball',10:'stare',11:'ball'},line:4,
    line1:'You have ten throws, and everything you score hurts it. Every third throw its eye is open behind the pins.'}};
const K3SAY={ball:'Its ball will take the red strip and halve every pin it hits.',line:'The red line is about to climb a row.',stones:'Two old stones will come up there. They stop your ball.',stare:'It wants your best pin. Knock it down first.',pull:'It is breathing in. Every pin will slide two rows.',eye:'Its eye is open. Hit the middle and your throw counts three times.',mine:'It has one of your pins. Knock it down to get it back.'};
let K2PICK='last',K3T0=0,K3E=0;
const k3=()=>g&&g.k3||null,k3F=()=>g&&g.k3?FIGHTS[g.k3.m]:null;
const k3IsEye=n=>g.k3.m==='glimpse'&&(n%3===0||n===ballsLeftMax());   // n: 1 for the first throw
const k3Eye=()=>!!(g&&g.k3&&g.k3.m==='glimpse'&&g.mode!=='step'&&g.mode!=='atk'&&g.frame<ballsLeftMax()&&k3IsEye(g.frame+1));
const k3Kind=n=>!g.k3||n>=ballsLeftMax()||g.k3.m==='last'&&n>=GF.EYE||g.k3.m==='glimpse'&&k3IsEye(n)?null:k3F().at[n]||null;
// where the eye is for throw n: never the same place twice running, always within a throw's reach
const k3X=()=>{const n=g.frame+1,S=[-21,20,0,17,-18,4],o=(run.rs>>>0)%3,at=k=>S[(k+o)%S.length];return 90+at(g.k3.m==='glimpse'?Math.floor(n/3)+(n===ballsLeftMax()?1:0):n);};
const k3Own=()=>g.pins.filter(p=>!p.down&&!p.broke&&p.item&&!p.item.rot&&!p.item.duck);
const k3Best=()=>k3Own().reduce((a,p)=>!a||p.v>a.v||p.v===a.v&&p.k>a.k?p:a,null);
function k3Open(){g.k3={m:K2PICK,on:null,c:null,at:null,want:-1,stones:null,left:0,seen:{}};run.target=tgtOf(17);k3Posts();k3Plan(true);board();goalBar(0);}
const k3Posts=()=>{if(!BOSS||BOSS.god!=='fight')return;if(g.k3&&g.k3.stones)BOSS.posts=g.k3.stones.map(o=>({x:o.x,y:o.y,r:13}));else delete BOSS.posts;};
// what it will do after this throw, on show from now
function k3Plan(quiet){const k=g.k3;k.on=k3Kind(g.frame+1);k.c=null;k.at=null;k.want=-1;K3T0=lastT;
  if(k.on==='ball'){let best=0,bv=-1;const M=k3Own();for(let c=-2;c<=2;c++){if(c===k.pc)continue;const v=M.filter(p=>Math.abs(p.x-colX(c))<=RIVALR).reduce((a,p)=>a+p.v,0)+(2-Math.abs(c))*.1;if(v>bv){bv=v;best=c;}}k.c=k.pc=best;}
  else if(k.on==='stones'){const h=(run.rs>>>0)%3,X=[[-58,8],[-8,58],[-36,36]][h];k.at=X.map((x,i)=>({x:180+x,y:398+(i?-16:0)}));}
  else if(k.on==='stare'){const p=k3Best();if(p)k.want=run.rack.indexOf(p.item);else k.on=null;}
  if(quiet)return;const w=k3Eye()&&!g.pw?'eye':k.on;if(k3Eye())gfPlay('open');if(w&&!k.seen[w]){k.seen[w]=1;gfSay(K3SAY[w]);}else if(!k.seen.mine&&g.pins.some(p=>p.item&&p.item.rot)){k.seen.mine=1;gfSay(K3SAY.mine);}}
const k3Strip=f=>g.k3.on==='ball'&&f===g.frame?{c:g.k3.c,after:f+1}:null;
const k3Taken=p=>gfBlack({t:p.item.t,lv:p.item.lv||1,t2:p.item.t2,lv2:p.item.lv2,own:run.rack.indexOf(p.item)});
// all ten are always somewhere: a pin that found no room on a full lane is set in the nearest free place from the back
function k3Whole(P){const at=new Set(P.map(p=>p.c+','+p.k)),on=new Set();for(const p of P)if(p.item){const i=p.item.rot?(p.item.was&&p.item.was.own):run.rack.indexOf(p.item);if(i!==undefined&&i>=0)on.add(i);}
  run.rack.forEach((it,i)=>{if(on.has(i))return;for(let k=0;k<=LK();k++)for(const c of[0,-1,1,-2,2,-3,3]){if((c+k)%2!==0||at.has(c+','+k))continue;at.add(c+','+k);P.push(mkPin(c,k,1,it));return;}});return P;}
// the pins have moved up: an attack that comes from below or above gets its own moment, then the next throw
const K3LEN=k=>still||BOTPAGE?.05:typeof GODATK!=='undefined'?GODATK.LEN[k]||.8:.8;
function k3After(){const k=g.k3;g.pins=k3Whole(g.pins);if(k.stones&&--k.left<=0){k.stones=null;}k3Posts();
  if(k.on==='stones'||k.on==='stare'&&k3WantPin()){g.atk={kind:k.on,t:0};g.mode='atk';gfPlay(k.on==='stones'?'land':'goblack');return true;}k3Go();return true;}
const k3WantPin=()=>g.k3.want<0?null:g.pins.find(p=>!p.down&&!p.broke&&p.item===run.rack[g.k3.want])||null;
function k3Tick(dt){if(g.mode!=='atk')return;g.atk.t+=dt;if(g.atk.t<K3LEN(g.atk.kind))return;const k=g.k3;
  if(g.atk.kind==='stones'){k.stones=k.at;k.left=2;k.born=lastT;k3Posts();}
  else{const p=k3WantPin();if(p){const i=g.pins.indexOf(p),q=mkPin(p.c,p.k,Math.max(4,p.v>>1),k3Taken(p),p.stand,{shield:0});g.pins[i]=q;}}
  g.atk=null;k3Go();}
function k3Go(){g.step=null;if(g.k3.m==='last'&&!g.pw&&(g.frame>=GF.EYE||total()>=run.target)){g.k3.on=null;g.k3.stones=null;k3Posts();gfGather();return;}
  g.mode='aim';g.ready=false;g.t0=performance.now();k3Plan();hint();setBtn();board();saveRun('aim');endWarn();}
// a ball that reached the eye behind the pins: what it scored, three times or twice. A clean way through is worth something by itself
function k3Mult(net){const p=g.part;if(!g.k3||g.k3.m!=='glimpse'||!p)return net;const m=p===1?3:p===.5?2:1;g.k3.hit={p,m,net:Math.max(net,p===1?40:p===.5?20:net)};return g.k3.hit.net*m;}
function k3Said(net){const h=g.k3&&g.k3.hit;if(!h)return;g.k3.hit=null;g.part=undefined;if(h.m>1){$('toast').insertAdjacentHTML('beforeend','<p class="god">'+(h.m===3?'Right in the middle. That counts three times, for ':'You hit its eye. That counts twice, for ')+net+'.</p>');g.toast=g.toast||'x';g.toastT=Math.max(g.toastT,2.6);g.toastHold=true;}}
function k3Won(left){if(!g.k3||g.k3.m!=='glimpse'||total()<run.target)return false;g.hitEye=true;GFS.dead=lastT;g.k3.stones=null;k3Posts();for(const p of g.pins)if(p.item&&p.item.was)gfHome(p.item.was);g.pins=[];g.mode='over';g.left=Math.max(0,ballsLeftMax()-1-g.frame);board();setBtn();gfPlay('die');gfMusic(0);g.toastHold=false;g.toastT=1.6;g.endWait=still||BOTPAGE?0:2.75;g.wonAt=null;saveRun('godend');if(!(g.endWait>0))endGame();return true;}
// ---- the picture ----
function k3State(S){const k=g.k3;if(k.on==='line'&&g.mode==='step'&&typeof GODATK!=='undefined')S.line=null;if(k.m==='glimpse'){const o=k3Eye()||g.mode==='leap'||g.mode==='settle'&&k3IsEye(g.frame+1);K3E=clamp(K3E+(o?1:-1)*clamp((lastT-(k3State.p||lastT))/650,0,.1),0,1);if(still)K3E=o?1:0;const u=K3E*K3E*(3-2*K3E);S.act=g.frame<3&&!K3E?1:2;S.open=(g.frame<3?.16:.34)+(1-(g.frame<3?.16:.34))*u;if(o)k3State.x=k3X();if(u>0){S.eye={X:Math.round(90+((k3State.x||90)-90)*u),Y:GF.Y,r:Math.round(46+(GF.r-46)*u)};S.look=[0,.1];}}k3State.p=lastT;
  if(k.on==='stare'&&!g.pw){const p=k3WantPin();if(p&&!S.eye)S.look=[clamp((p.x-180)/90,-1,1),.8];}return S;}
function k3Atk(){const k=g.k3,h=g.mode==='atk'?g.atk.t/K3LEN(g.atk.kind):g.mode==='step'&&g.step&&(k.on==='line'||k.on==='pull')?g.step.t/K3LEN(k.on):null,p=k.on==='stare'?k3WantPin():null,aim=g.mode==='aim'||g.mode==='roll'||g.mode==='settle';
  return{kind:g.pw||g.mode==='over'||h===null&&!aim&&g.mode!=='step'?null:k.on,phase:h===null?'warn':'hit',u:h===null?0:clamp(h,0,1),t:lastT/1000,still,line:{y:rowY(4)+30,next:rowY(3)+30},at:k.at||[],pin:p?{x:p.x,y:p.y,spr:pinSprite(p.kind,p.item)}:null,stones:(k.stones||[]).map(o=>({x:o.x,y:o.y,age:(lastT-(k.born||0))/1000,sink:k.left===1&&g.mode==='step'?clamp(g.step.t/.5,0,1):0}))};}
const k3Under=cm=>{if(g.k3&&typeof GODATK!=='undefined')GODATK.under(c,cm,k3Atk());},k3Over=cm=>{if(g.k3&&typeof GODATK!=='undefined')GODATK.over(c,cm,k3Atk());};
// what each part of the eye behind the pins is worth, on the eye while you aim
function k3Rings(){if(g.k3.m!=='glimpse'||g.mode!=='aim'||K3E<.95)return;const x=Math.round(k3X()),n=(s,X,Y,q)=>{const w=11,l=Math.round(X-w/2);px(c,l-1,Y-1,w+2,7,'#12080a');px(c,l,Y+1,1,1,q);px(c,l+2,Y+1,1,1,q);px(c,l+1,Y+2,1,1,q);px(c,l,Y+3,1,1,q);px(c,l+2,Y+3,1,1,q);txt(c,s,l+5,Y,q);};n('3',x,GF.Y-13,'#fff6d0');n('2',x-24,GF.Y-11,'#ffd866');n('2',x+24,GF.Y-11,'#ffd866');}
// the throws at the eye wear its red in the row of frames
function k3Board(){const el=$('board');if(!g||!g.k3){el.classList.remove('k3');return;}el.classList.add('k3');[...el.children].forEach((e,i)=>{const on=g.k3.m==='last'?i>=GF.EYE:k3IsEye(i+1);e.classList.toggle('eyef',on);});}
// ---- her notebook ----
function k3Note(when,then){const m=g&&g.k3?g.k3.m:K2PICK;let o=$('k2note');if(o)o.remove();o=document.createElement('div');o.id='k2note';o.setAttribute('role','dialog');o.setAttribute('aria-label','The mechanic\'s notes. '+FIGHTS[m].line1);let P=GODNOTE2.page(m,when,0),raf=0;P.className='pg '+when;const fit=()=>{const k=Math.min(innerWidth/P.width,innerHeight/P.height);P.style.width=P.width*k+'px';P.style.height=P.height*k+'px';};fit();o.appendChild(P);document.body.appendChild(o);gfPlay('notebook');const t0=performance.now();
  const tk=()=>{const t=(performance.now()-t0)/1000-.3;if(t>0){const N=GODNOTE2.page(m,when,still?undefined:Math.min(t,2));P.getContext('2d').drawImage(N,0,0);}if(t<1.6&&!still)raf=setTimeout(tk,50);};if(still)P.getContext('2d').drawImage(GODNOTE2.page(m,when),0,0);else tk();
  const go=e=>{e.preventDefault();e.stopPropagation();if(performance.now()-t0<450)return;clearTimeout(raf);o.remove();removeEventListener('resize',fit);then&&then();};o.addEventListener('click',go);o.addEventListener('pointerdown',e=>e.stopPropagation());addEventListener('resize',fit);}
document.addEventListener('DOMContentLoaded',()=>{const b0=board;board=function(){b0();k3Board();};const b=document.createElement('button');b.id='k2book';b.type='button';b.setAttribute('aria-label','The mechanic\'s notes');b.innerHTML='<svg viewBox="0 0 14 14" shape-rendering="crispEdges"><path fill="#2a160e" d="M2 1h10v12H2z"/><path fill="#f3e2b8" d="M3 3h8v9H3z"/><path fill="#8a5a30" d="M3 1h1v3H3zM5 1h1v3H5zM7 1h1v3H7zM9 1h1v3H9z"/><path fill="#d83a2a" d="M4 8h6v1H4z"/><path fill="#6a5a4a" d="M4 6h5v1H4zM4 10h4v1H4z"/></svg>';$('camBtn').after(b);b.addEventListener('click',()=>{if(g&&g.k3&&g.mode!=='over')k3Note('before');});});
