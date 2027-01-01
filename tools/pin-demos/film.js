// The short films on the pin cards (Josh, 23 December: "pin demos for all pins ... a small video"). Each is the game itself, playing a real ball or two on a board set up so the pin
// does its job: real physics, scoring, advance and effects, filmed frame by frame with the trailer's stopped clock (marketing/trailer/v1/lib.js). Nothing is drawn over it.
// Since 29 December the game plays Fare's film as toll-3.mp4 and Piggy bank's, Encore's, Twin's, Kingpin's, Spare change's and Open frame's as dwood-2.mp4, encore-2.mp4 and so on (new looks; the older ones stay for friends up to v32).
// Fare's and Lock-in's films go into the game as toll-2.mp4 and lockin-2.mp4 (26 December, their new rules; the old two stay for the league and friends v26): rename it after filming.
// Crown's and Share's new rules (30 December) are crown-2.mp4 and messenger-2.mp4 in the same way.
// usage: node tools/pin-demos/film.js [pin,pin]   OUT=dir for the mp4s (default assets/pin-demos)   KEEP=dir keeps the frames
process.env.SNAP=process.env.SNAP||require('path').join(__dirname,'../..');
const fs=require('fs'),path=require('path'),{execFileSync,spawn}=require('child_process'),L=require('../../marketing/trailer/v1/lib.js');
const OUT=process.env.OUT||path.join(__dirname,'../../assets/pin-demos'),X=30,Y=30,W=120,H=108,Z=4,FPS=30;   // the part of the 180x300 lane that is filmed, and its size
const R=[[-3,0,2],[-1,0,2],[1,0,2],[3,0,2],[-2,1,4],[0,1,4],[2,1,4],[-1,2,8],[1,2,8],[0,3,16]];
const FEW=[[-3,0,1],[-1,0,1],[1,0,1],[3,0,1],[-2,1,1],[0,1,1],[2,1,1]];   // for pins about growing or moving over two frames: young plain pins to compare with, and nothing near the line
// a pin's film: what each ball must do to it, where it stands [column, row, value], and what else the board needs
const S={
 slow:[['stand','stand'],[0,1,1],{few:1}],anchor:[['stand','stand'],[0,1,1],{few:1}],bench:[['stand','stand','stand','stand'],[0,1,1],{few:1,frame:1}],quick:[['stand','stand','fall'],[0,1,1],{few:1}],runner:[['stand','fall'],[0,0,1],{few:1,drop:[[0,1]]}],fading:[['stand','fall'],[0,1,1],{few:1}],glass:[['stand','stand','touch'],[0,1,1],{few:1}],
 split:[['stand','stand','fall'],[-3,2,1],{few:1,drop:[[-2,1],[-3,0]]}],sleeper:[['stand','stand','fall'],[0,1,1],{few:1}],shield:[['shield','fall'],[1,2,8]],
 bomb:[['fall'],[1,2,8]],huddle:[['stand'],[0,1,4]],crown:[['strike'],[0,1,4]],toll:[['fall'],[0,4,8]],king:[['alone'],[3,0,8]],mirror:[['near'],[0,1,1]],twin:[['with16'],[1,2,2]],echo:[['echo'],[1,2,8]],encore:[['fall'],[1,2,8],{frame:7}],ringer:[['charity'],[1,2,8]],
 runaway:[['standcross'],[-2,4,16]],tall:[['near'],[0,1,8],{nv:32}],veteran:[['fall'],[0,1,1],{few:1}],pennant:[['near'],[-1,2,4],{boss:2}],fuse:[['standcross'],[-2,4,16]],burner:[['fall'],[1,2,8]],gutter:[['gutter'],[-1,2,8]],target:[['fall1'],[1,2,8]],landslide:[['big'],[0,1,4]],
 holdover:[['stand','next'],[0,1,8],{few:1}],spare:[['twos'],[-2,1,8]],wreath:[['only'],[-3,0,4]],arrow:[['stand'],[-2,1,4],{extra:[[-2,3,8]],col:1}],plate:[['stand'],[-1,2,8]],duckpin:[['fall'],[1,2,8]],turkey:[['strike','strike'],[0,1,4]],breakaway:[['othercross'],[-1,2,8]],
 prize:[['stand'],[-2,1,32],{cash:20,nv:32}],forfeit:[['fall'],[1,2,8]],coach:[['fall'],[1,2,8]],doubles:[['twosD'],[1,2,8],{with:['spare',[-2,1]]}],channel:[['miss'],[1,2,8],{drop:[[-3,0],[-1,0],[-2,1],[-1,2]]}],dwood:[['othercross'],[-1,2,8]],respot:[['strike'],[0,1,4]],legacy:[['fall'],[1,2,8]],
 messenger:[['share2'],[0,3,16],{nv:2}],foul:[['foul'],[-2,1,4]],openf:[['near'],[-2,1,4]],rake:[['fall'],[1,2,8]],rookie:[['fall'],[0,1,1],{few:1}],edge:[['gutter'],[-1,2,8]],lantern:[['near'],[-1,2,4]],head:[['fall'],[0,1,4],{few:1}],pull:[['fall'],[1,2,8]],kick:[['kick'],[1,2,8]],
 // the eight of 24 December
 red:[['red'],[-2,1,4],{far:1}],prospect:[['stand','stand'],[0,2,4],{few:1,b:2,rs:81,hold:60}],lockin:[['stand','next'],[-1,1,8],{drop:[[-2,1]],hold:66}],regular:[['fall','fall'],[0,1,1],{few:1,rg:6}],string:[['string'],[1,2,8],{extra:[[-3,3,32]]}],house:[['stand'],[-1,2,4],{nv:1}],
 caddie:[['caddie'],[-3,1,2],{few:1,extra:[[2,1,32]],drop:[[2,1]]}],push:[['push'],[1,2,8]],
 // named only (key@name): two bonuses on one ball for the gold outline, and many at once, to look for clutter
 'plain@event':[['fall'],[0,3,16],{gear:'event',out:['burner','forfeit'],hold:60}],'plain@shorthand':[['fall'],[0,3,16],{gear:'shorthand',out:['burner','forfeit'],hold:60}],   // gear that pays for pins that are out (31 December): the two that are out are named in out
 // Main event with other pins on the same ball (labs/main-event-mixes/, 31 December)
 'plain@event-alone':[['fall'],[0,3,16],{gear:'event',out:['rake','burner'],hold:80}],
 'plain@event-burner':[['more'],[0,3,16],{gear:'event',out:['rake','burner'],hold:80,more:[["burner", [1, 2], 8]]}],
 'plain@event-coach':[['more'],[0,3,16],{gear:'event',out:['rake','burner'],hold:80,more:[["coach", [1, 2], 8]]}],
 'plain@event-encore':[['more'],[0,3,16],{gear:'event',out:['rake','burner'],hold:80,frame:8,more:[["encore", [1, 2], 8]]}],
 'plain@event-crown':[['more'],[0,3,16],{gear:'event',out:['rake','burner'],hold:80,more:[["crown", [1, 2], 8], ["doubles", [-1, 2], 8]]}],
 'plain@event-forfeit':[['more'],[0,3,16],{gear:'event',out:['rake','burner'],hold:80,more:[["forfeit", [1, 2], 8]]}],
 'plain@event-busy':[['more'],[0,3,16],{gear:'event',out:['rake','burner'],hold:80,frame:8,also:['shorthand'],more:[["burner", [1, 2], 8], ["coach", [-1, 2], 8], ["encore", [0, 1], 4]]}],
 'house@bonus':[['bonus'],[-1,2,4],{nv:1,with:['regular',[1,2]],wrg:9}],
 'house@pile':[['pile'],[-3,2,8],{more:[['regular',[0,2],4],['push',[1,1],4],['string',[2,2],2],['red',[-3,0],2],['caddie',[3,0],2],['doubles',[-1,1],2]],hold:66,keep:1,ten:1}]};
