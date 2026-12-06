const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const fs=require('fs');
(async()=>{const b=await puppeteer.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});const p=await b.newPage();
await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
await p.goto('file:///home/claude/bowl-rogue/labs/advancing-ten-pin/index.html?new=1',{waitUntil:'load'});await new Promise(r=>setTimeout(r,800));
const out=await p.evaluate(()=>{const R={pins:{},pw:{},band:{},ball:{},gear:{},meta:{ART:typeof ART!=='undefined'?ART:null}};
  const kinds=['plain','runner','huddle','burner','twin','target','crown','anchor','glass','echo'];
  for(const H of [40,24])for(const k of kinds){const it={t:k,pw:[]};const sp=bigPin(H,kindOf(it),[],{slots:false});R.pins[k+'@'+H]={src:picOf(sp,'x'+H+k),w:sp.w,h:sp.h};}
  for(const k of ['spark','quick','head','rent','lantern','bomb','slow']){R.band[k]=bandSrc(k);const m=/src="([^"]+)"/.exec(pwPic(k));R.pw[k]=m&&m[1];R.meta['pw:'+k]={name:POWERS[k].name,cost:POWERS[k].cost,text:POWERS[k].text(1)};}
  for(const k of kinds)R.meta['pin:'+k]={name:PINS[k].name,cost:PINS[k].cost,text:PINS[k].text(1),t2:PINS[k].text(2)};
  for(const k of ['big','small']){R.ball[k]=bicon(k);R.meta['ball:'+k]={name:BALLOFFERS[k].name,cost:BALLOFFERS[k].cost,text:BALLOFFERS[k].text};}
  R.gear.net=gicon('net');R.meta['gear:net']={name:GEAR.net.name,cost:GEAR.net.cost,text:GEAR.net.text};
  R.meta.colors={};const cs=getComputedStyle(document.body);for(const v of ['--accent','--coin','--chalk','--ink','--panel','--go','--dim','--bg','--display','--num'])R.meta.colors[v]=cs.getPropertyValue(v).trim();
  return R;});
fs.writeFileSync('/tmp/sf/art.json',JSON.stringify(out));console.log(Object.keys(out.pins).length,Object.keys(out.pw),out.meta.ART,JSON.stringify(out.meta.colors),out.pins['runner@40'].w,out.pins['runner@40'].h,out.ball.big.slice(0,30));
await b.close();})().catch(e=>{console.error(e);process.exit(1);});
