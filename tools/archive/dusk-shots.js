var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the Dusk Lab (labs/archive/dusk/) at both phone sizes, with headless Chrome.
// Each shot is the real page with a short script appended that plays into a moment and then freezes the frame.
// usage: node tools/dusk-shots.js [name ...]   (writes docs/design/reskin/dusk-lab/<name>-390x700.png and -360x600.png)
const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'..'),page=fs.readFileSync(path.join(root,'labs/archive/dusk/index.html'),'utf8'),out=path.join(root,'docs/design/reskin/dusk-lab');
const chrome=process.env.CHROME||'google-chrome';fs.mkdirSync(out,{recursive:true});
const KIT=`
var play=function(n){for(let i=0;i<n&&g.mode==='aim';i++){g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);g.mode='settle';resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}};
var freeze=function(){loop=function(ts){lastT=ts;draw();requestAnimationFrame(loop);};};
var quiet=function(){g.toastT=0;toastEl.style.opacity=0;};
var build=function(){run.rack[0].pw=['spark'];run.rack[1].pw=['quick','toll'];run.rack[2].pw=['rent'];run.rack[4].pw=['head','lantern'];run.rack[6].pw=['shield'];run.rack[7].pw=['bomb','spark'];run.rack[8].pw=['quick','spark','head'];run.rack[9].pw=['slow'];
  run.rack[0].t='crown';run.rack[2].t='anchor';run.rack[4].t='runner';run.rack[6].t='glass';run.rack[8].t='huddle';run.rack[9].t='crowd';startGame();};
var roll=function(sx,ex,bend,n){g.sx=sx;g.ex=ex;g.bx=(sx+ex)/2+bend/2;g.bend=bend;g.ready=true;g.phase=.25;throwBall();for(let j=0;j<n;j++)tick(g.sim);};`;
const S={
  'start':`freeze();quiet();`,
  'grown-above':`build();run.target=999;play(3);freeze();quiet();`,
  'grown-badge':`build();run.target=999;play(3);freeze();quiet();`,
  'grown-badge1':`build();run.target=999;play(3);freeze();quiet();`,
  'rolling':`build();run.target=999;play(1);roll(176,186,30,330);freeze();quiet();`,
  'settled':`build();run.target=999;play(1);roll(176,186,30,900);freeze();quiet();`,
  'game3':`run.game=2;startGame();$('intro').hidden=true;run.target=999;play(2);freeze();quiet();`,
  'game4':`run.game=3;stage='night';setChrome('night');startGame();run.target=999;play(2);freeze();quiet();`,
};
const QS={'grown-badge':'?tips=off&num=badge','grown-badge1':'?tips=off&num=badge1'};
const names=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'duskshots-'));
for(const name of names){const html=page.replace('</body>',`<script>${KIT}\nsetTimeout(()=>{try{${S[name]};draw();}catch(e){document.title='ERR '+e.message;console.error(e);}},400);</script></body>`);
  const f=path.join(path.join(root,'labs/dusk'),'_shot.html');fs.writeFileSync(f,html);
  for(const [w,h] of [[390,700],[360,600]]){const shot=path.join(out,`${name}-${w}x${h}.png`),prof=fs.mkdtempSync(path.join(tmp,'p-'));
    try{execFileSync(chrome,['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=2',`--user-data-dir=${prof}`,`--window-size=${w},${h}`,'--virtual-time-budget=4000',`--screenshot=${shot}`,'file://'+f+(QS[name]||'?tips=off')],{stdio:'pipe',timeout:90000});
      console.log('wrote',path.relative(root,shot));}catch(e){console.log('FAILED',name,w,h,String(e.stderr||e).slice(0,300));}}
  fs.unlinkSync(f);}
