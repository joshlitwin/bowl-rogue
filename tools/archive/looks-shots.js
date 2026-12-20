var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Temperance Lanes: the twelve backdrops in the game, each in its three games, as whole screens at 390x700 and 360x600 with the in-page check from
// tools/gamefonts-shots.js, then one contact sheet per level and size (three backdrops by three games). Also the top-down view and the lights-down between levels.
// Stills only: the moving parts are caught at one moment, and no touch input is played.
// usage: node tools/looks-shots.js [id ...]     env: OUT (default /tmp/looks/shots), FONTS, SHEETS=0 to skip the sheets, EXTRA=0 to skip the top-down and lights-down shots
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),game=path.join(root,'labs/advancing-ten-pin/index.html');
const out=path.resolve(process.env.OUT||'/tmp/looks/shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2')}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
const CHECK=new Function('return ('+/const CHECK=([\s\S]*?)\nconst PALS=/.exec(fs.readFileSync(path.join(__dirname,'gamefonts-shots.js'),'utf8'))[1].replace(/;\s*$/,'')+')')();
const SETS=[['lounge','sunset','league'],['lot','rain','machine'],['crt','tank','field'],['town','eclipse','orbit']];
const KIT=`var go=function(L,id,s,cam){run.looks=['lounge','lot','crt','town'];run.looks[L]=id;run.game=L*3+s;stage=STAGES[L];fx=null;setChrome(stage);startGame();if(!$('intro').hidden)$('introGo').click();
  BOSS=null;run.target=TARGETS[run.game];g.toastT=0;HALL.game=run.game;HALL.t0=lastT-5000;if(cam)T.cam=cam;};`;
const S={};
SETS.forEach((row,L)=>row.forEach(id=>{for(let s=0;s<3;s++)S[`${id}-g${L*3+s+1}`]={L,id,js:`go(${L},'${id}',${s});`};}));
if(process.env.EXTRA!=='0'){S['top-view-league-g3']={L:0,id:'league',extra:1,js:`go(0,'league',2,'top');`};S['top-view-tank-g8']={L:2,id:'tank',extra:1,js:`go(2,'tank',1,'top');`};
  S['lights-down-into-machine']={L:1,id:'machine',extra:1,js:`go(1,'machine',0);stage='rec';fx={from:'rec',to:'night',t:1.2,flip:false};`};
  S['lights-down-into-field']={L:2,id:'field',extra:1,js:`go(2,'field',0);stage='night';fx={from:'night',to:'computer',t:2.2,flip:false};`};}
const names=process.argv.slice(2).length?Object.keys(S).filter(k=>process.argv.slice(2).some(a=>k.startsWith(a))):Object.keys(S);
(async()=>{const css=fontCss();if(!css)console.log('note: no local fonts at '+FONTS);
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-gpu','--hide-scrollbars']});
  let bad=0,n=0;const made=[];
  for(const name of names)for(const [w,h] of [[390,700],[360,600]]){const errs=[];const p=await browser.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});await p.setRequestInterception(true);
    p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();localStorage.setItem('advten-tips',JSON.stringify({seen:{},shops:0,off:true}));}catch(e){}});p.on('pageerror',e=>errs.push(String(e)));
    await p.goto('file://'+game,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,250));
    try{await p.evaluate(KIT+S[name].js);}catch(e){errs.push(String(e));}
    await new Promise(r=>setTimeout(r,500));const c=await p.evaluate(CHECK);
    const file=path.join(out,`${name}-${w}x${h}.png`);await p.screenshot({path:file});n++;made.push({file,name,w,h,L:S[name].L,extra:S[name].extra});
    if(c.o.length||errs.length){bad++;console.log('CHECK '+path.basename(file)+'\n   '+c.o.join('\n   ')+(errs.length?'\n   ERR '+errs.join(' | '):''));}
    await p.close();}
  if(process.env.SHEETS!=='0'){const dir=path.join(out,'sheets');fs.mkdirSync(dir,{recursive:true});
    for(const [w,h] of [[390,700],[360,600]])for(let L=0;L<4;L++){const part=made.filter(m=>m.w===w&&m.L===L&&!m.extra);if(!part.length)continue;
      const p=await browser.newPage();const sc=.5;await p.setViewport({width:Math.round(3*(w*sc+6)+6),height:Math.round(Math.ceil(part.length/3)*(h*sc+22)+6),deviceScaleFactor:1});
      const html=path.join(dir,'sheet.html');fs.writeFileSync(html,`<body style="margin:0;padding:6px 0 0 6px;background:#555;display:grid;grid-template-columns:repeat(3,${w*sc}px);gap:2px 6px;font:12px/16px sans-serif;color:#fff">${part.map(m=>`<div><div>${m.name}</div><img src="file://${m.file}" width="${w*sc}" height="${h*sc}" style="display:block"></div>`).join('')}</body>`);
      await p.goto('file://'+html);await new Promise(r=>setTimeout(r,200));await p.screenshot({path:path.join(dir,`level${L+1}-${w}x${h}.png`)});await p.close();}
    fs.rmSync(path.join(dir,'sheet.html'),{force:true});console.log('contact sheets in '+dir);}
  await browser.close();console.log(`${n} shots in ${out}, ${n-bad} pass, ${bad} to check`);process.exit(bad?1:0);})();
