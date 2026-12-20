var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Anchor trials (?anchor=slip|slow|limit): each version does what its card says, is kept with the run, and leaves every other pin alone.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||'')});const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));return ev;}
let fails=0,n=0;const ok=(m,c,x)=>{n++;if(!c)fails++;console.log((c?'ok   ':'FAIL ')+m+(c||x===undefined?'':'  '+JSON.stringify(x)));};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// stand one Anchor on row 1 with nothing else and advance it six balls without knocking anything down; report its row and value after each
const walk=`(()=>{const it=newItem('anchor');let L=[mkPin(0,1,1,it)];const out=[];for(let b=1;b<=6;b++){const r=advance(L,[],()=>.5,b,{gear:{}});L=r.kept||r.board||r.pins||r[0]||r;L=Array.isArray(L)?L.filter(p=>p.item===it):[];const p=L[0];out.push(p?[p.k,p.v]:null);}return out;})()`;
(async()=>{
  const a=open('');await wait(300);const r0=a.J('Object.keys(advance([mkPin(0,1,1,newItem("anchor"))],[],()=>.5,1,{gear:{}}))');
  console.log('advance returns',r0);
  const base=a.J(walk);ok('today: an Anchor never advances and doubles every ball to 32',JSON.stringify(base)===JSON.stringify([[1,2],[1,4],[1,8],[1,16],[1,32],[1,32]]),base);
  const s=open('?anchor=slip');await wait(300);const sw=s.J(walk);
  ok('slip: it holds two balls, advances on the third, and still doubles each ball',JSON.stringify(sw.map(x=>x&&x[0]))===JSON.stringify([1,1,2,2,2,3])&&sw[4][1]===32,sw);
  ok('   the run keeps the version, and the card says so',s.J('run.anchor')==='slip'&&/two frames/.test(s.J("PINS.anchor.text(1)")));
  const w=open('?anchor=slow');await wait(300);const ww=w.J(walk);
  ok('slow: it never advances and doubles every second ball',JSON.stringify(ww)===JSON.stringify([[1,1],[1,2],[1,2],[1,4],[1,4],[1,8]]),ww);
  const l=open('?anchor=limit');await wait(300);
  l("run.rack.slice(0,3).forEach((x,i)=>run.rack[i]=newItem('anchor'));var seen=0;for(let i=0;i<300;i++){rollPins();if(run.pinOffers.some(o=>o.t==='anchor'))seen++;}var pz=0;for(let i=0;i<200;i++)if(rollPrizes().some(p=>p.t==='anchor'))pz++;");
  ok('limit: with three Anchors owned, no shop or prize counter offers another',l.J('seen')===0&&l.J('pz')===0,l.J('[seen,pz]'));
  l("run.rack[2]=newItem('plain');var s2=0;for(let i=0;i<300;i++){rollPins();if(run.pinOffers.some(o=>o.t==='anchor'))s2++;}");ok('   with two, Anchors are offered again',l.J('s2')>0);
  const t=open('?anchor=slip');await wait(300);const pl=t.J(`(()=>{let L=[mkPin(0,1,1,newItem('plain'))];const r=advance(L,[],()=>.5,1,{gear:{}});const k=(r.kept||r.board||r.pins||r[0]||r);return Array.isArray(k)?k.map(p=>[p.k,p.v]):null;})()`);
  ok('   other pins are untouched (a plain pin still advances and doubles)',JSON.stringify(pl)===JSON.stringify([[2,2]]),pl);
  ok('no page errors',errs.length===0,errs.slice(0,2));console.log(n+' checks, '+fails+' failed');process.exit(fails?1:0);})();
