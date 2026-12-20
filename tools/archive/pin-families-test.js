var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Pin families lab (?pins=new on the game): each new pin checked against the text the player reads, through the page's own advance and scoreAdv;
// then the lab's switches: the new pins only in a ?pins=new run, tiered pin offers there, its own save, no records.
// usage: node tools/pin-families-test.js       design: docs/design/pin-families/
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||'')});return {ev:s=>dom.window.eval(s),win:dom.window};}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let n=0,bad=0;
function ok(name,exp,got){n++;const pass=JSON.stringify(exp)===JSON.stringify(got);if(!pass)bad++;console.log((pass?'ok   ':'FAIL ')+name+(pass?'':`   expected ${JSON.stringify(exp)}, got ${JSON.stringify(got)}`));}
(async()=>{
  const {ev}=open('?pins=new');await wait(300);const J=s=>JSON.parse(ev('JSON.stringify('+s+')'));
  ev(`var P=(c,k,v,t,pw,ex)=>mkPin(c,k,v,{t:t||'plain',lv:1,pw:pw||[]},false,ex);var clean=()=>{BOSS=null;run.cond=null;run.conds={};run.gear={};};clean();
    var sc=(F,L,ctx)=>{F.forEach(p=>p.down=true);const r=scoreAdv(F,L,{},Object.assign({ball:3,max:10},ctx||{}));return{pts:r.pts,m:r.m,score:r.score,strike:r.strike};};`);
  console.log('# rules');
  ok('Mirror: copies no powers since 4 December (only its own)',{rent:1},J(`(()=>{run.rack[0]={t:'plain',lv:1,pw:['quick','quick']};const it={t:'mirror',lv:1,pw:['rent']};run.rack[5]=it;return mkPin(0,1,1,it).P;})()`));
  ok('Value mirror: after the ball it matches the best pin next to it (16 doubles to 32)',32,J(`(()=>{clean();const m=P(0,1,1,'mirror'),a=P(1,1,16),far=P(-3,0,8);const st=advance([m,a,far],[],()=>.5,3,{gear:{}});return st.kept.find(p=>p.item===m.item).v;})()`));
  ok('Value mirror: a pin that is not next to it does not count; a lower neighbour leaves it to double on its own (8 to 16)',[2,16],J(`(()=>{clean();const m=P(0,1,1,'mirror'),far=P(3,0,16),m2=P(0,1,8,'mirror'),lo=P(1,1,2);return[advance([m,far],[],()=>.5,3,{gear:{}}).kept.find(p=>p.item===m.item).v,advance([m2,lo],[],()=>.5,3,{gear:{}}).kept.find(p=>p.item===m2.item).v];})()`));
  ok('Mirror: a Mirror on the 1 pin copies nothing',{},J(`(()=>{const it={t:'mirror',lv:1,pw:[]};run.rack[0]=it;return mkPin(0,1,1,it).P;})()`));
  ok('Twin: comes back worth half the best pin that fell with it',16,J(`(()=>{clean();const t=P(-3,1,1,'twin'),a=P(0,2,32);const st=advance([],[t,a],()=>.5,3,{gear:{}});return st.fresh.find(p=>p.item.t==='twin').v;})()`));
  ok('Twin: up to 16',16,J(`(()=>{clean();const t=P(-3,1,1,'twin'),a=P(0,2,64);const st=advance([],[t,a],()=>.5,3,{gear:{}});return st.fresh.find(p=>p.item.t==='twin').v;})()`));
  ok('Echo: pins next to it that fell score twice (4+8 again)',{pts:4+8+1+12,m:1},J(`(()=>{clean();const e=P(0,2,1,'echo'),a=P(-1,2,4),b=P(1,2,8),far=P(3,0,2),st=P(-3,0,1);const r=sc([e,a,b],[far,st]);return{pts:r.pts,m:r.m};})()`));
  ok('Echo L3: when it pays, that ball +1×; L2 does not',[2,1],J(`(()=>{clean();const r=[];for(const lv of [3,2]){const e=mkPin(0,2,1,{t:'echo',lv,pw:[]}),a=P(-1,2,4);r.push(sc([e,a],[P(3,0,2)]).m);}return r;})()`));
  ok('Ringer L3: when it pays, that ball +1×',2,J(`(()=>{clean();const q=mkPin(0,2,1,{t:'ringer',lv:3,pw:[]});return sc([q],[P(-1,2,4),P(3,0,2)]).m;})()`));
  ok('Gutter L3: a gutter ball that pays is ×2',2,J(`(()=>{clean();const q=mkPin(0,2,1,{t:'gutter',lv:3,pw:[]});const r=scoreAdv([],[q,P(-1,2,8)],{},{ball:3,max:10,gutter:true});return r.m;})()`));
  ok('L3 Echo that pays nothing gives no ×',1,J(`(()=>{clean();const e=mkPin(0,2,1,{t:'echo',lv:3,pw:[]});return sc([e],[P(3,0,2)]).m;})()`));
  ok('Encore: on ball 8 every pin that fell scores twice',26,J(`(()=>{clean();const e=P(0,2,1,'encore'),a=P(-2,2,4),b=P(2,2,8),s=P(3,0,1);return sc([e,a,b],[s],{ball:8}).pts;})()`));
  ok('Encore: nothing extra on ball 7',13,J(`(()=>{clean();const e=P(0,2,1,'encore'),a=P(-2,2,4),b=P(2,2,8),s=P(3,0,1);return sc([e,a,b],[s],{ball:7}).pts;})()`));
  ok('Ringer: standing pins next to it score too, and stay up',{pts:1+16+8,stand:2},J(`(()=>{clean();const r=P(0,2,1,'ringer'),a=P(-1,2,16),b=P(1,2,8),far=P(3,0,4);const o=sc([r],[a,b,far]);return{pts:o.pts,stand:[a,b].filter(p=>!p.down).length};})()`));
  ok('Sleeper: every pin but the Sleeper down is no longer a strike (4 December)',{strike:false,m:1},J(`(()=>{clean();const s=P(0,0,1,'sleeper'),F=[P(-1,1,1),P(1,1,1),P(0,2,2)];const o=sc(F,[s]);return{strike:o.strike,m:o.m};})()`));
  ok('Waking Sleeper: falls after standing two hit balls: +2×; five: +3× (the cap)',[3,4],J(`(()=>{clean();const out=[];for(const wk of [2,5]){const s=P(0,1,1,'sleeper',[],{wk});out.push(sc([s],[P(3,0,1)]).m);}return out;})()`));
  ok('Waking Sleeper: counts a ball it stood that knocked pins down, not a gutter ball',[1,0],J(`(()=>{clean();const s=P(0,0,1,'sleeper'),a=P(2,1,1);const k1=advance([s],[a],()=>.5,3,{gear:{}}).kept[0].wk,k2=advance([s],[],()=>.5,3,{gear:{}}).kept[0].wk;return[k1,k2];})()`));
  ok('Runaway: crossing the red line scores its value (cost −32)',[-32],J(`(()=>{clean();const r=P(0,LK(),32,'runaway');return advance([r],[],()=>.5,3,{gear:{}}).costs;})()`));
  ok('Tall: a pin next to it grows past 32 (64)',64,J(`(()=>{clean();const t=P(0,0,1,'tall'),a=P(2,0,32);const st=advance([t,a],[],()=>.5,3,{gear:{}});return st.kept.find(p=>p.item===a.item).v;})()`));
  ok('Tall: not past 128',128,J(`(()=>{clean();const t=P(0,0,1,'tall'),a=P(2,0,128);const st=advance([t,a],[],()=>.5,3,{gear:{}});return st.kept.find(p=>p.item===a.item).v;})()`));
  ok('Tall: a pin not next to it stops at 32',32,J(`(()=>{clean();const t=P(-3,0,1,'tall'),a=P(3,0,32);const st=advance([t,a],[],()=>.5,3,{gear:{}});return st.kept.find(p=>p.item===a.item).v;})()`));
  ok('Veteran: comes back worth 1 more each time it falls, up to 6',[2,3,6],J(`(()=>{const it={t:'veteran',lv:1,pw:[]};const out=[];for(const x of [1,2,5]){it.xp=x;out.push(startV(it));}it.xp=40;return out.slice(0,2).concat([startV(it)]);})()`));
  ok('Trophy (reworked 4 December): 5 strikes this run, +1×; 9 strikes, +2×; nothing on top of its value',[{m:2,pts:1},{m:3,pts:1}],J(`(()=>{clean();return[5,9].map(x=>{const t=P(0,1,1,'trophy');t.item.xp=x;const r=sc([t],[P(3,0,1)]);return{m:r.m,pts:r.pts};});})()`));
  ok('Trophy: up to +5× (the ball ×6)',6,J(`(()=>{clean();const t=P(0,1,1,'trophy');t.item.xp=99;return sc([t],[P(3,0,1)]).m;})()`));
  ok('Grudge: +1 for each pin that crossed (4 crossed: +4)',5,J(`(()=>{clean();const t=P(0,1,1,'grudge');t.item.xp=4;return sc([t],[P(3,0,1)]).pts;})()`));
  ok('Pennant: nothing with no boss beaten, +2× after two, +3× after three',[1,3,4],J(`(()=>{clean();g.pen=null;const out=[];for(const gm of [0,6,9]){run.game=gm;const t=P(0,1,1,'pennant');out.push(sc([t],[P(3,0,1)]).m);}run.game=0;return out;})()`));
  ok('Pennant: the per-boss part stops at +3 (Josh, 5 December): five bosses beaten still +3',4,J(`(()=>{clean();g.pen=null;run.game=15;const t=P(0,1,1,'pennant');t.down=true;return scoreAdv([t],[P(3,0,1)],{},{ball:3,max:10}).m;})()`));
  ok('Pennant: only the first time it falls in a game',1,J(`(()=>{clean();g.pen=null;run.game=6;const t=P(0,1,1,'pennant'),s=P(3,0,1);t.down=true;const r=scoreAdv([t],[s],{},{ball:3,max:10});famAfter([t],r);const t2=P(0,1,1,'pennant');t2.item=t.item;return sc([t2],[P(3,0,1)]).m;})()`));
  ok('Fuse: after a hit it costs nothing crossing and every standing pin doubles',{cost:0,v:[8,32]},J(`(()=>{clean();const f=P(0,LK(),16,'fuse'),a=P(-3,0,2),b=P(3,0,8);const st=advance([f,a,b],[P(1,1,1)],()=>.5,3,{gear:{}});return{cost:st.cost,v:[a,b].map(q=>st.kept.find(p=>p.item===q.item).v)};})()`));
  ok('Fuse: after a gutter ball it still crosses for nothing, but nothing doubles',{cost:0,v:[4,16]},J(`(()=>{clean();const f=P(0,LK(),16,'fuse'),a=P(-3,0,2),b=P(3,0,8);const st=advance([f,a,b],[],()=>.5,3,{gear:{}});return{cost:st.cost,v:[a,b].map(q=>st.kept.find(p=>p.item===q.item).v)};})()`));
  ok('Burner: first fall ×2, and it doesn’t come back this game',{m:2,back:false},J(`(()=>{clean();g.burnt=new Set();const b=P(0,1,1,'burner'),a=P(-1,1,1),s=P(3,0,1);const r=sc([b,a],[s]);const st=advance([s],[b,a],()=>.5,3,{gear:{}});return{m:r.m,back:st.fresh.some(p=>p.item===b.item)};})()`));
  ok('Burner: with it out, knocking down the nine left is a strike',{strike:true,m:2},J(`(()=>{clean();g.burnt=new Set();const F=[[-3,0],[-1,0],[1,0],[3,0],[-2,1],[0,1],[2,1],[-1,2],[1,2]].map(([c,k])=>P(c,k,1));const r=sc(F,[]);return{strike:r.strike,m:r.m};})()`));
  ok('Furnace: 2 more a power sold (2 sold: starts at 5; up to 6)',[5,6],J(`(()=>{const it={t:'furnace',lv:1,pw:[]};run.rack[9]=it;famSold();famSold();const a=startV(it);famSold();famSold();return[a,startV(it)];})()`));
  console.log('\n# the lab');
  ok('a ?pins=new run is marked, saves under its own key, and opens the whole shop',{fam:1,save:'advten-fam-save',gate:null},J(`({fam:(newRun(),run.fam),save:SAVE,gate:gate()})`));
  {const c=J(`(()=>{const c={},sold=Object.keys(PINS).filter(k=>pinSold(k));for(const k of sold)c[k]=0;for(let i=0;i<1500;i++){rollPins();for(const o of run.pinOffers)c[o.t]++;}const per={c:[],u:[],r:[]};for(const k of sold)per[PINS[k].tier||'c'].push(c[k]);const av=a=>a.reduce((x,y)=>x+y,0)/a.length;return{c:av(per.c),u:av(per.u),r:av(per.r),n:[per.c.length,per.u.length,per.r.length]};})()`);
    ok('pin offers by weight (10 December): a common about 3 times an uncommon, an uncommon about twice a rare',true,c.c/c.u>2.2&&c.c/c.u<3.8&&c.u/c.r>1.5&&c.u/c.r<2.6);console.log('     per pin over 1,500 shops: common',c.c.toFixed(0),'uncommon',c.u.toFixed(0),'rare',c.r.toFixed(0),' pins by tier',c.n.join('/'));}
  ok('every new pin turns up in the lab’s shop',true,J(`(()=>{const seen=new Set();for(let i=0;i<1500;i++){rollPins();run.pinOffers.forEach(o=>seen.add(o.t));}return Object.keys(PINS).filter(k=>PINS[k].fam&&!PINS[k].gone).every(k=>seen.has(k));})()`));
  ok('a pin on the counter stands on its tier stand under its tier price plate (10 December; the name tag carries no tier now), its card names it; the readout names the tier',[true,true],J(`(()=>{rollOffers();run.pinOffers[0]=Object.assign(run.pinOffers[0],{t:'pennant',name:PINS.pennant.name});composeOffers();showShop();const b=document.querySelector('#shop .ntag'),el=document.querySelector('#shop .pc[data-k="pin"][data-i="0"]');el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:5,clientY:5,pointerId:3}));document.body.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,clientX:5,clientY:5,pointerId:3}));return[!!document.querySelector('#shop .stand.s-r')&&!!document.querySelector('#shop .plate.p-r[data-src="pin0"]')&&!/\\br-r\\b/.test(b.className)&&/Rare/.test($('shopInfo').textContent),/Common|Uncommon|Rare/.test(itemInfo({t:run.pinOffers[0].t,lv:1,pw:[]}))];})()`));
  ok('a lab run writes no records',0,J(`(()=>{const r0=PROG.runs;progCommit(run,false);return PROG.runs-r0;})()`));
  const plain=open('');await wait(300);const K=s=>JSON.parse(plain.ev('JSON.stringify('+s+')'));
  ok('since 3 December the main game (no ?pins=new) offers the new pins too',true,K(`(()=>{for(let i=0;i<800;i++){rollPins();if(run.pinOffers.some(o=>PINS[o.t].fam))return true;}return false;})()`));
  ok('the main game\'s run is a family run',true,K('!!run.fam'));
  ok('no page errors',0,errs.length);if(errs.length)console.log(errs[0]);
  console.log(`\n${n} checks, ${bad} failed`);process.exit(bad?1:0);})();
