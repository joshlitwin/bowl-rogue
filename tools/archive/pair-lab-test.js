var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Pair lab (labs/archive/pair-pins/, 10 December; spec in docs/design/rares/fusing.md): checks the page's own code under jsdom. Its own storage keys,
// the shop's five pins and the drop verbs (Buy, Pair, Level up, Replace pair, Already top level), each half levelling on its own, the clash rules,
// pairs scoring through the same rules as single pins, save and reload, the three kits, ?rackpair=on, Sell on the card, the look switch and the
// Results log's new columns. Touch input is not covered (drops are the shop's verbs, called directly). usage: node tools/pair-lab-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/archive/pair-pins/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/archive/pair-pins/'+(qs||''),beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);}});
  const ev=s=>dom.window.eval(s);ev.store=()=>{const o={},S=dom.window.localStorage;for(let i=0;i<S.length;i++)o[S.key(i)]=S.getItem(S.key(i));return o;};return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined?'  '+x:''));if(!c)fails++;};
const THROW="g.sx=0;g.ex=0;g.bx=0;g.bend=0;g.ready=true;g.phase=.25;throwBall();{let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);}g.mode='settle';resolve();{let s=0;while(g.mode==='step'&&s++<10)stepAnim(1);}";
const P=(c,k,v,t,t2,lv,lv2)=>`mkPin(${c},${k},${v},{t:'${t||'plain'}',lv:${lv||1},${t2?`t2:'${t2}',lv2:${lv2||1},`:''}pw:[]})`;
(async()=>{
  // ---- storage: the game's keys are never touched ----
  const GAME={'advten-save':'{"keep":1}','advten-progress':'{"keep":2}','advten-log':'[{"keep":3}]'};
  {const e=open('',GAME);await wait(250);e(THROW);await wait(30);e("run.cash=30;rollOffers();showShop()");const st=e.store();
    ok('the lab saves under advten-pair-save',!!st['advten-pair-save']&&e("SAVE==='advten-save'&&LSX.key(SAVE)==='advten-pair-save'"));
    ok('the game\'s save, progress and log are untouched',st['advten-save']===GAME['advten-save']&&st['advten-progress']===GAME['advten-progress']&&st['advten-log']===GAME['advten-log']);
    ok('every key it wrote is advten-pair-',Object.keys(st).filter(k=>!GAME[k]).every(k=>k.startsWith('advten-pair-')),Object.keys(st).join(' '));
    ok('four bosses, twelve games, no length question',e("TARGETS.length===12&&run.bosses.length===4&&!lenPickOn()"));
    ok('a lab run: no records, the whole shop',e("run.fam===1&&gate()===null&&progCommit(Object.assign({},run,{done:false}),false)===null"));}
  // ---- the shop ----
  const e=open();await wait(250);
  {let types=0,rules=0,bad=0,five=0;for(let i=0;i<40;i++){e('run.game=0;run.cash=99;rollOffers()');const o=JSON.parse(e('JSON.stringify(run.pinOffers.map(o=>o.t))'));if(o.length===5)five++;
      o.forEach((t,j)=>{if(j<3&&!e(`PWK.has('${t}')`))types++;if(j>=3&&e(`PWK.has('${t}')`))rules++;if(['crowd','savings','tap','plain'].includes(t)||e(`!!PINS['${t}'].gone`))bad++;});}
    ok('five pins a shop: three pin types, then two former powers',five===40&&types===120&&rules===80,`${five} ${types} ${rules}`);
    ok('no power dish; no Crowd, Savings or Untouched',bad===0&&e('run.powOffers.length===0'));}
  ok('ten former powers are pins, each power\'s stacking line its level table',e("PWRULE.length===10&&PWRULE.every(k=>PINS[k]&&!PINS[k].gone&&PINS[k].cost===POWERS[k].cost&&pinText(k,3)===POWERS[k].text(3))")&&e("pinText('lantern',2).includes('1½ spaces')&&pinText('head',3).includes('16')&&pinText('slow',3).startsWith('Never advances')"));
  ok('Rent pin grows here (the old Rent pin\'s "never grows" is gone)',e("!ptItem({t:'rent',lv:1}).fixed&&gxOf({item:{t:'rent',lv:1}})===2"));
  // drop verbs
  const V=(k,it)=>e(`(v=>v.verb+(v.gold?':gold':'')+(v.teal?':teal':'')+(v.bad?':'+v.bad:''))(pairVerdict('${k}',${it}))`);
  ok('plain pin: Buy',V('runner',"{t:'plain',lv:1}")==='Buy');
  ok('one rule, another type: Pair (teal)',V('fuse',"{t:'runner',lv:2}")==='Pair:teal');
  ok('a power pin pairs with a pin type',V('bomb',"{t:'huddle',lv:1}")==='Pair:teal'&&V('huddle',"{t:'lantern',lv:1}")==='Pair:teal');
  ok('same rule: Level up (gold)',V('runner',"{t:'runner',lv:2}")==='Level up:gold');
  ok('same rule as a pair\'s second half: Level up',V('fuse',"{t:'runner',lv:1,t2:'fuse',lv2:2}")==='Level up:gold');
  ok('level 3: Already top level',V('fuse',"{t:'runner',lv:1,t2:'fuse',lv2:3}")==='Already top level:top');
  ok('a pair of two other types: Replace pair',V('glass',"{t:'runner',lv:1,t2:'fuse',lv2:1}")==='Replace pair');
  ok('two counting pins don\'t pair',V('trophy',"{t:'veteran',lv:1}")==='These two don’t pair:xp');
  // buying through the shop's verb
  e("run.cash=40;run.rack[4]={t:'huddle',lv:1,gain:0,pw:[]};run.pinOffers=[{kind:'pin',t:'bomb',name:'Bomb pin',cost:5,bought:false},{kind:'pin',t:'bomb',name:'Bomb pin',cost:5,bought:false},{kind:'pin',t:'huddle',name:'Huddle pin',cost:4,bought:false},{kind:'pin',t:'runner',name:'Runner pin',cost:6,bought:false},{kind:'pin',t:'bomb',name:'Bomb pin',cost:5,bought:false}];composeOffers();showShop()");
  ok('Pair: costs the dropped pin\'s price, keeps the old rule and level',e("shopPlacePin(0,4)===null&&run.rack[4].t==='huddle'&&run.rack[4].t2==='bomb'&&run.rack[4].lv2===1&&run.cash===35"));
  ok('the shop line reads "paired Huddle+Bomb $5 at 5"',e("run.seen.includes('paired Huddle+Bomb $5 at 5')"),e("run.seen.slice(-1)[0]"));
  e("shopPlacePin(1,4)");ok('each half levels on its own: Bomb half to L2',e("run.rack[4].lv===1&&run.rack[4].lv2===2&&run.seen.includes('levelled Bomb half to L2 $5 at 5')"));
  e("shopPlacePin(2,4)");ok('and the Huddle half',e("run.rack[4].lv===2&&run.rack[4].lv2===2"));
  ok('famP reads the Bomb half as two Bombs',e("famP(run.rack[4]).bomb===2&&!famP(run.rack[4]).huddle"));
  e("shopPlacePin(3,4)");ok('a pin dropped on a pair of two others replaces it',e("run.rack[4].t==='runner'&&!run.rack[4].t2&&run.rack[4].lv===1&&run.seen.some(x=>x.startsWith('replaced pair Huddle+Bomb with Runner'))"));
  e("shopUndo()");ok('Undo puts the pair back',e("run.rack[4].t==='huddle'&&run.rack[4].t2==='bomb'&&run.rack[4].lv===2"));
  // the readout while dragging (judge through the counter's own code is internal; the verdict is what it shows)
  e("run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:3};");ok('a drop on a level-3 half is refused',e("shopPlacePin(4,4)==='top'"));
  // ---- clash rules ----
  ok('never advances wins (Anchor + Runner)',e("ptItem({t:'runner',lv:1,t2:'anchor',lv2:1}).step===0&&ptItem({t:'anchor',lv:1,t2:'runner',lv2:1}).step===0"));
  ok('growth: the higher of the two (Runner 4 + Glass 3)',e("gxOf({item:{t:'glass',lv:1,t2:'runner',lv2:1}})===4"));
  ok('levels raise a half\'s growth (Glass L3 = 5 beats Runner L1)',e("gxOf({item:{t:'glass',lv:3,t2:'runner',lv2:1}})===5"));
  ok('value limit: the higher (Glass 81 with Quick 64)',e("famCap(mkPin(0,1,1,{t:'glass',lv:1,t2:'quick',lv2:1,pw:[]}),ptItem({t:'glass',lv:1,t2:'quick',lv2:1}),{})===81"));
  ok('Quick and Lantern add on top (Runner + Quick L2 grows 6)',e("growthOf(mkPin(0,1,1,{t:'runner',lv:1,t2:'quick',lv2:2,pw:[]}),[])===6"));
  e('BOSS=null;run.cond=null');
  // Runner + Slow: two rows every 2nd frame
  ok('Runner + Slow advances two rows every second frame',e("(()=>{let b=[mkPin(0,0,1,{t:'runner',lv:1,t2:'slow',lv2:1,pw:[]})];const rows=[];for(let n=0;n<4;n++){const st=advance(b,[],()=>.5,n+2,{gear:{},misses:0});b=st.kept;rows.push(b[0]?b[0].k:'x');}return rows.join()==='0,2,2,4'||rows.join()==='2,2,4,4';})()"),e("(()=>{let b=[mkPin(0,0,1,{t:'runner',lv:1,t2:'slow',lv2:1,pw:[]})];const rows=[];for(let n=0;n<4;n++){const st=advance(b,[],()=>.5,n+2,{gear:{},misses:0});b=st.kept;rows.push(b[0]?b[0].k:'x');}return rows.join();})()"));
  // ---- pairs score through the same rules ----
  const sc=(fell,left)=>JSON.parse(e(`(()=>{const F=[${fell}],L=[${left}];F.forEach(p=>p.down=true);return JSON.stringify(scoreAdv(F,L,{},{ball:3,max:10}));})()`));
  {const r=sc([P(0,2,4,'huddle','bomb'),P(-1,2,1),P(1,2,1),P(0,1,1)].join(','),P(3,0,2));ok('Huddle half pays its Mult in a pair',r.notes.includes('Huddle +1 Mult'),r.notes.join(' / '));}
  {const r=sc(P(0,2,8,'glass','shield'),'');ok('Glass + Shield: the pin carries a Shield',e("mkPin(0,1,1,{t:'glass',lv:1,t2:'shield',lv2:2,pw:[]}).shield===2"));}
  {const r=sc([P(0,2,2,'echo','bomb'),P(-1,2,4)].join(','),P(3,0,2));ok('Echo half counts its neighbours again',r.notes.some(n=>/^Echo \+4/.test(n)),r.notes.join(' / '));}
  ok('Runner + Fuse: crossing after a hit doubles the standing pins, free',e("(()=>{const f=mkPin(0,3,8,{t:'runner',lv:1,t2:'fuse',lv2:1,pw:[]}),o=mkPin(2,1,4,{t:'plain',lv:1,pw:[]}),h=mkPin(-2,0,1,{t:'plain',lv:1,pw:[]});h.down=true;const st=advance([f,o],[h],()=>.5,3,{gear:{},misses:0});return st.fused&&st.broke.includes(f)&&st.costs[0]===0&&st.kept.find(p=>p.item===o.item).v===16;})()"));
  ok('Gutter + Lantern: on a gutter ball it falls and its neighbours pay',(r=>r.notes.some(n=>/^Gutter pin \+/.test(n)))(JSON.parse(e(`JSON.stringify(scoreAdv([],[${P(0,2,2,'gutter','lantern')},${P(1,2,8)}],{},{ball:2,max:10,gutter:true}))`))));
  ok('Gutter + Lantern: its neighbours grow by one more while it stands',e(`(()=>{const a=${P(0,2,2,'gutter','lantern')},b=${P(1,2,2)};return growthOf(b,[a,b])===3;})()`));
  // ---- a played ball with a pair on the rack, through the lane ----
  {const k=open('?kit=cluster');await wait(250);
    ok('kit cluster: Huddle + Bomb on the 5 pin',k("run.kit==='cluster'&&run.rack[4].t==='huddle'&&run.rack[4].t2==='bomb'&&g.pins.some(p=>p.kind==='huddle+bomb')"));
    for(let b=0;b<6&&k("g.mode==='aim'");b++)k(THROW);
    ok('balls play with a pair on the board, no errors',k('LOG.length>0')&&!errs.length,errs[0]);
    k("var hb=mkPin(0,1,4,run.rack[4]);hb.down=true;hb.boom=1;var vv=[mkPin(-1,1,2),mkPin(1,1,2),mkPin(0,0,2)];vv.forEach(p=>{p.down=true;p.blast=1;});var rr=scoreAdv([hb].concat(vv),[mkPin(3,0,1)],{},{ball:2,max:10});");
    ok('rules fired are tagged by pair',k("rulesFired(rr,[hb].concat(vv),[],null)").includes('[Huddle+Bomb]'),k("rulesFired(rr,[hb].concat(vv),[],null)"));
    ok('the log has rules_fired and card_taps, and a pairs-by-run table',k("/,kit,rules_fired,card_taps\\n/.test(logText())&&/\\nPairs by run\\./.test(logText())&&logText().includes('huddle+bomb')"));
    k("peek(g.pins.find(p=>p.kind==='huddle+bomb')||g.pins[0]);peekOff();peek(g.pins[1]);");ok('lane card taps are counted',k('TAPS.lane===2'));
    ok('the lane card shows both rules, with swatches and pips',k("(()=>{peek(g.pins.find(p=>p.kind==='huddle+bomb'));const h=$('laneInfo').innerHTML;return /Huddle \\+ Bomb/.test(h)&&(h.match(/class=\"sw\"/g)||[]).length===2&&(h.match(/class=\"lp\"/g)||[]).length===2;})()")||k("!g.pins.some(p=>p.kind==='huddle+bomb')"));
    ok('kit run keeps its own save',!!k.store()['advten-pair-kit-save']&&!k.store()['advten-pair-save']);}
  for(const [kit,i,a,b] of [['crossing',0,'runner','fuse'],['gutterfarm',4,'gutter','lantern']]){const k=open('?kit='+kit);await wait(200);ok('kit '+kit+': '+a+' + '+b,k(`run.rack[${i}].t==='${a}'&&run.rack[${i}].t2==='${b}'&&run.kit==='${kit}'`));}
  // ---- save and reload ----
  {const a=open();await wait(250);a("run.rack[2]={t:'glass',lv:2,gain:0,pw:[],t2:'shield',lv2:3};g.pins=boardStart(run.rack);saveRun('aim')");const st=a.store();
    const b=open('',st);await wait(250);ok('a pair survives a reload, levels and all',b("run.rack[2].t==='glass'&&run.rack[2].lv===2&&run.rack[2].t2==='shield'&&run.rack[2].lv2===3&&g.pins.some(p=>p.kind==='glass+shield'&&p.shield===3)"));}
  // ---- rackpair, Sell, the look switch, the card ----
  {const r=open('?rackpair=on');await wait(250);r("run.cash=10;run.rack[1]={t:'gutter',lv:1,gain:0,pw:[]};run.rack[3]={t:'lantern',lv:2,gain:0,pw:[]};rollOffers();showShop()");
    ok('?rackpair=on: one rack pin onto another for $3; its spot goes plain',r("shopRackPair(3,1)===null&&run.rack[1].t2==='lantern'&&run.rack[1].lv2===2&&run.rack[3].t==='plain'&&run.cash===7"));
    ok('without it, no rack pairing',(x=>x("RACKPAIR===false&&shopRackPair(0,1)==='none'"))(open()));
    ok('Sell on the card: half the rules\' cost, a plain pin left',r("(()=>{const v=pinSellVal(run.rack[1]);const c=run.cash;return shopSellPin(1)===null&&run.rack[1].t==='plain'&&!run.rack[1].t2&&run.cash===c+v&&v===Math.ceil(5/2)+Math.ceil(5*2/2);})()"));
    r("run.rack[6]={t:'runner',lv:1,gain:0,pw:[],t2:'fuse',lv2:1};showShop();COUNTER.full()");
    ok('the counter draws the pair in both materials',r("$('shop').querySelector('.pc[data-k=\"rack\"][data-i=\"6\"] img').src===rackPin(run.rack[6])&&rackPin(run.rack[6])!==counterPin('runner',[])"));
    const before=r("rackPin(run.rack[6])");r("openBuild&&openBuild();$('rackAll').click()");
    ok('the Pair look switch has two choices',r("$('labList').querySelectorAll('button[data-look]').length===2"));
    r("$('labList').querySelector('[data-look=\"band\"]').click()");ok('Body and band: stored, and the pair is drawn again',r("PAIRLOOK==='band'&&LSX.getItem('advten-pairlook')==='band'&&localStorage.getItem('advten-pair-pairlook')==='band'")&&r("rackPin(run.rack[6])")!==before);
    r("$('labDone').click();$('rackSheet').hidden=true;TAPS.shop=0;COUNTER.full()");}
  // ---- a whole run: twelve games through the win card and the shop (buying, pairing, levelling as it can), with a pair made on the way ----
  {const w=open();await wait(250);
    const flow=w(`(()=>{const out={games:0,pairs:0,shops:0,claw:0};let guard=0;const BUY=()=>{for(let n=0;n<6;n++){const oi=run.pinOffers.findIndex(o=>!o.bought&&o.cost<=run.cash);if(oi<0)return;const o=run.pinOffers[oi];
        let i=run.rack.findIndex(it=>rulesOf(it).length===1&&pairVerdict(o.t,it).verb==='Pair');if(i<0)i=run.rack.findIndex(it=>pairVerdict(o.t,it).verb==='Level up');if(i<0)i=run.rack.findIndex(it=>it.t==='plain');if(i<0)return;shopPlacePin(oi,i);}};
      while(guard++<400){if(!$('intro').hidden)$('introGo').click();
        if(!$('shop').hidden){out.shops++;BUY();$('shopNext').click();if(!$('shopNext').closest('#shop')||!$('shop').hidden)$('shopNext').click();continue;}
        if(!$('claw').hidden){out.claw++;break;}
        if(!$('win').hidden){out.games++;$('winNext').click();if(!$('win').hidden)$('winNext').click();continue;}
        if(!$('over').hidden||run.done)break;
        if(g.mode==='aim'){run.target=-1e6;${THROW.replace('g.sx=0;g.ex=0;g.bx=0','g.sx=180;g.ex=180;g.bx=180')}continue;}
        if(g.endWait){g.endWait=0;endGame();continue;}break;}
      out.pairs=run.rack.filter(pairOf).length;out.game=run.game;out.over=!$('over').hidden;out.log=LOG.length;out.shopLine=LOG.some(r=>/paired [A-Z]/.test(r.offers||''));out.won=run.game===TARGETS.length-1&&total()>=run.target;return JSON.stringify(out);})()`);
    const f=JSON.parse(flow);ok('a whole run plays: games won, shops visited, a pair made, no prize counter',f.games>=11&&f.shops>=10&&f.pairs>=1&&f.shopLine&&f.claw===0,flow);}
  ok('no page errors',!errs.length,errs.join('\n'));
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
