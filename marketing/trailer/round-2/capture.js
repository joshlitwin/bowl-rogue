// Trailer round 2 (18 December): storyboard stills for three takes, captured from the game in headless Chrome. Lane camera only (Josh, 18 December:
// no top-down shots). Not the trailer capture: no video, no sound.
// usage: node marketing/trailer/round-2/capture.js [shot ...]   (no names: every shot). Raw steps go to /tmp/trailer-r2/<shot>/ with a contact
// sheet and a .json of modes and readouts per step; picked stills go to stills/ (each lane still is the 180x300 canvas as drawn, and beside it
// <name>-goal.png, the game's own score readout at 1080x84). Mode changes per throw (step numbers, ~70 ms of game time a step) go to events.json.
// Throws are real: the aim is the one the game's own sim picks on a copy of the board, thrown through throwBall() with the needle dead centre.
// Boards are either played into (the climb: every value on it came from real throws) or set through the game's own globals where a late-run
// board is needed (marked "staged" in the README, with the rack pieces that make those values possible on the board).
const fs=require('fs'),path=require('path'),L=require('./lib.js');
const RAW=process.env.RAW||'/tmp/trailer-r2';fs.mkdirSync(RAW,{recursive:true});
const want=process.argv.slice(2),LOG={};
const dir=t=>{const d=path.join(RAW,t);fs.mkdirSync(d,{recursive:true});return d;};
// the first step at or after i0 that matches fn
const at=(st,fn,i0)=>st.find(x=>x.i>=(i0||0)&&fn(x))||st[st.length-1];
const firstOf=(st,m)=>at(st,x=>x.m===m);
async function shoot(p,tag,a,o){console.log(tag,'at',await p.evaluate(()=>alleyOf(run.game)+', game '+(run.game+1)+', target '+run.target+(run.cond?', '+CONDS[run.cond].name:'')+(BOSS?', boss '+BOSS.name:'')));const st=await L.throwSteps(p,dir(tag.split('-')[0]),tag,180,a.ex,a.bend,o);LOG[tag]=st.filter((x,i)=>i===0||x.m!==st[i-1].m).map(x=>({step:x.i,mode:x.m,readout:x.tot}));
  L.sheet(dir(tag.split('-')[0]),tag,st,12);return st;}
