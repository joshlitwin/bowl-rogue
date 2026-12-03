// The throw's cancel and the way back to the menu (3 December). Through the page's code under jsdom; real touch is not exercised.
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
  ok('no page errors',errs.length===0,errs.slice(0,2));console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);},400);
