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
  ok('scored: one pin bounced: +1× (a ball of ×2)',{m:2,note:true},J(`(()=>{clean();const b=P(0,2,1,'peg');b.bump=[P(1,1,1)];const r=sc([P(1,1,1)],[b,A()]);return{m:r.m,note:r.notes.includes('Bumper +1×')};})()`));
  ok('three pins bounced: +2× (the cap); level 2: +3×; level 3: +4× with four',[3,4,5],J(`(()=>{clean();const out=[];for(const [lv,k] of [[1,3],[2,3],[3,4]]){const b=P(0,2,1,'peg',[],null,lv);b.bump=Array.from({length:k},()=>P(1,1,1));out.push(sc([P(1,1,1)],[b,A()]).m);}return out;})()`));
  ok('the ball knocks it down: no bounce, no ×',1,J(`(()=>{clean();const b=P(0,2,1,'peg');return sc([b],[A()]).m;})()`));
  ok('a ball where pins bounced off it queues its ring with the ball’s ×, in its colour',true,J(`(()=>{clean();const b=P(0,2,1,'peg'),f=P(1,1,1);b.bump=[f];ball([f,b,A()],1);return true;})()`)&&J(`(()=>{clean();const b=P(0,2,1,'peg'),f=P(1,1,1);b.bump=[f];const k=ball([f,b,A()],1);return k.includes('tap x2');})()`));
  ok('its text names the bounce and the cap; the name is Bumper pin',[true,'Bumper pin'],J(`[/bounces off it: \\+1×, up to \\+2×/.test(PINS.peg.text(1)),PINS.peg.name]`));

  sec('Huddle hub');
  ok('falls with two pins next to it: +2×',3,J(`(()=>{clean();const h=P(0,2,1,'huddle'),a=P(-1,2,1),b=P(1,2,1);return sc([h,a,b],[A()]).m;})()`));
  ok('falls with three next to it: +2× (the cap); level 2 +3×, level 3 +4× with four',[3,4,5],J(`(()=>{clean();const out=[];for(const lv of [1,2,3]){const h=P(0,2,1,'huddle',[],null,lv);const F=[h,P(-1,2,1),P(1,2,1),P(-1,1,1),P(1,1,1)];out.push(sc(F,[A()]).m);}return out;})()`));
  ok('neighbours are the spots they stood on, not where they slid to',3,J(`(()=>{clean();const h=P(0,2,1,'huddle'),a=P(-1,2,1),b=P(1,2,1);a.x+=200;b.y-=150;return sc([h,a,b],[A()]).m;})()`));
  ok('falls alone: nothing; pins next to it fall but it stands: nothing',[1,1],J(`(()=>{clean();const h=P(0,2,1,'huddle'),h2=P(0,2,1,'huddle');return[sc([h],[P(-1,2,1),A()]).m,sc([P(-1,2,1),P(1,2,1)],[h2,A()]).m];})()`));
  ok('a levelled Huddle no longer brings pins back worth 2',1,J(`(()=>{clean();const h=P(0,1,1,'huddle',[],null,2),a=P(2,3,1);const st=advance([h],[a],()=>.5,3,{gear:{}});return st.fresh[0].v;})()`));

  sec('Waking Sleeper');
  ok('stood 1 hit ball: +1×; 3: +3×; 9: +3×',[2,4,4],J(`(()=>{clean();return[1,3,9].map(wk=>sc([P(0,1,1,'sleeper',[],{wk})],[A()]).m);})()`));
  ok('the count rides with the save',2,J(`(()=>{clean();run.rack[3]={t:'sleeper',lv:1,pw:[]};g.pins=[mkPin(0,1,4,run.rack[3],false,{wk:2})];g.frames=g.frames||[];saveRun('aim');const d=JSON.parse(localStorage.getItem(SAVE));return d.g.pins[0].wk;})()`));

  sec('Value mirror and Fuse in a played ball');
  ok('a Mirror beside a 16 that stands is worth 32 after the ball, and its value shows the change',{v:32,fx:true},J(`(()=>{clean();const m=P(0,1,1,'mirror'),a=P(1,1,16),f=P(-3,0,1);const k=ball([f,m,a,A()],1);const q=g.pins.find(p=>p.item===m.item);return{v:q.v,fx:k.includes('head')};})()`));
  ok('Fuse crossing after a gutter ball: no Fuse note; after a hit: Fuse',[false,true],J(`(()=>{clean();const r=[];for(const d of [0,1]){const f=P(0,LK(),4,'fuse'),x=P(-3,0,1),a=P(3,0,8);g.frame=1;g.pins=[x,f,a];if(d)x.down=true;g.sim={ball:{gutter:!d},pins:g.pins,ev:[]};g.trail=[];g.mode='settle';resolve();r.push((g.frames[g.frame-1]||{nt:[]}).nt.includes('Fuse'));let i=0;while(g.mode==='step'&&i++<10)stepAnim(1);}return r;})()`));

  sec('A game ends once the target is reached, Runaway pay included');
  ok('a Runaway crossing on a gutter ball pays 32 past a target 20 away: the game is over on that ball',{mode:'over',won:true},J(`(()=>{clean();run.target=total()+20;g.frame=2;g.pins=[P(0,LK(),32,'runaway'),P(-3,0,1)];g.sim={ball:{gutter:true},pins:g.pins,ev:[]};g.trail=[];g.mode='settle';resolve();const o={mode:g.mode,won:total()>=run.target};run.target=1e9;return o;})()`));

  await wait(200);
  ok('no page errors',[],errs);
  console.log(`\n${n} checks, ${failed.length} failed`);for(const f of failed)console.log('  '+f);
  process.exit(failed.length?1:0);
})();
