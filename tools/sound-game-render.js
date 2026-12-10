// Offline renders of the game's sounds (9 December): the game's own SND block (labs/advancing-ten-pin/index.html, makeSND) through an
// OfflineAudioContext in headless Chrome, with the game's picks and levels. Nobody can listen in the sandbox; this measures what can be measured:
// peak after the limiter (must stay under 1.0), the loudest 400 ms in dBFS RMS (a stand-in for loudness), the peak left after a steep 300 Hz
// highpass (what a phone speaker keeps), and length. Then the music against the effects: the band's RMS in each arrangement against a whole ball.
// usage: node tools/sound-game-render.js [--json <file>]
const path=require('path'),fs=require('fs'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const GAME='file://'+path.resolve(__dirname,'../labs/advancing-ten-pin/index.html');
const arg=k=>{const i=process.argv.indexOf(k);return i>0?process.argv[i+1]:null;};
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
function lib(){
  window.meas=function(x,sr){let peak=0,first=-1,last=-1;for(let i=0;i<x.length;i++){const a=Math.abs(x[i]);if(a>peak)peak=a;if(a>.003){if(first<0)first=i;last=i;}}
    const w=Math.round(sr*.4);let best=0,acc=0;for(let i=0;i<x.length;i++){acc+=x[i]*x[i];if(i>=w)acc-=x[i-w]*x[i-w];if(i>=w-1)best=Math.max(best,acc/w);}if(x.length<w)best=acc/Math.max(1,x.length);
    let hp=0;{const f=2*Math.PI*300/sr,al=Math.sin(f)/(2*.707),c=Math.cos(f),a0=1+al,b0=(1+c)/2/a0,b1=-(1+c)/a0,a1=-2*c/a0,a2=(1-al)/a0;let y=x;for(let p=0;p<2;p++){const o=new Float32Array(y.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<y.length;i++){const v=b0*y[i]+b1*x1+b0*x2-a1*y1-a2*y2;x2=x1;x1=y[i];y2=y1;y1=v;o[i]=v;}y=o;}for(const v of y)hp=Math.max(hp,Math.abs(v));}
    let rmsAll=0;for(const v of x)rmsAll+=v*v;
    return{peak:+peak.toFixed(3),db400:+(10*Math.log10(best+1e-12)).toFixed(1),dbAll:+(10*Math.log10(rmsAll/x.length+1e-12)).toFixed(1),above300:+hp.toFixed(3),len:+((last-first)/sr).toFixed(2)};};
  // src(s, t0) plays into a fresh SND on an OfflineAudioContext with the game's picks and volumes; opt.fx/opt.music: bus levels
  window.R=async function(src,secs,opt){opt=opt||{};const sr=44100,oc=new OfflineAudioContext(1,Math.ceil(sr*secs),sr),s=makeSND();s.init(oc);
    s.use(SND.pick?Object.assign({},SND.pick,{music:'hall'}):{});s.setVolume(Object.assign({},SND.vol,opt.vol||{}));Object.assign(s.trim,SND.trim);s.setFx(true);
    const f=eval(src);f(s,.05);const b=await oc.startRendering();return meas(b.getChannelData(0),sr);};}
const EFFECTS=[
  ['release','s=>s.release()',1],['roll (1.4 s)','s=>s.roll(1.4)',2],['impact','s=>s.impact(.85)',1],['gutter','s=>s.gutter()',1.2],['advance','s=>s.advance(6)',1],['advance, near the line','s=>s.advance(6,{near:true})',1],
  ['break through, cost 1','s=>s.breakThrough(1)',1.5],['break through, cost 32','s=>s.breakThrough(32)',2.5],['ball return','s=>s.ballReturn()',2],['power fires','s=>s.power()',.6],
  ['pin, value 1','s=>s.pin(1,{n:0})',1],['pin, value 4, 5th pin','s=>s.pin(4,{n:4})',1],['pin, value 32, 10th pin','s=>s.pin(32,{n:9})',2],
  ['ten pins, values 1, 40 ms apart','(s,t)=>{s.newBall();for(let k=0;k<10;k++)s.pin(1,{at:t+k*.04});}',2],['ten pins, values 32, 25 ms apart','(s,t)=>{s.newBall();for(let k=0;k<10;k++)s.pin(32,{at:t+k*.025});}',2.5],
  ['Points tick','s=>s.tick(3)',.5],['Points ticks, ten, 35 ms apart','(s,t)=>{for(let k=0;k<10;k++)s.tick(k,{at:t+k*.035});}',1],
  ['Mult bump','s=>s.mult(6)',.6],['Mult bump x2','s=>s.mult(6,{x2:true})',.7],['strike stab, +1 Mult','s=>s.strike(2,{deg:10})',2],['strike stab, +3 Mult','s=>s.strike(4,{deg:10})',2.5],
  ['slam, a quarter of the need','s=>s.slam({score:5,need:40})',1],['slam, half','s=>s.slam({score:20,need:40})',1.2],['slam, the need','s=>s.slam({score:45,need:40})',1.5],
  ['slam, twice','s=>s.slam({score:90,need:40})',2.3],['slam, five times','s=>s.slam({score:220,need:40})',2.5],['slam, negative','s=>s.slam({score:-6,need:40})',1],
  ['score bar','s=>s.bar()',.6],['score bar, down','s=>s.bar({down:true})',.7],['game won','s=>s.win({over:1.1})',2],['game won, 2x','s=>s.win({over:2.3})',2.5],
  ['boss appears','s=>s.bossAppear()',3],['boss beaten','s=>s.bossBeaten()',3],['run won','s=>s.runWon()',4.5],['run over','s=>s.runOver()',3],
  ['pick up','s=>s.pickUp()',.3],['purchase','s=>s.buy()',.8],['coin','s=>s.coin()',.7],['power placed','s=>s.place()',.6],['sell, $4','s=>s.sell({value:4})',.8],
  ["can't afford",'s=>s.deny()',.5],['level up to 2','s=>s.levelUp(2)',1.2],['level up to 3','s=>s.levelUp(3)',1.2],['reroll','s=>s.reroll()',.9],['undo','s=>s.undo()',.4],['button tap','s=>s.tap()',.3],
  ['claw moves (1 s)','s=>s.clawMove(1)',1.4],['claw grabs','s=>s.clawGrab()',.8],['shake','s=>s.clawShake()',1.2],['prize','s=>s.prize()',2.5]];
// a whole ball, as the game plays it: release and roll, ten pins (values 2) climbing, the card's ten ticks and two bumps, the slam (the need), the bar
const BALL=`(s,t)=>{s.newBall();s.release({at:t});const r=s.roll(1.2,{at:t});s.impact(.85,{at:t+1.2});for(let k=0;k<10;k++)s.pin(2,{at:t+1.2+k*.03});
  const c=t+2.4;for(let k=0;k<10;k++)s.tick(k,{at:c+.1+k*.035});s.strike(2,{at:c+.75,deg:10});s.mult(11,{at:c+1.09});s.slam({score:60,need:50,at:c+1.34});s.bar({at:c+1.76});}`;
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
  const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(GAME,{waitUntil:'load'});await p.evaluate(lib);
  const out={effects:[],music:{}};
  const pin=await p.evaluate(()=>R('s=>s.pin(1,{n:0})',1));
  console.log('name'.padEnd(34)+'peak  loudest400ms  vs pin1  above300  len');
  for(const [name,src,secs] of EFFECTS){const m=await p.evaluate((s,x)=>R(s,x),src,secs);out.effects.push(Object.assign({name},m));
    console.log(name.padEnd(34)+String(m.peak).padEnd(6)+(m.db400+' dB').padEnd(13)+((m.db400-pin.db400>=0?'+':'')+(m.db400-pin.db400).toFixed(1)).padEnd(9)+String(m.above300).padEnd(10)+m.len+' s');
    if(!(m.peak<1&&m.peak>.01&&m.above300>=.02))ok(false,`${name}: peak ${m.peak}, above 300 Hz ${m.above300}`);}
  ok(out.effects.every(e=>e.peak<1),'every effect peaks under 1.0 after the limiter (max '+Math.max(...out.effects.map(e=>e.peak))+')');
  ok(out.effects.every(e=>e.above300>=.02),'every effect keeps something above 300 Hz for a phone speaker (min '+Math.min(...out.effects.map(e=>e.above300))+')');
  const ball=await p.evaluate(s=>R(s,5),BALL);out.ball=ball;ok(ball.peak<1,`a whole ball (roll, ten pins, ten ticks, the strike, a bump, the slam, the bar): peak ${ball.peak}, loudest 400 ms ${ball.db400} dB`);
  const slams=out.effects.filter(e=>/^slam, (a quarter|half|the need|twice|five)/.test(e.name));
  ok(slams.every((e,i)=>!i||e.len>=slams[i-1].len-.01)&&Math.max(...slams.map(e=>e.db400))-Math.min(...slams.map(e=>e.db400))<4,'the slam grows in length, not level: '+slams.map(e=>e.len+'s/'+e.db400+'dB').join(', '));
  for(const mode of ['lane','shop','boss']){const m=await p.evaluate(async mode=>{const sr=44100,secs=2*12*4*60/92,oc=new OfflineAudioContext(1,Math.ceil(sr*secs),sr),s=makeSND();s.init(oc);s.setVolume(SND.vol);Object.assign(s.trim,SND.trim);s.band.render(.05,24,mode,0);
      const b=await oc.startRendering();return meas(b.getChannelData(0),sr);},mode);out.music[mode]=m;
    console.log(`music, ${mode} (two passes, 62 s): peak ${m.peak}, average ${m.dbAll} dB, loudest 400 ms ${m.db400} dB; under the whole ball's loudest 400 ms by ${(ball.db400-m.dbAll).toFixed(1)} dB on average`);}
  const gap=ball.db400-out.music.lane.dbAll;ok(gap>=10&&gap<=17,`the lane music sits ${gap.toFixed(1)} dB under a ball's loudest moment (research: 10-15 dB)`);
  // sound round 2: every level's song, on the lane and in a boss game (16 bars each)
  out.songs={};const songs=await p.evaluate(()=>SND.band.songs);
  for(const [stage,song] of Object.entries(songs))for(const mode of ['lane','boss']){const m=await p.evaluate(async (mode,song)=>{const L=SND.music.loops[song],sr=44100,secs=16*4*60/L.bpm+1,oc=new OfflineAudioContext(1,Math.ceil(sr*secs),sr),s=makeSND();s.init(oc);s.setVolume(SND.vol);Object.assign(s.trim,SND.trim);s.band.render(.05,16,mode,0,song);
      const b=await oc.startRendering();return meas(b.getChannelData(0),sr);},mode,song);out.songs[song+':'+mode]=m;
    const g2=ball.db400-m.dbAll;console.log(`song ${song} (${stage}), ${mode}: peak ${m.peak}, average ${m.dbAll} dB, under a ball by ${g2.toFixed(1)} dB, above 300 Hz ${m.above300}`);
    ok(m.peak<1&&(mode==='boss'?g2>=7&&g2<=17:g2>=10&&g2<=18),`${song} ${mode}: peak under 1 and ${g2.toFixed(1)} dB under a ball`);}
  ok(!errs.length,'no page errors '+errs.join(' | '));
  if(arg('--json'))fs.writeFileSync(arg('--json'),JSON.stringify(out,null,1));
  await b.close();console.log(fails?fails+' FAILED':'all ok');process.exit(fails?1:0);})();
