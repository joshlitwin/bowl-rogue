var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The throw's cancel, the way back to the menu and the run-length picker (3 December). Through the page's code under jsdom; real touch is not exercised.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];let n=0,fails=0;
const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined?'  '+JSON.stringify(x):''));if(!c)fails++;};
const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e).slice(0,300)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/bowl-rogue/labs/advancing-ten-pin/'});const ev=s=>dom.window.eval(s);
setTimeout(()=>{ev("if(!$('intro').hidden)$('introGo').click();");
  ok('aiming: no cancel button',ev("$('unready').hidden&&!g.ready"));
  ev("throwBall()");ok('READY pressed, the needle live: the cancel button shows',ev("g.ready&&!$('unready').hidden"));
  ev("$('unready').click()");ok('cancel: back to aiming, nothing thrown',ev("!g.ready&&g.mode==='aim'&&$('unready').hidden&&g.frames[0].balls.length===0"));
  ev("throwBall()");ev("throwBall()");ok('READY then THROW still throws as before',ev("g.mode==='roll'&&$('unready').hidden"));
  ok('Your rack has Menu',!!ev("$('rackMenu')"));
  ok('Menu goes to the cover (the repo root)',ev("new URL('../../',location.href).href")==='https://x.test/bowl-rogue/');
  // the run length picker (3 December): off under jsdom, so switched on here
  ok('main game: a family run, records kept (not the lab)',ev("run.fam===1&&!PINSQ&&!run.len"));
  ev("lenPickOn=()=>true;askRun(true)");ok('picker: three choices, 12/18/24 games with every third red, Back offered',ev("!$('lenSheet').hidden&&[...$('lenOpts').children].map(b=>b.querySelectorAll('u').length+':'+b.querySelectorAll('u.bs').length).join()==='12:4,18:6,24:8'&&!$('lenBack').hidden"));
  ev("$('lenBack').click()");ok('Back keeps the run',ev("$('lenSheet').hidden&&g.mode==='roll'"));
  ev("askRun(true);$('lenOpts').children[1].click()");ok('six bosses: a new 18-game run with six bosses, remembered for next time',ev("$('lenSheet').hidden&&run.len===6&&TARGETS.length===18&&run.bosses.length===6&&run.game===0&&localStorage.getItem('advten-len2')==='6'&&lenLast()===6"));
  ev("askRun(false)");ok('the last pick is lit; no Back at the start',ev("$('lenOpts').children[1].classList.contains('on')&&$('lenBack').hidden"));
  ev("$('lenOpts').children[0].click()");ok('four bosses: twelve games, no len saved on the run',ev("run.len===undefined&&TARGETS.length===12"));
  ev("PROG.recs=undefined;PROG.rec={game:3,ball:50,run:500};");
  ok('records by length: six and eight keep their own, four keeps the old one',ev("const r=Object.assign({},run,{len:6,done:false,tot:{pts:900,best:80,balls:3}});const out=progCommit(r,false);PROG.rec.run===500&&PROG.recs[6].run===900&&recOf(PROG,8).run===0&&out.nb.run"));
  ok('no page errors',errs.length===0,errs.slice(0,2));console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);},400);
