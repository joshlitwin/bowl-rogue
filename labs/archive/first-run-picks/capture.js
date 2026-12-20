// First-run picks (19 December 2026): stills for labs/first-run-picks/. Every still is the friends build (play/game/) in headless Chrome at 390x700.
// The real "now" stills of the first run come from capture-now.js (a real phone's view: guide on). This script makes now-prize and now-edge (real screens)
// and every MOCK-UP. A driven browser runs with tips and the guide off, so the mock-ups start from the plain game. Every mock-up is the same real screen with pieces hidden,
// a line added, the shop's offer cut or the empty case covered with the planks beside it, all through injected CSS/JS only (nothing in the game files changes). Each mock-up carries a MOCK-UP badge.
// Games are played by a bot that aims with the game's own sim and throws with the needle dead centre (no real touch).
// usage: node labs/first-run-picks/capture.js [session ...]   sessions: a b c d (all by default)
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const L=require('../../../marketing/trailer/round-1/lib.js');   // board() and throwAt()
const ROOT=path.resolve(__dirname,'../../..'),OUT=path.join(__dirname,'shots'),GAME='play/game/index.html',FD=path.join(ROOT,'marketing/picks/fonts');
fs.mkdirSync(OUT,{recursive:true});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// Google Fonts are blocked here: serve the picks pages' own woff2 files in their place
const f64=f=>fs.readFileSync(path.join(FD,f)).toString('base64');
const FONTCSS=`@font-face{font-family:'Fugaz One';font-weight:400;src:url(data:font/woff2;base64,${f64('fugaz-one-latin-400-normal.woff2')})}`+
  `@font-face{font-family:'Jost';font-weight:400;src:url(data:font/woff2;base64,${f64('jost-latin-400-normal.woff2')})}`+
  [500,600,700].map(w=>`@font-face{font-family:'Jost';font-weight:${w};src:url(data:font/woff2;base64,${f64('jost-latin-600-normal.woff2')})}`).join('');
