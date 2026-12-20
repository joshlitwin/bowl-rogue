var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// End Screens lab: screenshots and layout checks with headless Chrome.
// For each version x screen x phone size (390x700, 360x600) x level palette it loads the page at the end of its animation and checks:
//   no page scroll, the card is not clipped, nothing sticks out of the card, no text under 12px.
// usage: node tools/end-screens-shots.js [outDir]      (default /tmp/end-screens/shots; PNGs for the home palette and for The Computer, the darkest)
//        FONTS=dir  a folder holding PixelifySans-Medium.ttf and Silkscreen-Regular.ttf, used when Google Fonts cannot load
const fs=require('fs'),path=require('path'),puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const out=process.argv[2]||'/tmp/end-screens/shots',url='file://'+path.join(__dirname,'..','labs/archive/end-screens/index.html');
const FONTS=process.env.FONTS||'/mnt/skills/examples/canvas-design/canvas-fonts',haveFonts=fs.existsSync(path.join(FONTS,'Silkscreen-Regular.ttf'));
const b64=f=>fs.readFileSync(path.join(FONTS,f)).toString('base64');
const fontCss=haveFonts?`@font-face{font-family:"Pixelify Sans";src:url(data:font/ttf;base64,${b64('PixelifySans-Medium.ttf')});font-weight:100 900}@font-face{font-family:"Silkscreen";src:url(data:font/ttf;base64,${b64('Silkscreen-Regular.ttf')})}`:'';
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await puppeteer.launch({args:['--no-sandbox','--allow-file-access-from-files']});let bad=0,n=0;
  console.log(haveFonts?'fonts: local copies of Pixelify Sans (Medium only; bold is synthesised) and Silkscreen':'fonts: fallbacks only (Google Fonts did not load)');
  for(const [w,h] of [[390,700],[360,600]])for(let v=0;v<3;v++)for(let s=0;s<3;s++)for(const pal of ['','rec','night','computer','arrival']){
    const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});
    await p.goto(`${url}?v=${v}&s=${s}&still=1${pal?'&pal='+pal:''}`);if(fontCss)await p.addStyleTag({content:fontCss});
    await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,120));
    const r=await p.evaluate(()=>{const card=document.getElementById('card'),cr=card.getBoundingClientRect(),probs=[];
      if(document.documentElement.scrollHeight>innerHeight+1||document.documentElement.scrollWidth>innerWidth+1)probs.push('page scrolls');
      if(card.scrollHeight>card.clientHeight+1)probs.push('card clipped by '+(card.scrollHeight-card.clientHeight)+'px');
      let min=99,minEl='';for(const el of document.body.querySelectorAll('*')){if(el.closest('[hidden]'))continue;const cs=getComputedStyle(el);
        const hasText=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(hasText){const f=parseFloat(cs.fontSize);if(f<min){min=f;minEl=el.className||el.tagName;}}
        if(card.contains(el)&&el!==card){const q=el.getBoundingClientRect();if(q.width&&(q.right>cr.right+.5||q.left<cr.left-.5||q.bottom>cr.bottom+.5))probs.push('outside card: '+(el.className||el.tagName));
          if(hasText&&el.scrollWidth>el.clientWidth+1&&cs.overflow!=='visible')probs.push('text cut: '+(el.className||el.tagName));}}
      // siblings in a row that run into each other
      for(const row of card.querySelectorAll('.shead,.bigrow,.trow,.nextline,.payone,.paybar,.sline .top,.segkey,.under')){const k=[...row.children].filter(c=>c.getBoundingClientRect().width).sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left);
        for(let i=1;i<k.length;i++)if(k[i].getBoundingClientRect().left<k[i-1].getBoundingClientRect().right-1&&Math.abs(k[i].getBoundingClientRect().top-k[i-1].getBoundingClientRect().top)<8)probs.push('overlap in '+row.className);}
      if(min<12)probs.push('type '+min+'px in '+minEl);return{probs:[...new Set(probs)],min,cardH:Math.round(cr.height),free:Math.round(card.parentNode.clientHeight-cr.height)};});
    n++;const name=`v${v}-s${s}-${w}x${h}${pal?'-'+pal:''}`;if(r.probs.length){bad++;console.log('FAIL',name,r.probs.join('; '));}
    else if(!pal)console.log('ok  ',name,'card',r.cardH+'px, spare',r.free+'px, smallest type',r.min+'px');
    if(!pal||pal==='computer')await p.screenshot({path:path.join(out,name+'.png')});await p.close();}
  console.log(bad?`${bad} of ${n} views failed`:`all ${n} views pass`);await b.close();process.exit(bad?1:0);})().catch(e=>{console.error(e);process.exit(1);});
