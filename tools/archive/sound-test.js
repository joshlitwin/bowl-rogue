var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Sound Lab checks. Nobody can listen in a sandbox, so this measures what can be measured:
//   0. with no AudioContext the SND block loads and every candidate of every event is a no-op; SND.use() maps picks to variants
//   1. the page loads in headless Chrome with no errors; no screen scrolls or clips at 390x700 or 360x600 (every event's picker screen,
//      the reasons panel, the three overview pages, music, log)
//   2. every control on every screen can be pressed without throwing; picks survive a reload; the Copy text is what we expect
//   3. every candidate of every event, rendered through an OfflineAudioContext: not silent, peak under 1.0 after the limiter,
//      length as intended, enough above 300 Hz for a phone speaker
//   4. the candidates of one event are measurably different from each other (see DIFF below)
//   5. every ladder (pin by value, strike by multiplier, break-through by cost) rises in energy and length at every step
//   6. cascades, worst-case stacks and the two "with my picks" sequences stay under the ceiling
//   7. the three music loops are the stated length, repeat exactly, have no step at the join and sit under the effects
// Run: node tools/sound-test.js [--shots <dir>] [--json <file>]     env FONTS: local @fontsource files (default /tmp/gamefonts/node_modules/@fontsource)
const path=require('path'),fs=require('fs');
let puppeteer;try{puppeteer=require('puppeteer');}catch(e){puppeteer=require('/opt/npm-tools/node_modules/puppeteer');}
const arg=k=>{const i=process.argv.indexOf(k);return i>0?process.argv[i+1]:null;};
const shots=arg('--shots'),jsonOut=arg('--json');
const FILE=path.resolve(__dirname,'../labs/archive/sound/index.html'),URL='file://'+FILE;
let fails=0;const ok=(c,msg)=>{console.log((c?'ok   ':'FAIL ')+msg);if(!c)fails++;};
// Two candidates of one event count as different when any one of these holds:
//   spectrum: the two spectra, each summed into 30 bands a third of an octave wide and scaled to add up to 1, differ by 0.30 or more (half the sum of the absolute differences: 0 the same, 1 no overlap)
//   envelope: the same measure on the two loudness curves in 10 ms steps, 0.35 or more
//   length:   one is 1.3 times the length of the other, or more
const DIFF={spectrum:.30,envelope:.35,length:1.3};
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}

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
      const hz=sr/n;let num=0,den=0;const bands=new Array(30).fill(0);      // 30 third-octave bands from 40 Hz to 20 kHz
      for(let i=1;i<n/2;i++){const f=i*hz,m=re[i]*re[i]+im[i]*im[i];num+=f*m;den+=m;const b=Math.floor(3*Math.log2(f/40));if(b>=0&&b<30)bands[b]+=m;}
      const bs=bands.reduce((a,b)=>a+b,0)||1;r.centroid=Math.round(num/den);r.bands=bands.map(b=>b/bs);
      // loudness curve: energy in 10 ms steps from the first audible sample, scaled to add up to 1
      const hop=Math.round(sr*.01),e=[];let es=0;for(let i=Math.max(0,first);i<=lastI;i+=hop){let q=0;for(let k=i;k<Math.min(x.length,i+hop);k++)q+=x[k]*x[k];e.push(q);es+=q;}r.envl=e.map(v=>v/(es||1));}
    return r;};
  window.tv=function(a,b){let d=0;for(let i=0;i<Math.max(a.length,b.length);i++)d+=Math.abs((a[i]||0)-(b[i]||0));return d/2;};
  // render one call. src is the text of a function (s)=>..., run on a fresh SND bound to an offline context.
  window.render=async function(src,secs,opt){opt=opt||{};const sr=44100,oc=new OfflineAudioContext(1,Math.ceil(sr*secs),sr),s=makeSND();s.init(oc,{limiter:opt.limiter!==false});
    s.now=()=>.3;   // Chrome's compressor is still settling in the first 30 ms of a context's life
    if(opt.use)s.use(opt.use);s.setVolume(opt.vol||{master:1,fx:1,music:1});
    const ret=(new Function('s','return ('+src+')(s)'))(s);
    const buf=await oc.startRendering(),x=buf.getChannelData(0),r=analyse(x,sr,opt.spec);r.intended=typeof ret==='number'?+ret.toFixed(3):(ret&&ret.dur)||null;
    return r;};
  // how to play candidate v of event id once (arg: the family step), as source text for render()
  window.callSrc=function(id,v,arg){const a=arg!=null?arg:ARG[id];return a!=null?`s=>s.${id}(${a},{variant:'${v}'})`:`s=>s.${id}({variant:'${v}'})`;};
}

