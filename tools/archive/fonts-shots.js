var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the Font Specimen (labs/archive/fonts/): every pairing at 390x700 and 360x600, in one palette or all four, with a check that nothing
// scrolls or is clipped. Headless Chrome here cannot reach Google Fonts, so the fonts come from @fontsource packages installed outside the repo:
//   mkdir -p /tmp/fonts-study2 && cd /tmp/fonts-study2 && npm install @fontsource/pixelify-sans @fontsource/silkscreen ... (one per family, lower-case, dashes)
// A family whose package is missing is reported as NOT RENDERED; the shot then shows the fallback and proves nothing about that font.
// Each pairing is shot on both sample pages (Cards, Lane). The weights loaded for a family are the ones the page asks Google for (its table G).
// usage: node tools/fonts-shots.js [pairing-id ...]   env: OUT (default /tmp/fonts-study2/shots), FONTS, STAGES (default "rec,computer"), DPR (default 3), RS (12 or 13: the rule-size switch), WHY=1 (shoot with the Not this reasons open)
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),page=path.join(root,'labs/archive/fonts/index.html');
const out=path.resolve(process.env.OUT||'/tmp/fonts-study2/shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/fonts-study2/node_modules/@fontsource';
const STAGES=(process.env.STAGES||'rec,computer').split(','),DPR=+(process.env.DPR||3);
const html=fs.readFileSync(page,'utf8');
const P=JSON.parse(html.match(/const P=(\[[\s\S]*?\n\]);/)[1]);
const G=JSON.parse(html.match(/const G=(\{[\s\S]*?\n\});/)[1]);
const fams=[...new Set(P.flatMap(p=>p.fams))],noFile=[];
let css='';
for(const fam of fams){const pkg=fam.toLowerCase().replace(/ /g,'-'),dir=path.join(FONTS,pkg,'files');let n=0;
  const ws=(G[fam]||'400').split(';');
  for(const w of ws){const fn=path.join(dir,`${pkg}-latin-${w}-normal.woff2`);if(!fs.existsSync(fn)){console.log('no local file: '+fam+' '+w);continue;}n++;
    css+=`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(fn).toString('base64')}) format('woff2');}`;}
  if(n<ws.length)noFile.push(fam);}
const want=process.argv.slice(2);
(async()=>{const browser=await puppeteer.launch({headless:true,args:['--no-sandbox','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files']});
  let bad=0;const rendered=new Set(),not=new Set(noFile);
  for(const p of P){if(want.length&&!want.includes(p.id))continue;
    for(const st of STAGES)for(const pgn of [1,2])for(const [w,h] of [[390,700],[360,600]]){const pg=await browser.newPage();await pg.setViewport({width:w,height:h,deviceScaleFactor:DPR});
      await pg.setRequestInterception(true);
      pg.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
      const errs=[];pg.on('pageerror',e=>errs.push(String(e)));
      await pg.goto('file://'+page+'?p='+p.id+'&stage='+st+'&pg='+pgn+(process.env.WHY?'&why=1':'')+(process.env.RS?'&rs='+process.env.RS:''),{waitUntil:'load'});
      await pg.evaluate((fs,G)=>Promise.all(fs.flatMap(f=>(G[f]||'400').split(';').map(w=>document.fonts.load(w+' 12px "'+f+'"').catch(()=>{})))),p.fams,G);
      await pg.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,250));
      const chk=await pg.evaluate(()=>{const o=[],de=document.documentElement;if(de.scrollHeight>innerHeight+1||de.scrollWidth>innerWidth+1)o.push('page '+de.scrollWidth+'x'+de.scrollHeight);
        const s=document.getElementById('stage'),sr=s.getBoundingClientRect();if(s.scrollHeight>s.clientHeight+1)o.push('stage '+s.scrollHeight+'>'+s.clientHeight);
        s.querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return;const pr=e.parentElement.getBoundingClientRect();if(pr.width&&r.right>pr.right+1.5&&getComputedStyle(e).position!=='absolute')o.push('past parent '+e.tagName+'.'+e.className+' "'+e.textContent.slice(0,14)+'"');if(r.bottom>sr.bottom+1||r.right>sr.right+1||r.left<sr.left-1)o.push('out '+e.tagName+'.'+e.className);
          if(e.children.length===0&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')o.push('wide '+e.tagName+'.'+e.className+' "'+e.textContent.slice(0,14)+'"');});
        [...s.querySelectorAll('.pg:not([hidden]) > *')].forEach(b=>{if(b.scrollHeight>b.clientHeight+1||b.scrollWidth>b.clientWidth+1)o.push('clip '+b.id+b.className);});
        // the name bar reports any family the browser has no loaded face for
        const sub=document.getElementById('sub').textContent;return {o:o.slice(0,6),sub,free:Math.round(sr.height-[...s.querySelectorAll('.pg:not([hidden]) > *')].reduce((a,b)=>a+b.getBoundingClientRect().height,0))};});
      const miss=/not loaded: (.*)$/.exec(chk.sub);p.fams.forEach(f=>{if(miss&&miss[1].split(', ').includes(f))not.add(f);else rendered.add(f);});
      const file=path.join(out,`${p.id}-${st}-${pgn===1?'cards':'lane'}${process.env.RS?'-rs'+process.env.RS:''}${process.env.WHY?'-why':''}-${w}x${h}.png`);await pg.screenshot({path:file});
      const flag=chk.o.length||errs.length;if(flag)bad++;
      console.log((flag?'CHECK ':'ok    ')+path.basename(file)+'  spare '+chk.free+'px'+(miss?'  NOT LOADED: '+miss[1]:'')+(chk.o.length?'  '+chk.o.join(' | '):'')+(errs.length?'  ERR '+errs.join(' | '):''));
      await pg.close();}}
  await browser.close();
  console.log('rendered from local files: '+[...rendered].filter(f=>!not.has(f)).join(', '));
  console.log('NOT RENDERED: '+([...not].join(', ')||'none')+'   (the system font is whatever this machine has, not an iPhone\'s)');
  process.exit(bad?1:0);})();
