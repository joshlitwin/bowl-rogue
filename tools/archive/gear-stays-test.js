var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Gear stays on its hook for the level (Josh, 29 November: "I saw seed and saved up for it but it was gone when I got back to the shop").
// An unbought gear offer carries to the next shop within a level; a boss beaten restocks it; a bought one is replaced; Reroll still redraws it.
// usage: node tools/gear-stays-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||'')});return s=>dom.window.eval(s);}
let fails=0,n=0;const ok=(m,c,x)=>{n++;if(!c)fails++;console.log((c?'ok   ':'FAIL ')+m+(c||x===undefined?'':'  '+JSON.stringify(x)));};
(async()=>{const e=open();await new Promise(r=>setTimeout(r,250));
  let same=0,tries=0,restock=0,bt=0,rep=0,rr=0;
  for(let k=0;k<30;k++){e("run.game=0;run.gear={};run.gearOffer=null;rollOffers()");const g0=e("run.gearOffer&&run.gearOffer.t");if(!g0)continue;tries++;
    e("run.game=1;rollOffers()");if(e("run.gearOffer&&run.gearOffer.t")===g0)same++;
    e("run.game=2;rollOffers()");if(e("run.gearOffer&&run.gearOffer.t")!==g0)restock++;
    e("run.game=3;run.gear={};rollOffers();var gb=run.gearOffer.t;run.gearOffer.bought=true;run.gear[gb]=true;run.game=4;rollOffers()");bt++;if(e("run.gearOffer&&run.gearOffer.t!==gb&&!run.gearOffer.bought"))rep++;
    e("run.game=3;run.gear={};rollOffers();var gr=run.gearOffer.t;rollShelf()");if(e("run.gearOffer.t!==gr"))rr++;}
  ok('an unbought gear offer is still there at the next shop in the level',tries>20&&same===tries,[same,tries]);
  ok('beating the boss restocks it (new gear most of the time)',restock>=tries*.7,[restock,tries]);
  ok('a bought gear is replaced at the next shop',rep===bt,[rep,bt]);
  ok('Reroll still redraws the gear',rr===tries,[rr,tries]);
  e("run.game=0;run.gear={};rollOffers();var gs=run.gearOffer.t;saveRun('shop');loadRun();run.game=1;rollOffers()");
  ok('it survives a reload',e("run.gearOffer.t===gs"));
  ok('no page errors',errs.length===0,errs.slice(0,2));console.log(n+' checks, '+fails+' failed');process.exit(fails?1:0);})();
