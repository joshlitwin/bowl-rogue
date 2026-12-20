var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Pin visibility audit, round 3 (3 December, evening; a copy of audit2.js pointed at labs/archive/pin-looks-3/). Round 2 was:
// Pin visibility audit, round 2 (3 December). Draws every pin type with the game's own code (labs/advancing-ten-pin/?pins=new) and every direction on
// labs/archive/pin-looks-3/ (Shapes, Suits, Materials) at each size the game shows, then measures how far apart each pair of types is.
// usage: node tools/pin-visibility/audit2.js [--sheets]   writes docs/design/pin-visibility/results3.md; with --sheets, contact sheets to OUT (default /tmp/pinvis3)
//
// What changed from audit.js (round 1): round 2's pins don't share one outline, so a pair is compared on the floor it stands on, not paint against paint.
//   colour  every pixel where either pin is painted or where their outlines differ, each pin composited on the floor (lane: the floor beside the back row;
//           big: the shop's wood). CIEDE2000 under each kind of colour vision, the same whole / detail / sep and bands as round 1.
//           Pixels where both pins wear the same power's band are left out.
//   grey    the same, lightness only. Colour alone failed in round 1, so this is the check that a look holds without colour.
//   shape   the outlines alone: pixels inside one pin's outline and not the other's, as a share of both (lane sprite, bare, and at the 21 px big pin).
//           0 means the same outline: only paint can tell them apart.
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const C=require('./color.js'),gameRender=require('./game-render.js'),gameBackdrops=require('./game-backdrops.js');
const root=path.join(__dirname,'..','..'),game='file://'+path.join(root,'labs/advancing-ten-pin/index.html')+'?pins=new&looks=lounge,lot,crt,town',study=path.join(root,'labs/archive/pin-looks-3/index.html');
const SHEETS=process.argv.includes('--sheets'),OUT=process.env.OUT||'/tmp/pinvis3';
const SPEC={themes:['rec','night','computer','arrival'],sizes:[16,21,29,36],states:['bare','pw1','pw3'],pw:{bare:[],pw1:['quick'],pw3:['quick','head','lantern']}};
const MODES=C.MODES,CVD=['protan','deutan','tritan'];
const unb=s=>new Uint8Array(Buffer.from(s,'base64'));
async function openPage(b,url){const p=await b.newPage();await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto(url,{waitUntil:'load'});await new Promise(r=>setTimeout(r,400));p.errs=errs;return p;}
const LABC={};function labOf(r,g,b,mode){const k=mode+(r<<16|g<<8|b);return LABC[k]||(LABC[k]=C.lab(C.simulate([r,g,b],mode)));}
const prep=R=>Object.assign({},R,{pxa:unb(R.px),ma:unb(R.mask)});
let FLOOR={};   // view -> [r,g,b]
function colAt(R,i,fl){if(!R.ma[i])return fl;const a=i*4;return[R.pxa[a],R.pxa[a+1],R.pxa[a+2]];}
function pairDiff(A,B,mode,fl){const ds=[];for(let i=0;i<A.ma.length;i++){const ma=A.ma[i],mb=B.ma[i];if(ma<2&&mb<2&&ma===mb)continue;if(ma===4&&mb===4)continue;
    const ca=colAt(A,i,fl),cb=colAt(B,i,fl);ds.push(C.de2000(labOf(ca[0],ca[1],ca[2],mode),labOf(cb[0],cb[1],cb[2],mode)));}
  if(!ds.length)return{whole:0,detail:0,sep:0};const whole=ds.reduce((x,y)=>x+y,0)/ds.length;ds.sort((x,y)=>y-x);const k=Math.max(3,Math.round(ds.length/10)),detail=ds.slice(0,k).reduce((x,y)=>x+y,0)/k;
  return{whole,detail,sep:Math.max(whole,detail/2)};}
function shapeDiff(A,B){let x=0,u=0;for(let i=0;i<A.ma.length;i++){const a=A.ma[i]>0,b=B.ma[i]>0;if(a||b)u++;if(a!==b)x++;}return{px:x,share:u?x/u:0};}
function analyse(set){const by={};for(const R of set.renders.map(prep))(by[R.view+'|'+R.state]=by[R.view+'|'+R.state]||{})[R.type]=R;
  const T=set.types,pairs=[];
  for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const a=T[i],b=T[j],rec={a,b,bare:{},pow:{}};
    for(const mode of MODES){let bw={sep:1e9},pw={sep:1e9};
      for(const key in by){const [view,state]=key.split('|'),A=by[key][a],B=by[key][b];if(!A||!B)continue;
        const d=pairDiff(A,B,mode,FLOOR[view]);d.view=view+(state==='bare'?'':' '+state);if(state==='bare'){if(d.sep<bw.sep)bw=d;}else if(d.sep<pw.sep)pw=d;}
      rec.bare[mode]=bw;rec.pow[mode]=pw;}
    const L=by['lane-rec|bare'],G=by['big-21|bare'];rec.shape=shapeDiff(L[a],L[b]);rec.shapeBig=shapeDiff(G[a],G[b]);
    pairs.push(rec);}
  return pairs;}
