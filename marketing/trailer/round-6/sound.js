// The captioned trailer's sound: only the game's own (as v1 and v2 did). Its effects at the moments the game played them while it was filmed (play.js writes
// snd.json beside each shot), and its band playing the lane, shop and boss parts where the picture is on each. usage: SNAP=dir node sound.js RAWDIR CUT.json OUTDIR
const fs=require('fs'),path=require('path'),L=require('../v1/lib.js');const [RAW,CUT,OUT]=process.argv.slice(2);
(async()=>{const cut=JSON.parse(fs.readFileSync(CUT)),ev=[],mode=[];let t=0;
  for(const [d,a,b] of cut){const len=(b-a)/30;mode.push([t,/^shop/.test(d)?'shop':/^g18|champ/.test(d)?'boss':'lane']);
    if(fs.existsSync(path.join(RAW,d,'snd.json'))){const M=JSON.parse(fs.readFileSync(path.join(RAW,d,'meta.json'))),S=JSON.parse(fs.readFileSync(path.join(RAW,d,'snd.json'))),t0=M[a][2],t1=t0+len;
      for(const e of S){if(e.t<t0-.02||e.t>=t1)continue;ev.push({k:e.k,args:e.args,at:t+Math.max(0,e.t-t0),stop:e.stop!=null?t+Math.min(len,e.stop-t0):null});}}
    t+=len;}
  const b=await L.browser(),p=await b.newPage();await p.goto('file://'+path.join(L.SNAP,'labs/first-run-guide/index.html')+'?guide=off&fr=off&tips=off&progress=off',{waitUntil:'load'});
  await p.evaluate(()=>{window.GO=async(evs,secs,mode)=>{const sr=48000,oc=new OfflineAudioContext(1,Math.ceil(sr*(secs+.1)),sr),s=makeSND();s.init(oc);s.use(Object.assign({},SND.pick,{music:'hall'}));s.setVolume(SND.vol);Object.assign(s.trim,SND.trim);s.setFx(true);
      if(mode){const q=s.music.loops.hall;s.band.render(.1,Math.ceil(secs/(240/q.bpm))+1,mode,0,'hall');}
      for(const e of evs){const a=JSON.parse(JSON.stringify(e.args||[])),z=a[a.length-1],at=e.at+.1;if(z&&typeof z==='object'&&!Array.isArray(z))z.at=at;else a.push({at});const r=s[e.k](...a);if(e.stop!=null&&r&&r.stop)r.stop(e.stop+.1);}
      const x=(await oc.startRendering()).getChannelData(0),u=new Uint8Array(x.buffer);let o='';for(let i=0;i<u.length;i+=8192)o+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(o);};});
  fs.mkdirSync(OUT,{recursive:true});const w=async(n,e,m)=>fs.writeFileSync(path.join(OUT,n+'.f32'),Buffer.from(await p.evaluate((e,s,m)=>GO(e,s,m),e,t+.5,m),'base64'));
  await w('fx',ev,null);for(const m of ['lane','shop','boss'])await w(m,[],m);fs.writeFileSync(path.join(OUT,'mode.json'),JSON.stringify({mode,secs:t}));console.log(t.toFixed(2),ev.map(e=>e.k+'@'+e.at.toFixed(1)).join(' '));await b.close();})();
