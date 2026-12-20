var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Ball styles in the game (18 December; Josh: ball styles "would replace the unlocks we had previously"; the looks and milestones of labs/archive/ball-styles/
// round 2, "Use the proposals"). Through the game's own code (labs/archive/grown-pins/) under jsdom with @napi-rs/canvas:
// - the twenty styles and their milestones are the lab's STYLES as written (the five Josh said No to are gone), and each milestone turns on at its threshold
//   from a progress object; an older advten-progress earns what it already has on first load (once), a fresh one writes nothing until it has to
// - the game's runs count progress (runs, wins, levels, bosses met and beaten, lifetime totals, records) and a run's end hands back the styles it earned;
//   Run over shows them in one line; nothing about styles goes into the run save
// - the picker: an earned ball is chosen and kept, a locked one only shows its milestone; a chosen style that isn't earned falls back to House red
// - visual only: the same seeded run thrown the same way scores the same in House red and in Lignum wood, the Big ball gear included
// - every piece is in the shop from the start, and nothing on Run over is about pieces opening
// - the release's storage (TL_STORE, tl-play-): the style and the earned list go through it and nothing is written under the game's own keys
// - the drawings: every style drawn by the game is pixel for pixel the lab's drawing (several sizes, still and rolling)
// Taps are jsdom clicks; real touch input is not covered. usage: node tools/ball-styles-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..'),GAMEHTML=fs.readFileSync(path.join(ROOT,'labs/archive/grown-pins/index.html'),'utf8');
const errs=[];let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+x:''));if(!c)fails++;};const wait=ms=>new Promise(r=>setTimeout(r,ms));
// a seeded Math.random, so two pages play the same run
const SEED=`(function(){let a=12345;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};})();`;
function open(store,qs,html,pre){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));
  const dom=new JSDOM(html||GAMEHTML,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/archive/grown-pins/'+(qs||''),
    beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);if(pre)w.eval(pre);}});
  const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));
  ev.store=()=>{const o={},S=dom.window.localStorage;for(let i=0;i<S.length;i++)o[S.key(i)]=S.getItem(S.key(i));return o;};ev.close=()=>dom.window.close();return ev;}
