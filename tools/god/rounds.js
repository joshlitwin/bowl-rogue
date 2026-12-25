// ================= four god fights to compare (Josh, 24 December, 20:39: charge the ball, the eye opens, hurt it, repeat, "and it's attacks try to stop you") =================
// One rule holds in all of them: a black pin is yours, and knocking it down gets it back. Nothing you knock down ever costs you.
// The state is g.k2 (saved with the game). dmg is the harm done to it, chg what the ball holds, n the throws since the eye last shut.
const FIGHTS={
  charge:{name:'Charge and strike',hp:750,per:3,cap:500,rounds:3,shots:1,say:['Knock down pins to charge your ball. After three throws its eye opens, and you hit it with the whole charge.','You have three rounds to put it to sleep.'],lose:'Three rounds went by and it is still awake.'},
  last:{name:'Last pin standing',hp:1000,per:3,cap:500,shots:1,say:['Charge your ball for three throws, then hit the eye, for as long as it takes. Its ball keeps every pin it hits, and you get one back by knocking it down.','You lose when it has all ten of your pins.'],lose:'It has all ten of your pins.'},
  lid:{name:'Open the eye',hp:1000,throws:14,notches:4,cap:600,shots:2,say:['Knock down the glowing pins to lift its lid. When the eye is open you get two throws at it. If its ball hits a glowing pin, the lid drops a little.','You have fourteen throws at the pins.'],lose:'You ran out of throws and it is still awake.'},
  rally:{name:'Rally',hp:1500,lives:3,say:['Its ball starts down the red strip when you tap READY. Throw yours into it and it goes back into the eye. Every pin of yours on the way back makes it hit harder.','If three of its balls get past you, you lose.'],lose:'Three of its balls got past you.'}};
let K2PICK='charge';
const k2F=()=>g&&g.k2?FIGHTS[g.k2.m]:null;
const k2Mine=()=>g.pins.filter(p=>!p.down&&!p.broke&&p.item&&!p.item.rot&&!p.item.duck);
const k2Lvl=n=>{const D=diffOf(run);return Math.round(n*(1+(D.step||0)*2.5)/50)*50;};
function k2Open0(){const F=FIGHTS[K2PICK];g.k2={m:K2PICK,round:1,n:0,chg:0,dmg:0,lid:0,left:F.throws||0,lives:F.lives||0,rally:0,marks:[],took:[],shots:0,strip:null,line:false,seen:0};while(g.frames.length<80)g.frames.push({balls:[],marks:[]});run.target=k2Lvl(F.hp);k2Plan();board();goalBar(0);}
const k2Say=()=>typeof GODNOTE!=='undefined'&&!BOTPAGE?k2Note0('before'):gfSay(k2F().say[0]+'</p><p class="god">'+k2F().say[1]);
// ---- its attacks: the strip its ball will take, on show before you throw; and in the second round and every second after, the line climbs until the eye shuts ----
function k2Plan(){const k=g.k2,F=k2F();const line=k.round%2===0&&k.m!=='rally'&&k.n>0;if(line&&!k.line){GODFLASH=lastT;gfPlay('climb');}k.line=line;godAct(1);k.strip=null;
  let best=0,bv=-1;const M=k2Mine();for(let c=-2;c<=2;c++){if(c===k.prev)continue;const v=M.filter(p=>Math.abs(p.x-colX(c))<=RIVALR).reduce((a,p)=>a+p.v+(k.marks.includes(run.rack.indexOf(p.item))?40:0),0)+(2-Math.abs(c))*.1;if(v>bv){bv=v;best=c;}}
  if(k.m==='rally'){k.strip={c:best};k.prev=best;k.thr={c:best,t:null,done:false};}
  else{const calm=k.round===1&&k.n===0&&k.seen===0;if(!calm){k.strip={c:best};k.prev=best;}k.seen++;}
  if(k.m==='lid'){k.marks=k.marks.filter(i=>M.some(p=>run.rack.indexOf(p.item)===i));const pool=M.map(p=>run.rack.indexOf(p.item)).filter(i=>i>=0&&!k.marks.includes(i));while(k.marks.length<3&&pool.length)k.marks.push(pool.splice(Math.floor(hash(run.rs|0,k.seen*13+k.marks.length*7)*pool.length),1)[0]);}}
