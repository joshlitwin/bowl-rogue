var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The readability quiz for the pin looks (13 December): for every look on labs/archive/pin-looks/, a key sheet (all 50 pins at lane size with their names),
// a lane shot of a ten-pin rack (eight pins and two pairs, worths shown, the game's camera and lane) and a pairs sheet (four pairs, two split
// top/bottom and two left/right). Each look gets its own rack, drawn from the same rules with its own seed, so a player can't carry answers from
// one look to the next. Images are scaled 4x with no smoothing, about what a phone shows. Writes OUT (default /tmp/pin-looks/quiz)/<look>/ and answers.json.
// usage: node tools/pin-looks/quiz.js
const fs=require('fs'),path=require('path');
let puppeteer;try{puppeteer=require('puppeteer');}catch(e){puppeteer=require('/opt/npm-tools/node_modules/puppeteer');}
const root=path.resolve(__dirname,'../..'),PAGE='file://'+path.join(root,'labs/archive/pin-looks/index.html'),OUT=process.env.OUT||'/tmp/pin-looks/quiz';
const PINS=JSON.parse(fs.readFileSync(path.join(__dirname,'pins.json'),'utf8')).filter(p=>p.id!=='tap'&&!(process.env.NORENT&&p.id==='rent'));   // NORENT: leave out Rent (cut 13 December)
let seed=0;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;},pick=a=>a[Math.floor(rnd()*a.length)];
function quizFor(i){seed=9001+i*7919;const ids=PINS.filter(p=>p.id!=='plain').map(p=>p.id),used=new Set(),take=()=>{let k;do k=pick(ids);while(used.has(k));used.add(k);return k;};
  const W=[1,1,2,2,4,8,16,32];const slots=[];for(let n=0;n<10;n++)slots.push(n===3||n===7?take()+'+'+take():rnd()<.12?'plain':take());
  const rows=[slots.slice(0,4),slots.slice(4,7),slots.slice(7,9),slots.slice(9)].map(r=>r.map(k=>[k,pick(W)]));
  const pairs=[0,1,2,3].map(()=>take()+'+'+take());return{rows,pairs};}
// --prep: write every pair the quizzes use into sets.json "extra", so today.js exports Today's sprites for them (then run today.js and build.js)
if(process.argv.includes('--prep')){const SP=path.join(__dirname,'sets.json'),sets=JSON.parse(fs.readFileSync(SP,'utf8')),ex=new Set();
  for(let i=0;i<16;i++){const q=quizFor(i);for(const row of q.rows)for(const [k] of row)if(k.includes('+'))ex.add(k);for(const k of q.pairs)ex.add(k);}
  sets.extra=[...ex];fs.writeFileSync(SP,JSON.stringify(sets,null,1));console.log('sets.json extra:',ex.size,'pairs');process.exit(0);}
(async()=>{fs.mkdirSync(OUT,{recursive:true});
  const b=await puppeteer.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});const p=await b.newPage();
  await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  await p.setViewport({width:390,height:700,deviceScaleFactor:1});await p.goto(PAGE,{waitUntil:'load'});await new Promise(r=>setTimeout(r,400));
  const looks=await p.evaluate(()=>PL.DIRS.map((d,i)=>({i,id:d.id,name:d.name})));const answers={};
  const ONLY=(process.env.ONLY||'').split(',').filter(Boolean);
  for(const L of looks){if(ONLY.length&&!ONLY.includes(L.id))continue;const q=process.env.FORCE?JSON.parse(fs.readFileSync(process.env.FORCE,'utf8')):quizFor(L.i+(process.env.SEED?+process.env.SEED:0))/* FORCE: a JSON file {rows,pairs} for a targeted quiz */,dir=path.join(OUT,L.id);fs.mkdirSync(dir,{recursive:true});
    const img=await p.evaluate((L,q,PINS)=>{const {SETS,DIRS,U,render,laneCell,$}=PL,d=DIRS[L.i],S4=4,out={};
      const up=(cv)=>{const c=document.createElement('canvas');c.width=cv.width*S4;c.height=cv.height*S4;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(cv,0,0,c.width,c.height);return c;};
      // the rack on the lane, split as the look prefers (left/right if it says so in its name or pitch, otherwise top/bottom)
      SETS.racks.push({id:'quiz',name:'Quiz',rows:q.rows});U.i=L.i;U.view='lane';U.rack='quiz';U.split=/left\/right|left and right/i.test(d.pitch)?'lr':'tb';render();
      out.rack=up($('lanecv')).toDataURL();out.split=U.split;SETS.racks.pop();
      // the key: all pins, numbered rows of 10, names under each
      const cell=(kind,split)=>{const cv=document.createElement('canvas');cv.width=27;cv.height=44;const x=cv.getContext('2d');x.fillStyle='#d39c4e';x.fillRect(0,0,27,44);
        const o={k:.33,split,size:'lane',v:1};try{x.save();d.draw(x,13,41,kind,o);x.restore();if(d.worth){x.save();d.worth(x,13,41,1,o);x.restore();}}catch(e){x.restore();x.fillStyle='#f00';x.fillRect(0,0,4,4);}return cv;};
      const cols=10,cw=27*3,chh=44*3+22,key=document.createElement('canvas');key.width=cols*cw;key.height=Math.ceil(PINS.length/cols)*chh;const kq=key.getContext('2d');kq.fillStyle='#2a1810';kq.fillRect(0,0,key.width,key.height);
      PINS.forEach((pn,n)=>{const cv=cell(pn.id,'tb'),x=(n%cols)*cw,y=Math.floor(n/cols)*chh;kq.imageSmoothingEnabled=false;kq.drawImage(cv,x,y,27*3,44*3);
        kq.fillStyle='#f3e2b8';kq.font='11px sans-serif';kq.textAlign='center';kq.fillText(pn.name.replace(/ pin$/,''),x+cw/2,y+44*3+14,cw-2);});
      out.key=key.toDataURL();
      // the pairs sheet: 1 and 2 split top/bottom, 3 and 4 left/right
      const ps=document.createElement('canvas'),pw=27*4+20;ps.width=4*pw;ps.height=44*4+24;const pq=ps.getContext('2d');pq.fillStyle='#2a1810';pq.fillRect(0,0,ps.width,ps.height);
      q.pairs.forEach((k,n)=>{const cv=cell(k,n<2?'tb':'lr');pq.imageSmoothingEnabled=false;pq.drawImage(cv,n*pw+10,0,27*4,44*4);pq.fillStyle='#f3e2b8';pq.font='bold 14px sans-serif';pq.textAlign='center';pq.fillText(String(n+1),n*pw+pw/2,44*4+18);});
      out.pairs=ps.toDataURL();return out;},L,q,PINS);
    for(const k of ['rack','key','pairs'])fs.writeFileSync(path.join(dir,k+'.png'),Buffer.from(img[k].split(',')[1],'base64'));
    const nm=k=>k.split('+').map(id=>PINS.find(x=>x.id===id).name.replace(/ pin$/,'')).join(' + ');
    answers[L.id]={name:L.name,split:img.split,rack:q.rows.flat().map(([k])=>nm(k)),pairs:q.pairs.map(nm)};}
  fs.writeFileSync(path.join(OUT,'answers.json'),JSON.stringify(answers,null,1));await b.close();console.log('wrote',Object.keys(answers).length,'quizzes to',OUT);})();
