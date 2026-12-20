var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// End Screens lab: pulls the game's own sprites (pins, power bands, gear, ball, boss, condition, coin) out of
// labs/advancing-ten-pin/index.html as PNG data URLs, so labs/archive/end-screens/ shows the real art without sharing code.
// usage: node tools/end-screens-icons.js > /tmp/end-screens/icons.json   (paste the object into ICONS in labs/archive/end-screens/index.html)
const path=require('path'),puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
(async()=>{const b=await puppeteer.launch({args:['--no-sandbox','--allow-file-access-from-files']}),p=await b.newPage();
  await p.setViewport({width:390,height:700});
  await p.goto('file://'+path.join(__dirname,'..','labs/advancing-ten-pin/index.html'));await new Promise(r=>setTimeout(r,1500));
  const out=await p.evaluate(()=>{const o={};
    for(const t of ['plain','crown','huddle','glass'])o['pin_'+t]=iconOf(newItem(t));
    for(const k of ['lantern','bomb','quick','head'])o['pow_'+k]=bandSrc(k);
    for(const k of ['home','livewood'])o['gear_'+k]=gicon(k);
    o.ball_big=bicon('big');
    for(const k of ['sweep','tentacle'])o['boss_'+k]=bossIcon(k);
    o.cond_fresh=condIcon('fresh');
    o.coin=sprite(COIN,{'#':'#b06c10',y:'#ffd866',w:'#fff2b0'}).toDataURL();
    const size=u=>new Promise(r=>{const i=new Image();i.onload=()=>r([i.width,i.height]);i.src=u;});
    return Promise.all(Object.keys(o).map(k=>size(o[k]).then(s=>[k,s]))).then(s=>({icons:o,sizes:Object.fromEntries(s)}));});
  if(process.argv[2]==='sizes')console.log(JSON.stringify(out.sizes));else console.log(JSON.stringify(out.icons));await b.close();})().catch(e=>{console.error(e);process.exit(1);});
