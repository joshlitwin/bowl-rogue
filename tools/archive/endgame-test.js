var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// End screens in the game (labs/advancing-ten-pin/): the win card (Counting tally), Game recap, a boss beaten, Run over (Build recap).
// Balls are thrown through the game's own throwBall/resolve. Under jsdom the screens have no motion, so every check reads the end state at once.
// usage: node tools/endgame-test.js      Real touch input is not covered: taps are element clicks.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');
const all=[];
function open(save,qs){const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),beforeParse(w){if(save)w.localStorage.setItem('advten-save',save);}});
  const o={ev:s=>dom.window.eval(s),errs};all.push(o);return o;}
const KIT=`var LINE=function(L){g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);g.mode='settle';resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);};
  var rnd=function(){const sr=startRange();return[sr[0]+Math.random()*(sr[1]-sr[0]),90+Math.random()*180,-90+Math.random()*180];};
  var evalL=function(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);return scoreAdv(pins.filter(p=>p.down),pins.filter(p=>!p.down),run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()}).score;};
  var play=function(n,N){for(let i=0;i<n&&g.mode==='aim';i++){let b=null,bs=-1e9;for(let t=0;t<(N||20);t++){const L=rnd(),v=evalL(L);if(v>bs){bs=v;b=L;}}LINE(b);}};   // each ball is the best of a few random lines, thrown through the game's own code
  var winAfter=function(n){run.target=1e9;play(n-1);run.target=Math.max(1,total());play(1);};   // the n-th ball reaches the target whatever it scores
  var sheet=function(){const o=[];g.frames.forEach(f=>{if(f.balls.length)o.push([f.balls.reduce((a,b)=>a+b,0),f.marks.includes('X')?1:0]);});return o;};
  var num=function(el){return +el.textContent.replace(/[^0-9-]/g,'');};`;
