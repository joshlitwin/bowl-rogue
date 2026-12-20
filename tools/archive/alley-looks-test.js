var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Checks for the Alley Looks lab (labs/archive/alley-looks/) in headless Chrome: the page loads with no errors; every look draws all three
// games (a full back wall, each game different from the others, and its motion runs without error); verdicts and reasons are kept
// across a reload; a second tap clears a verdict; the copied log ends with the picks line; nothing scrolls at 360x600 or 390x700
// (single look, reasons open, overview).
// usage: node tools/alley-looks-test.js        Clicks are synthetic mouse clicks: real touch input is not covered.
const path=require('path');
let pp;try{pp=require('puppeteer');}catch(_){pp=require('/opt/npm-tools/node_modules/puppeteer');}
const url='file://'+path.resolve(__dirname,'../labs/archive/alley-looks/index.html');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('FAIL',m);}};
(async()=>{const b=await pp.launch({args:['--no-sandbox','--allow-file-access-from-files']});
  for(const [w,h] of [[360,600],[390,700]]){const p=await b.newPage(),errs=[];
    p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/net::|ERR_|fonts\.g/.test(m.text()))errs.push(m.text());});
    await p.setRequestInterception(true);p.on('request',r=>/fonts\.(googleapis|gstatic)\.com/.test(r.url())?r.abort():r.continue());
    await p.setViewport({width:w,height:h,deviceScaleFactor:2});await p.goto(url);await p.evaluate(k=>localStorage.removeItem(k),'alley-looks-1');await p.reload();await new Promise(r=>setTimeout(r,300));
    const noScroll=()=>p.evaluate(()=>{const d=document.documentElement,f=document.querySelector('footer').getBoundingClientRect();return d.scrollWidth<=innerWidth&&d.scrollHeight<=innerHeight&&f.bottom<=innerHeight+.5;});
    if(w===360){   // drawing: once is enough, it does not depend on the screen size
      const r=await p.evaluate(()=>{const o=document.createElement('canvas');o.width=180;o.height=300;const q=o.getContext('2d'),out=[];
        for(const l of STUDY.LOOKS){const px=[];let err=null;
          for(let s=0;s<3;s++){try{STUDY.scene(q,l,s,0,true);px.push(q.getImageData(3,11,174,37).data.slice());for(const t of [.5,1.7,3.3,6.1,11.9])STUDY.scene(q,l,s,t,false);}catch(e){err=e.message;}}
          const cols=px.map(d=>{const set=new Set();for(let i=0;i<d.length;i+=4)set.add(d[i]<<16|d[i+1]<<8|d[i+2]);return set.size;});
          const diff=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])n++;return n;};
          out.push({id:l.id,name:l.name,err,cols,d01:diff(px[0],px[1]),d12:diff(px[1],px[2]),d02:diff(px[0],px[2]),idea:!!l.idea&&!!l.shop,arc:l.arc});}return out;});
      ok(r.length===10,'ten looks, got '+r.length);ok(new Set(r.map(l=>l.name)).size===r.length,'every look has its own name');
      for(const l of r){ok(!l.err,l.name+' draws without error: '+l.err);ok(l.cols.every(c=>c>=10),l.name+' every game has a full wall: '+l.cols);
        ok(l.d01>300&&l.d12>300&&l.d02>300,l.name+' the three games differ: '+[l.d01,l.d12,l.d02]);ok(l.idea,l.name+' has its idea and shop colours written');}
      ok(new Set(r.map(l=>l.arc)).size===4,'the looks spread over the four places in the run');
      console.log(r.map(l=>`${l.name}: colours ${l.cols.join('/')}, changed pixels ${l.d01}/${l.d12}`).join('\n'));}
    // every look and game on screen: no scroll
    const n=await p.evaluate(()=>STUDY.LOOKS.length);let scrolls=0;
    for(let i=0;i<n;i++)for(let s=0;s<3;s++){await p.evaluate((i,s)=>{STUDY.st.i=i;STUDY.st.s=s;STUDY.st.all=false;STUDY.sync();},i,s);if(!await noScroll())scrolls++;}
    ok(scrolls===0,`${w}x${h}: ${scrolls} screens scroll`);
    // a tap on the lane steps the game
    await p.evaluate(()=>{STUDY.st.i=0;STUDY.st.s=0;STUDY.sync();});await p.click('#lane');ok(await p.evaluate(()=>STUDY.st.s)===1,'a tap on the lane goes to game 2');await p.click('#lane');await p.click('#lane');ok(await p.evaluate(()=>STUDY.st.s)===0,'and round to game 1');
    // verdicts: Yes on 1, Maybe on 2, Not this with a reason on 3, Yes on 4 then tapped again to clear
    await p.click('#verdict button[data-v=yes]');await p.click('#next');await p.click('#verdict button[data-v=maybe]');await p.click('#next');await p.click('#verdict button[data-v=no]');
    ok(await p.evaluate(()=>!document.getElementById('why').hidden),'Not this opens the reasons');ok(await noScroll(),`${w}x${h}: reasons open, no scroll`);
    await p.click('#why button[data-why="not interesting"]');ok(await p.evaluate(()=>document.getElementById('why').hidden),'a reason closes them');
    await p.click('#next');await p.click('#verdict button[data-v=yes]');await p.click('#verdict button[data-v=yes]');
    await p.reload();await new Promise(r=>setTimeout(r,300));
    const V=await p.evaluate(()=>{const L=STUDY.LOOKS;return[0,1,2,3].map(i=>STUDY.V[L[i].id]||null);});
    ok(V[0]&&V[0].v==='yes','Yes kept across a reload');ok(V[1]&&V[1].v==='maybe','Maybe kept');ok(V[2]&&V[2].v==='no'&&V[2].why==='not interesting','Not this and its reason kept');ok(V[3]===null,'a second tap clears');
    await p.evaluate(()=>{STUDY.st.i=0;STUDY.sync();});ok(await p.evaluate(()=>document.querySelector('#verdict button[data-v=yes]').classList.contains('on')),'the Yes button shows after the reload');
    // overview, Copy, and the log's last line
    await p.click('#all');await new Promise(r=>setTimeout(r,200));ok(await noScroll(),`${w}x${h}: overview, no scroll`);
    const cells=await p.evaluate(()=>{const st=document.querySelector('.stage').getBoundingClientRect();return[...document.querySelectorAll('#grid .cell')].map(c=>c.getBoundingClientRect()).every(r=>r.top>=st.top-.5&&r.bottom<=st.bottom+.5)&&document.querySelectorAll('#grid .cell').length;});
    ok(cells===10,`${w}x${h}: all ten tiles inside the overview`);
    await p.click('#copy');await new Promise(r=>setTimeout(r,100));ok(/Copied|Failed/.test(await p.evaluate(()=>document.getElementById('copy').textContent)),'Copy answers');
    const log=await p.evaluate(()=>STUDY.logText()),last=log.trim().split('\n').pop(),first=await p.evaluate(()=>STUDY.LOOKS[0].name);
    ok(last==='Picks: '+first,'the log ends with the picks line: '+last);ok(/Maybe: /.test(log)&&/Not this \(not interesting\)/.test(log),'the log has the maybe line and the reason');
    ok(await p.evaluate(()=>document.getElementById('picks').textContent)===last,'the overview shows the picks line');
    await p.click('.cell[data-i="4"]');ok(await p.evaluate(()=>!STUDY.st.all&&STUDY.st.i===4),'a tile opens its look');
    ok(errs.length===0,`${w}x${h}: page errors: ${errs.join(' | ')}`);
    await p.evaluate(k=>localStorage.removeItem(k),'alley-looks-1');await p.close();}
  await b.close();console.log(`${pass} passed, ${fail} failed`);process.exit(fail?1:0);})();
