var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Pin visibility audit (3 December 2026). Draws every pin type with the game's own code (labs/advancing-ten-pin/?pins=new) at each size it shows,
// and, when labs/archive/pin-patterns/ exists, every proposed pattern system with that page's code; then measures how far apart each pair of types is.
// usage: node tools/pin-visibility/audit.js [--sheets]     writes docs/design/pin-visibility/results.md, and with --sheets PNG contact sheets to OUT (default /tmp/pinvis)
//
// What is measured (CIEDE2000, after simulating each kind of colour vision):
//   whole  - the mean, pixel by pixel, of the colour difference over the pin's paint (body and its neck band, no outline). A bare pin.
//   body   - the same over the body alone, both pins wearing the same power (the power's band replaces the type's band, so only the body is left to tell them apart).
// A pair is judged at its weakest view: the smallest number over the lane sprite and the big pins.
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const C=require('./color.js'),gameRender=require('./game-render.js'),gameBackdrops=require('./game-backdrops.js');
const root=path.join(__dirname,'..','..'),game='file://'+path.join(root,'labs/advancing-ten-pin/index.html')+'?pins=new&looks=lounge,lot,crt,town',study=path.join(root,'labs/archive/pin-patterns/index.html');
const SHEETS=process.argv.includes('--sheets'),OUT=process.env.OUT||'/tmp/pinvis';
// sizes, measured in the game (tools/pin-visibility/README in docs): lane sprite 9x18 game px (1.75 CSS px each at 390x700, 1.42 at 360x600);
// bigPin art heights: rack map 16-21 (360x600) and 22-29 (390x700), shop card 21 / 29, Your rack 26 / 36, info strip 24
const SPEC={themes:['rec','night','computer','arrival'],sizes:[16,21,29,36],states:['bare','pw1','pw3'],pw:{bare:[],pw1:['quick'],pw3:['quick','head','lantern']}};
const MODES=C.MODES,THN={rec:'Rec Room',night:'After Close',computer:'The Computer',arrival:'Arrival'};

const unb=s=>new Uint8Array(Buffer.from(s,'base64'));
async function openPage(b,url){const p=await b.newPage();await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto(url,{waitUntil:'load'});await new Promise(r=>setTimeout(r,400));p.errs=errs;return p;}

// every render: per pixel, Lab under each vision mode (cached by colour)
const LABC={};function labOf(r,g,b,mode){const k=mode+(r<<16|g<<8|b);return LABC[k]||(LABC[k]=C.lab(C.simulate([r,g,b],mode)));}
function prep(R){const px=unb(R.px),mask=unb(R.mask);return Object.assign({},R,{pxa:px,ma:mask});}
// per pixel colour difference over the paint (either pin's mask; a pixel under a power's band is left out: both pins wear the same power there)
// whole: the mean over all of it (the pin's overall colour); detail: the mean over the most different tenth (a mark: a head, a stripe, a neck band)
function pairDiff(A,B,mode,regions){const ds=[];for(let i=0;i<A.ma.length;i++){if(!regions.includes(A.ma[i])&&!regions.includes(B.ma[i]))continue;if(A.ma[i]===4||B.ma[i]===4)continue;const a=i*4;
  ds.push(C.de2000(labOf(A.pxa[a],A.pxa[a+1],A.pxa[a+2],mode),labOf(B.pxa[a],B.pxa[a+1],B.pxa[a+2],mode)));}
  if(!ds.length)return{whole:0,detail:0,sep:0};const whole=ds.reduce((x,y)=>x+y,0)/ds.length;ds.sort((x,y)=>y-x);const k=Math.max(3,Math.round(ds.length/10)),detail=ds.slice(0,k).reduce((x,y)=>x+y,0)/k;
  return{whole,detail,sep:Math.max(whole,detail/2)};}
// sep, the one number a pair is judged on: the larger of the whole-pin difference and half the detail difference (a strong mark on a tenth of the pin counts like a body colour half as different)
function analyse(set){const by={};for(const R of set.renders.map(prep)){(by[R.view+'|'+R.state]=by[R.view+'|'+R.state]||{})[R.type]=R;}
  const T=set.types,pairs=[];
  for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const a=T[i],b=T[j],rec={a,b,bare:{},pow:{}};
    for(const mode of MODES){let bw={sep:1e9},pw={sep:1e9};
      for(const key in by){const [view,state]=key.split('|'),A=by[key][a],B=by[key][b];if(!A||!B)continue;
        const d=pairDiff(A,B,mode,state==='bare'?[2,3]:[2]);d.view=view+(state==='bare'?'':' '+state);
        if(state==='bare'){if(d.sep<bw.sep)bw=d;}else if(d.sep<pw.sep)pw=d;}
      rec.bare[mode]=bw;rec.pow[mode]=pw;}
    pairs.push(rec);}
  return pairs;}
