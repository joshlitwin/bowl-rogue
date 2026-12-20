// Friends release: a brand-new phone that comes in through the cover gets the first run, not the old walkthrough (20 December fix). usage: node tools/release/cover-first-run-test.js
const fs=require('fs'),path=require('path'),http=require('http');const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..');const types={'.html':'text/html','.js':'text/javascript','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.json':'application/json'};
const server=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(root,u);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);}).listen(0);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const base=`http://127.0.0.1:${server.address().port}/`;
 for(const [name,steps] of [['main cover, fresh',['','#play']],['friends cover, fresh',['play/','#play']],['friends: open cover, leave, come back, Play',['play/','reload','#play']],['friends: game opened once, then again',['play/game/','play/game/']]]){
  const b=await puppeteer.launch({headless:'new',args:['--no-sandbox','--disable-blink-features=AutomationControlled']});const p=(await b.pages())[0];await p.setViewport({width:390,height:700});
  await p.setRequestInterception(true);p.on('request',r=>r.url().startsWith(base)?r.continue():r.respond({status:404,body:''}));
  for(const s of steps){if(s.startsWith('#')){await p.click(s);}else if(s==='reload'){await p.reload();}else await p.goto(base+s);await sleep(2500);}
  const st=await p.evaluate(()=>({url:location.pathname,keys:Object.keys(localStorage).sort().join(' '),fr:typeof FR!=='undefined'?FR.on:null,guide:typeof GD!=='undefined'&&GD?!GD.over:null,box:(document.querySelector('#coach:not([hidden]) .ccap p')||{}).textContent||'',goal:!!document.getElementById('frGoal')&&!document.getElementById('frGoal').hidden}));
  const ok=st.fr===true&&st.goal===true;if(!ok)process.exitCode=1;console.log((ok?'PASS ':'FAIL ')+name+': first run '+(st.fr?'on':'off')+', '+st.url);await b.close();}
 server.close();})();
