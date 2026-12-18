// Marketing picks round 4 (18 December 2026): hero image takes for the Temperance Lanes page, captured from the game (labs/grown-pins) in headless Chrome.
// Lane camera only (Josh, 18 December: no top-down shots). Each still is the game's 180x300 lane canvas exactly as drawn (toDataURL); the page
// crops and scales it by a whole number, nearest-neighbour. Boards are set through the game's own globals and thrown through throwBall() with the
// needle dead centre, aims picked by running the game's own sim first (the trailer round-1 harness: marketing/trailer/round-1/lib.js).
// usage: node marketing/picks/round-4/capture.js [shot ...]    raw bursts go to /tmp/r4-raw; picked stills to heroes/
const fs=require('fs'),path=require('path'),L=require('../../trailer/round-1/lib.js');
const OUT=path.join(__dirname,'heroes'),RAW=process.env.RAW||'/tmp/r4-raw';fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(RAW,{recursive:true});
const GAME='labs/grown-pins/index.html',Q='guide=off&tips=off&diff=1&len=6&progress=off&new=1';
const want=process.argv.slice(2);
async function pickAim(p,sx,keep,low){return p.evaluate((sx,keep,low)=>{const f=new Function('r','return '+keep);let best=null;
  for(let ex=40;ex<=320;ex+=3)for(const bend of[0,-12,12]){const cp=g.pins.map(q=>Object.assign({},q)),cs=newSim(cp,makePath(sx,ex,bend),1,bend/90);let k=0;while(!cs.done&&k++<4000)tick(cs);
    const down=cp.filter(q=>q.down),r={ex,bend,n:down.length,v:down.reduce((a,q)=>a+q.v,0),left:cp.length-down.length,gut:!!cs.ball.gutter,downK:down.map(q=>q.k),downV:down.map(q=>q.v),downT:down.map(q=>q.item&&q.item.t),front:cp.filter(q=>!q.down&&!q.gone&&q.k>=4).length};
    if(f(r)&&(!best||(low?(r.v<best.v||r.v===best.v&&r.n<best.n):(r.v>best.v||r.v===best.v&&r.n>best.n))))best=r;}return best;},sx,keep||'true',!!low);}
// a growing ball: clear the row about to cross the red line, knock down as little value as possible otherwise, never a gutter and never a strike
async function growAim(p){return p.evaluate(()=>{let best=null,bs=1e9;const lk=typeof LK==='function'?LK():4;
  for(let ex=40;ex<=320;ex+=3)for(const bend of[0,-12,12]){const cp=g.pins.map(q=>Object.assign({},q)),cs=newSim(cp,makePath(180,ex,bend),1,bend/90);let k=0;while(!cs.done&&k++<4000)tick(cs);
    const down=cp.filter(q=>q.down),up=cp.filter(q=>!q.down&&!q.gone&&!q.broke);if(cs.ball.gutter||!down.length||!up.length)continue;
    const front=up.filter(q=>q.k>=lk).reduce((a,q)=>a+q.v,0),sc=front*1000+down.reduce((a,q)=>a+q.v,0)*10+down.length;
    if(sc<bs){bs=sc;best={ex,bend,n:down.length,v:down.reduce((a,q)=>a+q.v,0),front,lk};}}return best;});}
// throw and grab the canvas every ~25 ms until the board is back at aim; logs mode changes and the ball's y
async function throwBurst(p,tag,sx,ex,bend,n){await L.throwAt(p,sx,ex,bend);const t0=Date.now(),files=[],ev=[];let last='',settled=0;
  for(let i=0;i<(n||260);i++){const st=await p.evaluate(()=>{if(g.mode==='step'){g.trail=[];g.intended=null;}if(g.mode==='aim')g.last=null;return{m:g.mode,tot:total(),by:g.sim&&g.sim.ball?Math.round(g.sim.ball.y):null};});
    if(st.m!==last){ev.push({i,t:Date.now()-t0,mode:st.m,score:st.tot});last=st.m;}
    files.push(await L.lane(p,path.join(RAW,`${tag}-${String(i).padStart(3,'0')}.png`)));if(i>20&&st.m==='aim'){if(++settled>4)break;}await L.wait(25);}
  fs.writeFileSync(path.join(RAW,tag+'-events.json'),JSON.stringify(ev));return files;}
