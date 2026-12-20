var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The game (labs/advancing-ten-pin/): build attempts (?kit=) and the one-time move from the Pieces Lab's storage, through the page's own code under
// jsdom. Touch input is not covered. usage: node tools/kit-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);}});
  const ev=s=>dom.window.eval(s);ev.store=()=>{const o={},S=dom.window.localStorage;for(let i=0;i<S.length;i++)o[S.key(i)]=S.getItem(S.key(i));return o;};return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined?'  '+x:''));if(!c)fails++;};
const THROW="g.sx=0;g.ex=0;g.bx=0;g.bend=0;g.ready=true;g.phase=.25;throwBall();{let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);}g.mode='settle';resolve();";
(async()=>{
  // every kit names real pieces and starts with them
  for(const k of ['hold','lone','strike']){const e=open('?kit='+k);await wait(150);
    ok(k+': every piece exists',e("(K=>Object.values(K.pins).every(t=>PINS[t])&&Object.values(K.pows).every(a=>a.every(p=>POWERS[p]))&&K.gear.every(x=>GEAR[x])&&BALLOFFERS[K.ball])(KITS[KIT])"));
    ok(k+': rack, gear and ball are set',e("(K=>run.kit===KIT&&Object.entries(K.pins).every(([i,t])=>run.rack[i].t===t)&&Object.entries(K.pows).every(([i,a])=>a.every(p=>run.rack[i].pw.includes(p)))&&K.gear.every(x=>run.gear[x])&&run.hook===K.ball&&run.ball===K.ball&&RB===BALLS[K.ball].rb)(KITS[KIT])"));
    ok(k+': the board carries the kit pins',e("(K=>Object.values(K.pins).every(t=>g.pins.some(p=>p.item.t===t)))(KITS[KIT])"));}
  // its own save; the main run is untouched; the log names the kit; records and totals are left alone
  const A=open('');await wait(150);A(THROW);await wait(50);const main=A.store();ok('main run saved under advten-save',!!main['advten-save']&&!main['advten-kit-save']);
  const B=open('?kit=hold',main);await wait(150);const runs0=B('PROG.runs'),rec0=B('JSON.stringify(PROG.rec)');B(THROW);await wait(50);const sb=B.store();
  ok('kit run saved apart',!!sb['advten-kit-save']&&sb['advten-save']===main['advten-save']);
  ok('log: kit column filled',B("/,condition,kit\\n/.test(logText())&&logText().includes(',Hold and bank\\n')"));
  B("progCommit(run,false)");ok('a kit run leaves records and run counts alone',B('PROG.runs')===runs0&&B('JSON.stringify(PROG.rec)')===rec0);
  const C=open('?kit=hold',sb);await wait(150);ok('reload picks the kit run up',C("run.kit==='hold'&&run.rack[6].t==='peg'&&run.hook==='drop'"));
  const D=open('',sb);await wait(150);ok('the main run still opens without ?kit',D("!run.kit&&run.rack.every(it=>it.t==='plain')"));
  ok('an unknown kit is ignored',(e=>e("KIT===null&&!run.kit"))(open('?kit=nope')));
  // the move from the Pieces Lab
  const lab={'piecelab-progress':JSON.stringify({v:1,met:{flat:1},beat:{},lv:{},wins:0,runs:4,tot:{pts:100,pins:50,strikes:5,cash:9},open:0,rec:{game:9,ball:108,run:900},all:false,ps:{'pow:tap':{o:23,b:1,g:1,w:0}}}),
    'piecelab-log':JSON.stringify([{run:4,game:1,target:70,frame:1,ball:1,net:20}]),'piecelab-off':'["pin:king"]',
    'advten-progress':JSON.stringify({v:1,met:{sweep:1},beat:{sweep:1},lv:{},wins:1,runs:6,tot:{pts:10,pins:5,strikes:1,cash:1},open:3,rec:{game:12,ball:60,run:500},all:false,ps:{'pow:tap':{o:2,b:1,g:1,w:1}}}),
    'advten-log':JSON.stringify([{run:9,game:1,target:70,frame:1,ball:1,net:3}])};
  const M=open('',lab);await wait(150);const ms=M.store(),P=JSON.parse(ms['advten-progress']);
  ok('lab piece counts added to the game counts',P.ps['pow:tap'].o===25&&P.ps['pow:tap'].b===2&&P.ps['pow:tap'].w===1,JSON.stringify(P.ps['pow:tap']));
  ok('milestones joined, records the best of both, track kept',P.met.flat===1&&P.met.sweep===1&&P.beat.sweep===1&&P.rec.game===12&&P.rec.ball===108&&P.rec.run===900&&P.open===3&&P.runs===10&&P.wins===1);
  ok('whole shop stays open, as in the lab',P.all===true&&M('progAll()'));
  ok('lab log and switches carried over',M('LOG[0].run===4')&&M("LABOFF.has('pin:king')")&&ms['advten-lab-off']==='["pin:king"]');
  ok('what the game held before is kept',JSON.parse(ms['advten-before-lab-log'])[0].run===9&&JSON.parse(ms['advten-before-lab-progress']).runs===6);
  ok('the lab keys are left for the Dusk Lab',!!ms['piecelab-progress']);
  const M2=open('',Object.assign({},ms,{'piecelab-log':'[]'}));await wait(150);ok('the move happens once',M2('LOG.length>0&&LOG[0].run===4'));
  ok('a fresh player: nothing moved, starter shop',(e=>e("localStorage.getItem('advten-from-lab')==='1'&&!localStorage.getItem('advten-before-lab-log')"))(open('?progress=on')));
  ok('no page errors',!errs.length,errs.join('\n'));
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);
})();
