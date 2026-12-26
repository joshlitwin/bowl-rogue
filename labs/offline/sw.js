// Temperance Lanes, offline play: a lab (26 December 2026). Written into labs/offline/ by tools/offline/build.js; the game, the cover and play/ register nothing.
// The page comes from the network when there is one, and the kept copy is only for when there isn't, so nobody is held on an old version. The fonts and icons come from the kept copy.
// How to switch it off for everyone is in docs/design/offline.md (node tools/offline/build.js --off puts sw-off.js in this file's place).
const V='8dbdd8cc68',PRE='tl-offline-',NAME=PRE+V,HOME=new URL('./',self.location).href,KEEP=["../../play/fonts/fugaz-one/fugaz-one-latin-400-normal.woff2","../../play/fonts/jost/jost-latin-400-normal.woff2","../../play/fonts/jost/jost-latin-500-normal.woff2","../../play/fonts/jost/jost-latin-700-normal.woff2","../../assets/icon.svg","../../assets/icon-32.png","../../assets/icon-180.png"].map(u=>new URL(u,self.location).href),WAIT=6000;
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAME).then(c=>c.addAll([HOME].concat(KEEP).map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
const tidy=()=>caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PRE)&&k!==NAME).map(k=>caches.delete(k))));
self.addEventListener('activate',e=>{e.waitUntil(tidy().then(()=>self.clients.claim()));});
const kept=u=>caches.match(u,{cacheName:NAME,ignoreSearch:true});   // (caches.open would make the store again after a newer worker had cleared it)
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url),bare=u.origin+u.pathname;
  if(bare===HOME||bare===HOME+'index.html'){   // the page: network first; the kept copy when there is no signal, or none worth waiting for
    e.respondWith((async()=>{const old=await kept(HOME);const net=fetch(q).then(r=>{if(r.ok&&!r.redirected){const c=r.clone();e.waitUntil(caches.has(NAME).then(y=>y&&caches.open(NAME).then(k=>k.put(HOME,c)))/* a newer worker may just have cleared this one's store: don't bring it back */.catch(()=>{}));}return r;});net.catch(()=>{});
      if(!old)return net;try{const r=await Promise.race([net,new Promise((_,no)=>setTimeout(no,WAIT))]);return r.ok||r.type==='opaqueredirect'?r:old;}catch(x){return old;}})());return;}
  if(KEEP.includes(bare))e.respondWith(kept(bare).then(r=>r||fetch(q)));   // anything else, version.json among it, goes straight to the network
});
