var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Checks for the Sound Lab refreshed from the game (13 December 2026; tools/sound-lab/refresh.py). Nobody can listen in a sandbox, so this
// measures what can be measured, in headless Chrome:
//   1. the page's sound block is the game's, byte for byte, and its picks are the game's: every event starts on the game's sound, marked
//   2. every sound the game plays has a screen (the Mult bump is left out: Grown pins has no Mult)
//   3. no screen scrolls or clips at 390x700 or 360x600 (every event, the reasons panel, the five overview pages, music, its reasons, the log)
//   4. every control on every screen can be pressed without an error; the Copy text has one line per event and per song
//   5. every candidate of every event, and every step of a family, rendered through an OfflineAudioContext: not silent, peak under 1.0
// Run: node tools/sound-lab/test.js [--shots <dir>]
const path=require('path'),fs=require('fs');
let puppeteer;try{puppeteer=require('puppeteer');}catch(e){puppeteer=require('/opt/npm-tools/node_modules/puppeteer');}
const arg=k=>{const i=process.argv.indexOf(k);return i>0?process.argv[i+1]:null;};const shots=arg('--shots');
const root=path.resolve(__dirname,'../..'),FILE=path.join(root,'labs/archive/sound/index.html'),GAME=path.join(root,'labs/archive/grown-pins/index.html');
let fails=0;const ok=(c,msg)=>{console.log((c?'ok   ':'FAIL ')+msg);if(!c)fails++;};
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return '';const f=(pkg,file,fam,w)=>{const p=path.join(FONTS,pkg,'files',file);return fs.existsSync(p)?`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(p).toString('base64')}) format('woff2');}`:'';};
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
// 1. the block and the picks, from the files
const lab=fs.readFileSync(FILE,'utf8'),game=fs.readFileSync(GAME,'utf8');
const blk=s=>s.slice(s.indexOf('//SND-START'),s.indexOf('//SND-END'));
ok(blk(lab)===blk(game),'the Sound Lab\'s sound block is the game\'s (labs/archive/grown-pins/index.html), byte for byte');
const gameUse=JSON.parse(game.slice(game.indexOf('//SND-END')).match(/SND\.use\((\{.*?\})\)/)[1]);
const called=[...new Set([...game.slice(game.indexOf('//SND-END')).matchAll(/SND\.([a-zA-Z]+)\(/g)].map(m=>m[1]))];
(async()=>{
  const b=await puppeteer.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
  const page=await b.newPage();const errors=[],css=fontCss();await page.setRequestInterception(true);
  page.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  page.on('pageerror',e=>errors.push('pageerror: '+e.message));page.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errors.push('console: '+m.text());});
  const open=async()=>{await page.goto('file://'+FILE,{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,200));};
  await page.setViewport({width:390,height:700,deviceScaleFactor:2,isMobile:true,hasTouch:true});await page.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await open();
  const info=await page.evaluate(()=>({ev:EVENTS.map(e=>({id:e.id,game:e.game,first:Object.keys(e.c)[0],n:Object.keys(e.c).length})),variants:Object.keys(SND.variants),gp:GAMEPICK}));
  ok(Object.keys(gameUse).filter(k=>info.variants.includes(k)).every(k=>info.gp[k]===gameUse[k]),'the lab starts from the game\'s picks (its SND.use line)');
  ok(info.ev.every(e=>e.game===e.first&&e.n>=1),`every event's first candidate is the game's sound (${info.ev.length} events, ${info.ev.reduce((a,e)=>a+e.n,0)} candidates)`);
  const missing=called.filter(k=>info.variants.includes(k)&&k!=='mult'&&!info.ev.some(e=>e.id===k));
  ok(!missing.length,'every sound the game calls has a screen'+(missing.length?' (missing: '+missing.join(', ')+')':' (the Mult bump left out: no Mult in Grown pins)'));
  // 3. layout
  const measure=()=>page.evaluate(()=>{const de=document.documentElement,main=document.getElementById('main'),mr=main.getBoundingClientRect(),clipped=[];let bottom=0,right=0;
    for(const el of main.querySelectorAll('*')){const r=el.getBoundingClientRect();if(!r.width)continue;bottom=Math.max(bottom,r.bottom);right=Math.max(right,r.right);}
    for(const bt of document.querySelectorAll('button')){if(bt.scrollWidth>bt.clientWidth+1||bt.scrollHeight>bt.clientHeight+1)clipped.push(bt.textContent);
      if(bt.classList.contains('ov')){const [a,c]=[...bt.children].map(s=>s.getBoundingClientRect());if(a.right>c.left-2)clipped.push('row: '+bt.textContent);}
      if(bt.classList.contains('cand')){const sp=bt.querySelector('span'),em=bt.querySelector('em');if(sp&&sp.scrollWidth>sp.clientWidth+1)clipped.push(bt.textContent);if(em&&em.getBoundingClientRect().right>bt.getBoundingClientRect().right)clipped.push('tag: '+bt.textContent);}}
    const lb=document.getElementById('logBox');if(lb&&lb.scrollHeight>lb.clientHeight+1)clipped.push('the log box');
    return {scrollH:de.scrollHeight,ih:innerHeight,iw:innerWidth,spare:Math.round(mr.bottom-bottom),right:Math.round(right),clipped};});
  for(const [w,h] of [[390,700],[360,600]]){await page.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});await open();
    await page.evaluate(()=>{EVENTS.forEach((e,i)=>{const ks=Object.keys(e.c),long=ks.slice().sort((a,b)=>e.c[b].length-e.c[a].length)[0];ST.picks[e.id]=i%7===3?{none:'not bowling'}:i%7===5?{off:1}:{c:long};});Object.keys(LOOKS).forEach((k,i)=>ST.songs[k]=i%3?{keep:1}:{none:'too plain'});apply();});
    const screens=await page.evaluate(()=>EVENTS.map(e=>['pick '+e.id,{view:'pick',at:e.i}]).concat([['pick pin why',{view:'pick',at:EV.pin.i,why:'pin'}]],[0,1,2,3,4].map(g=>['all '+g,{view:'all',page:g}]),[['music',{view:'music'}],['music why',{view:'music',why:'rec'}],['log',{view:'log'}]]));
    let bad=0,worst=999;
    for(const [name,st] of screens){await page.evaluate(st=>{ST.view=st.view;if(st.at!=null)ST.at=st.at;if(st.page!=null)ST.page=st.page;why=st.why||null;paint();},st);
      const m=await measure();worst=Math.min(worst,m.spare);if(!(m.scrollH<=m.ih&&m.spare>=0&&m.right<=m.iw&&!m.clipped.length)){bad++;ok(false,`${w}x${h} ${name}: spare ${m.spare}, right ${m.right}, clipped: ${m.clipped.join(' | ')}`);}
      if(shots&&/^(pick pin|pick slam|all 3|music|log)$/.test(name)){fs.mkdirSync(shots,{recursive:true});await page.screenshot({path:path.join(shots,`${w}x${h}-${name.replace(/ /g,'-')}.png`)});}}
    ok(!bad,`${w}x${h}: ${screens.length} screens, none scrolls or clips (least spare ${worst}px)`);}
  // 4. press everything
  await page.evaluate(()=>localStorage.clear());await open();
  const P=await page.evaluate(async()=>{let n=0;const wait=ms=>new Promise(r=>setTimeout(r,ms)),main=document.getElementById('main'),tab=v=>{document.querySelector(`nav [data-view="${v}"]`).click();n++;};
    const press=async sel=>{const k=main.querySelectorAll(sel).length;for(let i=0;i<k;i++){const bt=main.querySelectorAll(sel)[i];if(bt&&!bt.disabled){bt.click();n++;await wait(8);}}};
    tab('pick');for(let i=0;i<EVENTS.length;i++){await press('[data-c]');await press('[data-step]');await press('[data-ctx]');await press('[data-climb]');
      main.querySelector('[data-none]').click();main.querySelectorAll('#why button')[i%7].click();main.querySelector('[data-off]').click();n+=3;
      if(i%3!==1){const cs=main.querySelectorAll('[data-c]');cs[i%cs.length].click();n++;}
      const nx=main.querySelector('[data-go="1"]');if(!nx.disabled){nx.click();n++;}await wait(5);}
    tab('all');for(let g=0;g<5;g++){main.querySelector(`[data-page="${g}"]`).click();n++;}await press('[data-seq]');
    tab('music');for(const s of Object.keys(LOOKS)){main.querySelector(`[data-song="${s}"]`).click();n++;await wait(80);await press('[data-mode]');}
    main.querySelector('[data-keep]').click();main.querySelector('[data-snone]').click();main.querySelector('[data-why="too long"]').click();main.querySelector('[data-soff]').click();n+=4;
    await wait(200);const playing=SND.band.on;main.querySelector('[data-stop]').click();n++;
    tab('log');let copied=null;navigator.clipboard.writeText=s=>{copied=s;return Promise.resolve();};main.querySelector('[data-copy]').click();n++;await wait(50);
    return {n,playing,copied,events:EVENTS.map(e=>e.name),songs:Object.values(LOOKS).map(l=>l[0])};});
  ok(P.n>250&&P.playing,`pressed ${P.n} controls; the band played`);
  const L=(P.copied||'').split('\n'),hi=L.findIndex(l=>l.startsWith('HISTORY'));
  ok(L[0].startsWith('Temperance Lanes sound picks')&&P.events.every(nm=>L.slice(0,hi).filter(l=>l.startsWith(nm+': ')).length===1)&&P.songs.every(s=>L.slice(0,hi).some(l=>l.startsWith(s+': '))),`Copy: one line per event (${P.events.length}) and per song (${P.songs.length}), then the history (${L.length-hi-1} lines)`);
  // 5. render every candidate offline
  const R=await page.evaluate(async()=>{const res=[];
    for(const e of EVENTS)for(const v of Object.keys(e.c)){const steps=e.fam?e.fam.steps:[null];for(const st of steps){
      const oc=new OfflineAudioContext(1,44100*5,44100),S=makeSND();S.init(oc);Object.assign(S.trim,SND.trim);
      const o={variant:v,at:.05};let a=st;if(e.fam&&e.fam.arg&&st!=null){Object.assign(o,e.fam.arg(st));a=undefined;}if(a==null&&ARG[e.id]!=null&&!(e.fam&&e.fam.arg))a=ARG[e.id];
      let r;try{r=a!=null?S[e.id](a,o):S[e.id](o);if(r&&r.stop)r.stop(1.5);}catch(err){res.push({id:e.id,v,st,err:err.message});continue;}
      const buf=await oc.startRendering(),d=buf.getChannelData(0);let pk=0,ss=0;for(let i=0;i<d.length;i++){const x=Math.abs(d[i]);if(x>pk)pk=x;ss+=d[i]*d[i];}
      res.push({id:e.id,v,st,pk,rms:Math.sqrt(ss/d.length)});}}return res;});
  const errs=R.filter(r=>r.err),quiet=R.filter(r=>!r.err&&r.pk<.01),loud=R.filter(r=>!r.err&&r.pk>=1);
  ok(!errs.length,`${R.length} renders (every candidate, every family step) without an error`+(errs.length?': '+errs.slice(0,4).map(r=>r.id+' '+r.v+' '+r.err).join(' | '):''));
  ok(!quiet.length,'none is silent'+(quiet.length?': '+quiet.map(r=>r.id+' '+r.v+(r.st!=null?' '+r.st:'')).join(', '):''));
  ok(!loud.length,'every peak is under 1.0 after the limiter (loudest '+Math.max(...R.filter(r=>!r.err).map(r=>r.pk)).toFixed(2)+')');
  ok(!errors.length,'no page or console errors'+(errors.length?': '+[...new Set(errors)].slice(0,4).join(' | '):''));
  await b.close();console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
