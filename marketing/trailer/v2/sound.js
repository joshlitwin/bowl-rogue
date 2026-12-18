// Trailer v2: the sound, rendered offline from the game's own sound code (makeSND in the frozen labs/grown-pins/index.html) with the game's own
// picks, trims and volumes, through an OfflineAudioContext in headless Chrome (as v1's sound.js). Nothing here is a new sound.
// - Effects: the events the game fired during the capture (logged by ../v1/lib.js), laid at their times in the edit (edit.py plan), one render
//   per shot: 'gated' (faded at the cut) and 'ring' (stings that play on over the next shot).
// - Music: hall alone, one pass of the song never restarted, rendered as stems (bass, keys, lead, drums, and the boss organ and drive), each
//   part on its own at gain 1, so edit.py can move the parts' levels on bar lines the way the game's band does (BD.setMode: each part to its
//   arrangement's level with a 0.1 s time constant). Bars 13 on are rendered as the song's third pass (from = 24), so the vibes melody, which
//   the game drops every other pass against fatigue, stays in.
// usage: SNAP=/tmp/tl-snap-v2 RAW=/tmp/trailer-v2 node marketing/trailer/v2/sound.js <take>   (after `python3 edit.py plan <take>`)
//   -> <RAW>/out/snd/<take>-seg*.f32, <take>-stem-<part>.f32 (mono 48 kHz, each rendered 0.1 s late; edit.py mix trims it)
const fs=require('fs'),path=require('path');
process.env.SNAP=process.env.SNAP||'/tmp/tl-snap-v2';process.env.RAW=process.env.RAW||'/tmp/trailer-v2';
const L=require('../v1/lib.js');
const OUT=path.join(L.RAW,'out'),take=process.argv[2];
const pl=JSON.parse(fs.readFileSync(path.join(OUT,take+'-plan.json'),'utf8'));fs.mkdirSync(path.join(OUT,'snd'),{recursive:true});
(async()=>{const b=await L.browser();const p=await b.newPage();
  await p.goto('file://'+path.join(L.SNAP,'labs/grown-pins/index.html')+'?guide=off&tips=off&progress=off',{waitUntil:'load'});
  await p.evaluate(()=>{
    const fresh=(secs)=>{const sr=48000,oc=new OfflineAudioContext(1,Math.ceil(sr*(secs+.1)),sr),s=makeSND();s.init(oc);
      s.use(Object.assign({},SND.pick,{music:'hall'}));s.setVolume(SND.vol);Object.assign(s.trim,SND.trim);s.setFx(true);return{oc,s};};
    const out=async oc=>{const buf=await oc.startRendering(),x=buf.getChannelData(0);let pk=0;for(const v of x)pk=Math.max(pk,Math.abs(v));
      const u8=new Uint8Array(x.buffer);let s2='';for(let i=0;i<u8.length;i+=8192)s2+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return {b64:btoa(s2),pk};};
    window.FX=async function(evs,secs){const {oc,s}=fresh(secs),PRE=.1;
      for(const e of evs){const at=e.at+PRE,a=JSON.parse(JSON.stringify(e.args||[]));let r;
        if(!a.length)r=s[e.k]({at});
        else if(a[a.length-1]&&typeof a[a.length-1]==='object'&&!Array.isArray(a[a.length-1])){a[a.length-1].at=at;r=s[e.k](...a);}
        else r=s[e.k](...a,{at});
        if(e.stop!=null&&r&&r.stop)r.stop(e.stop+PRE);}
      return out(oc);};
    // one part of hall on its own: bars 0-11 as the first pass, bars 12 on as the third (the lead plays on even passes)
    window.STEM=async function(part,bars,secs){const {oc,s}=fresh(secs),PRE=.1,boss=part==='organ'||part==='drive';
      const one={bass:0,keys:0,lead:0,drums:0,organ:0,drive:0};one[part]=1;const mode=boss?'boss':'lane',keep=s.band.arr[mode];s.band.arr[mode]=one;
      const q=s.music.loops.hall,bar=4*60/q.bpm;
      s.band.render(PRE,Math.min(12,bars),mode,0,'hall');if(bars>12)s.band.render(PRE+12*bar,bars-12,mode,24,'hall');
      s.band.arr[mode]=keep;return out(oc);};});
  const save=(f,r)=>{fs.writeFileSync(path.join(OUT,'snd',f),Buffer.from(r.b64,'base64'));return r.pk.toFixed(3);};
  for(const [i,sg] of pl.segs.entries()){const len=sg.out_end-sg.out0;
    for(const part of ['gated','ring']){const evs=sg.events.filter(e=>!!e.ring===(part==='ring')).map(e=>Object.assign({},e,{at:e.at-sg.out0,stop:e.stop!=null?e.stop-sg.out0:null}));
      const f=`${take}-seg${String(i).padStart(2,'0')}-${part}.f32`;try{fs.unlinkSync(path.join(OUT,'snd',f));}catch(e){}if(!evs.length)continue;
      const secs=len+(part==='ring'?4.5:1.2);console.log(f,evs.map(e=>e.k).join(' '),'peak',save(f,await p.evaluate((e,s)=>FX(e,s),evs,secs)));}}
  if(pl.music)for(const part of ['bass','keys','lead','drums','organ','drive']){const f=`${take}-stem-${part}.f32`;
    console.log(f,'peak',save(f,await p.evaluate((pt,bars,secs)=>STEM(pt,bars,secs),part,pl.music.bars,pl.music.bars*pl.music.bar+1)));}
  await b.close();})();
