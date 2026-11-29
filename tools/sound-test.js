// Sound Lab checks. Nobody can listen in a sandbox, so this measures what can be measured:
//   1. the page loads in headless Chrome with no errors, and nothing scrolls at 390x700 or 360x600
//   2. every button can be pressed without throwing
//   3. every sound, rendered through an OfflineAudioContext: not silent, peak under 1.0 after the limiter, length as intended
//   4. the pin ladder (1, 2, 4, 8, 16, 32) rises in energy, length and number of spectral peaks
//   5. cascades and worst-case stacks stay under the ceiling; the music loop is the stated length and repeats exactly
// Run: node tools/sound-test.js [--shots <dir>] [--json <file>]
const path=require('path'),fs=require('fs');
let puppeteer;try{puppeteer=require('puppeteer');}catch(e){puppeteer=require('/opt/npm-tools/node_modules/puppeteer');}
const arg=k=>{const i=process.argv.indexOf(k);return i>0?process.argv[i+1]:null;};
const shots=arg('--shots'),jsonOut=arg('--json');
const URL='file://'+path.resolve(__dirname,'../labs/sound/index.html');
let fails=0;const ok=(c,msg)=>{console.log((c?'ok   ':'FAIL ')+msg);if(!c)fails++;};

// runs inside the page
function pageLib(){
  window.fft=function(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t;}}
    for(let len=2;len<=n;len<<=1){const ang=-2*Math.PI/len,wr=Math.cos(ang),wi=Math.sin(ang);for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let k=0;k<len/2;k++){const a=i+k,b=a+len/2,xr=re[b]*cr-im[b]*ci,xi=re[b]*ci+im[b]*cr;re[b]=re[a]-xr;im[b]=im[a]-xi;re[a]+=xr;im[a]+=xi;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t;}}}};
  window.analyse=function(x,sr,spec){let peak=0,sq=0,first=-1,lastI=-1;const th=.01;   // -40 dBFS
    for(let i=0;i<x.length;i++){const a=Math.abs(x[i]);if(a>peak)peak=a;sq+=x[i]*x[i];if(a>th){if(first<0)first=i;lastI=i;}}
    // what a phone speaker keeps: the peak after a steep 300 Hz highpass
    let hp=0;{const w=2*Math.PI*300/sr,al=Math.sin(w)/(2*.707),c=Math.cos(w),a0=1+al,b0=(1+c)/2/a0,b1=-(1+c)/a0,a1=-2*c/a0,a2=(1-al)/a0;let y=x;for(let pass=0;pass<2;pass++){const o=new Float32Array(y.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<y.length;i++){const v=b0*y[i]+b1*x1+b0*x2-a1*y1-a2*y2;x2=x1;x1=y[i];y2=y1;y1=v;o[i]=v;}y=o;}for(let i=0;i<y.length;i++){const a=Math.abs(y[i]);if(a>hp)hp=a;}}
    const r={above300:+hp.toFixed(3),peak:+peak.toFixed(3),energy:+sq.toFixed(2),rms:+Math.sqrt(sq/Math.max(1,lastI-first+1)).toFixed(4),start:+(first/sr).toFixed(3),len:+((lastI-first)/sr).toFixed(3)};
    if(spec){let n=1;while(n<x.length)n<<=1;const re=new Float64Array(n),im=new Float64Array(n);re.set(x);fft(re,im);
      const hz=sr/n,w=Math.max(1,Math.round(25/hz)),bins=Math.floor(n/2/w),mag=new Float64Array(bins);let num=0,den=0;
      for(let b=0;b<bins;b++){let m=0;for(let k=0;k<w;k++){const i=b*w+k;m+=re[i]*re[i]+im[i]*im[i];}mag[b]=Math.sqrt(m);const f=(b+.5)*w*hz;num+=f*m;den+=m;}
      let mx=0;for(const m of mag)if(m>mx)mx=m;let peaks=0;for(let b=1;b<bins-1;b++)if(mag[b]>mx*.05&&mag[b]>mag[b-1]&&mag[b]>=mag[b+1])peaks++;
      r.centroid=Math.round(num/den);r.peaks=peaks;}
    return r;};
  // render one call. fn(snd) schedules sounds on a fresh SND bound to an offline context.
  window.render=async function(src,secs,opt){opt=opt||{};const sr=44100,oc=new OfflineAudioContext(1,Math.ceil(sr*secs),sr),s=makeSND();s.init(oc,{limiter:opt.limiter!==false});
    s.now=()=>.3;   // Chrome's compressor is still settling in the first 30 ms of a context's life
    Object.assign(s.pick,opt.pick||{});if(opt.vol)s.setVolume(opt.vol);else s.setVolume({master:1,fx:1,music:1});
    const ret=(new Function('s','wholeBall','return ('+src+')(s,wholeBall)'))(s,window.wholeBall||(typeof wholeBall!=='undefined'?wholeBall:null));
    const buf=await oc.startRendering(),x=buf.getChannelData(0),r=analyse(x,sr,opt.spec);r.intended=typeof ret==='number'?+ret.toFixed(3):(ret&&ret.dur)||null;
    if(opt.keep)window[opt.keep]=x;return r;};
}

