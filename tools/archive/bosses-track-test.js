var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The run's four bosses on view from the start (Josh, 29 November): the top bar's boss game of each level shows its boss, and the shop shows all four,
// beaten ones dim, the next one ringed, tap one for its rule. Through the page's own code under jsdom. Touch input is not covered.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||'')});const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined?'  '+(typeof x==='string'?x:JSON.stringify(x)):''));if(!c)fails++;};
(async()=>{const e=open('');await wait(250);const J=e.J;
  e("newRun();if(!$('intro').hidden)$('introGo').click();");
  ok('the top bar shows each level\'s boss on its boss game from the first ball',J("(()=>{const im=[...$('title').querySelectorAll('i.boss img')];return im.length===4&&im.every((x,L)=>x.getAttribute('src')===bossIcon(run.bosses[L]));})()"));
  e("run.target=1;g.frames[0].balls=[99];endGame();$('winNext').click();");
  ok('the first shop shows all four bosses in run order, the level 1 boss ringed as next',J("(()=>{const b=[...$('shopResult').querySelectorAll('.bosses button')];return b.length===4&&b.every((x,L)=>x.querySelector('img').getAttribute('src')===bossIcon(run.bosses[L]))&&b[0].classList.contains('next')&&!b[1].classList.contains('next');})()"));
  e("$('shopResult').querySelectorAll('.bosses button')[3].click()");
  ok('tapping the level 4 boss shows its name, its game (12) and its rule on its card',J("(()=>{const t=$('shopInfo').textContent,k=run.bosses[3];return t.includes(BOSSES[k].name)&&t.includes('game 12')&&t.includes(BOSSUI[k].rule.replace(/<[^>]*>/g,'').slice(0,20));})()"),J("$('shopInfo').textContent.slice(0,120)"));
  e("$('shopResult').querySelectorAll('.bosses button')[3].click()");ok('tapping it again closes it',J("$('shopInfo').hidden"));
  e("$('shop').hidden=true;run.game=4;startGame();if(!$('intro').hidden)$('introGo').click();run.target=1;g.frames.forEach(f=>f.balls=[]);g.frames[0].balls=[99];endGame();$('winNext').click();");
  ok('later in the run the beaten boss is dim and the next one is ringed',J("(()=>{const b=[...$('shopResult').querySelectorAll('.bosses button')];return b[0].classList.contains('beat')&&b[1].classList.contains('next')&&!b[2].classList.contains('beat');})()"));
  ok('the top bar dims the beaten boss',J("$('title').querySelectorAll('i.boss')[0].classList.contains('won')"));
  ok('no page errors',errs.length===0,errs.slice(0,2));
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();