const THROW="g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();{let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);}g.mode='settle';resolve();{let s=0;while(g.mode==='step'&&s++<10)stepAnim(1);}";
const PK='advten-grown-progress';
(async()=>{
  // ---- 1. the styles are the lab's, as written ----
  const lab=fs.readFileSync(path.join(ROOT,'tools/ball-styles/template.html'),'utf8');
  const LAB=eval(lab.slice(lab.indexOf('const STYLES=[')+'const STYLES='.length,lab.indexOf('];',lab.indexOf('const STYLES=['))+1));
  const KEEP=['house','black','blue','stripe','half','wood','swirl','brass','glass','gold','ketmus','ice','streetcar','diner','pepper','neon','star','holiday','arcade','lake'];
  const e=open({},'?progress=on');await wait(300);
  const G=e.J('STYLES.map(o=>({id:o.id,name:o.name,ms:o.ms,free:!!o.free}))');
  ok('twenty styles, the ones Josh kept (no Five-pin rubber, Chrome, Black and gold, Taxi, Beach ball)',G.length===20&&G.map(o=>o.id).join()===LAB.filter(o=>KEEP.includes(o.id)).map(o=>o.id).join(),G.map(o=>o.id).join());
  ok('each name and milestone is the lab\'s, word for word; House red, League black and Alley blue are free',G.every(o=>{const l=LAB.find(x=>x.id===o.id);return l&&l.name===o.name&&l.ms===o.ms&&!!l.free===o.free;}),JSON.stringify(G.filter(o=>{const l=LAB.find(x=>x.id===o.id);return!(l&&l.name===o.name&&l.ms===o.ms);})));
  // ---- 2. milestones from a progress object, at their thresholds ----
  const base=`{v:1,met:{},beat:{},lv:{},wins:0,runs:0,tot:{pts:0,pins:0,strikes:0,cash:0},rec:{game:0,ball:0,run:0}}`;
  const earned=p=>e.J(`stylesEarned(Object.assign(${base},${p}))`);
  const cases=[['stripe','{runs:0}','{runs:1}'],['half','{beat:{}}','{beat:{quota:1}}'],['ketmus','{lv:{2:1}}','{lv:{2:1,3:1}}'],['wood','{lv:{3:1}}','{lv:{4:1}}'],['swirl','{lv:{4:1}}','{lv:{5:1}}'],
    ['brass','{diffWon:0}','{diffWon:1}'],['glass','{diffWon:1}','{diffWon:2}'],['gold','{diffWon:3}','{diffWon:4}'],['ice','{beat:{a:1,b:1}}','{beat:{a:1,b:1,c:1}}'],['lake','{beat:{a:1,b:1,c:1,d:1,e:1}}','{beat:{a:1,b:1,c:1,d:1,e:1,f:1}}'],
    ['streetcar','{tot:{pts:0,pins:999,strikes:0,cash:0}}','{tot:{pts:0,pins:1000,strikes:0,cash:0}}'],['arcade','{tot:{pts:0,pins:4999,strikes:0,cash:0}}','{tot:{pts:0,pins:5000,strikes:0,cash:0}}'],
    ['diner','{runs:9}','{runs:10}'],['pepper','{tot:{pts:0,pins:0,strikes:49,cash:0}}','{tot:{pts:0,pins:0,strikes:50,cash:0}}'],['neon','{tot:{pts:49999,pins:0,strikes:0,cash:0}}','{tot:{pts:50000,pins:0,strikes:0,cash:0}}'],
    ['star','{wins:0}','{wins:1}'],['holiday','{met:{a:1,b:1,c:1,d:1,e:1,f:1,g:1,h:1,i:1}}','{met:{a:1,b:1,c:1,d:1,e:1,f:1,g:1,h:1,i:1,j:1}}']];
  const bad=cases.filter(([id,no,yes])=>earned(no).includes(id)||!earned(yes).includes(id)).map(c=>c[0]);
  ok('every milestone turns on at its threshold and not one short (17 of them)',cases.length===17&&!bad.length,bad.join());
  ok('a fresh store has the three free styles only',earned('{}').join()==='house,black,blue');
  e.close();
  // ---- 3. an older store (from before styles) earns what it has, on first load, once; a fresh store writes nothing ----
  {const OLD=JSON.stringify({v:1,met:{quota:1},beat:{quota:1,sweep:1},lv:{2:1,3:1,4:1},wins:1,runs:4,tot:{pts:21000,pins:1420,strikes:31,cash:300},open:9,rec:{game:12,ball:240,run:3100},all:false,ps:{},diffWon:1});
    const a=open({[PK]:OLD});await wait(300);const st=JSON.parse(a.store()[PK]);
    const want=['house','black','blue','stripe','half','wood','brass','ketmus','streetcar','star'];
    ok('an older store earns what it already has on first load, and it is saved',st.styles&&st.styles.slice().sort().join()===want.slice().sort().join(),JSON.stringify(st.styles));
    ok('  those not free wait as new for the picker; the chosen style is House red',st.styleNew.slice().sort().join()===want.slice(3).sort().join()&&a('styleNow()')==='house',JSON.stringify(st.styleNew));
    ok('  the rest of the store is untouched',st.runs===4&&st.tot.pins===1420&&st.beat.sweep===1&&st.rec.ball===240);
    const b=open(a.store());await wait(300);ok('loading again adds nothing twice',JSON.stringify(b.J('PROG.styles'))===JSON.stringify(st.styles)&&b.J('PROG.styleNew').length===st.styleNew.length);a.close();b.close();
    const f=open({});await wait(300);ok('a fresh player: three free styles in memory, nothing written to advten-progress',f.J('PROG.styles').join()==='house,black,blue'&&!(PK in f.store()));f.close();}
  // ---- 4. the game's runs count, and a run's end hands back the styles it earned ----
  {const a=open({},'?progress=on');await wait(300);
    a(`run.bosses=run.bosses||[];newRun();if(!$('intro').hidden)$('introGo').click();`);for(let i=0;i<6;i++){a(`if(g.mode==='aim'){${THROW}}`);await wait(2);}
    const rt=a.J('run.tot');a(`run.game=6;progMark('lv',3);progMark('met','quota');progMark('beat','quota');run.end={t:1,target:9e9,won:false,boss:null,balls:gameBalls(),prog:progCommit(run,false)};showOver();`);
    const P=JSON.parse(a.store()[PK]),pr=a.J('run.end.prog'),rec=a.J('recOf(PROG,run.len||4)');
    ok('a game run counts: runs, lifetime totals, records, a level, a boss met and beaten',P.runs===1&&P.tot.pins===rt.pins&&P.tot.strikes===rt.strikes&&P.tot.pts===Math.max(0,rt.pts)&&P.lv[3]===1&&P.met.quota===1&&P.beat.quota===1&&rec.ball===Math.max(0,rt.best||0),JSON.stringify({runs:P.runs,tot:P.tot,rt}));
    ok('the run\'s end hands back what it earned (Racing stripe, Two-tone, Ketchup and mustard)',pr.styles.slice().sort().join()==='half,ketmus,stripe',JSON.stringify(pr.styles));
    const ov=a.J(`({hid:$('overProg').hidden,txt:$('overBall').textContent,imgs:$('overBall').querySelectorAll('img').length,old:!!document.querySelector('#overNew,#over .oprog,#over .ttag')&&[...document.querySelectorAll('#over .ttag')].some(t=>/shop/i.test(t.textContent)),recs:!!$('overRec')})`);
    ok('Run over: one line with the new balls ("'+ov.txt+'"), nothing about pieces in the shop',!ov.hid&&ov.txt==='3 new balls'&&ov.imgs===3&&!ov.old,JSON.stringify(ov));
    ok('  the records are counted but not shown on Run over, as before',!ov.recs);
    a(`$('overBall').click()`);ok('tapping the line opens the ball picker',a(`!$('styleSheet').hidden`));
    ok('nothing about styles in the run save',!/styles|styleNew|"style"/.test(a.store()['advten-grown-save']||''),(a.store()['advten-grown-save']||'').slice(0,80));
    // one earned: the line names it
    a(`$('styleSheet').hidden=true;$('over').hidden=true;PROG.runs=9;newRun();run.end={t:1,target:9e9,won:false,boss:null,balls:[],prog:(run.tot.balls=1,progCommit(run,false))};showOver();`);
    ok('one new ball: "New ball: Diner"',a(`$('overBall').textContent`)==='New ball: Diner',a(`$('overBall').textContent`));
    a(`$('over').hidden=true;newRun();run.tot.balls=1;run.end={t:1,target:9e9,won:false,boss:null,balls:[],prog:progCommit(run,false)};showOver();`);
    ok('nothing new: no line',a(`$('overProg').hidden`));
    // every piece, from the first game; no switch or track left in sight
    ok('every piece is in the shop from the first game (progress on)',a('progAll()&&gate()===null'));
    ok('no All pieces switch in the rack sheet',a(`(openBuild(),$('rackAll').click(),!$('labList').querySelector('[data-all]'))`));
    a.close();}
  // ---- 5. the picker: choose an earned ball, a locked one only reads; the choice is kept; an unearned choice falls back ----
  {const st=JSON.stringify({v:1,met:{},beat:{},lv:{2:1,3:1,4:1},wins:0,runs:2,tot:{pts:900,pins:300,strikes:4,cash:20},rec:{game:9,ball:90,run:900},ps:{},styles:['house','black','blue','stripe','wood','ketmus'],styleNew:['wood'],style:'house'});
    const a=open({[PK]:st});await wait(300);
    a(`styleOpen()`);const g0=a.J(`({n:$('styleGrid').children.length,locked:[...$('styleGrid').children].filter(b=>b.querySelector('small').textContent).length,dot:[...$('styleGrid').querySelectorAll('.new')].map(b=>b.dataset.k),on:$('styleGrid').querySelector('.on').dataset.k})`);
    ok('the picker: twenty balls, the fourteen locked ones with their milestone, the new one marked, House red chosen',g0.n===20&&g0.locked===14&&g0.dot.join()==='wood'&&g0.on==='house',JSON.stringify(g0));
    ok('  opening it clears the new marks',a.J('PROG.styleNew').length===0);
    a(`$('styleGrid').querySelector('[data-k="pepper"]').click()`);
    ok('tapping a locked ball shows its milestone and how far along, and changes nothing',a('PROG.style')==='house'&&/Peppermint · Bowl 50 strikes · 4 so far/.test(a(`$('styleLine').textContent`)),a(`$('styleLine').textContent`));
    a(`$('styleGrid').querySelector('[data-k="wood"]').click()`);
    ok('tapping an earned ball chooses it',a('PROG.style')==='wood'&&a(`$('styleGrid').querySelector('.on').dataset.k`)==='wood'&&/Lignum wood/.test(a(`$('styleLine').textContent`)));
    ok('the house ball and the Big ball gear draw in it; House red draws as today',a(`lookId('house')`)==='st:wood'&&a(`lookId('big')`)==='st:wood'&&a(`(PROG.style='house',lookId('house')+'/'+lookId('big'))`)==='house/house');
    a(`PROG.style='wood';progSave();`);const b=open(a.store());await wait(300);
    ok('the choice is kept in advten-progress',b('styleNow()')==='wood'&&JSON.parse(b.store()[PK]).style==='wood');
    const c=open(Object.assign(b.store(),{[PK]:JSON.stringify(Object.assign(JSON.parse(b.store()[PK]),{style:'lake'}))}));await wait(300);
    ok('a chosen style that is not earned falls back to House red',c('styleNow()')==='house'&&c(`lookId('house')`)==='house');
    ok('the New run sheet\'s ball button shows the chosen ball',b(`(ballPickSet(),$('ballPick').querySelector('img')&&/Lignum wood/.test($('ballPick').getAttribute('aria-label')))`));
    a.close();b.close();c.close();}
  // ---- 6. visual only: the same seeded run, thrown the same way, in House red and in Lignum wood (and with the Big ball gear) ----
  {const st=s=>({[PK]:JSON.stringify({v:1,met:{},beat:{},lv:{4:1},wins:0,runs:1,tot:{pts:0,pins:0,strikes:0,cash:0},rec:{game:0,ball:0,run:0},ps:{},styles:['house','black','blue','stripe','wood'],styleNew:[],style:s})});
    // seeded again just before the run, and the whole run thrown in one go (no turn of the event loop between: animation frames draw random numbers too)
    const play=async(s,big)=>{const a=open(st(s));await wait(300);
      const out=a.J(`(()=>{${SEED}newRun();if(!$('intro').hidden)$('introGo').click();${big?'run.gear.big=true;applyKit();':''}const o=[];
        for(let i=0;i<8;i++){if(g.mode==='aim'){${THROW}}o.push({tot:total(),pins:g.pins.map(p=>p.down?0:p.v).join(','),rb:RB,mb:MB,cash:run.cash,game:run.game});}return o;})()`);
      const look=a(`lookId(run.ball)`);a.close();return{out,look};};
    for(const big of [false,true]){const A=await play('house',big),B=await play('wood',big);
      ok(`visual only${big?' (Big ball gear)':''}: eight balls score, leave the pins and pay the same in House red and Lignum wood; only the look differs (${A.look} / ${B.look})`,JSON.stringify(A.out)===JSON.stringify(B.out)&&A.look!==B.look&&A.out[0].rb===(big?20:16)&&A.out.some(o=>o.tot>0)&&new Set(A.out.map(o=>o.pins)).size>2,JSON.stringify([A.out[7],B.out[7]]));}}
  // ---- 7. the release's own storage (tools/release/build.js hands LSX window.TL_STORE, keys kept as tl-play-<key>) ----
  {const SHIM=`window.TL_STORE=(function(){var L=window.localStorage,P='tl-play-';return{prefix:P,getItem:function(k){return L.getItem(P+k);},setItem:function(k,v){L.setItem(P+k,v);},removeItem:function(k){L.removeItem(P+k);}};})();`;
    const html=GAMEHTML.replace('S=window.localStorage;','S=window.TL_STORE;');
    const old=JSON.stringify({v:1,met:{},beat:{a:1},lv:{},wins:0,runs:1,tot:{pts:0,pins:0,strikes:0,cash:0},rec:{game:0,ball:0,run:0},ps:{}});
    const a=open({['tl-play-'+PK]:old,[PK]:JSON.stringify({v:1,runs:50,wins:3,beat:{},met:{},lv:{},tot:{pts:0,pins:0,strikes:0,cash:0},rec:{game:0,ball:0,run:0},ps:{}})},'',html,SHIM);await wait(300);
    a(`styleOpen();$('styleGrid').querySelector('[data-k="half"]').click();`);const S=a.store();
    const rel=JSON.parse(S['tl-play-'+PK]||'{}'),live=JSON.parse(S[PK]);
    ok('release storage: the style and the earned list are kept under tl-play-, from the release\'s own progress',rel.style==='half'&&rel.styles.includes('stripe')&&rel.styles.includes('half')&&!rel.styles.includes('diner'),JSON.stringify(rel.styles));
    ok('  the live game\'s progress is not read or written',!('styles' in live)&&!('style' in live)&&Object.keys(S).filter(k=>!k.startsWith('tl-play-')).every(k=>k===PK));
    a.close();}
  // ---- 8. the drawings are the lab's: every kept style, several sizes, still and rolling, pixel for pixel ----
  {const L=open({},'',fs.readFileSync(path.join(ROOT,'labs/archive/ball-styles/index.html'),'utf8'));await wait(300);const g=open({});await wait(300);
    const px=(ev,id)=>ev(`(()=>{const o=[];for(const r of [3,5,8,10,13])for(const f of [undefined,3,11]){const s=BALLART.get(${JSON.stringify(id)},r,f);o.push(s.width+'x'+s.height+':'+Array.from(s.getContext('2d').getImageData(0,0,s.width,s.height).data).join(','));}return o.join('|');})()`);
    const diff=KEEP.filter(id=>px(L,id)!==px(g,id==='house'?'house':'st:'+id));
    ok('every style the game draws is the lab\'s drawing, pixel for pixel (20 styles, 5 sizes, still and two roll steps)',!diff.length,diff.join());
    L.close();g.close();}
  const real=errs.filter(x=>!/Not implemented: (HTMLMediaElement|window\.scrollTo|HTMLCanvasElement\.prototype\.toBlob)|AudioContext|Could not load (img|script|link)/.test(x));
  ok('no page errors',!real.length,real[0]);
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
