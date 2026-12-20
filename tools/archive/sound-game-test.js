// Sound in the game (9 December; docs/design/sound/PICKS.md): under jsdom, where there is no AudioContext.
//   1. the page loads with no errors; SND has the picks; every SND call is a no-op (returns 0, or a handle whose stop() does nothing),
//      touches never make an AudioContext, and no sound call touches Math.random (the game's)
//   2. Sound and Music in Menu (Your rack): they switch, read On/Off, save under advten-sound only (not advten-save or advten-progress)
//      and come back on a reload; Menu's "To the cover" is the old Menu's way out
//   3. the wiring, with SND's functions swapped for recorders: a scripted ball (release, roll, impact, the pins on the ladder, the advance,
//      the card's ticks, the strike, the slam, the bar), a shop buy, a level up, a sell, a reroll, can't afford, Undo, button taps (none on
//      THROW/READY), a won game (once, whether WON shows or not), a lost run (the music sinks), a boss game's intro
// Real touch, iOS Safari and how any of it sounds are not covered. usage: node tools/sound-game-test.js
const {DRIVE,FIXTURE,openGame,wait}=require('../counter-lib.js');
let n=0,fails=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x).slice(0,600):''));if(!c)fails++;};
const allErrs=[];
// swap SND's event functions (and the band's) for recorders; window.SC holds the calls as 'name' or 'name:arg'
const STUB=`(()=>{window.SC=[];const rec=(k,a)=>SC.push(a===undefined||typeof a==='object'?k:k+':'+a);
  for(const k of Object.keys(SND.variants).concat(['newBall'])){const f=SND[k];SND[k]=function(a,o){rec(k,a);return f.call(SND,a,o);};}
  SND.roll=function(){rec('roll');return{stop(){rec('roll.stop');},dur:0};};SND.clawMove=function(){rec('clawMove');return{stop(){rec('clawMove.stop');},dur:0};};
  for(const k of ['fall','start','stop','setMode']){const f=SND.band[k];SND.band[k]=function(a){rec('band.'+k);return f.call(SND.band,a);};}
  return true;})()`;
