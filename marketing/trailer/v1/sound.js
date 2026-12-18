// Trailer v1: the sound, rendered offline from the game's own sound code (makeSND in the snapshot of labs/grown-pins/index.html) with the
// game's own picks, trims and volumes, through an OfflineAudioContext in headless Chrome (as tools/sound-game-render.js does). Nothing here
// is a new sound: the effects are the events the game fired during the capture (logged by lib.js), laid at their times in the edit; the
// music is the game's band (SND.band.render), its level songs and arrangements, cut to the edit as edit.py's MUSIC table says.
// usage: node marketing/trailer/v1/sound.js <take>   (after `python3 edit.py plan <take>`) -> <OUT>/snd/<take>-seg*.f32, -mus*.f32 (mono 48 kHz)
// Each piece is rendered 0.1 s late (the volumes settle at the start of a fresh context); edit.py mix trims it. Effects that ring past a
// cut (stings) render apart from the rest, so the mix can fade the rest at the cut.
const fs=require('fs'),path=require('path'),L=require('./lib.js');
const OUT=process.env.OUT||path.join(L.RAW,'out'),take=process.argv[2];
const pl=JSON.parse(fs.readFileSync(path.join(OUT,take+'-plan.json'),'utf8'));fs.mkdirSync(path.join(OUT,'snd'),{recursive:true});
(async()=>{const b=await L.browser();const p=await b.newPage();
  await p.goto('file://'+path.join(L.SNAP,'labs/grown-pins/index.html')+'?guide=off&tips=off&progress=off',{waitUntil:'load'});
  await p.evaluate(()=>{window.REND=async function(evs,secs,music){const sr=48000,PRE=.1,oc=new OfflineAudioContext(1,Math.ceil(sr*(secs+PRE)),sr),s=makeSND();s.init(oc);
      s.use(Object.assign({},SND.pick,{music:'hall'}));s.setVolume(SND.vol);Object.assign(s.trim,SND.trim);s.setFx(true);
      s.band.arr.rhythm={bass:1,keys:0,lead:0,drums:1,organ:0,drive:0};
      if(music){const q=s.music.loops[music.song],bar=4*60/q.bpm*1;const bars=Math.ceil(secs/bar)+1;s.band.render(PRE,bars,music.arr,0,music.song);}
      for(const e of evs){const at=e.at+PRE,a=JSON.parse(JSON.stringify(e.args||[]));let r;
        if(!a.length)r=s[e.k]({at});
        else if(a[a.length-1]&&typeof a[a.length-1]==='object'&&!Array.isArray(a[a.length-1])){a[a.length-1].at=at;r=s[e.k](...a);}
        else r=s[e.k](...a,{at});
        if(e.stop!=null&&r&&r.stop)r.stop(e.stop+PRE);}
      const buf=await oc.startRendering(),x=buf.getChannelData(0);let pk=0;for(const v of x)pk=Math.max(pk,Math.abs(v));
      const u8=new Uint8Array(x.buffer);let s2='';for(let i=0;i<u8.length;i+=8192)s2+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return {b64:btoa(s2),pk};};});
  const save=(f,r)=>{fs.writeFileSync(path.join(OUT,'snd',f),Buffer.from(r.b64,'base64'));return r.pk.toFixed(3);};
  for(const [i,sg] of pl.segs.entries()){const len=sg.out_end-sg.out0;
    for(const part of ['gated','ring']){const evs=sg.events.filter(e=>!!e.ring===(part==='ring')).map(e=>Object.assign({},e,{at:e.at-sg.out0,stop:e.stop!=null?e.stop-sg.out0:null}));
      const f=`${take}-seg${String(i).padStart(2,'0')}-${part}.f32`;if(!evs.length){try{fs.unlinkSync(path.join(OUT,'snd',f));}catch(e){}continue;}
      const secs=len+(part==='ring'?4.2:1.2);console.log(f,evs.map(e=>e.k).join(' '),'peak',save(f,await p.evaluate((e,s)=>REND(e,s,null),evs,secs)));}}
  for(const [j,sec] of pl.music.entries())for(const [k,part] of sec.parts.entries()){const secs=sec.t1-sec.t0+.5;
    const f=`${take}-mus${String(j).padStart(2,'0')}-${k}.f32`;console.log(f,sec.song,part.arr,'peak',save(f,await p.evaluate((s,m)=>REND([],s,m),secs,{song:sec.song,arr:part.arr})));}
  await b.close();})();
