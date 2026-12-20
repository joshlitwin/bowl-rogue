var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Pin tiers and Rake (19 December, from Mara's audit): the Grown pins shop counter with Spare change as a rare ($8) beside Rake, Encore (now
// rare), Pull back (now uncommon $6) and Duckpin (now common $4), then Rake's card and Spare change's card, at 390x700 and 360x600.
// Each shot is checked: the page does not scroll, the shop's card stays on screen. Taps are synthetic pointer events; real touch is not covered.
// usage: node tools/pin-tiers-shots.js   (screenshots to marketing/release-check/pin-tiers/)
const http=require('http'),fs=require('fs'),path=require('path');const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const repo=path.join(__dirname,'..'),OUT=path.join(repo,'marketing/release-check/pin-tiers');fs.mkdirSync(OUT,{recursive:true});
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(repo,u);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});r.end(d);});});
const D_=require('../counter-lib.js').DRIVE+';';
const RACK=`run.rack[0]={t:'foul',lv:1,gain:0,pw:[]};run.rack[4]={t:'huddle',lv:1,gain:0,pw:[]};run.rack[7]={t:'lantern',lv:1,gain:0,pw:[]};run.cash=24;run.game=4;`;
const SHOP=RACK+`run.pinOffers=['spare','rake','encore','pull','duckpin'].map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));composeOffers();$('shop').hidden=true;showShop();`;
const CASES={counter:SHOP,'rake-card':SHOP+`;setTimeout(()=>ctap('pin',1),300)`,'spare-card':SHOP+`;setTimeout(()=>ctap('pin',0),300)`};
srv.listen(0,'127.0.0.1',async()=>{const port=srv.address().port;const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--hide-scrollbars']});let bad=0;
  for(const [name,js] of Object.entries(CASES))for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});
    const errs=[];p.on('pageerror',e=>errs.push(String(e)));
    await p.goto(`http://127.0.0.1:${port}/labs/archive/grown-pins/?len=6`,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,800));
    const er=await p.evaluate('try{'+D_+js+';null}catch(e){String(e.stack)}');if(er)errs.push(er);await new Promise(r=>setTimeout(r,1100));
    const chk=await p.evaluate(()=>{const o=[];if(document.documentElement.scrollHeight>innerHeight+1)o.push('page scrolls');const i=document.getElementById('shopInfo');
      if(i&&!i.hidden){const r=i.getBoundingClientRect();if(r.bottom>innerHeight+1||r.top<-1)o.push('card off screen');o.push('card: '+i.querySelector('h3').textContent.trim()+' / '+(i.querySelector('p')||{}).textContent);}
      o.push('tags: '+[...document.querySelectorAll('#shop .ncol')].map(e=>e.textContent.trim().replace(/\s+/g,' ')).join(', '));return o;});
    const f=path.join(OUT,`${name}-${w}x${h}.png`);await p.screenshot({path:f});const fail=chk.some(x=>/scrolls|off screen/.test(x))||errs.length;if(fail)bad++;
    console.log((fail?'CHECK ':'ok    ')+path.basename(f)+'  '+chk.join(' | ')+(errs.length?' ERR '+errs.join(' | '):''));await p.close();}
  await b.close();srv.close();process.exit(bad?1:0);});
