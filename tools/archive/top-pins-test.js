var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Top pins (Josh, 18 December, 07:01): checks the run's top pins under jsdom in the main game (labs/archive/grown-pins/).
// What a special pin earns (its own value when it falls, plus what its rules paid; plain pins, gear and cash don't count), that a pair counts as one
// pin under its two-rule name, that run.top rides in the run save and comes back on reload, that Run over and League champions show at most three
// (none when nothing scored), and the Results log's top_pins column. Real touch input is not covered.
// usage: node tools/top-pins-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/archive/grown-pins/index.html'),'utf8');const errs=[];
function open(store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/archive/grown-pins/',beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);}});
  const ev=s=>dom.window.eval(s);ev.store=()=>{const o={},S=dom.window.localStorage;for(let i=0;i<S.length;i++)o[S.key(i)]=S.getItem(S.key(i));return o;};return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+x:''));if(!c)fails++;};
const THROW="g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();{let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);}g.mode='settle';resolve();{let s=0;while(g.mode==='step'&&s++<10)stepAnim(1);}";
(async()=>{
  const e=open();await wait(300);
  // 1. scoring: a Foul line + Parachute pair standing, two front-row pins down (one a Kingpin... no: plain and Spare change), a plain pin down
  const r1=e(`(()=>{run.top={};const F=LK(),it={t:'foul',lv:1,t2:'breakaway',lv2:1,pw:[]},sp={t:'spare',lv:1,pw:[]};
    const foul=mkPin(0,1,4,it),a=mkPin(-1,F,2,{t:'plain',lv:1,pw:[]}),b=mkPin(1,F,4,sp),c=mkPin(2,0,8,{t:'plain',lv:1,pw:[]});[a,b,c].forEach(p=>p.down=true);
    BOSS=null;const r=scoreAdv([a,b,c],[foul],{},{ball:1,max:10});topScored(r,[a,b,c]);return JSON.stringify({notes:r.notes,pts:r.pts,top:run.top,name:ruleName(it)});})()`);
  const o1=JSON.parse(r1);console.log('  '+JSON.stringify(o1.notes)+' pts '+o1.pts);
  const fl=o1.notes.map(n=>/^Foul line \+(\d+)$/.exec(n)).find(Boolean);
  ok('a pair counts under its two-rule name ("'+o1.name+'") and earns what its rule paid',fl&&o1.top[o1.name]&&o1.top[o1.name].n===+fl[1],JSON.stringify(o1.top));
  ok('a special pin that falls earns its own value (Spare change, worth 4)',o1.top['Spare change']&&o1.top['Spare change'].n===4,JSON.stringify(o1.top));
  ok('plain pins earn nothing',Object.keys(o1.top).every(k=>k!=='Plain'));
  // 2. gear and cash don't count: Headliner pays on the best pin, Fare pays cash
  const r2=e(`(()=>{run.top={};const F=LK(),k=mkPin(0,F,8,{t:'toll',lv:1,pw:[]});k.down=true;const r=scoreAdv([k],[],{headline:1},{ball:1,max:10,cashLeft:3});topScored(r,[k]);return JSON.stringify({notes:r.notes,top:run.top});})()`);
  const o2=JSON.parse(r2);console.log('  '+JSON.stringify(o2.notes));
  ok('Headliner (gear) and Fare (cash) add nothing: the Fare pin earns its own value only',Object.keys(o2.top).length===1&&o2.top[Object.keys(o2.top)[0]].n===8,JSON.stringify(o2.top));
  // 3. a played run: balls thrown with special pins on the rack; the figures add up and only rack names appear
  e(`newRun();run.rack[0]={t:'king',lv:1,gain:0,pw:[]};run.rack[2]={t:'foul',lv:1,gain:0,pw:[],t2:'breakaway',lv2:1};run.rack[5]={t:'spare',lv:2,gain:0,pw:[]};run.rack[7]={t:'shield',lv:1,gain:0,pw:[]};run.rack[9]={t:'echo',lv:1,gain:0,pw:[]};run.target=99999;startGame();if(!$('intro').hidden)$('introGo').click();`);
  for(let i=0;i<8;i++){e(`if(g.mode==='aim'){${THROW}}`);await wait(5);}
  const top=JSON.parse(e('JSON.stringify(topOf(run))')),names=JSON.parse(e('JSON.stringify(run.rack.map(ruleName))'));
  console.log('  after 8 balls: '+e('topLine(run)')+'  (run total '+e('run.tot.pts')+')');
  ok('a played run credits some special pins',top.length>0);
  ok('every name is a rack pin\'s name, none plain',top.every(o=>names.includes(o.nm)&&o.nm!=='Plain'),JSON.stringify(top));
  ok('at most three, best first',top.length<=3&&top.every((o,i)=>!i||top[i-1].n>=o.n));
  // 4. the save keeps it: reload and compare
  e("saveRun('aim')");const st=e.store(),before=e('JSON.stringify(run.top)');
  const e2=open(st);await wait(300);
  ok('run.top comes back from the save',e2('JSON.stringify(run&&run.top)')===before,e2('JSON.stringify(run&&run.top)'));
  // 5. Run over and League champions show the block
  e("run.end={t:100,target:99999,won:false,boss:null,balls:gameBalls(),prog:null};showOver()");
  const ov=JSON.parse(e(`JSON.stringify({n:$('overTop').querySelectorAll('.topc').length,txt:[...$('overTop').querySelectorAll('.topn')].map(x=>x.textContent),pts:[...$('overTop').querySelectorAll('.toph b')].map(x=>+x.textContent),head:($('overTop').querySelector('.ttag')||{}).textContent,pics:$('overTop').querySelectorAll('.topic img').length})`));
  ok('Run over: "Top pins", one cell a pin, each with its picture, name and points',ov.head==='Top pins'&&ov.n===top.length&&ov.txt.join()===top.map(o=>o.nm).join()&&ov.pts.join()===top.map(o=>o.n).join()&&ov.pics>=top.length,JSON.stringify(ov));
  e("$('over').hidden=true;run.end.won=true;showChamp()");
  ok('League champions: the same three',e("$('champTop').querySelectorAll('.topc').length")===top.length);
  // 6. none scored: nothing shown
  e("run.top={};$('champ').hidden=true;showOver()");
  ok('no special pin scored: no block on Run over',e("$('overTop').innerHTML")===''&&e("getComputedStyle($('overTop')).display")==='none');
  // 7. the Results log's run summary
  const log=e('logText()'),hdr=log.split('\n').find(l=>l.startsWith('run,balls,pairs_owned')),row=log.split('\n')[log.split('\n').indexOf(hdr)+1]||'';
  ok('Results log: the run summary has a top_pins column',hdr&&hdr.endsWith(',top_pins'),hdr);
  ok('  and its row names the run\'s top pins',top.every(o=>row.includes(o.nm+' '+o.n)),row);
  console.log('  '+row);
  ok('no page errors',!errs.length,errs[0]);
  console.log(fails?fails+' FAIL':'all ok');process.exit(fails?1:0);
})();
