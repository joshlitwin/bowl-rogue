// Trailer round 1 (17 December; lane camera only since 18 December, Josh: no top-down shots): storyboard stills, captured from the game in headless Chrome. Not the trailer capture: no video, no sound.
// usage: node marketing/trailer/round-1/capture.js [shot ...]   (no names: every shot). Raw bursts go to /tmp/trailer-r1; picked stills to stills/.
// Lane shots are the 180x300 canvas exactly as drawn (toDataURL); full-screen shots (shop, boss card, claw, cover) are page screenshots at 360x640.
// Boards are set through the page's own globals; throws go through throwBall() with the needle dead centre (g.phase=.25), the run's random
// stream seeded (run.rs) so pin returns repeat. Aims are chosen by running the game's own sim on a copy of the board first.
const fs=require('fs'),path=require('path'),L=require('./lib.js');
const OUT=path.join(__dirname,'stills'),RAW=process.env.RAW||'/tmp/trailer-r1';fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(RAW,{recursive:true});
const GAME='labs/grown-pins/index.html',Q='guide=off&tips=off&diff=1&len=6&progress=off&new=1';
const want=process.argv.slice(2);
const EV={};   // event times per shot (ms from the throw), the log the edit would lay sounds at
// aim at the ex that the sim says knocks down the most value (or the most pins), among those that match keep()
async function pickAim(p,sx,keep){return p.evaluate((sx,keep)=>{const f=new Function('r','return '+keep);let best=null;
  for(let ex=40;ex<=320;ex+=3)for(const bend of[0,-12,12]){const cp=g.pins.map(q=>Object.assign({},q)),cs=newSim(cp,makePath(sx,ex,bend),1,bend/90);let k=0;while(!cs.done&&k++<4000)tick(cs);
    const down=cp.filter(q=>q.down),r={ex,bend,n:down.length,v:down.reduce((a,q)=>a+q.v,0),left:cp.length-down.length,gut:!!cs.ball.gutter,downK:down.map(q=>q.k),downV:down.map(q=>q.v)};
    if(f(r)&&(!best||r.v>best.v||r.v===best.v&&r.n>best.n))best=r;}return best;},sx,keep||'true');}
// throw and grab the canvas every 40 ms until the board is back to aim (or n frames); logs mode changes with their times
// no trail line from the ball before: cleared in the advance, and the last ball's line cleared at aim (Josh, 18 December)
async function throwBurst(p,tag,sx,ex,bend,n){await L.throwAt(p,sx,ex,bend);const t0=Date.now(),files=[],ev=[];let last='',settled=0;
  for(let i=0;i<(n||260);i++){const st=await p.evaluate(()=>{if(g.mode==='step'){g.trail=[];g.intended=null;}if(g.mode==='aim')g.last=null;return{m:g.mode,tot:total(),live:g.live||0};});if(st.m!==last){ev.push({t:Date.now()-t0,mode:st.m,score:st.tot});last=st.m;}
    files.push(await L.lane(p,path.join(RAW,`${tag}-${String(i).padStart(3,'0')}.png`)));if(i>20&&st.m==='aim'){if(++settled>4)break;}await L.wait(25);}
  EV[tag]=ev;return files;}