const r1=x=>x>=1e8?'-':x.toFixed(1);
// bands (judgement calls, set by looking at the contact sheets at the game's sizes): under 6 the two read as one pin; 6-12 only side by side; 12-20 apart with a look; 20 and over apart at a glance
const band=d=>d<6?'same':d<12?'collide':d<20?'weak':'clear';
const CVD=['protan','deutan','tritan'];
function table(set,pairs,title,limit){const nm=t=>set.names[t];
  const rows=pairs.map(p=>{const cb=Math.min(...CVD.map(m=>Math.min(p.bare[m].sep,p.pow[m].sep))),cbm=CVD.find(m=>Math.min(p.bare[m].sep,p.pow[m].sep)===cb);
    return{p,bare:p.bare.normal,pow:p.pow.normal,worst:Math.min(p.bare.normal.sep,p.pow.normal.sep),cb,cbm,mono:Math.min(p.bare.mono.sep,p.pow.mono.sep)};});
  rows.sort((x,y)=>x.worst-y.worst||x.cb-y.cb);
  let s=`### ${title}\n\n| Pair | Bare | Wearing powers | Weakest view | Colour-blind (worst kind) | Lightness only |\n|---|---|---|---|---|---|\n`;
  for(const r of rows.slice(0,limit))s+=`| ${nm(r.p.a)} / ${nm(r.p.b)} | ${r1(r.bare.sep)} ${band(r.bare.sep)} | ${r1(r.pow.sep)} ${band(r.pow.sep)} | ${(r.bare.sep<=r.pow.sep?r.bare:r.pow).view} | ${r1(r.cb)} ${band(r.cb)} (${r.cbm}) | ${r1(r.mono)} |\n`;
  const cnt=k=>rows.filter(r=>band(r.worst)===k).length,cc=k=>rows.filter(r=>band(r.cb)===k).length;
  s+=`\nAll ${rows.length} pairs, normal vision, weaker of bare and wearing powers: ${cnt('same')} same, ${cnt('collide')} collide, ${cnt('weak')} weak, ${cnt('clear')} clear. Worst colour-blind simulation: ${cc('same')} same, ${cc('collide')} collide, ${cc('weak')} weak, ${cc('clear')} clear.\n\n`;
  return{md:s,rows};}

// contact sheet: one band per system, each type across; lane sprites on two floors (bare, then three powers) and big pins (bare, then one power), every pixel drawn S times
async function sheet(sets,file,views){const {createCanvas,ImageData}=require('@napi-rs/canvas');const S=3,T=sets[0].types,FL={rec:'#c48a40',night:'#2c3a74',computer:'#082011',arrival:'#403664',big:'#dba552'};
  const idx=sets.map(set=>{const by={};for(const R of set.renders)by[R.type+'|'+R.view+'|'+R.state]=R;return by;});
  const cell=views.map(([v,st])=>{const R=idx[0][T[0]+'|'+v+'|'+st];return{w:R.w,h:R.h};}),cw=Math.max(...cell.map(c=>c.w))*S+4,rh=cell.map(c=>c.h*S+6),LW=70;
  const W=LW+T.length*cw+6,H=sets.length*(rh.reduce((a,b)=>a+b,0)+18)+4,cv=createCanvas(W,H),q=cv.getContext('2d');q.imageSmoothingEnabled=false;
  q.fillStyle='#1d100a';q.fillRect(0,0,W,H);q.font='11px sans-serif';let y=2;
  sets.forEach((set,si)=>{q.fillStyle='#f3e2b8';q.fillText(set.label,4,y+11);T.forEach((t,i)=>q.fillText(set.names[t].slice(0,6),LW+i*cw,y+11));y+=16;
    views.forEach(([v,st],vi)=>{const th=v.startsWith('lane')?v.slice(5):'big';q.fillStyle=FL[th];q.fillRect(LW-4,y,T.length*cw+4,rh[vi]-2);q.fillStyle='#c9a878';q.fillText(v.replace('lane-','lane ').replace('big-','big ')+' '+st,2,y+rh[vi]/2);
      T.forEach((t,i)=>{const R=idx[si][t+'|'+v+'|'+st];if(!R)return;const t2=createCanvas(R.w,R.h);t2.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(unb(R.px)),R.w,R.h),0,0);
        q.drawImage(t2,LW+i*cw+Math.round((cw-4-R.w*S)/2),y+rh[vi]-4-R.h*S,R.w*S,R.h*S);});y+=rh[vi];});y+=2;});
  fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,cv.toBuffer('image/png'));console.log('sheet',file);}

