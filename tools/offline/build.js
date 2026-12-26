// The offline lab: the game as it is now with a service worker, its own saves (advten-off-…) and the fonts from play/fonts/, in labs/offline/. Run it again after any change to the game.
// usage: node tools/offline/build.js          write the lab, switched on
//        node tools/offline/build.js --off    switched off for everyone: the page stops registering, and sw.js becomes the worker that removes itself
//        --out DIR   somewhere else, for the test; --mark TEXT  a mark in the page, so the test can tell two versions apart
const fs=require('fs'),path=require('path'),crypto=require('crypto'),root=path.join(__dirname,'../..');
const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1];},OUT=arg('--out')||path.join(root,'labs/offline'),OFF=process.argv.includes('--off'),MARK=arg('--mark')||'';
let s=fs.readFileSync(path.join(root,'labs/first-run-guide/index.html'),'utf8');const need=(c,m)=>{if(!c)throw new Error('offline build: '+m);};
need(s.split("'advten-grown-'").length-1===2,'the save key map has changed');s=s.split('advten-grown-').join('advten-off-');
s=s.replace(/<title>[^<]*<\/title>/,'<title>Offline play · Temperance Lanes</title>');
// the game's own fonts, not Google's: the release's copies
const F=[['Fugaz One',400,'fugaz-one/fugaz-one-latin-400-normal.woff2']].concat([400,500,700].map(w=>['Jost',w,'jost/jost-latin-'+w+'-normal.woff2'])),FU=F.map(f=>'../../play/fonts/'+f[2]);FU.forEach(u=>need(fs.existsSync(path.join(root,'labs/offline',u)),'no '+u));
s=s.replace(/<style id="ownfonts?">[\s\S]*?<\/style>\n?/g,'');s=s.replace(/<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\n?/g,'');need(!/fonts\.(googleapis|gstatic)/.test(s),'a Google font is left');
const css='<style>'+F.map((f,i)=>`@font-face{font-family:'${f[0]}';font-style:normal;font-weight:${f[1]};font-display:swap;src:url(${FU[i]}) format('woff2')}`).join('')+'</style>\n';need(s.includes('</title>'),'no title');s=s.replace('</title>\n','</title>\n'+css);
const icons=[...s.matchAll(/<link rel="(?:icon|apple-touch-icon)" href="([^"]+)"/g)].map(m=>m[1]);need(icons.length>=3,'icons not found');
const on=`<script>
// offline play, in this lab only (tools/offline/build.js). The frame a computer shows round the game registers nothing; the page inside it does
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{let seen=null;try{seen=LSX.getItem('advten-offline-told');LSX.setItem('advten-offline-told','1');}catch(e){}window.TL_OFFLINE=true;if(seen)return;
  const d=document.createElement('div');d.setAttribute('role','status');d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:max(84px,env(safe-area-inset-bottom));z-index:60;background:#1d100a;color:#f3e2b8;border:1px solid #c9a878;border-radius:8px;padding:8px 14px;font:500 15px/1.2 Jost,sans-serif;white-space:nowrap;pointer-events:none';d.textContent='The game is on this phone now.';document.body.appendChild(d);setTimeout(()=>d.remove(),5000);}).catch(e=>console.error('offline',e));
</script>
`,off=`<script>if('serviceWorker' in navigator)navigator.serviceWorker.getRegistration('./').then(r=>r&&r.scope===new URL('./',location).href&&r.unregister()).catch(()=>{});if(window.caches)caches.keys().then(ks=>ks.filter(k=>k.startsWith('tl-offline-')).forEach(k=>caches.delete(k))).catch(()=>{});</script>\n`;
const i=s.lastIndexOf('<!--NEW-VERSION-START-->');need(i>0,'the New version block has moved');s=s.slice(0,i)+(MARK?`<script>window.OFFMARK=${JSON.stringify(MARK)};</script>\n`:'')+(OFF?off:on)+s.slice(i);
// its own version stamp, as tools/version-stamp.js does it for the game
const RE=/window\.TL_BUILD='([0-9a-f]{10})';/;need(RE.test(s),'no TL_BUILD');const h=crypto.createHash('sha1').update(s.replace(RE,"window.TL_BUILD='0000000000';")).digest('hex').slice(0,10);s=s.replace(RE,`window.TL_BUILD='${h}';`);
fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(path.join(OUT,'index.html'),s);fs.writeFileSync(path.join(OUT,'version.json'),JSON.stringify({build:h})+'\n');
fs.writeFileSync(path.join(OUT,'sw.js'),OFF?fs.readFileSync(path.join(__dirname,'sw-off.js'),'utf8'):fs.readFileSync(path.join(__dirname,'sw.js'),'utf8').replace("'__VERSION__'",`'${h}'`).replace('__KEEP__',JSON.stringify([...new Set(FU.concat(icons))])));
console.log('offline lab '+(OFF?'switched off':'on')+', '+h+', '+OUT);
