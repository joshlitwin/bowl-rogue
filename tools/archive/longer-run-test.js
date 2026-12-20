var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The longer run (2 December; the win moment, 3 December, Pin families lab: ?pins=new&len=6 or 8) and the pin-name switches (?memo=hold, start, always, back) for the pin-memory study.
// Through the page's own code under jsdom. Touch input and how the names read are not covered (tools/longer-run-shots.js for that).
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),
    beforeParse(w){if(store)for(const k in store)w.localStorage.setItem(k,store[k]);}});
  const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));ev.ls=dom.window.localStorage;return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined?'  '+(typeof x==='string'?x:JSON.stringify(x)):''));if(!c)fails++;};
const winNow="run.target=1;g.frames.forEach(f=>f.balls=[]);g.frames[0].balls=[99];endGame();";
(async()=>{
  {const e=open('?pins=new');await wait(250);const J=e.J;
    ok('the lab without len is four levels, as before',J("TARGETS.length===12&&run.bosses.length===4&&run.looks.length===4&&TARGETS[11]===510&&!run.len&&SAVE==='advten-fam-save'"));}
  {const e=open('?len=8');await wait(250);
    ok('len=8 in the main game (as the picker would set it): 24 games, eight bosses, the main save',e.J("TARGETS.length===24&&run.bosses.length===8&&run.len===8&&run.fam===1&&SAVE==='advten-save'"));}
  for(const L of [6,8]){const e=open('?pins=new&len='+L);await wait(250);const J=e.J;
    ok(`len=${L}: ${L*3} games, the first twelve targets as in the four-level run, then climbing (targets of 10 December)`,J(`TARGETS.length===${L*3}&&TARGETS.slice(0,12).join()==='60,75,90,100,125,150,190,240,285,340,425,510'&&TARGETS.every((t,i)=>!i||t>TARGETS[i-1])`),J('TARGETS'));
    let good=true;const seen=[];for(let i=0;i<40;i++){const b=J('(newRun(),run.bosses)');seen.push(b);
      const L1=J('BOSSL1'),firstOk=L1.includes(b[0]),distinct=new Set(b).size===b.length,late=true;   // a pool of fifteen (3 December, evening): never a repeat in eight
      if(b.length!==L||!firstOk||!distinct||!late)good=false;}
    ok(`len=${L}: ${L} bosses a run, level 1 from the milder seven, no boss twice`,good,seen[0]);
    let looksOk=true;for(let i=0;i<30;i++){const r=J('(newRun(),{l:run.looks,s:LVS.map(i=>STAGES[i]),pool:LOOKS})');const by={};r.l.forEach((id,j)=>{const st=r.s[j];if(!r.pool[st].includes(id))looksOk=false;(by[st]=by[st]||[]).push(id);});for(const k in by)if(new Set(by[k]).size!==by[k].length)looksOk=false;}
    ok(`len=${L}: one backdrop a level, from that level's set, never the same one twice in a set`,looksOk,J('run.looks'));
    ok(`len=${L}: the hall goes from rec to ${L===8?'the Lake Goes Out':'arrival'} over the run, and each level's own backdrop is drawn`,J(`(()=>{const out=[];for(let gi=0;gi<TARGETS.length;gi+=3){run.game=gi;const st=stageOf(gi),lk=lookOf(THEME[st]);out.push(lk&&lk.id===run.looks[gi/3]);}return out.every(Boolean)&&stageOf(0)==='rec'&&stageOf(TARGETS.length-1)===(${L}===8?'lake':'arrival');})()`));
    ok(`len=${L}: the hall's steps are each level's stage times three plus its game (0 to 23; alley looks from 12)`,J(`Array.from({length:TARGETS.length},(_,i)=>VG(i)).every((v,i)=>v>=0&&v<24&&v===LVS[Math.floor(i/3)]*3+i%3)&&VG(TARGETS.length-1)===${L===8?23:11}`));
    e("newRun();if(!$('intro').hidden)$('introGo').click();");
    ok(`len=${L}: the run carries len, and saves under its own key`,J(`run.len===${L}&&SAVE==='advten-fam${L}-save'`));
    e(`run.game=12;startGame();if(!$('intro').hidden)$('introGo').click();${winNow}`);
    ok(`len=${L}: game 13 won goes on to the shop (not the end of the run)`,J("!$('win').hidden&&!run.done"));
    e("$('winNext').click();");
    const sb=J("[...$('shopResult').querySelectorAll('.bosses button')].map(b=>+b.dataset.l)");
    ok(`len=${L}: the shop shows four bosses: the next (level 5) and those after it, or the last four`,sb.length===4&&sb.includes(4)&&sb[3]===L-1,sb);
    ok(`len=${L}: the top bar shows this level and the next in full, every other level as its boss`,J(`(()=>{const i=[...$('title').children];return $('title').classList.contains('long')&&i.length===${L}+6-2&&i.filter(x=>x.classList.contains('boss')).length===${L};})()`),J("$('title').children.length"));
    e("$('shop').hidden=true;saveRun('aim');");
    const saved=e.ls.getItem('advten-fam'+L+'-save');const e2=open('?pins=new',{['advten-fam'+L+'-save']:saved,'advten-fam-save':''});await wait(250);
    ok(`len=${L}: a saved long run opened from a page without len stays ${L*3} games (its own save key)`,e2.J(`SAVE==='advten-fam-save'&&TARGETS.length===12`));
    const e3=open('?pins=new&len='+L,{['advten-fam'+L+'-save']:saved});await wait(250);
    ok(`len=${L}: reopening the long run keeps its targets, game and bosses`,e3.J(`TARGETS.length===${L*3}&&run.game===12&&run.bosses.length===${L}`));
    e3(`run.game=${L*3-1};startGame();if(!$('intro').hidden)$('introGo').click();${winNow}`);
    ok(`len=${L}: winning game ${L*3} ends the run as won`,e3.J("!!run.done||!$('over').hidden"),e3.J("{done:run.done,over:!$('over').hidden}"));
    ok(`len=${L}: the run track shows all ${L} levels`,e3.J(`$('overTrack')?$('overTrack').querySelectorAll('.lvl').length===${L}:document.querySelectorAll('#over .lvl').length===${L}`));}
  // the pin-name switches
  {const e=open('?pins=new&kit=mix&new=1');await wait(250);const J=e.J;
    ok('no switch: no Aa button, no names',J("MEMO.size===0&&$('names').hidden&&(tagsDraw(),$('pinTags').childElementCount===0)"));}
  {const e=open('?pins=new&kit=mix&new=1&memo=hold');await wait(250);const J=e.J;
    ok('memo=hold: the Aa button shows while you aim',J("!$('names').hidden&&!$('names').disabled"));
    ok('memo=hold: no names until it is held',J("(tagsDraw(),$('pinTags').querySelectorAll('b').length===0)"));
    const want=J("g.pins.filter(p=>!p.down&&p.item.t!=='plain').map(p=>short(PINS[p.item.t].name)).sort()");
    ok('memo=hold: held, every standing pin with a type is named (plain pins are not)',JSON.stringify(J("(THOLD=true,tagsDraw(),[...$('pinTags').querySelectorAll('b')].map(b=>b.textContent).sort())"))===JSON.stringify(want),want);
    ok('memo=hold: let go, the names go',J("(THOLD=false,tagsDraw(),$('pinTags').childElementCount===0)"));}
  {const e=open('?pins=new&kit=mix&new=1&memo=start');await wait(250);const J=e.J;
    ok('memo=start: names show as the game starts',J("(tagsDraw(),$('pinTags').querySelectorAll('b').length>0)"));
    ok('memo=start: and go after a few seconds',J("(TAGT=0,TAGP=false,tagsDraw(),$('pinTags').childElementCount===0)"));}
  {const e=open('?pins=new&kit=mix&new=1&memo=always');await wait(250);const J=e.J;
    ok('memo=always: names show while aiming without holding anything',J("(TAGT=0,TAGP=false,tagsDraw(),$('pinTags').querySelectorAll('b').length>0)"));
    ok('memo=always: hidden while the ball rolls',J("(()=>{const m=g.mode;g.mode='roll';tagsDraw();const n=$('pinTags').childElementCount;g.mode=m;return n===0;})()"));}
  {const e=open('?pins=new&kit=mix&new=1&memo=back');await wait(250);
    e("saveRun('aim');loadRun();memoBack();");await wait(500);
    ok('memo=back: coming back to a run opens Your rack',e.J("!$('rackSheet').hidden"));}
  {const e=open('?pins=new&kit=mix&new=1',{'advten-memo':'hold,start'});await wait(250);
    ok('a choice saved on this device (advten-memo) applies without the URL',e.J("MEMO.has('hold')&&MEMO.has('start')&&!$('names').hidden"));}
  // winning a game (3 December): WON over the lane at once, tap to skip, gone when the card comes
  {const e=open('');await wait(250);const J=e.J;
    e("if(!$('intro').hidden)$('introGo').click();run.target=40;g.frames.forEach(f=>f.balls=[]);g.frames[0].balls=[44];gameWon();g.endWait=1.3;");
    ok('a won game shows WON with the game, the score and the target',J("$('gameWon').classList.contains('on')&&/Won/.test($('gameWon').textContent)&&$('gameWon').textContent.includes('44')&&$('gameWon').textContent.includes(kindName(run.game))"));
    ok('the last ball\'s score card hides under WON (3 December: they overlapped)',J("$('toast').classList.contains('gone')"));
    e("$('gameWon').click();");ok('a tap on it brings the card on the next frame',J('g.endWait>0&&g.endWait<.01'));
    e("g.endWait=0;endGame();");ok('the card is up and WON is gone',J("!$('gameWon').classList.contains('on')&&!$('win').hidden"));}
  // gear art (3 December): every piece of gear is drawn from the shaded objects, at the size asked
  {const e=open('');await wait(250);
    ok('every piece of gear has its shaded drawing',e.J("Object.keys(GEAR).every(k=>GEARART.has(k))"));
    ok('the drawing comes at the size asked (22, 26, 33, 40)',e.J("[22,26,33,40].every(n=>{const c=GEARART.draw('bell',n);return c.width===n&&c.height===n;})"));}
  ok('no page errors',errs.length===0,errs.slice(0,2));
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();