const k2Strip=f=>{const k=g.k2;return k.strip&&!g.pw?{c:k.strip.c,after:f+1}:null;};
// ---- a throw at the pins has been counted: net is what it scored ----
function k2Ball(net,fell,st){const k=g.k2,F=k2F(),up=Math.max(0,net);k.n++;k.took=k.took.concat(fell.filter(p=>!p.gfall).map(p=>({x:p.x,y:p.y,v:p.v,kind:p.kind,item:p.item}))).slice(-12);
  if(k.m!=='rally')k.chg=Math.min(F.cap,k.chg+up);
  if(k.m==='lid'){k.left--;const idx=p=>run.rack.indexOf(p.item),hit=fell.filter(p=>k.marks.includes(idx(p))),lost=st?st.rivaled.filter(p=>k.marks.includes(idx(p))):[];k.marks=k.marks.filter(i=>!hit.concat(lost).some(p=>idx(p)===i));if(hit.length){k.lid=Math.min(F.notches,k.lid+hit.length);gfPlay('open');}k.drop=lost.length&&k.lid<F.notches?1:0;}
  if(k.m==='rally'&&!k.hit){k.lives--;k.rally=0;}}
// what the card says under the score
function k2Note(net){const k=g.k2,F=k2F();if(k.m==='rally')return'';if(k.m==='lid')return k.lid>=F.notches?'The eye is open.':'';return k.chg>=F.cap?'Your ball is full.':'';}
// all ten are always somewhere: a pin that found no room on a full lane is set in the nearest free place from the back
function k2Whole(P){const at=new Set(P.map(p=>p.c+','+p.k)),on=new Set();for(const p of P)if(p.item){const i=p.item.rot?(p.item.was&&p.item.was.own):run.rack.indexOf(p.item);if(i!==undefined&&i>=0)on.add(i);}
  run.rack.forEach((it,i)=>{if(on.has(i))return;for(let k=0;k<5;k++)for(const c of[0,-1,1,-2,2,-3,3]){if((c+k)%2!==0||at.has(c+','+k)||k>LK())continue;at.add(c+','+k);const q=mkPin(c,k,1,it);P.push(q);return;}});return P;}
// ---- the pins have moved up: what comes next ----
function k2Next(){const k=g.k2,F=k2F();g.pins=k2Whole(g.pins);if(k.drop){k.lid=Math.max(0,k.lid-1);k.drop=0;gfPlay('goblack');}
  if(k.m==='rally'){if(k.lives<=0){k2End(false);return true;}k2Plan();k.hit=false;return false;}
  if(k.m==='last'&&!k2Mine().length){k2End(false);return true;}
  if(k.m==='lid'?k.lid>=F.notches:k.n>=F.per||k.chg>=F.cap){k2Gather();return true;}
  if(k.m==='lid'&&k.left<=0){k2End(false);return true;}
  k2Plan();return false;}
// the pins you knocked down go into the ball, and the eye opens
function k2Gather(){const k=g.k2,F=k2F();k.keep=g.pins.map(p=>Object.assign({},p));k.shots=F.shots;g.pw=Math.max(100,Math.round(k.chg));g.gath={t:0,from:k.took.slice(-10)};const G2=gfGuards(true);g.gath.guards=G2;g.pins=[];g.mode='gather';g.ready=false;setBtn();board();gfMusic(3);gfPlay('gather',{count:Math.min(10,k.took.length)});gfSay('Its eye is open. Your ball hits for '+g.pw+'.');}
// ---- a throw at the eye has landed ----
function k2Struck(dmg){const k=g.k2;k.dmg+=dmg;k.shots--;}
const k2Dead=()=>g.k2.dmg>=run.target;
// the eye shuts: your pins are back where they stood, with the ones you freed
function k2Shut(){const k=g.k2,F=k2F();g.pw=0;g.gath=null;g.et=undefined;const own=new Set(k.keep.filter(p=>p.item&&!p.item.rot).map(p=>run.rack.indexOf(p.item)));let P=k.keep.map(o=>{const q=mkPin(o.c,o.k,o.v,o.item,o.stand,{shield:o.shield,w:o.w,b:o.b,wk:o.wk||0});return q;});
  for(const w of k.back||[])if(w.own!==undefined&&!own.has(w.own)&&run.rack[w.own]){own.add(w.own);P=P.filter(p=>!(p.item&&p.item.rot&&p.item.was&&p.item.was.own===w.own));P=P.concat(refill(P,[run.rack[w.own]]));}
  k.back=[];k.keep=null;k.chg=0;k.lid=0;k.n=0;k.took=[];k.round++;g.pins=k2Whole(P);gfPlay('climb');gfMusic(k.round>2?2:1);
  if(F.rounds&&k.round>F.rounds||k.m==='lid'&&k.left<=0){k2End(false);return false;}k2Plan();return true;}
