// Trailer v2 (18 December): the footage Same moment, every alley needs that v1's raw folder doesn't already hold at the full frame rate.
// Same harness as v1 and round 3 (../v1/lib.js: virtual clock, the game driven from outside; labs/grown-pins/index.html is never edited).
// usage: SNAP=/tmp/tl-snap-v2 RAW=/tmp/trailer-v2 node marketing/trailer/v2/capture.js [shot ...]
//   SNAP: `git archive HEAD labs/grown-pins index.html assets` (the game frozen). The crest cards are round 3's (/tmp/trailer-r3/cards).
// Shots:
//   harbord  Harbord Lanes (the rec look, whose song is hall), game 4, round 3's climb: same seed, same aims (scores 4, 7, 9, 21, 11, 147).
//            Every frame (60 fps) of balls 1, 4 and 6; balls 2, 3 and 5 are thrown but grabbed only every 6th frame (not used).
//   climax   Tower Lanes, game 18, The Roosters, frame 8 of 8 (733 of 990, need 257), the ball that scores 321. The page is opened at the
//            device scale that makes the lane 1080 px wide (308 css px), so the browser draws the 180 px canvas at x6 with the game's own HTML
//            over it: the Last frame card, the ball's 321 card, the boss-beaten stamp. Every frame: the canvas (fNNNN.png, laid x6 by the edit), the
//            game's HTML over the lane alone on transparent (ov-NNNN.png: lane, HUD and backgrounds hidden for that screenshot) and the readout
//            (fNNNN-goal.png, only when it changes). Left out, as in every canvas-only lane shot: the pulsing red last-frame edge, the boss chip and the zoom button. The stamp's box is extended up over the strip the HUD
//            covers in the game, so its shade reaches the top of the lane; the screen shake (bdshake) is off.
//   alleys, bosses  v1's boards again (see below), settled first.
//   cover    the cover at device scale 3 with Play and the small links hidden, "Bowling, past 300." where Play was (22 css px: caps 47 px).
const fs=require('fs'),path=require('path');
process.env.SNAP=process.env.SNAP||'/tmp/tl-snap-v2';process.env.RAW=process.env.RAW||'/tmp/trailer-v2';
const L=require('../v1/lib.js');
const RAW=L.RAW;fs.mkdirSync(RAW,{recursive:true});
const want=process.argv.slice(2);
const dir=t=>{const d=path.join(RAW,t);fs.mkdirSync(d,{recursive:true});return d;};
const VP3={width:360,height:640,deviceScaleFactor:3,isMobile:true,hasTouch:true};
const near='r.downK.reduce((a,k)=>a+k,0)*10-r.n';

// a throw grabbed every `every` frames (files named by the 60 fps frame number); the aim is set first so the pre-roll shows it
async function throwLite(p,d0,tag,sx,ex,bend,o){o=o||{};const every=o.every||1,d=path.join(d0,tag);fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});
  await p.evaluate(([sx,ex,bend])=>{g.sx=sx;g.ex=ex;g.bend=bend||0;g.bx=(sx+ex)/2+g.bend/2;fixBend();},[sx,ex,bend]);await L.steps(p,2);
  const out=[];let n=0;const grab=async()=>{const f=path.join(d,'f'+String(n).padStart(4,'0'));const st=await L.grab(p,f,o);st.n=n;out.push(st);};
  for(let i=0;i<(o.pre||60);i++){if(i%every===0)await grab();n++;await L.steps(p,1);}
  const snd0=await p.evaluate(()=>__snd.length);
  await p.evaluate(()=>{if(!g.ready)throwBall();g.phase=.25;throwBall();});let settled=0;
  for(let i=0;i<(o.n||600);i++){await L.steps(p,1);n++;const m=await p.evaluate(()=>g.mode);if(i%every===0)await grab();
    if(i>30&&m==='aim'&&!o.keepGoing){if(++settled>(o.tail==null?30:o.tail))break;}else settled=0;}
  if(out[out.length-1].n!==n)await grab();const snd=await p.evaluate(n=>__snd.slice(n),snd0);
  fs.writeFileSync(path.join(d,'meta.json'),JSON.stringify({tag,frames:out,snd,every,fps:60}));
  console.log(tag,out.length,'grabs; modes',out.filter((x,i)=>!i||x.m!==out[i-1].m).map(x=>x.n+':'+x.m+':'+x.tot).join(' '));return out;}

