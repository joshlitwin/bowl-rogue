var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Ships the preview and the PixelLab picks into the main game, labs/archive/grown-pins/index.html (Josh, 14 December, 20:26: "Give me questions for
// anything you need my input on and let's continue", after asking for the boss, pins, cover, claw machine and everything from PixelLab).
// First run: the game as it is + pins drawn from their icons (tools/pin-from-icon/) + Look closer (tools/lane-zoom/) + the PixelLab gear and
// boss art (tools/preview/art.js) + the pin card, outlines and the zoom's Soft pixels (tools/preview/read.js, look chip hidden) + the boss intros
// (boss-intro.js) + the Bulbs and bunting prize counter (counter.js) + the level backdrops (backdrops.js). Keys stay advten-grown-.
// After that the game file holds it all (later changes go into the file itself); a second run only refreshes the backdrop pictures
// (assets/pixellab/backdrop-steps/picks.json), so games 2 and 3 can be added as they are drawn.
// usage: node tools/ship/build.js
const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'..','..'),GAME=path.join(root,'labs/archive/grown-pins/index.html'),png=f=>'data:image/png;base64,'+fs.readFileSync(path.join(root,f)).toString('base64');
const BP=JSON.parse(fs.readFileSync(path.join(root,'assets/pixellab/backdrop-steps/picks.json'),'utf8'));
const BDART={};for(const [k,v] of Object.entries(BP))BDART[k]={region:v.region,steps:[v.g1,v.g2,v.g3].map(f=>f?png(f):null)};
const bdBlock=`<script id="bdart">window.BDART=${JSON.stringify(BDART)};</script>`;
let s=fs.readFileSync(GAME,'utf8');
if(s.includes('<!--SHIPPED 14 December-->')){const a=s.indexOf('<script id="bdart">'),b=s.indexOf('</script>',a)+9;s=s.slice(0,a)+bdBlock+s.slice(b);fs.writeFileSync(GAME,s);console.log('refreshed the backdrop pictures');process.exit(0);}
const title=(s.match(/<title>[^<]*<\/title>/)||[''])[0].replace(/<\/?title>/g,''),tmp1=path.join(os.tmpdir(),'ship-1.html'),tmp2=path.join(os.tmpdir(),'ship-2.html');
const run=(f,env)=>process.stdout.write(execFileSync('node',[path.join(root,f)],{env:Object.assign({},process.env,env)}));
run('tools/pin-from-icon/build.js',{SRC:GAME,OUT:tmp1,KEYS:'advten-grown-',TITLE:title});
run('tools/lane-zoom/build.js',{SRC:tmp1,OUT:tmp2,KEYS:'advten-grown-',TITLE:title});
s=fs.readFileSync(tmp2,'utf8');
const P=path.join(root,'tools/preview'),art=fs.readFileSync(path.join(P,'art.js'),'utf8').replace('/*ART*/',fs.readFileSync(path.join(P,'art.json'),'utf8'));
const picks=JSON.parse(fs.readFileSync(path.join(root,'assets/pixellab/boss-intros/picks.json'),'utf8')),BOSSART={};for(const [k,f] of Object.entries(picks))BOSSART[k]=png('assets/pixellab/boss-intros/'+f);
const W='assets/pixellab/machine/whole/reduced/',PCM=[{k:'bunting',name:'Bulbs and bunting',g:{box:[21,7,90,113],x0:35,x1:97,top:39,rail:41,floor:77,hatch:[56,103,20,14]},src:png(W+'boardwalk-s11-2.png')}];
const T=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const inj=['<!--SHIPPED 14 December-->',
  '<script>\n'+art+'\n</script>',
  '<script>window.NO_LOOK_CHIP=true;</script>\n<script>\n'+fs.readFileSync(path.join(P,'read.js'),'utf8')+'\n</script>',
  `<script>window.BOSSART=${JSON.stringify(BOSSART)};</script>\n<script>\n${T('boss-intro.js')}\n</script>`,
  `<script>window.PCM_LOOKS=${JSON.stringify(PCM)};</script>\n<script>\n${T('counter.js')}\n</script>`,
  bdBlock+`\n<script>\n${T('backdrops.js')}\n</script>`,
  '<style>.aprow{display:none}</style>'].join('\n')+'\n';   // the All pins picks sheet stays in its lab
const i=s.lastIndexOf('</body>');s=s.slice(0,i)+inj+s.slice(i);fs.writeFileSync(GAME,s);
console.log('shipped into labs/archive/grown-pins/index.html,',Math.round(s.length/1024),'KB');
