var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Rake doubles, Crown fires, and the pin tiers and prices (Josh, 19 December, from Mara's audit: docs/playtests/2026-12-19-pin-tiers/reports/mara.md).
// Checks labs/archive/grown-pins/ under jsdom: Rake's cards and multipliers (L1 twice, L2 three times, L3 three times and twice a game, up to each pin's limit),
// an L3 Rake's first fall kept across a save and reload, Crown scoring from a value of 8, and the moved tiers and prices with their sell-back.
// Touch input is not covered. usage: node tools/rake-crown-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/archive/grown-pins/index.html'),'utf8');const errs=[];
function open(store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/archive/grown-pins/?len=4',beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);}});
  const ev=s=>dom.window.eval(s);ev.store=()=>{const o={},S=dom.window.localStorage;for(let i=0;i<S.length;i++)o[S.key(i)]=S.getItem(S.key(i));return o;};return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+x:''));if(!c)fails++;};
const P=(c,k,v,t,lv)=>`mkPin(${c},${k},${v},{t:'${t||'plain'}',lv:${lv||1},pw:[]})`;
// one ball: a Rake (level lv) falls with a plain pin beside it; a plain pin worth v stands in row 3. r1: the Rake has raked once this game
const RAKE=(lv,v,r1)=>`(()=>{const R=${P(0,3,2,'rake',lv)},h=${P(1,3,1)},s=${P(3,3,v)};R.down=true;h.down=true;
  const st=advance([s],[R,h],()=>.5,3,Object.assign(ruleCtx(false),{gear:{},misses:0,rake1:${r1?'new Set([R.item])':'null'}}));
  const q=st.kept.find(p=>p.item===s.item);return {v:q&&q.v,k:q&&q.k,back:st.fresh.some(p=>p.item===R.item)};})()`;
