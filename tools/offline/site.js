// Writes the service workers for offline play (26 December; Josh: "Offline play yes"). As a script it writes sw.js at the root, for the main game and its cover; tools/release/build.js uses make() for play/sw.js.
// usage: node tools/offline/site.js          on
//        node tools/offline/site.js --check  is sw.js up to date (npm test)
//        node tools/offline/site.js --off    off for everyone: the root and the friends worker both become the one that clears what was kept and removes itself (commit and push after)
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'../..');
const make=o=>fs.readFileSync(path.join(__dirname,'site-sw.js'),'utf8').replace(/__(PRE|VERSION|PAGES|KEEP|LATER)__/g,(m,k)=>({PRE:o.pre,VERSION:o.version,PAGES:JSON.stringify(o.pages),KEEP:JSON.stringify(o.keep),LATER:JSON.stringify(o.later||[])})[k]);
const off=pre=>fs.readFileSync(path.join(__dirname,'sw-off.js'),'utf8').split('tl-offline-').join(pre);
module.exports={make,off};
if(require.main===module){const F=['fugaz-one/fugaz-one-latin-400-normal.woff2'].concat([400,500,700].map(w=>'jost/jost-latin-'+w+'-normal.woff2')).map(f=>'play/fonts/'+f),keep=F.concat(['icon.svg','icon-32.png','icon-180.png','icon-192.png','manifest.webmanifest'].map(f=>'assets/'+f),['assets/pixellab/cover/reduced/roadside.png'],fs.readdirSync(path.join(root,'labs/first-run-guide/backdrops')).sort().map(f=>'labs/first-run-guide/backdrops/'+f)).filter(f=>{if(!fs.existsSync(path.join(root,f)))throw new Error('no '+f);return true;});
  if(process.argv.includes('--off')){fs.writeFileSync(path.join(root,'sw.js'),off('tl-site-'));fs.writeFileSync(path.join(root,'play/sw.js'),off('tl-friends-'));console.log('offline play switched off in sw.js and play/sw.js; commit and push');}
  else{const h=require('crypto').createHash('sha1').update(fs.readFileSync(path.join(__dirname,'site-sw.js')));for(const f of keep)h.update(f).update(fs.readFileSync(path.join(root,f)));   // the store is named from what is in it, so a changed picture, icon or font reaches phones that kept the old one
    const out=make({pre:'tl-site-',version:h.digest('hex').slice(0,10),pages:['./','labs/first-run-guide/'],keep}),at=path.join(root,'sw.js'),now=fs.existsSync(at)?fs.readFileSync(at,'utf8'):'';
    if(process.argv.includes('--check')){if(now!==out&&now!==off('tl-site-')){console.log('sw.js is out of date: run node tools/offline/site.js');process.exit(1);}console.log('sw.js up to date');}
    else{fs.writeFileSync(at,out);console.log('sw.js written');}}}