function k2End(won){const k=g.k2;k.lost=!won;g.mode='over';g.gath=null;g.leap=null;g.sim=null;g.toastHold=false;board();setBtn();if(won){g.hitEye=true;GFS.dead=lastT;g.toastT=1.3;for(const p of g.pins)if(p.item&&p.item.was)gfHome(p.item.was);g.pins=[];gfPlay('die');gfMusic(0);}else gfPlay('roar');g.endWait=still||BOTPAGE?0:won?2.75:2.2;g.wonAt=null;saveRun('godend');if(!(g.endWait>0))endGame();}
// ---- Rally: its ball comes while you wait for the needle; yours meets it, or doesn't ----
const K2T=()=>Math.max(2.7,4.4-(g.k2.rally||0)*.28),k2TX=t=>colX(g.k2.thr.c)+Math.sin(t*2.1)*7;
function k2Tick(dt){const k=g.k2;if(!k||k.m!=='rally'||!k.thr)return;const H=k.thr;if(g.mode==='back'){g.bk.t+=dt;if(g.bk.t>=.55){const b=g.bk;g.bk=null;k2Land(b);}return;}
  if(H.done||g.mode==='step'||g.mode==='over')return;if(H.t===null){if(g.mode==='aim'&&g.ready||g.mode==='roll'){H.t=0;gfPlay('bowlback',{dur:K2T()});}return;}
  H.t+=still?dt*.8:dt;const u=H.t/K2T(),y=GODSC.bowlY(u),x=k2TX(H.t);H.u=u;
  const b=g.sim&&g.sim.ball;if(g.mode==='roll'&&b&&!b.out&&Math.abs(b.y-y)<30&&Math.abs(b.x-x)<44){sndRollStop();const f=clamp((G.SY-y)/(G.SY-G.BACK),0,1),P=g.pins.filter(p=>!p.down&&!p.broke&&Math.abs(p.x-x)<=RIVALR&&p.y<y);k.hit=true;H.done=true;k.rally++;
    g.bk={t:0,x,y,ex:colX(H.c),pow:Math.round((90+210*f)*(1+.2*(k.rally-1))),pins:P,near:f};g.mode='back';g.trail=[];fxAdd('shatter',{x,y,t:0,dur:.5,cols:['#fff6d0','#ffb040','#ff5a3a']});gfPlay('blow',{part:.5});return;}
  if(u>=.93){H.done=true;if(g.mode==='aim'){g.ready=false;g.sim={ball:{x:180,y:0,out:true},pins:g.pins};g.trail=[];g.pend=null;g.mode='settle';g.wait=.3;setBtn();}}}
// it goes into the eye
function k2Land(b){const k=g.k2;for(const p of b.pins)if(!p.down){p.down=true;p.by='ball';}const own=g.pins.filter(p=>p.down).reduce((a,p)=>a+p.v,0),dmg=b.pow+own;g.scar={X:gfBallX(b.x),at:lastT-250};GFS.hurt=lastT;gfPlay('blow',{part:1});k.dmg+=dmg;k.lastHit=dmg;
  if(k2Dead()){g.toast='x';toastEl.className='toast ball';$('toast').innerHTML='<strong>Right back at it</strong><b class="one">'+dmg+'</b>';g.toastT=2;k2End(true);return;}
  g.sim={ball:{x:180,y:0,out:true},pins:g.pins};g.mode='settle';g.wait=.55;}
