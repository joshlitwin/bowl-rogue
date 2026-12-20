var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Grown pins, 12 December: the fixes and "try" switches from Josh's picks of the 11 December playtest (docs/design/grown/next-12dec.md), checked
// against the page's own code under jsdom. Touch input is not covered.
// usage: node tools/grown-dec12-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/archive/grown-pins/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/archive/grown-pins/'+(qs||''),beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);}});
  const ev=s=>dom.window.eval(s);ev.win=dom.window;return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+x:''));if(!c)fails++;};
const P=(c,k,v,t,t2,lv,lv2)=>`mkPin(${c},${k},${v},{t:'${t||'plain'}',lv:${lv||1},${t2?`t2:'${t2}',lv2:${lv2||1},`:''}pw:[]})`;
module.exports={open,wait,P};
if(require.main!==module)return;
(async()=>{
  const e=open('?guide=off');await wait(250);e('BOSS=null;run.cond=null');
  // ---- Gutter fine: only a pin that falls waives it ----
  e("BOSS=Object.assign({},BOSSES.fine);run.target=300");
  const fine=(pins,gl)=>e(`(()=>{const L=[${pins}];return scoreAdv([],L,{}, {gutter:true,gutLeft:${gl}}).score;})()`);
  ok('Gutter fine: a plain gutter ball pays the fine',fine(P(0,0,1),2)===-30,fine(P(0,0,1),2));
  ok('Gutter fine: a Gutter pin that falls (its first two gutters) waives it',fine(P(0,0,1,'gutter'),2)>=0,fine(P(0,0,1,'gutter'),2));
  ok('Gutter fine: a spent Gutter pin standing does not',fine(P(0,0,1,'gutter'),0)===-30,fine(P(0,0,1,'gutter'),0));
  ok('Gutter fine: an Edge pin falls on a gutter ball, so it still waives it',fine(P(0,0,1,'edge'),2)>=0);
  e('BOSS=null');
  // ---- Re-spot: back worth at most 16 ----
  {const r=JSON.parse(e(`JSON.stringify((()=>{const F=[${[[0,3],[-1,2],[1,2],[-2,1],[0,1],[2,1],[-3,0],[-1,0],[1,0],[3,0]].map(([c,k],i)=>P(c,k,32,i===0?'respot':'plain',null,i===0?3:1)).join(',')}];F.forEach(p=>p.down=true);const st=advance([],F,null,2,{strike:true});return{respot:st.respot,vs:st.fresh.map(p=>p.v)};})())`));
    ok('Re-spot L3 on a rack of 32s brings them back worth 16, not 32',r.respot&&r.vs.every(v=>v<=16),JSON.stringify(r));}
  // ---- Fuse counts as a growth: a pin that grew twice this frame doesn't take it ----
  {const r=JSON.parse(e(`JSON.stringify((()=>{const q=${P(0,1,2,'quick')};const fz=${P(3,0,1,'fuse',null,3)};fz.k=LK();fz.y=rowY(LK());const hitp=${P(-3,0,1)};hitp.down=true;
      const a=advance([q,fz],[hitp],null,2,{rush:true});const q2=${P(0,1,2,'quick')};const fz2=${P(3,0,1,'fuse',null,3)};fz2.k=LK();fz2.y=rowY(LK());const h2=${P(-3,0,1)};h2.down=true;const b=advance([q2,fz2],[h2],null,2,{});
      return{rush:a.kept.find(p=>p.c===0).v,fused:a.fused,once:b.kept.find(p=>p.c===0).v,fused2:b.fused};})())`));
    ok('Fuse: a pin that grew twice this frame (Rush) is not quadrupled on top',r.fused&&r.rush<=18,JSON.stringify(r));
    ok('Fuse: a pin that grew once still takes it',r.fused2&&r.once>6,JSON.stringify(r));}
  // ---- Brake counts as one of Channel's two held misses ----
  {const r=JSON.parse(e(`JSON.stringify((()=>{const L=()=>[${P(0,1,2,'channel',null,2)},${P(2,1,2)}];
      const a=advance(L(),[],null,2,{misses:0,held:0,brake:true}),b=advance(L(),[],null,3,{misses:1,held:1}),c=advance(L(),[],null,4,{misses:2,held:2});
      return{a:a.heldMiss,b:b.heldMiss,c:c.heldMiss,ck:c.kept.map(p=>p.k).join()};})())`));
    ok('Brake on a miss is a held miss; Channel L2 holds one more, then the board advances',r.a&&r.b&&!r.c,JSON.stringify(r));}
  // ---- texts ----
  ok('Deep net no longer says it replaces Catch net',!/Catch net/.test(e("GEAR.deepnet.text")));
  ok('Head start no longer promises a first-frame double',!/first frame back/.test(e("PINS.head?PINS.head.text(1):POWERS.head.text(1)")));
  ok('an Anchor with Quick growth does not promise 64',!/64/.test(e("pwText2({t:'anchor',lv:1,pw:['quick']})")),e("pwText2({t:'anchor',lv:1,pw:['quick']})"));
  ok('a plain pin with Quick growth twice says 64, once does not (16 December)',/64/.test(e("pwText2({t:'plain',lv:1,pw:['quick','quick']})"))&&!/64/.test(e("pwText2({t:'plain',lv:1,pw:['quick']})")));
  // ---- boss notes ----
  {e("BOSS=Object.assign({},BOSSES.cold)");const n=e(`(()=>{const L=[${P(0,1,2,'glass')}],h=${P(-3,0,1)};h.down=true;const st=advance(L,[h],null,2,{});return st.bcut;})()`);ok('Cold lane: a Glass pin held to ×2 is counted for its note',n===1,n);
   e("BOSS=Object.assign({},BOSSES.ceil)");const m=e(`(()=>{const L=[${P(0,1,16)}],h=${P(-3,0,1)};h.down=true;const st=advance(L,[h],null,2,{});return st.bcut;})()`);ok('Low ceiling: a 16 held at 16 is counted',m===1,m);
   e("BOSS=Object.assign({},BOSSES.flat)");const f=e(`(()=>{const L=[${P(0,1,2)}],h=${P(-3,0,1)};h.down=true;const st=advance(L,[h],null,2,{});return st.bcut;})()`);ok('Flat rate: a plain pin (Growth 2) is not held back',f===0,f);e('BOSS=null');}
  // ---- the score bar below zero ----
  {e("run.target=90;goalBar(-51)");ok('a negative total reads −51 with a red bar',e("$('tot').textContent")==='−51'&&e("$('goal').classList.contains('debt')")&&parseFloat(e("$('fill').style.width"))>50);e("goalBar(10)");ok('back above zero, the bar is the normal one',!e("$('goal').classList.contains('debt')"));}
  // ---- claw: no dead picks at L2 ----
  {const r=JSON.parse(e(`JSON.stringify((()=>{run.rack=run.rack.map(()=>({t:'plain',lv:1,pw:[]}));const bad=[];for(let i=0;i<400;i++){for(const p of rollPrizes())if(p.lv>1&&['kick','respot','doubles','head','fuse','runaway'].includes(p.t))bad.push(p.t);}return bad;})())`));
    ok('the claw never offers Kickback, Re-spot, or Doubles (with no points pin) at L2',r.length===0,r.join());}
  // ---- misses advance two rows (?miss=grow: one) ----
  {const q=`(()=>{const L=[${P(0,0,2)},${P(2,0,2)}];const st=advance(L,[],null,2,{});return st.kept.map(p=>p.k+':'+p.v).join();})()`;
   ok('a miss advances the board one row (Josh, 13:23: back to one row)',e(q)==='1:4,1:4',e(q));
   const e2=open('?miss=two&guide=off');await wait(250);e2('BOSS=null;run.cond=null');ok('?miss=two: two rows, grows once',e2(q)==='2:4,2:4',e2(q));
   ok('a hit still advances one row',e(`(()=>{const L=[${P(0,0,2)}],h=${P(-3,0,1)};h.down=true;return advance(L,[h],null,2,{}).kept[0].k;})()`)===1);}
  // ---- special pins come back to their own spot (?return=back; random spots are the default again since 15 December) ----
  {const e=open('?return=back&guide=off');await wait(250);e("BOSS=null;run.cond=null;");e("run.rack=run.rack.map(()=>({t:'plain',lv:1,pw:[]}));run.rack[5]={t:'rent',lv:1,pw:[]};");
   const r=JSON.parse(e(`JSON.stringify((()=>{const it=run.rack[5],f=mkPin(2,2,1,it);f.down=true;const st=advance([],[f],null,2,{});const q=st.fresh.find(p=>p.item===it);return[q.c,q.k,START[5][0],0];})())`));
   ok('a Rent pin that falls comes back on the back row, in its own column, when that spot is free',r[0]===r[2]&&r[1]===r[3],JSON.stringify(r));
   const b=JSON.parse(e(`JSON.stringify((()=>{const it=run.rack[5],f=mkPin(2,2,1,it);f.down=true;const blk=mkPin(START[5][0],-1,2);blk.k=-1;blk.y=rowY(-1);const st=advance([blk],[f],null,2,{});const q=st.fresh.find(p=>p.item===it);return[q.c,q.k,START[5][0],0];})())`));
   ok('…and somewhere else when its spot is taken',!(b[0]===b[2]&&b[1]===b[3]),JSON.stringify(b));
   const e3=open('?guide=off');await wait(250);e3("BOSS=null;run.cond=null;run.rack=run.rack.map(()=>({t:'plain',lv:1,pw:[]}));run.rack[5]={t:'rent',lv:1,pw:[]};");
   let same=0;for(let i=0;i<12;i++){const c=JSON.parse(e3(`JSON.stringify((()=>{const it=run.rack[5],f=mkPin(2,2,1,it);f.down=true;const q=advance([],[f],null,2,{}).fresh[0];return[q.c,q.k,START[5][0],START[5][1]];})())`));if(c[0]===c[2]&&c[1]===0)same++;}
   ok('by default (15 December) it lands anywhere, as on 11 December',same<12,same);}
  // ---- what each ball earned ----
  {const h=e(`ballBreak({nPins:3,pinSum:12,notes:['Echo +8','Rent +5','Fare +$1','Re-spot'],nScore:3,cost:4})`);
   ok('the breakdown names the pins, each add and the red line, and leaves out cash',/3 pins <b>12<\/b>/.test(h)&&/Echo <b>\+8/.test(h)&&/Rent <b>\+5/.test(h)&&/red line <b class="neg">−4/.test(h)&&!/Fare|Re-spot/.test(h),h);
   e("g.frames[0].balls=[24];g.frames[0].marks=['X'];g.frames[1].balls=[-8];g.frames[1].marks=['-'];g.frame=2;board()");
   const cells=e("[...document.querySelectorAll('#board .cell')].slice(0,2).map(c=>c.textContent).join('|')");ok('the frame boxes show points (−8 below zero)',cells==='24|−8',cells);
   const e4=open('?tally=old&guide=off');await wait(250);e4("g.frames[0].balls=[24];g.frames[0].marks=['7'];g.frame=1;board()");ok('?tally=old: pin counts as on 11 December',e4("document.querySelector('#board .cell').textContent")==='7');}
  // ---- level 1's cabinet: two gear, buy one ----
  {const r=JSON.parse(e(`JSON.stringify((()=>{run.cash=30;run.game=0;run.gear={};run.gearOffer=null;run.gearOffer2=null;rollOffers();composeOffers();const a=run.gearOffer,b=run.gearOffer2;const two=!!a&&!!b&&a.t!==b.t;
      const why=shopBuyGear(b);const both=a.bought&&b.bought&&!!run.gear[b.t]&&!run.gear[a.t];run.game=1;rollOffers();const still=!!run.gearOffer2&&run.gearOffer2.bought;run.game=2;rollOffers();return{two,why,both,still,l2:!run.gearOffer2&&!!run.gearOffer&&!run.gearOffer.bought};})())`));
   ok('level 1: two gear in the cabinet; buying one sells out both; it stays sold out through the level; level 2 has one again',r.two&&r.why===null&&r.both&&r.still&&r.l2,JSON.stringify(r));}
  // ---- Josh's picks of 13:23 ----
  ok('Warm start is out of the condition pool',!e("CONDK.includes('warm')"));
  ok('the frames-left cap rises by level',e("FCAPRISE")===true);
  {e("BOSS=Object.assign({},BOSSES.ceil);run.game=9");const c4=e(`famCap(${P(0,1,2)},PT.plain,{})`);e("run.game=6");const c3=e(`famCap(${P(0,1,2)},PT.plain,{})`);e("BOSS=null");ok('Low ceiling: 16 to level 3, 32 from level 4',c3===16&&c4===32,c3+' '+c4);}
  {e("BOSS=Object.assign({},BOSSES.bare)");const r=JSON.parse(e(`JSON.stringify((()=>{const F=[${[[0,3],[-1,2],[1,2],[-2,1],[0,1],[2,1],[-3,0],[-1,0],[1,0],[3,0]].map(([c,k])=>P(c,k,8)).join(',')}];F.forEach(p=>p.down=true);const st=advance([],F,null,2,{strike:true,sseed:2});return{vs:st.fresh.map(p=>p.v),bared:st.bared};})())`));e("BOSS=null");
   ok('Bare rack: a strike brings every pin back worth 1, and the ball notes it',r.vs.every(v=>v===1)&&r.bared>0,JSON.stringify(r));}
  ok('Bare rack has a crest and an intro picture',!!e("bossIcon('bare')&&bossCrest('bare')&&BOSSPIC.bare&&BOSSUI.bare.rule"));
  ok('a card reads a bare Growth 4 as Grows ×4 a frame',/Grows ×4 a frame/.test(e("rich('Growth 4, up to 32.')"))&&/Growth \+1/.test(e("rich('Growth +1')")));
  ok('no page errors',errs.length===0,errs.join('\n'));
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