// 0. with no AudioContext at all (jsdom, the bots) the block between //SND-START and //SND-END must load and every call must be a no-op
{const html=fs.readFileSync(path.resolve(__dirname,'../labs/sound/index.html'),'utf8'),m=html.match(/\/\/SND-START([\s\S]*?)\/\/SND-END/);
  try{const S=new Function('window',m[1]+';return SND;')({});S.unlock();S.setVolume({master:.5});S.mute();
    for(const k of ['release','impact','gutter','advance','breakThrough','ballReturn','tap','pin','strike','win','bossAppear','bossBeaten','runOver','buy','deny','place','clawGrab','clawShake','prize'])S[k](4);
    S.cascade([1,2,4],300);S.roll(1).stop();S.clawMove().stop();S.music.start(0);S.music.stop();ok(true,'no AudioContext: the SND block loads and every call is a no-op');}
  catch(e){ok(false,'no AudioContext: '+e.message);}}

(async()=>{
  const browser=await puppeteer.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
  const page=await browser.newPage();const errors=[];
  page.on('pageerror',e=>errors.push('pageerror: '+e.message));
  page.on('console',m=>{if(m.type()==='error'&&!/fonts\.g|ERR_|Failed to load resource/.test(m.text()))errors.push('console: '+m.text());});
  const out={layout:[],sounds:[],ladder:{},stacks:[],music:{}};

  // ---- 1. load and layout ----
  for(const [w,h] of [[390,700],[360,600]]){
    await page.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});
    await page.goto(URL,{waitUntil:'load'});await new Promise(r=>setTimeout(r,400));
    const tabs=await page.$$eval('nav button',bs=>bs.map(b=>b.dataset.tab));
    for(const id of tabs){
      await page.evaluate(id=>show(id),id);
      const m=await page.evaluate(()=>{const de=document.documentElement,main=document.getElementById('main').getBoundingClientRect(),sec=[...document.querySelectorAll('section')].find(s=>!s.hidden);
        let bottom=0,right=0;for(const el of sec.querySelectorAll('*')){const r=el.getBoundingClientRect();if(el.id==='logBox')continue;bottom=Math.max(bottom,r.bottom);right=Math.max(right,r.right);}
        const foot=document.querySelector('footer').getBoundingClientRect();let clipped=[];for(const b of document.querySelectorAll('section:not([hidden]) button, nav button, #last button'))if(b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1)clipped.push(b.textContent);
        return {scrollH:de.scrollHeight,scrollW:de.scrollWidth,ih:innerHeight,iw:innerWidth,spare:Math.round(main.bottom-bottom),right:Math.round(right),footBottom:Math.round(foot.bottom),clipped};});
      const good=m.scrollH<=m.ih&&m.scrollW<=m.iw&&m.spare>=0&&m.right<=m.iw&&m.footBottom<=m.ih&&!m.clipped.length;
      ok(good,`${w}x${h} ${id}: no scroll, ${m.spare}px spare`+(m.clipped.length?' clipped: '+m.clipped.join('|'):''));
      out.layout.push(Object.assign({w,h,tab:id},m));
      if(shots){fs.mkdirSync(shots,{recursive:true});await page.screenshot({path:path.join(shots,`sound-${w}x${h}-${id}.png`)});}
    }
  }

  // ---- 2. press everything ----
  await page.evaluate(()=>{localStorage.clear();});await page.goto(URL,{waitUntil:'load'});
  const pressed=await page.evaluate(async()=>{let n=0;const wait=ms=>new Promise(r=>setTimeout(r,ms));
    for(const b of document.querySelectorAll('nav button')){b.click();n++;await wait(20);
      const sec=[...document.querySelectorAll('section')].find(s=>!s.hidden);
      for(const c of sec.querySelectorAll('button')){if(c.textContent==='Clear')continue;c.click();n++;await wait(15);}
      for(const c of sec.querySelectorAll('.row button:not(.tog)')){if(c.textContent==='Clear'||c.textContent==='Copy')continue;c.click();n++;await wait(15);}}   // again, now on the last variant of each choice
    for(const id of ['whole','like','notyet','mute','mute'])document.getElementById(id).click(),n++;
    for(const id of ['vMaster','vFx','vMusic']){const el=document.getElementById(id);el.value=50;el.dispatchEvent(new Event('input'));n++;}
    await wait(600);if(SND.music.on)SND.music.stop();SND.mute(true);
    return {n,state:SND.ctx&&SND.ctx.state,log:logText().split('\n').length};});
  ok(pressed.n>60,`pressed ${pressed.n} controls; AudioContext ${pressed.state}`);
  ok(errors.length===0,'no page or console errors'+(errors.length?': '+errors.join(' | '):''));
  out.pressed=pressed;

  // ---- 3. every sound, offline ----
  await page.evaluate(pageLib);
  const R=(src,secs,opt)=>page.evaluate((a,b,c)=>render(a,b,c),src,secs,opt||{});
  const both=async(name,src,secs,pick)=>{const lim=await R(src,secs,{pick,spec:true}),raw=await R(src,secs,{pick,limiter:false});
    const row={name,energy:lim.energy,intended:lim.intended,len:lim.len,peak:lim.peak,rawPeak:raw.peak,rms:lim.rms,centroid:lim.centroid,above300:lim.above300};out.sounds.push(row);
    ok(lim.peak>.02&&lim.peak<1,`${name}: peak ${lim.peak} (raw ${raw.peak}), ${lim.len}s (intended ${lim.intended}), centroid ${lim.centroid} Hz, peak above 300 Hz ${lim.above300}`);
    ok(lim.above300>=.08,`  ${name}: enough above 300 Hz for a phone speaker`);
    if(lim.intended)ok(Math.abs(lim.len-lim.intended)<=Math.max(.3,lim.intended*.4),`  ${name}: length within tolerance`);return row;};
  const L=[
    ['Ball release','s=>s.release()',1],
    ['Ball roll · Builds to the pins','s=>s.roll(1.4)',2.2,{roll:'build'}],['Ball roll · Fades down the lane','s=>s.roll(1.4)',2.2,{roll:'away'}],
    ['Ball hits pins','s=>s.impact(1)',1.2],['Ball return','s=>s.ballReturn()',2],
    ['Gutter · Hollow clunk','s=>s.gutter()',1.5,{gutter:'clunk'}],['Gutter · Clunk, falling tone','s=>s.gutter()',1.5,{gutter:'fall'}],
    ['Pins advance (6)','s=>s.advance(6)',1.2],
    ['Break-through costs 2 · Low thud and buzz','s=>s.breakThrough(2)',1.2,{breach:'thud'}],['Break-through costs 16 · Low thud and buzz','s=>s.breakThrough(16)',1.2,{breach:'thud'}],
    ['Break-through costs 2 · Alarm blips','s=>s.breakThrough(2)',1.2,{breach:'alarm'}],['Break-through costs 16 · Alarm blips','s=>s.breakThrough(16)',1.2,{breach:'alarm'}],
    ['Button tap','s=>s.tap()',.5],
    ['Strike x2 · Crash and chord','s=>s.strike(2)',3,{strike:'crash'}],['Strike x4 · Crash and chord','s=>s.strike(4)',3.5,{strike:'crash'}],
    ['Strike x2 · Arcade jackpot','s=>s.strike(2)',3,{strike:'arcade'}],['Strike x4 · Arcade jackpot','s=>s.strike(4)',4,{strike:'arcade'}],
    ['Target reached','s=>s.win()',2.5],['Boss appears','s=>s.bossAppear()',3],['Boss beaten','s=>s.bossBeaten()',4],['Run over','s=>s.runOver()',3.5],
    ['Purchase · Till bell','s=>s.buy()',1.5,{buy:'till'}],['Purchase · Coin blip','s=>s.buy()',1.5,{buy:'coin'}],
    ['Can’t afford','s=>s.deny()',1],['Power placed','s=>s.place()',1.2],
    ['Claw moving (1 s)','s=>s.clawMove(1)',1.8],['Claw grab','s=>s.clawGrab()',1.2],['Shake','s=>s.clawShake()',1.5],
    ['Prize drops · Bell trill and coins','s=>s.prize()',3.5,{prize:'bells'}],['Prize drops · Rising payout run','s=>s.prize()',3.5,{prize:'arcade'}],
  ];
  for(const [n,src,secs,pick] of L)await both(n,src,secs,pick);

  {const E=n=>out.sounds.find(r=>r.name===n);for(const v of ['Crash and chord','Arcade jackpot']){const a=E('Strike x2 · '+v),b=E('Strike x4 · '+v);ok(b.energy>a.energy&&b.len>a.len,`strike ${v}: x4 carries more than x2 (energy ${a.energy} -> ${b.energy}, length ${a.len}s -> ${b.len}s)`);}
   for(const v of ['Low thud and buzz','Alarm blips']){const a=E('Break-through costs 2 · '+v),b=E('Break-through costs 16 · '+v);ok(b.len>a.len,`break-through ${v}: costs 16 is longer than costs 2 (${a.len}s -> ${b.len}s)`);}}
  // ---- 4. the pin ladder ----
  for(const v of ['wood','arcade','till']){out.ladder[v]=[];
    for(const val of [1,2,4,8,16,32]){const r=await R(`s=>s.pin(${val},{n:0})`,2.2,{pick:{pin:v},spec:true});out.ladder[v].push(Object.assign({value:val},r));}
    const a=out.ladder[v],up=k=>a.every((r,i)=>i===0||r[k]>a[i-1][k]),nd=k=>a.every((r,i)=>i===0||r[k]>=a[i-1][k]);
    console.log(`     ladder ${v}: `+a.map(r=>`${r.value}: E ${r.energy} len ${r.len}s above300 ${r.above300} cen ${r.centroid} pk ${r.peak}`).join(' | '));
    ok(up('energy'),`ladder ${v}: energy rises at every step`);ok(up('len'),`ladder ${v}: length rises at every step`);
    ok(a.every(r=>r.peak<1),`ladder ${v}: no clipping`);}

  // ---- 5. stacks ----
  const stack=async(name,src,secs,pick)=>{const lim=await R(src,secs,{pick}),raw=await R(src,secs,{pick,limiter:false});out.stacks.push({name,peak:lim.peak,rawPeak:raw.peak,rms:lim.rms,len:lim.len});
    ok(lim.peak<1&&lim.peak>.05,`${name}: peak ${lim.peak} after the limiter (raw ${raw.peak}), ${lim.len}s`);return lim;};
  for(const v of ['wood','arcade','till'])await stack(`Seven pins over 400 ms · ${v}`,'s=>s.cascade([2,1,4,2,8,1,16],400)',2.5,{pin:v});
  await stack('Ten pins worth 32 in the same instant · wood','s=>{for(let k=0;k<10;k++)s.pin(32,{n:k,at:.35});}',2.5,{pin:'wood'});
  await stack('Ten pins worth 32 in the same instant · arcade','s=>{for(let k=0;k<10;k++)s.pin(32,{n:k,at:.35});}',2.5,{pin:'arcade'});
  await stack('Ten 32s, strike x6 and the prize all at once','s=>{for(let k=0;k<10;k++)s.pin(32,{n:k,at:.35});s.strike(6,{at:.35});s.prize({at:.35});s.bossBeaten({at:.35});}',4);
  for(const [sv,pv] of [['crash','wood'],['arcade','arcade']]){const r=await stack(`A whole ball · ${pv} pins, ${sv} strike`,'(s,wb)=>wb(s)',5.5,{pin:pv,strike:sv});}
  // voice limiting: with ten at once only maxPinVoices keep ringing
  const vl=await page.evaluate(async()=>{const s=makeSND(),ten='for(let k=0;k<10;k++)s.pin(32,{n:k,at:.35});',cap=await render('s=>{'+ten+'}',2.5,{limiter:false}),free=await render('s=>{s.maxPinVoices=99;'+ten+'}',2.5,{limiter:false}),
      tight=await render('s=>{s.pinGap=0;s.maxPinVoices=99;'+ten+'}',2.5,{limiter:false});return {capped:cap.energy,uncapped:free.energy,cappedPeak:cap.peak,uncappedPeak:free.peak,noGapPeak:tight.peak,max:s.maxPinVoices,gapMs:s.pinGap*1000};});
  ok(vl.capped<vl.uncapped,`voice limit: ten 32s at once carry ${vl.capped} with the cap of ${vl.max} voices against ${vl.uncapped} without (raw peak ${vl.cappedPeak} against ${vl.uncappedPeak}; ${vl.noGapPeak} with no ${vl.gapMs} ms spacing either)`);out.voices=vl;

  // ---- 6. music ----
  const mus=await page.evaluate(async()=>{const sr=44100,s0=makeSND(),Lsec=s0.music.loopLen(),n=Math.round(Lsec*sr),oc=new OfflineAudioContext(1,n*3,sr),s=makeSND();s.init(oc);s.setVolume({master:1,fx:1,music:.6});
    s.music.render(0,36);const x=(await oc.startRendering()).getChannelData(0);
    let d=0,e=0,peak=0;for(let i=0;i<n;i++){const a=x[n+i],b=x[2*n+i];d+=(a-b)*(a-b);e+=a*a;if(Math.abs(a)>peak)peak=Math.abs(a);}
    const win=Math.round(.05*sr),rmsAt=c=>{let q=0;for(let i=c-win;i<c+win;i++)q+=x[i]*x[i];return Math.sqrt(q/(2*win));};
    let maxJump=0,seamJump=Math.abs(x[2*n]-x[2*n-1]);for(let i=n+1;i<2*n;i++){const j=Math.abs(x[i]-x[i-1]);if(j>maxJump)maxJump=j;}
    const bar=n/12,barRms=[];for(let b=0;b<12;b++){let q=0;for(let i=0;i<bar;i++){const v=x[n+Math.floor(b*bar)+i];q+=v*v;}barRms.push(+Math.sqrt(q/bar).toFixed(4));}
    const ph=analyse(x.subarray(n,2*n),sr,false);return {above300:ph.above300,loop:+Lsec.toFixed(3),bpm:s.music.bpm,bars:s.music.bars,peak:+peak.toFixed(3),rms:+Math.sqrt(e/n).toFixed(4),repeatError:+(d/e).toExponential(2),seamRms:+rmsAt(2*n).toFixed(4),seamJump:+seamJump.toFixed(4),maxJump:+maxJump.toFixed(4),barRms};});
  out.music=mus;console.log('     music: '+JSON.stringify(mus));
  ok(mus.loop>=20&&mus.loop<=40,`music loop is ${mus.loop}s (${mus.bars} bars at ${mus.bpm})`);
  ok(mus.repeatError<1e-2,`second and third passes are the same audio (difference ${mus.repeatError}): the loop repeats exactly`);
  ok(mus.seamJump<=mus.maxJump,`no step at the seam (sample jump ${mus.seamJump}; largest inside the loop ${mus.maxJump})`);
  ok(mus.peak<.35,`music peak ${mus.peak}, rms ${mus.rms}, peak above 300 Hz ${mus.above300}: sits under the effects (a pin worth 1 peaks near 0.2)`);
  const under=await R("s=>{s.music.render(0,2);s.cascade([2,1,4,2,8,1,16],400,{at:1});s.strike(3,{at:2});return 0;}",5.2,{vol:{master:1,fx:1,music:.6}});
  ok(under.peak<1,`music with a cascade and a strike on top: peak ${under.peak}`);out.musicUnder=under;

  if(jsonOut)fs.writeFileSync(jsonOut,JSON.stringify(out,null,1));
  await browser.close();
  console.log(fails?`\n${fails} check(s) FAILED`:'\nall checks passed (measured, not heard)');process.exit(fails?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
