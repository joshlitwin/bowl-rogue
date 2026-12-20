var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Grown pins lab (labs/archive/grown-pins/): the first-time tips, rewritten for growth on 11 December (docs/design/grown/tutorial.md). Under jsdom.
// Each lane tip and each shop tip fires at its moment and only once; the shop shows each tip that applies, one after another; ?tips=off (and a driven browser without ?tips=on)
// silences them; Tips again plays them again; no tip line (nor the walkthrough's lines, the scoring help or the lane hint) speaks of Mult, powers, the
// dish or copies; the walkthrough never starts; a whole run with the tips on plays through without a page error.
// Touch input is not covered: the shop's drops are the shop's verbs called directly, the ghost drag is checked as started, not seen.
// usage: node tools/grown-tips-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/archive/grown-pins/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/archive/grown-pins/'+(qs||''),beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);}});
  const ev=s=>dom.window.eval(s);ev.store=()=>{const o={},S=dom.window.localStorage;for(let i=0;i<S.length;i++)o[S.key(i)]=S.getItem(S.key(i));return o;};return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+x:''));if(!c)fails++;};
// in the page: every tip seen but the ones named (and every boss badge), nothing up
const ONLY=(...ks)=>`TIPS.seen={};for(const k of Object.keys(TIPW).concat(['throw','broke','strike','growth','chip:lv','chip:pr','chip:rp']))if(!${JSON.stringify(ks)}.includes(k))TIPS.seen[k]=1;for(const b of Object.keys(BOSSES))TIPS.seen['boss:'+b]=TIPS.seen['bossgo:'+b]=1;tipEnd();tipKey='';SHOPTIPV='';`;
const PLAIN=`run.rack=run.rack.map(()=>newItem('plain'));`;
const LANE=`$('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;BOSS=null;run.cond=null;tipEnd();tipKey='';`;
const SET=list=>`${JSON.stringify(list)}.forEach(([i,v,k])=>{const p=g.pins.find(q=>q.item===run.rack[i]);if(p){p.v=v;p.k=k;p.y=pinY(p);p.b=2;p.w=2;}});`;
const ROLL=`g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();{let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);}g.mode='settle';`;
const OFFERS=list=>`run.pinOffers=${JSON.stringify(list)}.map(([t,c])=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:c,bought:false}));composeOffers();`;
const SHOP=(rack,offers)=>`COUNTER.tipOff();$('shop').hidden=true;run.cash=24;run.game=1;${PLAIN}${rack||''}rollOffers();${OFFERS(offers||[['shield',4],['echo',6],['runner',6],['lantern',5],['forfeit',7]])}showShop();`;
const line=e=>e("$('tipLine').hidden?'':$('tipLine').textContent");
const shopLine=e=>e("$('shopRead').classList.contains('tip')?$('scSign').textContent:''");
const BAD=/Mult|\bpowers?\b(?<!pins’ powers)(?<!Two powers)|\bdish\b|\bcop(y|ies)\b/i;   /* 17 December (plain lines): "two pins’ powers" is Josh's pick */
(async()=>{
  // ---- on, off ----
  {const e=open();await wait(250);ok('under jsdom without ?tips=on the tips are off (the bots and the whole-run tests play untaught)',e('TIPS.off')===true&&e("$('tipLine').hidden"));}
  {const e=open('?tips=off');await wait(250);e(ONLY('worth')+PLAIN+LANE+SET([[0,4,1],[1,8,1]])+'tipsAim()');e(SHOP('',[['runner',3],['glass',5],['huddle',4],['lantern',5],['bench',3]])+'tipsShop()');
    {const r=[e('TIPS.off'),!e('TIP'),line(e)==='',shopLine(e)==='',!e.store()['advten-grown-tips'],e("$('shop').hidden=true;openBuild();$('rackTips').hidden")];ok('?tips=off: no lane tip, no shop tip, nothing stored, Tips again hidden',r.every(Boolean),r.join());}}
  const e=open('?tips=on');await wait(250);
  ok('?tips=on: the tips are on, kept under advten-grown-tips, and the walkthrough does not start',e('TIPS.off')===false&&!e('coachOn()')&&e("LSX.key('advten-tips')")==='advten-grown-tips');
  {const c=open('?tips=on&coach=on&tutorial=1');await wait(250);ok('no walkthrough, even with ?coach=on&tutorial=1',!c('coachOn()')&&c("$('coach').hidden"));}
  // ---- the words ----
  {const all=JSON.parse(e(`JSON.stringify(Object.values(TIPW).concat(Object.values(COACHV),howItems(true).map(s=>s.replace(/<[^>]+>/g,'')),[strikeTip(),freshLine(),'Your rack'],[(()=>{const t=run.thrown;run.thrown=false;hint();const a=$('hint').textContent;run.thrown=true;run.game=0;g.frame=0;hint();const b=$('hint').textContent;run.thrown=t;return a+' '+b;})()]))`));
    const bad=all.filter(s=>BAD.test(s));ok('no tip line, walkthrough line, scoring help or lane hint mentions Mult, powers, the dish or copies ('+all.length+' lines)',bad.length===0,bad.join(' | '));
    const tw=JSON.parse(e('JSON.stringify(TIPW)'));ok('each tip is short (70 characters at most; the shop\'s 80, two lines in its top bar: plain lines, 17 December)',Object.entries(tw).every(([k,s])=>s.length<=(k.startsWith('sh:')?80:70)),Object.entries(tw).filter(([k,s])=>s.length>(k.startsWith('sh:')?80:70)).map(([k])=>k).join(' '));
    ok('pins advance (never step) in every tip',!Object.values(tw).some(s=>/\bstep/i.test(s)));
    for(const [q,re] of [['?tips=on&strike=twice',/counts every pin twice/],['?tips=on&strike=seed',/worth 2\./],['?tips=on',/worth 2\./]]){const s=open(q);await wait(200);ok('the strike tip says what a strike does under '+q,re.test(s('TIPW.strikeShow')));}}
  // ---- the lane: each tip at its moment, once ----
  {e(ONLY('controls')+`run.game=0;startGame();`);ok('run\'s first ball: "'+e('TIPW.controls')+'"',e("TIP&&TIP.k")==='controls'&&line(e)===e('TIPW.controls'));
    e('g.ready=true;tipTick(.05)');ok('READY tapped: the line turns to the needle',line(e)===e('TIPW.needle'));
    e(ROLL);e('tipTick(.05)');ok('the throw ends it',!e('TIP')&&line(e)==='');
    e(`tipEnd();tipKey='';run.game=0;startGame();`);ok('and it never comes again (a new game 1)',e("!TIP||TIP.k!=='controls'"));}
  {e(ONLY('advance')+PLAIN+LANE+ROLL+'resolve()');ok('a ball leaves pins standing: "'+e('TIPW.advance')+'", the advance slowed, ×N drawn',e("TIP&&TIP.k")==='advance'&&line(e)===e('TIPW.advance')&&e("TIP.slow===3&&TIP.draw===drawTipAdvance"));
    e(`{let s=0;while(g.mode==='step'&&s++<20)stepAnim(1);}tipEnd();tipKey='';`+ROLL+'resolve()');ok('not on the next ball',e("!TIP||TIP.k!=='advance'"));}
  const aimTip=(name,ks,setup,k,want)=>{e(ONLY(...ks)+PLAIN+(setup[0]||'')+LANE+(setup[1]||'')+'tipsAim()');const got=e("TIP&&TIP.k"),l=line(e);ok(name+': "'+l+'"',got===k&&l===want,got+' / '+l);
    e(`tipEnd();tipKey='x';`+(setup[1]||'')+'tipsAim()');ok(name+': only once',e(`!TIP||TIP.k!=='${k}'`));};
  aimTip('a standing pin worth more than 1',['worth'],['',SET([[0,4,1],[1,8,1],[2,16,2]])],'worth',e('TIPW.worth'));
  aimTip('a pin on the red-line row',['redline','worth'],['',SET([[0,4,1],[3,32,4]])],'redline',e('TIPW.redline'));
  aimTip('ball 4 and no strike yet',['strike'],['',SET([[0,4,1]])+'g.frame=3;'],'strike',e('TIPW.strikeTell'));
  aimTip('a standing pin with Growth 3 (Glass)',['growth'],[`run.rack[2]=newItem('glass');`,SET([[2,9,1]])],'growth',e('TIPW.grow3'));
  aimTip('a plain pin at the limit',['cap'],['',SET([[1,32,2]])],'cap',e('TIPW.cap'));
  {e(ONLY('onlane')+PLAIN+`run.rack[7]=newItem('lantern');`+LANE.replace("tipEnd();tipKey='';",''));ok('a game opens with a pin that has a rule: "'+line(e)+'", that pin ringed',e('TIP&&TIP.k')==='onlane'&&line(e)===e('TIPW.onlane')&&e('TIP.draw===drawTipOnLane'));
    e(`tipEnd();tipKey='';run.game=2;startGame();`);ok('  only once',e("!TIP||TIP.k!=='onlane'"));}
  {e(ONLY('worth','redline')+PLAIN+LANE+SET([[0,4,1],[3,32,4]])+'tipsAim()');const a=e('TIP&&TIP.k');e('tipsAim()');ok('one tip a ball: the red line first, the number waits for the next ball',a==='redline'&&e('TIP&&TIP.k')==='redline'&&!e("TIPS.seen.worth"));}
  {e(ONLY('strike')+PLAIN+LANE+ROLL+'for(const p of g.pins)p.down=true;resolve()');ok('the first strike, as it happens: "'+e('TIPW.strikeShow')+'", ×2 over the pins coming back',e('TIP&&TIP.k')==='strike'&&line(e)===e('TIPW.strikeShow')&&e('TIP.draw===drawTipStrike'));
    e(`{let s=0;while(g.mode==='step'&&s++<20)stepAnim(1);}tipEnd();tipKey='x';g.frame=4;tipsAim()`);ok('after it, the strike is not told again',e("!TIP||TIP.k!=='strike'"));}
  {e(ONLY()+PLAIN+LANE+SET([[0,4,1],[3,32,4],[1,32,2]])+`run.rack[7]=newItem('lantern');g.frame=5;tipsAim()`);ok('with every tip seen, no lane tip comes',!e('TIP')&&line(e)==='');}
  // ---- the shop: each verb once, the first visit it applies; one a visit ----
  const shopTip=(name,k,rack,offers,more)=>{e(ONLY(k)+SHOP(rack,offers)+(more||'')+'tipsShop()');const t=e("JSON.stringify(COUNTER.tip()&&{k:COUNTER.tip().k,to:COUNTER.tip().to,chip:COUNTER.tip().chip})"),l=shopLine(e);
    ok(name+': "'+l+'" '+t,!!t&&JSON.parse(t||'null')&&JSON.parse(t).k===k&&l===e(`TIPW['${k}']`)&&e(`TIPS.seen['${k}']===1`),t+' / '+l);
    e(`COUNTER.tipOff();SHOPTIPV='';run.game++;$('shop').hidden=true;showShop();tipsShop()`);ok(name+': only once',e(`!COUNTER.tip()||COUNTER.tip().k!=='${k}'`));
    return t&&JSON.parse(t);};
  shopTip('the first shop, a plain rack','sh:buy','',[['runner',3],['glass',5],['huddle',4],['lantern',5],['bench',3]]);
  {const t=shopTip('a counter pin of a type you own','sh:level',`run.rack[5]=newItem('runner');`);ok('  its target is that pin, with the gold ↑L2 chip',t&&t.to===5&&t.chip.join()==='lv,↑L2');}
  {const t=shopTip('a one-rule pin and a different type on the counter','sh:pair',`run.rack[5]=newItem('quick');`);ok('  its target is the one-rule pin, with the teal + chip',t&&t.to===5&&t.chip.join()==='pr,+');}
  {const t=shopTip('two of your own one-rule pins (the counter too dear)','sh:merge',`run.rack[2]=newItem('glass');run.rack[5]=newItem('quick');`,[['shield',40],['echo',60],['runner',60],['lantern',50],['forfeit',70]]);ok('  from one of yours to the other, free',t&&[2,5].includes(t.to));}
  // 18 December (Josh: no tip suggests replacing a pair): with a pair on the rack, the shop shows no replace tip
  {e(ONLY('sh:replace')+SHOP(`run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};`)+'tipsShop()');ok('a pair on your rack: no tip suggests replacing it',!e("COUNTER.tip()&&COUNTER.tip().k==='sh:replace'"));}
  {const t=shopTip('a claw prize on its platform','sh:prize',`run.rack[7]=newItem('tall');run.prize={t:'lantern',lv:2};`,null,`prizeOn();composeOffers();showShop();`);ok('  dragged from the platform (a level up of the Tall? no: the first pin it pairs with or buys onto)',!!t&&t.to>=0);}
  {e(ONLY('sh:buy','sh:pair')+SHOP('',[['runner',3],['glass',5],['huddle',4],['lantern',5],['bench',3]])+'tipsShop()');const a=e('COUNTER.tip()&&COUNTER.tip().k');
    e("COUNTER.tipOff();shopPlacePin(0,0);tipsShop()");ok('every tip that applies, in turn (11 December): buying makes a pair possible, and the pair tip comes in the same visit',a==='sh:buy'&&e("COUNTER.tip()&&COUNTER.tip().k")==='sh:pair');}
  {e(ONLY('sh:pair')+SHOP('',[['runner',3],['glass',5],['huddle',4],['lantern',5],['bench',3]])+'tipsShop()');const none=!e('COUNTER.tip()');e("shopPlacePin(0,0);COUNTER.render();tipsShop()");
    ok('a visit with no tip at its opening gets one once a verb applies (after a buy)',none&&e("COUNTER.tip()&&COUNTER.tip().k")==='sh:pair');}
  {e(ONLY('sh:buy')+SHOP('',[['runner',3],['glass',5],['huddle',4],['lantern',5],['bench',3]])+'tipsShop()');const was=shopLine(e);e("$('shop').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");const stays=shopLine(e)===was;e("COUNTER.tipOff()");
    ok('the shop line stays through a tap (12 December, Josh: hints that vanish at the first tap), goes when a piece is lifted, and the tally comes back',!!was&&stays&&shopLine(e)===''&&!e("$('scHead').classList.contains('held')"));}
  {e(ONLY()+SHOP(`run.rack[5]=newItem('runner');run.rack[2]=newItem('glass');run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};`)+'tipsShop()');ok('with every shop tip seen, none comes',!e('COUNTER.tip()')&&shopLine(e)==='');}
  // ---- Tips again ----
  {e(`$('shop').hidden=true;openBuild();`);const vis=!e("$('rackTips').hidden");e("$('rackTips').click();$('rackTips').click()");
    ok('Tips again (in Your build, two taps) clears every tip, so each comes again',vis&&e("Object.keys(TIPS.seen).length===0")&&e("JSON.parse(localStorage.getItem('advten-grown-tips')).seen&&Object.keys(JSON.parse(localStorage.getItem('advten-grown-tips')).seen).length===0"));}
  {const st=e.store();const r=open('?tips=on',st);await wait(250);r(ONLY('worth')+PLAIN+LANE+SET([[0,4,1]])+'tipsAim()');r("tipEnd()");const st2=r.store();const r2=open('?tips=on',st2);await wait(250);
    ok('seen tips are kept across a reload',r2("TIPS.seen.worth===1"));
    const r3=open('?tips=reset',st2);await wait(250);ok('?tips=reset plays them again',r3("!TIPS.seen.worth"));}
  // ---- a whole run with the tips on: every shop and claw, no errors; the tips that came are in the Results log ----
  {const w=open('?tips=on');await wait(250);
    const flow=w(`(()=>{const out={games:0,shops:0,claw:0};let guard=0;const BUY=()=>{for(let n=0;n<6;n++){const oi=run.pinOffers.findIndex(o=>!o.bought&&o.cost<=run.cash);if(oi<0)return;const o=run.pinOffers[oi];
        let i=run.rack.findIndex(it=>rulesOf(it).length===1&&pairVerdict(o.t,it).verb==='Pair');if(i<0)i=run.rack.findIndex(it=>pairVerdict(o.t,it).verb==='Level up');if(i<0)i=run.rack.findIndex(it=>it.t==='plain');if(i<0)return;shopPlacePin(oi,i);COUNTER.render();tipsShop();}};
      while(guard++<500){if(!$('intro').hidden)$('introGo').click();
        if(!$('shop').hidden){out.shops++;BUY();$('shopNext').click();if(!$('shop').hidden)$('shopNext').click();continue;}
        if(!$('claw').hidden){out.claw++;const C=run.claw;if(!C.took){C.took=C.prizes[0];C.seenFall=true;clawGot(false);}if(!C.placed)clawPut(run.rack.findIndex(it=>!clawVerdict(C.took,it).bad));$('clawGo').click();continue;}
        if(!$('win').hidden){out.games++;$('winNext').click();if(!$('win').hidden)$('winNext').click();continue;}
        if(!$('over').hidden||run.done)break;
        if(g.mode==='aim'){run.target=-1e6;${ROLL}resolve();{let s=0;while(g.mode==='step'&&s++<10)stepAnim(1);}continue;}
        if(g.endWait){g.endWait=0;endGame();continue;}break;}
      out.seen=Object.keys(TIPS.seen).filter(k=>!/^(how|fx|boss|bossgo|chip):/.test(k));return JSON.stringify(out);})()`);
    const f=JSON.parse(flow);ok('a whole run with the tips on: twelve games, every shop and claw, no errors',f.games>=11&&f.shops>=10&&f.claw>=3,flow);
    ok('  the run met the throw, growth and shop tips ('+f.seen.join(' ')+')',['controls','advance','sh:buy'].every(k=>f.seen.includes(k))&&f.seen.filter(k=>/^sh:/.test(k)).length>=3);}
  ok('no page errors',!errs.length,errs.join('\n'));
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
