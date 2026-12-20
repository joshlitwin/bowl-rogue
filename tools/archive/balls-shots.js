var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the ball art sheet, round two (labs/archive/ball-art/), at both phone sizes: every view in every approach, the four lane palettes,
// close-ups, a frozen rolling frame and the log; plus a no-scroll check. Device scale 3, as on most phones, so triple-density pixels land whole.
// usage: node tools/balls-shots.js [outdir=/tmp/ball-art2/shots] [quick]
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const path=require('path'),fs=require('fs');
const out=process.argv[2]||'/tmp/ball-art2/shots',quick=process.argv[3]==='quick';fs.mkdirSync(out,{recursive:true});
const url='file://'+path.resolve(__dirname,'..','labs/archive/ball-art/index.html');
const Q=[];for(const ap of ['game','double','triple']){for(const tab of ['lane','pins','shelf'])Q.push(`?tab=${tab}&ap=${ap}`);Q.push(`?tab=roll&ap=${ap}&ball=rush&t=1.3`);}
if(!quick){for(const pal of ['night','computer','arrival'])Q.push(`?tab=pins&ap=double&pal=${pal}`,`?tab=lane&ap=triple&pal=${pal}&ball=plastic`);
  for(const ball of ['house','big','small','plastic','reactive','drop','rush','brake','toll','sweep','seed'])Q.push(`?ball=${ball}&close=1`);Q.push('?log=1');}
(async()=>{const b=await puppeteer.launch({args:['--no-sandbox','--allow-file-access-from-files']});let bad=0;
  for(const [w,h] of [[390,700],[360,600]])for(const q of Q){
    const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:3});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
    await p.goto(url+q);await p.waitForFunction('window.READY===1',{timeout:8000}).catch(()=>errs.push('never ready'));
    const m=await p.evaluate(()=>{const st=document.getElementById('stage').getBoundingClientRect();return{sh:document.documentElement.scrollHeight,ih:innerHeight,sw:document.documentElement.scrollWidth,iw:innerWidth,
      clipped:[...document.querySelectorAll('.cell:not(.pins),.row>button,.tile b')].filter(c=>c.scrollHeight>c.clientHeight+1||c.scrollWidth>c.clientWidth+1).length,
      out:[...document.querySelectorAll('#stage>canvas,.pair,.row')].filter(c=>{const r=c.getBoundingClientRect();return r.left<-1||r.right>innerWidth+1||(c.closest('#stage')&&(r.top<st.top-1||r.bottom>st.bottom+1));}).length};});
    const ok=m.sh<=m.ih&&m.sw<=m.iw&&!m.clipped&&!m.out&&!errs.length;if(!ok)bad++;
    const f=path.join(out,`${w}x${h}-${q.replace(/^\?/,'').replace(/[&]/g,'_').replace(/[=]/g,'-')}.png`);await p.screenshot({path:f});
    console.log(w+'x'+h,q.padEnd(34),m.sh<=m.ih&&m.sw<=m.iw?'no scroll':'SCROLLS '+JSON.stringify(m),'clipped:',m.clipped,'outside:',m.out,errs.length?'ERRORS '+errs[0]:'');await p.close();}
  console.log(bad?bad+' PROBLEMS':'all clear');await b.close();})();