const shots={
  // One run, game 4 at Queen Street Alley (Neon Rain): two Anchor pins in the back row (they never advance and double every frame, up to 32).
  // Frame 1 into a fresh rack, then four frames that knock a few front pins and leave the rest to grow: 1, 2, 4, 8, 16 on the plain pins,
  // 32 on the Anchors. The corner pin is left alone all the way, so the fifth advance takes it over the red line at 16. Frame 6 cashes in.
  async climb(b){const p=await L.open(b,'stage=night&looks=rain');
    await p.evaluate(()=>{run.rs=4242;T.cam='lane';run.rack[7]=newItem('anchor');run.rack[8]=newItem('anchor');run.game=3;startGame();$('intro').hidden=true;goalBar(total());board();
      run.rack[6].tag=1;});await L.wait(400);
    await L.lane(p,path.join(dir('climb'),'f0.png'));await L.readout(p,path.join(dir('climb'),'f0-goal.png'));
    const out={};
    for(let fr=1;fr<=6;fr++){
      const keep=fr===1?'r.n>=3&&r.n<=5&&!r.gut&&!r.downT.includes("anchor")&&!r.downTag':fr<6?'r.n>=1&&r.n<=3&&!r.gut&&!r.downT.includes("anchor")&&!r.downTag':'!r.gut&&r.left>=1&&r.downT.filter(t=>t==="anchor").length===2';
      const sc=fr<6?'r.downK.reduce((a,k)=>a+k,0)*10-r.n':'r.v';
      const a=await L.pickAim(p,180,keep,sc);console.log('frame',fr,JSON.stringify(a));if(!a)break;
      out[fr]=await shoot(p,'climb-f'+fr,a,{n:170});
      console.log(JSON.stringify(await p.evaluate(()=>g.pins.map(q=>[q.c,q.k,q.v,q.item&&q.item.t,q.item&&q.item.tag?'TAG':'']))));}
    await p.close();},

  // ---- special pins: two counter triplets (the middle three of the five stands, cropped 216x384 css px at device scale 5 = 1080x1920),
  // then each middle pin at work on a mid-run board. Offers are set (run.pinOffers), not rolled.
  async shop(b){for(const [tag,kinds,stage] of [['shop-runaway',['anchor','glass','runaway','tall','bomb'],'beacon&looks=beacon'],['shop-fuse',['lantern','duckpin','fuse','wreath','echo'],'computer&looks=tank']]){
      const p=await L.open(b,'stage='+stage,{width:360,height:640,deviceScaleFactor:5,isMobile:true,hasTouch:true});
      await p.evaluate(kinds=>{run.game=4;run.cash=17;run.pinOffers=kinds.map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));run.powOffers=[];
        run.gearOffer={kind:'gear',t:'deepnet',name:GEAR.deepnet.name,text:GEAR.deepnet.text,cost:GEAR.deepnet.cost,bought:false};composeOffers();showShop();},kinds);await L.wait(1800);
      await p.screenshot({path:path.join(dir('shop'),tag+'-full.png'),clip:{x:0,y:0,width:360,height:640}});
      // where the middle stand sits: crop 180 css px wide around it
      const r=await p.evaluate(()=>{const c=document.querySelector('#shop canvas');const b=c?c.getBoundingClientRect():null;return b?[b.x,b.y,b.width,b.height]:null;});console.log(tag,'counter canvas',r);
      await p.screenshot({path:path.join(dir('shop'),tag+'.png'),clip:{x:72,y:38,width:216,height:384}});await p.close();}},
  // Runaway: a 32 on the last row, left standing, advances over the red line and streaks off in green with its gain (game 7, Beacon Lanes)
  async runaway(b){const p=await L.open(b,'stage=beacon&looks=beacon');await p.evaluate(()=>{run.rs=61;T.cam='lane';run.game=6;startGame();});await L.frames(p,[9,14,26,18,31]);
    await L.board(p,[[-2,4,32,'runaway'],[0,3,8],[1,2,4],[-1,2,4],[2,3,16],[0,1,2],[-1,0,2],[1,0,1],[3,1,2],[-3,2,4]]);
    const a=await L.pickAim(p,180,'r.n>=2&&r.n<=4&&!r.downT.includes("runaway")&&!r.gut');console.log('runaway aim',a);await shoot(p,'runaway-x',a,{n:150});await p.close();},
  // Fuse: on the last row; a ball knocks pins down, then it crosses free and every standing pin doubles (game 8, Bremner Lanes)
  async fuse(b){const p=await L.open(b,'stage=computer&looks=tank');await p.evaluate(()=>{run.rs=3;T.cam='lane';run.game=7;startGame();});await L.frames(p,[12,8,31,26]);
    await L.board(p,[[-2,4,8,'fuse'],[0,3,8],[1,2,8],[-1,2,4],[2,2,8],[0,1,4],[-1,0,2],[1,0,2],[3,1,4],[-3,1,2]]);
    const a=await L.pickAim(p,180,'r.n>=1&&r.n<=3&&!r.downT.includes("fuse")&&!r.gut');console.log('fuse aim',a);await shoot(p,'fuse-x',a,{n:150});await p.close();},

  // ---- four alleys, the score higher each time (the game's own readout; frames before this one set, this ball thrown for real).
  // Boards carry the pieces that make their values: Anchors (never advance, up to 32), Lantern (neighbours x3), Runner (x4), Tall (neighbours past 32).
  async alleys(b){const A=[
      ['beacon','beacon',4,[6,14,9,22],[[-1,0,16,'anchor'],[1,0,16,'anchor'],[0,1,4],[-2,1,2],[2,1,2],[-1,2,4],[1,2,8],[0,3,8],[3,3,16],[-3,0,1]]],
      ['computer','tank',7,[12,8,31,26,44],[[0,2,9,'lantern'],[-1,2,27],[1,2,27],[0,1,9],[-2,1,3],[2,3,16],[-1,0,2],[1,0,1],[3,0,2],[-3,1,4]]],
      ['lake','',10,[18,26,40,12,66,58],[[0,0,32,'anchor'],[-2,0,32,'anchor'],[2,2,16,'runner'],[-1,1,4],[1,1,4],[0,2,8],[-1,3,16],[1,3,16],[3,1,2],[-3,2,8]]],
      ['sinkhole','',13,[30,22,64,90,48,110],[[0,2,32,'tall'],[-1,2,64],[1,2,64],[0,1,8],[-2,1,4],[2,1,4],[-1,0,2],[1,0,2],[0,4,16],[3,2,16]]]];
    for(const [st,lk,gi,fr,bd] of A){const tag='alley-'+st;const p=await L.open(b,'stage='+st+(lk?'&looks='+lk:''));await p.evaluate(gi=>{run.rs=gi*7+1;T.cam='lane';run.game=gi;startGame();$('intro').hidden=true;},gi);
      await L.frames(p,fr);await L.board(p,bd);console.log(tag,await p.evaluate(()=>alleyOf(run.game)+' target '+run.target+' so far '+total()));
      const a=await L.pickAim(p,180,'r.n>=4&&r.left>=2&&!r.gut');console.log(tag,'aim',a&&a.n,a&&a.v);await shoot(p,tag+'-x',a,{n:110});await p.close();}},

  // ---- bosses: each boss game with its rule on the lane (candidates; three go in the takes)
  async bosses(b){const B=[
      ['sweep','palm&looks=palm',3,[10,22,18,35],[[-1,0,8],[1,0,8],[0,1,8],[-2,1,4],[2,1,4],[-1,2,4],[1,2,16],[0,3,16],[-3,0,2],[3,2,8]],'r.n>=1&&r.n<=3&&!r.gut'],
      ['short','rec&looks=sunset',1,[8,12,20],[[-1,0,4],[1,0,4],[0,1,8],[-2,1,4],[2,1,2],[-1,2,8],[1,2,8],[0,3,16],[-3,3,8],[3,0,2]],'r.n>=2&&r.n<=4&&!r.downK.includes(3)&&!r.gut'],
      ['tentacle','night&looks=machine',0,[4,7],null,'r.n>=2&&!r.gut'],
      ['side','arrival&looks=town',4,[20,34,28],[[-1,0,8],[1,0,8],[0,1,8],[-2,1,4],[2,1,4],[-1,2,16],[1,2,16],[0,3,16],[-3,0,2],[3,2,8]],'r.n>=3&&!r.gut'],
      ['bolted','sinkhole',2,[16,30,22,41],[[-1,0,8],[1,0,8],[0,1,8],[-2,1,4],[2,1,4],[-1,2,16],[1,2,16],[0,3,16],[-3,0,2],[3,2,8]],'r.n>=2&&!r.gut']];
    for(const [k,qs,lv,fr,bd,keep] of B){const tag='boss-'+k;const p=await L.open(b,'stage='+qs);await p.evaluate(()=>{run.rs=77;T.cam='lane';});await L.bossGame(p,lv,k);
      await L.frames(p,fr);if(bd)await L.board(p,bd);else await p.evaluate(()=>{g.mode='aim';});
      await L.lane(p,path.join(dir('boss'),tag+'-aim.png'));await L.readout(p,path.join(dir('boss'),tag+'-aim-goal.png'));
      const sx=await p.evaluate(()=>{const r=startRange();return Math.round((r[0]+r[1])/2);});
      const a=await L.pickAim(p,sx,keep);console.log(tag,'aim',sx,a&&a.n,a&&a.v,'at',await p.evaluate(()=>alleyOf(run.game)+', game '+(run.game+1)));if(a){const st=await L.throwSteps(p,dir('boss'),tag+'-x',sx,a.ex,a.bend,{n:140});L.sheet(dir('boss'),tag+'-x',st,12);}
      await p.close();}},

  // ---- the climax: game 18, the last level (Tower Lanes), its boss The Roosters (Early close: the game ends after frame 8), frame 8 of 8.
  // The board is built from pieces that make its numbers: a Tall pin (neighbours past 32, up to 128), a Glass pin (x3, up to 81), two Anchors.
  // First pass measures what the ball really scores; the second sets the seven frames before it so the game's own "Last frame / need N"
  // asks for less than that ball, then throws the same ball.
  async climax(b){const BD=[[0,2,32,'tall'],[-1,2,64],[1,2,64],[2,3,81,'glass'],[-1,0,32,'anchor'],[1,0,32,'anchor'],[0,3,32],[-2,3,16],[-3,1,8],[3,1,8]];
    const setup=async(p,fr)=>{await p.evaluate(()=>{run.rs=909;T.cam='lane';});await L.bossGame(p,5,'early');if(fr)await L.frames(p,fr);else await p.evaluate(()=>{g.frame=7;goalBar(total());board();});await L.board(p,BD);};
    let p=await L.open(b,'stage=arrival&looks=orbit');await setup(p,null);console.log('climax alley',await p.evaluate(()=>alleyOf(run.game)));const a=await L.pickAim(p,180,'!r.gut&&r.left>=1&&r.n>=5');console.log('climax aim',JSON.stringify(a));
    let st=await L.throwSteps(p,dir('climax'),'dry',180,a.ex,a.bend,{n:170,noGoal:true});const net=+st[st.length-1].tot.replace(/[^0-9-]/g,'');console.log('climax ball scores',net,'modes',st.filter((x,i)=>!i||x.m!==st[i-1].m).map(x=>x.i+x.m+x.tot).join(' '));await p.close();
    const target=990,prior=target-Math.round(net*.8),w=[.04,.07,.1,.13,.17,.22,.27],fr=w.map(x=>Math.round(prior*x));fr[6]+=prior-fr.reduce((x,y)=>x+y,0);console.log('frames before',fr,'total',prior,'need',target-prior);
    p=await L.open(b,'stage=arrival&looks=orbit');await setup(p,fr);
    await p.evaluate(()=>{g.lastWarned=false;lastFrameCard();});await L.wait(500);const tEl=await p.$('#toast');await tEl.screenshot({path:path.join(dir('climax'),'lastframe-toast.png')});
    await L.lane(p,path.join(dir('climax'),'climax-aim.png'));await L.readout(p,path.join(dir('climax'),'climax-aim-goal.png'));
    await p.evaluate(()=>{g.toast=null;g.toastT=0;});
    st=await shoot(p,'climax-x',a,{n:190});
    // the score at its peak, tight: the readout again at device scale 9 (the number is the game's own HTML text, so it stays sharp)
    await p.evaluate(()=>{['win','over','shop','intro','claw'].forEach(id=>{const e=$(id);if(e)e.hidden=true;});document.querySelectorAll('.sheet').forEach(e=>e.hidden=true);});
    await p.setViewport({width:360,height:640,deviceScaleFactor:9,isMobile:true,hasTouch:true});await L.wait(600);await L.readout(p,path.join(dir('climax'),'peak-goal-x9.png'));
    console.log('peak readout',await p.evaluate(()=>$('tot').textContent));await p.close();},

  // ---- the "This is bowling" opening: College Lanes (League Night), game 1, a fresh rack, and a strike (the sim's strike line, thrown once);
  // the rack comes back worth 2, the next ball leaves pins, and they advance and double (4), then again (8)
  async bowling(b){const p=await L.open(b,'stage=rec&looks=league');await p.evaluate(()=>{run.rs=1909;T.cam='lane';run.game=0;startGame();goalBar(total());board();});await L.wait(300);
    // a strike line: the sim tried from several start spots (the ball can start anywhere on the approach)
    let a1=null,sx1=180;for(const sx of [180,170,190,160,200,150,210,140,220]){a1=await L.pickAim(p,sx,'r.left===0&&!r.gut');if(a1){sx1=sx;break;}}console.log('strike aim',sx1,JSON.stringify(a1));if(!a1)return;
    {const st=await L.throwSteps(p,dir('bowling'),'bowling-x1',sx1,a1.ex,a1.bend,{n:170});L.sheet(dir('bowling'),'bowling-x1',st,12);LOG['bowling-x1']=st.filter((x,i)=>!i||x.m!==st[i-1].m).map(x=>({step:x.i,mode:x.m,readout:x.tot}));}
    const a2=await L.pickAim(p,180,'r.n>=3&&r.n<=4&&!r.gut','r.downK.reduce((a,k)=>a+k,0)*10-r.n');await shoot(p,'bowling-x2',a2,{n:150});
    const a3=await L.pickAim(p,180,'r.n>=2&&r.n<=3&&!r.gut','r.downK.reduce((a,k)=>a+k,0)*10-r.n');await shoot(p,'bowling-x3',a3,{n:150});await p.close();},

  // ---- the prize machine after a boss: the grab, close on the glass
  // At device scale 5 or 6 the grab stops with a page error (clawDraw: drawImage of a canvas 0 px wide) and the case goes blank; at 2 and 3 it
  // runs through (headless Chrome only; not seen on a phone). So the claw is captured at scale 3: 180x320 css px = 540x960, half the frame.
  async claw(b){const p=await L.open(b,'stage=night&looks=rain',{width:360,height:640,deviceScaleFactor:3,isMobile:true,hasTouch:true});
    p.on('pageerror',e=>console.log('claw page error',e.stack.split('\n').slice(0,3).join(' | ')));
    await p.evaluate(()=>{run.rs=31;['intro','win','shop','over'].forEach(id=>{const e=$(id);if(e)e.hidden=true;});run.claw={prizes:rollPrizes(),shook:false,took:null,placed:false,done:false};showClaw();});
    for(let i=0;i<40&&!(await p.evaluate(()=>CL&&CL.mode==='idle'));i++)await L.wait(100);
    const r=await p.evaluate(()=>{const b=$('clawCase').getBoundingClientRect();return[b.x,b.y,b.width,b.height];});console.log('claw case',r);
    const clip={x:90,y:Math.round(r[1]+r[3]/2-160),width:180,height:320};   // 180x320 css px, centred on the glass
    await p.screenshot({path:path.join(dir('claw'),'claw-idle.png'),clip});
    await p.evaluate(()=>{CL.sel=1;clawUI();$('clawGo').click();});
    for(let i=0;i<60;i++){await p.screenshot({path:path.join(dir('claw'),`claw-${String(i).padStart(3,'0')}.png`),clip});const m=await p.evaluate(()=>CL&&CL.mode);if(i%5===0)console.log(i,m);await L.wait(i<30?20:120);}
    await p.close();},

  // ---- crest name cards (the team's PixelLab mascot, the name as the boss card sets it) and the end card, drawn at 1080x1920 from the game's
  // own art and fonts, saved at 540x960 like the other full-frame stills
  async cards(b){const fs2=require('fs'),AS=path.join(L.ROOT,'assets/pixellab/boss-intros'),picks=JSON.parse(fs2.readFileSync(path.join(AS,'picks.json'),'utf8'));
    const uri=f=>'data:image/png;base64,'+fs2.readFileSync(f).toString('base64');
    const FONT=f=>'data:font/woff2;base64,'+fs2.readFileSync(path.join('/tmp/gamefonts/node_modules/@fontsource',f)).toString('base64');
    const css=`@font-face{font-family:F;src:url(${FONT('fugaz-one/files/fugaz-one-latin-400-normal.woff2')})}@font-face{font-family:J;font-weight:500;src:url(${FONT('jost/files/jost-latin-500-normal.woff2')})}
      body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#100905}.c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:56px;
      background:radial-gradient(circle at 50% 44%,rgba(255,160,90,.20),rgba(16,9,5,0) 62%),#100905}.c img{width:768px;height:768px;image-rendering:pixelated}
      .n{font:italic 400 104px/1 F;color:#f6e7cf;text-transform:uppercase;letter-spacing:.01em}`;
    const pg=await b.newPage();await pg.setViewport({width:1080,height:1920,deviceScaleFactor:1});
    for(const [k,team] of [['short','The Gators'],['bolted','The Grizzlies'],['sweep','The Rams'],['early','The Roosters']]){
      for(const named of [true,false]){await pg.setContent(`<style>${css}</style><div class="c"><img src="${uri(path.join(AS,picks[k]))}">${named?`<div class="n">${team}</div>`:''}</div>`);await L.wait(300);
        const f=path.join(dir('cards'),`crest-${k}${named?'':'-bare'}.png`);await pg.screenshot({path:f});}}
    // end card: the cover's own title, pitch and Play (cropped from the cover at 360x640, scale 3) around the Roosters' crest
    const c=await L.openPage(b,'index.html','',{width:360,height:640,deviceScaleFactor:3,isMobile:true,hasTouch:true});await c.evaluate(()=>localStorage.clear());await c.reload({waitUntil:'load'});
    await c.evaluate(()=>document.fonts.ready);await L.wait(1500);await c.evaluate(()=>{document.querySelectorAll('a,button').forEach(e=>{if(/Tutorial|New run|Labs/.test(e.textContent))e.style.visibility='hidden';});});await L.wait(800);
    const cov=path.join(dir('cards'),'cover.png');await c.screenshot({path:cov});
    const play=await c.evaluate(()=>{const e=[...document.querySelectorAll('a,button')].find(x=>/^\s*Play\s*$/.test(x.textContent));const r=e.getBoundingClientRect();return[r.x,r.y,r.width,r.height];});console.log('play button',play);await c.close();
    const sky=require('child_process').execFileSync('convert',[cov,'-crop','1x1+20+20','-format','%[hex:p{0,0}]','info:']).toString().trim();console.log('sky',sky);
    await pg.setContent(`<style>${css} .e{position:absolute;inset:0;background:#${sky.slice(0,6)}}.t{position:absolute;left:0;top:0;width:1080px;height:350px;background:url(${uri(cov)}) 0 -60px/1080px 1920px}
      .m{position:absolute;left:220px;top:640px;width:640px;height:640px;image-rendering:pixelated;filter:drop-shadow(0 0 40px rgba(255,140,60,.25))}
      .p{position:absolute;left:${Math.round(play[0]*3)}px;top:1440px;width:${Math.round(play[2]*3)}px;height:${Math.round(play[3]*3)}px;background:url(${uri(cov)}) -${Math.round(play[0]*3)}px -${Math.round(play[1]*3)}px/1080px 1920px}</style>
      <div class="e"></div><div class="t"></div><img class="m" src="${uri(path.join(AS,picks.early))}"><div class="p"></div>`);await L.wait(400);
    await pg.screenshot({path:path.join(dir('cards'),'endcard.png')});await pg.close();},
};
(async()=>{const b=await L.browser();
  for(const k of Object.keys(shots))if(!want.length||want.includes(k)){console.log('--',k);try{await shots[k](b);}catch(e){console.log('FAILED',k,e.stack);}}
  const f=path.join(RAW,'events.json');let old={};try{old=JSON.parse(fs.readFileSync(f,'utf8'));}catch(e){}fs.writeFileSync(f,JSON.stringify(Object.assign(old,LOG),null,1));await b.close();})();
