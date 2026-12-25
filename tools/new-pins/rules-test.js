// Each new pin's and boss's rule, checked against the page's own scoring, advance, physics and save (jsdom): the game. The pins lab was archived on 25 December; PAGE=labs/archive/new-pins/index.html still checks it.
// usage: node tools/new-pins/rules-test.js   (PAGE=one page only)
if(!process.env.PAGE){let bad=0;for(const p of ['labs/first-run-guide']){console.log('== '+p);bad+=require('child_process').spawnSync(process.execPath,[__filename],{stdio:'inherit',env:Object.assign({},process.env,{PAGE:require('path').join(__dirname,'../..',p,'index.html')})}).status;}process.exit(bad?1:0);}
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path');let bad=0;const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));vc.on('error',(...a)=>errs.push(a.map(String).join(' ').slice(0,400)));
const dom=new JSDOM(fs.readFileSync(process.env.PAGE||path.join(__dirname,'../../labs/archive/new-pins/index.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/new-pins/?mute=1'});
setTimeout(()=>{const ev=s=>dom.window.eval(s);ev(`
var INLAB=!!PINS.snooze,R=[],ok=(c,t)=>R.push([!!c,t]),I=(t,lv,o)=>Object.assign(newItem(t),{lv:lv||1},o),B=null;
function setup(items,boss,gi){newRun(6);run.game=gi==null?(boss?2:0):gi;if(boss)run.bosses[Math.floor(run.game/3)]=boss;run.rack=run.rack.map((x,i)=>items[i]||newItem('plain'));run.conds={};startGame();run.cond=null;if(!boss)BOSS=null;}
const at=(i,v)=>{const p=g.pins.find(q=>q.item===run.rack[i]);if(v!=null)p.v=v;return p;};
function adv(downs,o){const ds=downs.map(i=>typeof i==='number'?at(i):i);ds.forEach(p=>{p.down=true;p.by=p.by||'ball';});const fell=g.pins.filter(p=>p.down),left=g.pins.filter(p=>!p.down);return advance(left,fell,()=>.37,g.frame+1,Object.assign(ruleCtx(false),o));}
const val=(st,i)=>{const p=st.pins.find(q=>q.item===run.rack[i]);return p&&p.v;},sc=(downs)=>{downs.forEach(i=>{const p=at(i);p.down=true;p.by=p.by||'ball';});return scoreAdv(g.pins.filter(p=>p.down),g.pins.filter(p=>!p.down),{},{ball:3,max:10});};
// Beacon
setup([null,null,null,null,I('red')]);ok(g.pins.filter(p=>p.red).length===1&&!at(4).red,'Beacon gives one other pin a red signal');g.pins.forEach(p=>delete p.red);at(0,8).red=1;{const r=sc([0]);ok(r.pts===8*NP.redX[1],'a red signal worth 8 scores '+8*NP.redX[1]+', got '+r.pts);}
setup([null,null,null,null,I('red')]);g.pins.forEach(p=>delete p.red);at(0,32).red=1;ok(sc([0]).pts===32+NP.redCap[1],'its extra stops at '+NP.redCap[1]);
setup([null,null,null,null,I('red')]);g.pins.forEach(p=>delete p.red);at(0,8).red=1;ok(sc([0,4]).pts===9,'nothing extra when the Beacon fell too');
// Snowball
setup([I('regular',1,{rg:7})]);ok(sc([0]).pts===8,'Snowball worth 1 after 7 falls scores 8');setup([I('regular',1,{rg:NP.regular[1]})]);{const st=null,r={notes:[]};npAfter([Object.assign(at(0),{down:true})],null,r);ok(run.rack[0].rg===NP.regular[1],'it stops at '+NP.regular[1]);}
setup([I('regular',1,{rg:9})]);{const p=at(0);p.k=4;p.y=rowY(4);const st=adv([9]),r={notes:[]};npAfter([],st,r);ok(st.broke.length===1&&run.rack[0].t==='plain'&&run.rack[0].rg===undefined&&st.fresh.find(q=>q.item===run.rack[0]).kind==='p5','over the line it turns plain');}
// House minimum, Messenger
setup([null,null,null,null,I('house')]);at(0,4);ok(sc([0,1,2]).pts===4+3+3,'House minimum lifts 1s to 3 and leaves a 4');setup([null,null,null,null,I('house',3)]);ok(sc([0,1]).pts===12,'at level 3 to 6');
if(INLAB){setup([null,null,null,null,I('action')]);at(0,8);at(1,4).by='pin';ok(sc([0,1]).pts===16,'Messenger doubles only the pin the ball missed');setup([null,null,null,null,I('action')]);at(1,64).by='pin';ok(sc([1]).pts===64+NP.actCap[1],'Messenger stops at '+NP.actCap[1]);}
// String, through the physics
for(const l of [1,2,3]){setup([I('string',l)]);at(6,32);at(9,16);at(3,8);const s=newSim(g.pins,makePath(180,180,0),1,0);s.path=makePath(74,74,0);at(0).down=true;at(0).by='ball';s.ball.out=true;let k=0;while(!s.done&&k++<4000)tick(s);const f=g.pins.filter(p=>p.down);ok(at(6).down&&at(9).down===(l>1)&&at(3).down===(l>2),'String L'+l+' pulls down its best '+l+' ('+f.length+' down)');}
// Push
setup([null,null,null,null,I('push')]);{const k0=at(1).k,st=adv([4]),p=st.kept.find(q=>q.item===run.rack[1]),far=st.kept.find(q=>q.item===run.rack[0]);ok(p.k===k0+2&&p.v===4,'Push: a neighbour advances two rows and grows twice');ok(far.v===2,'  a pin further off as usual');}
setup([null,I('anchor'),null,null,I('push')]);{const k0=at(1).k,st=adv([4]);ok(st.kept.find(q=>q.item===run.rack[1]).k===k0,'  an Anchor still never advances');}
// Caddie
setup([null,null,null,null,null,null,I('caddie')]);at(5,16);{const st=adv([0]),C=st.kept.find(q=>q.item===run.rack[6]),best=st.kept.find(q=>q.item===run.rack[5]);ok(spotNear(C,best),'Caddie ends up next to the best pin');ok(st.pins.every(p=>st.pins.every(q=>p===q||RD(p.x-q.x,p.y-q.y)>=29)),'  on a free spot');}
// Pledge
if(INLAB){setup([I('pledge',1,{pl:4})]);{const st=adv([9]);ok(val(st,0)===6,'Pledge after four quiet shops grows ×6');at(0).v=60;at(0).down=false;const s2=adv([8]);ok(val(s2,0)===96,'  up to 96');}}
// Handicap
if(INLAB){setup([I('handicap')],null,4);ok(total()===Math.round(run.target*NP.handi[1])&&total()>0,'Handicap starts at '+total()+' of '+run.target);at(3,16);{const st=adv([9]);ok(st.pins.every(p=>p.v<=16),'  nothing past 16');}}
// Prospect
setup([I('prospect',1),null,null,null]);{const p=at(0);p.b=3;p.k=0;p.y=rowY(0);const st=adv([9]),r={notes:[]};npAfter([],st,r);ok(PINS[run.rack[0].t].tier==='r'&&run.rack[0].lv===1&&/Prospect is now/.test(r.notes[0]),'Prospect: '+r.notes[0]);}
setup([I('slow',2,{t2:'prospect',lv2:3})]);{const p=at(0);p.b=2;p.k=0;p.y=rowY(0);const st=adv([9]),r={notes:[]};npAfter([],st,r);ok(run.rack[0].t==='slow'&&run.rack[0].t2!=='prospect'&&run.rack[0].lv2===2,'  in a pair it leaves the other half alone and level 3 arrives at level 2');}
// Lock-in, through a won game, the shop and a reload
setup([I('lockin')]);at(0,32);at(1,16);at(2,8);at(3,4);const spots=[0,1,2].map(i=>[at(i).c,at(i).k]);at(9).down=true;g.pins=g.pins.filter(p=>!p.down);g.frames[0].balls.push(9999);g.mode='over';endGame();ok(run.rack.filter(i=>i.lk).length===3&&run.rack[0].lk.v===16&&run.rack[1].lk.v===8&&run.rack[2].lk.v===4,'Lock-in keeps the best three at half');
showShop();saveRun('shop');var RL=loadRun();ok(RL&&run.rack.filter(i=>i.lk).length===3,'  through a reload in the shop');
$('shop').hidden=true;run.game=1;run.conds={};startGame();ok([0,1,2].every(i=>at(i).c===spots[i][0]&&at(i).k===spots[i][1])&&at(0).v===16&&g.pins.length===10&&!run.rack.some(i=>i.lk),'  and they start the next game in place, ten pins in all');
// Pledge through the shop's button
if(INLAB){setup([I('pledge')]);g.frames[0].balls.push(9999);g.mode='over';endGame();showShop();skipAsk=true;$('shopNext').click();ok(run.rack[0].pl===1,'Pledge counts a shop left with nothing');g.frames[0].balls.push(9999);g.mode='over';endGame();run.cash=50;showShop();{const j=run.pinOffers.findIndex(o=>!o.bought);shopPlacePin(j,5);}$('shopNext').click();ok(run.rack[0].pl===0,'  and starts over after a purchase');}
// bosses
setup([],'rival',2);{const a=rivalAt(0),b=rivalAt(3),c3=rivalAt(6);ok(a.after===3&&b.after===6&&c3.after===9&&rivalAt(9)===null&&a.c!==b.c&&b.c!==c3.c,'Rival ball marks a new strip each time, none after frame 9');g.frame=2;const on=g.pins.filter(p=>Math.abs(p.x-colX(a.c))<=RIVALR).length,st=adv([]);ok(on>0&&st.rivaled.length===on&&st.pins.length===10,'  after frame 3 its '+on+' pins fall and come back');g.frame=1;ok(adv([]).rivaled.length===0,'  not after frame 2');}
if(INLAB){setup([],'rotten',2);{const rot=g.pins.filter(p=>p.item.rot);ok(rot.length===3&&g.pins.length===13,'three black pins');rot[0].v=8;rot[0].down=true;at(0,4).down=true;const r=scoreAdv(g.pins.filter(p=>p.down),g.pins.filter(p=>!p.down),{},{ball:2});ok(r.score===-4,'  4 less 8 is '+r.score);const st=adv([]);ok(st.pins.filter(p=>p.item.rot).length===3,'  a fallen one comes back');}}
if(INLAB){setup([],'rotten',2);{const p=g.pins.find(q=>q.item.rot);p.k=4;p.y=rowY(4);p.v=16;const st=adv([9]);ok(st.broke.includes(p)&&st.cost===0,'  crossing is free');for(const q of g.pins)if(!q.item.rot)q.down=true;ok(scoreAdv(g.pins.filter(q=>q.down),g.pins.filter(q=>!q.down),{},{ball:2}).strike,'  a strike is all ten of yours');}}
if(INLAB){setup([],'rotten',2);saveRun('aim');{const n=g.pins.length;loadRun();ok(g.pins.length===n&&g.pins.filter(p=>p.item.rot&&p.kind==='rot').length===3,'  kept through a reload');}}
setup([],'oneway',2);{const p=at(0,16);p.k=4;p.y=rowY(4);const st=adv([9]);ok(st.cost===16&&st.pins.length===9&&!st.pins.some(q=>q.item===run.rack[0]),'One way: it costs 16 and is out for the game');}
if(INLAB){const Z=(b,v)=>{const p=mkPin(0,2,v,I('snooze'));p.b=b;return p;};let p=Z(1,16);p.down=true;const q=mkPin(1,1,4,newItem('plain'));q.down=true;const l=mkPin(-1,1,4,newItem('plain'));let r=scoreAdv([p,q],[l],{},{ball:3});ok(r.pts===4,'Sleeper scores nothing asleep '+r.pts);p=Z(2,16);p.down=true;r=scoreAdv([p,q],[l],{},{ball:3});ok(r.pts===20,'  and its value awake '+r.pts);
  setup([null,null,null,null,null,null,I('snooze')]);const a=[],b=[];for(let f=0;f<5;f++){const P=g.pins.find(q=>isT(q.item,'snooze'));a.push(P.v);b.push(asleep(P)?1:0);if(f<4)g.pins=adv([]).pins;}ok(a.join()==='1,4,16,64,64'||a.slice(0,4).join()==='1,4,16,64','  it grows '+a.join(' ')+', asleep '+b.join(' '));}
setup([],'climb',2);{const full=tgtOf(2),a=[];for(let f=0;f<10;f++)a.push(climbAt(f));ok(a.every((x,i)=>!i||x>a[i-1])&&a[9]===full&&run.target===0,'Head to head climbs '+a.join(' '));g.frames[0].balls.push(500);g.frame=4;climbSet();saveRun('aim');loadRun();ok(run.target===climbAt(3),'  the score to match survives a reload');}
// saves: what the new pins and bosses remember comes back, and a save from before them loads
setup([I('red'),I('regular',2,{rg:12}),I('prospect'),I('slow',2,{t2:'lockin',lv2:1})],'rival',2);run.rack[1].lk={c:0,k:2,v:8};{const s0=g.pins.find(p=>p.red),ri=run.rack.indexOf(s0.item);g.frame=4;at(2).b=2;const c0=rivalAt(4).c;saveRun('aim');ok(loadRun()&&run.rack[1].rg===12&&run.rack[1].lk.v===8&&run.rack[3].t2==='lockin'&&at(2).b===2&&g.pins.filter(p=>p.red).length===1&&at(ri).red===1&&rivalAt(4).c===c0,'a reload keeps the signal, Snowball\\'s count, the locked spots, Prospect\\'s frames and the marked strip');}
{setup([],'quota',2);saveRun('aim');const d=JSON.parse(LSX.getItem(SAVE));d.g.pins.forEach(p=>{delete p.red;delete p.rot;});d.run.rack.forEach(i=>{delete i.rg;delete i.pl;});delete d.run.npBuy;LSX.setItem(SAVE,JSON.stringify(d));ok(loadRun()&&g.pins.length===10&&!g.pins.some(p=>p.red),'a save without the new fields loads');}
if(!INLAB){const lg=Object.keys(PINS).filter(k=>['snooze','action','pledge','handicap','ice','stakes'].includes(k)).concat(Object.keys(BOSSES).filter(k=>k==='rotten'));ok(!lg.length,'nothing that stays in the lab is in the game '+lg);
  const seen=new Set();for(let i=0;i<300;i++){run.rack[0]=I('prospect');for(let j=1;j<10;j++)run.rack[j]=I('plain');const p=mkPin(0,0,8,run.rack[0]);p.b=4;npAfter([],{broke:[],fresh:[],kept:[p]},{notes:[]});seen.add(run.rack[0].t);}
  ok([...seen].every(k=>PINS[k]&&PINS[k].tier==='r'&&!PINS[k].gone),'Prospect turns into '+seen.size+' different pins, every one a rare in the game');}
`);
for(const [c,t] of ev('R')){if(!c)bad++;console.log((c?'PASS ':'FAIL ')+t);}
if(errs.length){bad++;console.log('page errors',[...new Set(errs)].slice(0,3));}console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);},500);