const r1=x=>x>=1e8?'-':x.toFixed(1),pc=x=>Math.round(x*100)+'%';
const band=d=>d<6?'same':d<12?'collide':d<20?'weak':'clear';
function rowsOf(pairs){return pairs.map(p=>{const cb=Math.min(...CVD.map(m=>Math.min(p.bare[m].sep,p.pow[m].sep))),cbm=CVD.find(m=>Math.min(p.bare[m].sep,p.pow[m].sep)===cb);
  return{p,bare:p.bare.normal,pow:p.pow.normal,worst:Math.min(p.bare.normal.sep,p.pow.normal.sep),cb,cbm,mono:Math.min(p.bare.mono.sep,p.pow.mono.sep)};});}
function table(set,pairs,limit){const nm=t=>set.names[t],rows=rowsOf(pairs);rows.sort((x,y)=>x.worst-y.worst||x.mono-y.mono);
  let s=`### ${set.label}\n\n| Pair | Bare | Wearing powers | Weakest view | Colour-blind (worst kind) | Lightness only | Outline differs (lane, big 21) |\n|---|---|---|---|---|---|---|\n`;
  for(const r of rows.slice(0,limit))s+=`| ${nm(r.p.a)} / ${nm(r.p.b)} | ${r1(r.bare.sep)} ${band(r.bare.sep)} | ${r1(r.pow.sep)} ${band(r.pow.sep)} | ${(r.bare.sep<=r.pow.sep?r.bare:r.pow).view} | ${r1(r.cb)} ${band(r.cb)} (${r.cbm}) | ${r1(r.mono)} ${band(r.mono)} | ${r.p.shape.px} px, ${pc(r.p.shapeBig.share)} |\n`;
  const cnt=(k,f)=>rows.filter(r=>band(f(r))===k).length,line=f=>['same','collide','weak','clear'].map(k=>cnt(k,f)+' '+k).join(', ');
  const same=rows.filter(r=>r.p.shape.px===0).length;
  s+=`\nAll ${rows.length} pairs. Normal vision, weaker of bare and wearing powers: ${line(r=>r.worst)}. Worst colour-blind simulation: ${line(r=>r.cb)}. Lightness only: ${line(r=>r.mono)}. Same outline on the lane: ${same} pairs.\n\n`;
  // the greyscale table: the pairs that lean most on colour
  const g=rows.slice().sort((x,y)=>x.mono-y.mono).slice(0,8);
  s+=`Weakest in lightness only: ${g.map(r=>`${nm(r.p.a)} / ${nm(r.p.b)} ${r1(r.mono)}`).join('; ')}.\n\n`;
  return{md:s,rows,summary:`normal ${line(r=>r.worst)}; colour-blind ${line(r=>r.cb)}; lightness only ${line(r=>r.mono)}; same outline on the lane ${same}`};}

// contact sheet: one band per direction, each type across; lane sprites on floors and big pins, every pixel drawn S times
async function sheet(sets,file,views,types){const {createCanvas,ImageData}=require('@napi-rs/canvas');const S=3,T=types||sets[0].types,FL={rec:'#c48a40',night:'#2c3a74',computer:'#082011',arrival:'#403664',big:'#dba552'};
  const idx=sets.map(set=>{const by={};for(const R of set.renders)by[R.type+'|'+R.view+'|'+R.state]=R;return by;});
  const cell=views.map(([v,st])=>{const R=idx[0][T[0]+'|'+v+'|'+st];return{w:R.w,h:R.h};}),cw=Math.max(...cell.map(c=>c.w))*S+4,rh=cell.map(c=>c.h*S+6),LW=70;
  const W=LW+T.length*cw+6,H=sets.length*(rh.reduce((a,b)=>a+b,0)+18)+4,cv=createCanvas(W,H),q=cv.getContext('2d');q.imageSmoothingEnabled=false;
  q.fillStyle='#1d100a';q.fillRect(0,0,W,H);q.font='11px sans-serif';let y=2;
  sets.forEach((set,si)=>{q.fillStyle='#f3e2b8';q.fillText(set.label,4,y+11);T.forEach((t,i)=>q.fillText(set.names[t].slice(0,6),LW+i*cw,y+11));y+=16;
    views.forEach(([v,st],vi)=>{const th=v.startsWith('lane')?v.slice(5):'big';q.fillStyle=FL[th];q.fillRect(LW-4,y,T.length*cw+4,rh[vi]-2);q.fillStyle='#c9a878';q.fillText(v.replace('lane-','lane ').replace('big-','big ')+' '+st,2,y+rh[vi]/2);
      T.forEach((t,i)=>{const R=idx[si][t+'|'+v+'|'+st];if(!R)return;const t2=createCanvas(R.w,R.h);t2.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(unb(R.px)),R.w,R.h),0,0);
        q.drawImage(t2,LW+i*cw+Math.round((cw-4-R.w*S)/2),y+rh[vi]-4-R.h*S,R.w*S,R.h*S);});y+=rh[vi];});y+=2;});
  fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,cv.toBuffer('image/png'));console.log('sheet',file);}
