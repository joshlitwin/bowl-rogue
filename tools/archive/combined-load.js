var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
module.exports=async function load(){const html=fs.readFileSync(path.join(__dirname,'../labs/archive/combined/index.html'),'utf8');const errs=[];
const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,700)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'});
await new Promise(r=>setTimeout(r,200));return{dom,ev:s=>dom.window.eval(s),errs};};
