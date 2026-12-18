// The New run sheet's Start button (18 December, Josh: "there should be a start button because I pressed the six too fast thinking it was an option
// and then the run started immediately"): a length tap only chooses, Start starts with the chosen difficulty, length and ball; Back keeps the run.
// Every way in: a first visit (with the guide on: it waits for the sheet), the cover's New run (?new=1), the menu's New run, Run over's New run,
// League champions' New run, and the Tutorial (which never shows the sheet). Headless Chrome told it is not automated, so the sheet shows as on a phone.
// Mouse clicks only: nothing here tests real touch input.  usage: node tools/newrun-start-test.js
const path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const GAME='file://'+path.join(__dirname,'..','labs/grown-pins/index.html');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;const ok=(m,c)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++;};
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
  const errs=[];
  async function page(qs,pre){const p=await b.newPage();await p.setViewport({width:390,height:700});p.on('pageerror',e=>errs.push(e.message));
    await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
    await p.evaluateOnNewDocument(pre=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});if(!sessionStorage.getItem('t0')){sessionStorage.setItem('t0','1');try{localStorage.clear();if(pre)for(const k in pre)localStorage.setItem(k,pre[k]);}catch(e){}}},pre||null);
    await p.goto(GAME+(qs||''),{waitUntil:'load'});await sleep(500);return p;}
  const st=p=>p.evaluate(()=>({sheet:!$('lenSheet').hidden,back:!$('lenBack').hidden,run:runNo,games:TARGETS.length,game:run.game,coach:!!$('coach')&&!$('coach').hidden,
    on:[...document.querySelectorAll('#lenOpts button.on')].map(x=>+x.dataset.n),checked:[...document.querySelectorAll('#lenOpts button[aria-checked="true"]')].map(x=>+x.dataset.n)}));
  // 1. a first visit, guide on
  {const p=await page('');let s=await st(p);ok('first visit: the sheet is up, no Back, six lit by default, the guide waits',s.sheet&&!s.back&&s.on.join()==='6'&&s.checked.join()==='6'&&!s.coach);
    const r0=s.run;await p.click('#lenOpts button[data-n="4"]');await sleep(150);s=await st(p);ok('a tap on 4 bosses chooses it and starts nothing',s.sheet&&s.run===r0&&s.on.join()==='4');
    await p.click('#lenOpts button[data-n="8"]');await p.click('#diffOpts button[data-d="2"]');await sleep(150);s=await st(p);ok('a tap on 8 then on Club: still the same run, 8 lit',s.sheet&&s.run===r0&&s.on.join()==='8');
    await p.click('#ballPick');await sleep(150);ok('the Ball row opens Your ball',await p.evaluate(()=>!$('styleSheet').hidden));
    await p.click('#styleDone');await sleep(150);s=await st(p);ok('Done on Your ball comes back to the sheet with 8 still lit',s.sheet&&s.run===r0&&s.on.join()==='8');
    await p.click('#lenGo');await sleep(200);s=await st(p);ok('Start: a new run of 8 bosses (24 games) at Club, sheet closed',!s.sheet&&s.run>r0&&s.games===24&&await p.evaluate(()=>diffNow()===2));
    ok('the length is remembered',await p.evaluate(()=>lenLast()===8));
    let up=false;for(let i=0;i<30&&!up;i++){await sleep(100);up=(await st(p)).coach;}ok('the guide shows once the sheet is closed',up);
    await p.close();}
  // 2. the cover's New run (?new=1) over a saved run: the save goes, the sheet asks, the remembered length is lit
  {const p=await page('?guide=off&tips=off');await p.click('#lenGo');await sleep(200);await p.evaluate(()=>{run.game=5;saveRun('shop');});
    await p.goto(GAME+'?guide=off&tips=off&new=1',{waitUntil:'load'});await sleep(500);let s=await st(p);
    ok('cover New run: the sheet is up at game 1 with no Back, the last length (6) lit',s.sheet&&!s.back&&s.game===0&&s.on.join()==='6');
    const r0=s.run;await p.click('#lenOpts button[data-n="4"]');await sleep(150);s=await st(p);ok('cover New run: a length tap starts nothing',s.sheet&&s.run===r0);
    await p.click('#lenGo');await sleep(200);s=await st(p);ok('cover New run: Start starts 4 bosses (12 games)',!s.sheet&&s.run>r0&&s.games===12);await p.close();}
  // 3. the menu's New run: Back keeps the run; a length tap keeps it too; Start replaces it
  {const p=await page('?guide=off&tips=off');await p.click('#lenGo');await sleep(200);await p.evaluate(()=>{run.game=3;});
    await p.evaluate(()=>{openMenu();$('menuNew').click();$('menuNew').click();});await sleep(150);let s=await st(p);const r0=s.run;
    ok('menu New run: the sheet is up with Back',s.sheet&&s.back);
    await p.click('#lenOpts button[data-n="8"]');await sleep(150);s=await st(p);ok('menu New run: a length tap keeps the run at game 4',s.sheet&&s.run===r0&&s.game===3);
    await p.click('#lenBack');await sleep(150);s=await st(p);ok('menu New run: Back keeps the run',!s.sheet&&s.run===r0&&s.game===3);
    await p.evaluate(()=>{openMenu();$('menuNew').click();$('menuNew').click();});await sleep(150);s=await st(p);ok('the sheet opens again on the remembered length, not the one tapped before Back',s.on.join()==='6');
    await p.click('#lenGo');await sleep(200);s=await st(p);ok('menu New run: Start starts a new run at game 1',!s.sheet&&s.run>r0&&s.game===0);await p.close();}
  // 4. Run over's and League champions' New run
  for(const [card,btn,name] of [['over','again','Run over'],['champ','champAgain','League champions']]){const p=await page('?guide=off&tips=off');await p.click('#lenGo');await sleep(200);
    await p.evaluate(c=>{$(c).hidden=false;},card);await p.click('#'+btn);await sleep(200);let s=await st(p);const r0=s.run;
    ok(name+' New run: the sheet is up, no Back',s.sheet&&!s.back);
    await p.click('#lenOpts button[data-n="4"]');await sleep(150);s=await st(p);ok(name+' New run: a length tap starts nothing',s.sheet&&s.run===r0);
    await p.click('#lenGo');await sleep(200);s=await st(p);ok(name+' New run: Start starts 4 bosses',!s.sheet&&s.run>r0&&s.games===12);await p.close();}
  // 5. the Tutorial never shows the sheet
  {const p=await page('?tutorial=1');ok('Tutorial: no New run sheet',!(await st(p)).sheet);await p.close();}
  ok('no page errors '+errs.join(' | '),!errs.length);
  await b.close();console.log(fails?fails+' FAILED':'all passed');process.exit(fails?1:0);})();
