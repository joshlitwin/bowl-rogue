#!/usr/bin/env node
// Builds a PixelLab picks lab (labs/pixellab-<set>/index.html) from assets/pixellab/<set>/set.json.
// usage: node tools/pixellab-picks-build.js <set>     e.g. node tools/pixellab-picks-build.js style-test
//
// set.json: {title, key, intro, layout?:'wide', takes:[{t,label}], question?:{q,options:[...]},
//   items:[{k,name,text,today?:{file,n,shop?,big?,label?},takes:{<t>:{file,prompt,colours,n?,shop?}}}]}
// big?: today's px size in the big view (default n*3). shop?: the px size the game shows it at in the shop (default: today 52, new n*2).
// Files are paths relative to the repo root; every picture is inlined as a data: URL so the page stands alone.
// Each picture is shown big (3 screen px per art px; today's art the same size) and at shop size
// (the shop cabinet's 66 px spot: today's art as the game draws it, 52 px; a new 32 px frame at 2x, 64 px).
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const set = process.argv[2];
if (!set) { console.error('usage: node tools/pixellab-picks-build.js <set>'); process.exit(1); }
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/pixellab', set, 'set.json'), 'utf8'));
const uri = f => 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, f)).toString('base64');
const FULL = S.layout === 'full', WIDE = S.layout === 'wide' || S.layout === 'single' || FULL, SINGLE = S.layout === 'single' || FULL;
let ITEMS = S.items.map(it => ({
  k: it.k, name: it.name, text: it.text,
  today: it.today ? { src: uri(it.today.file), src360: it.today.file360 ? uri(it.today.file360) : null, n: it.today.n, shop: it.today.shop, big: it.today.big, label: it.today.label } : null,
  takes: S.takes.filter(t => it.takes[t.t]).map(t => ({ t: t.t, src: uri(it.takes[t.t].file), src360: it.takes[t.t].file360 ? uri(it.takes[t.t].file360) : null, n: it.takes[t.t].n || 32, shop: it.takes[t.t].shop, prompt: it.takes[t.t].prompt, colours: it.takes[t.t].colours })),
}));
// layout "wide" (backdrops, scenes): one card per take, today's picture above the new one, each as wide as the card;
// layout "single" (a tall picture, the prize machine): one card per take, one picture with a Today / New switch;
// layout "full" (a whole screen, the cover): as single, but the picture fills the phone behind the controls, from file360 on
// short screens; Look hides the controls until the next tap
if (WIDE) ITEMS = ITEMS.flatMap(g => g.takes.map(t => ({ ...g, text: (S.items.find(i => i.k === g.k).takes[t.t].note) || g.text, takes: [t] })));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(S.title)} · Temperance Lanes</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fugaz+One&family=Jost:wght@400;500&display=swap" rel="stylesheet">
<style>
/* ${esc(S.title)}: built by tools/pixellab-picks-build.js from assets/pixellab/${set}/set.json; edit those, not this file.
   Each new picture beside today's art, big and at shop size; Yes, No or Redo on each; Results has the log to copy.
   Picks are kept in this browser (${S.key} key). */
