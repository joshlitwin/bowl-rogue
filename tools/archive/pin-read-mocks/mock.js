var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Still mocks of ways to read which pin is which while aiming (Josh, 14 December, 10:50: "knowing what pins you're aiming at and what
// combinations are showing up each turn is pretty important for your throwing strategy … we need to nail down before we start getting testers").
// One board, one aim, several looks, screenshotted at phone size (390 by 700, 3x screen) from labs/archive/pin-density/ with each look patched in.
// usage: node tools/pin-read-mocks/mock.js   → OUT (default /tmp/pin-read-mocks)/<look>.png
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),lab=path.join(root,'labs/archive/pin-density/index.html'),OUT=path.resolve(process.env.OUT||'/tmp/pin-read-mocks');fs.mkdirSync(OUT,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=fs.existsSync(FONTS)?f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join(''):'';

const SETUP=`run.rack[0]={t:'runner',lv:2,gain:0,pw:[],t2:'fuse',lv2:1};run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};run.rack[7]={t:'tall',lv:1,gain:0,pw:[],t2:'lantern',lv2:1};
  run.rack[2]=newItem('glass');run.rack[5]=newItem('quick');run.rack[9]=newItem('breakaway');run.rack[3]=newItem('bench');run.cash=24;run.game=1;applyKit();rollOffers();composeOffers();
  $('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;BOSS=null;run.cond=null;
  [[0,4],[1,8],[2,32],[3,4],[4,16],[5,8],[6,2],[7,32],[8,4],[9,1]].forEach(([i,v])=>{const p=g.pins.find(q=>q.item===run.rack[i]);if(p)p.v=v;});`;
const LOOKS={
  today:`HDMODE='mat';for(const k in HDC)delete HDC[k];`,
  picture:`HDMODE='pic';for(const k in HDC)delete HDC[k];`,
  // A: pins half as big again, today's body at three times the pixels and an 18 px picture on the belly
  bigger:`HDMODE='mat';const B={};window.bigHd=(o,K)=>{if(B[K])return B[K];const c2=document.createElement('canvas');c2.width=27;c2.height=54;const q=c2.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(o.pins[K],0,0,27,54);
      const kind=String(K).split('|')[0],ks=kind.split('+').filter(k=>ICONS[k]);if(ks.length===1){const ic=hdIcon(ks[0],17);if(ic)q.drawImage(ic,5,27);}else if(ks.length===2){const a=hdIcon(ks[0],12),b=hdIcon(ks[1],12);if(a&&b){q.drawImage(a,1,30);q.drawImage(b,14,30);}}return B[K]=c2;};
    const d0=drawPinUp;drawPinUp=function(o,cm,K,X,Y){if(cm.id!=='lane')return d0(o,cm,K,X,Y);px(c,X-5,Y,11,2,o.shadow);c.drawImage(bigHd(o,K),X-6.75,Y-26.5,13.5,27);};`,
  // B: pins half as big again and redrawn at that size from the big-pin art (finer shading), with the picture
  redrawn:`HDMODE='mat';const B={};window.bigHd=(o,K)=>{if(B[K])return B[K];const [kind,pws]=String(K).split('|'),pw=pws?pws.split(','):[];const sp=bigPin(44,kind,pw,{slots:pw.length>0});const c2=document.createElement('canvas');c2.width=27;c2.height=54;const q=c2.getContext('2d');q.imageSmoothingEnabled=false;
      const base=sp.base!=null?sp.base:sp.h-1,s=Math.min(1,27/sp.cv.width);q.drawImage(sp.cv,Math.round((27-sp.cv.width*s)/2),Math.round(53-base*s),sp.cv.width*s,sp.cv.height*s);
      const ks=kind.split('+').filter(k=>ICONS[k]);if(ks.length===1){const ic=hdIcon(ks[0],15);if(ic)q.drawImage(ic,6,28);}else if(ks.length===2){const a=hdIcon(ks[0],11),b=hdIcon(ks[1],11);if(a&&b){q.drawImage(a,2,31);q.drawImage(b,14,31);}}return B[K]=c2;};
    const d0=drawPinUp;drawPinUp=function(o,cm,K,X,Y){if(cm.id!=='lane')return d0(o,cm,K,X,Y);px(c,X-5,Y,11,2,o.shadow);c.drawImage(bigHd(o,K),X-6.75,Y-26.5,13.5,27);};`,
  // C: the picture in the worth tag above each pin (the pin-looks quiz's best, 97%), shown on every pin, the body as today
  tag:`HDMODE='mat';for(const k in HDC)delete HDC[k];const l0=pinLabel;pinLabel=function(cm,p,X,Y){if(cm.id!=='lane'||p.down||p.broke||g.mode==='roll'||g.mode==='settle')return l0(cm,p,X,Y);
      const kind=String(p.kind).split('+').filter(k=>ICONS[k]);const pv=p.show!==undefined?p.show:p.v,s=String(pv),tw=s.length*4-1,iw=kind.length?kind.length*9:0,w=iw+tw+(iw?1:0),ty=Y-27,x0=X-Math.floor(w/2);
      px(c,x0-2,ty-1,w+4,11,'rgba(20,10,6,.85)');let x=x0;for(const k of kind){const ic=hdIcon(k,18);if(ic)c.drawImage(ic,x,ty,9,9);x+=9;}txt(c,s,x+(iw?1:0),ty+2,(p.k===LK()||p.stand)?'#ff6a52':p.v>=4?'#ffd866':'#fff2d8');};`,
  // D: a target card: the pin the line hits first, big, with what it does
  target:`HDMODE='mat';for(const k in HDC)delete HDC[k];setTimeout(()=>{const P=AIMPIN;if(!P)return;const st=document.querySelector('.stage'),r=cv.getBoundingClientRect(),sr=st.getBoundingClientRect(),d=document.createElement('div');
      d.style.cssText='position:absolute;left:'+(r.left-sr.left+6)+'px;top:'+(r.top-sr.top+r.height*.5)+'px;width:'+(r.width-12)+'px;z-index:5;background:rgba(29,16,10,.94);border:2px solid #ffd866;border-radius:8px;padding:6px 8px;display:flex;gap:8px;align-items:center;font:500 13px/1.25 Jost,sans-serif;color:#f3e2b8';
      const ks=String(P.kind).split('+').filter(k=>ICONS[k]);d.innerHTML=ks.map(k=>'<img src="'+ICONS[k]+'" style="width:32px;height:32px;image-rendering:pixelated">').join('')+'<div><b style="font:400 15px Fugaz One,Jost">'+ks.map(k=>PINS[k].name).join(' + ')+' · '+P.v+'</b><br>'+rulesOf(P.item).map(r=>PINS[r.k]&&PINS[r.k].text?PINS[r.k].text(r.lv):'').join(' ').replace(/<[^>]+>/g,'').split('. ')[0]+'</div>';st.appendChild(d);},50);`,
  // E: a rack map: the standing rack from above, each spot its picture and worth, in the back windows
  map:`HDMODE='mat';for(const k in HDC)delete HDC[k];setTimeout(()=>{const st=document.querySelector('.stage'),r=cv.getBoundingClientRect(),sr=st.getBoundingClientRect(),W=r.width*.92,H=r.height*.21,m=document.createElement('canvas');
      m.width=W*3;m.height=H*3;m.style.cssText='position:absolute;z-index:5;left:'+(r.left-sr.left+(r.width-W)/2)+'px;top:'+(r.top-sr.top+4)+'px;width:'+W+'px;height:'+H+'px;border:2px solid #d86a28;border-radius:6px;background:#2a160e';st.appendChild(m);
      const q=m.getContext('2d');q.scale(3,3);q.imageSmoothingEnabled=false;const lk=LK(),rs=(H-8)/(lk+1.2),cs=W/7.4;q.fillStyle='#d83a2a';q.fillRect(4,4+(lk+.9)*rs,W-8,1.5);
      for(const p of g.pins){if(p.down||p.gone||p.broke)continue;const col=(p.x-180)/34.5,row=(p.y-ADV.BACKY)/ADV.STEP,x=W/2+col*cs,y=4+(row+.5)*rs,ks=String(p.kind).split('+').filter(k=>ICONS[k]),sz=Math.min(rs*1.05,cs*1.9);
        if(!ks.length){q.fillStyle='#f3e2b8';q.fillRect(x-sz*.2,y-sz*.4,sz*.4,sz*.8);}ks.forEach((k,i)=>{const ic=hdIcon(k,24);if(ic)q.drawImage(ic,x-sz/2+(ks.length>1?(i?sz*.25:-sz*.25):0),y-sz/2,sz*(ks.length>1?.6:1),sz*(ks.length>1?.6:1));});
        q.font='700 8px sans-serif';q.fillStyle='#ffd866';q.textAlign='left';q.fillText(String(p.v),x+sz*.55,y+sz*.45);}},50);`,
};
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--hide-scrollbars']});
  for(const [name,code] of Object.entries(LOOKS)){const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:3,isMobile:true,hasTouch:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const err=[];p.on('pageerror',e=>err.push(e.message));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+lab);await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,500));
    const er=await p.evaluate('try{'+SETUP+';g.ex=172;fixBend&&fixBend();null}catch(e){String(e.stack)}');if(er)console.log(name,'setup',er);
    await p.evaluate(code);await new Promise(r=>setTimeout(r,700));await p.screenshot({path:`${OUT}/${name}.png`});console.log(name,err.length?'errors: '+err.join(' | '):'ok');await p.close();}
  await b.close();})();