// ---- 0. with no AudioContext at all (jsdom, the bots) the block between //SND-START and //SND-END must load and every call must be a no-op ----
{const html=fs.readFileSync(FILE,'utf8'),m=html.match(/\/\/SND-START([\s\S]*?)\/\/SND-END/);
  try{const S=new Function('window',m[1]+';return SND;')({});S.unlock();S.setVolume({master:.5});S.mute();S.cut();let n=0;
    for(const k of Object.keys(S.variants))for(const v of S.variants[k].concat('off')){const r=k==='roll'||k==='clawMove'?S[k](1,{variant:v}):['impact','advance','breakThrough','pin','strike'].includes(k)?S[k](4,{variant:v}):S[k]({variant:v});
      if(k==='roll'||k==='clawMove')r.stop();else if(r!==0)throw new Error(k+' '+v+' returned '+r);n++;}
    S.cascade([1,2,4],300);S.music.start(0);S.music.stop();
    ok(true,`no AudioContext: the SND block loads and all ${n} calls (every candidate of ${Object.keys(S.variants).length} events, and 'off') are no-ops`);
    const d=Object.assign({},S.pick);S.use({pin:'till',gutter:'off',strike:'nonsense',climb:false,music:'cool'});
    ok(S.pick.pin==='till'&&S.pick.gutter==='off'&&S.pick.strike===d.strike&&S.pick.buy===d.buy&&S.pick.climb===false&&S.music.pick==='cool','SND.use: a named variant is set, "off" is kept, an unknown or missing one goes back to the default, climb and music are set');
    S.use({});ok(Object.keys(d).every(k=>S.pick[k]===d[k])&&S.music.pick==='hall','SND.use({}): everything back to the defaults');
    ok(Object.values(S.variants).every(v=>v.length>=3),'every event has at least three candidates');}
  catch(e){ok(false,'no AudioContext: '+e.message);}}