:root{--ink:#1d100a;--panel:#3a2016;--line:#5a3420;--chalk:#f3e2b8;--dim:#c9a878;--accent:#d86a28;--yes:#6fbf73;--redo:#e0b84a;--no:#c75a4a;--deck:#7a4a2c;color-scheme:dark}
*{box-sizing:border-box;margin:0}
[hidden]{display:none!important}
html,body{height:100%;overflow:hidden;background:var(--ink);color:var(--chalk);font:400 15px/1.35 "Jost",sans-serif;-webkit-tap-highlight-color:transparent}
#app{height:100%;max-width:440px;margin:0 auto;display:flex;flex-direction:column;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px calc(10px + env(safe-area-inset-bottom))}
header{flex:none;display:flex;align-items:baseline;gap:8px}
h1{font:400 18px/1 "Fugaz One",sans-serif}
#count{margin-left:auto;color:var(--dim);font-size:13px}
#bar{flex:none;height:4px;background:var(--panel);border-radius:2px;overflow:hidden}#bar i{display:block;height:100%;background:var(--accent);width:0}
.card{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;background:var(--panel);border:2px solid var(--line);border-radius:10px;padding:10px;overflow:hidden}
.name{font:400 21px/1.1 "Fugaz One",sans-serif}
.rule{color:var(--dim);font-size:13px;line-height:1.3}
.cols{flex:none;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:6px}
.col{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:0}
.col h4{font:500 12px/1.15 "Jost",sans-serif;color:var(--dim);text-align:center;min-height:28px;display:flex;align-items:flex-end}
.big{width:100%;max-width:104px;aspect-ratio:1;display:grid;place-items:center;background:var(--deck);border-radius:6px;overflow:hidden}
img{image-rendering:pixelated;display:block}
.shop{width:66px;height:66px;display:grid;place-items:center;background:var(--deck);border-radius:5px}
.cap{font-size:11px;color:var(--dim)}
.none{font-size:12px;color:var(--dim);text-align:center;padding:4px}
.picks{flex:none;display:flex;flex-direction:column;gap:6px;margin-top:auto}
.pk{display:flex;gap:6px;align-items:center}
.pk .lbl{flex:none;width:82px;font-size:12px;line-height:1.15;color:var(--dim)}
button{flex:1;font:500 15px/1 "Jost",sans-serif;border:0;border-radius:8px;padding:11px 0;color:var(--ink);background:var(--chalk)}
button.y{background:var(--yes)}button.r{background:var(--redo)}button.n{background:var(--no);color:#fff}
.pk button,.q button{opacity:.55}.pk button.on,.q button.on{opacity:1;outline:3px solid #fff;outline-offset:-3px}
.nav{flex:none;display:flex;gap:8px}
button.ghost{background:transparent;color:var(--dim);border:2px solid var(--line)}
#sum{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}
.q{flex:none;background:var(--panel);border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:6px}
.q p{font-size:13px}.q div{display:flex;gap:6px}.q button{font-size:13px;padding:9px 4px}
#list{flex:1;min-height:0;background:var(--panel);border-radius:8px;padding:8px 10px;overflow:hidden;display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;align-content:start;font-size:12px;line-height:1.2}
#list b{font-weight:500}
#list .y{color:var(--yes)}#list .r{color:var(--redo)}#list .n{color:var(--no)}#list .u{color:var(--dim)}
#list .p{grid-column:1/-1;display:flex;gap:6px;justify-content:center;align-items:center}
#list .p button{flex:none;font-size:13px;padding:5px 12px}
.rows{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px}
.row{flex:1 1 0;min-height:0;display:flex;flex-direction:column;gap:3px}
.row h4{flex:none;font:500 12px/1.15 "Jost",sans-serif;color:var(--dim)}
.row img{flex:1;min-height:0;width:100%;object-fit:contain;object-position:left top}
.row.one img{object-position:center top}
body.full #app{gap:6px}body.full header,body.full #bar{background:rgba(29,16,10,.86)}body.full header{padding:6px 8px;border-radius:8px}
body.full .card{flex:none;background:rgba(58,32,22,.9)}body.full .rows{flex:none}body.full .picks{margin-top:0}
body.full .row{flex:none}body.full .row.one img{display:none}body.full{background-position:center top;background-size:cover;background-repeat:no-repeat}
body.full .nav{background:rgba(29,16,10,.86);border-radius:8px}body.full #sum .nav{background:none}
body.peek #app>*{visibility:hidden}
.tg{flex:none;display:flex;gap:6px}.tg button{flex:1;font-size:13px;padding:7px 0;opacity:.55}.tg button.on{opacity:1;outline:3px solid #fff;outline-offset:-3px}
@media (max-height:640px){.col h4{min-height:26px}.name{font-size:19px}.rule{font-size:12px}button{padding:9px 0}.card{gap:6px;padding:8px}}
</style></head><body>
<div id="app">
  <header><h1>${esc(S.title)}</h1><span id="count"></span></header>
  <div id="bar"><i></i></div>
  <div class="card" id="card">
    <span class="name" id="name"></span>
    <p class="rule" id="rule"></p>
    <div class="cols" id="cols"></div>
    <div class="picks" id="picks"></div>
  </div>
  <div class="nav" id="nav"><button class="ghost" id="back">Back</button>${FULL ? '<button class="ghost" id="look">Look</button>' : ''}<button class="ghost" id="next">Next</button><button class="ghost" id="res">Results</button></div>
  <div id="sum" hidden>
    <div class="q" id="q" hidden></div>
    <div id="list"></div>
    <div class="nav"><button class="ghost" id="again">Back to pictures</button><button class="y" id="copy">Copy results</button></div>
  </div>
</div>
<script>
const ITEMS=${JSON.stringify(ITEMS)};
const TAKES=${JSON.stringify(S.takes)};
const QUESTION=${JSON.stringify(S.question || null)};
const WIDE=${WIDE},SINGLE=${SINGLE},FULL=${FULL};if(FULL)document.body.classList.add('full');
const INTRO=${JSON.stringify(S.intro)};
const KEY=${JSON.stringify(S.key)};
const VALS=[['Yes','y'],['No','n'],['Redo','r']];
let P={};try{P=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){}};
let at=0;try{at=Math.min(ITEMS.length-1,Math.max(0,+localStorage.getItem(KEY+'-at')||0));}catch(e){}
const $=id=>document.getElementById(id);
const label=t=>TAKES.find(x=>x.t===t).label;
const img=(src,w)=>'<img src="'+src+'" style="width:'+w+'px;height:'+w+'px" alt="">';
const small=()=>innerHeight<640;
// big: 3 screen px per art px (today's 13 px art at 6, its 26 px art at 3); shop: today's art at 52 px as the cabinet draws it, a 32 px frame at 2x
function col(title,src,n,isToday,sh,bg){const big=bg||(n===13?78:n*3);const shop=sh||(isToday?52:n*2);
  return '<div class="col"><h4>'+title+'</h4><div class="big">'+img(src,big)+'</div><div class="shop">'+img(src,shop)+'</div><span class="cap">shop size</span></div>';}
function show(){const g=ITEMS[at];
  $('count').textContent=(at+1)+' / '+ITEMS.length;$('bar').firstElementChild.style.width=((at+1)/ITEMS.length*100)+'%';
  $('name').textContent=g.name;$('rule').textContent=g.text;
  const cols=(g.today?col(g.today.label||'Today',g.today.src,g.today.n,true,g.today.shop,g.today.big):'<div class="col"><h4>Today</h4><div class="big"><span class="none">none yet</span></div></div>')+g.takes.map(t=>col(label(t.t),t.src,t.n,false,t.shop)).join('');
  if(SINGLE){const t=g.takes[0],s0=SHOWNEW?1:0;$('cols').className='rows';
    $('cols').innerHTML='<div class="row one"><div class="tg"><button class="'+(s0?'':'on')+'" data-s="0">'+(g.today&&g.today.label||'Today')+'</button><button class="'+(s0?'on':'')+'" data-s="1">'+label(t.t)+'</button></div><img src="'+(s0?t.src:g.today.src)+'" alt=""></div>';
    if(FULL)document.body.style.backgroundImage='url('+pick(s0?t:g.today)+')';
    $('cols').querySelectorAll('.tg button').forEach(b=>b.onclick=()=>{SHOWNEW=b.dataset.s==='1';show();});}
  else if(WIDE){const r=(h,src)=>'<div class="row"><h4>'+h+'</h4><img src="'+src+'" alt=""></div>',t=g.takes[0];$('cols').className='rows';
    $('cols').innerHTML=r(g.today?g.today.label||'Today':'Today',g.today?g.today.src:'')+r(label(t.t),t.src);}
  else{$('cols').className='cols';$('cols').style.setProperty('--n',1+g.takes.length);$('cols').innerHTML=cols;}
  $('picks').innerHTML=g.takes.map(t=>{const v=(P[g.k+'-'+t.t]||'');
    return '<div class="pk" data-t="'+t.t+'"><span class="lbl">'+label(t.t)+'</span>'+VALS.map(([w,c])=>'<button class="'+c+(v===w?' on':'')+'" data-v="'+w+'">'+w+'</button>').join('')+'</div>';}).join('');
  $('back').style.opacity=at===0?.4:1;$('next').textContent=at===ITEMS.length-1?'Done':'Next';
  try{localStorage.setItem(KEY+'-at',at);}catch(e){}}
$('picks').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=ITEMS[at].k+'-'+b.closest('.pk').dataset.t;
  P[id]=P[id]===b.dataset.v?'':b.dataset.v;save();show();});
let SHOWNEW=true;
function pick(o){return FULL&&o.src360&&innerHeight<650?o.src360:o.src;}
if(FULL){$('look').onclick=e=>{e.stopPropagation();document.body.classList.add('peek');};
  addEventListener('click',()=>{if(document.body.classList.contains('peek'))setTimeout(()=>document.body.classList.remove('peek'),0);},true);}
$('back').onclick=()=>{if(at>0){at--;SHOWNEW=true;show();}};
$('next').onclick=()=>{if(at<ITEMS.length-1){at++;SHOWNEW=true;show();}else results();};
$('res').onclick=results;
$('again').onclick=()=>{$('sum').hidden=true;$('card').hidden=$('nav').hidden=false;show();};
let page=0;const PER=()=>QUESTION?(small()?8:12):(small()?12:16);
const line=(g,t)=>P[g.k+'-'+t.t]||'not picked';
function results(){document.body.style.backgroundImage='';$('card').hidden=$('nav').hidden=true;$('sum').hidden=false;
  if(QUESTION){$('q').hidden=false;$('q').innerHTML='<p>'+QUESTION.q+'</p><div>'+QUESTION.options.map(o=>'<button class="'+(P._q===o?'on':'')+'" data-o="'+o+'">'+o+'</button>').join('')+'</div>';
    $('q').onclick=e=>{const b=e.target.closest('button');if(!b)return;P._q=P._q===b.dataset.o?'':b.dataset.o;save();results();};}
  const per=PER(),pages=Math.ceil(ITEMS.length/per);page=Math.min(page,pages-1);
  const cls=v=>v==='Yes'?'y':v==='Redo'?'r':v==='No'?'n':'u';
  $('list').innerHTML=ITEMS.slice(page*per,page*per+per).map(g=>'<div><b>'+g.name+'</b>'+g.takes.map(t=>{const l=line(g,t);return '<br><span class="'+cls(l)+'">'+(g.takes.length>1||WIDE?label(t.t)+': ':'')+l+'</span>';}).join('')+'</div>').join('')+
    (pages>1?'<div class="p"><button class="ghost" id="pp">‹</button><span>'+(page+1)+' / '+pages+'</span><button class="ghost" id="pn">›</button></div>':'');
  const pp=$('pp'),pn=$('pn');if(pp)pp.onclick=()=>{page=(page+pages-1)%pages;results();};if(pn)pn.onclick=()=>{page=(page+1)%pages;results();};}
function logText(){const L=[INTRO,''];
  if(QUESTION)L.push(QUESTION.q+' '+(P._q||'not picked'),'');
  for(const g of ITEMS)for(const t of g.takes)L.push(g.name+' · '+label(t.t)+(typeof t.colours==='number'?' ('+t.colours+' colours)':'')+': '+line(g,t));
  const all=ITEMS.flatMap(g=>g.takes.map(t=>P[g.k+'-'+t.t]));
  L.push('','Yes '+all.filter(v=>v==='Yes').length+' · No '+all.filter(v=>v==='No').length+' · Redo '+all.filter(v=>v==='Redo').length+' · not picked '+all.filter(v=>!v).length);
  return L.join('\\n');}
$('copy').onclick=async()=>{const t=logText();let ok=false;try{await navigator.clipboard.writeText(t);ok=true;}catch(e){}
  if(!ok){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{ok=document.execCommand('copy');}catch(e){}a.remove();}
  $('copy').textContent=ok?'Copied':'Copy failed';setTimeout(()=>$('copy').textContent='Copy results',1500);};
addEventListener('resize',()=>{if($('sum').hidden)show();else results();});
if(new URLSearchParams(location.search).has('results'))results();else show();
</script>
</body></html>
`;
const out = path.join(ROOT, 'labs', 'pixellab-' + set, 'index.html');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log('wrote', path.relative(ROOT, out), Math.round(html.length / 1024) + ' KB');