let fails=0;const ok=(name,v,note)=>{console.log((v?'ok   ':'FAIL ')+name+(note!==undefined&&(!v||process.env.V)?'  '+note:''));if(!v)fails++;};
const J=(P,s)=>JSON.parse(P.ev(`JSON.stringify(${s})`));
setTimeout(()=>{
  // ---- 1: a game won on its fourth ball: per-ball results, the tally, Game recap, reload ----
  const A=open();A.ev(KIT);const cash0=A.ev('run.cash');A.ev('winAfter(4)');
  ok('win card open after the fourth ball',A.ev("!$('win').hidden&&run.pay.left===6"),A.ev('JSON.stringify(run.pay)'));
  const balls=J(A,'run.pay.balls'),sh=J(A,'sheet()');
  ok('per-ball results recorded in the run: one per ball thrown, points and strikes as on the score sheet',balls.length===4&&balls.every((b,i)=>b.n===sh[i][0]&&b.x===sh[i][1]&&typeof b.m==='number'&&Array.isArray(b.nt)),JSON.stringify(balls));
  ok('the balls add up to the score',balls.reduce((a,b)=>a+b.n,0)===A.ev('run.pay.t')&&A.ev('run.pay.t===total()'));
  const rows=J(A,"[...$('winPay').querySelectorAll('.trow:not(.sum)')].map(r=>[r.className,num(r.lastElementChild),r.querySelectorAll('img.coin').length])"),paid=A.ev("num($('winPay').querySelector('.trow.sum b'))"),p=J(A,'run.pay');
  ok('tally: a line for the game and a line for balls left; coins match the dollars',rows.length===2&&/base/.test(rows[0][0])&&rows[0][1]===p.base&&rows[0][2]===p.base&&/balls/.test(rows[1][0])&&rows[1][1]===4&&rows[1][2]===4,JSON.stringify(rows));
  ok('tally: the lines add up to Paid and to the cash actually paid',rows.reduce((a,r)=>a+r[1],0)===paid&&paid===A.ev('run.cash')-cash0&&paid===p.earn+p.toll,`paid ${paid}, cash ${cash0} -> ${A.ev('run.cash')}`);
  ok('balls left: a marker each, four pay, the rest do not',A.ev("$('winPay').querySelectorAll('.balls .ballt').length===6&&$('winPay').querySelectorAll('.balls .ballt.nopay').length===2"));
  ok('no timing under jsdom: score, cash chip and every reveal are at their end state at once',A.ev("num($('winPanel').querySelector('.n'))===run.pay.t&&$('winCash').textContent==='$'+run.cash&&[...$('winCard').querySelectorAll('[data-at]')].every(e=>e.classList.contains('in'))"),A.ev("$('winCash').textContent"));
  ok('next game, its target and the level boss are on the card; the boss opens to its rule',A.ev("$('winAhead').querySelector('.nextgo').textContent.includes(kindName(1))&&num($('winAhead').querySelector('.nextgo b'))===TARGETS[1]&&(()=>{const b=$('winAhead').querySelector('.bossb');b.click();const o=b.classList.contains('open')&&b.querySelector('p').textContent===BOSSUI[lvlBoss(1)].rule;b.click();return o&&!b.classList.contains('open');})()"));
  ok('Game recap is a choice: the sheet is closed until asked for',A.ev("$('winSheet').hidden&&!$('winCard').hidden&&$('winRecap').textContent==='Game recap'"));
  A.ev("$('winRecap').click()");
  const fr=J(A,"[...$('winSheet').querySelectorAll('.fr')].map(f=>[f.classList.contains('used')?1:0,f.classList.contains('strike')?1:0,f.querySelector('.pt').textContent,f.querySelectorAll('img.coin').length])");
  ok('Game recap opens: ten boxes, one per ball thrown with its points and strike mark',A.ev("!$('winSheet').hidden&&$('winCard').hidden")&&fr.length===10&&fr.filter(f=>f[0]).length===4&&balls.every((b,i)=>fr[i][0]===1&&fr[i][1]===b.x&&fr[i][2]===String(b.n)),JSON.stringify(fr));
  ok('Game recap: balls not used show as coins, one per dollar they paid',fr.slice(4).reduce((a,f)=>a+f[3],0)===p.extra&&fr.slice(4).every(f=>!f[0]&&f[2]===''));
  ok('Game recap: score and margin match the game',A.ev("num($('winSheet').querySelector('.n'))===run.pay.t&&$('winSheet').querySelector('.tagb').textContent==='+'+(run.pay.t-run.pay.target)"));
  const work=J(A,'workOf(run.pay.balls)');
  ok('Game recap: a tile for each piece that did the work, none invented',A.ev("$('winSheet').querySelectorAll('.did button').length")===work.length&&work.every(o=>o.n>0&&o.pts>0&&balls.some(b=>b.n>0&&b.nt.length)),JSON.stringify(work));
  A.ev("$('winRecap').click()");
  ok('Game recap closes back to the win card',A.ev("$('winSheet').hidden&&!$('winCard').hidden&&$('winRecap').textContent==='Game recap'&&$('winCash').textContent==='$'+run.cash"));
  const save=A.ev("localStorage.getItem('advten-save')");
  ok('the run is saved on the win card with its balls',JSON.parse(save).screen==='win'&&JSON.stringify(JSON.parse(save).run.pay.balls)===JSON.stringify(balls));
  const B=open(save);
  setTimeout(()=>{B.ev(KIT);
    ok('after a reload on the win card: the card is back with the same per-ball results',B.ev("!$('win').hidden")&&JSON.stringify(J(B,'run.pay.balls'))===JSON.stringify(balls));
    B.ev("$('winRecap').click()");
    ok('after a reload: Game recap shows the same balls',JSON.stringify(J(B,"[...$('winSheet').querySelectorAll('.fr.used .pt')].map(e=>e.textContent)"))===JSON.stringify(balls.map(b=>String(b.n))));
    // a save from before this change has no balls in run.pay: the card rebuilds them from the saved score sheet
    const old=JSON.parse(save);delete old.run.pay.balls;delete old.run.pay.toll;const C=open(JSON.stringify(old));
    setTimeout(()=>{ok('an older save (no balls in the pay) still opens the card and the recap',C.ev("!$('win').hidden")&&J(C,'run.pay.balls').map(b=>b.n).join()===balls.map(b=>b.n).join());
      B.ev("$('winRecap').click();$('winNext').click()");
      ok('Next leads to the shop after a game that was not a boss',B.ev("$('win').hidden&&!$('shop').hidden&&$('claw').hidden"));

      // ---- 2: Fare is its own pay line ----
      const F=open();F.ev(KIT);F.ev("run.rack.forEach(it=>it.pw=['toll']);startGame();if(!$('intro').hidden)$('introGo').click();");const fc0=F.ev('run.cash');
      // the fares are set to the game's cap of $3 before the last ball, the way resolve() books them (tips, cash, lifetime cash), so the case no longer depends on which pins a random throw fells on the front row
      F.ev("run.target=1e9;play(4);{const c=3-run.tips;run.tips+=c;run.cash+=c;runTot().cash+=c;}run.target=Math.max(1,total());play(1);");
      const tips=F.ev('run.pay.toll'),frow=J(F,"[...$('winPay').querySelectorAll('.trow:not(.sum)')].map(r=>[r.className,num(r.lastElementChild)])");
      ok('precondition: fares were collected in the game',tips>0,'toll '+tips);
      ok('Fare shows as a line and the lines still add up to the cash paid',frow.some(r=>/toll/.test(r[0])&&r[1]===tips)&&frow.reduce((a,r)=>a+r[1],0)===F.ev('run.cash')-fc0&&F.ev("num($('winPay').querySelector('.trow.sum b'))")===F.ev('run.cash')-fc0,JSON.stringify(frow));

      // ---- 3: a game won on the last ball ----
      const L=open();L.ev(KIT);L.ev('winAfter(10)');
      ok('won on the last ball: no balls-left line, pay is the base alone',L.ev("!$('win').hidden&&run.pay.left===0&&$('winPay').querySelectorAll('.trow.balls').length===0&&num($('winPay').querySelector('.trow.sum b'))===run.pay.base"));
      L.ev("$('winRecap').click()");ok('its recap: ten balls used, no coins',L.ev("$('winSheet').querySelectorAll('.fr.used').length===10&&$('winSheet').querySelectorAll('.fr img.coin').length===0"));

      // ---- round 5: Game recap, a frame tapped opens its score card (points × Mult, what added, the pins' values); a tap closes it; an older save's frames open too ----
      {const R=open();R.ev(KIT);R.ev("run.rack[4].pw=['spark'];winAfter(4);$('winRecap').click();");
        const fb=J(R,"run.pay.balls[0]");ok('recap frames carry points, score, costs and the fallen pins\' values from resolve',fb.pt>0&&fb.sc!==undefined&&Array.isArray(fb.pv)&&fb.pv.length>0&&fb.pv.reduce((a,b)=>a+b,0)<=fb.pt,JSON.stringify(fb));
        R.ev("$('winSheet').querySelector('.fr[data-i=\"0\"]').click()");
        ok('   tapping frame 1 opens its card: "Frame 1", the score, points × Mult and the pins',R.ev("(()=>{const c=$('recapCard'),b=run.pay.balls[0];return !!c&&/Frame 1/.test(c.textContent)&&c.querySelector('strong').textContent.replace('−','-')===(b.sc<0?'-'+(-b.sc):'+'+b.sc)&&(!(b.pt>0)||c.querySelector('.eq .pt').textContent.startsWith(String(b.pt)))&&new RegExp('Pins'+b.pv.join(' \\\\+ ')).test(c.textContent);})()"),R.ev("$('recapCard')&&$('recapCard').textContent"));
        ok('   its notes are the frame\'s own (what added to points and Mult)',R.ev("[...$('recapCard').querySelectorAll('.nt span')].map(e=>e.textContent).join('|')===run.pay.balls[0].nt.join('|')"));
        R.ev("document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");ok('   a tap anywhere closes it',R.ev("!$('recapCard')"));
        R.ev("run.pay.balls=run.pay.balls.map(b=>({n:b.n,x:b.x,m:b.m,nt:b.nt}));winRecap(false);winRecap(true);$('winSheet').querySelector('.fr[data-i=\"1\"]').click()");
        ok('   a frame from an older save (no points stored) still opens, with its score and notes',R.ev("!!$('recapCard')&&/Frame 2/.test($('recapCard').textContent)&&/\\+|−/.test($('recapCard').querySelector('strong').textContent)"));
        R.ev("$('winRecap').click()");ok('   going back from the recap closes it',R.ev("!$('recapCard')"));}

      // ---- 4: a boss beaten leads to the prize counter ----
      const X=open();X.ev(KIT);X.ev("run.game=2;startGame();if(!$('intro').hidden)$('introGo').click();winAfter(3);cancelAnimationFrame(clawRAF);clawRAF=0;");
      ok('boss beaten: the title names the boss, the card is the tally with Game recap',X.ev("!$('win').hidden&&$('winTitle').textContent===BOSSES[run.bosses[0]].name+' beaten'&&$('winPay').querySelectorAll('.trow').length>=2&&!$('winRecap').hidden&&num($('winPay').querySelector('.trow.base b'))===8"),X.ev("$('winTitle').textContent"));
      ok('boss beaten: the button is named for the prize counter',X.ev("$('winNext').textContent==='Prize counter'"));
      // round 5 (Bev beat Pin quota with 4 balls left and saw no balls-left line): a boss win pays for frames left the same way, and the card shows it
      ok('boss beaten on frame 3: 7 frames left pay $4 (the most), cash and card agree: the boss $8 + $4',X.ev("run.pay.left===7&&run.pay.extra===4&&run.pay.earn===12&&/7 frames left/.test($('winPay').textContent)&&num($('winPay').querySelector('.trow.balls>b'))===4&&num($('winPay').querySelector('.trow.sum>b'))===12"),X.ev("JSON.stringify(run.pay)+' '+$('winPay').textContent"));
      {const Y=open();Y.ev(KIT);Y.ev("run.game=2;startGame();if(!$('intro').hidden)$('introGo').click();const c0=run.cash;winAfter(6);window._c0=c0;cancelAnimationFrame(clawRAF);clawRAF=0;");
        ok('boss beaten on frame 6: 4 frames left, +$4, the same as any other win',Y.ev("run.pay.left===4&&run.pay.extra===4&&run.cash-_c0===PAY[2]+4&&/4 frames left/.test($('winPay').textContent)"),Y.ev("JSON.stringify(run.pay)"));
        // with motion on (a phone): a tap on Prize counter while the pay lines still come in shows the whole tally first; the next tap goes on
        Y.ev("document.body.animate=function(){return{cancel(){},finished:Promise.resolve()};};showWin();");
        ok('   with motion, the pay lines come in over time (the balls-left line is not in at once)',Y.ev("winTallying()&&!$('winPay').querySelector('.trow.balls').classList.contains('in')"));
        Y.ev("$('winNext').dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1}))");
        ok('   a first tap on Prize counter shows the whole tally, balls-left line included, and stays',Y.ev("!$('win').hidden&&!winTallying()&&$('winPay').querySelector('.trow.balls').classList.contains('in')&&$('winPay').querySelector('.trow.sum').classList.contains('in')"));
        Y.ev("$('winNext').dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1}));cancelAnimationFrame(clawRAF);clawRAF=0;");ok('   the second tap goes to the prize counter',Y.ev("$('win').hidden&&!$('claw').hidden"));}
      X.ev("$('winNext').click();cancelAnimationFrame(clawRAF);clawRAF=0;");
      ok('boss beaten: it leads to the prize counter, not the shop',X.ev("$('win').hidden&&!$('claw').hidden&&$('shop').hidden"));

      // ---- 5: Run over ----
      const O=open();O.ev(KIT);O.ev("run.gear.home=true;run.target=1e9;play(20,3);");
      const E=J(O,'run.end'),key=J(O,"[...$('overBar').querySelectorAll('.segkey span')].map(s=>[s.firstElementChild.className,s.textContent])");
      const sp=E.balls.filter(b=>b.x).reduce((a,b)=>a+b.n,0),op=E.balls.filter(b=>!b.x).reduce((a,b)=>a+b.n,0),kn=c=>{const k=key.find(k=>k[0]===c);return k?+k[1].replace(/^\D*\d+ frames? /,'').replace(/[^0-9-]/g,''):0;};
      ok('Run over shown with ten balls recorded',O.ev("!$('over').hidden&&$('overTitle').textContent==='Run over'")&&E.balls.length===10);
      ok('Run over: strike points + other balls = the score; + the gap = the target',sp+op===E.t&&kn('gold')===sp&&kn('')===op&&kn('short')===E.target-E.t&&kn('gold')+kn('')+kn('short')===E.target,JSON.stringify(key)+` strikes ${sp} others ${op} score ${E.t}`);
      ok('Run over: score, target and the gap are on the bar line',O.ev("num($('overBar').querySelector('.n'))===run.end.t&&$('overBar').querySelector('.tagb').textContent===(run.end.target-run.end.t)+' short'"));
      ok('Run over in a game that is not a boss game: ended in the game’s name (9 December: Stopped by is for bosses)',O.ev("$('overStop').textContent==='Ended in'+kindName(run.game)&&!$('overStop').querySelector('button')"),O.ev("$('overStop').textContent"));
      ok('Run over: the rack (ten pins), the kit, three records, the twelve pips with the lost game marked',O.ev("$('overMap').children.length===10&&$('overGear').querySelectorAll('button').length===1&&document.querySelectorAll('#overRec>span').length===3&&$('overTrack').querySelectorAll('i.lost').length===1&&$('overTrack').querySelectorAll('.lvl>i').length===12"));
      O.ev("$('overMap').children[0].click()");ok('Run over: a pin tapped reads out what it is; tapped again, the records return',O.ev("$('overMsg').querySelector('h3')!==null&&!$('overRec')")&&(O.ev("$('overMap').children[0].click()"),O.ev("!!$('overRec')")));
      ok('Run over: Results log and New run still work',(O.ev("$('overLog').click()"),O.ev("!$('log').hidden&&$('logText').value.split('\\n').length>10"))&&(O.ev("$('logClose').click();$('again').click()"),O.ev("$('over').hidden&&run.game===0&&g.frame===0")));
      const OB=open();OB.ev(KIT);OB.ev("run.game=2;startGame();if(!$('intro').hidden)$('introGo').click();run.target=1e9;play(20,3);");
      ok('Run over on a boss game: stopped by the boss, which opens to its rule',OB.ev("(()=>{const b=$('overStop').querySelector('button');if(!b||!b.textContent.includes('Stopped by'+BOSSES[run.bosses[0]].name))return false;b.click();return b.classList.contains('open');})()"),OB.ev("$('overStop').textContent"));

      // ---- 6: the rule for the pieces that did the work ----
      const w=J(A,"workOf([{n:60,x:1,m:3,nt:['Crown +1','Flat rate']},{n:0,x:0,m:3,nt:['Tap ×3']},{n:20,x:0,m:2,nt:['Front line ×2','Fare +$1','Net','Made up +9']},{n:90,x:1,m:3,nt:['Crown +2']}])");
      ok('pieces that did the work: only notes that fired on a scoring ball and belong to a piece, ranked by points',w.length===2&&w[0].id==='pin:crown'&&w[0].pts===150&&w[0].v==='+2'&&w[1].id==='gear:frontline'&&w[1].v==='×2',JSON.stringify(w));
      const errs=all.flatMap(x=>x.errs);ok('no script errors',errs.length===0,errs[0]);
      console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);},250);},250);},250);
