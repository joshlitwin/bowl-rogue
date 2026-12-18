// Trailer round 1 (17 December): a small harness for storyboard stills. Not the director mode: it drives the game in headless Chrome,
// sets boards through the page's own globals (g, run, mkPin), throws with the needle dead centre, and saves the 180x300 lane canvas as it is.
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const ROOT=path.resolve(__dirname,'../../..');
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const fontCss=()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);}catch(e){return '';}};
async function browser(){return puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});}
async function open(b,page,qs,vp){const p=await b.newPage();await p.setViewport(vp||{width:390,height:700,deviceScaleFactor:2});
  const css=fontCss();await p.setRequestInterception(true);
  p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  p.on('pageerror',e=>console.log('pageerror',e.message));
  await p.goto('file://'+path.join(ROOT,page)+(qs?'?'+qs:''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(1200);return p;}
// the lane canvas, exactly as drawn (180x300)
async function lane(p,file){const d=await p.evaluate(()=>document.getElementById('lane').toDataURL('image/png'));fs.writeFileSync(file,Buffer.from(d.split(',')[1],'base64'));return file;}
async function goal(p,file){const el=await p.$('#goal');await el.screenshot({path:file});return file;}
// a board: [[c,k,v],...] plain pins (c column -3..3, k row 0 back .. 4 last row before the red line)
async function board(p,pins){await p.evaluate(pins=>{g.pins=pins.map(([c,k,v])=>mkPin(c,k,v,null,false));g.mode='aim';g.last=null;g.trail=[];g.toast=null;g.toastT=0;},pins);await wait(150);}
// a throw with the needle dead centre: sx start, ex aim (lane units, centre 180), bend
async function throwAt(p,sx,ex,bend){await p.evaluate(([sx,ex,bend])=>{g.sx=sx;g.ex=ex;g.bend=bend||0;g.bx=(sx+ex)/2+g.bend/2;fixBend();if(!g.ready)throwBall();g.phase=.25;throwBall();},[sx,ex,bend]);}
// grab the lane canvas every ms for n frames; returns the files
async function burst(p,dir,tag,n,ms){fs.mkdirSync(dir,{recursive:true});const out=[];for(let i=0;i<n;i++){const t0=Date.now();out.push(await lane(p,path.join(dir,`${tag}-${String(i).padStart(3,'0')}.png`)));const dt=Date.now()-t0;if(dt<ms)await wait(ms-dt);}return out;}
module.exports={browser,open,lane,goal,board,throwAt,burst,wait,ROOT};
