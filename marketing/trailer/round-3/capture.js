// Trailer round 3 (18 December): the new footage the round-3 storyboards need, through the v1 harness (../v1/lib.js: virtual clock, the game
// driven from outside; labs/grown-pins/index.html is never edited). Stills only this round, so a throw is grabbed every 2nd frame (30 fps), not 60.
// usage: SNAP=/tmp/tl-snap-r3 RAW=/tmp/trailer-r3 node marketing/trailer/round-3/capture.js [shot ...]
//   SNAP: `git archive HEAD` of the repo (the game frozen while another agent works on it). Everything else (climb at Queen Street Alley, the
//   alleys, bosses, Runaway, Fuse, the climax) is v1's raw footage in /tmp/trailer-v1, reused by stills.py.
// Shots:
//   aim    the v1 climb replayed ball by ball (same seed, same aims) with the aim line set before each throw, so the pre-roll shows the
//          dotted line where the ball will go (v1 set the aim only at the release). Checks its scores against v1's (4, 7, 9, 21, 11, 147).
//   aimrec the same game played at a rec alley (the lounge look), whose own song is hall
//   place  the Pro shop at the game's own scale (360x640 at device scale 3 = 1080x1920): the counter, then a Lantern tapped and a pin of the
//          rack tapped, so the game shows the Lantern standing in that spot with Place.
//   intro  the game's own boss card (showIntro) for The Gators and The Roosters at device scale 3.
//   claw   the prize machine, whole screen at device scale 3, every 3rd frame.
//   cover  the cover at device scale 3 with Play and the small links hidden, and the end-card lines set in the cover's pitch style.
const fs=require('fs'),path=require('path');
process.env.SNAP=process.env.SNAP||'/tmp/tl-snap-r3';process.env.RAW=process.env.RAW||'/tmp/trailer-r3';
const L=require('../v1/lib.js');
const RAW=L.RAW;fs.mkdirSync(RAW,{recursive:true});
const want=process.argv.slice(2);
const dir=t=>{const d=path.join(RAW,t);fs.mkdirSync(d,{recursive:true});return d;};
const VP3={width:360,height:640,deviceScaleFactor:3,isMobile:true,hasTouch:true};
const near='r.downK.reduce((a,k)=>a+k,0)*10-r.n';

