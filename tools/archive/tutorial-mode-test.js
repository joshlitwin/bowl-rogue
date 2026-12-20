var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The cover's Tutorial button (?tutorial=1&new=1): a run as a first-time player sees it, kept apart from the real run. Under jsdom with @napi-rs/canvas.
// Checks: its own save, log and tips keys; tips on and reset by new=1; the starter shop; nothing written to advten-progress; the real save untouched;
// and a build attempt (?kit=) no longer writes bosses met or beaten or levels reached (playtest finding, 29 November). Touch input is not covered.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);}});
  const ev=s=>dom.window.eval(s);ev.store=()=>{const o={},S=dom.window.localStorage;for(let i=0;i<S.length;i++)o[S.key(i)]=S.getItem(S.key(i));return o;};ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined?'  '+(typeof x==='string'?x:JSON.stringify(x)):''));if(!c)fails++;};
const WIN="run.target=1;g.frames.forEach(f=>f.balls=[]);g.frames[0].balls=[99];endGame();";
(async()=>{
  // a real player with a run in progress, records, the whole shop open and every tip seen
  const real=open('?progress=on');await wait(250);real("newRun();run.game=4;startGame();run.cash=17;saveRun('aim');PROG.rec.game=9;PROG.all=true;PROG.open=20;progSave();localStorage.setItem('advten-tips',JSON.stringify({seen:{advance:1,redline:1,shop:1},shops:9}));LOG.push({run:run.n,game:5,frame:1});saveLog();");
  const before=real.store();
  const t=open('?tutorial=1&new=1',before);await wait(300);
  ok('the tutorial starts a fresh run at game 1 with no cash',t.J("run.game===0&&run.cash===0&&TUT===true"));
  ok('first-time tips are on and start from nothing',t.J("!TIPS.off&&Object.keys(TIPS.seen).length<=2"),t.J('Object.keys(TIPS.seen)'));
  ok('the shop is the starter shop: no track pieces open, the All pieces switch off',t.J("!progAll()&&PROG.open===0&&!isOpen('pow','lantern')&&isOpen('pow','quick')"));
  t("saveRun('aim');"+WIN+"$('winNext').click();");
  ok('its first shop offers only starter pieces',t.J("run.offers.filter(o=>o.kind==='pin'||o.kind==='pow').every(o=>STARTER[o.kind].includes(o.t))&&!run.offers.some(o=>o.kind==='ball'||o.kind==='gear')"),t.J("run.offers.map(o=>o.kind+':'+o.t)"));
  const after=t.store();
  ok('the real run, records, progress and tips are untouched',after['advten-save']===before['advten-save']&&after['advten-progress']===before['advten-progress']&&after['advten-tips']===before['advten-tips']&&after['advten-log']===before['advten-log']);
ok('the tutorial keeps its own save and tips',!!after['advten-tut-save']&&!!after['advten-tut-tips']);
  const t2=open('?tutorial=1',after);await wait(300);ok('reopening without new=1 continues the tutorial run where it was (its first shop)',t2.J("!$('shop').hidden&&run.game===0&&run.cash>0"),t2.J('[run.game,run.cash]'));
  const r2=open('?progress=on',after);await wait(300);ok('the real game still opens the real run (game 5, $17)',r2.J("run.game===4&&run.cash===17"),r2.J('[run.game,run.cash]'));
  // a build attempt no longer writes bosses or levels
  const k=open('?kit=strike&progress=on');await wait(300);k("run.game=2;startGame();if(!$('intro').hidden)$('introGo').click();"+WIN+"run.game=3;startGame();");
  ok('a build attempt leaves bosses met and beaten and levels reached alone',k.J("Object.keys(PROG.met).length===0&&Object.keys(PROG.beat).length===0&&Object.keys(PROG.lv).length===0&&!localStorage.getItem('advten-progress')||JSON.stringify(JSON.parse(localStorage.getItem('advten-progress')).met)==='{}'"),k.J("[PROG.met,PROG.beat,PROG.lv]"));
  ok('no page errors',errs.length===0,errs.slice(0,2));
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();
