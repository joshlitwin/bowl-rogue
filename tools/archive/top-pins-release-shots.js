var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Release end screens with the top pins (18 December): a throwaway copy of the friends release, built with a placeholder notes form so Send notes
// shows, served locally; Run over (as full as it gets: records, three new pieces, two rows of pips; and as a default run has it) and League
// champions, staged by the script (made-up figures, Josh's run 22 pair names), at 390x700 and 360x600 with Share and Send notes. Each is checked:
// no scrolling, no button outside the box; the fit step used is printed. Real touch input is not covered.
// usage: node tools/top-pins-release-shots.js   (builds /tmp/tl-top-pins-release/play; screenshots to marketing/release-check/top-pins/)
const http=require('http'),fs=require('fs'),path=require('path');const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const {execFileSync}=require('child_process');const repo=path.join(__dirname,'..'),ROOT=process.argv[2]||'/tmp/tl-top-pins-release',OUT=process.argv[3]||path.join(repo,'marketing/release-check/top-pins');
if(!process.argv[2]){fs.rmSync(ROOT,{recursive:true,force:true});execFileSync('node',[path.join(repo,'tools/release/build.js'),JSON.parse(fs.readFileSync(path.join(repo,'play/release.json'),'utf8')).version,'--out',path.join(ROOT,'play'),'--feedback','https://example.com/notes-form'],{stdio:'ignore'});}fs.mkdirSync(OUT,{recursive:true});
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(ROOT,u);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});r.end(d);});});
const RACK=`run.rack[0]={t:'foul',lv:2,gain:0,pw:[],t2:'breakaway',lv2:1};run.rack[2]={t:'spare',lv:2,gain:0,pw:[],t2:'shield',lv2:1};run.rack[4]={t:'rookie',lv:1,gain:0,pw:[],t2:'doubles',lv2:1};run.rack[6]={t:'king',lv:1,gain:0,pw:[]};run.cash=24;run.game=7;`;
const TOP3=`run.top={'Foul line + Parachute':{n:744,it:{t:'foul',lv:2,t2:'breakaway',lv2:1}},'Spare change + Shield':{n:510,it:{t:'spare',lv:2,t2:'shield',lv2:1}},'Student + Doubles':{n:264,it:{t:'rookie',lv:1,t2:'doubles',lv2:1}}};`;
const HIDE=`for(const s of document.querySelectorAll('.sheet'))s.hidden=true;`;
const OVER=RACK+TOP3+HIDE+`run.end={t:612,target:840,won:false,boss:lvlBoss(8),balls:[{n:90,x:1},{n:60},{n:40},{n:122,x:1},{n:30},{n:70},{n:80},{n:50},{n:40},{n:30}],prog:{fresh:[['pin','echo'],['gear','headline'],['pin','king']],nb:{game:false,ball:true,run:false},was:{game:12,ball:140,run:3400},this:{game:9,ball:166,run:2950},got:{pts:2,met:1},gained:3,have:3,need:5}};showOver();`;
const OVERPLAIN=RACK+TOP3+HIDE+`run.end={t:612,target:840,won:false,boss:lvlBoss(8),balls:[{n:90,x:1},{n:60}],prog:null};showOver();`;
const CHAMP=RACK+TOP3+HIDE+`run.game=17;run.tot=Object.assign(run.tot||{},{pts:9420,best:366});run.end={t:2100,target:1900,won:true,boss:lvlBoss(17),prog:{nb:{run:true}}};showChamp();`;
const SKIP=`(()=>{const b=document.querySelector('.sheet:not([hidden]) .box.eg');if(b)egSkip(b);})()`;
const CASES={'release-run-over-full':OVER,'release-run-over':OVERPLAIN,'release-champions':CHAMP};
srv.listen(0,'127.0.0.1',async()=>{const port=srv.address().port;const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--hide-scrollbars']});let bad=0;
  for(const [name,js] of Object.entries(CASES))for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});
    const errs=[];p.on('pageerror',e=>errs.push(String(e)));
    await p.goto(`http://127.0.0.1:${port}/play/`,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,800));
    const er=await p.evaluate('try{'+js+';null}catch(e){String(e.stack)}');if(er)errs.push(er);await new Promise(r=>setTimeout(r,300));await p.evaluate(SKIP);await new Promise(r=>setTimeout(r,700));
    const chk=await p.evaluate(()=>{const o=[];if(document.documentElement.scrollHeight>innerHeight+1)o.push('page scrolls');
      for(const s of document.querySelectorAll('.sheet')){if(s.hidden||getComputedStyle(s).display==='none')continue;const bx=s.firstElementChild,r=bx.getBoundingClientRect();
        if(bx.scrollHeight>bx.clientHeight+1)o.push('#'+s.id+' box scrolls '+bx.scrollHeight+'>'+bx.clientHeight);
        for(const x of bx.querySelectorAll('button,a,.topc')){const q=x.getBoundingClientRect();if(q.width&&(q.bottom>Math.min(innerHeight,r.bottom)+1||q.right>r.right+1||q.left<r.left-1))o.push((x.id||x.className||x.textContent.trim())+' outside');}
        o.push('fit:'+bx.className.replace(/box|eg|s-boss|still/g,'').trim());}
      const n=[...document.querySelectorAll('.tlnotes')].find(e=>!e.closest('.sheet').hidden);o.push('notes:'+(n&&!n.hidden&&n.offsetParent?'shown':'not shown'));o.push('share:'+[...document.querySelectorAll('#tlShareOver,#tlShareChamp')].filter(e=>e.offsetParent).length);return o;});
    const f=path.join(OUT,`${name}-${w}x${h}.png`);await p.screenshot({path:f});const fail=chk.some(x=>/scrolls|outside/.test(x))||errs.length;if(fail)bad++;
    console.log((fail?'CHECK ':'ok    ')+path.basename(f)+'  '+chk.join(' | ')+(errs.length?' ERR '+errs.join(' | '):''));await p.close();}
  await b.close();srv.close();process.exit(bad?1:0);});
