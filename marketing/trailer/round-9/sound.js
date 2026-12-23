// The captioned trailer's sound: only the game's own (as v1 and v2 did). Its effects at the moments the game played them while it was filmed (play.js writes
// snd.json beside each shot), and its band playing the lane, shop and boss parts where the picture is on each. usage: SNAP=dir node sound.js RAWDIR CUT.json OUTDIR
const fs=require('fs'),path=require('path'),L=require('../v1/lib.js');const [RAW,CUT,OUT]=process.argv.slice(2);
(async()=>{const cut=JSON.parse(fs.readFileSync(CUT)),ev=[],mode=[];let t=0;
  for(const [d,a,b] of cut){const len=(b-a)/30;mode.push([t,/^shop/.test(d)?'shop':/^g18|champ/.test(d)?'boss':'lane']);
    if(fs.existsSync(path.join(RAW,d,'snd.json'))){const M=JSON.parse(fs.readFileSync(path.join(RAW,d,'meta.json'))),S=JSON.parse(fs.readFileSync(path.join(RAW,d,'snd.json'))),t0=M[a][2],t1=t0+len;
      for(const e of S){if(e.t<t0-.02||e.t>=t1)continue;ev.push({k:e.k,args:e.args,at:t+Math.max(0,e.t-t0),stop:e.stop!=null?t+Math.min(len,e.stop-t0):null});}}
    t+=len;}
  // The band (22 December, 16:49, Josh: "it could use music that's a little bit more upbeat"): the game's own song "bright", quicker (128.57 beats a minute: 14 pictures
  // a beat), with the boss games' drive under it. FEEL=swing keeps the song's shuffle and puts the drive on it; FEEL=straight plays both even
  const FEEL=process.env.FEEL||'swing',BPM=30*60/14,BAR=4*60/BPM,nb=Math.ceil(t/BAR);
  const at=(re,end)=>{let x=0;for(const [d,a,b] of cut){const l=(b-a)/30;if(re.test(d))return end?x+l:x;x+=l;}return 0;};
  const shop=at(/^shop/),pins=at(/^foul/),last=at(/^g1[78]/),champ=at(/^champ/),cover=at(/^cover/),HIT=t-42/30;
  const SEC=[[0,{bass:1,keys:1,lead:1,drums:1.1,organ:0,drive:.6}],[shop,{bass:.9,keys:1.1,lead:.7,drums:.6,organ:0,drive:0}],[pins,{bass:1,keys:1,lead:1.1,drums:1.1,organ:.25,drive:.8}],
    [last,{bass:1,keys:.7,lead:1.1,drums:1.1,organ:.7,drive:1}],[champ,{bass:.6,keys:.5,lead:.5,drums:.6,organ:0,drive:0}],[cover,{bass:1,keys:1,lead:1.1,drums:1.1,organ:0,drive:.8}]];
  const b=await L.browser(),p=await b.newPage();await p.goto('file://'+path.join(L.SNAP,'labs/first-run-guide/index.html')+'?guide=off&fr=off&tips=off&progress=off',{waitUntil:'load'});
  await p.evaluate(()=>{const src=makeSND.toString(),A="t+k*B/2,{type:'sawtooth'";if(src.split(A).length!==2)throw 'drive not found';
    const j=src.lastIndexOf('return S;');window.SND2=(0,eval)('('+src.slice(0,j).replace(A,"t+q.pos(k/2),{type:'sawtooth'")+'S.__hit=t=>{organ(t,[36,48,55,60,64,67,72],.5,.14,wet);stab(t,[60,64,69,74,79],1,.09,wet,5000);bell(t+.02,{f:mtof(96),ratio:3.5,idx:1,d:1.3,g:.05,dest:wet});thump(t,90,.35,.4);};return S;})');
    window.GO=async(evs,secs,bars,o)=>{const sr=48000,oc=new OfflineAudioContext(1,Math.ceil(sr*(secs+.1)),sr),s=SND2();s.init(oc);s.use(Object.assign({},SND.pick,{music:'bright'}));s.setVolume(SND.vol);Object.assign(s.trim,SND.trim);s.setFx(true);
      if(bars){const q=s.music.loops.bright;q.bpm=o.bpm;if(o.straight)q.swing=.5;s.band.arr.boss=o.arr;for(let k=0;k<o.nb;k++)s.band.render(.1+k*240/o.bpm,1,'boss',k%12,'bright');}
      if(o&&o.hit!=null)s.__hit(o.hit+.1);
      for(const e of evs){const a=JSON.parse(JSON.stringify(e.args||[])),z=a[a.length-1],at=e.at+.1;if(z&&typeof z==='object'&&!Array.isArray(z))z.at=at;else a.push({at});const r=s[e.k](...a);if(e.stop!=null&&r&&r.stop)r.stop(e.stop+.1);}
      const x=(await oc.startRendering()).getChannelData(0),u=new Uint8Array(x.buffer);let o2='';for(let i=0;i<u.length;i+=8192)o2+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(o2);};});
  fs.mkdirSync(OUT,{recursive:true});const w=async(n,e,m,o)=>fs.writeFileSync(path.join(OUT,n+'.f32'),Buffer.from(await p.evaluate((e,s,m,o)=>GO(e,s,m,o),e,t+.5,m,o||{}),'base64'));
  await w('fx',ev,false);await w('hit',[],false,{hit:HIT});for(let i=0;i<SEC.length;i++)await w('m'+i,[],true,{bpm:BPM,nb,arr:SEC[i][1],straight:FEEL==='straight'});
  fs.writeFileSync(path.join(OUT,'mode.json'),JSON.stringify({at:SEC.map(x=>x[0]),hit:HIT,secs:t}));console.log(FEEL,t.toFixed(2),'bars',(t/BAR).toFixed(2));await b.close();})();