(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  const gp=await openPage(b,game);const G=await gp.evaluate(`(${gameRender.toString()})(${JSON.stringify(SPEC)})`);
  const today={label:'Today',types:G.types,names:G.names,renders:G.out};
  const sets=[today];let fidelity='';
  if(fs.existsSync(study)){const sp=await openPage(b,'file://'+study+'?audit=1');
    const S=await sp.evaluate(`PV.audit(${JSON.stringify(SPEC)})`);if(sp.errs.length)console.log('study page errors',sp.errs);
    // the study page's "Today" must draw exactly what the game draws
    const gi={};for(const R of G.out)gi[R.type+R.view+R.state]=R.px;let same=0,diff=[];
    for(const sys of S.systems){if(sys.id!=='today'){sets.push({label:sys.name,id:sys.id,types:S.types,names:S.names,renders:sys.out});continue;}
      for(const R of sys.out){const g=gi[R.type+R.view+R.state];if(g===R.px)same++;else diff.push(R.type+' '+R.view+' '+R.state);}}
    fidelity=`Study page "Today" against the game: ${same} renders pixel-identical, ${diff.length} differ${diff.length?' ('+diff.slice(0,8).join(', ')+(diff.length>8?'…':'')+')':''}.`;console.log(fidelity);}
  let md=`# Pin visibility: measured results\n\nWritten by \`node tools/pin-visibility/audit.js\` (do not edit by hand). Method: \`README.md\` in this folder.\n\nTypes: ${G.types.map(t=>G.names[t]).join(', ')} (${G.types.length}). Not sold any more, so left out: ${G.gone.map(t=>G.names[t]).join(', ')}.\n\n${fidelity}\n\n`;
  const summary=[];
  for(const set of sets){const pairs=analyse(set),tb=table(set,pairs,set.label,set===today?40:15);md+=tb.md;
    const worst=tb.rows[0];summary.push(`${set.label}: worst pair ${set.names[worst.p.a]} / ${set.names[worst.p.b]} at ${r1(worst.worst)}; normal vision `+['same','collide','weak','clear'].map(k=>tb.rows.filter(r=>band(r.worst)===k).length+' '+k).join(', ')+`; colour-blind `+['same','collide','weak','clear'].map(k=>tb.rows.filter(r=>band(r.cb)===k).length+' '+k).join(', '));
  }
  if(SHEETS){await sheet(sets,path.join(OUT,'compare-lane.png'),[['lane-rec','bare'],['lane-rec','pw3'],['lane-night','bare'],['lane-computer','pw1'],['lane-arrival','pw3']]);
    await sheet(sets,path.join(OUT,'compare-big.png'),[['big-16','bare'],['big-16','pw3'],['big-29','bare'],['big-29','pw1']]);}
  md=md.replace('\n\n### ','\n\n'+summary.map(s=>'- '+s).join('\n')+'\n\n### ');
  fs.writeFileSync(path.join(root,'docs/design/pin-visibility/results.md'),md);console.log(summary.join('\n'));
  // a bare type's neck band against each power's band: a band that looks like a power says "this pin holds a power" when it holds none
  const lit=h=>C.lab(C.hexRgb(h));let bm=`## A type's neck band read as a power (today)\n\nToday every bare pin of a type wears a neck band in the type's colours, where powers go. CIEDE2000 between the band's lit colour and the nearest power band's lit colour (under 10: easy to take for that power; Shield, Bomb and Fare also carry a pattern, not counted here):\n\n| Type | Band | Nearest power | Difference |\n|---|---|---|---|\n`;
  const near=Object.entries(G.bands).map(([t,b])=>{let best=null;for(const [k,v] of Object.entries(G.powers)){const d=C.de2000(lit(b[0]),lit(v.c[0]));if(!best||d<best.d)best={k,d,name:v.name};}return{t,b,best};}).sort((x,y)=>x.best.d-y.best.d);
  for(const r of near.filter(r=>r.best.d<12))bm+=`| ${r.t.startsWith('plain@')?'Plain on '+THN[r.t.slice(6)]:G.names[r.t]} | ${r.b[0]} | ${r.best.name} | ${r1(r.best.d)} |\n`;
  md+=bm+'\n';
  // each pin's body against the floor it stands on (lane camera, bare): the outline is dark on every floor, so a dark body on a dark floor reads as a hole
  const bd=await gp.evaluate(`(${gameBackdrops.toString()})()`);let fm=`## Body against the floor (lane camera, back row)\n\nCIEDE2000 between the mean colour of the body and of the floor beside the back row. The ten lowest for each set:\n\n| Set | Pin on floor (difference) |\n|---|---|\n`;
  for(const set of sets){const list=[];for(const R of set.renders.filter(R=>R.view.startsWith('lane-')&&R.state==='bare')){const P=prep(R),th=R.view.slice(5);let L=[0,0,0],n=0;
      for(let i=0;i<P.ma.length;i++)if(P.ma[i]===2){const l=labOf(P.pxa[i*4],P.pxa[i*4+1],P.pxa[i*4+2],'normal');L=L.map((v,j)=>v+l[j]);n++;}
      list.push({t:R.type,th,d:C.de2000(L.map(v=>v/n),C.lab(bd.bgs[th+'-lane'].floor.back))});}
    list.sort((a,b)=>a.d-b.d);fm+=`| ${set.label} | ${list.slice(0,10).map(x=>`${set.names[x.t]} on ${THN[x.th]} (${r1(x.d)})`).join(', ')} |\n`;}
  md+=fm+'\n';fs.writeFileSync(path.join(root,'docs/design/pin-visibility/results.md'),md);
  if(SHEETS)fs.writeFileSync(path.join(OUT,'backdrops.json'),JSON.stringify(bd));
  await b.close();})();
