var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const fs=require('fs');
(async()=>{const b=await puppeteer.launch({headless:'new',args:['--no-sandbox']});const p=await b.newPage();
await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
await p.goto('file://'+require('path').join(__dirname,'../../labs/advancing-ten-pin/index.html')+'?new=1&len=4',{waitUntil:'load'});await new Promise(r=>setTimeout(r,800));
const out=await p.evaluate(()=>{const K=['plain','runner','huddle','burner','twin','target','crown','anchor','glass','echo'],PW=['spark','quick','head','rent','lantern','bomb','slow'];
  const R={pin:{},band:{},ball:{},gear:{},meta:{}};const pic=(H,k,pw)=>{const it={t:k,pw};const sp=bigPin(H,kindOf(it),pw,{slots:pw.length>0});return [picOf(sp,'e'+H+k+pw.join()),sp.w,sp.h];};
  for(const k of K){R.pin[k+'|']=pic(24,k,[]);R.pin[k+'|big']=pic(40,k,[]);for(const a of PW){R.pin[k+'|'+a]=pic(24,k,[a]);for(const c of PW)R.pin[k+'|'+a+','+c]=pic(24,k,[a,c]);}}
  R.pin['runner|quick,head,spark']=pic(24,'runner',['quick','head','spark']);
  for(const a of PW){const t=mk(24,20);drawPowerArt(t.getContext('2d'),24,20,a);R.band[a]=t.toDataURL();R.meta['pw:'+a]={name:POWERS[a].name,cost:POWERS[a].cost,text:POWERS[a].text(1)};}
  for(const k of K)R.meta['pin:'+k]={name:short(PINS[k].name),cost:PINS[k].cost||4,text:PINS[k].text(1),t2:PINS[k].text(2)};
  for(const k of ['big','small']){R.ball[k]=bicon(k);R.meta['ball:'+k]={name:BALLOFFERS[k].name,cost:BALLOFFERS[k].cost,text:BALLOFFERS[k].text};}
  R.gear.net=gicon('net');R.meta['gear:net']={name:GEAR.net.name,cost:GEAR.net.cost,text:GEAR.net.text};
  return R;});
fs.writeFileSync(require('path').join(__dirname,'art-lab.json'),JSON.stringify(out));const sz=JSON.stringify(out).length;console.log(Object.keys(out.pin).length,sz,out.pin['runner|'].slice(1),out.pin['runner|big'].slice(1));await b.close();})().catch(e=>{console.error(e);process.exit(1);});
