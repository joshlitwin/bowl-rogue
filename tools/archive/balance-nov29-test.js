var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Josh's calls of 29 November, evening: game 9 target 260; Bolted rack softer (boltK 180) and its text names Bombs; Cold lane holds growth to ×2;
// each boss card says what kind of plan it is hard on; no shop lean toward lab pieces; Reroll also redraws the ball shelf and the gear offer.
// Under jsdom with @napi-rs/canvas. Touch input is not covered.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||'')});const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined?'  '+(typeof x==='string'?x:JSON.stringify(x)):''));if(!c)fails++;};
(async()=>{const e=open('');await wait(250);const J=e.J;
  ok('game 9 is beat 260',J('TARGETS[8]')===260&&J('TARGETS.join()')==='70,85,90,115,135,140,200,250,260,320,400,480');
  ok('Bolted rack: boltK 180, and its rule says Bombs don’t knock bolted pins down',J('BOSSES.bolted.boltK')===180&&/Bombs/.test(J('BOSSUI.bolted.rule')));
  {const g=J(`(()=>{const out={};for(const cold of [false,true]){BOSS=cold?BOSSES.cold:null;run.cond=null;const mk=(t,pw)=>mkPin(0,2,4,{t,lv:1,pw:pw||[]});const res=[];
      for(const [t,pw] of [['plain',[]],['runner',[]],['plain',['quick']],['plain',['quick','quick']]]){const p=mk(t,pw);const st=advance([p],[],()=>.5,1,ruleCtx(false));const q=st.kept.find(x=>x.item===p.item)||st.kept[0];res.push(q?q.v:null);}out[cold?'cold':'none']=res;}BOSS=null;return out;})()`);
    ok('with Cold lane every pin worth 4 grows to 8 at most (plain, Runner, Quick growth, Quick growth twice); without it the fast ones grow more',g.cold.every(v=>v===8)&&g.none.slice(1).some(v=>v>8),g);}
  ok('every boss card names the kind of plan it is hard on',J("Object.keys(BOSSES).every(k=>/Hard on .+\\./.test(bossRule(k)))"),J("Object.keys(BOSSES).map(k=>BOSSUI[k].hard)"));
  // no lean: across many shops a lab pin sits in the first slot about as often as any pin would
  {const r=J(`(()=>{run.fam=undefined;let first=0,n=0,lab=0;for(let i=0;i<600;i++){rollOffers();n++;if(LAB.pin.includes(run.pinOffers[0].t))first++;if(LAB.pow.includes(run.powOffers[0].t))lab++;}return{first:first/n,pow:lab/n,pinShare:LAB.pin.length/Object.keys(PINS).filter(k=>k!=='plain'&&!PINS[k].gone&&!PINS[k].fam).length};})()`);
    ok('no lean: lab pins fill the first pin slot about as often as their share of the pool (not always), lab powers likewise',r.first<0.5&&r.pow<0.5&&Math.abs(r.first-r.pinShare)<0.12,r);}
  {const r=J(`(()=>{run.game=4;rollOffers();run.cash=50;showShop();const b0=run.ballOffers.map(o=>o.t).join(),g0=run.gearOffer&&run.gearOffer.t;let changed=0;for(let i=0;i<6;i++){$('shopReroll').click();if(run.ballOffers.map(o=>o.t).join()!==b0||(run.gearOffer&&run.gearOffer.t)!==g0)changed++;}
      return{changed,balls:run.ballOffers.length,gear:!!run.gearOffer,inOffers:run.offers.some(o=>o.kind==='gear'&&o.t===run.gearOffer.t)&&run.ballOffers.every(b=>run.offers.some(o=>o.kind==='ball'&&o.t===b.t))};})()`);
    ok('Reroll redraws the ball shelf and the gear offer too, and the shop shows the new ones',r.changed>=5&&r.balls===1&&r.gear&&r.inOffers,r);}
  {const r=J(`(()=>{run.game=4;rollOffers();run.cash=60;showShop();const g=run.gearOffer;buy(g);const t=g.t;$('shopReroll').click();return{same:run.gearOffer.t===t&&run.gearOffer.bought};})()`);
    ok('a gear piece already bought this shop is not rerolled away',r.same,r);}
  ok('no page errors',errs.length===0,errs.slice(0,2));
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();