(async()=>{
  const browser=await puppeteer.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
  const page=await browser.newPage();const errors=[];const css=fontCss();if(!css)console.log('note: no local fonts at '+FONTS+': the layout is checked in fallback fonts');
  await page.setRequestInterception(true);
  page.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  page.on('pageerror',e=>errors.push('pageerror: '+e.message));
  page.on('console',m=>{if(m.type()==='error'&&!/fonts\.g|ERR_|Failed to load resource/.test(m.text()))errors.push('console: '+m.text());});
  const out={layout:[],events:[],diffs:[],ladders:{},stacks:[],music:{}};
  const open=async()=>{await page.goto(URL,{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,250));};

  // ---- 1. load and layout ----
  const measure=()=>page.evaluate(()=>{const de=document.documentElement,main=document.getElementById('main'),mr=main.getBoundingClientRect(),clipped=[];let bottom=0,right=0,small=99;
    for(const el of main.querySelectorAll('*')){if(el.closest('[hidden]'))continue;const r=el.getBoundingClientRect();if(!r.width)continue;bottom=Math.max(bottom,r.bottom);right=Math.max(right,r.right);}
    for(const b of document.querySelectorAll('button')){if(b.closest('[hidden]'))continue;const r=b.getBoundingClientRect();small=Math.min(small,Math.round(r.height));
      if(b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1)clipped.push(b.textContent);
      if(b.classList.contains('ov')){const [a,c]=[...b.children].map(s=>s.getBoundingClientRect());if(a.right>c.left-2)clipped.push('row: '+b.textContent);}}
    const lb=document.getElementById('logBox');if(lb&&lb.scrollHeight>lb.clientHeight+1)clipped.push('the summary does not fit the log box');
    const foot=document.querySelector('footer').getBoundingClientRect(),fonts=new Set();document.fonts.forEach(f=>{if(f.status==='loaded')fonts.add(f.family.replace(/["']/g,''));});
    return {scrollH:de.scrollHeight,scrollW:de.scrollWidth,ih:innerHeight,iw:innerWidth,spare:Math.round(mr.bottom-bottom),right:Math.round(right),footBottom:Math.round(foot.bottom),clipped,small,fonts:[...fonts].sort().join(', ')};});
  const SHOT={'pick release':'pick','pick pin':'pick-family','pick pin why':'reasons','all 2':'all-sounds','music':'music','music why':'music-reasons','log':'log'};
  for(const [w,h] of [[390,700],[360,600]]){
    await page.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});await open();
    // a full set of picks, so the overview rows and the log are at their longest
    await page.evaluate(()=>{EVENTS.forEach((e,i)=>{const ks=Object.keys(e.c),long=ks.slice().sort((a,b)=>e.c[b].length-e.c[a].length)[0];ST.picks[e.id]=i%7===3?{none:'not bowling'}:i%7===5?{off:1}:{c:long};});ST.music={c:'hall'};apply();});
    const screens=await page.evaluate(()=>EVENTS.map(e=>['pick '+e.id,{view:'pick',at:e.i}]).concat([['pick pin why',{view:'pick',at:EV.pin.i,why:'pin'}],['all 0',{view:'all',page:0}],['all 1',{view:'all',page:1}],['all 2',{view:'all',page:2}],['music',{view:'music'}],['music why',{view:'music',why:'music'}],['log',{view:'log'}]]));
    let worst=999,bad=0,smallest=99,fonts='';
    for(const [name,st] of screens){
      await page.evaluate(st=>{ST.view=st.view;if(st.at!=null)ST.at=st.at;if(st.page!=null)ST.page=st.page;why=st.why||null;paint();},st);
      const m=await measure();fonts=m.fonts;const good=m.scrollH<=m.ih&&m.scrollW<=m.iw&&m.spare>=0&&m.right<=m.iw&&m.footBottom<=m.ih&&!m.clipped.length;
      if(!good){bad++;ok(false,`${w}x${h} ${name}: spare ${m.spare}px, right ${m.right}, clipped: ${m.clipped.join(' | ')}`);}
      worst=Math.min(worst,m.spare);smallest=Math.min(smallest,m.small);out.layout.push(Object.assign({w,h,screen:name},m));
      if(shots&&SHOT[name]){fs.mkdirSync(shots,{recursive:true});await page.screenshot({path:path.join(shots,`sound-${w}x${h}-${SHOT[name]}.png`)});}
    }
    ok(!bad,`${w}x${h}: ${screens.length} screens, none scrolls or clips; least spare height ${worst}px; smallest button ${smallest}px high; fonts loaded: ${fonts||'none (fallback)'}`);
  }

  // ---- 2. press everything, reload, copy ----
  await page.evaluate(()=>{localStorage.clear();});await open();
  const pressed=await page.evaluate(async()=>{let n=0;const wait=ms=>new Promise(r=>setTimeout(r,ms)),main=document.getElementById('main'),tab=v=>document.querySelector(`nav [data-view="${v}"]`).click();
    const press=async sel=>{const k=main.querySelectorAll(sel).length;for(let i=0;i<k;i++){const b=main.querySelectorAll(sel)[i];if(b&&!b.disabled){b.click();n++;await wait(12);}}};
    tab('pick');n++;
    for(let i=0;i<EVENTS.length;i++){   // every candidate, every step, the context, both refusals with a reason, then Next
      await press('[data-c]');await press('[data-step]');await press('[data-ctx]');await press('[data-climb]');await press('[data-climb]');
      main.querySelector('[data-none]').click();n++;const w=main.querySelectorAll('#why button');w[i%w.length].click();n++;
      main.querySelector('[data-none]').click();main.querySelector('[data-why=""]').click();n+=2;       // open the reasons again and leave with no reason
      main.querySelector('[data-off]').click();n++;main.querySelector('[data-off]').click();n++;     // no sound, then cleared
      if(i%3!==1){const cs=main.querySelectorAll('[data-c]');cs[i%cs.length].click();n++;}            // leave two thirds chosen
      else if(i%2){main.querySelector('[data-off]').click();n++;}else{main.querySelector('[data-none]').click();n++;main.querySelector('[data-why="too cute"]').click();n++;}
      const nx=main.querySelector('[data-go="1"]');if(!nx.disabled){nx.click();n++;}await wait(10);}
    for(let i=0;i<3;i++){main.querySelector('[data-go="-1"]').click();n++;}
    tab('all');n++;for(let g=0;g<3;g++){main.querySelector(`[data-page="${g}"]`).click();n++;await press('[data-seq]');}
    const rows=main.querySelectorAll('[data-jump]').length;for(let i=0;i<rows;i++){tab('all');main.querySelectorAll('[data-jump]')[i].click();n+=2;}
    tab('music');n++;await press('[data-m]');await press('[data-part]');await press('[data-part]');await press('[data-seq]');
    main.querySelector('[data-none]').click();main.querySelector('[data-why="too plain"]').click();main.querySelector('[data-off]').click();main.querySelector('[data-stop]').click();n+=4;
    main.querySelector('[data-m="cool"]').click();main.querySelector('[data-part="drums"]').click();n+=2;await wait(300);const playing=SND.music.on&&SND.music.pick==='cool';
    tab('log');n++;
    for(const id of ['mute','mute'])document.getElementById(id).click(),n++;
    for(const id of ['vMaster','vFx','vMusic']){const el=document.getElementById(id);el.value=50;el.dispatchEvent(new Event('input'));n++;}
    paint();let copied=null;navigator.clipboard.writeText=s=>{copied=s;return Promise.resolve();};main.querySelector('[data-copy]').click();n++;await wait(50);
    SND.music.stop();SND.mute(true);
    return {n,playing,state:SND.ctx&&SND.ctx.state,copied,box:document.getElementById('logBox').textContent,pick:JSON.stringify(SND.pick),st:JSON.stringify({p:ST.picks,m:ST.music,c:ST.climb})};});
  ok(pressed.n>300,`pressed ${pressed.n} controls; AudioContext ${pressed.state}; the chosen loop was playing: ${pressed.playing}`);
  ok(errors.length===0,'no page or console errors'+(errors.length?': '+errors.join(' | '):''));
  // the Copy text: summary first, one line per event, then music, then SND.use, then the history
  {const L=(pressed.copied||'').split('\n'),names=await page.evaluate(()=>EVENTS.map(e=>e.name)),hi=L.findIndex(l=>l.startsWith('HISTORY'));
    ok(!!pressed.copied&&L[0].startsWith('Temperance Lanes sound picks'),'Copy puts text on the clipboard, starting with the summary');
    ok(names.every(nm=>L.slice(0,hi).filter(l=>l.startsWith(nm+': ')).length===1),`Copy: one line for each of the ${names.length} events, before the history`);
    ok(L.slice(0,hi).some(l=>l.startsWith('Early evening level: Sparse and cool (parts off: drums)'))&&L.slice(0,hi).some(l=>/^Levels: all 0\.50, effects 0\.50, music 0\.50$/.test(l)),'Copy: the music choice (with the part that is off) and the levels');
    const use=L.find(l=>l.startsWith('SND.use('));let u=null;try{u=JSON.parse(use.slice(8,-1));}catch(e){}
    ok(u&&u.music==='cool'&&Object.values(u).some(v=>v==='off')&&L.slice(0,hi).some(l=>l.includes('none of these (too cute)'))&&L.slice(0,hi).some(l=>l.endsWith(': no sound')),'Copy: "none of these" carries its reason, "no sound" is listed, and the SND.use(...) line parses');
    ok(hi>0&&L.length-hi-1>100&&/^\d\d:\d\d:\d\d /.test(L[hi+1]),`Copy: the tap-by-tap history follows (${L.length-hi-1} lines)`);
    out.copySample=L.slice(0,hi).join('\n');out.pressed={n:pressed.n};}
  // reload: the picks, the music choice and the position come back
  await open();
  const back=await page.evaluate(()=>({pick:JSON.stringify(SND.pick),st:JSON.stringify({p:ST.picks,m:ST.music,c:ST.climb}),view:ST.view,box:(document.getElementById('logBox')||{}).textContent,vol:SND.vol.master,parts:SND.music.parts.drums}));
  ok(back.st===pressed.st&&back.pick===pressed.pick,'after a reload the saved picks are the same and SND.use has applied them');
  ok(back.view==='log'&&back.vol===.5&&back.parts===false&&back.box===pressed.box,'after a reload the screen, the levels, the music part switches and the log are the same');
  const shown=await page.evaluate(()=>{const e=EVENTS.find(e=>ST.picks[e.id]&&ST.picks[e.id].c);ST.view='pick';ST.at=e.i;paint();const b=document.querySelector('.cand[aria-pressed="true"]');
    const o=EVENTS.find(e=>ST.picks[e.id]&&ST.picks[e.id].off);ST.at=o.i;paint();const off=document.querySelector('[data-off]').getAttribute('aria-pressed');
    const nn=EVENTS.find(e=>ST.picks[e.id]&&'none' in ST.picks[e.id]);ST.at=nn.i;paint();return {cand:b&&b.textContent===e.c[ST.picks[e.id].c],off,none:document.querySelector('[data-none]').textContent};});
  ok(shown.cand&&shown.off==='true'&&shown.none==='None of these: too cute','coming back to an event shows what was chosen: the candidate, "No sound here", or "None of these" with its reason');
  await page.evaluate(()=>{localStorage.clear();SND.mute(true);});

  // ---- 3. every candidate of every event, offline ----
  await page.evaluate(pageLib);
  const R=(src,secs,opt)=>page.evaluate((a,b,c)=>render(a,b,c),src,secs,opt||{});
  const events=await page.evaluate(()=>EVENTS.map(e=>({id:e.id,name:e.name,group:GROUPS[e.g],c:e.c,ctx:e.ctx,steps:e.fam?e.fam.steps:null,labels:e.fam?e.fam.steps.map(e.fam.label):null,def:SND.defaults[e.id],vars:SND.variants[e.id]})));
  ok(events.every(e=>JSON.stringify(Object.keys(e.c))===JSON.stringify(e.vars)),`the lab lists exactly the variants SND has, for all ${events.length} events (${events.reduce((a,e)=>a+e.vars.length,0)} candidates)`);
  const one=async(e,v,stepv)=>{const src=await page.evaluate((a,b,c)=>callSrc(a,b,c),e.id,v,stepv),lim=await R(src,5,{spec:true}),raw=await R(src,5,{limiter:false});
    const row={event:e.id,variant:v,name:e.c[v],step:stepv,intended:lim.intended,len:lim.len,peak:lim.peak,rawPeak:raw.peak,energy:lim.energy,centroid:lim.centroid,above300:lim.above300,bands:lim.bands,envl:lim.envl};
    const tag=`${e.name} · ${e.c[v]}${stepv!=null?' ('+stepv+')':''}`,tol=lim.intended?Math.max(.3,lim.intended*.4):9;
    // length: within 40% of the intended length (or 0.3 s if that is more); the room's echo may add up to 0.35 s more
    const good=lim.peak>.02&&lim.peak<1&&lim.above300>=.08&&(!lim.intended||(lim.len>=lim.intended-tol&&lim.len<=lim.intended+tol+.35));
    if(!good)ok(false,`${tag}: peak ${lim.peak} (raw ${raw.peak}), ${lim.len}s (intended ${lim.intended}), peak above 300 Hz ${lim.above300}`);
    row.good=good;return row;};
  for(const e of events){const rows=[];
    for(const v of e.vars)for(const st of (e.steps||[null]))rows.push(await one(e,v,st));
    out.events.push({id:e.id,name:e.name,group:e.group,rows});
    ok(rows.every(r=>r.good),`${e.name}: ${e.vars.length} candidates${e.steps?' x '+e.steps.length+' steps':''} audible, under the ceiling, the intended length, heard above 300 Hz  [`+e.vars.map(v=>{const r=rows.filter(r=>r.variant===v),m=r[Math.floor(r.length/2)];return `${e.c[v]}: ${m.len}s, ${m.centroid} Hz, peak ${m.peak}`;}).join(' | ')+']');
    // ---- 4. are the candidates different from each other? ----
    for(let a=0;a<e.vars.length;a++)for(let b=a+1;b<e.vars.length;b++){
      const per=[];for(const st of (e.steps||[null])){const A=rows.find(r=>r.variant===e.vars[a]&&r.step===st),B=rows.find(r=>r.variant===e.vars[b]&&r.step===st);
        const d=await page.evaluate((x,y,p,q)=>({spectrum:+tv(x,y).toFixed(2),envelope:+tv(p,q).toFixed(2)}),A.bands,B.bands,A.envl,B.envl);d.length=+(Math.max(A.len,B.len)/Math.max(.001,Math.min(A.len,B.len))).toFixed(2);d.centroid=+(Math.max(A.centroid,B.centroid)/Math.min(A.centroid,B.centroid)).toFixed(2);
        d.step=st;d.differs=d.spectrum>=DIFF.spectrum||d.envelope>=DIFF.envelope||d.length>=DIFF.length;per.push(d);}
      const n=per.filter(d=>d.differs).length,top=per[per.length-1],pair=`${e.c[e.vars[a]]} / ${e.c[e.vars[b]]}`;
      // a family must differ at its top step and at most of its steps (two ladders may share a first step: a pin worth 1 is a bare crack in two of them)
      const pass=e.steps?(top.differs&&n>per.length/2):per[0].differs;
      out.diffs.push({event:e.id,name:e.name,pair,per,pass});
      ok(pass,`  differ: ${pair}: `+(e.steps?`${n} of ${per.length} steps; top step `:'')+`spectrum ${top.spectrum}, envelope ${top.envelope}, length x${top.length}, centroid x${top.centroid}`);}
    // ---- 5. ladders ----
    if(e.steps)for(const v of e.vars){const a=rows.filter(r=>r.variant===v),up=k=>a.every((r,i)=>i===0||r[k]>a[i-1][k]);
      (out.ladders[e.id]=out.ladders[e.id]||{})[v]=a.map(r=>({step:r.step,energy:r.energy,len:r.len,peak:r.peak,above300:r.above300,centroid:r.centroid}));
      ok(up('energy')&&up('len'),`  ladder ${e.c[v]}: energy and length rise at every step  [`+a.map(r=>`${r.step}: E ${r.energy}, ${r.len}s`).join(' | ')+']');}
  }
  for(const ev of out.events)for(const r of ev.rows){delete r.bands;delete r.envl;}
  // 'off' is silence, and use() gives the same sound as naming the variant
  {const off=await R("s=>s.buy({variant:'off'})",1),a=await R("s=>s.buy()",1.5,{use:{buy:'coin'}}),b=await R("s=>s.buy({variant:'coin'})",1.5),c=await R("s=>s.buy()",1.5);
    ok(off.peak===0&&a.energy===b.energy&&a.energy!==c.energy,`SND.use in sound: 'off' renders silence; use({buy:'coin'}) renders the same audio as {variant:'coin'} (energy ${a.energy}) and not the default (${c.energy})`);}

  // ---- 6. stacks ----
  const stack=async(name,src,secs,use)=>{const lim=await R(src,secs,{use}),raw=await R(src,secs,{use,limiter:false});out.stacks.push({name,peak:lim.peak,rawPeak:raw.peak,rms:lim.rms,len:lim.len});
    ok(lim.peak<1&&lim.peak>.05,`${name}: peak ${lim.peak} after the limiter (raw ${raw.peak}), ${lim.len}s`);return lim;};
  const pinE=events.find(e=>e.id==='pin');
  for(const v of pinE.vars)await stack(`Seven pins over 400 ms · ${pinE.c[v]}`,'s=>s.cascade([2,1,4,2,8,1,16],400)',2.5,{pin:v});
  for(const v of pinE.vars)await stack(`Ten pins worth 32 in the same instant · ${pinE.c[v]}`,'s=>{for(let k=0;k<10;k++)s.pin(32,{n:k,at:.35});}',2.5,{pin:v});
  await stack('Ten 32s, strike x6, the prize and the boss fanfare all at once','s=>{for(let k=0;k<10;k++)s.pin(32,{n:k,at:.35});s.strike(6,{at:.35});s.prize({at:.35});s.bossBeaten({at:.35});}',4);
  // the two "with my picks" sequences: with the defaults, and with each event on its last candidate
  const lastSet={};events.forEach(e=>lastSet[e.id]=e.vars[e.vars.length-1]);const midSet={};events.forEach(e=>midSet[e.id]=e.vars[1]);
  for(const [nm,use] of [['the default set',{}],['the second candidate of every event',midSet],['the last candidate of every event',lastSet]]){
    await stack(`A whole ball with ${nm}`,'s=>SEQ.ball(s,.3)',8,use);await stack(`A whole shop and claw turn with ${nm}`,'s=>SEQ.shop(s,.3)',13,use);}
  for(const e of events){const r=await R(`s=>SEQ.${e.ctx[1]}(s,.3)`,7);if(!(r.peak<1&&r.peak>.02))ok(false,`context for ${e.name}: peak ${r.peak}`);}
  ok(true,`all ${events.length} context moments render (peaks checked under 1.0)`);
  // voice limiting: with ten at once only maxPinVoices keep ringing
  const vl=await page.evaluate(async()=>{const s=makeSND(),ten='for(let k=0;k<10;k++)s.pin(32,{n:k,at:.35});',cap=await render('s=>{'+ten+'}',2.5,{limiter:false}),free=await render('s=>{s.maxPinVoices=99;'+ten+'}',2.5,{limiter:false}),
      tight=await render('s=>{s.pinGap=0;s.maxPinVoices=99;'+ten+'}',2.5,{limiter:false});return {capped:cap.energy,uncapped:free.energy,cappedPeak:cap.peak,uncappedPeak:free.peak,noGapPeak:tight.peak,max:s.maxPinVoices,gapMs:s.pinGap*1000};});
  ok(vl.capped<vl.uncapped,`voice limit: ten 32s at once carry ${vl.capped} with the cap of ${vl.max} voices against ${vl.uncapped} without (raw peak ${vl.cappedPeak} against ${vl.uncappedPeak}; ${vl.noGapPeak} with no ${vl.gapMs} ms spacing either)`);out.voices=vl;

  // ---- 7. music: three loops ----
  const loops=await page.evaluate(()=>Object.keys(SND.music.loops).map(k=>({k,name:MUSIC[k]})));
  ok(loops.length===3&&loops.every(l=>l.name),'three music loops, each named in the lab');
  for(const {k,name} of loops){
    const mus=await page.evaluate(async k=>{const sr=44100,s0=makeSND(),L=s0.music.loops[k],Lsec=s0.music.loopLen(k),n=Math.round(Lsec*sr),oc=new OfflineAudioContext(1,n*3,sr),s=makeSND();s.init(oc);s.setVolume({master:1,fx:1,music:.6});
      s.music.render(0,L.bars*3,k);const x=(await oc.startRendering()).getChannelData(0);
      let d=0,e=0,peak=0;for(let i=0;i<n;i++){const a=x[n+i],b=x[2*n+i];d+=(a-b)*(a-b);e+=a*a;if(Math.abs(a)>peak)peak=Math.abs(a);}
      let maxJump=0,seamJump=Math.abs(x[2*n]-x[2*n-1]);for(let i=n+1;i<2*n;i++){const j=Math.abs(x[i]-x[i-1]);if(j>maxJump)maxJump=j;}
      const win=Math.round(.05*sr),rmsAt=c=>{let q=0;for(let i=c-win;i<c+win;i++)q+=x[i]*x[i];return Math.sqrt(q/(2*win));};
      const ph=analyse(x.subarray(n,2*n),sr,true);
      // each part alone: is it there, and can a phone play it?
      const parts={};for(const p of Object.keys(s0.music.parts)){const o2=new OfflineAudioContext(1,n,sr),s2=makeSND();s2.init(o2);s2.setVolume({master:1,fx:1,music:.6});Object.keys(s2.music.parts).forEach(q=>s2.music.parts[q]=q===p);s2.music.render(0,L.bars,k);const a=analyse((await o2.startRendering()).getChannelData(0),sr,false);parts[p]={peak:a.peak,above300:a.above300};}
      return {loop:+Lsec.toFixed(3),bpm:L.bpm,bars:L.bars,swing:L.swing,peak:+peak.toFixed(3),rms:+Math.sqrt(e/n).toFixed(4),above300:ph.above300,centroid:ph.centroid,repeatError:+(d/e).toExponential(2),seamRms:+rmsAt(2*n).toFixed(4),seamJump:+seamJump.toFixed(4),maxJump:+maxJump.toFixed(4),parts};},k);
    out.music[k]=Object.assign({name},mus);
    ok(mus.loop>=20&&mus.loop<=40,`music · ${name}: ${mus.loop}s (${mus.bars} bars at ${mus.bpm})`);
    ok(mus.repeatError<1e-2,`  the second and third passes are the same audio (difference ${mus.repeatError}): it repeats exactly`);
    ok(mus.seamJump<=mus.maxJump&&mus.seamRms>0,`  no step and no silence at the join (sample jump ${mus.seamJump}, largest inside the loop ${mus.maxJump}; level at the join ${mus.seamRms})`);
    ok(mus.peak<.35&&mus.above300>=.05,`  peak ${mus.peak}, rms ${mus.rms}, peak above 300 Hz ${mus.above300}, centroid ${mus.centroid} Hz: under the effects (a pin worth 1 peaks near 0.2)`);
    ok(Object.values(mus.parts).every(p=>p.peak>.005),'  each part sounds on its own: '+Object.keys(mus.parts).map(p=>`${p} ${mus.parts[p].peak} (${mus.parts[p].above300} above 300 Hz)`).join(', '));
    const under=await R(`s=>{s.music.render(0,2,'${k}');s.cascade([2,1,4,2,8,1,16],400,{at:1});s.strike(3,{at:2});return 0;}`,5.2,{vol:{master:1,fx:1,music:.6}});
    ok(under.peak<1,`  with a cascade and a strike on top: peak ${under.peak}`);out.music[k].under=under.peak;}
  {const m=out.music,ks=Object.keys(m);ok(new Set(ks.map(k=>m[k].bpm)).size===3,'the three loops are in three tempos: '+ks.map(k=>`${m[k].name} ${m[k].bpm}`).join(', '));}

  if(jsonOut)fs.writeFileSync(jsonOut,JSON.stringify(out,null,1));
  await browser.close();
  console.log(fails?`\n${fails} check(s) FAILED`:'\nall checks passed (measured, not heard)');process.exit(fails?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
