var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/pin-looks/index.html, one self-contained page: tools/pin-looks/page.html with pins.json, sets.json, lane-bg.json and
// every direction in tools/pin-looks/dirs/*.js inlined (today.js first, then alphabetical). Each direction file goes in its own
// <script>, so one that fails to parse or throws while loading only loses itself; the page lists it under "Could not load" in the Log.
// Files starting with '_' are test directions: skipped unless --test.
// usage: node tools/pin-looks/build.js [--test] [--out path]     (re-run after any change to a direction, pins.json or sets.json)
const fs=require('fs'),path=require('path');
const here=__dirname,root=path.join(here,'..','..');
const args=process.argv.slice(2),test=args.includes('--test'),oi=args.indexOf('--out');
const out=oi>=0?path.resolve(args[oi+1]):path.join(root,'labs/archive/pin-looks/index.html');
const read=f=>fs.readFileSync(path.join(here,f),'utf8');
const json=f=>JSON.stringify(JSON.parse(read(f)));
const safe=s=>s.replace(/<\/(script)/gi,'<\\/$1').replace(/<!--/g,'<\\!--');   // nothing inside a <script> may close it
const files=fs.readdirSync(path.join(here,'dirs')).filter(f=>f.endsWith('.js')&&(test||!f.startsWith('_')))
  .sort((a,b)=>(a==='today.js'?-1:b==='today.js'?1:a.localeCompare(b)));
if(!files.includes('today.js'))console.log('note: dirs/today.js is missing: run node tools/pin-looks/today.js first');
let page=read('page.html');
const put=(mark,val)=>{if(!page.includes(mark))throw new Error('page.html has no '+mark);page=page.split(mark).join(val);};
put('/*PINS*/',safe(json('pins.json')));
put('/*SETS*/',safe(json('sets.json')));
put('/*LANEBG*/',safe(json('lane-bg.json')));
put('<!--DIRS-->',files.map(f=>`<script>window.PL_FILE=${JSON.stringify(f)};</script>\n<script>\n${safe(read('dirs/'+f))}\n</script>`).join('\n'));
fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,page);
console.log(`wrote ${path.relative(root,out)} (${(page.length/1024).toFixed(0)} KB): ${files.join(', ')}`);
