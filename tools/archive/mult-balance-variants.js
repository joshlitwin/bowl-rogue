var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Mult balance (5 December): builds copies of the game, one per Mult rule, for the bots. The game itself is never changed.
// Josh, 5 December 19:38: "we could run a few balance tests with a high volume of play testers and see what holds up. Just trying to deal with runaway mult."
// Each copy has the Mult stop line in scoreAdv replaced by MB_combine(), which rebuilds Mult from the ball's notes ("<piece> +N Mult"), split into
//   S: strikes and strike gear (Strike, Harvest bell, Lane bell, Strike night, First ball, Strike chain, Close strike), C: Crown,
//   G: gear under the stop (Row sweep, Gap pair, Called shot, Held ball, Seven-ten, Down the board, Picket fence), P: every pin and power (Spark, Pennant, Trophy...).
// and applies the variant's rule. Late harvest, Flat rate, Low ceiling and Pin quota still come after, as in the game.
// usage: node tools/mult-balance-variants.js <game.html> <outdir>   writes <outdir>/<variant>/labs/advancing-ten-pin/index.html and copies of the bots in tools/
const fs=require('fs'),path=require('path');
const SRC=process.argv[2],OUT=process.argv[3];if(!SRC||!OUT){console.log('usage: node tools/mult-balance-variants.js <game.html> <outdir>');process.exit(1);}
const html=fs.readFileSync(SRC,'utf8');
const STOP="up+=o.m;if(up){m=Math.max(m,Math.min(top,m+up));if(m<m0+up)notes.push('Cap: Mult '+top);}";
const PEN="run?Math.floor(run.game/3):0";
if(html.split(STOP).length!==2)throw new Error('stop line not found once');
if(html.split(PEN).length!==2)throw new Error('Pennant growth not found once');
// rule per variant: raw = 1+S+C+G+P (no stop)
const VARIANTS={
  base:      "r=Math.max(m0,Math.min(top,m0+up));if(up&&r<m0+up)notes.push('Cap: Mult '+top);",   // today: pieces stop at 6 (10 with Open roof), strikes go past
  nostop:    "r=raw;",                                                                       // round 5: every +Mult adds
  halves:    "r=1+q.S+q.G+.5*(q.P+q.C);",                                                    // pins and powers +1/2 a step; strikes and gear +1
  start12:   "r=raw+.2;",                                                                    // Josh's literal idea: Mult starts at 1.2
  soft4:     "r=raw<=4?raw:4+(raw-4)/2;",                                                    // past Mult 4, each +Mult counts half
  soft6:     "r=raw<=6?raw:6+(raw-6)/2;",                                                    // past Mult 6, each +Mult counts half
  expo:      "r=1+4*(1-Math.exp(-(raw-1)/4));",                                              // the brief's curve, for comparison (not explainable)
  pen3:      "r=raw;", // no stop, Pennant's growth stops at +3 (see PENCAP)
  pen2:      "r=raw;",
  pieces3:   "r=1+q.S+q.C+q.G+Math.min(3,q.P);",                                             // no stop on strikes; pins and powers add at most +3 a ball together
  pieces4:   "r=1+q.S+q.C+q.G+Math.min(4,q.P);",
  stop8:     "r=Math.max(m0,Math.min(8,m0+up));",                                           // the stop kept but raised to 8, for comparison
};
const PENCAP={pen3:3,pen2:2};
const COMBINE=v=>`var MBV='${v}',MB_ERR=0,MB_LAST=null;
var MB_S=new Set(['Strike','Harvest bell','Lane bell','Strike night','First ball','Strike chain','Close strike']),MB_G=new Set(['Row sweep','Called shot','Held ball','Seven-ten','Gap pair','Down the board','Picket fence']);
function MB_parts(notes){const q={S:0,C:0,G:0,P:0,src:{}};for(const n of notes){const mm=/^(.*) \\+(\\d+) Mult$/.exec(n);if(!mm)continue;const k=mm[1],a=+mm[2];q.src[k]=(q.src[k]||0)+a;if(k==='Crown')q.C+=a;else if(MB_S.has(k))q.S+=a;else if(MB_G.has(k))q.G+=a;else q.P+=a;}return q;}
function MB_combine(m0,up,top,notes){const q=MB_parts(notes);if(Math.abs(1+q.S+q.C-m0)>1e-9||Math.abs(q.G+q.P-up)>1e-9)MB_ERR++;const raw=m0+up;let r;${VARIANTS[v]}MB_LAST={S:q.S,C:q.C,G:q.G,P:q.P,src:q.src,raw,m:r};return r;}
function MB_pen(n){return ${PENCAP[v]!==undefined?`Math.min(${PENCAP[v]},n)`:'n'};}
`;
for(const v of Object.keys(VARIANTS)){
  let h=html.replace(STOP,"up+=o.m;m=MB_combine(m0,up,top,notes);").replace(PEN,'run?MB_pen(Math.floor(run.game/3)):0');
  h=h.replace('function scoreAdv(fell,left,gear,ctx){',COMBINE(v)+'function scoreAdv(fell,left,gear,ctx){');
  const d=path.join(OUT,v,'labs/advancing-ten-pin');fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,'index.html'),h);
  const td=path.join(OUT,v,'tools');fs.mkdirSync(td,{recursive:true});
  for(const b of ['advancing-run-bot.js','power-value-bot.js','twice-mult-bot.js','mult-balance-bot.js']){const p=path.join(__dirname,b);if(fs.existsSync(p))fs.copyFileSync(p,path.join(td,b));}
}
console.log('variants:',Object.keys(VARIANTS).join(' '),'->',OUT);
