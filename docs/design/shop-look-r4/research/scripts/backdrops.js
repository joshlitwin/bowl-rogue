const fs=require('fs');const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const {createCanvas,loadImage}=require('/home/claude/bowl-rogue/node_modules/@napi-rs/canvas');
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/bowl-rogue/labs/advancing-ten-pin/index.html?new=1&len=4',{waitUntil:'load'});await new Promise(r=>setTimeout(r,500));
const o=await p.evaluate(()=>{const R={};for(const id of ['lounge','sunset','league','lot','rain','machine','crt','tank','field','town','eclipse','orbit']){const L=LOOKS.byId[id];
  const c=mk(typeof LW!=='undefined'?LW:180,68),k=c.getContext('2d');try{L.wall(k,0);if(L.live)L.live(k,0,1.3);}catch(e){R[id]={err:String(e)};continue;}
  R[id]={src:c.toDataURL(),w:c.width,name:L.name,theme:L.theme,disp:[L.dispL,L.dispR]};}return R;});
const ids=Object.keys(o);const Z=2,cw=o[ids[0]].w*Z,ch=68*Z;const sheet=createCanvas(cw*3+40,(ch+26)*4+10),q=sheet.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,sheet.width,sheet.height);q.imageSmoothingEnabled=false;
for(let i=0;i<ids.length;i++){const r=o[ids[i]];if(r.err){console.log(ids[i],r.err);continue;}const im=await loadImage(r.src);const x=10+(i%3)*(cw+10),y=10+Math.floor(i/3)*(ch+26);q.drawImage(im,x,y,cw,ch);q.fillStyle='#111';q.font='13px sans-serif';q.fillText(ids[i]+' · '+r.name+' · '+r.theme,x,y+ch+15);
 fs.writeFileSync('/tmp/r4/bd-'+ids[i]+'.png',Buffer.from(r.src.split(',')[1],'base64'));console.log(ids[i],r.name,r.theme,r.w,JSON.stringify(r.disp));}
fs.writeFileSync('/home/claude/bowl-rogue/docs/design/shop-look-r4/research/07-backdrops-12.png',sheet.toBuffer('image/png'));await b.close();})();
