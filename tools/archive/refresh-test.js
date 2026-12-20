var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Pin and power refresh (4 December, Josh's picks in docs/design/pin-power-refresh/shortlist.md): each reworked or new pin, power and gear
// checked against the rule the player reads, through the page's own tick, scoreAdv, advance, resolve and saveRun/loadRun under jsdom.
// Real touch, motion and sound are not covered. usage: node tools/refresh-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'});const ev=s=>dom.window.eval(s);
const wait=ms=>new Promise(r=>setTimeout(r,ms));let n=0;const failed=[];
function ok(name,exp,got){n++;const pass=JSON.stringify(exp)===JSON.stringify(got);console.log((pass?'ok   ':'FAIL ')+name+(pass?'':`   expected ${JSON.stringify(exp)}, got ${JSON.stringify(got)}`));if(!pass)failed.push(name);}
const sec=s=>console.log('\n# '+s);
(async()=>{await wait(300);const J=s=>JSON.parse(ev('JSON.stringify('+s+')'));
  ev(`var P=(c,k,v,t,pw,ex,lv)=>mkPin(c,k,v,{t:t||'plain',lv:lv||1,pw:pw||[]},false,ex);
    var clean=()=>{BOSS=null;run.cond=null;run.conds={};run.gear={};run.ball='house';run.target=1e9;run.tips=0;g.pen=null;g.burnt=null;};
    run.game=0;startGame();if(!$('intro').hidden)$('introGo').click();$('shop').hidden=true;clean();
    var A=()=>P(3,0,1,'anchor');
    var sc=(F,L,ctx,gear)=>{F.forEach(p=>p.down=true);return scoreAdv(F,L,gear||{},Object.assign({ball:3,max:10},ctx||{}));};
    var run1=s=>{let i=0;while(!s.done&&i++<4000)tick(s);return s;};
    // fallen pins slide into pin a at speed, one after another from below (the same set-up as powers-test's bump)
    var slide=(a,others,speed,count)=>{const ms=[];for(let i=0;i<count;i++){const m=P(a.c+(i-1)*0,a.k-1,1);m.down=true;m.seen=true;m.popped=true;m.x=a.x+(i-(count-1)/2)*9;m.y=a.y-33-i*30;m.vy=speed;ms.push(m);}
      const s={pins:ms.concat([a],others||[]),t:0,done:false,ev:[],ball:{out:true,gutter:true,x:0,y:-999,vx:0,vy:0,spin:0}};run1(s);return{ms,a,s};};
    var kinds=()=>(g.fx||[]).map(f=>f.k+(f.s?' '+f.s:'')).sort();
    var ball=(pins,down,gut)=>{g.frame=1;g.rackBalls++;g.fx=[];g.pops=[];pins.slice(0,down).forEach(p=>p.down=true);g.pins=pins;g.sim={ball:{gutter:!!gut},pins,ev:[]};g.trail=[];g.mode='settle';resolve();
      const out=kinds();let i=0;while(g.mode==='step'&&i++<10)stepAnim(1);return out;};`);

  sec('Bumper pin (key peg)');
  ok('a pin bouncing off it (hard enough to fell a plain pin): it stands, and the pin is counted',{stand:true,bump:1},J(`(()=>{clean();const b=P(0,2,1,'peg');const r=slide(b,[],600,1);return{stand:!b.down,bump:(b.bump||[]).length};})()`));
  ok('scored: one pin bounced: +1 Mult (a ball of ×2)',{m:2,note:true},J(`(()=>{clean();const b=P(0,2,1,'peg');b.bump=[P(1,1,1)];const r=sc([P(1,1,1)],[b,A()]);return{m:r.m,note:r.notes.includes('Bumper +1 Mult')};})()`));
  ok('three pins bounced: +2× (the cap); level 2: +3×; level 3: +4× with four',[3,4,5],J(`(()=>{clean();const out=[];for(const [lv,k] of [[1,3],[2,3],[3,4]]){const b=P(0,2,1,'peg',[],null,lv);b.bump=Array.from({length:k},()=>P(1,1,1));out.push(sc([P(1,1,1)],[b,A()]).m);}return out;})()`));
  ok('the ball knocks it down: no bounce, no ×',1,J(`(()=>{clean();const b=P(0,2,1,'peg');return sc([b],[A()]).m;})()`));
  ok('a ball where pins bounced off it queues its ring with the ball’s ×, in its colour',true,J(`(()=>{clean();const b=P(0,2,1,'peg'),f=P(1,1,1);b.bump=[f];ball([f,b,A()],1);return true;})()`)&&J(`(()=>{clean();const b=P(0,2,1,'peg'),f=P(1,1,1);b.bump=[f];const k=ball([f,b,A()],1);return k.includes('tap x2');})()`));
  ok('its text names the bounce and the cap; the name is Bumper pin',[true,'Bumper pin'],J(`[/bounces off it: \\+1 Mult, up to \\+2\\./.test(PINS.peg.text(1)),PINS.peg.name]`));

  sec('Huddle hub');
  ok('falls with two pins next to it: nothing (late 4 December: it needs 3)',1,J(`(()=>{clean();const h=P(0,2,1,'huddle'),a=P(-1,2,1),b=P(1,2,1);return sc([h,a,b],[A()]).m;})()`));
  ok('falls with three or more next to it: +1×; level 2 +2×, level 3 +3×',[2,3,4],J(`(()=>{clean();const out=[];for(const lv of [1,2,3]){const h=P(0,2,1,'huddle',[],null,lv);const F=[h,P(-1,2,1),P(1,2,1),P(-1,1,1),P(1,1,1)];out.push(sc(F,[A()]).m);}return out;})()`));
  ok('neighbours are the spots they stood on, not where they slid to',2,J(`(()=>{clean();const h=P(0,2,1,'huddle'),a=P(-1,2,1),b=P(1,2,1),c=P(0,1,1);a.x+=200;b.y-=150;c.x-=120;return sc([h,a,b,c],[A()]).m;})()`));
  ok('falls alone: nothing; pins next to it fall but it stands: nothing',[1,1],J(`(()=>{clean();const h=P(0,2,1,'huddle'),h2=P(0,2,1,'huddle');return[sc([h],[P(-1,2,1),A()]).m,sc([P(-1,2,1),P(1,2,1)],[h2,A()]).m];})()`));
  ok('a levelled Huddle no longer brings pins back worth 2',1,J(`(()=>{clean();const h=P(0,1,1,'huddle',[],null,2),a=P(2,3,1);const st=advance([h],[a],()=>.5,3,{gear:{}});return st.fresh[0].v;})()`));

  sec('Waking Sleeper');
  ok('stood 1 hit ball: +1×; 3: +3×; 9: +3×',[2,4,4],J(`(()=>{clean();return[1,3,9].map(wk=>sc([P(0,1,1,'sleeper',[],{wk})],[A()]).m);})()`));
  ok('the count rides with the save',2,J(`(()=>{clean();run.rack[3]={t:'sleeper',lv:1,pw:[]};g.pins=[mkPin(0,1,4,run.rack[3],false,{wk:2})];g.frames=g.frames||[];saveRun('aim');const d=JSON.parse(localStorage.getItem(SAVE));return d.g.pins[0].wk;})()`));

  sec('Value mirror and Fuse in a played ball');
  ok('a Mirror beside a 16 that stands is worth 32 after the ball, and its value shows the change',{v:32,fx:true},J(`(()=>{clean();const m=P(0,1,1,'mirror'),a=P(1,1,16),f=P(-3,0,1);const k=ball([f,m,a,A()],1);const q=g.pins.find(p=>p.item===m.item);return{v:q.v,fx:k.includes('head')};})()`));
  ok('Fuse crossing after a gutter ball: no Fuse note; after a hit: Fuse',[false,true],J(`(()=>{clean();const r=[];for(const d of [0,1]){const f=P(0,LK(),4,'fuse'),x=P(-3,0,1),a=P(3,0,8);g.frame=1;g.pins=[x,f,a];if(d)x.down=true;g.sim={ball:{gutter:!d},pins:g.pins,ev:[]};g.trail=[];g.mode='settle';resolve();r.push((g.frames[g.frame-1]||{nt:[]}).nt.includes('Fuse'));let i=0;while(g.mode==='step'&&i++<10)stepAnim(1);}return r;})()`));

  sec('Shield: a paid save');
  ok('the ball hits a Shield pin worth 8 dead centre: it stands, the ball scores three times its 8, and the ball is ×2',{stand:true,pts:24,note:true},J(`(()=>{clean();const sp=P(0,2,8,'plain',['shield']);const s=newSim([sp,A()],makePath(180,180,0),1,0);run1(s);const F=s.pins.filter(p=>p.down),L=s.pins.filter(p=>!p.down);const r=scoreAdv(F,L,{},{ball:3,max:10});return{stand:!sp.down,pts:r.pts,note:r.notes.includes('Shield +24')&&r.notes.includes('Shield +1 Mult')&&r.m===2};})()`));
  ok('a save shows its number on the pin (three times 8)',true,J(`(()=>{clean();const sp=P(0,2,8,'plain',['shield']);sp.saved=1;return ball([P(-3,4,1),sp,A()],1).includes('crowd +24');})()`));
  ok('Single count: a save pays nothing',0,J(`(()=>{clean();BOSS=Object.assign({},BOSSES.single);const sp=P(0,2,8,'plain',['shield']);sp.saved=1;const r=sc([],[sp,A()]);clean();return r.pts;})()`));
  sec('Bomb: the blast scores twice');
  ok('a Bomb pin worth 1 falls and blasts two pins worth 4 and 8: 1 + 12 + half again (6) = 19',{pts:19,note:true},J(`(()=>{clean();const b=P(0,2,1,'plain',['bomb']),a=P(1,3,4),c=P(-1,1,8);b.down=true;const s={pins:[b,a,c,A()],t:0,done:false,ev:[],ball:{out:true,gutter:true,x:0,y:-999,vx:0,vy:0,spin:0}};run1(s);const F=s.pins.filter(p=>p.down),L=s.pins.filter(p=>!p.down);const r=scoreAdv(F,L,{},{ball:3,max:10});return{pts:r.pts,note:r.notes.includes('Bomb +6')};})()`));
  ok('the blasted pins blink on the lane',2,J(`(()=>{clean();const a=P(1,3,4),c=P(-1,1,8);a.blast=1;c.blast=1;return ball([a,c,P(0,2,1,'plain',['bomb']),A()],3).filter(k=>k==='blink').length;})()`));
  sec('Rent, Head start, Quick growth');
  ok('Rent on a standing 16: +8 on a hit ball, nothing on a gutter ball; on a standing 2: +5 (the floor)',[8,0,5],J(`(()=>{clean();const a=P(0,0,16,'plain',['rent']);return[sc([P(3,4,1)],[a]).pts-1,sc([],[P(0,0,16,'plain',['rent'])]).pts,sc([P(3,4,1)],[P(0,0,2,'plain',['rent'])]).pts-1];})()`));
  ok('Head start: 4, 8, 16; its card says so; price $5',[[4,8,16],true,5],J(`[[1,2,3].map(n=>startV({t:'plain',lv:1,pw:Array(n).fill('head')})),/worth 4/i.test(POWERS.head.text(1)),POWERS.head.cost]`));
  ok('Quick growth: 32 grows to 64, and no further; a plain pin stops at 32',[64,64,32],J(`(()=>{clean();const g1=advance([P(0,0,32,'anchor',['quick'])],[],()=>.5,3,{gear:{}}).kept[0].v,g2=advance([P(0,0,64,'anchor',['quick'])],[],()=>.5,3,{gear:{}}).kept[0].v,g3=advance([P(0,0,32,'anchor')],[],()=>.5,3,{gear:{}}).kept[0].v;return[g1,g2,g3];})()`));
  sec('Pull back (new power)');
  ok('it falls: the standing pin next to it goes back two rows (row 2 to row 0) and still grows; a pin further off advances',{near:[0,8],far:[2,8]},J(`(()=>{clean();const pb=P(0,2,1,'plain',['pull']),a=P(1,2,4),far=P(-3,1,4);const st=advance([a,far],[pb],()=>.5,3,{gear:{}});const q=st.kept.find(p=>p.item===a.item),f=st.kept.find(p=>p.item===far.item);return{near:[q.k,q.v],far:[f.k,f.v]};})()`));
  ok('a pin 91 away: once on the pin it doesn’t reach (it advances to row 2); twice it does (back to row 0)',[2,0],J(`(()=>{clean();const r=[];for(const n of [1,2]){const pb=P(0,2,1,'plain',Array(n).fill('pull')),a=P(2,1,4);r.push(advance([a],[pb],()=>.5,3,{gear:{}}).kept[0].k);}return r;})()`));
  ok('a pin on the back row stays on it',0,J(`(()=>{clean();const pb=P(0,1,1,'plain',['pull']),a=P(1,0,4);return advance([a],[pb],()=>.5,3,{gear:{}}).kept[0].k;})()`));
  ok('in a game: the note, and the two chevrons on the pin it sent back',{note:true,fx:true},J(`(()=>{clean();const pb=P(0,2,1,'plain',['pull']),a=P(1,2,4);const k=ball([pb,a,A()],1);return{note:(g.frames[g.frame-1].nt||[]).includes('Pull back'),fx:k.includes('pull')};})()`));
  ok('it is sold: in POWERS, on the shop track, with a log letter',[true,true,'u'],J(`[!!POWERS.pull,TRACK.some(t=>t[0]==='pow'&&t[1]==='pull'),PWCODE.pull]`));
  ok('a pin carrying it saves and reloads with it',['pull'],J(`(()=>{clean();run.rack[2]={t:'plain',lv:1,pw:['pull']};saveRun('shop');const d=JSON.parse(localStorage.getItem(SAVE));return d.run.rack[2].pw;})()`));
  sec('A game ends once the target is reached, Runaway pay included');
  ok('a Runaway crossing on a gutter ball pays 32 past a target 20 away: the game is over on that ball',{mode:'over',won:true},J(`(()=>{clean();run.target=total()+20;g.frame=2;g.pins=[P(0,LK(),32,'runaway'),P(-3,0,1)];g.sim={ball:{gutter:true},pins:g.pins,ev:[]};g.trail=[];g.mode='settle';resolve();const o={mode:g.mode,won:total()>=run.target};run.target=1e9;return o;})()`));

  sec('New pins');
  ok('Target: the ball knocks it down first: +1×; knocked down second, or by a pin: nothing; level 2: +2×',[2,1,1,3],J(`(()=>{clean();const mk=(by,ord,lv)=>{const t=P(0,2,1,'target',[],null,lv);t.by=by;t.ord=ord;return sc([t,P(1,2,1)],[A()]).m;};return[mk('ball',1),mk('ball',2),mk('pin',1),mk('ball',1,2)];})()`));
  ok('Target: a real ball straight at it (nothing in front): +1×',2,J(`(()=>{clean();const t=P(0,1,1,'target');const s=newSim([t,A()],makePath(180,180,0),1,0);run1(s);const F=s.pins.filter(p=>p.down),L=s.pins.filter(p=>!p.down);return scoreAdv(F,L,{},{ball:3,max:10}).m;})()`));
  ok('Landslide: falls with 5 others: +1×; with 4: nothing',[2,1],J(`(()=>{clean();const F=n=>[P(0,2,1,'landslide')].concat([[-3,4],[-1,4],[1,4],[3,4],[0,3]].slice(0,n).map(([c,k])=>P(c,k,1)));return[sc(F(5),[A()]).m,sc(F(4),[A()]).m];})()`));
  ok('Fading: falls: +1×; after six falls it is a plain pin (and its card counts down)',{m:2,card:true,t:'plain'},J(`(()=>{clean();const it={t:'fading',lv:1,pw:[]};run.rack[7]=it;const m=sc([mkPin(0,2,1,it)],[A()]).m;let card='';for(let i=0;i<6;i++){famAfter([mkPin(0,2,1,it)],{notes:[]});if(i===2)card=itemInfo(it);}const o={m,card:/3 falls left/.test(card),t:it.t};run.rack[7]=newItem('plain');return o;})()`));
  ok('Savings: standing through a hit ball pays $1, a gutter ball nothing, and $2 a game at most',[1,0,2],J(`(()=>{clean();run.rack[6]={t:'savings',lv:1,pw:[]};const c0=run.cash;const out=[];const play=d=>{const sv=mkPin(-3,0,1,run.rack[6]),x=P(0,2,1);g.frame=1;g.pins=[sv,x,A()];if(d)x.down=true;g.sim={ball:{gutter:!d},pins:g.pins,ev:[]};g.trail=[];g.mode='settle';const before=run.cash;resolve();let i=0;while(g.mode==='step'&&i++<10)stepAnim(1);return run.cash-before;};g.saved=0;out.push(play(1));out.push(play(0));play(1);play(1);out.push(g.saved);run.rack[6]=newItem('plain');return out;})()`));
  ok('Savings: its coin shows on the lane; the count rides with the save',{fx:true,saved:1},J(`(()=>{clean();run.rack[6]={t:'savings',lv:1,pw:[]};g.saved=0;const k=ball([P(0,2,1),mkPin(-3,0,1,run.rack[6]),A()],1);saveRun('aim');const d=JSON.parse(localStorage.getItem(SAVE));run.rack[6]=newItem('plain');return{fx:k.includes('fare'),saved:d.g.saved};})()`));
  ok('Trophy: a strike in a game adds 1 to it',1,J(`(()=>{clean();const it={t:'trophy',lv:1,pw:[]};run.rack[8]=it;famAfter([],{strike:true,notes:[]});const x=it.xp;run.rack[8]=newItem('plain');return x;})()`));
  ok('every new pin is sold in the main game, has its material and a level text',true,J(`['target','landslide','fading','trophy'].every(k=>pinSold(k)&&POWN[k]&&PMAT[POWN[k]]&&LVTXT[k]&&PINS[k].fam)`));
  sec('Open roof (gear), retired in round 5 with the Mult stop');
  ok('a save that holds Open roof still loads, keeps it, and the rack and shop draw it (it does nothing)',[true,true],J(`(()=>{const g0=Object.assign({},run.gear);run.gear={roof:true};saveRun('aim');run.gear={};const ok1=loadRun()!==false&&!!run.gear.roof;let ok2=true;try{gearNames();drawGear(document.createElement('div'),()=>{},null,true);}catch(e){ok2=false;}run.gear=g0;return[ok1,ok2];})()`));
  ok('no Mult stop: the same pieces make ×7 with or without Open roof (a Spark, an Untouched, Row sweep, a level-3 Huddle with three beside it; one of each counts since 5 December)',[7,7],J(`(()=>{clean();const F=()=>{const h=P(0,3,1,'huddle');h.item.lv=3;return [P(-3,4,1,'plain',['spark']),P(3,4,1,'plain',['spark']),P(-1,4,1),P(1,4,1),h,P(0,2,1)];},L=()=>[P(2,1,8,'plain',['tap']),P(-2,1,8,'plain',['tap'])];return[sc(F(),L(),{},{frontline:true}).m,sc(F(),L(),{},{frontline:true,roof:true}).m];})()`));
  ok('it is never offered: in 3000 rolls, not once',0,J(`(()=>{let n=0;const N=3000;for(let i=0;i<N;i++){run.gearOffer=null;run.gear={};rollOffers();if(run.gearOffer&&run.gearOffer.t==='roof')n++;}return n;})()`));
  ok('it is off the shop track and out of the prize counter, still has its drawing (an old save can hold it), and is marked retired',[false,false,true,true],J(`[TRACK.some(t=>t[0]==='gear'&&t[1]==='roof'),(()=>{for(let i=0;i<300;i++)if(rollPrizes().some(p=>p.kind==='gear'&&p.t==='roof'))return true;return false;})(),GEARART.has('roof')||GEARBOLD.has('roof'),!!GEAR.roof.gone]`));

  await wait(200);
  ok('no page errors',[],errs);
  console.log(`\n${n} checks, ${failed.length} failed`);for(const f of failed)console.log('  '+f);
  process.exit(failed.length?1:0);
})();