// a throw grabbed every `every` frames; the aim is set first so the pre-roll shows it
async function throwLite(p,d0,tag,sx,ex,bend,o){o=o||{};const every=o.every||2,d=path.join(d0,tag);fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});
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
  async aim(b,qs,tag){qs=qs||'stage=night&looks=rain';tag=tag||'aim';const p=await L.open(b,qs);console.log('alley',await p.evaluate(()=>alleyOf(3)));
    await p.evaluate(()=>{run.rs=4242;T.cam='lane';run.rack[7]=newItem('anchor');run.rack[8]=newItem('anchor');run.game=3;startGame();$('intro').hidden=true;goalBar(total());board();run.rack[6].tag=1;});await L.steps(p,24);
    const tots=[];
    for(let fr=1;fr<=6;fr++){
      const keep=fr===1?'r.n>=3&&r.n<=5&&!r.gut&&!r.downT.includes("anchor")&&!r.downTag':fr<6?'r.n>=1&&r.n<=3&&!r.gut&&!r.downT.includes("anchor")&&!r.downTag':'!r.gut&&r.left>=1&&r.downT.filter(t=>t==="anchor").length===2';
      const a=await L.pickAim(p,180,keep,fr<6?near:'r.v');if(!a)break;
      const o=await throwLite(p,dir(tag),'f'+fr,180,a.ex,a.bend,fr===6?{n:420,keepGoing:true,pre:60,every:3}:{pre:60,every:fr===5?2:6,tail:20});
      tots.push(o[o.length-1].tot);}
    console.log('climb totals',tots.join(' '),'(v1: 4 7 9 21 11 147)');await p.close();},

  // the same game at a rec alley (Harbord's lounge look), whose song in the game is hall, the trailer's spine
  async aimrec(b){return shots.aim(b,'stage=rec&looks=lounge','aimrec');},
  async place(b){const p=await L.open(b,'stage=computer&looks=tank',VP3);
    await p.evaluate(()=>{run.game=4;run.cash=17;const kinds=['anchor','glass','lantern','tall','duckpin'];run.pinOffers=kinds.map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));run.powOffers=[];
      run.gearOffer={kind:'gear',t:'deepnet',name:GEAR.deepnet.name,text:GEAR.deepnet.text,cost:GEAR.deepnet.cost,bought:false};composeOffers();showShop();});
    await L.steps(p,110);const d=dir('place');await p.screenshot({path:path.join(d,'counter.png')});
    const at=async sel=>p.evaluate(sel=>{const e=document.querySelector(sel);if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2];},sel);
    const pc=await at('#shop .pc[data-k="pin"][data-i="2"]');console.log('lantern at',pc);
    if(pc){await p.touchscreen.tap(pc[0],pc[1]);await L.steps(p,40);await p.screenshot({path:path.join(d,'picked.png')});
      const spot=await p.evaluate(()=>{const e=document.querySelector(`#shop .pc[data-k="rack"][data-i="4"]`);if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height*.6];});console.log('rack spot',spot);
      if(spot){await p.touchscreen.tap(spot[0],spot[1]);await L.steps(p,40);await p.screenshot({path:path.join(d,'place.png')});}}
    console.log('place errors',p.errors);await p.close();},

  async intro(b){for(const [k,qs,lv] of [['short','rec&looks=sunset',1],['early','arrival&looks=orbit',5],['sweep','palm&looks=palm',3]]){
      const p=await L.open(b,'stage='+qs,VP3);await p.evaluate(()=>{run.rs=77;T.cam='lane';});
      await p.evaluate(([L0,k])=>{run.bosses[L0]=k;run.game=L0*3+2;startGame();},[lv,k]);await L.steps(p,120);
      const vis=await p.evaluate(()=>!$('intro').hidden);if(!vis)await p.evaluate(()=>showIntro());await L.steps(p,90);
      await p.screenshot({path:path.join(dir('intro'),k+'.png')});console.log('intro',k,await p.evaluate(()=>$('introName').textContent+' | '+$('introRule').textContent),p.errors);await p.close();}},

  async claw(b){const p=await L.open(b,'stage=night&looks=rain',VP3);
    await p.evaluate(()=>{run.rs=31;['intro','win','shop','over'].forEach(id=>{const e=$(id);if(e)e.hidden=true;});run.claw={prizes:rollPrizes(),shook:false,took:null,placed:false,done:false};showClaw();});
    for(let i=0;i<60&&!(await p.evaluate(()=>CL&&CL.mode==='idle'));i++)await L.steps(p,6);
    await p.evaluate(()=>{CL.sel=1;clawUI();$('clawGo').click();});
    const d=dir('claw');const out=[];for(let i=0;i<330;i++){if(i%3===0){await p.screenshot({path:path.join(d,'f'+String(i).padStart(4,'0')+'.png'),type:'png'});out.push({i,m:await p.evaluate(()=>CL&&CL.mode+':'+(CL.phase||''))});}await L.steps(p,1);}
    fs.writeFileSync(path.join(d,'meta.json'),JSON.stringify(out));console.log('claw',out.filter((x,j)=>!j||x.m!==out[j-1].m).map(x=>x.i+':'+x.m).join(' '),p.errors);await p.close();},

  // the climax ball (v1's: Tower Lanes, game 18, The Roosters, frame 8 of 8, 733 of 990, need 257) thrown again in the snapshot, then the game
  // left to run on, screenshot every half second at device scale 3: the game's own screens after the last ball (the win, League champions)
  async after(b){const BD=[[0,2,32,'tall'],[-1,2,64],[1,2,64],[2,3,81,'glass'],[-1,0,32,'anchor'],[1,0,32,'anchor'],[0,3,32],[-2,3,16],[-3,1,8],[3,1,8]];
    const p=await L.open(b,'stage=arrival&looks=orbit',VP3);await p.evaluate(()=>{run.rs=909;T.cam='lane';});await L.bossGame(p,5,'early');
    const prior=733,w=[.04,.07,.1,.13,.17,.22,.27],fr=w.map(x=>Math.round(prior*x));fr[6]+=prior-fr.reduce((x,y)=>x+y,0);await L.frames(p,fr);await L.board(p,BD);
    const a=await L.pickAim(p,180,'!r.gut&&r.left>=1&&r.n>=5');console.log('aim',a&&a.ex,a&&a.v);
    await p.evaluate(([ex,bend])=>{g.sx=180;g.ex=ex;g.bend=bend||0;g.bx=(180+ex)/2+g.bend/2;fixBend();if(!g.ready)throwBall();g.phase=.25;throwBall();},[a.ex,a.bend]);
    const d=dir('after');for(let i=0;i<40;i++){await L.steps(p,30);await p.screenshot({path:path.join(d,'t'+String(i).padStart(2,'0')+'.png')});}
    console.log('after: total',await p.evaluate(()=>$('tot').textContent),'sheets',await p.evaluate(()=>['win','over','champ','claw','shop'].filter(id=>!$(id).hidden).join(',')),p.errors);await p.close();},
  // the same ball, for the home framing, with the game's own HTML over the lane (the ball's score card "321", then the boss-beaten stamp: crest,
  // Early close, The Roosters, BEATEN). The page is opened at the device scale that makes the lane exactly 1080 px wide (its 308 css px x 3.5065),
  // so the browser draws the 180 px canvas at x6, nearest-neighbour, and the lane's rectangle can be laid straight into the 1080x1920 frame.
  // Every 15 frames from the release: <n>-lane.png (that rectangle as the page shows it) and the readout (lib grab).
  async beaten(b){const BD=[[0,2,32,'tall'],[-1,2,64],[1,2,64],[2,3,81,'glass'],[-1,0,32,'anchor'],[1,0,32,'anchor'],[0,3,32],[-2,3,16],[-3,1,8],[3,1,8]];
    const p=await L.open(b,'stage=arrival&looks=orbit',Object.assign({},VP3,{deviceScaleFactor:1080/308}));await p.evaluate(()=>{run.rs=909;T.cam='lane';});await L.bossGame(p,5,'early');
    const prior=733,w=[.04,.07,.1,.13,.17,.22,.27],fr=w.map(x=>Math.round(prior*x));fr[6]+=prior-fr.reduce((x,y)=>x+y,0);await L.frames(p,fr);await L.board(p,BD);
    const a=await L.pickAim(p,180,'!r.gut&&r.left>=1&&r.n>=5');
    await p.evaluate(([ex,bend])=>{g.sx=180;g.ex=ex;g.bend=bend||0;g.bx=(180+ex)/2+g.bend/2;fixBend();if(!g.ready)throwBall();g.phase=.25;throwBall();},[a.ex,a.bend]);
    const d=dir('beaten');fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});const out=[];
    for(let i=0;i<32;i++){await L.steps(p,15);const f=path.join(d,'s'+String(i).padStart(2,'0'));const st=await L.grab(p,f,{hide:false});
      const r=await p.evaluate(()=>{const c=$('lane').getBoundingClientRect();return{x:c.x,y:c.y,width:c.width,height:c.height};});
      await p.screenshot({path:f+'-lane.png',clip:r});
      out.push(Object.assign(st,{i,lane:r,bd:await p.evaluate(()=>$('bossDown').classList.contains('on'))}));}
    fs.writeFileSync(path.join(d,'meta.json'),JSON.stringify(out));console.log('beaten',out.map(x=>x.i+':'+x.m+':'+x.tot+(x.bd?':BD':'')).join(' '),'lane css',JSON.stringify(out[0].lane));await p.close();},
  async cover(b){const c=await L.openPage(b,'index.html','',VP3);await c.evaluate(()=>localStorage.clear());await c.reload({waitUntil:'load'});
    await c.evaluate(()=>document.fonts.ready);await L.steps(c,140);
    const info=await c.evaluate(()=>{const els=[...document.querySelectorAll('a,button')];const play=els.find(x=>/^\s*(Play|Continue)\s*$/.test(x.textContent));
      els.forEach(e=>{e.style.visibility='hidden';});
      const r=play.getBoundingClientRect();
      // the cover's pitch line ("A bowling roguelike"): its style, for the end-card line
      const all=[...document.querySelectorAll('body *')].filter(e=>e.children.length===0&&/bowling roguelike/i.test(e.textContent));const pe=all[0];const cs=pe?getComputedStyle(pe):null;
      return{play:[r.x,r.y,r.width,r.height],pitch:pe?{font:cs.font,color:cs.color,ls:cs.letterSpacing,tt:cs.textTransform,shadow:cs.textShadow,text:pe.textContent}:null};});
    console.log('cover',JSON.stringify(info));await L.steps(c,30);
    const d=dir('cover');await c.screenshot({path:path.join(d,'none.png')});
    for(const [tag,line] of [['free','Free. Plays in your browser.'],['past300','Bowling, past 300.']]){
      await c.evaluate(([line,pl,pi])=>{let e=document.getElementById('r3line');if(!e){e=document.createElement('div');e.id='r3line';document.body.appendChild(e);}
        Object.assign(e.style,{position:'fixed',left:'0',right:'0',top:(pl[1]+pl[3]/2)+'px',transform:'translateY(-50%)',textAlign:'center',zIndex:999,font:pi.font,color:pi.color,letterSpacing:pi.ls,textShadow:pi.shadow,textTransform:'none',fontSize:'20px'});e.textContent=line;},[line,info.play,info.pitch]);
      await L.steps(c,4);await c.screenshot({path:path.join(d,tag+'.png')});}
    console.log('cover errors',c.errors);await c.close();},
};
(async()=>{const b=await L.browser();
  for(const k of Object.keys(shots))if(!want.length||want.includes(k)){console.log('--',k);const t=Date.now();try{await shots[k](b);}catch(e){console.log('FAILED',k,e.stack);}console.log('  ',k,((Date.now()-t)/1000).toFixed(0)+' s');}
  await b.close();})();
