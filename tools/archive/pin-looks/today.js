var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Today's pins, exported from the game itself, as a direction for the pin-looks page (labs/archive/pin-looks/).
// Opens labs/archive/grown-pins/index.html in headless Chrome, and for every pin type in pins.json and every pair the page uses (sets.json)
// takes the game's own lane sprite (buildTheme(THEME.rec) -> pinKey(o,kind,null) -> o.pins[key], 9x17) and its shop sprite
// (bigPin(40,kind,[]): .cv, foot at .base), and writes tools/pin-looks/dirs/today.js. The sprites are stored as palette + pixel strings,
// so the direction draws them synchronously (no image loading). Also writes tools/pin-looks/lane-bg.json: the game's Rec Room lane
// background (getBg(o,CAM.lane)), which the page draws its racks on.
// usage: node tools/pin-looks/today.js   (re-run when the game's pin art or sets.json pairs change), then node tools/pin-looks/build.js
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),here=__dirname;
const game=path.join(root,process.env.GAME||'labs/archive/grown-pins/index.html');   // GAME: another game page to export from (e.g. labs/archive/pin-from-icon/index.html)
const DIR=process.env.DIRID||'today',DNAME=process.env.DIRNAME||'Today\u2019s materials',DPITCH=process.env.DIRPITCH||'The game as it is: a white pin shape in each type\u2019s own material. Pairs are always split top and bottom, so its pair pick is about today\u2019s split.';
const pins=JSON.parse(fs.readFileSync(path.join(here,'pins.json'),'utf8'));
const sets=JSON.parse(fs.readFileSync(path.join(here,'sets.json'),'utf8'));
const kinds=new Set(pins.map(p=>p.id));
for(const r of sets.racks)for(const row of r.rows)for(const [k] of row)kinds.add(k);
for(const [a,b] of sets.pairs)kinds.add(a+'+'+b);
for(const k of sets.upclose)kinds.add(k);
for(const k of sets.extra||[])kinds.add(k);   // the readability quiz's pairs (tools/pin-looks/quiz.js --prep)
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-gpu']});
  const p=await browser.newPage();await p.setViewport({width:390,height:700});
  await p.setRequestInterception(true);
  p.on('request',r=>{if(/^https?:/.test(r.url()))return r.respond({status:404,body:''});r.continue();});
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
  await p.goto('file://'+game+'?tips=off&guide=off',{waitUntil:'load'});await new Promise(r=>setTimeout(r,300));
  const res=await p.evaluate(list=>{
    const enc=cv=>{const q=cv.getContext('2d'),d=q.getImageData(0,0,cv.width,cv.height).data,pal=[],ix={};let s='';
      const A='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&()*,-/:;<=>?@[]^_{|}~';
      for(let i=0;i<d.length;i+=4){if(d[i+3]===0){s+='.';continue;}const c='rgba('+d[i]+','+d[i+1]+','+d[i+2]+','+(Math.round(d[i+3]/255*1000)/1000)+')';
        if(!(c in ix)){ix[c]=pal.length;pal.push(c);}if(ix[c]>=A.length)throw new Error('palette over '+A.length);s+=A[ix[c]];}
      return{w:cv.width,h:cv.height,p:pal,s};};
    const o=buildTheme(THEME.rec),out={lane:{},big:{},miss:[]};
    for(const id of list){const k=id==='plain'?'p5':id;
      try{const key=pinKey(o,k,null),cv=o.pins[key];if(!cv)throw new Error('no lane sprite');out.lane[id]=enc(cv);
        const sp=bigPin(40,k,[]);const e=enc(sp.cv);e.base=sp.base;out.big[id]=e;}
      catch(e){out.miss.push(id+': '+e.message);}}
    out.shadow=o.shadow;out.pairlook=PAIRLOOK;
    const bg=getBg(o,CAM.lane).cv;out.bg=bg.toDataURL();out.bgSize=[bg.width,bg.height];
    return out;},[...kinds]);
  await browser.close();
  if(errs.length)console.log('page errors:',errs.join(' | '));
  if(res.miss.length){console.log('not drawn by the game (the direction marks them "none"):',res.miss.join('; '));}
  if(res.pairlook!=='split')console.log('note: pairs exported with PAIRLOOK='+res.pairlook);
  const data={shadow:res.shadow,lane:res.lane,big:res.big};
  const js=`// Today's materials: the game's own pin sprites (labs/archive/grown-pins/), exported by tools/pin-looks/today.js on ${new Date().toISOString().slice(0,10)}. Do not edit by hand: re-run that script.
(function(){
var D=${JSON.stringify(data)};
var A='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&()*,-/:;<=>?@[]^_{|}~',C={};
function cv(e){if(e.cv)return e.cv;var k=document.createElement('canvas');k.width=e.w;k.height=e.h;var q=k.getContext('2d');
  for(var i=0;i<e.s.length;i++){var ch=e.s[i];if(ch==='.')continue;q.fillStyle=e.p[A.indexOf(ch)];q.fillRect(i%e.w,Math.floor(i/e.w),1,1);}return e.cv=k;}
(window.PINLOOKS=window.PINLOOKS||[]).push({id:${JSON.stringify(DIR)},name:${JSON.stringify(DNAME)},by:${JSON.stringify(DIR)},
  pitch:${JSON.stringify(DPITCH)},
  draw:function(q,X,Y,kind,o){
    if(o.size==='big'){var b=D.big[kind];if(!b)throw new Error('none: not drawn in the game');var s=cv(b);q.imageSmoothingEnabled=false;
      q.drawImage(s,X-b.w,Y-b.base*2,b.w*2,b.h*2);return;}   // the shop's sprite (40 art px tall) at the shop's 2x: about 80 px
    var e=D.lane[kind];if(!e)throw new Error('none: not drawn in the game');var s=cv(e);
    q.fillStyle=D.shadow;q.fillRect(X-3,Y,7,2);   // as drawPinUp on the lane: shadow, a faint reflection, the sprite
    q.save();q.globalAlpha=.2;q.translate(0,2*Y+2);q.scale(1,-1);q.drawImage(s,X-4,Y-17);q.restore();
    q.drawImage(s,X-4,Y-17);}
});})();
`;
  fs.mkdirSync(path.join(here,'dirs'),{recursive:true});
  fs.writeFileSync(path.join(here,'dirs',(DIR==='today'?'today':DIR)+'.js'),js);
  if(DIR==='today')fs.writeFileSync(path.join(here,'lane-bg.json'),JSON.stringify({note:'The game’s Rec Room lane background, lane camera, from tools/pin-looks/today.js',w:res.bgSize[0],h:res.bgSize[1],src:res.bg}));
  console.log(`wrote dirs/today.js (${Object.keys(res.lane).length} lane, ${Object.keys(res.big).length} big sprites, ${(js.length/1024).toFixed(0)} KB) and lane-bg.json`);
  process.exit(errs.length||res.miss.some(m=>!/^tap:/.test(m))?1:0);   // tap (Untouched) is a Mult-era power, not a pin: the game has no sprite for it
})();
