// Moves a settled lab into labs/archive/ and leaves a short page at its old address that opens it there (or opens TO), so every old link still works
// (Josh's cleanup picks, 20 December: "Archive settled labs, keep their URLs"). The lab sits one folder deeper, so its own links that climb out of it
// get one more ../ (../../assets/ becomes ../../../assets/, ../ the labs page becomes ../../, a sibling lab that stays becomes ../../name/; a sibling that is
// also archived, or archived in the same call, stays ../name/).
// usage: node tools/archive-lab.js name [name ...] [--to path-from-the-old-folder]   e.g. --to ../first-run-guide/ sends the old address to the game instead
// It uses git mv, so history follows the file. It prints every file it changed. Run it from the repo root.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const args=process.argv.slice(2),ti=args.indexOf('--to');const TO=ti>=0?args[ti+1]:null;const names=args.filter((a,i)=>a!=='--to'&&(ti<0||i!==ti+1));
if(!names.length){console.log('usage: node tools/archive-lab.js name [name ...] [--to path]');process.exit(1);}
const LABS=path.join(__dirname,'..','labs'),ARC=path.join(LABS,'archive');fs.mkdirSync(ARC,{recursive:true});
const archived=new Set([...fs.readdirSync(ARC).filter(n=>fs.statSync(path.join(ARC,n)).isDirectory()),...names]);
const stub=(to,title)=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${title}</title>
<script>location.replace(${JSON.stringify(to)}+location.search+location.hash);</script>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#1d100a;color:#f3e2b8;font:18px system-ui}a{color:#f3e2b8}</style>
</head><body><a href="${to}">${title}</a></body></html>
`;
const walk=d=>fs.readdirSync(d).flatMap(n=>{const p=path.join(d,n);return fs.statSync(p).isDirectory()?walk(p):[p];});
for(const name of names){const from=path.join(LABS,name),to=path.join(ARC,name);
  if(!fs.existsSync(from)){console.log('no lab',name);process.exit(1);}if(fs.existsSync(to)){console.log('already archived',name);process.exit(1);}
  execFileSync('git',['mv',from,to]);
  for(const f of walk(to).filter(f=>/\.(html|js|css|json|webmanifest)$/.test(f))){
    const depth=path.relative(to,path.dirname(f)).split(path.sep).filter(Boolean).length;   // a file in a subfolder climbs more ../ to leave the lab
    const up='../'.repeat(depth);let s=fs.readFileSync(f,'utf8'),n=0;
    // every link that leaves the lab: ../ repeated (depth+1) times or more is the labs page or above; exactly (depth+1) then a name is a sibling lab
    s=s.replace(new RegExp(`(["'(\`=])(${up.replace(/\./g,'\\.')}\\.\\./)((?:\\.\\./)*)([A-Za-z0-9_-]*)`,'g'),(m,q,a,more,seg)=>{
      if(!more&&seg&&archived.has(seg))return m;   // a sibling that is archived too: still next door
      n++;return q+a+'../'+more+seg;});
    if(n){fs.writeFileSync(f,s);console.log(`  ${path.relative(path.join(LABS,'..'),f)}: ${n} links one folder up`);}}
  fs.mkdirSync(from,{recursive:true});fs.writeFileSync(path.join(from,'index.html'),stub(TO||`../archive/${name}/`,'Temperance Lanes'));
  console.log(`archived ${name} -> labs/archive/${name}/  (old address opens ${TO||`../archive/${name}/`})`);}
