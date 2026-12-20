var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Balls Audit: how each ball hits, with no policy in the way. Every sampled line is thrown once, perfectly released, at a fresh standard rack
// through the game's own physics, for each ball that changes the hit. Reports pins felled, strikes, exactly-one-pin lines and misses.
// Also prints where the rack stands (rows) so the Sweep ball's "back row" can be read off, and the sprite radius the lane view draws for each ball size.
// usage: [GEAR=livewood] node tools/balls-facts.js [every=4]   (every Nth line of the 3,465-line grid the bots sample from)
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const page=path.resolve(__dirname,'..','labs/advancing-ten-pin/index.html'),EVERY=+(process.argv[2]||4);
const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));
const dom=new JSDOM(fs.readFileSync(page,'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'});const ev=s=>dom.window.eval(s);
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}
ev(`var ALLL=[];for(let sx=74;sx<=286;sx+=16)for(let ex=90;ex<=270;ex+=10)for(let b=-90;b<=90;b+=30)ALLL.push([sx,ex,b]);
function facts(ball,every){newRun();run.game=3;run.conds={3:null};run.gear=${JSON.stringify(Object.fromEntries((process.env.GEAR||'').split(',').filter(Boolean).map(k=>[k,1])))};run.hook=ball==='house'?null:ball;run.ball=ball;applyKit();startGame();BOSS=null;
  const sr=startRange();let n=0,pins=0,x=0,one=0,two=0,miss=0,back=0,front6=0;
  for(let i=0;i<ALLL.length;i+=every){const L=ALLL[i];if(L[0]<sr[0]||L[0]>sr[1])continue;const ps=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));
    const s=newSim(ps,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);const f=ps.filter(p=>p.down),l=ps.filter(p=>!p.down);
    n++;pins+=f.length;if(!l.length)x++;if(f.length===1)one++;if(f.length===2)two++;if(!f.length)miss++;if(f.length&&l.length&&l.every(p=>p.k===0))front6++;}
  return{n,pins:pins/n,strike:x/n,one:one/n,two:two/n,miss:miss/n,sweepOnly:front6/n};}`);
console.log('rack rows at the start (k: 0 is the back row, '+ev('LK()')+' is the front row before the red line):',ev(`newRun(),JSON.stringify(g.pins.reduce((a,p)=>(a[p.k]=(a[p.k]||0)+1,a),{}))`));
console.log('lane sprite radius (canvas pixels) at the line / at the pins: '+[['house',16],['big',20],['small',13]].map(([n,rb])=>n+' '+[520,100].map(y=>{const k=212.5/(851-y);return Math.max(2,Math.min(11,Math.round(rb*k)))+' (unclamped '+Math.round(rb*k)+')';}).join(' / ')).join('; '));
console.log('gear: '+(process.env.GEAR||'none'));console.log('ball      lines  pins/line  strike%  one-pin%  two-pin%  miss%  strike-only-with-Sweep%');
for(const b of ['house','big','small','plastic','reactive','drop']){const r=JSON.parse(ev(`JSON.stringify(facts('${b}',${EVERY}))`));const pc=v=>(v*100).toFixed(1).padStart(8);
  console.log(b.padEnd(9),String(r.n).padStart(5),r.pins.toFixed(2).padStart(9),pc(r.strike),pc(r.one),pc(r.two),pc(r.miss),pc(r.sweepOnly));}
if(errs.length)console.log('errors',errs.length,errs[0]);process.exit(0);},300);