const keep=(src,name)=>{fs.copyFileSync(src,path.join(OUT,name+'.png'));console.log('kept',name,'<-',path.basename(src));};
const quiet=p=>p.evaluate(()=>{g.last=null;g.trail=[];g.toast=null;g.toastT=0;g.intended=null;});
const shots={
  // Before and after: a fresh Game 1 rack at Riverdale-style League hall, then the same lane after five real balls that each take one to three pins
  // (no strikes, nothing crosses the red line): what's left has advanced and doubled. Real play, nothing set by hand but the seed.
  async grow(b){const p=await L.open(b,GAME,Q+'&stage=rec&looks=league');await p.evaluate(()=>{run.rs=20261218;T.cam='lane';});await quiet(p);await L.wait(400);
    await L.lane(p,path.join(OUT,'before.png'));
    for(let i=0;i<+(process.env.BALLS||7);i++){const a=await growAim(p);console.log('grow',i,a&&{ex:a.ex,n:a.n,v:a.v});if(!a)break;
      const f=await throwBurst(p,'grow'+i,180,a.ex,a.bend);await L.wait(1600);await quiet(p);await L.wait(200);await L.lane(p,path.join(RAW,`grow-after-${i}.png`));
      console.log(' score',await p.evaluate(()=>total()),'frame',await p.evaluate(()=>g.frame));}
    await p.close();},
  // the ball on its way into a grown rack: 32s and 16s a row from the red line (Earth from orbit, the last alley's backdrop)
  async rolling(b){const p=await L.open(b,GAME,Q+'&stage=arrival&looks=orbit');await p.evaluate(()=>{run.rs=11;T.cam='lane';});
    await L.board(p,[[0,4,32],[-1,3,32],[1,3,32],[-2,3,16],[2,3,32],[0,2,16],[-1,1,8],[1,1,16],[-3,2,8],[3,2,8]]);
    const a=await pickAim(p,180,'r.n>=5&&r.left>=1&&!r.gut');console.log('rolling aim',a);
    const f=await throwBurst(p,'rolling',180,a.ex,a.bend);fs.writeFileSync(path.join(RAW,'rolling-files.json'),JSON.stringify(f));await p.close();},
  // a grown rack at aim, 32s on the row about to cross the red line (their numbers turn red), under Earth from orbit (the last alley's backdrop)
  async grown(b){for(const [st,lk] of [['arrival','orbit'],['night','rain'],['computer','tank']]){const p=await L.open(b,GAME,Q+`&stage=${st}&looks=${lk}`);await p.evaluate(()=>{T.cam='lane';});
    await L.board(p,[[0,4,32],[-2,4,16],[2,3,32],[-1,3,32],[1,2,16],[-3,2,8],[3,3,16],[0,1,8],[-2,1,4],[2,0,2]]);await quiet(p);await L.wait(500);
    await L.lane(p,path.join(OUT,`grown-${lk}.png`));await p.close();}},
  // the hit: the same kind of board under Allan Gardens' palm house, points rising off the pins
  async hit(b){const p=await L.open(b,GAME,Q+'&stage=palm&looks=palm');await p.evaluate(()=>{run.rs=99;T.cam='lane';});
    await L.board(p,[[-1,3,32],[0,4,16],[1,3,32],[-2,2,8],[2,2,16],[0,2,8],[-3,1,4],[3,1,4],[-1,1,2],[-3,0,1]]);
    const a=await pickAim(p,180,process.env.HITKEEP||'r.n>=3&&r.n<=4&&!r.gut');console.log('hit aim',JSON.stringify(a));
    const f=await throwBurst(p,'hit',180,a.ex,a.bend);fs.writeFileSync(path.join(RAW,'hit-files.json'),JSON.stringify(f));await p.close();},
  // a rack of special pins from the pro shop, grown, at aim (Beacon Lanes)
  async special(b){const p=await L.open(b,GAME,Q+'&stage=beacon&looks=beacon');await p.evaluate(()=>{T.cam='lane';});
    await p.evaluate(()=>{const sp=['glass','crown','fuse','mirror','runaway','king','echo','tall','pennant','sleeper'];
      const B=[[-1,3,32],[0,4,16],[1,3,32],[-2,2,8],[2,2,16],[0,2,8],[-3,1,4],[3,1,4],[-1,1,2],[1,0,2]];
      g.pins=B.map(([c,k,v],i)=>mkPin(c,k,v,newItem(sp[i]),false));g.mode='aim';});await quiet(p);await L.wait(500);
    await L.lane(p,path.join(OUT,'special.png'));await p.close();},
  // the Night Crew's game (their rule: a mop bucket rolls out and advances, a wet floor sign stands in the rack), Queen Street Alley's neon rain,
  // a rack grown over a few real balls; the crest is the team's PixelLab crest as the boss card shows it
  async boss(b){const p=await L.open(b,GAME,Q+'&stage=night&looks=rain');
    await p.evaluate(()=>{run.rs=4;run.bosses=['tentacle'].concat(run.bosses.filter(x=>x!=='tentacle'));run.game=2;startGame();$('intro').hidden=true;T.cam='lane';});await L.wait(800);await quiet(p);
    await L.lane(p,path.join(RAW,'boss-0.png'));
    for(let i=0;i<+(process.env.BOSSBALLS||5);i++){const a=await growAim(p);console.log('boss',i,a&&{ex:a.ex,n:a.n});if(!a)break;
      await throwBurst(p,'boss'+i,180,a.ex,a.bend);await L.wait(1600);await quiet(p);await L.wait(200);await L.lane(p,path.join(RAW,`boss-after-${i}.png`));console.log(' score',await p.evaluate(()=>total()),'frame',await p.evaluate(()=>g.frame));}
    const src=await p.evaluate(()=>{showIntro();const e=[...document.querySelectorAll('#intro img')].sort((a,b)=>b.naturalWidth-a.naturalWidth)[0];return e&&e.src;});
    if(src&&src.startsWith('data:'))fs.writeFileSync(path.join(OUT,'crest-night-crew.png'),Buffer.from(src.split(',')[1],'base64'));
    await p.close();},
};
(async()=>{const b=await L.browser();for(const k of Object.keys(shots))if(!want.length||want.includes(k)){console.log('--',k);try{await shots[k](b);}catch(e){console.log('FAILED',k,e.stack);}}await b.close();})();