(async()=>{
  const e=open();await wait(250);e('BOSS=null;run.cond=null');const J=s=>JSON.parse(e('JSON.stringify('+s+')'));
  // ---- Rake ----
  ok('Rake L1 card: doubles, then out for the game',e("pinText('rake',1)")==='When it falls, every standing pin moves to the back row and doubles. Then it’s out for the game.',e("pinText('rake',1)"));
  ok('Rake L2 card: triples',e("pinText('rake',2)")==='When it falls, every standing pin moves to the back row and triples. Then it’s out for the game.',e("pinText('rake',2)"));
  ok('Rake L3 card: triples, out after its second fall',e("pinText('rake',3)")==='When it falls, every standing pin moves to the back row and triples. Then it’s out for the game, after its second fall.',e("pinText('rake',3)"));
  {const a=J(RAKE(1,4)),b=J(RAKE(2,4)),c=J(RAKE(3,4));
    ok('L1: a standing 4 goes to the back row worth 8',a.v===8&&a.k===0,JSON.stringify(a));
    ok('L2: worth 12',b.v===12&&b.k===0,JSON.stringify(b));
    ok('L3: worth 12',c.v===12&&c.k===0,JSON.stringify(c));
    ok('L1 and L2: the Rake is out for the game (it does not come back)',!a.back&&!b.back);
    ok('L3, first fall: the Rake comes back',c.back===true);
    ok('L3, second fall: out for the game, and it still rakes',(r=>!r.back&&r.v===12)(J(RAKE(3,4,true))));}
  ok('up to its limit: a 20 comes back worth 32 at L1, a 32 stays 32',J(RAKE(1,20)).v===32&&J(RAKE(1,32)).v===32);
  ok('a pin in a ball with no Rake still doubles as it advances (the plain board is unchanged)',e(`(()=>{const s=${P(3,3,4)},h=${P(1,3,1)};h.down=true;const st=advance([s],[h],()=>.5,3,Object.assign(ruleCtx(false),{gear:{},misses:0}));return st.kept[0].v===8&&st.kept[0].k===4;})()`));
  // famAfter: the bookkeeping that takes a fallen Rake out for the game
  ok('famAfter: an L1 Rake that falls is out; an L3 Rake raked once, then out on its second fall',J(`(()=>{g.burnt=new Set();g.rake1=new Set();const a={t:'rake',lv:1,pw:[]},b={t:'rake',lv:3,pw:[]};const pa=mkPin(0,3,2,a),pb=mkPin(1,3,2,b);
    famAfter([pa,pb],{notes:[]});const one=[g.burnt.has(a),g.burnt.has(b),g.rake1.has(b)];famAfter([pb],{notes:[]});return one.concat([g.burnt.has(b)]);})()`).join()==='true,false,true,true');
  ok('an L3 Rake paired with Forfeit is out on its first fall',e(`(()=>{g.burnt=new Set();g.rake1=new Set();const it={t:'rake',lv:3,t2:'forfeit',lv2:1,pw:[]};famAfter([mkPin(0,3,2,it)],{notes:[]});return g.burnt.has(it)&&!g.rake1.has(it);})()`));
  // the first rake of an L3 Rake survives a save and reload
  {e("run.rack[2]={t:'rake',lv:3,pw:[]};g.rake1=new Set([run.rack[2]]);g.burnt=new Set();saveRun('aim')");const t=open(e.store());await wait(250);
    ok('save and reload: an L3 Rake that raked once this game is still marked',t("!!(g.rake1&&g.rake1.has(run.rack[2])&&run.rack[2].t==='rake')"));
    ok('ruleCtx carries it to the planner',t("ruleCtx(false).rake1===g.rake1"));}
  // ---- Crown ----
  ok('Crown card: 8 or more',e("pinText('crown',1)")==='On a strike, if its value is 8 or more, it scores 3 times its value.',e("pinText('crown',1)"));
  const CROWN=(v,lv)=>`(()=>{const F=[${P(0,1,v,'crown',lv)}];F.forEach(p=>p.down=true);const r=scoreAdv(F,[],{},{ball:3,max:10});return r.notes.filter(n=>/^Crown/.test(n)).join()+'|'+r.score;})()`;
  ok('Crown at 8 on a strike scores 3 times its value at L1 (8 + Crown +16 = 24), 5 times at L3 (40)',e(CROWN(8,1))==='Crown +16|24'&&e(CROWN(8,3))==='Crown +32|40',e(CROWN(8,1))+' '+e(CROWN(8,3)));
  ok('Crown at 7: nothing',e(CROWN(7,1))==='|7',e(CROWN(7,1)));
  ok('Crown with no strike: nothing',e(`(()=>{const F=[${P(0,1,16,'crown')}];F[0].down=true;const r=scoreAdv(F,[${P(3,0,1)}],{},{ball:3,max:10});return !r.notes.some(n=>/^Crown/.test(n));})()`));
  // ---- tiers and prices ----
  const WANT={spare:'r8',pull:'u6',encore:'r8',respot:'u6',dwood:'r8',furnace:'u6',openf:'r9',foul:'r9',sleeper:'u7',echo:'u7',channel:'u5',runner:'c5',pennant:'r8',target:'c4',runaway:'u5',duckpin:'c4',rake:'r8',crown:'u7'};
  {const got=J(`Object.fromEntries(${JSON.stringify(Object.keys(WANT))}.map(k=>[k,PINS[k].tier+PINS[k].cost]))`);const bad=Object.keys(WANT).filter(k=>got[k]!==WANT[k]);
    ok('tiers and prices as Josh picked them (19 December)',!bad.length,bad.map(k=>k+' '+got[k]+' want '+WANT[k]).join(', '));}
  ok('every moved pin is still sold',e(`${JSON.stringify(Object.keys(WANT))}.every(k=>pinSold(k))`));
  ok('sell-back follows the new prices: Spare change L1 $4, Re-spot L2 $6',e("pinSellVal({t:'spare',lv:1,pw:[]})===4&&pinSellVal({t:'respot',lv:2,pw:[]})===6"));
  ok('the counter names Spare change Rare',/Rare/.test(e("tierTag('spare')")),e("tierTag('spare')"));
  {let n=0,sp=0;for(let i=0;i<60;i++){const L=J('rollPrizes()');if(L.some(p=>e(`PINS['${p.t}'].tier==='r'`)))n++;if(L.some(p=>p.t==='spare'))sp++;}
    ok('the prize case still always holds a rare, and Spare change can be it',n===60&&sp>0,n+' '+sp);}
  ok('no page errors',errs.length===0,errs.join('\n'));
  console.log(fails?fails+' failed':'all ok');process.exit(fails?1:0);
})();
