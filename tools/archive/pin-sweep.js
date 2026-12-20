// 16 December, 21:58 (Josh: "re-audit that all of the pins work properly"): every pin the shop can sell, three on the rack, played through the game's own
// ball (resolve and the step) for 40 balls of made-up knockdowns, against the same balls with a plain rack (same seed, the same pins down by spot).
// A pin whose games come out exactly like the plain rack's did nothing: it is listed for a closer look (some only act between games, after a boss or on a
// strike, which the list says). Also catches page errors per pin.
// usage: node tools/pin-sweep.js
const {open,wait}=require('./grown-dec12-test.js');
const SWEEP=`window.__sweep=(t,seed)=>{BOSS=null;run.cond=null;run.target=9e9;run.game=4;run.rs=seed;
  const it=()=>t==='plain'?newItem('plain'):Object.assign(newItem(t),{lv:1});run.rack=[it(),newItem('plain'),it(),newItem('plain'),it(),newItem('plain'),newItem('plain'),newItem('plain'),newItem('plain'),newItem('plain')];
  startGame();run.target=9e9;BOSS=null;run.cond=null;run.rs=seed;let h=seed>>>0;const R=()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296;};
  const out=[];let err=null;
  for(let b=0;b<40;b++){try{g.frame=b%8;g.frames.forEach(f=>{f.balls=[];f.marks=[];delete f.burn;});
    const up=g.pins.filter(p=>!p.down&&!p.broke&&!p.gone);const kind=b%9===4?'strike':b%11===6?'gutter':'hit';
    for(const p of up){const r=((p.c+7)*31+(p.k+3)*17+b*101)%97/97;p.down=kind==='strike'?true:kind==='gutter'?false:r<.4;}
    g.toastT=0;g.toast=null;g.sim={ball:{gutter:kind==='gutter'},done:true};g.mode='settle';const t0=total();resolve();const sc=total()-t0;if(g.step)stepAnim(3);
    if(g.mode==='over'){startGame();run.target=9e9;BOSS=null;}g.mode='aim';
    out.push(sc+':'+g.pins.filter(p=>!p.broke).map(p=>p.c+','+p.k+'='+p.v).sort().join(' '));}catch(x){err=String(x&&x.stack||x).split('\\n').slice(0,2).join(' | ');break;}}
  return {out,err};};`;
(async()=>{
  const e=open('?guide=off&newpins=1&tips=off');await wait(300);e(SWEEP);
  const kinds=JSON.parse(e(`JSON.stringify(Object.keys(PINS).filter(k=>pinSold(k)&&labOn('pin',k)))`));
  const res={};const base={};for(const s of [11,22,33])base[s]=JSON.parse(e(`JSON.stringify(__sweep('plain',${s}))`));
  const same=[],errs=[],acted=[];
  for(const k of kinds){let diff=0,er=null;for(const s of [11,22,33]){const r=JSON.parse(e(`JSON.stringify(__sweep('${k}',${s}))`));if(r.err){er=r.err;break;}for(let i=0;i<40;i++)if(r.out[i]!==base[s].out[i]){diff++;break;}}
    if(er)errs.push(k+': '+er);else if(!diff)same.push(k);else acted.push(k);}
  console.log('pins swept: '+kinds.length);console.log('acted (games differ from a plain rack): '+acted.join(' '));
  console.log('NO DIFFERENCE: '+(same.join(' ')||'none'));console.log('ERRORS: '+(errs.join('\n  ')||'none'));process.exit(0);})();
