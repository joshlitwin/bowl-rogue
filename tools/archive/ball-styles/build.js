var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/ball-styles/index.html (round 2) from template.html: captures the first lane of a new run from the game (labs/archive/grown-pins/) in headless Chrome,
// its lane picture without pins or ball (hallBg), the plain pin standing and fallen, the pins' spots, the foul line and the shadow colour, and writes them into the page.
// node tools/ball-styles/build.js            round 2 -> labs/archive/ball-styles/index.html
// node tools/ball-styles/build.js --round=1  round 1 (template-r1.html) -> labs/archive/ball-styles/round-1/index.html
// (needs puppeteer; set PUPPETEER_PATH / CHROME_PATH if they are elsewhere)
const path=require('path'),fs=require('fs');
const puppeteer=require(process.env.PUPPETEER_PATH||'/opt/npm-tools/node_modules/puppeteer');
const ROOT=path.join(__dirname,'..','..'),R1=process.argv.includes('--round=1');
const TPL=path.join(__dirname,R1?'template-r1.html':'template.html'),OUT=path.join(ROOT,R1?'labs/archive/ball-styles/round-1':'labs/ball-styles');
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
  const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:2});
  await p.goto('file://'+path.join(ROOT,'labs/archive/grown-pins/index.html')+'?len=6&tips=off&progress=on&looks=lounge',{waitUntil:'load'});await new Promise(r=>setTimeout(r,2500));
  const cap=await p.evaluate(()=>{const o=buildTheme(THEME[stage]),hg=hallStep(o),bg=hallBg(o,CAM.lane,hg).cv,it=g.pins[0].item,key=pinKey(o,kindOf(it),it);
    return{bg:bg.toDataURL(),pin:o.pins[key].toDataURL(),pinR:o.pins[key+'r'].toDataURL(),pinL:o.pins[key+'l'].toDataURL(),shadow:o.shadow,liney:LINEY(),
      G:{L:G.L,R:G.R,BACK:G.BACK,SY:G.SY,EY:G.EY,WL:G.WL,WR:G.WR},pins:g.pins.map(q=>({x:Math.round(q.x*100)/100,y:q.y}))};});
  await b.close();
  const t=fs.readFileSync(TPL,'utf8');
  fs.mkdirSync(OUT,{recursive:true});
  fs.writeFileSync(path.join(OUT,'index.html'),t.replace('__CAP__',JSON.stringify(cap)));
  console.log(path.relative(ROOT,OUT)+'/index.html written; pins',cap.pins.length,'liney',cap.liney);})();
