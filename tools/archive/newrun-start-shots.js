var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The New run sheet (18 December, 15:17, Josh: "there should be a start button"; 16:34: "Let's make six bosses standard. Remove 4 and 8. Use the extra
// space to make the difficulty levels clearer."): screenshots at 390x700 and 360x600 for a fresh player and for one with progress (House won, balls earned),
// after choosing Masters, and with Back (from the menu); reports whether the sheet scrolls. Headless Chrome, mouse clicks only: nothing here tests real touch input.
// usage: node tools/newrun-start-shots.js   env: OUT (default marketing/release-check/newrun-six), PUPPETEER, FONTS
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const ROOT=path.join(__dirname,'..'),GAME='file://'+path.join(ROOT,'labs/archive/grown-pins/index.html');
const OUT=process.env.OUT||path.join(ROOT,'marketing/release-check/newrun-six');fs.mkdirSync(OUT,{recursive:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const fontCss=(()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}catch(e){return '';}})();
const MID=JSON.stringify({v:1,met:{quota:1,sweep:1,short:1,flat:1,cold:1},beat:{quota:1,sweep:1},lv:{2:1,3:1,4:1},wins:1,runs:4,tot:{pts:21000,pins:1420,strikes:31,cash:300},open:9,rec:{game:12,ball:240,run:3100},all:false,ps:{},diffWon:1});   // House won: its row shows the dot
const errs=[],report=[];
async function page(b,w,h,store){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});p.on('pageerror',e=>errs.push(`${w}x${h}: ${e.message}`));
  await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(fontCss&&u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:fontCss});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  await p.evaluateOnNewDocument(st=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});try{localStorage.clear();if(st)localStorage.setItem('advten-grown-progress',st);localStorage.setItem('advten-grown-tips','{"off":true}');}catch(e){}},store||null);
  await p.goto(GAME+'?guide=off&tips=off',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await sleep(700);return p;}
const shot=(p,n)=>p.screenshot({path:path.join(OUT,n+'.png')});
const scrolls=p=>p.evaluate(()=>{const x=$('lenSheet').firstElementChild,r=x.getBoundingClientRect();return x.scrollHeight>x.clientHeight+1||r.top<0||r.bottom>innerHeight;});
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
  for(const [w,h] of [[390,700],[360,600]]){const S=`${w}x${h}`;
    for(const [who,st] of [['fresh',null],['earned',MID]]){const p=await page(b,w,h,st);
      await shot(p,`newrun-${who}-${S}`);report.push(`${S} ${who}: sheet open ${await p.evaluate(()=>!$('lenSheet').hidden)}, scrolls ${await scrolls(p)}`);
      const n0=await p.evaluate(()=>run.n);await p.click('#diffOpts button[data-d="4"]');await sleep(250);await shot(p,`newrun-${who}-chose-masters-${S}`);
      report.push(`${S} ${who}: after tapping Masters, sheet still open ${await p.evaluate(()=>!$('lenSheet').hidden)}, same run ${await p.evaluate(n=>run.n===n,n0)}, Masters marked ${await p.evaluate(()=>document.querySelector('#diffOpts button[data-d="4"]').getAttribute('aria-checked'))}, scrolls ${await scrolls(p)}`);
      await p.click('#lenGo');await sleep(300);report.push(`${S} ${who}: after Start, sheet closed ${await p.evaluate(()=>$('lenSheet').hidden)}, games ${await p.evaluate(()=>TARGETS.length)}, difficulty ${await p.evaluate(()=>run.diff)}`);
      // from the menu (Back shown)
      await p.evaluate(()=>{['intro'].forEach(id=>$(id)&&($(id).hidden=true));askRun(true);});await sleep(250);await shot(p,`newrun-${who}-with-back-${S}`);report.push(`${S} ${who} with Back: scrolls ${await scrolls(p)}`);
      await p.close();}}
  await b.close();console.log(report.join('\n'));console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');console.log('shots in '+OUT);})();
