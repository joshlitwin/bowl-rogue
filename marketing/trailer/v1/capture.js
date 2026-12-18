// Trailer v1 (18 December): frame-exact footage for Pins first and The fun cut. Lane camera only (Josh, 18 December: no top-down shots).
// usage: node marketing/trailer/v1/capture.js [shot ...]   (no names: every shot except the claw)
// Every throw is captured at 60 frames a second of game time (the virtual clock in lib.js): <RAW>/<shot>/<throw>/fNNNN.png (the 180x300 lane
// canvas as drawn), fNNNN-goal.png (the game's score readout, 1080x84 at device scale 3) and meta.json (mode, readout and time per frame,
// and every sound event the game fired, with its time). The boards and throws are round 2's (marketing/trailer/round-2/capture.js), so the
// numbers on screen are the ones Josh saw in the storyboard: the climb is played ball by ball; the other boards are set through the game's
// own mkPin and the ball on them is real (the aim the game's own sim picks on a copy of the board, thrown with the needle dead centre).
const fs=require('fs'),path=require('path'),L=require('./lib.js');
const RAW=L.RAW;fs.mkdirSync(RAW,{recursive:true});
const want=process.argv.slice(2);
const dir=t=>{const d=path.join(RAW,t);fs.mkdirSync(d,{recursive:true});return d;};
const near='r.downK.reduce((a,k)=>a+k,0)*10-r.n';
const shots={
  // One run, game 4 at Queen Street Alley (Neon Rain), two Anchor pins in the back row; frames 1 to 6 played ball by ball (round 2's climb).
  async climb(b){const p=await L.open(b,'stage=night&looks=rain');
    await p.evaluate(()=>{run.rs=4242;T.cam='lane';run.rack[7]=newItem('anchor');run.rack[8]=newItem('anchor');run.game=3;startGame();$('intro').hidden=true;goalBar(total());board();run.rack[6].tag=1;});await L.steps(p,24);
    for(let fr=1;fr<=6;fr++){
      const keep=fr===1?'r.n>=3&&r.n<=5&&!r.gut&&!r.downT.includes("anchor")&&!r.downTag':fr<6?'r.n>=1&&r.n<=3&&!r.gut&&!r.downT.includes("anchor")&&!r.downTag':'!r.gut&&r.left>=1&&r.downT.filter(t=>t==="anchor").length===2';
      const a=await L.pickAim(p,180,keep,fr<6?near:'r.v');console.log('frame',fr,a&&a.ex,a&&a.n,a&&a.v);if(!a)break;
      await L.throwShot(p,dir('climb'),'f'+fr,180,a.ex,a.bend,fr===6?{n:420,keepGoing:true,pre:60}:{pre:60,tail:20});}
    await p.close();},

  // Runaway: a 32 on the last row, left standing, advances over the red line and goes off in green with its gain (game 7, Beacon Lanes)
  async runaway(b){const p=await L.open(b,'stage=beacon&looks=beacon');await p.evaluate(()=>{run.rs=61;T.cam='lane';run.game=6;startGame();});await L.steps(p,6);await L.frames(p,[9,14,26,18,31]);
    await L.board(p,[[-2,4,32,'runaway'],[0,3,8],[1,2,4],[-1,2,4],[2,3,16],[0,1,2],[-1,0,2],[1,0,1],[3,1,2],[-3,2,4]]);
    const a=await L.pickAim(p,180,'r.n>=2&&r.n<=4&&!r.downT.includes("runaway")&&!r.gut');await L.throwShot(p,dir('runaway'),'x',180,a.ex,a.bend,{pre:30});await p.close();},
  // Fuse: on the last row; the ball knocks pins down, then it crosses free and every standing pin doubles (game 8, Bremner Lanes)
  async fuse(b){const p=await L.open(b,'stage=computer&looks=tank');await p.evaluate(()=>{run.rs=3;T.cam='lane';run.game=7;startGame();});await L.steps(p,6);await L.frames(p,[12,8,31,26]);
    await L.board(p,[[-2,4,8,'fuse'],[0,3,8],[1,2,8],[-1,2,4],[2,2,8],[0,1,4],[-1,0,2],[1,0,2],[3,1,4],[-3,1,2]]);
    const a=await L.pickAim(p,180,'r.n>=1&&r.n<=3&&!r.downT.includes("fuse")&&!r.gut');await L.throwShot(p,dir('fuse'),'x',180,a.ex,a.bend,{pre:30});await p.close();},

  // the Pro shop counter: two triplets (the middle three of the five stands), 216x384 css px at device scale 5 = 1080x1920. Offers set, not rolled.
  async shop(b){for(const [tag,kinds,stage] of [['runaway',['anchor','glass','runaway','tall','bomb'],'beacon&looks=beacon'],['fuse',['lantern','duckpin','fuse','wreath','echo'],'computer&looks=tank']]){
      for(const [sfx,dpr] of [['',5],['-x3',3]]){
      const p=await L.open(b,'stage='+stage,{width:360,height:640,deviceScaleFactor:dpr,isMobile:true,hasTouch:true});
      await p.evaluate(kinds=>{run.game=4;run.cash=17;run.pinOffers=kinds.map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));run.powOffers=[];
        run.gearOffer={kind:'gear',t:'deepnet',name:GEAR.deepnet.name,text:GEAR.deepnet.text,cost:GEAR.deepnet.cost,bought:false};composeOffers();showShop();},kinds);await L.steps(p,110);
      await p.screenshot({path:path.join(dir('shop'),tag+sfx+'-full.png')});
      // portrait: the round-2 crop; landscape (device scale 3): 216x360 css px = 648x1080, the same middle of the counter
      const clip=dpr===5?{x:72,y:38,width:216,height:384}:{x:72,y:50,width:216,height:360};
      await L.clipFrames(p,dir('shop'),tag+sfx,dpr===5?100:100,clip);await p.close();}}},

  // four alleys, the score higher each time (frames before this one set, this ball thrown for real)
  async alleys(b){const A=[
      ['beacon','beacon',4,[6,14,9,22],[[-1,0,16,'anchor'],[1,0,16,'anchor'],[0,1,4],[-2,1,2],[2,1,2],[-1,2,4],[1,2,8],[0,3,8],[3,3,16],[-3,0,1]]],
      ['computer','tank',7,[12,8,31,26,44],[[0,2,9,'lantern'],[-1,2,27],[1,2,27],[0,1,9],[-2,1,3],[2,3,16],[-1,0,2],[1,0,1],[3,0,2],[-3,1,4]]],
      ['lake','',10,[18,26,40,12,66,58],[[0,0,32,'anchor'],[-2,0,32,'anchor'],[2,2,16,'runner'],[-1,1,4],[1,1,4],[0,2,8],[-1,3,16],[1,3,16],[3,1,2],[-3,2,8]]],
      ['sinkhole','',13,[30,22,64,90,48,110],[[0,2,32,'tall'],[-1,2,64],[1,2,64],[0,1,8],[-2,1,4],[2,1,4],[-1,0,2],[1,0,2],[0,4,16],[3,2,16]]]];
    for(const [st,lk,gi,fr,bd] of A){const p=await L.open(b,'stage='+st+(lk?'&looks='+lk:''));await p.evaluate(gi=>{run.rs=gi*7+1;T.cam='lane';run.game=gi;startGame();$('intro').hidden=true;},gi);await L.steps(p,6);
      await L.frames(p,fr);await L.board(p,bd);console.log(st,await p.evaluate(()=>alleyOf(run.game)+' target '+run.target+' so far '+total()));
      const a=await L.pickAim(p,180,'r.n>=4&&r.left>=2&&!r.gut');await L.throwShot(p,dir('alleys'),st,180,a.ex,a.bend,{pre:30,tail:10});await p.close();}},

  // bosses: The Gators (Short line), The Grizzlies (Bolted rack), The Rams (Sweep bar)
  async bosses(b){const B=[
      ['sweep','palm&looks=palm',3,[10,22,18,35],[[-1,0,8],[1,0,8],[0,1,8],[-2,1,4],[2,1,4],[-1,2,4],[1,2,16],[0,3,16],[-3,0,2],[3,2,8]],'r.n>=1&&r.n<=3&&!r.gut'],
      ['short','rec&looks=sunset',1,[8,12,20],[[-1,0,4],[1,0,4],[0,1,8],[-2,1,4],[2,1,2],[-1,2,8],[1,2,8],[0,3,16],[-3,3,8],[3,0,2]],'r.n>=2&&r.n<=4&&!r.downK.includes(3)&&!r.gut'],
      ['bolted','sinkhole',2,[16,30,22,41],[[-1,0,8],[1,0,8],[0,1,8],[-2,1,4],[2,1,4],[-1,2,16],[1,2,16],[0,3,16],[-3,0,2],[3,2,8]],'r.n>=2&&!r.gut']];
    for(const [k,qs,lv,fr,bd,keep] of B){const p=await L.open(b,'stage='+qs);await p.evaluate(()=>{run.rs=77;T.cam='lane';});await L.bossGame(p,lv,k);
      await L.frames(p,fr);await L.board(p,bd);
      const sx=await p.evaluate(()=>{const r=startRange();return Math.round((r[0]+r[1])/2);});
      const a=await L.pickAim(p,sx,keep);console.log(k,'aim',sx,a&&a.n,a&&a.v,'at',await p.evaluate(()=>alleyOf(run.game)+', game '+(run.game+1)+', '+BOSS.name));
      await L.throwShot(p,dir('bosses'),k,sx,a.ex,a.bend,{pre:30,tail:20});await p.close();}},

  // the climax: game 18, Tower Lanes, The Roosters (Early close: the game ends after frame 8), frame 8 of 8. The first pass measures what the
  // ball scores; the second sets the seven frames before it so the game's own "Last frame / need N" asks for less than that ball, and
  // throws the same ball. Captured at device scale 9 so the readout can be shown tight at the peak (wide shots take it at a third).
  async climax(b){const BD=[[0,2,32,'tall'],[-1,2,64],[1,2,64],[2,3,81,'glass'],[-1,0,32,'anchor'],[1,0,32,'anchor'],[0,3,32],[-2,3,16],[-3,1,8],[3,1,8]];
    const setup=async(p,fr)=>{await p.evaluate(()=>{run.rs=909;T.cam='lane';});await L.bossGame(p,5,'early');if(fr)await L.frames(p,fr);else{await p.evaluate(()=>{g.frame=7;goalBar(total());board();});await L.steps(p,2);}await L.board(p,BD);};
    let p=await L.open(b,'stage=arrival&looks=orbit');await setup(p,null);const a=await L.pickAim(p,180,'!r.gut&&r.left>=1&&r.n>=5');console.log('climax aim',JSON.stringify(a));
    const dry=await L.throwShot(p,dir('climax'),'dry',180,a.ex,a.bend,{noGoal:true,n:400,keepGoing:true,stop:()=>g.mode!=='roll'&&g.mode!=='settle'&&g.mode!=='aim'&&g.mode!=='step'});
    const net=await p.evaluate(()=>total());await p.close();console.log('climax ball scores',net);
    const target=990,prior=target-Math.round(net*.8),w=[.04,.07,.1,.13,.17,.22,.27],fr=w.map(x=>Math.round(prior*x));fr[6]+=prior-fr.reduce((x,y)=>x+y,0);console.log('frames before',fr,'total',prior,'need',target-prior);
    p=await L.open(b,'stage=arrival&looks=orbit',{width:360,height:640,deviceScaleFactor:9,isMobile:true,hasTouch:true});await setup(p,fr);
    await p.evaluate(()=>{g.lastWarned=false;lastFrameCard();});await L.steps(p,30);const tEl=await p.$('#toast');await tEl.screenshot({path:path.join(dir('climax'),'lastframe-toast-x9.png')});
    await p.evaluate(()=>{g.toast=null;g.toastT=0;});
    await L.throwShot(p,dir('climax'),'x',180,a.ex,a.bend,{pre:30,n:420,keepGoing:true});
    console.log('peak readout',await p.evaluate(()=>$('tot').textContent));await p.close();},

  // the prize machine after a boss, close on the glass (needs the claw fix at device scale 5 and 6 on main; see the README)
  async claw(b){for(const [sfx,dpr,clipH] of [['',6,320],['-x3',3,360]]){
    const p=await L.open(b,'stage=night&looks=rain',{width:360,height:640,deviceScaleFactor:dpr,isMobile:true,hasTouch:true});
    await p.evaluate(()=>{run.rs=31;['intro','win','shop','over'].forEach(id=>{const e=$(id);if(e)e.hidden=true;});run.claw={prizes:rollPrizes(),shook:false,took:null,placed:false,done:false};showClaw();});
    for(let i=0;i<60&&!(await p.evaluate(()=>CL&&CL.mode==='idle'));i++)await L.steps(p,6);
    const r=await p.evaluate(()=>{const b=$('clawCase').getBoundingClientRect();return[b.x,b.y,b.width,b.height];});console.log('claw case',r,'scale',dpr);
    const clip={x:90,y:Math.max(0,Math.round(r[1]+r[3]/2-clipH/2)),width:180,height:clipH};
    if(dpr===3)clip.x=72,clip.width=216;   // landscape: 216x360 css = 648x1080
    await p.evaluate(()=>{CL.sel=1;clawUI();$('clawGo').click();});
    await L.clipFrames(p,dir('claw'),'grab'+sfx,330,clip,{mode:()=>CL&&CL.mode+':'+(CL.phase||'')});
    console.log('claw errors',p.errors);await p.close();}},
};
(async()=>{const b=await L.browser();
  for(const k of Object.keys(shots))if(want.length?want.includes(k):k!=='claw'){console.log('--',k);const t=Date.now();try{await shots[k](b);}catch(e){console.log('FAILED',k,e.stack);}console.log('  ',k,((Date.now()-t)/1000).toFixed(0)+' s');}
  await b.close();})();
