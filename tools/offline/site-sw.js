// Temperance Lanes, offline play (26 December 2026). Written by tools/offline/site.js: sw.js at the root for the game and its cover, play/sw.js for the friends release (tools/release/build.js).
// A page comes from the network when there is one; the kept copy is only for when there isn't, or when nothing has answered in six seconds. So nobody is held on an old version. Only the pages and files named
// here are touched: every other page of the site passes straight through. Switching it off for everyone: docs/design/offline.md.
const PRE='__PRE__',NAME=PRE+'__VERSION__',at=u=>new URL(u,self.location).href,PAGES=__PAGES__.map(at),KEEP=__KEEP__.map(at),LATER=__LATER__.map(at),WAIT=6000;
const OURS=/Temperance Lanes/;   // a page is kept only if it is ours: a wifi sign-in page answering in its place never is
const tidy=()=>caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PRE)&&k!==NAME).map(k=>caches.delete(k))));
// a file that fails to arrive leaves the rest in place; the page it belongs to is kept again on its next visit
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAME).then(c=>Promise.all(PAGES.map(async u=>{const r=await fetch(u,{cache:'no-cache'});if(!r.ok||!OURS.test(await r.clone().text()))throw new Error('not ours');await c.put(u,r);}).concat(KEEP.concat(LATER).map(u=>c.add(new Request(u,{cache:'no-cache'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(tidy().then(()=>self.clients.claim()));});
const put=(e,k,r,page)=>{const c=r.clone(),t=page?r.clone().text():'';e.waitUntil(Promise.all([caches.has(NAME),t]).then(([y,x])=>y&&(!page||OURS.test(x))&&caches.open(NAME).then(s=>s.put(k,c))).catch(()=>{}));},has=u=>caches.match(u,{cacheName:NAME,ignoreSearch:true}).catch(()=>undefined);   // a phone whose store fails still gets the page
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url),bare=(u.origin+u.pathname).replace(/\/index\.html$/,'/');
  if(PAGES.includes(bare)){e.respondWith((async()=>{const old=await has(bare),net=fetch(q.url,{cache:'no-cache',credentials:'same-origin',redirect:'manual'}).then(r=>{/* asks the site whether its page has changed: the browser alone reuses one for ten minutes, and that older page could take the newer one's place here */if(r.ok&&/html/.test(r.headers.get('content-type')||''))put(e,bare,r,true);return r;});net.catch(()=>{});
      if(!old)return net;try{const r=await Promise.race([net,new Promise((_,no)=>setTimeout(no,WAIT))]);return r.ok||r.type==='opaqueredirect'?r:old;}catch(x){return old;}})());return;}
  if(LATER.includes(bare)){e.respondWith(has(bare).then(r=>r||fetch(q).then(n=>{if(n.ok)put(e,bare,n);return n;})));return;}   // its version is in its name, so a kept one is the right one
  if(KEEP.includes(bare))e.respondWith(has(bare).then(r=>r||fetch(q)));
});