// ---- the picture ----
function k2State(S){const k=g.k2;if(k.m==='lid'&&!g.pw&&!g.gath)S.open=.12+.2*k.lid;else if(k.m==='rally')S.open=.7;else if(!g.pw&&!g.gath)S.open=.16+.12*Math.min(3,k.n);
  if(k.m==='rally'&&k.thr&&!k.thr.done&&k.thr.t!==null)S.bowl={c:k.thr.c,u:clamp(k.thr.u||0,0,1)};if(g.mode==='back')S.strip={c:k.thr.c,warn:1};return S;}
function k2Draw(cm){const k=g.k2,F=k2F();
  if(k.m==='lid'&&!g.pw)for(const p of g.pins){if(p.down||p.broke||!k.marks.includes(run.rack.indexOf(p.item)))continue;const q=cm.proj(p.x,p.y),X=Math.round(q.X),Y=Math.round(q.Y),b=Math.floor(lastT/160)%4,w=8;for(const[a,s]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const x=X+a*(w+(b===1?1:0)),y=s<0?Y-20-(b===1?1:0):Y+2;px(c,a<0?x:x-3,y,4,1,b===3?'#fff6d0':'#ffb040');px(c,x,s<0?y:y-3,1,4,b===3?'#fff6d0':'#ffb040');}}
  if(g.mode==='back'&&g.bk){const b=g.bk,u=clamp(b.t/.55,0,1),e=u*u*(3-2*u),A=cm.proj(b.x,b.y),X=A.X+(gfBallX(b.x)-A.X)*e,Y=A.Y+(GF.Y-A.Y)*e,r=Math.max(3,Math.round(13-9*e)),yy=b.y+(G.BACK-b.y)*e;for(const p of b.pins)if(!p.down&&p.y>=yy){p.down=true;p.by='ball';fxAdd('shatter',{x:p.x,y:p.y,t:0,dur:.5,cols:shatterCols(p)});gfPlay('crush');}
    for(let i=5;i>0;i--){const v=Math.max(0,e-i*.05),x=A.X+(gfBallX(b.x)-A.X)*v,y=A.Y+(GF.Y-A.Y)*v;disc(c,Math.round(x),Math.round(y),Math.max(1,r-i),i%2?'#ff5a3a':'#ffb040');}disc(c,Math.round(X),Math.round(Y),r+1,'#fff6d0');disc(c,Math.round(X),Math.round(Y),r,'#4a2f70');disc(c,Math.round(X-r*.3),Math.round(Y-r*.3),Math.max(1,Math.floor(r*.3)),'#8a6cb8');}}
// the charge, along the foot of the lane: how much the ball holds, and how much it can
function k2Meter(){const k=g.k2,F=k2F();if(g.mode==='over'||k.m==='rally')return;const u=g.gath?clamp((g.gath.t-.3)/(GF.gather*.7),0,1):1,live=g.mode==='roll'||g.mode==='settle'?(g.live||0):0,v=Math.min(F.cap,g.pw||k.chg+Math.max(0,live)),full=v>=F.cap,X=6,Y=262,L=104,w=Math.round(L*clamp(v/F.cap,0,1));
  px(c,X-2,Y-3,172,17,'#1a0808');px(c,X-2,Y-3,172,1,'#8a1812');px(c,X-2,Y+13,172,1,'#8a1812');disc(c,X+7,Y+5,5.5,'#2a160e');disc(c,X+7,Y+5,4.5,full||g.pw?'#ffb040':'#d83a2a');px(c,X+5,Y+3,1,1,'#1c1210');px(c,X+7,Y+2,1,1,'#1c1210');px(c,X+7,Y+5,1,1,'#1c1210');
  px(c,X+18,Y+1,L+2,9,'#3a1410');px(c,X+19,Y+2,L,7,'#0c0406');px(c,X+19,Y+2,w,7,full?'#ffd866':'#e8742a');px(c,X+19,Y+2,w,2,full?'#fff6d0':'#ffb060');if(full&&Math.floor(lastT/140)%2)px(c,X+19,Y+2,w,1,'#ffffff');const s=String(Math.round(v*u));txt(c,s,X+168-s.length*8,Y,full||g.pw?'#ffd866':'#ffb088',2);}
