var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The Gutter pin (3 December, Josh: "a pin that scores something ... when you throw a gutter"): a gutter ball pays a share (TUNE.gutterX) of the standing pins next to it.
// Since 4 December it is the Gutter harvest: the share is the full value (TUNE.gutterX 1), and the Gutter pin itself falls and comes back at the back.
// Through the page's code under jsdom; real touch is not exercised.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');let n=0,fails=0;const errs=[];
const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e).slice(0,300)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/bowl-rogue/labs/advancing-ten-pin/'});const ev=s=>dom.window.eval(s);
setTimeout(()=>{
  ev(`var P=(c,k,v,t,lv)=>mkPin(c,k,v,{t:t||'plain',lv:lv||1,pw:[]});BOSS=null;run.cond=null;run.conds={};run.gear={};
    var sc=(F,L,ctx)=>{F.forEach(p=>p.down=true);return scoreAdv(F,L,{},Object.assign({ball:3,max:10},ctx||{}));};`);
  ok('a gutter ball: the pins next to a Gutter pin score their full value',ev("(()=>{const r=sc([],[P(0,1,2,'gutter'),P(1,1,8),P(-1,1,8),P(3,0,32)],{gutter:true});return r.score===16&&r.notes.includes('Gutter pin +16');})()"),ev("sc([],[P(0,1,2,'gutter'),P(1,1,8),P(-1,1,8),P(3,0,32)],{gutter:true})"));
  ok('no Gutter pin: a gutter ball scores nothing',ev("sc([],[P(0,1,2),P(1,1,8)],{gutter:true}).score===0"));
  ok('a ball that knocks pins down pays no gutter share',ev("!sc([P(2,0,4)],[P(0,1,2,'gutter'),P(1,1,8)],{gutter:true}).notes.some(x=>/Gutter/.test(x))"));
  ok('a ball that misses without going in the gutter pays nothing',ev("sc([],[P(0,1,2,'gutter'),P(1,1,8)],{gutter:false}).score===0"));
  ok('the share is TUNE.gutterX: at .5 it pays half',ev("(()=>{TUNE.gutterX=.5;const s=sc([],[P(0,1,2,'gutter'),P(1,1,8)],{gutter:true}).score;TUNE.gutterX=1;return s===4;})()"));
  ok('at level 3 it reaches two spaces (and the ball is ×2)',ev("sc([],[P(0,1,2,'gutter',3),P(4,1,8)],{gutter:true}).score===16&&sc([],[P(0,1,2,'gutter',1),P(4,1,8)],{gutter:true}).score===0"));
  ok('its rule says it falls and that standing pins next to it add their value, and its level texts exist',ev("/it falls/.test(PINS.gutter.text(1))&&/next to it add their value/.test(PINS.gutter.text(1))&&/2 spaces/.test(pinText('gutter',3))"));
  ok('in a game: a gutter ball fells the Gutter pin, pays its neighbours, and it comes back at the back worth 1',ev("(()=>{run.game=0;startGame();if(!$('intro').hidden)$('introGo').click();$('shop').hidden=true;BOSS=null;run.cond=null;run.gear={};run.target=1e9;const gp=P(0,2,8,'gutter'),a=P(1,2,8),far=P(-3,0,1);g.frame=1;g.pins=[gp,a,far];g.sim={ball:{gutter:true},pins:g.pins,ev:[]};g.trail=[];g.mode='settle';const t0=total();resolve();const back=g.step.pins.find(p=>p.item===gp.item);const won=total()-t0;let i=0;while(g.mode==='step'&&i++<10)stepAnim(1);return won===8&&back&&back.v===1&&back.k===0;})()"));
  ok('it is sold in the main game (a new pin, open from the first shop)',ev("pinSold('gutter')&&(!gate()||gate().pin.includes('gutter'))"));
  ok('resolve passes a gutter ball to the score',/gutter:!!\(g\.sim/.test(html));
  ok('no page errors',errs.length===0,errs);
  console.log(n+' checks, '+fails+' failed');process.exit(fails?1:0);},400);