async function open(b,qs){const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:2});await p.setRequestInterception(true);
  p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:FONTCSS});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  p.on('pageerror',e=>console.log('pageerror',e.message));
  await p.goto('file://'+path.join(ROOT,GAME)+(qs?'?'+qs:''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(1500);return p;}
const shot=async(p,name)=>{await wait(350);await p.screenshot({path:path.join(OUT,name+'.jpg'),type:'jpeg',quality:84});console.log('shot',name);};

// ---- the bot: best-value aim that isn't a gutter (or, for a first ball, a modest one that leaves most pins standing)
async function pickAim(p,modest){return p.evaluate(modest=>{let best=null,bs=-1e9;
  for(let ex=40;ex<=320;ex+=4)for(const bend of[0,-12,12]){const cp=g.pins.map(q=>Object.assign({},q)),cs=newSim(cp,makePath(180,ex,bend),1,bend/90);let k=0;while(!cs.done&&k++<4000)tick(cs);
    const down=cp.filter(q=>q.down);if(cs.ball.gutter)continue;const v=down.reduce((a,q)=>a+q.v,0);
    const sc=modest?(down.length>=2&&down.length<=3?100-down.length:-1):v;if(sc>bs){bs=sc;best={ex,bend};}}return best;},!!modest);}
async function oneBall(p,modest){const a=await pickAim(p,modest);await L.throwAt(p,180,a.ex,a.bend);
  for(let k=0;k<80;k++){await wait(150);const m=await p.evaluate(()=>g.mode+'|'+!$('win').hidden+'|'+!$('over').hidden);if(m.startsWith('aim')||m.includes('true'))break;}await wait(700);}
async function playToWin(p){for(let i=0;i<14;i++){const st=await p.evaluate(()=>({mode:g.mode,win:!$('win').hidden,over:!$('over').hidden}));
  if(st.win)return true;if(st.over)return false;if(st.mode!=='aim'){await wait(800);continue;}await oneBall(p);}return false;}

// ---- mock-up tools, all injected
const PIECES={rack:'#rackBtn',bosses:'.meta i,#title',cash:'#cash',cam:'#camBtn',bossBtn:'#bossBtn',zoom:'#zoomBtn',preview:'#next',cond:'#condBtn'};
async function hide(p,keys,extra,gone){const sel=keys.map(k=>PIECES[k]).concat(extra||[]).join(',');const css=(sel?sel+'{visibility:hidden!important}':'')+(gone&&gone.length?gone.join(',')+'{display:none!important}':'');
  await p.evaluate(css=>{let s=document.getElementById('mkcss');if(!s){s=document.createElement('style');s.id='mkcss';document.head.appendChild(s);}s.textContent=css;},css);}
const ALLHUD=['rack','bosses','cash','cam','bossBtn','zoom','preview','cond'];
async function badge(p){await p.evaluate(()=>{if(document.getElementById('mkbadge'))return;const d=document.createElement('div');d.id='mkbadge';d.className='mk';d.textContent='MOCK-UP';
  d.style.cssText='position:fixed;top:2px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#f2c14e;color:#1d100a;font:600 10px/14px Jost,sans-serif;letter-spacing:.12em;padding:0 8px;border-radius:3px;pointer-events:none';document.body.appendChild(d);});}
async function clear(p){await p.evaluate(()=>{document.querySelectorAll('.mk').forEach(e=>e.remove());const s=document.getElementById('mkcss');if(s)s.textContent='';});}
// the Tutorial's own guide box (#coach .ccap), with our line; no Next button when the step waits for the player to act
async function guide(p,text,top,next){await p.evaluate((text,top,next)=>{const c=$('coach');c.hidden=false;c.removeAttribute('hidden');c.className='pass mk-coach';
  c.innerHTML=`<div class="ccap" role="dialog" style="top:${top}px"><button class="cskip" type="button">Skip</button><p>${text}</p>${next?' <button class="cnext main" type="button">Next</button>':''}</div>`;},text,top,!!next);}
async function guideBelow(p,text,sel,next){const top=await p.evaluate(sel=>Math.round(document.querySelector(sel).getBoundingClientRect().bottom)+10,sel);await guide(p,text,top,next);}
async function unguide(p){await p.evaluate(()=>{const c=$('coach');if(c&&c.classList.contains('mk-coach')){c.innerHTML='';c.hidden=true;}});}
// the lane's banner (#toast): replace its second block with our lines
async function banner(p,lines){await p.evaluate(lines=>{const T=$('toast');T.classList.remove('gone');T.style.opacity=1;let two=T.querySelector('.two');if(!two){const nm=T.querySelector('.nm');T.innerHTML=`<strong class="nm">${nm?nm.textContent:(typeof stageName==='function'?stageName():'')}</strong><b class="two"></b>`;two=T.querySelector('.two');}two.innerHTML=lines.map((l,i)=>`<span${i?' style="color:#f2c14e"':''}>${l}</span>`).join('');},lines);}
async function tip(p,text){await p.evaluate(text=>{const d=document.createElement('div');d.className='mk';const r=$('lane').getBoundingClientRect();
  d.style.cssText=`position:fixed;left:${r.left+18}px;right:${innerWidth-r.right+18}px;top:${r.top+60}px;z-index:50;color:#f3e2b8;font:500 15px/1.3 Jost,sans-serif;text-align:left`;
  d.innerHTML='<span style="background:rgba(20,10,6,.8);padding:3px 8px;border-radius:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone"></span>';d.firstChild.textContent=text;document.body.appendChild(d);},text);}
// a card-like line laid over a screen (the "New:" announcement in the one-new-thing plan)
async function chip(p,text,top){await p.evaluate((text,top)=>{const d=document.createElement('div');d.className='mk';
  d.style.cssText=`position:fixed;left:24px;right:24px;top:${top}px;z-index:2147483646;background:#1d100a;border:2px solid #d86a28;border-radius:6px;padding:8px 12px;color:#f3e2b8;font:500 15px/1.3 Jost,sans-serif;text-align:center;box-shadow:0 3px 0 #000`;
  d.innerHTML=text;document.body.appendChild(d);},text,top);}
// the shop's offer cut to the pins named, no glass case, no ball or power offers
async function offer(p,keys){await p.evaluate(keys=>{const o=t=>{const P=PINS[t];return{kind:'pin',t,name:P.name,text:typeof P.text==='function'?P.text(1):P.text,cost:P.cost,bought:false};};
  run.pinOffers=keys.map(o);run.powOffers=[];run.ballOffers=[];run.gearOffer=null;run.gearOffer2=null;showShop();},keys);await wait(1800);}
// the empty glass case covered with the plain planks beside it (the same screen's pixels, laid over it)
async function noCase(p){const b64=await p.screenshot({clip:{x:262,y:256,width:96,height:96},encoding:'base64'});
  await p.evaluate(b64=>{const i=document.createElement('img');i.className='mk';i.src='data:image/png;base64,'+b64;i.style.cssText='position:fixed;left:150px;top:256px;width:96px;height:96px;z-index:2147483645;pointer-events:none';document.body.appendChild(i);},b64);await wait(200);}
// one plain line printed under each shelf pin's name (the label row sits at y 240 for the first five slots)
async function shelfLines(p,lines){await p.evaluate(lines=>{lines.forEach((t,i)=>{const d=document.createElement('div');d.className='mk';
  d.style.cssText=`position:fixed;left:${22+i*68}px;width:66px;top:254px;z-index:2147483646;color:#f3e2b8;font:500 11.5px/1.2 Jost,sans-serif;text-align:center;text-shadow:0 1px 0 #000`;
  d.textContent=t;document.body.appendChild(d);});},lines);}

const S={
  // Session a: Play with no save. The first lane, game 1 played through, the win card, the shop, the prize machine.
  async a(b){const p=await open(b,'new=1');
    // Quiet first game: lane, ball, aim, READY, the frames and the bar to 60; one lane line
    await hide(p,ALLHUD);await banner(p,['Game 1 · reach 60']);await tip(p,'Knock pins down: each scores its number.');await badge(p);await shot(p,'p2-lane');await clear(p);
    // One new thing a game: game 1's banner says what this game teaches
    await hide(p,ALLHUD);await banner(p,['Game 1 · reach 60','New: each pin scores its number']);await badge(p);await shot(p,'p3-g1');await clear(p);
    await p.evaluate(()=>{$('toast').classList.add('gone');});
    if(!await playToWin(p)){console.log('lost game 1; run again');await p.close();return;}
    await wait(2600);
    // the guided first run's win card: the score and the pay, one line from the guide, one button
    await hide(p,['rack','bosses','cam','bossBtn','zoom','preview'],[],['#winAhead','#winTrack','#winRecap']);await wait(300);
    await guideBelow(p,'Money buys special pins. They score more than plain ones.','#win .box');await badge(p);await shot(p,'p1-win');await clear(p);await unguide(p);
    // the quiet plan's win card: won, paid, the next target, one line under the pay, Shop
    await hide(p,['rack','bosses','cam','bossBtn','zoom','preview'],[],['#winTrack','#winRecap','#winAhead .bossb','#winPay .trow.base','#winPay .trow.balls']);
    await p.evaluate(()=>{const n=document.createElement('p');n.className='mk';n.textContent='Spend it on pins that score more.';n.style.cssText='margin:8px 0 0;text-align:center;color:#f3e2b8;font:500 16px/1.3 Jost,sans-serif';$('winPay').appendChild(n);});
    await badge(p);await shot(p,'p2-win');await clear(p);
    await p.evaluate(()=>$('winNext').click());await wait(3200);
    // guided: two pins, no case, no Reroll or Undo; the guide asks for the first buy
    await offer(p,['quick','slow']);await hide(p,[],['#shopReroll','#shopUndo']);await noCase(p);
    await guide(p,'Your $'+await p.evaluate(()=>run.cash)+' buys both. Drag a pin onto one of yours.',392);await badge(p);await shot(p,'p1-shop');await clear(p);await unguide(p);
    // quiet: the same two pins, each with its effect in a few words on the shelf; no tips
    await hide(p,[],['#shopReroll','#shopUndo']);await noCase(p);await shelfLines(p,['Grows ×3, not ×2','Advances every 2nd frame']);await badge(p);await shot(p,'p2-shop');await clear(p);
    // one new thing: three pins, and the shop's one line
    await offer(p,['quick','slow','bomb']);await hide(p,[],['#shopReroll','#shopUndo']);await noCase(p);await chip(p,'<b>New: the shop.</b> Money buys pins that score more.',380);await badge(p);await shot(p,'p3-shop');await clear(p);
    // the prize machine, as it opens after the first boss (reached by script here)
    await p.evaluate(()=>{run.claw={prizes:rollPrizes(),shook:false,took:null,placed:false,done:false};showClaw();});await wait(2600);await shot(p,'now-prize');
    await p.close();},
  // Session b: one new thing a game, games 2 and 3 (the run set by script: two bought pins in the rack)
  async b(b){const p=await open(b,'new=1');
    await p.evaluate(()=>{run.rack[2]=newItem('quick');run.rack[7]=newItem('slow');run.cash=1;run.game=1;startGame();});await wait(1800);
    await hide(p,['rack','bosses','cam','bossBtn','zoom','preview','cond']);await banner(p,['Game 2 · reach 75','New: your pins from the shop']);await badge(p);await shot(p,'p3-g2');await clear(p);
    await p.evaluate(()=>{$('toast').classList.add('gone');run.game=2;startGame();showIntro();});await wait(2600);
    await hide(p,['rack','cam','bossBtn','zoom','preview','cond']);await chip(p,'<b>New: a boss.</b> Beat its game to go on.',604);await badge(p);await shot(p,'p3-boss');await clear(p);
    await p.close();},
  // Session c: the guided first run. The Tutorial's first box, then the first ball's result
  async c(b){let p=await open(b,'tutorial=1&new=1');await wait(1200);
    await hide(p,ALLHUD);await p.evaluate(()=>{const q=document.querySelector('#coach .ccap p');if(q)q.textContent='Every pin you knock down scores its number. Reach 60 in 10 frames to win.';});await badge(p);await shot(p,'p1-lane');await p.close();
    p=await open(b,'new=1&tips=off');await p.evaluate(()=>{$('toast').classList.add('gone');});await oneBall(p,true);await wait(900);
    await hide(p,ALLHUD);await guide(p,'Pins left standing advance a row and double. Knock them down before the red line, or lose their value.',470,true);await badge(p);await shot(p,'p1-ball2');
    await p.close();},
  // Session d: the edge gutter. A front-row 16 by the right gutter, the ring on it, a little bend: the ball slips past it into the gutter
  async d(b){const p=await open(b,'new=1&tips=off');await p.evaluate(()=>{$('toast').classList.add('gone');});
    await L.board(p,[[3,4,16],[-1,2,4],[1,3,8],[0,1,2],[-2,1,2],[2,1,2],[-3,0,1],[-1,0,1],[1,0,1],[-2,3,4]]);
    await p.evaluate(()=>{g.sx=180;g.ex=colX(3);g.bend=-20;g.bx=(g.sx+g.ex)/2+g.bend/2;fixBend();g.last=null;g.trail=[];});await wait(600);
    const sim=await p.evaluate(()=>{const cp=g.pins.map(z=>Object.assign({},z)),cs=newSim(cp,makePath(g.sx,g.ex,g.bend),1,g.bend/90);let n=0;const pts=[];let gi=-1;
      while(!cs.done&&n++<4000){tick(cs);pts.push([cs.ball.x,cs.ball.y]);if(cs.ball.gutter&&gi<0)gi=pts.length-1;}return{pts,gi,gut:!!cs.ball.gutter,pin:cp[0].down};});
    console.log('edge sim: gutter',sim.gut,'pin down',sim.pin,'gutter at',sim.pts[sim.gi]);
    await shot(p,'now-edge');
    // the fix, drawn over the real lane: the ball's true path from the game's sim, red where it leaves the lane, and the drop into the gutter
    await p.evaluate(sim=>{const r=$('lane').getBoundingClientRect(),sx=r.width/180,sy=r.height/300,P=([x,y])=>{const q=CAM.lane.proj(x,y);return[r.left+q.X*sx,r.top+q.Y*sy];};
      const pts=sim.pts.filter(z=>z[1]>=40),i0=Math.max(0,pts.findIndex(z=>z[1]<=G.EY+70)),gi=sim.gi>=0?pts.findIndex(z=>z===undefined)||0:0;
      const gIdx=pts.findIndex(z=>z[0]>=346),red=pts.slice(i0,gIdx>0?gIdx+60:pts.length).map(P),gp=gIdx>0?P(pts[gIdx]):red[red.length-1];
      const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.classList.add('mk');s.setAttribute('width',innerWidth);s.setAttribute('height',innerHeight);s.style.cssText='position:fixed;left:0;top:0;z-index:40;pointer-events:none';
      const pl=(a,st)=>`<polyline points="${a.map(z=>z.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${st}/>`;
      s.innerHTML=pl(red,'stroke="#1d100a" stroke-width="4.5" opacity=".8"')+pl(red,'stroke="#ff4b3a" stroke-width="2.5"');
      document.body.appendChild(s);},sim);
    await badge(p);await shot(p,'fix-edge');await p.close();},
};
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
  const want=process.argv.slice(2);for(const k of Object.keys(S))if(!want.length||want.includes(k)){try{await S[k](b);}catch(e){console.log('session',k,'failed:',e.message);}}
  await b.close();})();
