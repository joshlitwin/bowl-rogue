var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Temperance Lanes (labs/advancing-ten-pin/): pictures of every lane effect (the one each pin type and power shows when it acts), for looking at.
// For each effect a small board is set up in headless Chrome at 360x600, the page's own loop is stepped by hand at 60 frames a second, and the lane canvas is
// captured at three or four moments across the effect, in The Rec Room and The Computer. One contact sheet per two effects: the pin area of the canvas at 2x,
// one row per palette. The busy balls are also saved as whole screens at 360x600.
// It cannot show motion (stills only) and it plays no real touch input.
// usage: node tools/powersfx-shots.js [name ...]     env: OUT (default /tmp/powersfx/shots), PALS (default rec,computer), CAM=top for the top view,
//        QS (query string, e.g. ?toast=low),
//        FONTS (default /tmp/gamefonts/node_modules/@fontsource; see tools/gamefonts-shots.js), STILL=1 to shoot with reduced motion
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),game=path.join(root,'labs/advancing-ten-pin/index.html');
const out=path.resolve(process.env.OUT||'/tmp/powersfx/shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
// helpers in the page. The loop is taken off the clock (requestAnimationFrame does nothing) and stepped with frame(): one sixtieth of a second each
const KIT=`
var P=(c,k,v,t,pw,ex)=>mkPin(c,k,v,{t:t||'plain',lv:1,pw:pw||[]},false,ex);
window.requestAnimationFrame=()=>0;var NOW=lastT;var frame=n=>{for(let i=0;i<(n||1);i++){NOW=Math.max(NOW,lastT)+1000/60;try{loop(NOW);}catch(e){throw new Error(String(e.stack||e).split('\\n').slice(0,4).join(' < '));}}};
var setup=mk=>{run.game=0;startGame();if(!$('intro').hidden)$('introGo').click();$('shop').hidden=true;BOSS=null;run.cond=null;run.gear={};run.ball='house';run.target=1e9;run.tips=0;g.pins=mk();g.fx=[];g.pops=[];g.toastT=0;g.mode='aim';g.ready=false;};
// a real ball up the lane from sx, released dead on
var roll=sx=>{g.sx=sx;g.ex=sx;g.bx=sx;g.bend=0;g.ready=true;g.phase=.25;throwBall();};
// no ball: a fallen pin slides up the lane into the first pin at a closing speed
var slide=speed=>{const a=g.pins[0],m=P(a.c,a.k,1);m.down=true;m.seen=true;m.popped=true;m.x=a.x;m.y=a.y+70;m.vy=-speed;g.pins.push(m);g.sim={pins:g.pins,t:0,done:false,ev:[],ball:{out:true,gutter:true,x:0,y:-999,vx:0,vy:0,spin:0}};g.trail=[];g.mode='roll';};
// the ball has been scored: the listed pins are down and the lane resolves on the next frame
var score=downs=>{downs.forEach(i=>g.pins[i].down=true);g.sim={ball:{gutter:false},pins:g.pins,ev:[]};g.trail=[];g.mode='settle';g.wait=0;};
var has=k=>(g.fx||[]).some(f=>f.k===k&&f.t>=0);
var shot=()=>cv.toDataURL();
`;
const A="P(3,0,1,'anchor')";
// name: {mk: the board, go: what sets it off, k: the effect waited for, at: seconds after it starts to capture}
const S={
  'shield':{mk:`[P(0,3,2,'plain',['shield','shield','shield']),P(-1,1,1),P(1,1,1),${A}]`,go:`roll(180)`,k:'shield',at:[.02,.1,.2,.28]},
  'bomb':{mk:`[P(0,3,2,'bomb'),P(-1,2,1),P(1,2,1),P(-2,3,1),P(2,3,1),P(0,1,2),P(-3,1,1),${A}]`,go:`roll(180)`,k:'bomb',at:[.02,.1,.2,.3]},
  'bomb-three-times':{mk:`[P(0,2,2,'plain',['bomb','bomb','bomb']),P(-1,1,1),P(1,1,1),P(-2,2,1),P(3,2,1),P(0,0,2),P(-1,4,1),P(-3,0,1),P(3,4,1)]`,go:`roll(180)`,k:'bomb',at:[.02,.1,.2,.3]},
  'spark':{mk:`[P(0,3,4,'spark'),P(-2,1,1),${A}]`,go:`roll(180)`,k:'spark',at:[.02,.1,.2,.28]},
  'fare':{mk:`[P(0,4,1,'toll',['toll']),P(-2,1,1),${A}]`,go:`roll(180)`,k:'fare',at:[.03,.15,.3,.42]},
  'glass':{mk:`[P(0,2,9,'glass'),P(-2,1,1),${A}]`,go:`slide(200)`,k:'glass',at:[.02,.1,.2,.28]},
  'pegged':{mk:`[P(0,2,1,'peg'),P(-2,1,1),${A}]`,go:`slide(300)`,k:'clank',at:[.02,.1,.2,.28]},
  'rent':{mk:`[P(-1,1,4,'rent'),P(1,1,2,'plain',['rent','rent']),P(-3,4,1),${A}]`,go:`score([2])`,k:'rent',at:[.03,.15,.3,.42]},
  'crowd':{mk:`[P(0,1,2,'crowd'),P(-2,1,2),P(2,1,4),P(-1,2,2),P(1,2,8),P(-3,4,1),${A}]`,go:`score([5])`,k:'crowd',at:[.03,.15,.3,.42]},
  'crown':{mk:`[P(0,4,8,'crown'),P(-1,3,4,'crown'),P(1,2,2),P(-2,1,1)]`,go:`score([0,1,2,3])`,k:'crown',at:[.03,.15,.3,.47]},
  'kingpin':{mk:`[P(0,3,1,'king'),P(-2,1,8),P(2,1,4),P(0,1,16)]`,go:`score([0])`,k:'king',at:[.03,.15,.3,.47]},
  'tap':{mk:`[P(0,1,8,'plain',['tap']),P(-2,3,2),P(2,3,2)]`,go:`score([1,2])`,k:'tap',at:[.03,.15,.3,.42]},
  'lantern':{mk:`[P(0,1,2,'plain',['lantern']),P(-1,2,2),P(1,2,4),P(2,1,2),P(-3,4,1),${A}]`,go:`score([4])`,k:'lantern',at:[.05,.2,.45,.6]},
  'quick-growth':{mk:`[P(0,1,2,'plain',['quick']),P(-2,1,4,'plain',['quick','quick']),P(-3,4,1),${A}]`,go:`score([2])`,k:'quick',at:[.02,.12,.25,.38]},
  'slow':{mk:`[P(0,1,2,'slow'),P(-2,1,4,'plain',['slow']),P(2,1,2),P(-3,4,1),${A}]`,go:`score([3])`,k:'slow',at:[.03,.1,.17,.3]},
  'runner':{mk:`[P(0,0,1,'runner'),P(-2,1,4,'runner'),P(2,1,2),P(-3,4,1),${A}]`,go:`score([3])`,k:'runner',at:[.06,.16,.28,.4]},
  'head-start':{mk:`[P(0,2,4,'plain',['head']),P(-2,2,4,'plain',['head','head','head']),${A}]`,go:`score([0,1])`,k:'head',at:[.02,.12,.25,.38]},
  'huddle':{mk:`[P(0,1,2,'huddle'),P(-3,4,1),P(3,4,1),P(-2,3,2),P(2,3,2)]`,go:`score([1,2,3,4])`,k:'huddle',at:[.02,.12,.22,.33]},
  // busy balls: every beat with several pieces at once. whole: also saved as whole screens
  'busy-strike':{whole:1,mk:`[P(0,4,8,'crown',['spark']),P(-1,3,4,'bomb'),P(1,3,4,'plain',['spark']),P(-2,4,2,'toll'),P(0,2,2,'plain',['bomb']),P(-2,2,2,'plain',['head']),P(2,2,1,'huddle'),P(-1,1,1,'glass'),P(1,1,2),P(0,0,1,'plain',['head','head'])]`,
    go:`roll(180)`,k:'bomb',at:[.03,.12,.25,.5,.8,1.1],
    then:`{let i=0;while(g.mode==='roll'&&i++<900)frame(1);g.pins.forEach(p=>{if(!p.down){p.down=true;}});}`},
  'busy-stand':{whole:1,mk:`[P(0,4,8,'plain',['spark']),P(-1,3,4,'bomb'),P(1,3,4,'toll',['bomb']),P(-2,4,2,'plain',['spark']),P(-2,1,2,'plain',['lantern','rent']),P(-1,0,2,'rent'),P(-3,0,4,'plain',['quick']),P(2,1,2,'crowd'),P(1,0,1,'runner'),P(3,0,2,'slow')]`,
    go:`roll(165)`,k:'bomb',at:[.03,.12,.25,.4]},
  'busy-stand-score':{whole:1,mk:`[P(0,4,8,'plain',['spark']),P(-1,3,4,'bomb'),P(1,3,4,'toll',['bomb']),P(-2,4,2,'plain',['spark']),P(-2,1,2,'plain',['lantern','rent']),P(-1,0,2,'rent'),P(-3,0,4,'plain',['quick']),P(2,1,2,'crowd'),P(1,0,1,'runner'),P(3,0,2,'slow')]`,
    go:`score([0,1,2,3])`,k:'rent',at:[.05,.2,.35,.5,.65,.8]},
};
const PALS=(process.env.PALS||'rec,computer').split(',');
const names=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
const CR=(process.env.CROP||'').split(',').map(Number);   // CROP=x,y,w,h (canvas pixels) and Z (zoom, default 2) to look closer at one place
const CROP=CR.length===4?{x:CR[0],y:CR[1],w:CR[2],h:CR[3]}:{x:0,y:44,w:180,h:126};   // default: the pin deck on the 180x300 canvas (lane view); the top view is shot whole
(async()=>{const css=fontCss();if(!css)console.log('note: no local fonts at '+FONTS+': fallback fonts in use');
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-gpu','--hide-scrollbars']});
  const made=[];let bad=0;
  for(const name of names){const sc=S[name];if(!sc){console.log('no effect called',name);bad++;continue;}const rows=[];
    for(const pal of PALS){const errs=[];const p=await browser.newPage();await p.setViewport({width:360,height:600,deviceScaleFactor:1});await p.setRequestInterception(true);
      p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
      p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|404/.test(m.text()))errs.push('console: '+m.text());});if(process.env.STILL)await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
      await p.evaluateOnNewDocument(cam=>{try{localStorage.clear();if(cam)localStorage.setItem('pinrun-cam',cam);}catch(e){}},process.env.CAM||'');
      await p.goto('file://'+game+(process.env.QS||''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,250));
      const frames=[];
      try{await p.evaluate(KIT);await new Promise(r=>setTimeout(r,120));   // the frame the page had already asked for runs now, before the clock is stepped by hand
        await p.evaluate(`stage=${JSON.stringify(pal)};setChrome(stage);setup(()=>${sc.mk});frame(2);${sc.go};`);
        // step until the effect shows, then capture at each moment after it
        const found=await p.evaluate(`(()=>{let i=0;while(!has(${JSON.stringify(sc.k)})&&i++<1200)frame(1);return has(${JSON.stringify(sc.k)});})()`);
        if(!found){errs.push('the effect '+sc.k+' never showed');}
        let t=0;for(const at of sc.at){const n=Math.max(0,Math.round((at-t)*60));t+=n/60;frames.push({at,url:await p.evaluate(`frame(${n});shot()`)});
          if(sc.whole){const file=path.join(out,`${name}-${pal}-${String(at).replace('.','_')}s.png`);await p.screenshot({path:file});}
          if(sc.then&&at===sc.at[2])await p.evaluate(sc.then);}
      }catch(e){errs.push(String(e));}
      if(!process.env.STILL&&frames.length>1&&frames.every(f=>f.url===frames[0].url))errs.push('every frame is the same picture: the lane did not move');
      if(errs.length){bad++;console.log('CHECK '+name+' '+pal+'\n   '+errs.join('\n   '));}
      rows.push({pal,frames});await p.close();}
    made.push({name,rows});}
  // contact sheets: two effects to a sheet, a row per palette, the pin deck at 2x with crisp pixels
  const top=process.env.CAM==='top'&&CR.length!==4,cx=top?0:CROP.x,cw=top?180:CROP.w,cy=top?0:CROP.y,ch=top?300:CROP.h,Z=+(process.env.Z||2);const dir=path.join(out,'sheets');fs.mkdirSync(dir,{recursive:true});
  for(let i=0;i<made.length;i+=2){const part=made.slice(i,i+2),cols=Math.max(...part.map(m=>Math.max(...m.rows.map(r=>r.frames.length))));
    const cell=f=>`<div style="width:${cw*Z}px;height:${ch*Z}px;overflow:hidden;position:relative"><img src="${f.url}" style="position:absolute;left:${-cx*Z}px;top:${-cy*Z}px;width:${180*Z}px;height:${300*Z}px;image-rendering:pixelated"><b style="position:absolute;left:2px;top:1px;font:11px sans-serif;color:#fff;background:#000a;padding:0 3px">${f.at}s</b></div>`;
    const html=`<body style="margin:0;padding:6px;background:#555;font:13px/18px sans-serif;color:#fff">${part.map(m=>`<div style="margin-bottom:4px">${m.name}${process.env.STILL?' (reduced motion)':''}${top?' (top view)':''}</div>`+m.rows.map(r=>`<div style="display:flex;gap:4px;margin-bottom:4px">${r.frames.map(cell).join('')}</div>`).join('')).join('')}</body>`;
    const hp=path.join(dir,'sheet.html');fs.writeFileSync(hp,html);const p=await browser.newPage();const H=part.reduce((a,m)=>a+22+m.rows.length*(ch*Z+4),0)+12;await p.setViewport({width:cols*(cw*Z+4)+12,height:H,deviceScaleFactor:1});
    await p.goto('file://'+hp,{waitUntil:'load'});const file=path.join(dir,part.map(m=>m.name).join('+')+(top?'-top':'')+(process.env.STILL?'-still':'')+'.png');await p.screenshot({path:file});await p.close();console.log('sheet '+file);
    fs.rmSync(hp,{force:true});}
  await browser.close();console.log(`${made.length} effects shot in ${PALS.join(', ')}; ${bad} to check; sheets in ${dir}`);process.exit(bad?1:0);})();
