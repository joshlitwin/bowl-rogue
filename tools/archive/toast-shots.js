var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Temperance Lanes: the score card on the lane, now low by default (below the red line, over the open lane). Whole screens at 390x700 and 360x600 in two palettes,
// with the in-page check from tools/gamefonts-shots.js. Shows where the card sits against the aim handles while it is up. Stills only; no real touch.
// usage: node tools/toast-shots.js [name ...]     env: OUT (default /tmp/toast/shots), PALS (default rec,computer), QS (e.g. ?toast=high to compare), FONTS
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),game=path.join(root,'labs/advancing-ten-pin/index.html');
const out=path.resolve(process.env.OUT||'/tmp/toast/shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2')}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
const CHECK=new Function('return ('+/const CHECK=([\s\S]*?)\nconst PALS=/.exec(fs.readFileSync(path.join(__dirname,'gamefonts-shots.js'),'utf8'))[1].replace(/;\s*$/,'')+')')();
const KIT=`
var P=(c,k,v,t,pw)=>mkPin(c,k,v,{t:t||'plain',lv:1,pw:pw||[]});
var pal=function(p){stage=p;fx=null;setChrome(p);};
var fresh=function(){run.game=0;startGame();if(!$('intro').hidden)$('introGo').click();BOSS=null;run.cond=null;run.target=1e9;g.toastT=0;};
var play=function(sx){g.sx=sx;g.ex=sx;g.bx=sx;g.bend=0;g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);g.mode='settle';resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);g.toastT=2;g.ready=true;};
`;
const S={
  'score-plain':{js:`fresh();play(200);`},
  'score-strike-mult':{js:`fresh();g.pins=[P(0,4,4,'crown'),P(-1,3,2,'plain',['spark']),P(1,3,2)];run.gear={backrow:true};play(180);`},
  'score-with-notes':{js:`fresh();run.gear={deepnet:true,seed:true};g.pins=[P(-3,4,2),P(3,4,4),P(-1,4,8),P(0,2,2),P(0,0,1)];play(180);`},
  'strike':{js:`fresh();g.pins=[P(0,4,4,'crown')];play(180);`},
  'score-bend-handle':{js:`fresh();play(150);g.bend=60;g.ex=230;fixBend();`},
  'game-open-condition':{js:`run.game=1;run.conds={1:'fresh'};startGame();if(!$('intro').hidden)$('introGo').click();`},
  'game-open-target':{js:`run.game=0;startGame();if(!$('intro').hidden)$('introGo').click();`},
};
const PALS=(process.env.PALS||'rec,computer').split(','),QS=process.env.QS||'';
const names=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
(async()=>{const css=fontCss();if(!css)console.log('note: no local fonts at '+FONTS);
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-gpu','--hide-scrollbars']});
  let bad=0,n=0;
  for(const name of names)for(const [w,h] of [[390,700],[360,600]])for(const pl of PALS){const errs=[];const p=await browser.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});await p.setRequestInterception(true);
    p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();localStorage.setItem('advten-tips',JSON.stringify({seen:{},shops:0,off:true}));}catch(e){}});p.on('pageerror',e=>errs.push(String(e)));
    await p.goto('file://'+game+QS,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,250));
    try{await p.evaluate(KIT+`\npal(${JSON.stringify(pl)});`+S[name].js+`;setChrome(${JSON.stringify(pl)});`);}catch(e){errs.push(String(e));}
    await new Promise(r=>setTimeout(r,350));const c=await p.evaluate(CHECK);
    const box=await p.evaluate(()=>{const t=document.getElementById('toast'),r=t.getBoundingClientRect();return{op:getComputedStyle(t).opacity,top:Math.round(r.top),bottom:Math.round(r.bottom),h:innerHeight};});
    const file=path.join(out,`${name}-${pl}-${w}x${h}.png`);await p.screenshot({path:file});n++;
    console.log(path.basename(file),'card',box.top+'-'+box.bottom,'of',box.h,'opacity',box.op);
    if(c.o.length||errs.length){bad++;console.log('CHECK\n   '+c.o.join('\n   ')+(errs.length?'\n   ERR '+errs.join(' | '):''));}
    await p.close();}
  await browser.close();console.log(`${n} shots in ${out}, ${n-bad} pass, ${bad} to check`);process.exit(bad?1:0);})();
