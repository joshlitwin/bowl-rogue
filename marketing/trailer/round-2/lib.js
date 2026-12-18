// Trailer round 2 (18 December): the round-1 harness (../round-1/lib.js) plus what the faster storyboard needs.
// - The game is opened at 360x640 with device scale 3, so the game's own score readout (#goal) screenshots at 1080x84: the strip that sits
//   in the 120 px band above the lane in the 1080x1920 frame (lane 180x300 at x6 = 1080x1800 below it). Lane camera only (Josh, 18 December).
// - Stepped time: the game's loop multiplies its frame time by SLOWMO, so SLOWMO=0 freezes the lane (it still draws) while the lane canvas
//   and the readout are saved together; each step runs the game for about `ms` of real time. Close to the game's own pace, not frame-exact
//   (the director mode's virtual clock is still to build; see the README).
const fs=require('fs'),path=require('path');
const L=require('../round-1/lib.js');
const VP={width:360,height:640,deviceScaleFactor:3,isMobile:true,hasTouch:true};
const GAME='labs/grown-pins/index.html',Q='guide=off&tips=off&diff=1&len=6&progress=off&new=1';
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';   // the game's Google Fonts, served locally (as round 1)
const fontCss=()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);}catch(e){return '';}};
// as round 1's open, but the page is told it is not automated (navigator.webdriver false): the game skips its end-of-game tally and card timing
// for the bots and screenshot tools (BOTPAGE), and a trailer wants the game's own pacing, the tally counting into the readout included
async function openPage(b,page,qs,vp){const p=await b.newPage();await p.setViewport(vp||VP);await p.evaluateOnNewDocument(()=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});});
  const css=fontCss();await p.setRequestInterception(true);
  p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  p.on('pageerror',e=>console.log('pageerror',e.message));
  await p.goto('file://'+path.join(L.ROOT,page)+(qs?'?'+qs:''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await L.wait(1200);
  if(page===GAME)await p.evaluate(()=>{   // the lane keeps the backdrop it opened with (the first ?stage= and ?looks=); when a shot jumps to a later game, make
    // that game's level the same alley, so the name the game gives it (boss card, alleyOf) belongs to the backdrop on screen
    const q=new URLSearchParams(location.search),st=(q.get('stage')||'').split(',')[0],lk=(q.get('looks')||'').split(',')[0];if(!st)return;const sg=startGame;
    startGame=function(){const L=Math.min(LVS.length-1,Math.floor(run.game/3));lookOf(THEME[st]);LVS[L]=STAGES.indexOf(st);if(lk&&LOOKS[st]&&LOOKS[st].includes(lk))run.looks[L]=lk;return sg.apply(this,arguments);};});
  return p;}
const open=(b,qs,vp)=>openPage(b,GAME,Q+(qs?'&'+qs:''),vp);
async function readout(p,file){const el=await p.$('#goal');await el.screenshot({path:file});return file;}
// freeze / run the game's clock
const freeze=p=>p.evaluate(()=>{SLOWMO=0;});
async function run(p,ms){await p.evaluate(()=>{SLOWMO=1;});await L.wait(ms);await p.evaluate(()=>{SLOWMO=0;});}
// the score state of the game in play: frames before this one, as balls' net scores (what the game itself adds up)
async function frames(p,balls,marks){await p.evaluate(([balls,marks])=>{balls.forEach((v,i)=>{g.frames[i].balls=[v];g.frames[i].marks=[(marks&&marks[i])||String(Math.min(9,Math.max(1,Math.round(v/12))))];});
  g.frame=balls.length;goalBar(total());board();},[balls,marks||null]);}
// a boss game: level L (0-5) gets boss k, and the game in play becomes that level's third game
async function bossGame(p,L,k){await p.evaluate(([L,k])=>{run.bosses[L]=k;run.game=L*3+2;startGame();$('intro').hidden=true;g.toast=null;g.toastT=0;goalBar(total());board();},[L,k]);await L_wait(300);}
const L_wait=L.wait;
// a game by index (0-17), no boss intro, the readout reset
async function game(p,gi){await p.evaluate(gi=>{run.game=gi;startGame();$('intro').hidden=true;g.toast=null;g.toastT=0;goalBar(total());board();},gi);await L.wait(300);}
// pins: [[c,k,v,kind?],...]; kind is a special pin's key (PINS), placed as its own item
async function board(p,pins){await p.evaluate(pins=>{g.pins=pins.map(([c,k,v,t])=>mkPin(c,k,v,t?newItem(t):null,false));g.mode='aim';g.last=null;g.trail=[];g.toast=null;g.toastT=0;},pins);await L.wait(150);}
// the aim that the game's own sim says scores the most (or matches keep), as round 1 did; r has n, v, left, gut, downK, downV, downT, leftT
async function pickAim(p,sx,keep,score){return p.evaluate((sx,keep,score)=>{const f=new Function('r','return '+keep),sc=new Function('r','return '+(score||'r.v*100+r.n'));let best=null;
  for(let ex=40;ex<=320;ex+=3)for(const bend of[0,-12,12]){const cp=g.pins.map(q=>Object.assign({},q)),cs=newSim(cp,makePath(sx,ex,bend),1,bend/90);let k=0;while(!cs.done&&k++<4000)tick(cs);
    const down=cp.filter(q=>q.down),up=cp.filter(q=>!q.down),r={ex,bend,n:down.length,v:down.reduce((a,q)=>a+q.v,0),left:up.length,gut:!!cs.ball.gutter,downK:down.map(q=>q.k),downV:down.map(q=>q.v),
      downT:down.map(q=>q.item?q.item.t:'plain'),leftT:up.map(q=>q.item?q.item.t:'plain'),downTag:down.some(q=>q.tag||q.item&&q.item.tag),leftK:up.map(q=>q.k),leftV:up.map(q=>q.v)};
    if(f(r)&&(!best||sc(r)>sc(best)))best=r;}return best;},sx,keep||'true',score||null);}
// throw with the needle dead centre, then step the clock: save the lane canvas and the readout every step until the board is back at aim
async function throwSteps(p,dir,tag,sx,ex,bend,o){o=o||{};fs.mkdirSync(dir,{recursive:true});
  await p.evaluate(([sx,ex,bend])=>{SLOWMO=1;g.sx=sx;g.ex=ex;g.bend=bend||0;g.bx=(sx+ex)/2+g.bend/2;fixBend();if(!g.ready)throwBall();g.phase=.25;throwBall();SLOWMO=0;},[sx,ex,bend]);
  const out=[];let settled=0;
  for(let i=0;i<(o.n||200);i++){await run(p,o.ms||40);
    const st=await p.evaluate(()=>{if(g.mode==='step'){g.trail=[];g.intended=null;}if(g.mode==='aim')g.last=null;g.toast=null;g.toastT=0;return{m:g.mode,tot:$('tot').textContent,live:g.live||0};});
    await L.wait(30);const f=path.join(dir,`${tag}-${String(i).padStart(3,'0')}`);await L.lane(p,f+'.png');if(!o.noGoal)await readout(p,f+'-goal.png');
    out.push(Object.assign({i,f},st));if(i>15&&st.m==='aim'){if(++settled>(o.tail||3))break;}}
  fs.writeFileSync(path.join(dir,tag+'.json'),JSON.stringify(out,null,0));return out;}
// contact sheet of a burst (lane canvases, numbered) to pick stills from
function sheet(dir,tag,files,cols){const {execFileSync}=require('child_process');const lab=files.map(f=>['-label',path.basename(f.f).replace(tag+'-','')+' '+f.m+' '+f.tot,f.f+'.png']).flat();
  const out=path.join(dir,tag+'-sheet.png');execFileSync('montage',lab.concat(['-tile',(cols||10)+'x','-geometry','+2+2','-pointsize','9','-background','#222','-fill','#eee',out]));return out;}
// keep a still: the lane canvas (and its readout) under stills/
const STILLS=path.join(__dirname,'stills');fs.mkdirSync(STILLS,{recursive:true});
function keep(src,name){fs.copyFileSync(src+'.png',path.join(STILLS,name+'.png'));if(fs.existsSync(src+'-goal.png'))fs.copyFileSync(src+'-goal.png',path.join(STILLS,name+'-goal.png'));console.log('kept',name,'<-',path.basename(src));}
module.exports=Object.assign({},L,{openPage,VP,GAME,Q,open,readout,freeze,run,frames,bossGame,game,board,pickAim,throwSteps,sheet,keep,STILLS});
