var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The New run sheet (18 December, 15:17, Josh: "there should be a start button because I pressed the six too fast thinking it was an option
// and then the run started immediately"; 16:34: "Let's make six bosses standard. Remove 4 and 8. Use the extra space to make the difficulty levels clearer."):
// no length choice; each difficulty a row (name, what it does, the six boss targets, the last boss's target); a tap chooses, Start starts six bosses.
// Every way in: a first visit (with the guide on: it waits for the sheet), the cover's New run (?new=1), the menu's New run (Back keeps the run),
// Run over's New run, League champions' New run, and the Tutorial (which never shows the sheet). A 4- or 8-boss run saved before goes on at its length.
// Headless Chrome told it is not automated, so the sheet shows as on a phone. Mouse clicks only: nothing here tests real touch input.
// usage: node tools/newrun-start-test.js
const path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const GAME='file://'+path.join(__dirname,'..','labs/archive/grown-pins/index.html');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;const ok=(m,c)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++;};
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
  const errs=[];
  async function page(qs,pre){const p=await b.newPage();await p.setViewport({width:390,height:700});p.on('pageerror',e=>errs.push(e.message));
    await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
    await p.evaluateOnNewDocument(pre=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});if(!sessionStorage.getItem('t0')){sessionStorage.setItem('t0','1');try{localStorage.clear();if(pre)for(const k in pre)localStorage.setItem(k,pre[k]);}catch(e){}}},pre||null);
    await p.goto(GAME+(qs||''),{waitUntil:'load'});await sleep(500);return p;}
  const st=p=>p.evaluate(()=>({sheet:!$('lenSheet').hidden,back:!$('lenBack').hidden,run:runNo,games:TARGETS.length,game:run.game,coach:!!$('coach')&&!$('coach').hidden,
    lens:document.querySelectorAll('#lenOpts').length,rows:[...document.querySelectorAll('#diffOpts button')].map(x=>x.querySelector('.dn').textContent),
    on:[...document.querySelectorAll('#diffOpts button.on')].map(x=>+x.dataset.d),checked:[...document.querySelectorAll('#diffOpts button[aria-checked="true"]')].map(x=>+x.dataset.d)}));
  // 1. a first visit, guide on
  {const p=await page('');let s=await st(p);ok('first visit: the sheet is up, no Back, no length choice, House lit, the guide waits',s.sheet&&!s.back&&!s.lens&&s.on.join()==='1'&&s.checked.join()==='1'&&!s.coach);
    ok('five difficulty rows: '+s.rows.join(', '),s.rows.join()==='House,Club,Open,Masters,Legend');
    const rows=await p.evaluate(()=>[...document.querySelectorAll('#diffOpts button')].map(x=>({say:x.querySelector('.dd').textContent,last:x.querySelector('.dt').firstChild.textContent,bars:x.querySelectorAll('.db u').length})));
    console.log('     rows: '+rows.map(r=>`${r.say} / ${r.last}`).join(' | '));
    ok('each row has six bars (one a boss)',rows.every(r=>r.bars===6));
    ok('the rows say what they do',rows.map(r=>r.say).join('|')==='The usual targets|Targets up to ×1.4|Targets up to ×1.8|Targets up to ×2.2|Targets up to ×2.3');
    // each row's last boss is what game 18 of a six-boss run at that difficulty asks (tgtOf, the run's own targets)
    const real=await p.evaluate(()=>{const r0=run.diff,out=[];for(let d=1;d<=5;d++){run.diff=d>1?d:undefined;out.push(tgtOf(17));}run.diff=r0;return out;});
    ok('last boss numbers match the run\'s game 18 targets ('+real.join(', ')+')',rows.map(r=>+r.last.replace(/,/g,'')).join()===real.join());
    const r0=s.run;await p.click('#diffOpts button[data-d="3"]');await sleep(150);s=await st(p);ok('a tap on Open chooses it and starts nothing',s.sheet&&s.run===r0&&s.on.join()==='3'&&s.checked.join()==='3');
    await p.click('#diffOpts button[data-d="2"]');await sleep(150);s=await st(p);ok('a tap on Club: still the same run, Club lit',s.sheet&&s.run===r0&&s.on.join()==='2');
    await p.click('#ballPick');await sleep(150);ok('the Ball row opens Your ball',await p.evaluate(()=>!$('styleSheet').hidden));
    await p.click('#styleDone');await sleep(150);s=await st(p);ok('Done on Your ball comes back to the sheet with Club still lit',s.sheet&&s.run===r0&&s.on.join()==='2');
    await p.click('#lenGo');await sleep(200);s=await st(p);ok('Start: a new run of 6 bosses (18 games) at Club, sheet closed',!s.sheet&&s.run>r0&&s.games===18&&await p.evaluate(()=>diffNow()===2&&run.diff===2));
    let up=false;for(let i=0;i<30&&!up;i++){await sleep(100);up=(await st(p)).coach;}ok('the guide shows once the sheet is closed',up);
    await p.close();}
  // 2. the cover's New run (?new=1) over a saved run: the save goes, the sheet asks, the remembered difficulty is lit
  {const p=await page('?guide=off&tips=off');await p.click('#diffOpts button[data-d="4"]');await p.click('#lenGo');await sleep(200);await p.evaluate(()=>{run.game=5;saveRun('shop');});
    await p.goto(GAME+'?guide=off&tips=off&new=1',{waitUntil:'load'});await sleep(500);let s=await st(p);
    ok('cover New run: the sheet is up at game 1 with no Back, Masters (the last picked) lit',s.sheet&&!s.back&&s.game===0&&s.on.join()==='4');
    const r0=s.run;await p.click('#diffOpts button[data-d="1"]');await sleep(150);s=await st(p);ok('cover New run: a difficulty tap starts nothing',s.sheet&&s.run===r0);
    await p.click('#lenGo');await sleep(200);s=await st(p);ok('cover New run: Start starts 6 bosses (18 games) at House',!s.sheet&&s.run>r0&&s.games===18&&await p.evaluate(()=>!run.diff));await p.close();}
  // 3. the menu's New run: Back keeps the run; a difficulty tap keeps it too; Start replaces it
  {const p=await page('?guide=off&tips=off');await p.click('#lenGo');await sleep(200);await p.evaluate(()=>{run.game=3;});
    await p.evaluate(()=>{openMenu();$('menuNew').click();$('menuNew').click();});await sleep(150);let s=await st(p);const r0=s.run;
    ok('menu New run: the sheet is up with Back',s.sheet&&s.back);
    await p.click('#diffOpts button[data-d="5"]');await sleep(150);s=await st(p);ok('menu New run: a difficulty tap keeps the run at game 4',s.sheet&&s.run===r0&&s.game===3);
    await p.click('#lenBack');await sleep(150);s=await st(p);ok('menu New run: Back keeps the run',!s.sheet&&s.run===r0&&s.game===3);
    await p.evaluate(()=>{openMenu();$('menuNew').click();$('menuNew').click();});await sleep(150);
    await p.click('#lenGo');await sleep(200);s=await st(p);ok('menu New run: Start starts a new run at game 1, 18 games',!s.sheet&&s.run>r0&&s.game===0&&s.games===18);await p.close();}
  // 4. Run over's and League champions' New run
  for(const [card,btn,name] of [['over','again','Run over'],['champ','champAgain','League champions']]){const p=await page('?guide=off&tips=off');await p.click('#lenGo');await sleep(200);
    await p.evaluate(c=>{$(c).hidden=false;},card);await p.click('#'+btn);await sleep(200);let s=await st(p);const r0=s.run;
    ok(name+' New run: the sheet is up, no Back, no length choice',s.sheet&&!s.back&&!s.lens);
    await p.click('#diffOpts button[data-d="3"]');await sleep(150);s=await st(p);ok(name+' New run: a difficulty tap starts nothing',s.sheet&&s.run===r0);
    await p.click('#lenGo');await sleep(200);s=await st(p);ok(name+' New run: Start starts 6 bosses',!s.sheet&&s.run>r0&&s.games===18);await p.close();}
  // 5. a 4- or 8-boss run saved before 18 December, 16:34 (in advten-grown-len6-save, where the game with no ?len saves any length) goes on as it was
  for(const n of [4,8]){const p=await page('?guide=off&tips=off');await p.click('#lenGo');await sleep(200);
    await p.evaluate(n=>{newRun(n);run.game=4;run.cash=17;saveRun('shop');},n);
    await p.goto(GAME+'?guide=off&tips=off',{waitUntil:'load'});await sleep(600);let s=await st(p);
    ok(`a saved ${n}-boss run: Continue picks it up at game 5 with ${n*3} games, no sheet`,!s.sheet&&s.games===n*3&&s.game===4&&await p.evaluate(()=>run.len===(TARGETS.length>12?TARGETS.length/3:undefined)||!run.len&&TARGETS.length===12));
    await p.evaluate(()=>{openMenu();$('menuNew').click();$('menuNew').click();});await sleep(150);await p.click('#lenGo');await sleep(200);s=await st(p);
    ok(`after it, New run then Start is six bosses`,!s.sheet&&s.games===18);await p.close();}
  // 6. ?len=4 (labs, tests) still plays four and never shows the sheet
  {const p=await page('?len=4&guide=off&tips=off');const s=await st(p);ok('?len=4: no sheet, 12 games',!s.sheet&&s.games===12);await p.close();}
  // 7. the Tutorial never shows the sheet
  {const p=await page('?tutorial=1');ok('Tutorial: no New run sheet',!(await st(p)).sheet);await p.close();}
  ok('no page errors '+errs.join(' | '),!errs.length);
  await b.close();console.log(fails?fails+' FAILED':'all passed');process.exit(fails?1:0);})();