const shots={
  async harbord(b){const p=await L.open(b,'stage=rec&looks=lounge');console.log('alley',await p.evaluate(()=>alleyOf(3)));
    await p.evaluate(()=>{run.rs=4242;T.cam='lane';run.rack[7]=newItem('anchor');run.rack[8]=newItem('anchor');run.game=3;startGame();$('intro').hidden=true;goalBar(total());board();run.rack[6].tag=1;});await L.steps(p,24);
    const tots=[];
    for(let fr=1;fr<=6;fr++){
      const keep=fr===1?'r.n>=3&&r.n<=5&&!r.gut&&!r.downT.includes("anchor")&&!r.downTag':fr<6?'r.n>=1&&r.n<=3&&!r.gut&&!r.downT.includes("anchor")&&!r.downTag':'!r.gut&&r.left>=1&&r.downT.filter(t=>t==="anchor").length===2';
      const a=await L.pickAim(p,180,keep,fr<6?near:'r.v');if(!a)break;
      const full=fr===1||fr===4||fr===6;
      const o=await throwLite(p,dir('harbord'),'f'+fr,180,a.ex,a.bend,fr===6?{n:420,keepGoing:true,pre:60}:{pre:60,every:full?1:6,tail:fr===1?200:30});
      tots.push(o[o.length-1].tot);}
    console.log('climb totals',tots.join(' '),'(v1: 4 7 9 21 11 147)',p.errors);await p.close();},

  // the ball thrown 164 frames after the card (after it has gone: nothing moves under it), so the hit lands 5 beats into the shot
  async climax(b){await shots.climaxAt(b,'climax',164);},
  async climaxAt(b,tag,THROW){const BD=[[0,2,32,'tall'],[-1,2,64],[1,2,64],[2,3,81,'glass'],[-1,0,32,'anchor'],[1,0,32,'anchor'],[0,3,32],[-2,3,16],[-3,1,8],[3,1,8]];
    const p=await L.open(b,'stage=arrival&looks=orbit',Object.assign({},VP3,{deviceScaleFactor:1080/308}));
    // capture-only CSS: no screen shake; the last-frame red edge (a pulsing glow on .stage) and the boss chip left out, as in every other lane
    // shot (canvas only); the stamp's box reaches up over the strip the HUD covers. html.v2ov: the game's HTML over the lane alone, on transparent
    // (no CSS transitions while it is on: the first toggle otherwise faded the page's own background out over 5 frames).
    await p.addStyleTag({content:`body.bdshake .stage{animation:none!important} .stage::after{display:none!important} #bossBand,#zoomBtn{visibility:hidden!important}
      html.v2ov .stage{overflow:visible!important} html.v2ov #bossDown{top:calc(-1 * var(--v2up,0px));padding-top:var(--v2up,0px)}
      html.v2ov #lane,html.v2ov .hud,html.v2ov #goal{visibility:hidden!important}
      html.v2ov,html.v2ov body,html.v2ov body *:not(#toast):not(#toast *):not(#bossDown):not(#bossDown *):not(#gameWon):not(#gameWon *):not(#laneInfo):not(#laneInfo *):not(.hud):not(.hud *):not(#goal):not(#goal *){background:transparent!important;transition:none!important}`});
    await p.evaluate(()=>{run.rs=909;T.cam='lane';});await L.bossGame(p,5,'early');
    const prior=733,w=[.04,.07,.1,.13,.17,.22,.27],fr=w.map(x=>Math.round(prior*x));fr[6]+=prior-fr.reduce((x,y)=>x+y,0);await L.frames(p,fr);await L.board(p,BD);
    const a=await L.pickAim(p,180,'!r.gut&&r.left>=1&&r.n>=5');console.log('aim',a&&a.ex,a&&a.v);
    // the stamp's box reaches up over the lane's strip under the HUD (lane top to stage top)
    const geo=await p.evaluate(()=>{const l=$('lane').getBoundingClientRect(),s=document.querySelector('.stage').getBoundingClientRect();document.body.style.setProperty('--v2up',(s.y-l.y)+'px');
      return{lane:{x:l.x,y:l.y,width:l.width,height:l.height},up:s.y-l.y};});console.log('lane css',JSON.stringify(geo));
    // settle 2 s first: the level's backdrop picture swaps in over its first frames (it flickered between two pictures for 16 frames)
    await p.evaluate(([ex,bend])=>{g.sx=180;g.ex=ex;g.bend=bend||0;g.bx=(180+ex)/2+g.bend/2;fixBend();},[a.ex,a.bend]);await L.steps(p,120);
    const d=dir(tag);fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});
    const snd0=await p.evaluate(()=>__snd.length);
    // the game's Last frame card, held 2.6 s instead of the game's 2.2 (fully up 2.1 s; the brief's floor for its four words is 2.2 s)
    await p.evaluate(()=>{g.lastWarned=false;lastFrameCard();g.toastT=2.6;});
    const out=[];let bdSeen=false,bdGone=0;
    for(let n=0;n<720;n++){
      if(n===THROW)await p.evaluate(()=>{if(!g.ready)throwBall();g.phase=.25;throwBall();});
      const f=path.join(d,'f'+String(n).padStart(4,'0'));
      const st=await L.grab(p,f,{hide:false});
      await p.evaluate(()=>document.documentElement.classList.add('v2ov'));
      await p.screenshot({path:path.join(d,'ov-'+String(n).padStart(4,'0')+'.png'),omitBackground:true,clip:geo.lane});
      const bd=await p.evaluate(()=>{document.documentElement.classList.remove('v2ov');return $('bossDown').classList.contains('on');});
      st.n=n;st.bd=bd;out.push(st);if(bd)bdSeen=true;if(bdSeen&&!bd&&++bdGone>3)break;
      await L.steps(p,1);}
    const snd=await p.evaluate(n=>__snd.slice(n),snd0);
    fs.writeFileSync(path.join(d,'meta.json'),JSON.stringify({tag,throwN:THROW,frames:out,snd,fps:60,lane:geo.lane}));
    console.log(tag,out.length,'frames',out.filter((x,i)=>!i||x.m!==out[i-1].m||x.bd!==out[i-1].bd).map(x=>x.n+':'+x.m+':'+x.tot+(x.bd?':BD':'')).join(' '),'| snd',snd.map(e=>e.k+'@'+e.t.toFixed(2)).join(' '),p.errors);
    await p.close();},

  // v1's four alleys and two of its bosses (marketing/trailer/v1/capture.js: the same boards, seeds and aims, the ball real), again from the
  // frozen snapshot with 2 s of settling before the pre-roll: v1's takes open on a backdrop picture still swapping in (about 30 frames), and
  // these shots open a beat before the hit, inside that. Every frame (60 fps), as v1.
  async alleys(b){const A=[
      ['beacon','beacon',4,[6,14,9,22],[[-1,0,16,'anchor'],[1,0,16,'anchor'],[0,1,4],[-2,1,2],[2,1,2],[-1,2,4],[1,2,8],[0,3,8],[3,3,16],[-3,0,1]]],
      ['computer','tank',7,[12,8,31,26,44],[[0,2,9,'lantern'],[-1,2,27],[1,2,27],[0,1,9],[-2,1,3],[2,3,16],[-1,0,2],[1,0,1],[3,0,2],[-3,1,4]]],
      ['lake','',10,[18,26,40,12,66,58],[[0,0,32,'anchor'],[-2,0,32,'anchor'],[2,2,16,'runner'],[-1,1,4],[1,1,4],[0,2,8],[-1,3,16],[1,3,16],[3,1,2],[-3,2,8]]],
      ['sinkhole','',13,[30,22,64,90,48,110],[[0,2,32,'tall'],[-1,2,64],[1,2,64],[0,1,8],[-2,1,4],[2,1,4],[-1,0,2],[1,0,2],[0,4,16],[3,2,16]]]];
    for(const [st,lk,gi,fr,bd] of A){const p=await L.open(b,'stage='+st+(lk?'&looks='+lk:''));await p.evaluate(gi=>{run.rs=gi*7+1;T.cam='lane';run.game=gi;startGame();$('intro').hidden=true;},gi);await L.steps(p,6);
      await L.frames(p,fr);await L.board(p,bd);console.log(st,await p.evaluate(()=>alleyOf(run.game)+' target '+run.target+' so far '+total()));
      const a=await L.pickAim(p,180,'r.n>=4&&r.left>=2&&!r.gut');await L.steps(p,120);await L.throwShot(p,dir('alleys'),st,180,a.ex,a.bend,{pre:60,tail:10});await p.close();}},
  async bosses(b){const B=[
      ['short','rec&looks=sunset',1,[8,12,20],[[-1,0,4],[1,0,4],[0,1,8],[-2,1,4],[2,1,2],[-1,2,8],[1,2,8],[0,3,16],[-3,3,8],[3,0,2]],'r.n>=2&&r.n<=4&&!r.downK.includes(3)&&!r.gut'],
      ['bolted','sinkhole',2,[16,30,22,41],[[-1,0,8],[1,0,8],[0,1,8],[-2,1,4],[2,1,4],[-1,2,16],[1,2,16],[0,3,16],[-3,0,2],[3,2,8]],'r.n>=2&&!r.gut']];
    for(const [k,qs,lv,fr,bd,keep] of B){const p=await L.open(b,'stage='+qs);await p.evaluate(()=>{run.rs=77;T.cam='lane';});await L.bossGame(p,lv,k);
      await L.frames(p,fr);await L.board(p,bd);
      const sx=await p.evaluate(()=>{const r=startRange();return Math.round((r[0]+r[1])/2);});
      const a=await L.pickAim(p,sx,keep);console.log(k,'aim',sx,a&&a.n,a&&a.v,'at',await p.evaluate(()=>alleyOf(run.game)+', game '+(run.game+1)+', '+BOSS.name));
      await L.steps(p,120);await L.throwShot(p,dir('bosses'),k,sx,a.ex,a.bend,{pre:60,tail:20});await p.close();}},

  async cover(b){const c=await L.openPage(b,'index.html','',VP3);await c.evaluate(()=>localStorage.clear());await c.reload({waitUntil:'load'});
    await c.evaluate(()=>document.fonts.ready);await L.steps(c,140);
    const info=await c.evaluate(()=>{const els=[...document.querySelectorAll('a,button')];const play=els.find(x=>/^\s*(Play|Continue)\s*$/.test(x.textContent));
      els.forEach(e=>{e.style.visibility='hidden';});const r=play.getBoundingClientRect();
      const all=[...document.querySelectorAll('body *')].filter(e=>e.children.length===0&&/bowling roguelike/i.test(e.textContent));const pe=all[0];const cs=pe?getComputedStyle(pe):null;
      return{play:[r.x,r.y,r.width,r.height],pitch:pe?{font:cs.font,color:cs.color,ls:cs.letterSpacing,shadow:cs.textShadow}:null};});
    console.log('cover',JSON.stringify(info));await L.steps(c,30);const d=dir('cover');
    await c.evaluate(([line,pl,pi])=>{const e=document.createElement('div');document.body.appendChild(e);
      Object.assign(e.style,{position:'fixed',left:'0',right:'0',top:(pl[1]+pl[3]/2)+'px',transform:'translateY(-50%)',textAlign:'center',zIndex:999,font:pi.font,color:pi.color,letterSpacing:pi.ls,textShadow:pi.shadow,textTransform:'none',fontSize:'22px'});e.textContent=line;},['Bowling, past 300.',info.play,info.pitch]);
    await L.steps(c,4);await c.screenshot({path:path.join(d,'past300.png')});console.log('cover errors',c.errors);await c.close();},
};
(async()=>{const b=await L.browser();
  for(const k of Object.keys(shots))if(!want.length||want.includes(k)){console.log('--',k);const t=Date.now();try{await shots[k](b);}catch(e){console.log('FAILED',k,e.stack);}console.log('  ',k,((Date.now()-t)/1000).toFixed(0)+' s');}
  await b.close();})();
