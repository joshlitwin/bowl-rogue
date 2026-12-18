// Builds labs/ball-styles/index.html from template.html: captures the first lane of a new run from the game (labs/grown-pins/) in headless Chrome,
// its lane picture without pins or ball (hallBg), the plain pin standing and fallen, the pins' spots, the foul line and the shadow colour, and writes them into the page.
// node tools/ball-styles/build.js  (needs puppeteer; set PUPPETEER_PATH / CHROME_PATH if they are elsewhere)
const path=require('path'),fs=require('fs');
const puppeteer=require(process.env.PUPPETEER_PATH||'/opt/npm-tools/node_modules/puppeteer');
const ROOT=path.join(__dirname,'..','..');
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
  const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:2});
  await p.goto('file://'+path.join(ROOT,'labs/grown-pins/index.html')+'?len=6&tips=off&progress=on&looks=lounge',{waitUntil:'load'});await new Promise(r=>setTimeout(r,2500));
  const cap=await p.evaluate(()=>{const o=buildTheme(THEME[stage]),hg=hallStep(o),bg=hallBg(o,CAM.lane,hg).cv,it=g.pins[0].item,key=pinKey(o,kindOf(it),it);
    return{bg:bg.toDataURL(),pin:o.pins[key].toDataURL(),pinR:o.pins[key+'r'].toDataURL(),pinL:o.pins[key+'l'].toDataURL(),shadow:o.shadow,liney:LINEY(),
      G:{L:G.L,R:G.R,BACK:G.BACK,SY:G.SY,EY:G.EY,WL:G.WL,WR:G.WR},pins:g.pins.map(q=>({x:Math.round(q.x*100)/100,y:q.y}))};});
  await b.close();
  const t=fs.readFileSync(path.join(__dirname,'template.html'),'utf8');
  fs.mkdirSync(path.join(ROOT,'labs/ball-styles'),{recursive:true});
  fs.writeFileSync(path.join(ROOT,'labs/ball-styles/index.html'),t.replace('__CAP__',JSON.stringify(cap)));
  console.log('labs/ball-styles/index.html written; pins',cap.pins.length,'liney',cap.liney);})();