// the boxes over the health bar: where you are in the fight, in pictures
function k2Hud(){const k=g.k2,F=k2F(),el=$('board'),eye=on=>`<i class="k2e${on?' on':''}"></i>`,pinI=(s)=>`<i class="k2p ${s}"></i>`;let h='';
  if(k.m==='charge')for(let r=1;r<=F.rounds;r++){h+='<span class="k2r'+(r===k.round?' now':r<k.round?' done':'')+'">';for(let i=0;i<F.per;i++)h+=pinI(r<k.round||r===k.round&&(i<k.n||g.pw||g.gath)?'used':r===k.round&&i===k.n?'now':'');h+=eye(r===k.round&&(g.pw||g.gath))+'</span>';}
  else if(k.m==='last'){h='<span class="k2r now">';for(let i=0;i<F.per;i++)h+=pinI(i<k.n||g.pw||g.gath?'used':i===k.n?'now':'');h+=eye(g.pw||g.gath)+'</span><span class="k2r wide">';const n=g.pw||g.gath?(k.keep||[]).filter(p=>p.item&&!p.item.rot&&!p.item.duck).length:k2Mine().length;for(let i=0;i<10;i++)h+=`<i class="k2b${i<n?'':' lost'}"></i>`;h+='</span>';}
  else if(k.m==='lid'){h='<span class="k2r now">';for(let i=0;i<F.notches;i++)h+=`<i class="k2l${i<k.lid?' on':''}"></i>`;h+=eye(g.pw||g.gath)+`</span><span class="k2r"><b>${Math.max(0,k.left)}</b><small>throws left</small></span>`;}
  else{h='<span class="k2r now">';for(let i=0;i<F.lives;i++)h+=`<i class="k2b${i<k.lives?'':' lost'}"></i>`;h+='</span><span class="k2r">'+(k.rally>1?`<b>${k.rally}</b><small>in a row</small>`:'')+'</span>';}
  el.classList.add('k2');el.innerHTML=h;$('tgt').textContent=run.target;}

// ---- her notebook instead of instructions: it fell down here with you. The first page is her theory; the one after a loss is what she saw ----
function k2Note0(when,then){const m=g&&g.k2?g.k2.m:K2PICK;let o=$('k2note');if(o)o.remove();o=document.createElement('div');o.id='k2note';o.setAttribute('role','dialog');o.setAttribute('aria-label','The mechanic\'s notes. '+FIGHTS[m].say.join(' ')+(when==='after'?' '+FIGHTS[m].lose:''));const P=GODNOTE.page(m,when),fit=()=>{const k=Math.max(1,Math.min((innerWidth-16)/P.width,(innerHeight-24)/P.height)),q=Math.floor(k*devicePixelRatio)/devicePixelRatio;P.style.width=P.width*q+'px';P.style.height=P.height*q+'px';};fit();P.className='pg '+when;o.appendChild(P);document.body.appendChild(o);gfPlay('notebook');const t0=performance.now();
  const go=e=>{e.preventDefault();e.stopPropagation();if(performance.now()-t0<450)return;o.remove();removeEventListener('resize',fit);then&&then();};o.addEventListener('click',go);o.addEventListener('pointerdown',e=>e.stopPropagation());addEventListener('resize',fit);}
document.addEventListener('DOMContentLoaded',()=>{const b=document.createElement('button');b.id='k2book';b.type='button';b.setAttribute('aria-label','The mechanic\'s notes');b.innerHTML='<svg viewBox="0 0 14 14" shape-rendering="crispEdges"><path fill="#2a160e" d="M2 1h10v12H2z"/><path fill="#f3e2b8" d="M3 3h8v9H3z"/><path fill="#8a5a30" d="M3 1h1v3H3zM5 1h1v3H5zM7 1h1v3H7zM9 1h1v3H9z"/><path fill="#d83a2a" d="M4 8h6v1H4z"/><path fill="#6a5a4a" d="M4 6h5v1H4zM4 10h4v1H4z"/></svg>';$('camBtn').after(b);b.addEventListener('click',()=>{if(g&&g.k2&&g.mode!=='over')k2Note0('before');});});
