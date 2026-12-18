// Trailer round 3: the rule counts for every cut (from takes.js), then screenshots of the picks page at 390x700 (3x) and 360x600 (2x) into screens/.
// usage: node marketing/trailer/round-3/check.js   (headless Chrome; no real touch, no iOS Safari)
const path=require('path'),fs=require('fs');
const R=require('./takes.js'),B=R.B;
// the comfort reviewer's hard limits: shortest 1.5 s, median >= 2.5 s, <= 5 cuts in any 10 s, <= 3 shots in a row under 2 s, a 50 s cut <= 22 shots,
// at most 2 scale changes (here none: one lane framing, screens at the game's size); cards >= 0.6 s + 0.4 s a word and <= 12 characters a second
for(const d of R.D)for(const c of ['long','short','loop']){
  const L=c==='loop'?d.loop.shots.map(x=>({len:x.sec,text:[],frame:x.frame})):d[c].map(x=>Object.assign({},x,{len:x.b*B}));
  let t=0;const a=L.map(x=>{const r=t;t+=x.len;return r;});const cuts=a.slice(1);
  const srt=L.map(x=>x.len).sort((p,q)=>p-q),med=srt.length%2?srt[(srt.length-1)/2]:(srt[srt.length/2-1]+srt[srt.length/2])/2;
  let mx=0;for(const s of [0,...cuts])mx=Math.max(mx,cuts.filter(x=>x>=s-1e-6&&x<s+10-1e-6).length);
  let run=0,maxRun=0;for(const x of L){run=x.len<2?run+1:0;maxRun=Math.max(maxRun,run);}
  const views=L.slice(1).filter((x,i)=>/Home framing/.test(x.frame)!==/Home framing/.test(L[i].frame)).length;
  const cards=[];for(const x of L)for(const q of x.text||[]){if(q.k==='pick')continue;const len=q.b*B,words=q.t.split(/\s+/).filter(w=>/\w/.test(w)).length,chars=q.t.replace(/\s+/g,' ').length;
    cards.push(`"${q.t}" ${len.toFixed(2)} s, ${(chars/len).toFixed(1)} c/s${len<0.6+0.4*words-1e-6?' SHORT (needs '+(0.6+0.4*words).toFixed(1)+' s)':''}${chars/len>12?' TOO FAST':''}`);}
  const fails=[];if(srt[0]<1.5)fails.push('shortest');if(med<2.5)fails.push('median');if(mx>5)fails.push('cuts/10s');if(maxRun>3)fails.push('run<2s');
  console.log(`${d.name} / ${c}: ${t.toFixed(2)} s, ${L.length} shots (${cuts.length} cuts${c==='loop'?' + the seam':''}), median ${med.toFixed(2)} s, shortest ${srt[0].toFixed(2)} s, max ${mx} cuts in 10 s, `+
    `${(cuts.length/t*10).toFixed(1)} cuts per 10 s on average, longest run under 2 s: ${maxRun}, scale changes 0, lane<->screen cuts ${views}${fails.length?' FAIL '+fails.join(','):' ok'}`);
  for(const s of cards)console.log('   card',s);}
const OUT=path.join(__dirname,'screens');fs.mkdirSync(OUT,{recursive:true});
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
  for(const [w,h,dpr] of [[390,700,3],[360,600,2]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:dpr,isMobile:true,hasTouch:true});
    const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>{if(!/^https?:/.test(r.url()))errs.push('failed '+r.url());});
    await p.goto('file://'+path.join(__dirname,'index.html'),{waitUntil:'networkidle0'});await p.evaluate(()=>document.fonts.ready);await wait(600);
    const tag=`${w}x${h}`;const sw=async()=>p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
    await p.screenshot({path:path.join(OUT,`page-${tag}-top.jpg`),type:'jpeg',quality:78});console.log(tag,'scrollWidth',(await sw()).join(' vs '),'height',await p.evaluate(()=>document.body.scrollHeight));
    await p.evaluate(()=>document.querySelector('.grid').scrollIntoView());await wait(500);await p.screenshot({path:path.join(OUT,`page-${tag}-grid.jpg`),type:'jpeg',quality:78});
    await p.evaluate(()=>{const d=document.querySelector('details.beats');d.open=true;d.scrollIntoView();});await wait(300);await p.screenshot({path:path.join(OUT,`page-${tag}-beats.jpg`),type:'jpeg',quality:78});console.log(tag,'with beats open',(await sw()).join(' vs '));
    for(const id of ['same','bowling'])for(const c of ['short','loop']){await p.evaluate(([id,c])=>{document.querySelector(`#d-${id} button[data-tab="${c}"]`).click();document.getElementById('d-'+id).scrollIntoView();},[id,c]);await wait(400);
      await p.screenshot({path:path.join(OUT,`page-${tag}-${id}-${c}.jpg`),type:'jpeg',quality:78});console.log(tag,id,c,(await sw()).join(' vs '));}
    await p.evaluate(()=>[...document.querySelectorAll('h2')][1].scrollIntoView());await wait(400);await p.screenshot({path:path.join(OUT,`page-${tag}-end.jpg`),type:'jpeg',quality:78});
    // a pick and the log
    await p.evaluate(()=>{document.querySelector('#d-learn .btns button[data-v=Yes]').click();document.querySelector('.take .endrow').closest('.take').querySelector('button[data-v=Maybe]').click();});
    console.log(tag,'log:',JSON.stringify(await p.evaluate(()=>logText())));
    for(const [id,c,i] of [['learn','long',0],['learn','long',8],['learn','long',17]]){await p.evaluate(([id,c,i])=>{openView(id,c,i);V.paused=true;show();},[id,c,i]);await wait(500);await p.screenshot({path:path.join(OUT,`view-${tag}-${id}-${i}.jpg`),type:'jpeg',quality:78});}
    await p.evaluate(()=>{document.getElementById('vclose').click();localStorage.clear();});
    console.log(tag,'errors',errs.length?errs:'none');await p.close();}
  await b.close();})();