const keep=(src,name)=>{fs.copyFileSync(src,path.join(OUT,name+'.png'));console.log('kept',name,'<-',path.basename(src));};
async function goalShot(p,name){await L.goal(p,path.join(OUT,name+'-goal.png'));}
const shots={
  // Game 1, a fresh rack, a modest first ball (5 of 10), then a second: the standing pins advance and double, 1 -> 2 -> 4. No strike.
  async rule(b){const p=await L.open(b,GAME,Q+'&stage=rec&looks=sunset');await p.evaluate(()=>{run.rs=20261217;T.cam='lane';});
    const a=await pickAim(p,180,'r.n===5&&!r.gut');console.log('rule aim 1',a);const f1=await throwBurst(p,'rule1',180,a.ex,a.bend);
    keep(f1[f1.length-1],'rule-twos');
    const a2=await pickAim(p,180,'r.n>=2&&r.n<=3&&!r.gut');console.log('rule aim 2',a2);const f2=await throwBurst(p,'rule2',180,a2.ex,a2.bend);
    keep(f2[f2.length-1],'rule-fours');await p.close();},
  // a few frames on: 8s and 16s a row or two from the red line (set directly), at aim
  async grown(b){const p=await L.open(b,GAME,Q+'&stage=rec&looks=lounge');
    await p.evaluate(()=>{T.cam='lane';});await L.board(p,[[-1,1,2],[1,1,2],[0,0,1],[-2,0,1],[2,0,1],[-1,2,4],[1,3,8],[-2,3,8],[0,4,16],[2,4,16]]);await L.wait(300);
    await L.lane(p,path.join(OUT,'grown-near-line.png'));await p.close();},
  // a 16 on the last row is left standing; the advance takes it over the red line: it breaks and its value comes off the score
  async redline(b){const p=await L.open(b,GAME,Q+'&stage=night&looks=rain');await p.evaluate(()=>{run.rs=7;T.cam='lane';});
    await L.board(p,[[-2,4,16],[0,3,8],[-1,2,4],[1,2,4],[2,3,8],[0,1,2],[1,0,1],[-1,0,1],[3,1,2],[-3,2,2]]);
    await p.evaluate(()=>{run.score0=0;});
    const a=await pickAim(p,180,'r.n>=2&&r.n<=4&&!r.downK.includes(4)&&!r.gut');console.log('redline aim',a);
    const f=await throwBurst(p,'redline',180,a.ex,a.bend);fs.writeFileSync(path.join(RAW,'redline-files.json'),JSON.stringify(f));await p.close();},
  // the choice: a big board late in the run, READY pressed (the needle live), the ring on the biggest pins; then the hit
  async choice(b){const p=await L.open(b,GAME,Q+'&stage=palm');await p.evaluate(()=>{run.rs=99;T.cam='lane';});
    await L.board(p,[[-1,3,32],[0,4,16],[1,3,32],[-2,2,8],[2,2,16],[0,2,8],[-3,1,4],[3,1,4],[-1,1,2],[1,0,2]]);
    const a=await pickAim(p,180,'r.n>=4&&r.n<=6&&!r.gut');console.log('choice aim',a);
    await p.evaluate(([ex,bend])=>{g.sx=180;g.ex=ex;g.bend=bend;g.bx=(180+ex)/2+bend/2;fixBend();throwBall();g.phase=.18;},[a.ex,a.bend]);await L.wait(60);
    await p.evaluate(()=>{g.phase=.23;});await L.lane(p,path.join(OUT,'choice-aim.png'));
    await p.evaluate(()=>{g.mode='aim';g.ready=false;});const f=await throwBurst(p,'choice',180,a.ex,a.bend);fs.writeFileSync(path.join(RAW,'choice-files.json'),JSON.stringify(f));await p.close();},
  // cold open: Sherbourne-style neon night (stage night, Neon Rain), a grown board, the ball into it
  async open(b){const p=await L.open(b,GAME,Q+'&stage=night&looks=rain');await p.evaluate(cam=>{run.rs=5;T.cam=cam;},process.env.CAM||'lane');
    await L.board(p,[[0,3,16],[-1,3,16],[1,2,8],[-2,2,8],[0,1,4],[2,3,32],[-1,1,4],[1,0,2],[-3,0,2],[3,2,8]]);
    const a=await pickAim(p,180,'r.n>=4&&r.n<=6&&!r.gut');console.log('open aim',a);
    const f=await throwBurst(p,'open',180,a.ex,a.bend);fs.writeFileSync(path.join(RAW,'open-files.json'),JSON.stringify(f));await p.close();},
  // the biggest cascade we stage: the last level (arrival), a board of 16s and 32s built over many frames; not a strike
  async cascade(b){const p=await L.open(b,GAME,Q+'&stage=arrival&looks=orbit');await p.evaluate(cam=>{run.rs=11;T.cam=cam;},process.env.CAM||'lane');
    await L.board(p,[[0,4,32],[-1,3,32],[1,3,32],[-2,3,16],[2,3,32],[0,2,16],[-1,1,8],[1,1,16],[-3,2,8],[3,2,8]]);
    const a=await pickAim(p,180,'r.n>=5&&r.left>=1&&!r.gut');console.log('cascade aim',a);
    const f=await throwBurst(p,'cascade',180,a.ex,a.bend);fs.writeFileSync(path.join(RAW,'cascade-files.json'),JSON.stringify(f));await p.close();},
  // a Fuse pin crossing: a spark up the lane, every standing pin doubles (kit: Crossing engine, Runner + Fuse)
  async fuse(b){const p=await L.open(b,GAME,'guide=off&tips=off&diff=1&kit=crossing&new=1&stage=computer&looks=tank&pinfx=on');await p.evaluate(()=>{run.rs=3;T.cam='lane';});
    await p.evaluate(()=>{const it=run.rack[0];g.pins=[mkPin(-2,4,8,it,false)].concat([[0,3,4],[1,2,8],[-1,2,4],[2,2,8],[0,1,2],[-1,0,2],[1,0,2],[3,1,4],[-3,1,2]].map(([c,k,v])=>mkPin(c,k,v,null,false)));g.mode='aim';});
    const a=await pickAim(p,180,'r.n>=1&&r.n<=3&&!r.downK.includes(4)&&!r.gut');console.log('fuse aim',a);
    const f=await throwBurst(p,'fuse',180,a.ex,a.bend,140);fs.writeFileSync(path.join(RAW,'fuse-files.json'),JSON.stringify(f));await p.close();},
  // the alleys: one mid-run board under each stage of a six-level run, at aim
  async alleys(b){const B=[[-1,2,4],[1,2,4],[0,3,8],[-2,1,2],[2,3,8],[0,1,2],[-1,0,1],[1,0,1],[-3,0,1],[3,1,2]];
    for(const [st,lk] of [['rec','league'],['beacon','beacon'],['night','rain'],['computer','tank'],['palm','palm'],['arrival','town'],['arrival','orbit'],['night','machine'],['computer','crt']]){
      const p=await L.open(b,GAME,Q+`&stage=${st}&looks=${lk}`);await L.board(p,B);await L.wait(400);
      const al=await p.evaluate(()=>alleyOf(run.game));await L.lane(p,path.join(OUT,`alley-${st}-${lk}.png`));console.log('alley',st,lk,al);await p.close();}},
  // full screens at 360x640 (x1.5 for the page): the boss card, the claw, the shop counter, the cover
  async screens(b){const VP={width:360,height:640,deviceScaleFactor:1.5,isMobile:true,hasTouch:true};
    for(const [name,qs,code] of [
      ['boss-card','&stage=night&looks=rain',`run.game=2;startGame();showIntro();`],
      ['boss-card-2','&stage=computer&looks=tank',`run.bosses=['bare'].concat(run.bosses.filter(x=>x!=='bare'));run.game=2;startGame();showIntro();`],
      ['claw','&stage=night&looks=rain',`['intro','win','shop','over'].forEach(id=>{const e=$(id);if(e)e.hidden=true;});run.claw={prizes:rollPrizes(),shook:false,took:null,placed:false,done:false};showClaw();`],
      ['shop','&stage=rec&looks=league',`run.game=1;run.cash=14;rollPins();run.gearOffer={kind:'gear',t:'deepnet',name:GEAR.deepnet.name,text:GEAR.deepnet.text,cost:GEAR.deepnet.cost,bought:false};composeOffers();showShop();`]]){
      const p=await L.open(b,GAME,Q+qs,VP);try{await p.evaluate(code);}catch(e){console.log(name,e.message);}await L.wait(1600);
      await p.screenshot({path:path.join(OUT,name+'.png')});console.log('screen',name);await p.close();}
    const c=await L.open(b,'index.html','',VP);await c.evaluate(()=>localStorage.clear());await c.reload({waitUntil:'load'});await c.evaluate(()=>document.fonts.ready);await L.wait(1000);await c.evaluate(()=>{document.querySelectorAll('a,button').forEach(e=>{if(/Tutorial|New run|Labs/.test(e.textContent))e.style.visibility='hidden';});});await L.wait(800);
    await c.screenshot({path:path.join(OUT,'cover.png')});await c.close();},
};
(async()=>{const b=await L.browser();for(const k of Object.keys(shots))if(!want.length||want.includes(k)){console.log('--',k);try{await shots[k](b);}catch(e){console.log('FAILED',k,e.message);}}
  const evf=path.join(RAW,'events.json');let old={};try{old=JSON.parse(fs.readFileSync(evf,'utf8'));}catch(e){}fs.writeFileSync(evf,JSON.stringify(Object.assign(old,EV),null,1));await b.close();})();
