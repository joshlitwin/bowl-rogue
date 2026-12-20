// Builds labs/shop-lookbook/index.html from lookbook.tpl.html.
//   /*DATA*/    the three research files (docs/design/shop-lookbook/research/{games,bowling,drag}.json), ids prefixed g- b- d-
//   /*ART*/     the part of tools/shop-look-r4/art-game.json the direction mocks draw (the game's own sprites, backdrops, floors)
//   /*HELPERS*/ tools/shop-look-r4/art-helpers.js (pinCanvas)
// usage (from the repo root): node labs/shop-lookbook/build.js
const fs=require('fs'),path=require('path');
const R=p=>path.join(__dirname,'../../..',p);
const tpl=fs.readFileSync(path.join(__dirname,'lookbook.tpl.html'),'utf8');
const art=JSON.parse(fs.readFileSync(R('tools/shop-look-r4/art-game.json'),'utf8'));
const helpers=fs.readFileSync(R('tools/shop-look-r4/art-helpers.js'),'utf8').trim();

// ---- the research: kept as the researchers wrote it (only the fields the page shows)
const SRC=[['games','g','Game shops'],['bowling','b','Bowling alleys'],['drag','d','Drag-to-build']];
const data=SRC.map(([file,pre,name])=>{
  const list=JSON.parse(fs.readFileSync(R(`docs/design/shop-lookbook/research/${file}.json`),'utf8'));
  return {key:file,name,entries:list.map(e=>({id:pre+'-'+e.id,title:e.title,source:e.source,sub:e.group,model:e.model,links:e.links,
    what:e.what,why:e.why_it_works,take:e.take_for_us,watch:e.watch_out||'',aspect:e.schematic.aspect,boxes:e.schematic.boxes}))};});
const ids=new Set();for(const g of data)for(const e of g.entries){if(ids.has(e.id))throw new Error('duplicate id '+e.id);ids.add(e.id);
  for(const l of e.links)if(!/^https?:\/\//.test(l.url))throw new Error('not an http(s) link in '+e.id+': '+l.url);}

// ---- the art the mocks use
const PINS=['p5','runner','huddle','burner','twin','target'],BANDS=['spark','quick','head','rent','lantern'],TOKENS=['lantern','bomb','slow','rent'];
const GEAR=['net'],BALLS=['big','small'],LOOKS=['lounge','sunset','league','rain','machine','crt','orbit'];
const pick=(o,ks)=>Object.fromEntries(ks.map(k=>{if(!(k in o))throw new Error('no art for '+k);return [k,o[k]];}));
const sub={
  pin:{40:pick(art.pin[40],PINS)},
  slot:{40:art.slot[40].map(s=>pick(s,BANDS))},
  power2:pick(art.power2,TOKENS),
  gear2:pick(art.gear2,GEAR),
  ball:Object.fromEntries(BALLS.map(k=>[k,{10:art.ball[k][10]}])),
  look:Object.fromEntries(LOOKS.map(k=>[k,art.look[k].slice(0,4)])),
  floors:art.floors,
  meta:pick(art.meta,[...PINS.map(k=>'pin:'+k),...TOKENS.map(k=>'pw:'+k),...GEAR.map(k=>'gear:'+k),...BALLS.map(k=>'ball:'+k)])};

for(const s of ['/*DATA*/','/*ART*/','/*HELPERS*/'])if(!tpl.includes(s))throw new Error('no '+s+' slot');
const out=tpl.replace('/*DATA*/',()=>JSON.stringify(data)).replace('/*ART*/',()=>JSON.stringify(sub)).replace('/*HELPERS*/',()=>helpers);
fs.writeFileSync(path.join(__dirname,'index.html'),out);
console.log('wrote index.html',fs.statSync(path.join(__dirname,'index.html')).size,'bytes,',ids.size,'entries');
