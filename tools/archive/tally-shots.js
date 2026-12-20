var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The score card, Two counters then the slam (8 December, from labs/archive/score-pop/; was Tally on the lane, 6 December): stages three balls through
// tallyHtml/tallyPlan the way resolve() does (the score bar holding what the pins gave it) and screenshots each mid-count and at rest.
//   plain  a plain frame: 7 points, no +Mult (7 x 1)
//   big    a big strike: the pins' 15 points and Rent +5 over the Target pin, then Strike, First frame, Spark, Huddle, Target (20 x 8 = 160)
//   cost   a frame with a crossing cost: 9 points, Spark +1 Mult (9 x 2 = 18), -6 for pins past the line
// usage: node tools/tally-shots.js 390 700 [cases] -> /tmp/tally-<case>-<W>-<n>-<label>.png and /tmp/tally-<W>x<H>.png (all frames in one sheet)
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const fs=require('fs'),path=require('path');
const FONTS='/tmp/gamefonts/node_modules/@fontsource';const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');
const [W,H]=[+process.argv[2]||390,+process.argv[3]||700],CASES=(process.argv[4]||'plain,big,cost').split(',');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({headless:'new',args:['--no-sandbox']});const out={};let fails=0;
 for(const cs of CASES){const p=await b.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2});await p.setRequestInterception(true);
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  await p.evaluateOnNewDocument(()=>{Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false});try{localStorage.clear();localStorage.setItem('advten-tips',JSON.stringify({off:true,seen:{}}));localStorage.setItem('advten-coach',JSON.stringify({over:true}));}catch(e){}});
  await p.goto('file://'+path.join(__dirname,'../labs/advancing-ten-pin/index.html')+'?new=1&len=4&coach=off',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await sleep(800);
  const st=await p.evaluate(cs=>{for(const id of ['lenSheet','intro','cover'])if($(id)&&!$(id).hidden)$(id).hidden=true;
    run.rack.forEach(it=>{it.pw=[];});run.rack[0].pw=['spark'];run.rack[1]=Object.assign(newItem('huddle'),{pw:[]});run.rack[2]=Object.assign(newItem('target'),{pw:['rent']});
    startGame();g.toast=null;g.frames[0].balls=[24];g.frames[0].marks=['6'];g.frame=1;board();g.mode='aim';
    const up=g.pins.filter(p=>!p.down);let fell,r,cost=0;
    if(cs==='plain'){fell=up.slice(3,9);const pts=fell.reduce((a,q)=>a+q.v,0);r={strike:false,pts,m:1,score:pts,notes:[]};}
    else if(cs==='big'){fell=up.slice(0,10);const pts=fell.reduce((a,q)=>a+q.v,0)+5;r={strike:true,pts,m:8,score:pts*8,notes:['Rent +5','Strike +1 Mult','First frame +2 Mult','Spark +1 Mult','Huddle +1 Mult','Target +2 Mult']};}
    else{fell=up.slice(0,5);const pts=fell.reduce((a,q)=>a+q.v,0);r={strike:false,pts,m:2,score:pts*2,notes:['Spark +1 Mult']};cost=6;}
    fell.forEach(q=>q.down=true);
    const hold=total()+fell.reduce((a,q)=>a+q.v,0);const fr=g.frames[g.frame];fr.balls.push(r.score-cost);fr.marks.push(r.strike?'X':String(fell.length));
    const o={strike:r.strike,score:r.score,pts:r.pts,m:r.m,notes:r.notes,cost,swept:0};g.toast='x';toastEl.className='toast';$('toast').innerHTML=tallyHtml(o);g.tally=tallyPlan(r,fell,hold);
    g.toastT=(cost?2.2:1.5)+g.tally.end;g.toastHold=true;board();
    return{pts:r.pts,m:r.m,score:r.score,cost,hold,total:total(),ps:g.tally.ps.length,steps:g.tally.steps.map(s=>s.m),slam:+g.tally.slam.toFixed(2),land:+g.tally.land.toFixed(2),bar:+g.tally.bar.toFixed(2)};},cs);
  // shots by the tally's own clock: early points, mid Mult, the slam, the total landing, the bar counting, at rest
  const T=[['points',.2],['mult',Math.max(.5,st.slam-.5)],['slam',st.slam+.08],['landed',st.land+.12],['bar',st.bar+.15],['rest',st.bar+1.2]];
  const shots=[];
  for(const [lb,t] of T){for(let i=0;i<400;i++){const now=await p.evaluate(()=>g.tally?g.tally.t:99);if(now>=t)break;await sleep(10);}
    const fn=`/tmp/tally-${cs}-${W}-${shots.length}-${lb}.png`;await p.screenshot({path:fn});
    const m=await p.evaluate(()=>{const e=$('toast'),r=e.getBoundingClientRect(),b=e.querySelector('b.duo'),row=b&&b.querySelector('.row').getBoundingClientRect(),ts=b&&(()=>{const g0=document.createRange();g0.selectNodeContents(b.querySelector('.ts'));return g0.getBoundingClientRect();})(),tm=b&&b.querySelector('.tm').getBoundingClientRect();
      return{t:+(g.tally?g.tally.t:0).toFixed(2),w:Math.round(r.width),l:Math.round(r.left),pts:b&&b.querySelector('.tp').textContent,mult:b&&b.querySelector('.tm').textContent,done:!!b&&b.classList.contains('done'),bar:$('tot').textContent,
        inside:!b||(ts.left>=r.left&&ts.right<=r.right&&row.left>=r.left&&row.right<=r.right),overMult:!!b&&!b.classList.contains('done')&&getComputedStyle(b.querySelector('.ts')).opacity!=='0'&&ts.left<tm.right&&ts.right>tm.left,
        txt:e.textContent.replace(/\s+/g,' ').slice(0,90)};});
    shots.push(Object.assign({lb,fn},m));}
  const ws=new Set(shots.map(s=>s.w+':'+s.l));
  const ok=(nm,c,info)=>{if(!c)fails++;console.log(`${c?'ok  ':'FAIL'} ${W}x${H} ${cs}: ${nm}`+(c?'':' '+JSON.stringify(info)));};
  ok('the card never changes width or moves',ws.size===1,[...ws]);
  ok('the total\'s digits and the boxes stay inside the card',shots.every(s=>s.inside),shots.map(s=>s.inside));
  ok('the total never sits on the Mult digit',!shots.some(s=>s.overMult));
  ok('the score bar holds until the total lands, then shows the new total',+shots[0].bar===st.hold&&+shots[2].bar===st.hold&&+shots[shots.length-1].bar===st.total,[st.hold,st.total,shots.map(s=>s.bar)]);
  ok('at rest: the boxes are gone and the total shows',shots[shots.length-1].done&&shots[shots.length-1].pts===String(st.pts)&&shots[shots.length-1].mult===String(st.m),shots[shots.length-1]);
  ok('no page errors',!errs.length,errs);
  out[cs]={st,shots:shots.map(s=>({lb:s.lb,t:s.t,pts:s.pts,mult:s.mult,done:s.done,bar:s.bar,w:s.w,txt:s.txt}))};
  await p.close();}
 await b.close();console.log(JSON.stringify(out,null,0));
 // one sheet: a row per case, the card's part of the screen (the stage) cropped
 try{const {execFileSync}=require('child_process');execFileSync('python3',['-c',`
import sys,glob
from PIL import Image
W,H=${W},${H};cases=${JSON.stringify(CASES)}
rows=[]
for c in cases:
  fs=sorted(glob.glob('/tmp/tally-%s-%d-*.png'%(c,W)),key=lambda f:int(f.split('-')[-2]))
  ims=[Image.open(f) for f in fs]
  rows.append(ims)
cw=ims[0].width;ch=ims[0].height
sheet=Image.new('RGB',(cw*len(rows[0])//2,ch*len(rows)//2),'white')
for j,r in enumerate(rows):
  for i,im in enumerate(r): sheet.paste(im.resize((cw//2,ch//2)),(i*cw//2,j*ch//2))
sheet.save('/tmp/tally-%dx%d.png'%(W,H))
`]);console.log('sheet: /tmp/tally-'+W+'x'+H+'.png');}catch(e){console.log('no sheet: '+e.message);}
 process.exit(fails?1:0);})();