const NEW={   // still in the pins lab
 snooze:[['fall','stand','stand','fall'],[0,1,4],{few:1,b:1}],action:[['chain'],[-3,1,1]]};
const BP={   // the seven new pieces' lab (27 December)
 picket:[['row'],[0,1,1],{few:1,hold:60}],captain:[['stand'],[-2,1,1],{few:1,hold:60}],leadoff:[['lead'],[-3,0,2],{hold:60}],early:[['open'],[0,1,1],{few:1,eb:3,hold:70}],banner:[['open'],[0,1,1],{few:1,boss:3,hold:70}],lastcall:[['stand'],[-2,1,4],{frame:'last',hold:80}]};
const only=(process.argv[2]||'').split(',').filter(Boolean),bad=[];
(async()=>{fs.mkdirSync(OUT,{recursive:true});const b=await L.browser();
 for(const [page,T] of [['labs/first-run-guide/index.html',S],['labs/archive/new-pins/index.html',NEW],['labs/backlog-pins/index.html',BP]]){const keys=Object.keys(T).filter(k=>only.length?only.includes(k):!k.includes('@'));if(!keys.length)continue;
  const p=await L.openPage(b,page,'mute=1&fr=off&guide=off&tips=off&progress=off&new=1'+(process.env.Q?'&'+process.env.Q:''),{width:390,height:700,deviceScaleFactor:1,isMobile:true,hasTouch:true});
  await p.evaluate(()=>{document.getElementById('lenGo').click();const l=document.getElementById('labGo');if(l)l.click();});await L.steps(p,60);
  for(const id of keys){const k=id.split('@')[0],[seq,pos,o={}]=T[id];
   await p.evaluate((k,pos,o,R)=>{BOSS=null;run.rs=o.rs||77;run.target=1e6;run.cash=o.cash||0;run.game=o.boss?o.boss*3:0;run.conds={};run.cond=null;run.gear={};run.npSeen=[];
    for(const f of g.frames){f.balls=[];f.marks=[];delete f.burn;delete f.burnAt;}Object.assign(g,{frame:o.frame==='last'?ballsLeftMax()-1:(o.frame||4)-1,burnt:null,gutN:0,misses:0,heldM:0,respotUsed:0,rake1:null,saved:0,pops:[],fx:[],endWait:0,step:null,ready:false,sim:null,trail:[],last:null,lastLine:null,toast:null,toastT:0,head:0});run.tips=0;
    const near=[pos].concat(o.with?[o.with[1]]:[],o.extra||[],(o.more||[]).map(m=>m[1]));let P0=(o.few?o.FEW:R).filter(q=>!near.some(n=>n[0]===q[0]&&n[1]===q[1]));if(o.drop)P0=P0.filter(q=>!o.drop.some(n=>n[0]===q[0]&&n[1]===q[1]));
    const n0=o.need;if(n0==='othercross')P0.push([-2,4,16]);if(n0==='foul')P0.push([2,4,16]);if(n0==='alone')P0=P0.filter(q=>q[0]<1);if(n0==='only')P0=P0.filter(q=>q[0]>-2);for(const e of o.extra||[])P0.push(e);
    const mk=(c,kk,v,t)=>mkPin(c,kk,v,newItem(t||'plain')),sub=mk(...pos,k);for(const f of ['xp','rk','pl','rg','eb'])if(o[f])sub.item[f]=o[f];if(o.b)sub.b=o.b;
    g.pins=[sub].concat(o.with?[mk(o.with[1][0],o.with[1][1],8,o.with[0])]:[],(o.more||[]).map(m=>mk(m[1][0],m[1][1],m[2],m[0])),P0.map(q=>mk(q[0],q[1],o.nv&&q[2]>=2?o.nv:q[2])));run.rack=g.pins.map(q=>q.item).slice(0,10);while(run.rack.length<10)run.rack.push(newItem('plain'));
    if(o.ten)g.pins.length=10;window.SUB=sub.item;if(o.wrg)g.pins[1].item.rg=o.wrg;if(o.more&&!o.gear){g.pins.forEach(q=>delete q.red);g.pins.find(q=>q.item.t==='regular').red=1;g.pins.find(q=>q.item.t==='regular').item.rg=8;}if(k==='red'){g.pins.forEach(q=>delete q.red);g.pins.filter(q=>q.v===8).pop().red=1;}
    if(o.gear){run.gear={[o.gear]:1};for(const x of o.also||[])run.gear[x]=1;g.burnt=new Set(o.out.map(t=>newItem(t)));}g.mode='hold';if(!o.gear)fxAdd('spot',{p:sub,t:0,dur:1.2,tint:1,col:'#fff2b0'});},k,pos,Object.assign({need:seq[0],FEW},o),R);
   const D=(process.env.KEEP||'/tmp/pin-demos')+'/'+id;fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});let n=0,fail='';
   const snap=async()=>{const im=await p.evaluate((X,Y,W,H)=>{const s=document.getElementById('lane'),c=window.__c||(window.__c=Object.assign(document.createElement('canvas'),{width:W,height:H}));c.getContext('2d').drawImage(s,X,Y,W,H,0,0,W,H);return c.toDataURL('image/png').slice(22);},X,Y,W,H);fs.writeFileSync(D+'/f'+String(n++).padStart(4,'0')+'.png',Buffer.from(im,'base64'));};
   const hold=async f=>{for(let i=0;i<f;i++){await L.steps(p,2);await snap();}};
   if(seq[0]!=='open')await hold(24);
   for(const need of seq){
    if(need==='open'){await p.evaluate(()=>{window.G0=run.game;g.pins=[];g.fx=[];});await hold(10);await p.evaluate(()=>{const gi=G0;run.game=gi;run.conds={};run.gear={};startGame();run.cond=null;BOSS=null;g.toast=null;g.toastT=0;g.mode='hold';});await hold(o.hold);continue;}
    if(need==='next'){await p.evaluate(()=>{window.OLDP=g.pins;g.pins=[];});await hold(22);await p.evaluate(()=>{g.pins=OLDP;const up=g.pins.filter(q=>!q.down&&!q.broke);if(isT(SUB,'holdover'))SUB.hld=up.find(q=>q.item===SUB).v;else up.sort((a,b)=>b.v-a.v||a.k-b.k).slice(0,3).forEach(q=>{q.item.lk={c:q.c,k:q.k,v:Math.max(1,Math.min(32,q.v))};});run.game++;run.conds={};run.gear={};startGame();run.cond=null;BOSS=null;g.toast=null;g.toastT=0;g.mode='hold';});await hold(54);if(need===seq[seq.length-1]&&o.hold)await hold(o.hold);continue;}
    const hit=await p.evaluate((k,need,o)=>{const pins=g.pins,sub=pins.find(q=>q.item===SUB);if(!sub)return null;const si=pins.indexOf(sub);
     const ok=(P,s)=>{const d=P.filter(q=>q.down),u=P.filter(q=>!q.down),S=P[si],gut=s.ball.gutter;switch(need){case'fall':return S.down&&u.length>=3&&d.length>=(o.few?1:3)&&d.length<=(o.few?4:9);case'more':return S.down&&P.slice(1,1+o.more.length).every(q=>q.down)&&u.length>=2;case'fall1':return S.down&&S.by==='ball'&&S.ord===1&&u.length>=2&&d.length>=3;case'touch':return S.down&&S.by!=='ball'&&u.length>=3&&d.length<=4;case'echo':{const n=f=>d.filter(q=>q!==S&&f(q)).reduce((a,q)=>a+q.v,0),a=n(q=>famReach(S,q,'echo'));return S.down&&u.length>=3&&a>=12&&a===n(q=>spotNear(S,q));}
       case'charity':{const n=f=>u.filter(f).reduce((a,q)=>a+q.v,0),a=n(q=>famReach(S,q,'ringer'));return S.down&&d.length>=3&&a>=6&&a===n(q=>spotNear(S,q));}case'twos':return !S.down&&d.length>=2&&d.length<=4&&d.every(q=>q.v===2||q.v===4)&&d.some(q=>q.v===2);case'twosD':{const o=P[1],t=d.filter(q=>q!==S);return S.down&&!o.down&&t.length>=1&&t.length<=3&&t.every(q=>q.v===2||q.v===4)&&t.reduce((a,q)=>a+q.v,0)!==4;}
       case'with16':return S.down&&u.length>=3&&d.some(q=>q.v===16);case'share2':return S.down&&d.length<=6&&d.filter(q=>q.byP===S||q.by===S||q.by===S.item).length>=3;case'kick':return S.down&&d.filter(q=>q.by==='ball').length<=2&&d.filter(q=>q.byP===S||q.by===S||q.by===S.item).length>=2;case'chain':return !S.down&&d.filter(q=>q.by!=='ball').length>=3&&u.length>=3;case'big':return S.down&&d.length>=7&&u.length>0;case'stand':return !S.down&&d.length>=(o.few?1:3)&&(!o.few||d.length<=2)&&u.length>=3&&(k!=='action'||d.filter(q=>q.by!=='ball').length>=2)&&(k!=='house'||d.length>=4);
       case'row':return !S.down&&d.length>=1&&d.length<=2&&u.filter(q=>q.k===S.k).length>=3;case'lead':{const a=d.find(q=>q.by==='ball'&&q.ord===1);return !S.down&&d.length>=3&&u.length>=3&&!!a&&a.v===4&&a.c===0;}
       case'near':return !S.down&&d.length>=3&&u.filter(q=>q!==S&&spotNear(S,q)).length>=1;case'both':return S.down&&P[1].down&&u.length>=2;case'share':return S.down&&d.filter(q=>q.byP===S||q.by===S||q.by===S.item).length>=2;case'strike':return !u.length;case'alone':return S.down&&d.length===1;case'standcross':return !S.down&&d.length>=3;
       case'othercross':return !S.down&&!P.find(q=>q.k===4).down&&d.length>=3;case'gutter':return gut&&!d.length;case'miss':return !d.length&&!gut;case'only':return u.length===1&&!S.down;case'foul':return !S.down&&P.find(q=>q.k===4).down;case'shield':return !S.down&&S.saved;
       case'pile':return !S.down&&['regular','doubles'].every(t=>d.some(q=>isT(q.item,t)))&&d.length>=4&&['red'].every(t=>u.some(q=>isT(q.item,t)));case'bonus':return !S.down&&P[1].down&&d.length>=4&&u.length>=3;case'red':return !S.down&&P.find(q=>q.red).down;case'string':return S.down&&S.by==='ball'&&d.length<=5&&P.some(q=>q.by==='string'&&q.v===32);case'caddie':return !S.down&&d.length>=1&&d.length<=2&&u.some(q=>q.v===32);case'push':return S.down&&u.filter(q=>spotNear(S,q)).length>=1&&d.length>=2;}};
     const xs=[];for(let x=30;x<=330;x+=6)xs.push(x);if(need==='gutter'||need==='miss')xs.unshift(-20,0,10,20,340,350,380);
     for(const sx of [180,120,240,80,280,60,300])for(const bend of [0,40,-40,80,-80])for(const ex of xs){const cp=pins.map(q=>Object.assign({},q)),cs=newSim(cp,makePath(sx,ex,bend),1,bend/90);let n=0;while(!cs.done&&n++<2500)tick(cs);if(ok(cp,cs)&&(!o.col||!cp.find(q=>q.c===-2&&q.k===3).down)){[g.sx,g.ex,g.bend]=[sx,ex,bend];g.bx=(sx+ex)/2+bend/2;
       g.mode='aim';g.ready=true;g.phase=.25;const T=Math.random;Math.random=()=>.5;throwBall();Math.random=T;return[sx,ex,bend];}}
     return null;},k,need,o);
    if(!hit){fail=need;break;}
    for(let i=0;i<700;i++){await L.steps(p,1);const s=await p.evaluate(()=>({m:g.mode,y:g.sim?g.sim.ball.y:0}));if(s.m==='aim'){await p.evaluate(k=>{g.mode='hold';g.last=null;if(!k){g.toast=null;g.toastT=0;}},!!o.keep);break;}if(s.m==='over')break;if(i%2===0&&(s.m!=='roll'||s.y<430))await snap();}
    await hold(need===seq[seq.length-1]?o.hold||42:16);}
   if(fail){bad.push(k+' ('+fail+')');console.log(k,'NO BALL FOUND for',fail);continue;}
   const f=path.join(OUT,id.replace('@','-')+'.mp4');execFileSync('ffmpeg',['-y','-loglevel','error','-framerate',String(FPS),'-i',D+'/f%04d.png','-vf',`scale=${W*Z}:${H*Z}:flags=neighbor`,'-c:v','libx264','-profile:v','main','-pix_fmt','yuv420p','-crf','27','-preset','slow','-tune','animation','-movflags','+faststart',f]);
   const nt=await p.evaluate(()=>{const f=g.frames.filter(f=>f&&f.nt&&f.balls.length).pop();return (f&&f.nt||[]).join(', ');});console.log(id.padEnd(14),(n/FPS).toFixed(1)+' s',Math.round(fs.statSync(f).size/1024)+' KB',nt);}
  if(p.errors.length){console.log('PAGE ERRORS',[...new Set(p.errors)].slice(0,4));bad.push('errors');}await p.close();}
 await b.close();if(bad.length)console.log('missing:',bad.join(', '));process.exit(bad.length?1:0);})();