const calls=s=>s.J('SC.splice(0)');
const AIM=`g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;`;
(async()=>{
  // ---------- 1. silent without audio ----------
  {const s=openGame('?sf=1');await wait(400);allErrs.push(s.errs);
    ok('the page loads with no errors',!s.errs.length,s.errs);
    ok('SND is in the game with the picks (pin: ladder, strike: stab, slam, music hall)',s.J(`SND.pick.pin==='ladder'&&SND.pick.strike==='stab'&&SND.pick.slam==='land'&&SND.music.pick==='hall'&&typeof SND.band.start==='function'`));
    const r=s.J(`(()=>{let rnd=0;const R=Math.random;Math.random=()=>{rnd++;return R();};const out=[];
      for(const k of Object.keys(SND.variants)){const v=SND[k](4,{});out.push([k,v&&typeof v==='object'?'handle:'+v.dur:v]);if(v&&v.stop)v.stop();}
      out.push(['band.start',SND.band.start('lane')],['newBall',SND.newBall()],['unlock',!!SND.unlock().ctx],['now',SND.now()]);SND.band.setMode('boss');SND.band.fall();SND.band.stop();SND.cut();SND.duck(0,.5,1);
      Math.random=R;return {out,rnd,ctx:SND.ctx};})()`);
    ok('every SND event is a no-op without an AudioContext ('+r.out.length+' calls: 0, or a handle of length 0)',r.out.every(([k,v])=>v===0||v==='handle:0'||v===false||v==null)&&r.ctx===null,r.out.filter(([k,v])=>!(v===0||v==='handle:0'||v===false||v==null)));
    ok('   and none of them touches Math.random',r.rnd===0,r.rnd);
    s(`document.body.dispatchEvent(new window.Event('touchend',{bubbles:true}));$('rackBtn').click();$('rackClose').click();`);
    ok('touches and clicks under jsdom never make an AudioContext (the bots stay silent)',s.J('SND.ctx===null&&SNDOK===false'));}
  // ---------- 2. the switches ----------
  {const s=openGame('?sf=1');await wait(300);allErrs.push(s.errs);
    s(`openBuild();$('rackMenu').click();`);
    ok('Menu opens the Menu sheet (Your rack closes) with Sound On and Music On',s.J(`!$('menuSheet').hidden&&$('rackSheet').hidden&&$('sndFx').getAttribute('aria-pressed')==='true'&&$('sndFx').textContent.trim()==='SoundOn'&&$('sndMus').textContent.trim()==='MusicOn'`));
    ok('   with nothing saved yet (default: both on)',s.J(`localStorage.getItem('advten-sound')===null`));
    s(`$('sndFx').click();`);
    ok('Sound off: reads Off, SND.fxOff, saved as {"fx":false,"music":true}',s.J(`$('sndFx').getAttribute('aria-pressed')==='false'&&/Off$/.test($('sndFx').textContent)&&SND.fxOff===true&&localStorage.getItem('advten-sound')==='{"fx":false,"music":true}'`),s.J(`localStorage.getItem('advten-sound')`));
    s(`$('sndMus').click();`);
    ok('Music off: saved as {"fx":false,"music":false}',s.J(`localStorage.getItem('advten-sound')==='{"fx":false,"music":false}'&&$('sndMus').getAttribute('aria-pressed')==='false'`));
    ok('   the run save and the progress never hold the settings',s.J(`!/"fx"|"music":(true|false)/.test((localStorage.getItem('advten-save')||'')+(localStorage.getItem('advten-progress')||''))`));
    const store={'advten-sound':s.J(`localStorage.getItem('advten-sound')`),'advten-save':s.J(`localStorage.getItem('advten-save')`)};
    s(`$('menuDone').click();`);ok('Done closes the Menu',s.J(`$('menuSheet').hidden&&$('rackSheet').hidden`));
    ok('Menu keeps the way back to the cover, as "To the cover", beside Done',s.J(`$('menuCover').textContent==='To the cover'&&$('menuCover').nextElementSibling===$('menuDone')`));
    const s2=openGame('?sf=1',store);await wait(300);allErrs.push(s2.errs);
    ok('a reload keeps both off (SND.fxOff, the switches read Off)',s2.J(`SNDSET.fx===false&&SNDSET.music===false&&SND.fxOff===true&&(openBuild(),$('rackMenu').click(),$('sndFx').getAttribute('aria-pressed')==='false'&&$('sndMus').getAttribute('aria-pressed')==='false')`));
    s2(`$('sndFx').click();$('sndMus').click();`);
    ok('   and switching back on saves {"fx":true,"music":true}',s2.J(`localStorage.getItem('advten-sound')==='{"fx":true,"music":true}'&&SND.fxOff===false`));
    ok('Sound off makes every effect a no-op even with audio (the wrapper returns before building anything)',s2.J(`(()=>{SND.setFx(false);const a=SND.pin(4),b=SND.roll(1),c=SND.slam({score:9,need:9});SND.setFx(true);return a===0&&b.dur===0&&c===0;})()`));}
  // ---------- 3. the wiring ----------
  // a scripted ball: straight down the middle at a fresh rack, through the real frame loop (jsdom's animation frames, in real time)
  {const s=openGame('?sf=1&tips=off');await wait(400);allErrs.push(s.errs);s(STUB);
    s(`(()=>{const L=$('lenOpts').querySelector('button[data-n="4"]');if(!$('lenSheet').hidden&&L)L.click();if(!$('intro').hidden)$('introGo').click();run.target=9999;})()`);calls(s);
    s(`$('throw').click();`);
    ok('THROW the first time (READY) makes no sound at all: no tap, no release',calls(s).length===0);
    s(AIM+`throwBall();`);
    let t0=Date.now();while(Date.now()-t0<9000){await wait(200);if(s.J(`g.mode==='aim'&&(!g.tally||g.tally.landed)&&g.frames[0].balls.length>0`))break;}
    const c=calls(s),i=k=>c.findIndex(x=>x===k||x.startsWith(k+':')),all=k=>c.filter(x=>x===k||x.startsWith(k+':'));
    const fell=s.J(`g.frames[0].pt!=null?g.frames[0].pv.length:-1`),strike=s.J(`g.frames[0].marks[0]==='X'`);
    ok(`a ball: newBall, release, roll, then the impact on the first pin and one pin call per fallen pin (${fell} fell${strike?', a strike':''})`,c[0]==='newBall'&&c[1]==='release'&&c[2]==='roll'&&i('impact')>2&&c[i('impact')-1]==='roll.stop'&&/^pin:/.test(c[i('impact')+1])&&all('pin').length===fell,c);
    ok('   then the score card: the Points ticks on the ladder from step 0 up, in order, then the slam (with the ball\'s score and what the game needed), then the score bar\'s count, last',
      all('tick').length>0&&all('tick').every((x,k)=>x==='tick:'+k)&&i('tick')>i('pin')&&i('slam')>c.lastIndexOf(all('tick').slice(-1)[0])&&i('bar')>i('slam')&&s.J(`g.tally.snd.score===g.frames[0].balls[0]&&g.tally.snd.need===9999`),c);
    ok('   the board advances (with the advance call) on a ball that isn\'t the last',all('advance').length===1);
    ok('   nothing for READY or the needle, no gutter on a straight ball, no win',!c.some(x=>/^(tap|gutter|win|runOver)/.test(x)),c);
    // a score card with a strike and a +1 Mult, through the real tallyTick: ticks, the strike on its Strike step, a bump above it, the slam, the bar
    s(`(()=>{const fell=g.pins.slice(0,4);const r={pts:fell.reduce((a,p)=>a+p.v,0),m:3,notes:['Strike +1 Mult','Spark +1 Mult'],strike:true};r.score=r.pts*3;
      g.toast='x';$('toast').innerHTML=tallyHtml({strike:true,score:r.score,pts:r.pts,m:3,notes:r.notes,cost:0});g.tally=tallyPlan(r,fell,total());g.tally.snd={score:r.score,need:50};g.toastT=9;g.toastHold=true;})()`);
    t0=Date.now();while(Date.now()-t0<5000){await wait(150);if(s.J('!g.tally||g.tally.landed'))break;}
    const ct=calls(s),ti=ct.filter(x=>x.startsWith('tick:')),mi=ct.filter(x=>/^(strike|mult):/.test(x));
    ok('a strike card: ticks 0 up, then strike:2 on the step above the last tick, then mult on the next step, then slam and bar',ti.length>0&&ti.every((x,k)=>x==='tick:'+k)&&mi.join()==='strike:2,mult:'+(ti.length+1)&&ct.indexOf('slam')>ct.indexOf(mi[1])&&ct.indexOf('bar')>ct.indexOf('slam'),ct);
    // a gutter ball: one clunk, the roll stops
    s(`g.ready=true;g.phase=.25;g.sx=100;g.ex=60;g.bx=100;g.bend=0;throwBall();`);t0=Date.now();while(Date.now()-t0<7000){await wait(200);if(s.J(`g.mode==='aim'`))break;}
    const cg=calls(s);ok('a gutter ball: release, roll, the roll stops, one gutter clunk, no pins',cg.includes('release')&&cg.filter(x=>x==='gutter').length===1&&cg.indexOf('roll.stop')<cg.indexOf('gutter')&&!cg.includes('pin')&&!cg.includes('impact'),cg);
    // the run lost: the music sinks
    s(`g.frames.forEach(f=>{f.balls=[];f.marks=[];});g.frames[0].balls=[1];g.frame=5;g.mode='over';run.target=999;endGame();`);
    const cl=calls(s);ok('a lost run: runOver, then the band falls',cl.join()==='runOver,band.fall',cl);}
  // a won game: WON (gameWon) plays the target-reached sound once; with no WON (the bots, reduced motion) endGame plays it
  {const s=openGame('?sf=1&tips=off');await wait(300);allErrs.push(s.errs);s(STUB);
    s(`(()=>{const L=$('lenOpts').querySelector('button[data-n="4"]');if(!$('lenSheet').hidden&&L)L.click();if(!$('intro').hidden)$('introGo').click();run.game=0;startGame();})()`);calls(s);
    s(`g.frames[0].balls=[500];g.frame=1;g.mode='over';gameWon();endGame();`);
    let c=calls(s);ok('a won game with WON: win once (at WON), not again at the win card',c.filter(x=>x==='win').length===1&&c[0]==='win',c);
    s(`$('winNext').click();if(!$('claw').hidden){$('claw').hidden=true;CL=null;showShop();}`);calls(s);
    s(`run.game=1;startGame();g.frames[0].balls=[500];g.frame=1;g.mode='over';endGame();`);
    c=calls(s);ok('a won game without WON (the bots): win from endGame, once; startGame brings the ball back first',c.join()==='ballReturn,win',c);
    s(`$('winNext').click();if(!$('claw').hidden){$('claw').hidden=true;CL=null;showShop();}`);calls(s);
    s(`run.game=2;startGame();showIntro();`);c=calls(s);ok('a boss game: its intro plays bossAppear (and no ball return until it closes)',c.includes('bossAppear')&&!c.includes('ballReturn'),c);
    s(`$('introGo').click();`);c=calls(s);ok('   Bowl: the ball comes back (and the button taps)',c.includes('ballReturn')&&c.includes('tap'),c);
    s(`g.frames[0].balls=[5000];g.frame=1;g.mode='over';endGame();`);c=calls(s);ok('   beaten: bossBeaten',c.includes('bossBeaten')&&!c.includes('win'),c);}
  // the shop: the Pro shop counter's fixture, drags as a finger (tools/counter-lib.js)
  {const s=openGame('?sf=1&look=rec');await wait(300);allErrs.push(s.errs);s(FIXTURE);s(DRIVE);s(STUB);calls(s);
    s(`cdrag('pin',1,['spot',2])`);await wait(300);
    let c=calls(s);ok('a shop buy (a pin dropped on a bare pin): pickUp as it lifts, then buy',c.join()==='pickUp,buy',c);
    s(`$('shopUndo').click()`);c=calls(s);ok('Undo: undo, and no button tap with it',c.join()==='undo',c);
    s(`cdrag('pin',0,['spot',4])`);await wait(300);
    c=calls(s);ok('a level up (the Runner copy on your Runner): pickUp, then levelUp to level 2',c.join()==='pickUp,levelUp:2',c);
    s(`cdrag('pow',0,['spot',2])`);await wait(300);
    c=calls(s);ok('a power fitted: pickUp, place, then the coin',c.join()==='pickUp,place,coin',c);
    s(`csell(0,0)`);await wait(100);c=calls(s);ok('a sell (a ring\'s Sell): sell, and no tap',c.join()==='sell',c);
    s(`run.cash=99;showShop();$('shopReroll').click()`);c=calls(s);ok('a reroll: reroll, no tap',c.join()==='reroll',c);
    s(`run.cash=0;showShop();$('shopReroll').click()`);c=calls(s);ok('Reroll with too little cash: deny',c.join()==='deny',c);
    s(`cdrag('pin',2,['spot',3])`);await wait(300);c=calls(s);ok('a drop with too little cash: pickUp, then deny as it goes back',c.join()==='pickUp,deny',c);
    s(`cdrag('rack',8,['spot',2])`);await wait(300);c=calls(s);ok('two rack pins trade places: pickUp, then a knock (tap)',c.join()==='pickUp,tap',c);
    s(`$('shopNext').click();if(!$('shopNext').hidden&&!$('shop').hidden)$('shopNext').click();`);c=calls(s);ok('Next game: the button taps, the next game brings the ball back (or a boss appears)',c.includes('tap')&&(c.includes('ballReturn')||c.includes('bossAppear')),c);}
  const errs=allErrs.flat();ok('no page errors in any page',!errs.length,errs);
  console.log(`\n${n-fails}/${n} passed`);process.exit(fails?1:0);})();
