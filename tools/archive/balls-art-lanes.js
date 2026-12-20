var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Captures the game's real lane backdrop (the lane camera, a full rack standing, no ball, no aim marks) for each of the four level palettes,
// as 180x300 PNG data URLs. The ball art sheet (labs/archive/ball-art/) embeds the result as LANES so its balls are judged on the real lane.
// usage: node tools/balls-art-lanes.js [out=/tmp/ball-art2/lanes.json]     then paste into labs/archive/ball-art/index.html (const LANES=...)
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const path=require('path'),fs=require('fs');
const out=process.argv[2]||'/tmp/ball-art2/lanes.json';fs.mkdirSync(path.dirname(out),{recursive:true});
const url='file://'+path.resolve(__dirname,'..','labs/advancing-ten-pin/index.html');
(async()=>{const b=await puppeteer.launch({args:['--no-sandbox','--allow-file-access-from-files']});const p=await b.newPage();await p.setViewport({width:390,height:700});
  p.on('pageerror',e=>console.log('pageerror',String(e)));await p.goto(url);await new Promise(r=>setTimeout(r,600));
  const res=await p.evaluate(()=>{const R={};for(const t of ['rec','night','computer','arrival']){const o=buildTheme(THEME[t]),cm=CAM.lane;
      c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(getBg(o,cm).cv,0,0);
      const ps=g.pins.filter(q=>!q.gone).slice().sort((m,n)=>m.y-n.y);for(const q of ps)drawPin(o,cm,q);R[t]=cv.toDataURL('image/png');}
    return{R,n:g.pins.length,shadow:Object.fromEntries(['rec','night','computer','arrival'].map(t=>[t,THEME[t].shadow])),wood:Object.fromEntries(['rec','night','computer','arrival'].map(t=>[t,THEME[t].wood]))};});
  fs.writeFileSync(out,JSON.stringify(res.R));for(const t in res.R){fs.writeFileSync(out.replace(/\.json$/,'-'+t+'.png'),Buffer.from(res.R[t].split(',')[1],'base64'));console.log(t,res.R[t].length,'chars');}
  console.log('pins',res.n,JSON.stringify(res.shadow));await b.close();})();
