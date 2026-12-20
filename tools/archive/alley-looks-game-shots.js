var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Temperance Lanes: the four alley looks in the game (The Weather Beacon, The Palm House, The Sinkhole, The Lake Goes Out) as whole screens at 390x700 and 360x600,
// with the in-page check from tools/gamefonts-shots.js: each look in its three games, the top-down view, the lights-down into it, a win card, the shop, a boss intro and Run over.
// Stills only: the moving parts are caught at one moment, and no touch input is played.
// usage: node tools/alley-looks-game-shots.js [name-prefix ...]     env: OUT (default /tmp/alley-game/shots), FONTS
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),game=path.join(root,'labs/advancing-ten-pin/index.html');
const out=path.resolve(process.env.OUT||'/tmp/alley-game/shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2')}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
const CHECK=new Function('return ('+/const CHECK=([\s\S]*?)\nconst PALS=/.exec(fs.readFileSync(path.join(__dirname,'gamefonts-shots.js'),'utf8'))[1].replace(/;\s*$/,'')+')')();
const LV={beacon:1,palm:4,sinkhole:5,lake:7};   // their levels in an 8-level run
const KIT=`var hideAll=function(){['intro','win','claw','over','shop'].forEach(i=>$(i).hidden=true);document.body.classList.remove('shopping');};
  var go=function(id,s,cam){setRunLen(8);if(!run||run.len!==8)newRun(8);hideAll();const L=${JSON.stringify(LV)}[id];run.game=L*3+s;stage=id;fx=null;setChrome(stage);startGame();if(!$('intro').hidden)$('introGo').click();
    BOSS=null;run.target=TARGETS[run.game];g.toastT=0;HALL.game=run.game;HALL.t0=lastT-5000;if(cam)T.cam=cam;bandOff();};
  var win=function(id,s){go(id,s);run.cash=14;run.target=1;g.frames.forEach(f=>{f.balls=[];f.marks=[];});g.frames[0].balls=[3,4];g.frames[0].marks=['3','4'];g.frames[1].balls=[10];g.frames[1].marks=['X'];g.frame=2;endGame();};`;
const S={};
for(const id in LV){for(const s of [0,1,2])S[`${id}-g${s+1}`]=`go('${id}',${s});`;S[`${id}-top-g3`]=`go('${id}',2,'top');`;}
S['beacon-lights-down']=`go('beacon',0);stage='rec';fx={from:'rec',to:'beacon',t:2.15,flip:true};`;
S['sinkhole-lights-down']=`go('sinkhole',0);stage='palm';fx={from:'palm',to:'sinkhole',t:1.3,flip:false};`;
S['palm-win']=`win('palm',0);`;
S['lake-win']=`win('lake',1);`;
S['palm-shop']=`win('palm',0);$('winNext').click();`;
S['sinkhole-shop']=`win('sinkhole',1);$('winNext').click();`;
S['beacon-shop']=`win('beacon',0);$('winNext').click();`;
S['lake-shop']=`win('lake',0);$('winNext').click();`;
S['beacon-boss-intro']=`go('beacon',2);if(BOSS===null){startGame();}showIntro();`;
S['sinkhole-run-over']=`go('sinkhole',1);run.target=999;g.frames.forEach(f=>{f.balls=[3];f.marks=['3'];});g.frame=9;endGame();`;
const names=process.argv.slice(2).length?Object.keys(S).filter(k=>process.argv.slice(2).some(a=>k.startsWith(a))):Object.keys(S);
(async()=>{const css=fontCss();if(!css)console.log('note: no local fonts at '+FONTS);
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-gpu','--hide-scrollbars']});
  let bad=0,n=0;
  for(const name of names)for(const [w,h] of [[390,700],[360,600]]){const errs=[];const p=await browser.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});await p.setRequestInterception(true);
    p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();localStorage.setItem('advten-tips',JSON.stringify({seen:{},shops:0,off:true}));}catch(e){}});p.on('pageerror',e=>errs.push(String(e)));
    await p.goto('file://'+game+'?len=8&coach=off',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,250));
    try{await p.evaluate(KIT+S[name]);}catch(e){errs.push(String(e));}
    await new Promise(r=>setTimeout(r,name.includes('lights-down')?60:1600));const c=await p.evaluate(CHECK);
    const file=path.join(out,`${name}-${w}x${h}.png`);await p.screenshot({path:file});n++;
    if(c.o.length||errs.length){bad++;console.log('CHECK '+path.basename(file)+'\n   '+c.o.join('\n   ')+(errs.length?'\n   ERR '+errs.join(' | '):''));}
    await p.close();}
  await browser.close();console.log(`${n} shots in ${out}, ${n-bad} pass, ${bad} to check`);process.exit(bad?1:0);})();
