var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// A cold read of labs/archive/pin-looks-2/: Find-style boards (the game's ten-pin rack on the lane, random types, random powers, a random floor), drawn at the
// smallest phone's real size (a game pixel is 1.42 CSS px; images at 2 device px a CSS px) with a number under each pin, plus one key per direction.
// The reader names every pin on a board from the key, then scores the guesses against the answers, which this script writes to a separate file.
// usage: node tools/pin-visibility/coldread.js [seed]            writes OUT/key-<dir>.png, OUT/board-<dir>-<n>.png, OUT/answers.json (default OUT /tmp/coldread)
//        node tools/pin-visibility/coldread.js --score guesses.json   guesses: {"shapes-0":["mirror",...10], ...}; prints each board's score and the misses
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),page='file://'+path.join(root,'labs/archive/pin-looks-2/index.html'),OUT=process.env.OUT||'/tmp/coldread';
const DIRS=['shapes','suits','materials','today'],BOARDS=+(process.env.BOARDS||3),SCALE=1.42*2;
if(process.argv[2]==='--score'){const A=JSON.parse(fs.readFileSync(path.join(OUT,'answers.json'),'utf8')),G=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));const tot={};
  for(const k of Object.keys(G)){const a=A[k].map(p=>p.t),g=G[k],ok=a.filter((t,i)=>g[i]===t).length,d=k.split('-')[0];(tot[d]=tot[d]||[0,0]);tot[d][0]+=ok;tot[d][1]+=a.length;
    console.log(k,A[k][0].floor,`${ok}/${a.length}`,a.map((t,i)=>g[i]===t?null:`#${i} is ${t} (said ${g[i]}${A[k][i].pw.length?', wearing '+A[k][i].pw.length:''})`).filter(Boolean).join('; '));}
  for(const d in tot)console.log(d,`${tot[d][0]}/${tot[d][1]}`);process.exit(0);}
const seed=+(process.argv[2]||7);
(async()=>{const {createCanvas,loadImage}=require('@napi-rs/canvas');fs.mkdirSync(OUT,{recursive:true});
  const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  const p=await b.newPage();await p.setViewport({width:360,height:600});await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto(page,{waitUntil:'load'});await new Promise(r=>setTimeout(r,500));
  const R=await p.evaluate((DIRS,BOARDS,seed)=>{let s=seed;const rnd=()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;};
    const types=TYPES.map(r=>r[0]),PW=['quick','head','spark','lantern','slow','shield','bomb','rent','toll','tap'],FL=['rec','night','computer','arrival'],out={boards:{},keys:{}};
    for(const d of DIRS){ui.sys=d;
      // the key: every type bare on the Rec Room's lane, four rows of six
      for(let i=0;i<BOARDS;i++){const ts=types.slice().sort(()=>rnd()-.5).slice(0,10),floor=FL[Math.floor(rnd()*4)];ui.floor=floor;
        const pins=RACK10.map(([k,c],j)=>({t:ts[j],k,c,pw:Array.from({length:Math.floor(rnd()*4)},()=>PW[Math.floor(rnd()*PW.length)]),floor}));
        const cv=laneCanvas('find',pins,CROP.find),at=pins.map(q=>{const P=PROJ.lane(colX(q.c),rowY(q.k));return{X:P.X-CROP.find.x,Y:P.Y-CROP.find.y};});
        out.boards[d+'-'+i]={url:cv.toDataURL(),pins,at};}
      ui.floor='rec';const W=6*12+4,H=4*22+4,k=document.createElement('canvas');k.width=W;k.height=H;const q=k.getContext('2d');q.fillStyle='#c48a40';q.fillRect(0,0,W,H);
      types.forEach((t,i)=>q.drawImage(laneSprite(d,t,'rec',[]).cv,2+(i%6)*12+1,2+Math.floor(i/6)*22+2));out.keys[d]=k.toDataURL();}
    return out;},DIRS,BOARDS,seed);
  const names=await p.evaluate(()=>NAME),answers={};
  for(const d of DIRS){const im=await loadImage(R.keys[d]),S=4,cv=createCanvas(im.width*S,im.height*S+4*14),q=cv.getContext('2d');q.imageSmoothingEnabled=false;q.fillStyle='#1d100a';q.fillRect(0,0,cv.width,cv.height);
    q.drawImage(im,0,0,im.width*S,im.height*S);q.font='11px sans-serif';q.fillStyle='#f3e2b8';Object.keys(names).forEach((t,i)=>q.fillText(names[t],(2+(i%6)*12)*S,(2+Math.floor(i/6)*22+21)*S+10));
    fs.writeFileSync(path.join(OUT,`key-${d}.png`),cv.toBuffer('image/png'));}
  for(const [k,B] of Object.entries(R.boards)){const im=await loadImage(B.url),W=Math.round(im.width*SCALE),H=Math.round(im.height*SCALE),cv=createCanvas(W,H+16),q=cv.getContext('2d');
    q.imageSmoothingEnabled=false;q.fillStyle='#1d100a';q.fillRect(0,0,W,H+16);q.drawImage(im,0,0,W,H);q.font='bold 13px sans-serif';
    B.at.forEach((a,i)=>{const x=a.X*SCALE,y=a.Y*SCALE+4;q.fillStyle='rgba(0,0,0,.7)';q.fillRect(x+9,y-22,11,14);q.fillStyle='#fff';q.fillText(String(i),x+11,y-11);});
    fs.writeFileSync(path.join(OUT,`board-${k}.png`),cv.toBuffer('image/png'));answers[k]=B.pins.map(p=>({t:p.t,pw:p.pw,floor:p.floor}));}
  fs.writeFileSync(path.join(OUT,'answers.json'),JSON.stringify(answers));console.log('boards and keys in',OUT,'(answers.json: read it only after guessing)');await b.close();})();