// the same sheet in lightness only: what a pin is without its colour
async function greySheet(src,dst){const {createCanvas,loadImage}=require('@napi-rs/canvas');const im=await loadImage(src),cv=createCanvas(im.width,im.height),q=cv.getContext('2d');q.drawImage(im,0,0);
  const d=q.getImageData(0,0,im.width,im.height);for(let i=0;i<d.data.length;i+=4){const v=C.simulate([d.data[i],d.data[i+1],d.data[i+2]],'mono')[0];d.data[i]=d.data[i+1]=d.data[i+2]=v;}
  q.putImageData(d,0,0);fs.writeFileSync(dst,cv.toBuffer('image/png'));console.log('sheet',dst);}

(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  const gp=await openPage(b,game);const G=await gp.evaluate(`(${gameRender.toString()})(${JSON.stringify(SPEC)})`);
  const bd=await gp.evaluate(`(${gameBackdrops.toString()})()`);
  for(const th of SPEC.themes)FLOOR['lane-'+th]=bd.bgs[th+'-lane'].floor.back;for(const H of SPEC.sizes)FLOOR['big-'+H]=[0xdb,0xa5,0x52];
  const sp=await openPage(b,'file://'+study+'?audit=1');const S=await sp.evaluate(`PV.audit(${JSON.stringify(SPEC)})`);if(sp.errs.length)console.log('study page errors',sp.errs);
  const gi={};for(const R of G.out)gi[R.type+R.view+R.state]=R.px;let same=0,diff=[];const sets=[];
  for(const sys of S.systems){sets.push({label:sys.name,id:sys.id,types:S.types,names:S.names,renders:sys.out});
    if(sys.id==='today')for(const R of sys.out){if(gi[R.type+R.view+R.state]===R.px)same++;else diff.push(R.type+' '+R.view+' '+R.state);}}
  const fidelity=`Study page "Today" against the game: ${same} renders pixel-identical, ${diff.length} differ${diff.length?' ('+diff.slice(0,8).join(', ')+')':''}.`;console.log(fidelity);
  let md=`# Pin visibility, round 2: measured results\n\nWritten by \`node tools/pin-visibility/audit2.js\` (do not edit by hand). Method: \`round2.md\` in this folder.\n\nTypes: ${S.types.map(t=>S.names[t]).join(', ')} (${S.types.length}: the plain pin and the 23 sold types).\n\n${fidelity}\n\n`;
  const summary=[],all={};
  for(const set of sets){const pairs=analyse(set),tb=table(set,pairs,20);all[set.id]=tb.rows;md+=tb.md;summary.push(`${set.label}: ${tb.summary}`);}
  md=md.replace('\n\n### ','\n\n'+summary.map(s=>'- '+s).join('\n')+'\n\n### ');
  // family siblings only: the pairs round 1 was about
  md+=`## Family siblings\n\nThe 16 pairs inside a family (Today: all "same" once a power is on). Weakest of normal vision, worst colour-blind, lightness only; outline pixels that differ on the lane.\n\n| Pair | `+sets.map(s=>s.label).join(' | ')+` |\n|---|`+sets.map(()=>'---').join('|')+`|\n`;
  const sib=all.today.filter(r=>S.fam[r.p.a]&&S.fam[r.p.a]===S.fam[r.p.b]).map(r=>[r.p.a,r.p.b]);
  for(const [a,bb] of sib)md+=`| ${S.names[a]} / ${S.names[bb]} | `+sets.map(s=>{const r=all[s.id].find(r=>r.p.a===a&&r.p.b===bb);return `${r1(r.worst)} / ${r1(r.cb)} / ${r1(r.mono)} / ${r.p.shape.px}px`;}).join(' | ')+' |\n';
  fs.writeFileSync(path.join(root,'docs/design/pin-visibility/results3.md'),md+'\n');console.log(summary.join('\n'));
  if(SHEETS){const lane=[['lane-rec','bare'],['lane-rec','pw3'],['lane-night','bare'],['lane-computer','pw1'],['lane-arrival','pw3']],big=[['big-16','bare'],['big-16','pw3'],['big-29','bare'],['big-36','pw1']];
    await sheet(sets,path.join(OUT,'compare-lane.png'),lane);await sheet(sets,path.join(OUT,'compare-big.png'),big);
    await greySheet(path.join(OUT,'compare-lane.png'),path.join(OUT,'compare-lane-grey.png'));
    fs.writeFileSync(path.join(OUT,'sets.json'),JSON.stringify({types:S.types,names:S.names,fam:S.fam}));}
  await b.close();})();
