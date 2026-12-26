// Temperance Lanes, offline play (26 December 2026). Written by tools/offline/site.js: sw.js at the root for the game and its cover, play/sw.js for the friends release (tools/release/build.js).
// A page comes from the network when there is one; the kept copy is only for when there isn't, or when nothing has answered in six seconds. So nobody is held on an old version. Only the pages and files named
// here are touched: every other page of the site passes straight through. Switching it off for everyone: docs/design/offline.md.
const PRE='tl-site-',NAME=PRE+'1',at=u=>new URL(u,self.location).href,PAGES=["./","labs/first-run-guide/"].map(at),KEEP=["play/fonts/fugaz-one/fugaz-one-latin-400-normal.woff2","play/fonts/jost/jost-latin-400-normal.woff2","play/fonts/jost/jost-latin-500-normal.woff2","play/fonts/jost/jost-latin-700-normal.woff2","assets/icon.svg","assets/icon-32.png","assets/icon-180.png","assets/icon-192.png","assets/manifest.webmanifest","assets/pixellab/cover/reduced/roadside.png"].map(at),LATER=[].map(at),WAIT=6000;
const tidy=()=>caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PRE)&&k!==NAME).map(k=>caches.delete(k))));
// a file that fails to arrive leaves the rest in place; the page it belongs to is kept again on its next visit
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAME).then(c=>Promise.all(PAGES.map(u=>c.add(new Request(u,{cache:'no-cache'}))).concat(KEEP.concat(LATER.map(u=>u+'?v=1')).map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(tidy().then(()=>self.clients.claim()));});
const put=(e,k,r)=>{const c=r.clone();e.waitUntil(caches.has(NAME).then(y=>y&&caches.open(NAME).then(s=>s.put(k,c))).catch(()=>{}));},has=(u,q)=>caches.match(u,{cacheName:NAME,ignoreSearch:!q});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url),bare=(u.origin+u.pathname).replace(/\/index\.html$/,'/');
  if(PAGES.includes(bare)){e.respondWith((async()=>{const old=await has(bare),net=fetch(q.url,{cache:'no-cache',credentials:'same-origin',redirect:'manual'}).then(r=>{/* asks the site whether its page has changed: the browser alone reuses one for ten minutes, and that older page could take the newer one's place here */if(r.ok&&/html/.test(r.headers.get('content-type')||''))put(e,bare,r);return r;});net.catch(()=>{});
      if(!old)return net;try{const r=await Promise.race([net,new Promise((_,no)=>setTimeout(no,WAIT))]);return r.ok||r.type==='opaqueredirect'?r:old;}catch(x){return old;}})());return;}
  if(LATER.includes(bare)){e.respondWith(has(q.url,true).then(r=>r||fetch(q).then(n=>{if(n.ok)put(e,q.url,n);return n;})));return;}   // named with its version, so a kept one is the right one
  if(KEEP.includes(bare))e.respondWith(has(bare).then(r=>r||fetch(q)));
});
