const fs=require('fs'),pp=require('/opt/npm-tools/node_modules/puppeteer');
(async()=>{const b=await pp.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.setViewport({width:390,height:700});
await p.goto('file:///home/claude/bowl-rogue/labs/first-run-guide/index.html?mute=1&fr=off&guide=off&tips=off&frame=off&new=1&looks=sunset');await new Promise(r=>setTimeout(r,2500));
await p.evaluate(()=>{const e=document.getElementById('lenSheet');if(!e.hidden)document.getElementById('lenGo').click();});await new Promise(r=>setTimeout(r,1500));
const out=await p.evaluate(async()=>{const o={};const cm=CAM.lane;const C=mk(180,300);
 for(const st of ['rec','night','computer','arrival','beacon','palm','sinkhole','lake'])for(const id of LOOKS[st]){LVS=[STAGES.indexOf(st)];run.looks=[id];run.game=0;BDNEED(id);
  for(let i=0;i<40&&BD_LEFT();i++)await new Promise(r=>setTimeout(r,100));await new Promise(r=>setTimeout(r,150));
  stage=st;const th=buildTheme(THEME[st]);th.bg={};const bg=hallBg(th,cm,lvBase(THEME[st]));o['bg-'+id]=bg.cv.toDataURL();
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(bg.cv,0,0);const m=g.mode;try{hallLive(th,cm,lvBase(THEME[st]),2.3);}catch(e){}c.globalAlpha=1;
  o['live-'+id]=c.canvas.toDataURL();
  const ps=g.pins.slice().sort((a,b)=>a.y-b.y);g.mode='roll';for(const q of ps)drawPin(th,cm,q);drawBall(th,cm,{x:g.sx,y:G.SY});g.mode=m;o['scene-'+id]=c.canvas.toDataURL();
  c.clearRect(0,0,180,300);g.mode='roll';for(const q of ps)drawPin(th,cm,q);drawBall(th,cm,{x:g.sx,y:G.SY});g.mode=m;o['props-'+id]=c.canvas.toDataURL();}
 for(const s of STYLES)o['ball-'+s.id]=BALLART.get(s.id==='house'?'house':'st:'+s.id,30).toDataURL();
 o.dbg=[LW,LH,stage,typeof still].join();return o;});
for(const k in out)if(out[k].startsWith('data:'))fs.writeFileSync('cap/'+k+'.png',Buffer.from(out[k].split(',')[1],'base64'));console.log(out.dbg,Object.keys(out).length);await b.close();})();
