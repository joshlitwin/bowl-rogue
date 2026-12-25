// ================= the god's sound (24 December): the fight's music in three layers, the cutscene's score, and every sound of the god =================
// GODSND.music(level)     0 off, 1 to 3 by act: a layer comes in at the next bar
// GODSND.cutMusic(on)     the cutscene's score from 0. Its timing is the table CUT just below (seconds); GODSND.setCut({open:39,...}) changes it before it starts
// GODSND.play(name,args)  one sound now (args.at: an audio time). Returns its length in seconds, 0 when nothing plays
// The ending needs no call of its own: its sounds bring a bed of music with them (rise starts it, burst resolves it). music(0) stops it, for a Skip
// GODSND.prep()           gets the instruments ready ahead of time (off the main thread); it also happens by itself on the first call
// GODSND.beat()           {bar,e,on}: where the music is, e in eighths 0..10, for anything on screen that wants to pulse with it
// Everything is synthesized here, nothing is loaded. It plays through the game's own buses, so volume, mute, Sound off, the dip under a slam and the
// limiter all hold, and the game's band waits while this plays.
// The piece: E phrygian, whose notes are C major's, so the pins' own ladder is always in tune with it. 132 beats a minute, ten eighths to the bar, counted
// 4+3+2+1: the four rows of a rack. The far pins knock it in act 1, the drums hit it in act 2, the tune sings it in act 3.
const GODSND=(()=>{
  // the cutscene's beats, in seconds: change these and the score follows (sections stretch; hush is where the silence before the eye begins)
  const CUT={win:0,off:4.55,turn:8.4,room:13.2,split:20.5,fall:22.4,water:31.46,move:35,hush:37.5,open:38.62,lane:42.2,title:45.5,end:48};   // as GODCUT.MARKS has them: the picture sets them itself
  const E=60/132/2,BAR=E*10,R=[0,4,7,9],RB=[0,1,3,6];
  const MUS=.48,FX=1;                                                      // the two master levels
  const hz=m=>440*Math.pow(2,(m-69)/12),clampN=(x,a,b)=>Math.max(a,Math.min(b,x));
  const hash=(a,b)=>{let h=Math.imul(a|0,374761393)^Math.imul((b|0)+7,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;};
  const S=()=>typeof SND!=='undefined'?SND:null,ctx=()=>{const s=S();return s&&s.ctx||null;};
  const offline=c=>typeof c.startRendering==='function',live=c=>c&&(c.state==='running'||offline(c));
  const musOk=()=>!(typeof SNDSET!=='undefined'&&SNDSET&&SNDSET.music===false);

  // ---------- the game's buses. SND.bus(), if the game has it; if not, both are found by asking the game to play something and seeing where it goes ----------
  let fxBus=null,musBus=null,busOf=null,wrapped=null;
  function buses(){const s=S(),c=ctx();if(!c)return false;if(busOf!==s){busOf=s;fxBus=musBus=null;}
    if(wrapped!==s){wrapped=s;const cut=s.cut;s.cut=function(){fxBus=null;return cut.apply(this,arguments);};
      if(s.band){const st=s.band.start;s.band.start=function(){return GOD.busy()?false:st.apply(this,arguments);};}   // the game starts its band at every touch: not while this plays
      const rl=s.roll;s.roll=function(){if(M&&M.cur>1)s.duck(s.now(),.5,1.6);return rl.apply(this,arguments);};}                                  // the music holds its breath while a ball rolls
    if(s.bus){const b=s.bus();fxBus=b.fx;musBus=b.mus;return true;}
    if(!musBus){s.music.loops.__god={bpm:600,swing:.5,bars:1,bar(b,t,d){musBus=d;}};try{s.music.render(0,1,'__god');}finally{delete s.music.loops.__god;}}
    return !!musBus;}
  function fxOut(){if(!buses()||S().fxOff)return null;if(fxBus)return fxBus;
    const P=AudioNode.prototype,own=Object.prototype.hasOwnProperty.call(P,'connect'),was=P.connect;let last=null;P.connect=function(d){last=d;return d;};
    try{S().bar({at:ctx().currentTime+.01});}catch(e){last=null;}finally{if(own)P.connect=was;else delete P.connect;}return fxBus=last;}

  // ---------- held voices: each is one long looping wave with every harmonic spread a little, as if a crowd sang or bowed it (the PADsynth method) ----------
  // Pure arithmetic, so it runs in a worker. kind, f0, size, rate -> Float32Array at rms .2 that loops without a seam
  function padWave(kind,f0,N,sr,seed){
    let s=(seed*2654435761>>>0)||1;const rnd=()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)/4294967296;};
    const fm=(f,F)=>{let a=0;for(const [c,w,g] of F){const x=(f-c)/w;a+=g/(1+x*x);}return a;};
    const AH=[[760,110,1],[1180,140,.62],[2700,220,.2],[3500,300,.12]],OH=[[420,90,1],[760,110,.42],[2500,220,.05]];
    const K={choir:{bw:32,sc:.9,a:(h,f)=>Math.pow(h,-.55)*(fm(f,AH)+.05)*(h===1?1.6:1)},oh:{bw:30,sc:.9,a:(h,f)=>Math.pow(h,-.7)*(fm(f,OH)+.03)*(h===1?1.6:1)},
      horn:{bw:9,sc:1,a:(h,f)=>Math.pow(h,-1.05)*(1+1.2*fm(f,[[620,380,1]]))*Math.exp(-f/3800)},bow:{bw:14,sc:.8,a:(h,f)=>Math.pow(h,-.95)*(h%5===0?.45:1)*(1+1.4*fm(f,[[300,140,1],[1100,420,.5]]))*Math.exp(-f/2600)},
      organ:{bw:3,sc:.6,a:h=>[0,.6,1,.5,.6,0,.3,0,.2][h]||0}}[kind];
    const re=new Float64Array(N),im=new Float64Array(N),b=kind==='organ'?f0/2:f0,ny=Math.min(sr*.45,9000);
    for(let h=1;h*b<ny&&h<220;h++){const f=h*b,a=K.a(h,f);if(a<1e-4)continue;const w=Math.max(1.2,(Math.pow(2,K.bw/1200)-1)*b*Math.pow(h,K.sc)*N/sr),c=f*N/sr,k0=Math.max(1,Math.floor(c-3.2*w)),k1=Math.min(N/2-1,Math.ceil(c+3.2*w));
      for(let k=k0;k<=k1;k++){const x=(k-c)/w,g=a*Math.exp(-x*x)/Math.sqrt(w),p=rnd()*6.283185307;re[k]+=g*Math.cos(p);im[k]+=g*Math.sin(p);}}
    // an inverse FFT, in place; the real part is the wave
    for(let i=1,j=0;i<N;i++){let q=N>>1;for(;j&q;q>>=1)j^=q;j^=q;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t;}}
    for(let L=2;L<=N;L<<=1){const H=L>>1,an=6.283185307179586/L,cs=new Float64Array(H),sn=new Float64Array(H);for(let k=0;k<H;k++){cs[k]=Math.cos(an*k);sn[k]=Math.sin(an*k);}
      for(let i=0;i<N;i+=L)for(let k=0;k<H;k++){const u=i+k,v=u+H,x=re[v]*cs[k]-im[v]*sn[k],y=re[v]*sn[k]+im[v]*cs[k];re[v]=re[u]-x;im[v]=im[u]-y;re[u]+=x;im[u]+=y;}}
    let e=0;for(let i=0;i<N;i++)e+=re[i]*re[i];const k=.2/Math.sqrt(e/N+1e-30),o=new Float32Array(N);for(let i=0;i<N;i++)o[i]=re[i]*k;return o;}
  // the room under the lanes: 2.6 s, dark, with the slap of a long hall at the start. Two sides
  function roomWave(ch,sr,seed){let s=(seed*2654435761>>>0)||1;const rnd=()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)/2147483648-1;};const n=Math.floor(sr*2.6),o=new Float32Array(n);let l=0,m=0,dc=0,e=0;const hp=1-Math.exp(-6.283*150/sr);
    for(let i=0;i<n;i++){const t=i/sr,x=rnd();l+=.045*(x-l);m+=.3*(x-m);let v=l*2*Math.exp(-t*2.7)+(m-l)*.9*Math.exp(-t*3.6)+(x-m)*.35*Math.exp(-t*9);v*=Math.min(1,t/.012)*(t>2.3?(2.6-t)/.3:1);dc+=hp*(v-dc);o[i]=v-dc;}
    for(const [t,g] of ch?[[.031,.5],[.089,.4],[.134,.28]]:[[.027,.5],[.083,.4],[.127,.28]]){const k=Math.floor(t*sr);for(let i=0;i<60;i++)o[k+i]+=g*.12*rnd()*(1-i/60);}
    for(let i=0;i<n;i++)e+=o[i]*o[i];const k=1/Math.sqrt(e);for(let i=0;i<n;i++)o[i]*=k;return o;}
  const ZONES={organ:[48,55,62,69,76],bow:[28,40,47],choir:[40,47,52,56,60,64,68,72,76,80],oh:[40,47,52,59,64],horn:[40,47,54,61,68,75]},BIG={bow:1,choir:1,oh:1};
  const pads={},room={buf:null},NN=k=>BIG[k]?131072:65536;let SR=0;
  const mkBuf=(c,chs)=>{const b=c.createBuffer(chs.length,chs[0].length,SR);chs.forEach((d,i)=>b.getChannelData(i).set(d));return b;};
  function padBuf(k,z){const id=k+z;return pads[id]||(pads[id]=mkBuf(ctx(),[padWave(k,hz(z),NN(k),SR,z*31+k.length*7)]));}   // not ready yet: made on the spot
  function roomBuf(){return room.buf||(room.buf=mkBuf(ctx(),[roomWave(0,SR,11),roomWave(1,SR,29)]));}
  let noiseB=null;function noise(){if(noiseB&&noiseB.sampleRate===SR)return noiseB;const d=new Float32Array(SR*3);let s=0x1F123BB5;for(let i=0;i<d.length;i++){s^=s<<13;s^=s>>>17;s^=s<<5;d[i]=(s>>>0)/2147483648-1;}return noiseB=mkBuf(ctx(),[d]);}
  const curves={};function curve(k){if(curves[k])return curves[k];const n=1025,c=new Float32Array(n);for(let i=0;i<n;i++){const x=(i/(n-1)*2-1);c[i]=Math.tanh(x*k)/Math.tanh(k);}return curves[k]=c;}

  // ---------- the synth: the same parts on any audio context, so a sound can be played live or drawn once into a buffer ----------
  function kit(ac,dry,wetTo){let wet=wetTo===null?dry:null;
    const K={ac,dry,get wet(){if(!wet){wet=ac.createGain();const cv=ac.createConvolver();cv.normalize=false;cv.buffer=roomBuf();wet.connect(cv);const rv=ac.createGain();rv.gain.value=.3;cv.connect(rv);rv.connect(wetTo||dry);const d=ac.createGain();d.gain.value=1;wet.connect(d);d.connect(dry);}return wet;}};
    const env=(g,t,a,hold,d,pk)=>{const p=g.gain;p.value=0;p.setValueAtTime(0,t);p.linearRampToValueAtTime(pk,t+a);if(hold)p.setValueAtTime(pk,t+a+hold);p.exponentialRampToValueAtTime(pk*.001,t+a+hold+d);p.linearRampToValueAtTime(0,t+a+hold+d+.012);return t+a+hold+d+.012;};
    K.gain=(v,to)=>{const g=ac.createGain();g.gain.value=v;g.connect(to||dry);return g;};
    K.filt=(type,f,q,to)=>{const b=ac.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q==null?.7:q;b.connect(to||dry);return b;};
    K.drive=(k,to)=>{const w=ac.createWaveShaper();w.curve=curve(k);w.oversample='2x';w.connect(to||dry);return w;};
    K.pan=(p,to)=>{if(!ac.createStereoPanner)return to||dry;const s=ac.createStereoPanner();s.pan.value=p;s.connect(to||dry);return s;};
    const bend=(p,t,o,end)=>{p.value=o.f;if(o.f2||o.pts){p.setValueAtTime(o.f,t);for(const [dt,f] of o.pts||[[o.slide||end-t,o.f2]])p.exponentialRampToValueAtTime(f,t+dt);}};
    K.tone=(t,o)=>{const os=ac.createOscillator(),g=ac.createGain(),a=o.a||.003,end=env(g,t,a,o.hold||0,o.d||.1,o.g||.1);os.type=o.type||'sine';bend(os.frequency,t,o,end);if(o.det)os.detune.value=o.det;
      if(o.vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=o.vib[0];lg.gain.value=o.vib[1];l.connect(lg);lg.connect(os.detune);l.start(t);l.stop(end);}
      let n=os;if(o.lp){const f=ac.createBiquadFilter();f.type='lowpass';f.Q.value=o.lq||.7;bend(f.frequency,t,{f:o.lp,f2:o.lp2,slide:o.lslide},end);n.connect(f);n=f;}n.connect(g);g.connect(o.to||dry);os.start(t);os.stop(end+.01);return end;};
    K.nz=(t,o)=>{const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),end=env(g,t,o.a||.002,o.hold||0,o.d||.05,o.g||.1);src.buffer=noise();src.loop=true;if(o.rate)src.playbackRate.value=o.rate;
      f.type=o.ft||'bandpass';f.Q.value=o.q||.7;bend(f.frequency,t,{f:o.f||1000,f2:o.f2,pts:o.pts,slide:o.slide},end);src.connect(f);f.connect(g);g.connect(o.to||dry);src.start(t,o.off!=null?o.off:(t*7.31)%2.5);src.stop(end+.01);return end;};
    K.bell=(t,o)=>{const d=o.d||.3,c=ac.createOscillator(),m=ac.createOscillator(),mg=ac.createGain(),g=ac.createGain(),ix=(o.idx==null?1:o.idx)*o.f,end=env(g,t,o.a||.002,0,d,o.g||.1);bend(c.frequency,t,o,end);m.frequency.value=o.f*(o.r||3.5);
      if(o.f2){m.frequency.setValueAtTime(o.f*(o.r||3.5),t);m.frequency.exponentialRampToValueAtTime(o.f2*(o.r||3.5),t+(o.slide||end-t));}
      mg.gain.setValueAtTime(ix,t);mg.gain.exponentialRampToValueAtTime(ix*.02+.01,t+d*.7);m.connect(mg);mg.connect(c.frequency);c.connect(g);g.connect(o.to||dry);c.start(t);m.start(t);c.stop(end+.01);m.stop(end+.01);return end;};
    // a held voice: kind, midi note, length, level. o: a attack, r release, lp and lp2 a filter that moves, det cents, bend [[seconds,cents]..]
    K.pad=(t,kind,m,dur,g,o)=>{o=o||{};const z=ZONES[kind].reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a),src=ac.createBufferSource(),v=ac.createGain(),p=v.gain,a=o.a==null?.08:o.a,r=o.r==null?.25:o.r;src.buffer=padBuf(kind,z);src.loop=true;
      const rate=Math.pow(2,(m-z+(o.det||0)/100)/12);src.playbackRate.value=rate;if(o.bend){src.playbackRate.setValueAtTime(rate,t);for(const [dt,ct] of o.bend)src.playbackRate.exponentialRampToValueAtTime(rate*Math.pow(2,ct/1200),t+dt);}
      p.value=0;p.setValueAtTime(0,t);const A=Math.min(a,dur*.9);if(o.sw){p.linearRampToValueAtTime(g*o.sw,t+A);p.linearRampToValueAtTime(g,t+dur);}else{p.linearRampToValueAtTime(g,t+A);p.setValueAtTime(g,t+dur);}p.linearRampToValueAtTime(g*.25,t+dur+r*.45);p.linearRampToValueAtTime(0,t+dur+r);
      let n=src;if(o.lp){const f=ac.createBiquadFilter();f.type='lowpass';f.Q.value=o.lq||.6;bend(f.frequency,t,{f:o.lp,f2:o.lp2,pts:o.lpts,slide:o.lslide||dur},t+dur);n.connect(f);n=f;}n.connect(v);v.connect(o.to||dry);
      src.start(t,o.off!=null?o.off:hash(Math.round(t*977),m)*src.buffer.duration*.98);src.stop(t+dur+r+.02);return t+dur+r;};
    // ---- the alley's own sounds ----
    // a pin struck: a hollow maple body, three knocks above it and the click. k its size (1 a pin, .5 a pin as big as a door), ring how long the body sings
    K.pin=(t,g,o)=>{o=o||{};const k=o.k||1,to=o.to,rg=o.ring||.09;K.tone(t,{f:330*k,a:.001,d:rg,g:g*.8,to});K.tone(t,{f:784*k,a:.001,d:rg*.55,g:g*.8,to});K.tone(t,{f:1760*k,a:.001,d:.035,g:g*.5,to});K.tone(t,{f:2637*k,a:.001,d:.02,g:g*.28,to});
      K.nz(t,{f:1150*k,q:.8,d:.028,g:g*1.1,to});K.nz(t,{ft:'highpass',f:2800,d:.01,g:g*.6,to});};
    K.thump=(t,f,d,g,to,f2)=>K.tone(t,{f,f2:f2||f*.45,slide:Math.min(d,.14),a:.002,d,g,to});
    // struck iron: the pinsetter. Uneven partials
    K.iron=(t,f,d,g,to)=>{[[1,1,1],[1.51,.7,.8],[2.63,.6,.6],[3.97,.4,.45],[5.31,.3,.3]].forEach(([r,a,l])=>K.tone(t,{f:f*r,a:.001,d:d*l,g:g*a*.5,to}));K.nz(t,{f:f*4,q:1.2,d:.02,g:g*.9,to});};
    // the god's throat: E and F grinding against each other, a tremble slower than a note, and vowels. o: f, f2, pts, v0 and v1 the vowel (0 oh, 1 ah), a, hold, d
    K.throat=(t,o)=>{const a=o.a||.15,hold=o.hold||.6,d=o.d||.7,L=a+hold+d,out=ac.createGain(),end=env(out,t,a,hold,d,o.g||.3),dr=K.drive(3.2,null||out);out.connect(o.to||dry);
      const am=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain();am.gain.value=.62;lf.type='sawtooth';lf.frequency.setValueAtTime(o.fry||27,t);lf.frequency.linearRampToValueAtTime((o.fry||27)*.62,end);lg.gain.value=.38;lf.connect(lg);lg.connect(am.gain);lf.start(t);lf.stop(end+.01);am.connect(dr);
      const v0=o.v0==null?0:o.v0,v1=o.v1==null?1:o.v1,F=[[300,720],[640,1180],[2300,2750]].map(([x,y])=>[x+(y-x)*v0,x+(y-x)*v1]);
      const body=K.filt('lowpass',240,.8,am);const vs=F.map(([p,q],i)=>{const b=K.filt('bandpass',p,[3,4,5][i],K.gain([1.5,1.1,.5][i],am));b.frequency.setValueAtTime(p,t);b.frequency.linearRampToValueAtTime(q,t+a+hold*.6);b.frequency.linearRampToValueAtTime(p,end);return b;});
      const f=o.f||41.2,sc=o.pts||[[L,o.f2||f*.8]];
      [[1,.3],[1.0595,.2],[2.003,.22],[2.99,.1]].forEach(([r,g])=>{const os=ac.createOscillator(),og=ac.createGain();os.type='sawtooth';os.frequency.setValueAtTime(f*r,t);for(const [dt,x] of sc)os.frequency.exponentialRampToValueAtTime(x*r,t+dt);og.gain.value=g;os.connect(og);og.connect(body);vs.forEach(b=>og.connect(b));os.start(t);os.stop(end+.01);});
      const ns=ac.createBufferSource(),ng=ac.createGain();ns.buffer=noise();ns.loop=true;ng.gain.value=.16;ns.connect(ng);vs.forEach(b=>ng.connect(b));ns.start(t);ns.stop(end+.01);return end;};
    return K;}

  // ---------- the sounds. Each draws itself with a kit at time t; v is its variant. [length, sides, draw, variants, turned round] ----------
  const LADD=[0,2,4,7,9],lad=d=>hz(72+LADD[d%5]+12*Math.floor(d/5));
  const DEF={
    // ===== instruments and drums of the score =====
    heart:[.36,1,(K,t)=>{K.tone(t,{f:78,f2:44,slide:.12,a:.006,d:.26,g:.8});K.tone(t,{f:156,f2:92,slide:.1,a:.005,d:.12,g:.28});K.nz(t,{ft:'lowpass',f:240,a:.005,d:.09,g:.3});}],
    far:[2.1,2,(K,t,v)=>{const w=K.filt('lowpass',1900,.6,K.wet);K.pin(t,.3,{k:[1,.891,.749,1.189][v],ring:.13,to:w});},[0,1,2,3]],
    rollfar:[5.6,1,(K,t)=>{const am=K.gain(1,K.dry),lf=K.ac.createOscillator(),lg=K.gain(.4,am.gain);lf.frequency.setValueAtTime(5.2,t);lf.frequency.linearRampToValueAtTime(7.4,t+5);lf.connect(lg);lf.start(t);lf.stop(t+6);
      K.nz(t,{ft:'lowpass',f:120,pts:[[2.6,260],[5.4,110]],a:2.4,hold:.5,d:2.6,g:.9,to:am});K.nz(t,{f:240,pts:[[2.6,430],[5.4,210]],q:2.2,a:2.4,hold:.4,d:2.5,g:.4,to:am});}],
    boom:[1.6,1,(K,t)=>{const b=K.gain(.55,K.drive(2.2,K.wet));K.tone(t,{f:128,f2:41,slide:.1,a:.002,d:.5,g:1,to:b});K.tone(t,{f:246,f2:110,slide:.07,a:.001,d:.16,g:.5,to:b});K.nz(t,{ft:'lowpass',f:900,d:.05,g:.6,to:b});K.iron(t,165,.2,.16,b);K.nz(t,{f:1700,q:.7,d:.045,g:.8,to:b});K.pin(t,.42,{k:.5,ring:.13,to:K.wet});K.pin(t+.006,.26,{k:.84,ring:.06,to:K.wet});}],
    crackd:[1.4,1,(K,t,v)=>{const w=K.gain(.8,K.wet);[[0,1,1],[.009,.7,.84],[.021,.5,1.17]].forEach(([dt,g,k])=>K.pin(t+dt,.62*g,{k:k*(v?.93:1),ring:.075,to:w}));K.nz(t,{f:1900,q:.6,d:.14,g:.62,to:w});K.nz(t,{ft:'highpass',f:4200,d:.09,g:.28,to:w});K.thump(t,190,.09,.4,w);},[0,1]],
    tickd:[.07,1,(K,t,v)=>{const k=[1,1.35,.8][v];K.tone(t,{f:980*k,a:.001,d:.028,g:.3});K.tone(t,{f:2310*k,a:.001,d:.014,g:.16});K.nz(t,{f:3600,q:1.2,d:.012,g:.24});},[0,1,2]],
    brush:[.24,1,(K,t,v)=>{K.nz(t,{ft:'highpass',f:v?5200:7000,a:v?.02:.003,d:v?.17:.05,g:.3});},[0,1]],
    pipe:[1.2,1,(K,t)=>{const w=K.gain(.8,K.wet);K.tone(t,{f:172,f2:165,a:.002,d:.34,g:.7,to:w});K.tone(t,{f:172*2.76,a:.001,d:.12,g:.2,to:w});K.nz(t,{f:520,q:1.4,d:.035,g:.6,to:w});K.thump(t,130,.12,.4,w);}],                      // the ball return, struck like a drum: it sounds E3
    clank:[1.9,2,(K,t)=>{K.iron(t,330,.55,.3,K.wet);K.iron(t+.07,247,.4,.18,K.wet);K.thump(t,95,.14,.4,K.wet);}],
    wash:[2.4,2,(K,t)=>{K.nz(t,{ft:'highpass',f:3800,a:.004,d:1.7,g:.24,to:K.wet});K.nz(t,{f:2400,q:.6,d:.5,g:.2,to:K.wet});for(let i=0;i<9;i++)K.pin(t+.02+i*.055+hash(i,3)*.03,.2*(1-i/11),{k:.8+hash(i,5)*.7,to:K.pan(hash(i,9)*1.6-.8,K.wet)});}],
    lift:[2.4,2,(K,t)=>{K.nz(t,{ft:'highpass',f:2600,a:.004,d:2,g:.22,to:K.wet});K.bell(t,{f:hz(76),r:1.41,idx:2,d:1.6,g:.08,to:K.wet});K.pin(t,.2,{to:K.wet});},null,true],
    toll:[3.1,2,(K,t)=>{const f=hz(52);K.bell(t,{f,r:1.41,idx:2.2,d:2.6,g:.3,to:K.wet});K.bell(t,{f:f*2.4,r:1.41,idx:1.1,d:1.4,g:.09,to:K.wet});K.tone(t,{f:f/2,a:.004,d:2,g:.2,to:K.wet});K.nz(t,{f:1500,d:.02,g:.2,to:K.wet});}],
    bassn:[.48,1,(K,t,v)=>{const f=hz(v),b=K.drive(2.4,K.filt('lowpass',2600,.5));const lp=K.ac.createBiquadFilter();lp.type='lowpass';lp.Q.value=2.2;lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(420,t+.2);lp.connect(b);
      K.tone(t,{type:'sawtooth',f,a:.004,hold:.1,d:.32,g:.4,to:lp});K.tone(t,{type:'square',f:f*1.004,a:.004,hold:.08,d:.26,g:.2,to:lp});K.tone(t,{f,a:.004,hold:.1,d:.34,g:.4});K.nz(t,{f:1900,q:1,d:.012,g:.1,to:b});},[28,34,40,46]],
    vibe:[1.2,1,(K,t)=>{K.bell(t,{f:hz(72),r:4,idx:.5,a:.003,d:1.1,g:.5});K.nz(t,{f:2600,q:2,d:.01,g:.08});}],
    tumble:[2.4,2,(K,t)=>{for(let i=0;i<14;i++)K.pin(t+E*4*Math.pow(i/14,.86),.1+.012*i,{k:1.25-.045*i,to:K.pan((i%2?1:-1)*(.2+.045*i),K.wet)});}],
    groan:[4.4,2,(K,t)=>{K.throat(t,{f:41.2,pts:[[1.6,43.65],[3.4,41.2]],fry:19,v0:0,v1:.45,a:1.1,hold:1,d:1.5,g:.5,to:K.wet});}],
    // ===== the cutscene =====
    // the neon stutters: a B hum that catches, five uneven times
    flicker:[.95,1,(K,t)=>{const g=K.gain(0,K.wet),P=[[0,.05],[.085,.03],[.15,.09],[.31,.035],[.4,.16]];const lp=K.filt('lowpass',3400,.8,g);[[123.5,.3],[247,.22],[494.6,.1]].forEach(([f,a])=>K.tone(t,{type:'square',f,a:.002,hold:.6,d:.05,g:a,to:lp}));K.nz(t,{f:5200,q:.8,a:.002,hold:.6,d:.05,g:.13,to:g});
      for(const [dt,L] of P){g.gain.setValueAtTime(0,t+dt);g.gain.linearRampToValueAtTime(.55,t+dt+.002);g.gain.setValueAtTime(.55,t+dt+L);g.gain.linearRampToValueAtTime(0,t+dt+L+.006);K.nz(t+dt,{ft:'highpass',f:3500,d:.012,g:.35,to:K.wet});}K.tone(t+.56,{f:494,f2:123,slide:.1,a:.002,d:.12,g:.06,to:K.wet});}],
    // the seam of light: something wet breathing in, and out
    seam:[3,2,(K,t)=>{K.nz(t,{f:420,pts:[[.8,1050],[1.7,330]],q:1.6,a:.7,hold:.12,d:1.1,g:.5,to:K.wet});K.nz(t,{f:1900,pts:[[.8,3000],[1.7,1500]],q:2,a:.7,hold:.1,d:.9,g:.1,to:K.wet});
      K.pad(t,'oh',52,1.3,.4,{a:.75,r:.7,to:K.wet});K.pad(t,'oh',53,1.1,.22,{a:.95,r:.6,to:K.wet});for(let i=0;i<15;i++){const f=340+hash(i,1)*700;K.tone(t+.12+i*.1+hash(i,2)*.07,{f,f2:f*(1.7+hash(i,4)),slide:.03,a:.004,d:.034,g:.05+.07*hash(i,3),to:K.pan(hash(i,6)*1.4-.7,K.wet)});}}],
    // the boards ripple like piano keys, balls go uphill, and the cup goes over
    tilt:[3.2,2,(K,t)=>{const N=[76,74,72,71,69,67,65,64,65,67,69,71,72,74,76,77,79,81];let tt=t;N.forEach((m,i)=>{const p=K.pan(-.8+1.6*(i<8?i/7:1-(i-8)/9),K.wet),f=hz(m);K.tone(tt,{f,a:.002,d:.22,g:.24,to:p});K.tone(tt,{f:f*3.93,a:.001,d:.05,g:.09,to:p});K.nz(tt,{f:900+60*i,q:1.4,d:.025,g:.3,to:p});tt+=.092-.0025*i;});
      K.nz(t,{ft:'lowpass',f:200,pts:[[1.3,620]],a:1,d:.4,g:.45});K.tone(t+.1,{type:'sawtooth',f:62,pts:[[1.2,98]],a:.5,hold:.3,d:.5,g:.12,lp:500,to:K.wet});
      [[1.42,1],[1.6,.5],[1.71,.35],[1.79,.22]].forEach(([dt,g])=>K.iron(t+dt,587,.5*g+.1,.3*g,K.wet));}],
    // time runs backwards: a pin's own chime, turned round. args.n takes it down the scale, pin by pin
    reverse:[1.05,2,(K,t)=>{K.pin(t,.4,{to:K.wet});K.bell(t,{f:hz(76),r:4,idx:.6,d:.6,g:.22,to:K.wet});K.bell(t,{f:hz(71),r:2.76,idx:.7,d:.5,g:.12,to:K.wet});},null,true],
    // the notebook drops and its pages go, faster and faster, back to the first
    notebook:[2.5,1,(K,t)=>{K.thump(t,140,.1,.5,K.wet);K.nz(t,{ft:'lowpass',f:900,d:.05,g:.5,to:K.wet});let g=.15,tt=t+.16;for(let i=0;i<19;i++){const f=2100+hash(i,2)*1500;K.nz(tt,{f,f2:f*.55,q:.9,a:.012,d:.045,g:.34,to:K.wet});K.nz(tt+.02,{ft:'highpass',f:4200,d:.012,g:.12,to:K.wet});tt+=g;g=Math.max(.036,g*.86);}
      K.nz(tt+.03,{f:1300,q:.7,d:.05,g:.6,to:K.wet});K.thump(tt+.03,175,.08,.35,K.wet);}],
    // the lane tears along the line
    split:[3.2,2,(K,t)=>{const d=K.gain(.7,K.drive(2.6,K.wet)),x=t+.05;for(let i=0;i<3;i++)K.pin(t+i*.02,.3,{k:.9-.2*i,to:d});K.tone(x,{f:150,f2:41.2,slide:.2,a:.002,hold:.05,d:.8,g:.9,to:d});K.tone(x,{type:'sawtooth',f:82.4,f2:41.2,slide:.5,a:.002,d:1,g:.4,lp:900,lp2:160,to:d});
      K.nz(x,{ft:'lowpass',f:6500,f2:500,a:.002,d:.5,g:.9,to:d});[52,53,59].forEach(m=>K.tone(x,{type:'sawtooth',f:hz(m),a:.003,d:.9,g:.13,lp:2600,lp2:300,to:K.wet}));
      K.nz(x+.1,{f:900,pts:[[.5,2100],[1.25,420]],q:.8,a:.3,hold:.2,d:.8,g:.42,to:d});let tt=x+.12,g=.035;for(let i=0;i<24&&tt<x+1.5;i++){K.pin(tt,.34*(1-i/32),{k:.5+.6*hash(i,8),to:K.pan(hash(i,3)*1.7-.85,K.wet)});tt+=g*(.7+.6*hash(i,2));g*=1.07;}}],
    // the ground goes: the air rushes past
    fall:[3.7,2,(K,t)=>{K.nz(t,{f:300,pts:[[.7,1500],[3.6,520]],q:.8,a:.5,hold:.6,d:2.4,g:.75,to:K.pan(-.35,K.wet)});K.nz(t,{f:420,pts:[[.9,2100],[3.6,640]],q:1.1,a:.6,hold:.5,d:2.4,g:.55,to:K.pan(.4,K.wet)});
      [76,64,52].forEach((m,i)=>K.tone(t,{type:'triangle',f:hz(m),pts:[[3.4,hz(m-17)]],a:.15,hold:.8,d:2.4,g:[.05,.1,.14][i],vib:[5.5,35],to:K.wet}));}],
    // the alleys under the alley go by, each in its own voice, and each drops in pitch as it passes. args.i: 0 seventies, 1 twenties, 2 tavern, 3 crypt, 4 stones. Together they walk down A, G, F, E
    strata:[2.4,2,(K,t,v)=>{const x=t+.34,g=K.gain(0,K.wet);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(1,x);g.gain.exponentialRampToValueAtTime(.08,t+1.25);g.gain.linearRampToValueAtTime(0,t+1.5);const dop=(m,o,d)=>K.tone(t,Object.assign({f:hz(m)*1.06,pts:[[.26,hz(m)*1.05],[.46,hz(m)],[1.4,hz(m)*.985]],a:.03,hold:.9,d:.4,to:g},o));
      K.nz(t,{f:700,pts:[[.34,2400-300*v],[1,420]],q:.9,a:.3,d:.6,g:.42,to:K.wet});
      if(v===0){const w=K.filt('bandpass',500,2.4,K.gain(4.4,g));w.frequency.setValueAtTime(450,t);[0,1,2,3].forEach(i=>{w.frequency.exponentialRampToValueAtTime(1900,t+i*.28+.12);w.frequency.exponentialRampToValueAtTime(480,t+i*.28+.27);});[57,60,64,67].forEach(m=>dop(m,{type:'sawtooth',g:.13,to:w}));[0,.28,.42,.7].forEach(dt=>K.nz(t+dt,{ft:'highpass',f:5200,d:.04,g:.16,to:g}));dop(45,{type:'triangle',g:.1});}
      if(v===1){[55,59,62,64].forEach((m,i)=>[0,.17,.34,.42,.6,.78].forEach(dt=>K.tone(t+dt+i*.004,{type:'sawtooth',f:hz(m+12)*(dt<.3?1.05:1),a:.001,d:.1,g:.24,lp:4200,lp2:800,to:g})));const mu=K.filt('bandpass',1500,3,K.gain(4.6,g));dop(79,{type:'sawtooth',g:.09,vib:[6,40],to:mu});dop(43,{type:'triangle',g:.08});}
      if(v===2){[53,57,60,65,72].forEach(m=>[-9,8].forEach(det=>dop(m,{type:'square',g:.055,det,lp:2600,vib:[4.6,9]})));dop(41,{type:'triangle',g:.1});[.2,.5].forEach(dt=>K.iron(t+dt,1175,.16,.08,g));[.3,.36,.44].forEach(dt=>K.pin(t+dt,.18,{k:.9,to:g}));}
      if(v===3){[40,47,52,59,64].forEach((m,i)=>K.pad(t,'oh',m,1.1,.62-.06*i,{a:.25,r:.3,to:g,bend:[[.26,90],[.46,0],[1.2,-15]]}));K.bell(x,{f:hz(64),r:1.41,idx:1.4,d:1.6,g:.16,to:K.wet});}
      if(v===4){[0,.22,.4,.52].forEach((dt,i)=>{K.tone(t+dt,{f:210-8*i,a:.001,d:.07,g:.6,to:g});K.nz(t+dt,{f:640,q:2.4,d:.045,g:1,to:g});K.nz(t+dt,{f:2300,q:2,d:.02,g:.5,to:g});});K.thump(x,72,.4,.8,g,38);dop(76,{g:.12,vib:[5,30]});dop(76,{f:hz(76)*1.05,type:'triangle',g:.05,vib:[5,30]});K.nz(t,{f:1320,q:14,a:.2,hold:.6,d:.4,g:.6,to:g});K.throat(t+.1,{f:41.2,a:.3,hold:.4,d:.6,g:.25,v1:.3,to:g});}},[0,1,2,3,4]],
    // the black water shuts over you
    plunge:[1.4,2,(K,t)=>{K.nz(t,{ft:'lowpass',f:9000,pts:[[.12,2400],[.6,260],[1.6,90]],a:.002,hold:.05,d:1.4,g:1.05,to:K.dry});K.nz(t,{ft:'highpass',f:2500,d:.16,g:.4});K.tone(t,{f:105,f2:31,slide:.4,a:.002,hold:.1,d:1.1,g:.9});K.tone(t,{f:210,f2:70,slide:.3,a:.002,d:.4,g:.35});
      for(let i=0;i<30;i++){const f=170+hash(i,3)*380,q=i/30;K.tone(t+.14+.95*Math.pow(q,1.3)+hash(i,5)*.05,{f,f2:f*1.9,slide:.07,a:.008,d:.07,g:.13*(1-q*.85),lp:900,to:K.pan(hash(i,2)*1.6-.8,K.dry)});}}],
    // thousands of pins hang in the dark: a few of them ring, a long way off
    drift:[5.6,2,(K,t)=>{K.pad(t,'oh',40,3.2,.22,{a:1.4,r:1.6,lp:500});K.pad(t,'oh',47,3,.12,{a:1.7,r:1.5,lp:500});[[.35,88],[.95,83],[1.5,91],[2.3,86],[2.75,95],[3.5,88],[4,84]].forEach(([dt,m],i)=>{K.bell(t+dt,{f:hz(m),r:2.76,idx:.35,a:.006,d:1.3,g:.05,to:K.pan((i%2?1:-1)*(.3+.08*i),K.wet)});});}],
    // everything is drawn away; then nothing at all (playing it also stops every other sound of the god)
    hush:[.42,1,(K,t)=>{K.nz(t,{f:500,pts:[[.36,3200]],q:1.1,a:.34,d:.03,g:.24});K.tone(t,{f:164.8,f2:329.6,a:.33,d:.03,g:.06});}],
    // IT OPENS. The hit, then the lid: the whole choir, iron, wood and the throat behind one filter that opens with the eye
    open:[5.9,2,(K,t)=>{const m=K.gain(.6,K.drive(1.7,K.wet)),lid=K.filt('lowpass',300,1.1,K.wet),L=lid.frequency,x=t+.62;L.setValueAtTime(260,t);L.exponentialRampToValueAtTime(420,t+.26);L.exponentialRampToValueAtTime(9500,x);L.setValueAtTime(9500,t+2.2);L.exponentialRampToValueAtTime(500,t+5.2);
      // the blow: every pin in the dark struck at once
      K.tone(t,{f:190,f2:41.2,slide:.15,a:.001,hold:.06,d:.75,g:1,to:m});K.tone(t,{f:392,f2:82.4,slide:.12,a:.001,d:.34,g:.5,to:m});K.nz(t,{ft:'lowpass',f:9000,f2:400,a:.001,d:.3,g:.9,to:m});K.nz(t,{ft:'highpass',f:2600,d:.05,g:.5,to:m});for(let i=0;i<12;i++)K.pin(t+i*.008,.34,{k:.5+.09*i,ring:.16,to:K.pan(i/6-.92,m)});K.iron(t,165,.9,.3,m);
      // the lid: the choir, the horns and the low strings rise behind it as it lifts
      [[28,.2],[40,.26],[47,.22]].forEach(([n,g])=>K.pad(t+.17,'bow',n,2.45,g,{a:.45,r:1.9,to:lid}));[[40,.22],[52,.3],[59,.3],[64,.34],[65,.1],[71,.32],[76,.32],[83,.12]].forEach(([n,g],i)=>K.pad(t+.17,'choir',n,2.55,g,{a:.47,r:2.1,to:K.pan((i%2?1:-1)*.1*i,lid)}));
      [[52,.24],[59,.24],[64,.22],[71,.16]].forEach(([n,g])=>K.pad(t+.22,'horn',n,2,g,{a:.4,r:1.6,to:lid}));K.throat(t+.2,{f:41.2,pts:[[.45,55],[3.1,38.9]],a:.45,hold:1,d:1.6,v0:0,v1:1,fry:23,g:.26,to:K.wet});
      let tt=t+.14,g=.09;for(let i=0;i<44&&tt<t+2.9;i++){K.pin(tt,.06+.13*Math.min(1,(tt-t)/.6),{k:.8+.5*Math.abs(Math.sin(i*.7)),to:K.pan(Math.sin(i*.9)*.9,K.wet)});tt+=g;g=tt<x?Math.max(.034,g*.84):g*1.08;}                          // the iris turns like a wheel, lane after lane, quickest as it catches the light
      // wide open
      K.thump(x,132,.7,.8,m,41);K.nz(x,{ft:'highpass',f:3800,a:.004,d:2.1,g:.24,to:K.wet});K.nz(x,{f:2300,q:.6,d:.4,g:.3,to:K.wet});K.bell(x,{f:hz(76),r:1.41,idx:1.8,d:2.6,g:.14,to:K.wet});K.bell(x,{f:hz(64),r:1.41,idx:2.4,d:3,g:.2,to:K.wet});}],
    // it looks at you
    roar:[3.6,2,(K,t)=>{const m=K.gain(.9,K.wet);K.throat(t,{f:55,pts:[[.35,82.4],[1.3,73.4],[2.7,38]],a:.12,hold:1.1,d:1.5,v0:.1,v1:1,fry:31,g:.6,to:m});K.throat(t+.04,{f:82.4,pts:[[.35,123],[1.3,110],[2.7,55]],a:.2,hold:.8,d:1.3,v0:.3,v1:1,fry:37,g:.3,to:m});K.nz(t,{f:500,pts:[[.5,1300],[2.4,260]],q:.8,a:.2,hold:.7,d:1.4,g:.4,to:m});K.tone(t,{f:62,f2:33,a:.08,hold:.5,d:1.1,g:.2,to:m});}],
    // a pin comes down out of the dark and stands. args.n: higher as they come; args.last: the last one shakes the lane
    land:[1.5,1,(K,t,v)=>{K.pin(t,v?.6:.5,{k:v?.7:1,ring:.14,to:K.wet});K.thump(t,v?98:120,v?.55:.2,v?1:.7,K.wet,v?36:55);K.nz(t,{ft:'lowpass',f:1600,d:.06,g:.6,to:K.wet});K.tone(t,{type:'triangle',f:hz(64),a:.002,d:v?.8:.26,g:.17,to:K.wet});K.tone(t,{f:hz(76),a:.001,d:.08,g:.08,to:K.wet});if(v)K.nz(t,{ft:'lowpass',f:2600,f2:200,d:.7,g:.5,to:K.wet});},[0,1]],
    title:[4.7,2,(K,t)=>{const m=K.gain(.6,K.drive(2,K.wet));K.tone(t,{f:170,f2:41.2,slide:.13,a:.001,hold:.06,d:1,g:.9,to:m});K.nz(t,{f:1500,q:.7,d:.06,g:.5,to:m});K.nz(t,{ft:'lowpass',f:5200,f2:260,d:.5,g:.6,to:m});K.pin(t,.5,{k:.5,ring:.3,to:m});K.pin(t+.012,.4,{k:.72,ring:.2,to:m});
      [[28,.16],[40,.3],[47,.3]].forEach(([n,g])=>K.pad(t,'bow',n,1.2,g,{a:.01,r:2.2,to:m}));[[40,.3],[47,.26],[52,.28],[59,.24],[64,.22]].forEach(([n,g])=>K.pad(t,'horn',n,1,g,{a:.02,r:1.8,lp:3200,lp2:500,to:m}));[[52,.2],[59,.2],[64,.2]].forEach(([n,g])=>K.pad(t,'choir',n,1.6,g,{a:.05,r:2.2,to:K.wet}));
      const f=hz(52);K.bell(t,{f,r:1.41,idx:2.4,d:3.8,g:.3,to:K.wet});K.bell(t,{f:f*2.4,r:1.41,idx:1.2,d:2,g:.09,to:K.wet});}],
    // ===== the fight =====
    // the red line climbs a row: stone hauled up a semitone on a ratchet, and it locks
    climb:[2.5,2,(K,t)=>{const m=K.gain(.8,K.drive(2,K.wet));for(let i=0;i<8;i++){const x=t+i*.082;K.iron(x,300*Math.pow(2,i/24),.05,.2,K.wet);K.nz(x,{f:700+50*i,q:1.6,d:.03,g:.35,to:K.wet});}
      [[40,41],[47,48],[28,29]].forEach(([a,b],i)=>K.tone(t,{type:'sawtooth',f:hz(a),pts:[[.62,hz(b)]],a:.1,hold:.55,d:.35,g:[.13,.12,.05][i],lp:1800,to:m}));K.nz(t,{ft:'lowpass',f:240,pts:[[.62,560]],a:.3,hold:.3,d:.1,g:.5,to:m});
      const x=t+.7;K.thump(x,104,.42,1,m,43.6);K.pin(x,.8,{k:.7,ring:.12,to:K.wet});K.iron(x,349,.5,.5,K.wet);}],
    // a pin goes to the god: its own bright note is bent down and swallowed
    goblack:[2.2,2,(K,t)=>{K.pin(t,.16,{to:K.wet});const f=K.filt('lowpass',7000,.8,K.wet);f.frequency.setValueAtTime(7000,t+.05);f.frequency.exponentialRampToValueAtTime(260,t+.62);[[84,0],[81,.09],[76,.18]].forEach(([m,dt],i)=>{K.bell(t+dt,{f:hz(m),f2:hz(m-(i===2?11:3)),slide:.5,r:4,idx:.6,a:.002,d:i===2?.6:.3,g:.24,to:f});});
      K.nz(t+.1,{f:2600,pts:[[.5,240]],q:1.3,a:.35,d:.12,g:.3,to:K.wet});K.thump(t+.58,96,.34,.75,K.wet,41);K.tone(t+.58,{type:'sawtooth',f:hz(41),a:.004,d:.42,g:.2,lp:600,to:K.wet});K.tone(t+.58,{type:'sawtooth',f:hz(40),a:.004,d:.42,g:.16,lp:600,to:K.wet});K.pin(t+.58,.18,{k:.55,to:K.wet});}],
    // it winds up: a breath drawn in from everywhere, and something heavy turning
    wind:[2.1,2,(K,t)=>{K.nz(t,{f:240,pts:[[1.1,1700]],q:1.3,a:1.02,d:.14,g:.75,to:K.wet});K.nz(t,{f:120,pts:[[1.1,420]],q:.9,a:1,d:.16,g:.6,to:K.wet});K.throat(t,{f:36,pts:[[1.1,49]],a:.95,hold:.06,d:.16,v0:0,v1:.8,fry:17,g:.3,to:K.wet});let x=t,g=.17;for(let i=0;i<13&&x<t+1.08;i++){K.nz(x,{f:900,q:3,d:.02,g:.14+.02*i,to:K.wet});K.tone(x,{f:220+14*i,a:.001,d:.03,g:.05+.008*i,to:K.wet});x+=g;g*=.88;}}],
    // the great ball rolls up the lane at you. args.dur: how long until it is past (1.25)
    bowlback:[2.9,2,(K,t)=>{K.thump(t,92,.4,.9,K.wet,36);K.pin(t,.2,{k:.5,to:K.wet});const am=K.gain(.75,K.drive(1.8,K.wet)),lf=K.ac.createOscillator(),lg=K.gain(.3,am.gain);lf.frequency.setValueAtTime(6,t);lf.frequency.linearRampToValueAtTime(13,t+1.36);lf.connect(lg);lf.start(t);lf.stop(t+2.6);
      K.nz(t+.04,{ft:'lowpass',f:190,pts:[[1.18,900],[1.85,240]],a:1.12,hold:.1,d:.6,g:.95,to:am});K.nz(t+.04,{f:300,pts:[[1.18,820],[1.85,240]],q:1.8,a:1.12,hold:.1,d:.55,g:.8,to:am});K.tone(t+.04,{type:'sawtooth',f:82.4,pts:[[1.18,110],[1.5,87.3]],a:1.08,hold:.13,d:.5,g:.26,lp:900,to:am});
      let x=t+.12,g=.12;for(let i=0;i<20&&x<t+1.36;i++){K.nz(x,{f:1500,q:1.5,d:.014,g:.1+.02*i,to:K.wet});K.tone(x,{f:310+9*i,a:.001,d:.03,g:.05+.012*i,to:K.wet});x+=g;g*=.93;}}],
    // it goes through your pins
    crush:[2,2,(K,t,v)=>{const m=K.gain(.7,K.drive(2.8,K.wet)),k=v?.84:1;K.thump(t,140*k,.32,.9,m,46);K.nz(t,{ft:'lowpass',f:4600,f2:500,d:.24,g:1,to:m});K.nz(t,{f:1500,q:.6,d:.1,g:.6,to:m});[0,.016,.035,.06,.095,.14].forEach((dt,i)=>K.pin(t+dt,.34-.035*i,{k:k*(.62+.13*((i*3)%4)),ring:.05,to:K.pan((i%2?1:-1)*.14*i,m)}));
      for(let i=0;i<12;i++)K.nz(t+.05+i*.027+hash(i,v)*.02,{f:1500+hash(i,4)*2600,q:3,d:.018,g:.3*(1-i/13),to:K.pan(hash(i,6)*1.6-.8,K.wet)});K.tone(t+.03,{type:'sawtooth',f:hz(53),f2:hz(40),slide:.4,a:.003,d:.45,g:.24,lp:1100,to:K.wet});},[0,1]],
    // a pin of yours leaps into the ball. args.n: up the ladder, one after another
    gather:[1.3,1,(K,t,v)=>{const f=hz(72+12*v);K.nz(t,{f:600,pts:[[.1,3200]],q:1.4,a:.08,d:.04,g:.3,to:K.wet});K.pin(t,.1,{k:1.1,to:K.wet});const x=t+.095;K.tone(x,{type:'triangle',f,a:.002,d:.24,g:.3-.05*v,to:K.wet});K.bell(x,{f,r:4,idx:.7-.15*v,d:.42,g:.16,to:K.wet});K.tone(x,{f:f/2,a:.002,d:.12,g:.14,to:K.wet});K.thump(x,190,.06,.2,K.wet);},[0,1,2]],
    // YOUR BALL HITS THE EYE. 1 the pupil, .5 the iris, .25 the white. The strike of strikes: the hit, the iron and glass of the eye giving way, the whole band's chord in the alley's own key
    // (not the god's), a run up the ladder, and the god crying out underneath as the rack keeps falling
    blow:[[4.2,2.6,2.3],2,(K,t,v)=>{const big=v===1,mid=v===.5,q=big?1:mid?.72:.5,m=K.gain(.75,K.drive(2.6,K.wet));
      K.nz(t,{ft:'highpass',f:2200,d:.03,g:.7*q,to:m});K.tone(t,{f:big?230:180,f2:big?43.6:55,slide:.15,a:.001,hold:big?.05:.02,d:big?.6:mid?.34:.22,g:1*q+.1,to:m});K.tone(t,{type:'square',f:620,f2:72,slide:.13,a:.001,d:.2,g:.34*q,lp:3600,to:m});K.nz(t,{f:1300,q:.6,d:.09,g:.6*q,to:m});
      [0,.007,.016,.029,.045,.066].slice(0,big?6:mid?4:2).forEach((dt,i)=>K.pin(t+dt,(.56-.05*i)*q,{k:.7+.16*((i*2)%5),ring:.12,to:K.pan((i%2?1:-1)*.13*i,m)}));
      if(!big&&!mid){K.nz(t,{ft:'lowpass',f:1800,f2:500,d:.16,g:.9,to:m});K.nz(t,{f:1250,q:.8,d:.06,g:.7,to:K.wet});K.tone(t+.02,{type:'triangle',f:hz(69),a:.002,d:.2,g:.2,to:K.wet});K.tone(t+.02,{type:'triangle',f:hz(57),a:.002,d:.3,g:.36,to:K.wet});K.tone(t+.02,{type:'triangle',f:hz(64),a:.002,d:.24,g:.18,to:K.wet});K.throat(t+.05,{f:55,f2:41,a:.04,hold:.08,d:.35,g:.2,to:K.wet});return;}
      for(let i=0;i<(big?26:10);i++){const f=1700+hash(i,2)*4200;K.bell(t+.012+Math.pow(i/26,1.5)*.9,{f,r:2.76,idx:1.3,d:.09+.2*hash(i,3),g:.055*(1-i/34),to:K.pan(hash(i,5)*1.8-.9,K.wet)});}                          // the glass of it
      if(big)K.iron(t,262,.9,.3,K.wet);
      const c=t+(big?.15:.07),ch=big?[36,48,55,60,64,67,72,76]:[45,57,60,64,69];                                                                                                           // the alley's chord: C for the pupil, A minor for the iris
      ch.forEach((n,i)=>{K.pad(c,'organ',n,big?.9:.3,(n<48?.045:.08)*q,{a:.012,r:big?1.9:.6,to:K.wet});if(n>=48)K.tone(c,{type:'sawtooth',f:hz(n),det:i%2?6:-6,a:.003,hold:big?.12:.05,d:big?.7:.35,g:.1*q,lp:6500,lp2:900,to:m});});
      if(big){[52,55,60,64,67,72,76].forEach((n,i)=>K.pad(c+.02,'choir',n,1.1,.1,{a:.2,r:2,to:K.pan((i%2?1:-1)*.12*i,K.wet)}));[[48,.1],[55,.12],[60,.15],[67,.14],[72,.13]].forEach(([n,g])=>K.pad(c,'horn',n,.45,g,{a:.015,r:1.2,lp:6000,lp2:900,to:K.wet}));}
      const run=big?11:5;for(let i=0;i<run;i++){const last=i===run-1,x=c+.1+i*(big?.052:.05);K.bell(x,{f:lad(big?i:i+2),r:4,idx:.9,d:last?1.6:.34,g:(big?.23:.14)+.014*i,to:K.pan(i/run-.45,K.wet)});if(last){K.bell(x,{f:lad(big?i+2:i+4),r:3.5,idx:.8,d:1.5,g:.09,to:K.wet});K.nz(x,{ft:'highpass',f:6000,a:.02,d:1.1,g:.07,to:K.wet});}}
      if(big){const y=c+.72;K.thump(y,130,.42,.6,m,49);K.nz(y,{ft:'highpass',f:3600,a:.003,d:1.7,g:.2,to:K.wet});for(let i=0;i<22;i++)K.pin(t+.3+1.9*Math.pow(i/22,1.25),.2*(1-i/30),{k:.75+.6*hash(i,9),to:K.pan(hash(i,1)*1.8-.9,K.wet)});}
      K.throat(t+.12,{f:big?98:73,pts:big?[[.3,147],[1.1,110],[2.6,36]]:[[.2,98],[.9,41]],a:.08,hold:big?.7:.15,d:big?1.7:.7,v0:.6,v1:1,fry:41,g:.24*q,to:K.wet});},[1,.5,.25]],
    // the ball goes by it into the dark, and it breathes out
    miss:[2.6,2,(K,t)=>{K.nz(t,{f:1500,pts:[[.5,380],[1.1,160]],q:1,a:.05,hold:.08,d:.95,g:.6,to:K.pan(.4,K.wet)});K.tone(t,{f:hz(64),pts:[[1,hz(52)]],a:.03,d:1,g:.12,to:K.wet});[[.42,55],[.72,46.2]].forEach(([dt,f])=>K.throat(t+dt,{f,f2:f*.86,a:.05,hold:.05,d:.3,v0:.2,v1:.4,fry:21,g:.36,to:K.wet}));}],
    // a pin of yours comes home: goblack run the other way. The dark note opens, climbs, and it stands up in the light with the organ under it. args.n: the more, the higher.
    freed:[2.6,2,(K,t,v)=>{K.nz(t,{f:260,pts:[[.2,3400]],q:1.3,a:.17,d:.06,g:.3,to:K.wet});K.tone(t,{type:'triangle',f:hz(41),pts:[[.2,hz(60)]],a:.05,hold:.1,d:.12,g:.24,to:K.wet});const x=t+.19;K.pin(x,.36,{ring:.1,to:K.wet});K.thump(x,150,.09,.4,K.wet);
      [[76,79,84],[79,84,88],[84,88,91]][v].map((m,i)=>[m,i*.075]).forEach(([m,dt],i)=>{K.bell(x+dt,{f:hz(m),r:4,idx:.8,d:i===2?1.4:.5,g:.24,to:K.wet});K.tone(x+dt,{type:'triangle',f:hz(m-12),a:.002,d:.3,g:.12,to:K.wet});});[48,55,60,64,67].forEach(m=>K.pad(x,'organ',m,.45,.2,{a:.05,r:.9,to:K.wet}));[60,64,67,72].forEach(m=>K.pad(x+.03,'choir',m,.5,.12,{a:.12,r:1,to:K.wet}));K.nz(x+.15,{ft:'highpass',f:6000,a:.03,d:.7,g:.05,to:K.wet});},[0,1,2]],
    // a third of its life gone: it cries out
    wound:[3,2,(K,t)=>{const m=K.gain(1,K.wet);K.throat(t,{f:98,pts:[[.16,175],[.6,139],[1.7,49]],a:.05,hold:.55,d:1.1,v0:.5,v1:1,fry:43,g:.62,to:m});K.throat(t+.03,{f:49,pts:[[.16,87],[.6,69],[1.7,36]],a:.05,hold:.5,d:1.1,v0:0,v1:.8,fry:29,g:.36,to:m});[89,88,84].forEach((n,i)=>K.bell(t+i*.05,{f:hz(n),f2:hz(n-3),r:2.76,idx:1.8,d:.7,g:.09,to:K.wet}));K.thump(t,120,.4,.6,K.wet,40);}],
    // the last ball. It sinks from E to nothing, the lid comes down, and every pin it ever took goes up past you; the chord they find is C
    die:[10.8,2,(K,t)=>{const m=K.gain(.7,K.drive(2.2,K.wet));K.tone(t,{f:200,f2:41,slide:.25,a:.001,hold:.08,d:1.1,g:1,to:m});K.nz(t,{ft:'lowpass',f:7000,f2:200,d:1.2,g:.7,to:m});for(let i=0;i<8;i++)K.pin(t+i*.012,.34,{k:.5+.09*i,ring:.15,to:K.pan(i/4-.9,m)});
      K.throat(t+.04,{f:110,pts:[[.4,165],[1.4,98],[4.2,26]],a:.06,hold:1.6,d:2.6,v0:1,v1:.5,fry:39,g:.5,to:m});K.throat(t+.1,{f:55,pts:[[.4,82.4],[1.4,49],[4.2,24]],a:.1,hold:1.6,d:2.4,v0:.4,v1:.7,fry:25,g:.2,to:m});[[40,41],[47,48],[52,53]].forEach(([a])=>K.pad(t+.1,'horn',a,2.4,.26,{a:.05,r:1.6,lp:3000,lp2:220,bend:[[.8,30],[3.6,-700]],to:m}));
      const y=t+3.35;K.thump(y,96,.7,1,m,36);K.nz(y,{f:1100,q:.7,d:.07,g:.6,to:m});K.pin(y,.4,{k:.42,ring:.3,to:K.wet});K.nz(y,{ft:'lowpass',f:900,f2:120,d:.8,g:.6,to:m});                                                         // the lid
      for(let i=0;i<46;i++){const u=i/46,x=t+3.7+3.1*Math.pow(u,.8),d=Math.floor(u*13)+(i*7)%4;K.bell(x,{f:lad(d),r:4,idx:.7,d:.7,g:.045+.05*u,to:K.pan(hash(i,4)*1.8-.9,K.wet)});if(i%3===0)K.pin(x,.1,{k:1+.4*hash(i,2),to:K.pan(hash(i,8)*1.8-.9,K.wet)});}   // the pins going up
      const c=t+5.2;[[65,0],[69,0],[72,0],[53,0]].forEach(([n])=>K.pad(t+3.9,'choir',n,1.2,.17,{a:.8,r:.5,to:K.wet}));[36,48,55,60,64,67,72,76].forEach((n,i)=>{K.pad(c,'organ',n,2.7,.17,{a:.2,r:2.2,to:K.wet});if(n>=48)K.pad(c,'choir',n,2.9,.25,{a:.3,r:2.2,to:K.pan((i%2?1:-1)*.12*i,K.wet)});});
      [[48,.22],[55,.2],[60,.2],[64,.16]].forEach(([n,g])=>K.pad(c,'horn',n,2.2,g,{a:.1,r:2,lp:2600,to:K.wet}));K.thump(c,110,.7,.5,K.wet,65);K.nz(c,{ft:'highpass',f:4600,a:.06,d:2.4,g:.12,to:K.wet});}]
  };
  // ===== the ending =====
  Object.assign(DEF,{
    rise:[5.4,2,(K,t)=>{K.nz(t,{f:220,pts:[[4,1500]],q:.8,a:2.6,hold:.6,d:1.8,g:.4,to:K.wet});[[40,48],[47,55],[52,60],[59,67],[64,76]].forEach(([a,b],i)=>K.pad(t,'choir',a,3.9,.06,{a:2,r:1.2,bend:[[3.6,(b-a)*100]],to:K.pan((i%2?1:-1)*.15*i,K.wet)}));for(let i=0;i<22;i++){const x=t+.1+i*.19;K.iron(x,196,.04,.05,K.wet);K.nz(x,{f:1400,q:2,d:.015,g:.07,to:K.wet});}}],
    lamp:[2,1,(K,t)=>{K.nz(t,{f:900,q:1.5,d:.025,g:.5,to:K.wet});K.thump(t,150,.06,.4,K.wet);K.bell(t+.03,{f:hz(72),r:4,idx:.6,d:1.1,g:.22,to:K.wet});K.bell(t+.06,{f:hz(84),r:2.76,idx:.4,d:.8,g:.07,to:K.wet});K.tone(t+.03,{type:'triangle',f:hz(60),a:.03,hold:.2,d:.7,g:.14,to:K.wet});}],
    burst:[3.4,2,(K,t)=>{const m=K.gain(.7,K.drive(2.4,K.wet));K.thump(t,170,.6,1,m,49);K.nz(t,{ft:'lowpass',f:8000,f2:600,d:.4,g:.9,to:m});for(let i=0;i<18;i++)K.pin(t+Math.pow(i/18,1.6)*1.1,.34*(1-i/24),{k:.55+.6*hash(i,12),to:K.pan(hash(i,13)*1.7-.85,K.wet)});[48,55,60,64,67,72].forEach(n=>{K.pad(t+.03,'organ',n,.7,.11,{a:.02,r:1.4,to:K.wet});K.pad(t+.03,'choir',n,.8,.1,{a:.1,r:1.5,to:K.wet});});K.nz(t,{ft:'highpass',f:4000,a:.003,d:1.3,g:.16,to:K.wet});}],
    cheer:[4,2,(K,t)=>{for(let i=0;i<9;i++){const f=520+190*i,x=t+.16*hash(i,20);K.nz(x,{f,pts:[[.5,f*1.25],[2.6,f*.85]],q:3.2,a:.25+.2*hash(i,21),hold:.5,d:2,g:.42/(1+.12*i),off:hash(i,22)*2.4,to:K.pan(hash(i,23)*1.6-.8,K.wet)});}for(let i=0;i<70;i++){const x=t+.2+2.8*hash(i,24);K.nz(x,{f:1100+900*hash(i,25),q:1.1,d:.018,g:.16*(1-(x-t)/3.6),to:K.pan(hash(i,26)*1.8-.9,K.wet)});}}],
    stand:[1,1,(K,t,v)=>{const f=hz(72+12*v);K.pin(t,.42,{ring:.08,to:K.wet});K.thump(t,140,.08,.4,K.wet);K.tone(t+.004,{type:'triangle',f,a:.002,d:.26,g:.2,to:K.wet});K.bell(t+.004,{f,r:4,idx:.5,d:.4,g:.09,to:K.wet});},[0,1]],
    blink:[2.2,1,(K,t)=>{K.nz(t,{f:700,f2:300,q:2,a:.02,d:.07,g:.9,to:K.wet});K.tone(t,{f:420,f2:900,slide:.04,a:.004,d:.06,g:.34,to:K.wet});K.nz(t+.17,{f:420,f2:800,q:2,a:.03,d:.05,g:.8,to:K.wet});K.thump(t+.02,100,.3,.5,K.wet,49);[52,53].forEach(m=>K.tone(t+.05,{type:'sawtooth',f:hz(m),a:.1,d:1,g:.14,lp:1500,lp2:400,to:K.wet}));}]});
  // how loud each sound of the god is, set against the game's own (measured with offline renders), and which ones make the music step back: [depth, seconds]
  const LV={flicker:0.261,seam:0.329,tilt:0.802,reverse:0.471,notebook:0.848,split:0.499,fall:0.296,strata:0.42,plunge:0.466,drift:0.341,hush:0.567,open:1.5,roar:0.673,land:0.88,climb:0.45,goblack:0.701,wind:0.403,bowlback:0.385,crush:0.962,gather:0.654,blow:0.639,miss:0.911,freed:0.471,wound:0.533,die:0.492,title:0.464,rise:0.641,lamp:0.473,burst:0.616,cheer:0.705,stand:0.92,blink:0.819},
    DUCK={open:[.75,1],blow:[.35,1.1],die:[.12,8],roar:[.5,1.4],wound:[.5,.8],title:[.7,.5],crush:[.5,.5],split:[.7,1],freed:[.6,.7],climb:[.6,.7],goblack:[.6,.6],miss:[.55,1]};
  const MAXV={land:5,stand:5,lamp:3,gather:6,freed:4,goblack:4,crush:3,reverse:5,strata:3},ORDER=[];

  // ---------- getting ready: the voices in a worker, then every sound drawn once into a buffer. Anything asked for early is simply played live ----------
  const baked={};let prepping=null;
  const keyOf=(n,v)=>v==null?n:n+':'+v;
  const lenOf=(n,v)=>{const L=DEF[n][0];return L.length?L[DEF[n][3].indexOf(v)]:L;};
  async function bake(n,v){const k=keyOf(n,v);if(baked[k])return;const D=DEF[n],OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!OC)return;
    const oc=new OC(D[1],Math.ceil(lenOf(n,v)*SR),SR),end=oc.createGain();let z=oc.destination;if(LV[n]!=null)for(const [ty,f,g] of [['highshelf',2400,4],['peaking',700,3],['lowshelf',130,-6],['highpass',34,0]]){const q=oc.createBiquadFilter();q.type=ty;q.frequency.value=f;q.gain.value=g;q.connect(z);z=q;}end.connect(z);D[2](kit(oc,end),.002,v);
    let b=await new Promise((ok,no)=>{oc.oncomplete=e=>ok(e.renderedBuffer);const p=oc.startRendering();if(p&&p.then)p.then(ok,no);});
    for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c),L=d.length;if(D[4])d.reverse();const f=Math.floor(SR*(D[4]?.01:.06)),fi=D[4]?Math.floor(SR*.05):24;for(let i=0;i<f;i++)d[L-1-i]*=i/f;for(let i=0;i<fi;i++)d[i]*=i/fi;}
    baked[k]=b;}
  function voices(){const jobs=[];for(const k in ZONES)for(const z of ZONES[k])if(!pads[k+z])jobs.push([k,z]);const c=ctx();
    return new Promise(done=>{let w=null,left=jobs.length+2,url=null;const fin=()=>{if(w)w.terminate();if(url)URL.revokeObjectURL(url);done();},one=()=>{if(--left<=0)fin();};
      const slow=()=>{if(w)w.terminate();w=null;const step=()=>{const j=jobs.find(([k,z])=>!pads[k+z]);if(!j){roomBuf();return fin();}padBuf(j[0],j[1]);setTimeout(step,40);};step();};              // no worker here: one voice at a time
      try{url=URL.createObjectURL(new Blob([padWave.toString()+roomWave.toString()+';onmessage=e=>{const m=e.data,d=m.room!=null?roomWave(m.room,m.sr,m.seed):padWave(m.k,m.f,m.n,m.sr,m.seed);postMessage({id:m.id,room:m.room,d},[d.buffer]);};'],{type:'text/javascript'}));w=new Worker(url);}catch(e){return slow();}
      const rm=[];w.onerror=slow;w.onmessage=e=>{const m=e.data;if(m.room!=null){rm[m.room]=m.d;if(rm[0]&&rm[1]&&!room.buf)room.buf=mkBuf(c,rm);}else if(!pads[m.id])pads[m.id]=mkBuf(c,[m.d]);one();};
      w.postMessage({room:0,sr:SR,seed:11});w.postMessage({room:1,sr:SR,seed:29});for(const [k,z] of jobs)w.postMessage({id:k+z,k,f:hz(z),n:NN(k),sr:SR,seed:z*31+k.length*7});});}
  function prep(){const c=ctx();if(!c)return Promise.resolve(false);if(prepping&&SR===c.sampleRate)return prepping;if(SR!==c.sampleRate){SR=c.sampleRate;room.buf=null;for(const k in pads)delete pads[k];for(const k in baked)delete baked[k];}
    return prepping=(async()=>{try{await voices();for(const n of Object.keys(DEF))for(const v of DEF[n][3]||[null])await bake(n,v);}catch(e){}return true;})();}
  // one drawn sound at t: a buffer if it is ready, live if not. Returns its gain, for stopping it
  function hit(ac,to,n,v,t,g,rate,skip){const k=keyOf(n,v),D=DEF[n],vg=ac.createGain();vg.gain.value=g;vg.connect(to);
    if(baked[k]){const s=ac.createBufferSource();s.buffer=baked[k];if(rate&&rate!==1)s.playbackRate.value=rate;s.connect(vg);if(skip){vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(g,t+.04);}s.start(t,skip||0);s.onended=()=>{try{vg.disconnect();}catch(e){}};vg.src=s;}
    else if(!skip&&!D[4]){D[2](kit(ac,vg,null),t,v);setTimeout(()=>{try{vg.disconnect();}catch(e){}},(t-ac.currentTime+lenOf(n,v)+.5)*1000);}
    return vg;}

  // ---------- one sound now ----------
  const SNAP={open:0,roar:1.8};                                                    // in the cutscene the eye's two sounds wait for the table: the silence before it is never broken, and it only roars once it has found you
  let fxLive=[],strN=0,crN=0;
  function choke(at,tc){for(const v of fxLive)if(v.end>at&&v.t<at){const p=v.g.gain;if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(at);else p.cancelScheduledValues(at);p.setTargetAtTime(0,at,tc);if(v.g.src)try{v.g.src.stop(at+tc*9);}catch(e){}v.end=at;}}
  function play(name,a){a=a||{};const c=ctx();if(!DEF[name]||LV[name]==null||!live(c))return 0;prep();if(name==='rise'||name==='burst'||name==='cheer'||name==='hush')bedOn(name);const out=fxOut();if(!out)return 0;const n=a.n|0;let t=Math.max(a.at!=null?a.at:0,c.currentTime+.012);if(cut&&SNAP[name]!=null)t=Math.max(t,cut.t0+cut.C.open+SNAP[name]);let v=null,g=1,rate=1;
    if(name==='gather'&&a.n==null){const k=clampN(a.count==null?8:a.count|0,1,16);for(let i=0;i<k;i++)play('gather',{n:i,at:t+.8+i*.07,g:.85});return .8+k*.07+1;}                     // called once for them all: one note as each pin lands in the ball

    if(name==='strata')v=clampN(a.i!=null?a.i|0:a.n!=null?n:strN++%5,0,4);else if(name==='blow'){const p=a.part==null?1:+a.part;v=p>=.75?1:p>=.4?.5:.25;g=v===1?1:v===.5?.95:.8;}
    else if(name==='land'){v=a.last?1:0;rate=v?1:Math.pow(2,[-5,-2,0,3,3,5,7,7,10,12][Math.min(9,n)]/12);}else if(name==='crush')v=crN++%2;else if(name==='freed')v=clampN(n-1>>1,0,2);
    else if(name==='gather'){const d=Math.min(10,n);v=Math.floor(d/5);rate=Math.pow(2,LADD[d%5]/12);}else if(name==='stand'){const d=clampN(a.i|0,0,9);v=Math.floor(d/5);rate=Math.pow(2,LADD[d%5]/12);}else if(name==='lamp')rate=Math.pow(2,LADD[clampN(n,0,4)]/12);
    else if(name==='reverse')rate=Math.pow(2,-[0,2,4,5,7,9,11,12][n%8]/12);else if(name==='bowlback'&&a.dur)rate=clampN(1.25/a.dur,.6,1.6);
    fxLive=fxLive.filter(x=>x.end>c.currentTime);if(name==='freed'&&fxLive.some(x=>x.name==='freed'&&Math.abs(x.t-t)<.4))g*=.5;if(name==='hush')choke(t,.035);
    const same=fxLive.filter(x=>x.name===name),mx=MAXV[name]||2;if(same.length>=mx){const o=same[0];o.g.gain.setTargetAtTime(0,t,.02);o.end=t;}
    const L=lenOf(name,v)/rate,vg=hit(c,out,name,v,t,LV[name]*g*FX*(a.g==null?1:a.g),rate);fxLive.push({name,g:vg,t,end:t+L});
    const D=DUCK[name];if(D&&S().duck&&!(name==='blow'&&v===.25))S().duck(t,D[0],D[1]);return L;}

  // ---------- the player: one run of music, with its own room, played a little ahead of the clock ----------
  // horizon: notes are made .3 s ahead, a few at a time, so no single frame carries a whole bar
  function Run(c){const out=c.createGain(),fade=c.createGain();fade.gain.value=1;out.gain.value=MUS;out.connect(fade);fade.connect(musBus);const cv=c.createConvolver(),send=c.createGain();cv.normalize=false;cv.buffer=roomBuf();send.connect(cv);cv.connect(out);
    const lay=[0,1,2,3].map(()=>{const g=c.createGain();g.connect(out);return g;}),K=kit(c,out,out);K.verb=send;
    const trem=c.createGain(),tl=c.createOscillator(),tg=c.createGain();trem.gain.value=.85;tl.frequency.value=6.5;tg.gain.value=.15;tl.connect(tg);tg.connect(trem.gain);tl.start();trem.connect(out);
    const both=(g)=>{const n=c.createGain(),s=c.createGain();n.connect(out);s.gain.value=g;n.connect(s);s.connect(send);return n;};
    return{c,out,fade,K,send,trem:(()=>{const s=c.createGain();s.gain.value=.35;trem.connect(s);s.connect(send);return trem;})(),dryB:both(0),halfB:both(.3),wetB:both(.75),q:[],tl,
      add(t,f){this.q.push([t,f]);},sort(){this.q.sort((a,b)=>a[0]-b[0]);},flush(now){while(this.q.length&&this.q[0][0]<now+.3){const [t,f]=this.q.shift();if(t>now-.03)try{f(Math.max(t,now+.004));}catch(e){}}},
      end(tc,wait){const now=c.currentTime+(wait||0),p=fade.gain;if(wait)this.flush(now);this.q=[];p.setValueAtTime(1,now);p.linearRampToValueAtTime(0,now+tc);const k=()=>{try{tl.stop();fade.disconnect();out.disconnect();cv.disconnect();send.disconnect();}catch(e){}};if(!offline(c))setTimeout(k,(tc+(wait||0))*1000+200);else tl.stop(now+tc+.1);}};}

  // ---------- the fight ----------
  // chords as [bass, notes]; the tune as [eighth, note, eighths long], almost always on the rack's rhythm 0 4 7 9
  const CH={E:[40,[52,59,64]],Em:[40,[52,55,59,64]],F:[41,[53,57,60,65]],C:[36,[52,55,60,64]],CE:[40,[52,55,60,67]],G:[43,[50,55,59,62]],D:[38,[50,57,62,65]],Am:[45,[52,57,60,64]],Dm:[38,[53,57,62,65]],FE:[40,[53,57,60,64]]};
  const n4=(a,b,c,d)=>[[0,a,4],[4,b,3],[7,c,2],[9,d,1]];
  const FORM=[   // eight bars each: the god, the alley answers, both, the climb home
    [['E',n4(64,67,65,64)],['E',[[0,71,7],[7,69,2],[9,67,1]]],['F',n4(69,67,65,69)],['F',[[0,65,7],[7,64,2],[9,65,1]]],['E',n4(64,67,69,67)],['E',n4(71,72,71,67)],['C',n4(72,71,67,64)],['D',n4(74,77,76,74)]],
    [['Am',n4(76,74,72,74)],['F',[[0,72,4],[4,69,6]]],['C',n4(67,72,74,76)],['G',[[0,74,7],[7,71,2],[9,74,1]]],['Am',n4(76,79,76,79)],['F',n4(81,79,77,76)],['CE',n4(79,76,72,74)],['G',[[0,74,9]]]],
    [['F',n4(69,72,77,76)],['G',n4(74,79,74,76)],['Am',n4(76,81,79,76)],['Am',[[0,81,9]]],['F',n4(81,84,81,79)],['G',n4(83,79,81,83)],['C',[[0,84,7],[7,79,2],[9,76,1]]],['CE',n4(79,76,74,76)]],
    [['F',n4(84,81,79,77)],['G',n4(74,79,81,83)],['Em',n4(83,79,76,79)],['Am',[[0,81,7],[7,76,2],[9,74,1]]],['F',n4(72,77,81,84)],['Dm',n4(81,77,74,77)],['FE',n4(77,76,77,72)],['E',[[0,76,9]]]]];
  const ROOT2=[40,40,40,41,40,40,36,38],hr=(r,p)=>hit(r.c,r.dest||r.dryB,p[0],p[1],p[2],p[3],p[4]);
  let M=null;   // {run, t next bar, n bars so far, cur the act, from [bar each act came in]}
  function put(r,t,name,v,g,rate,to){r.add(t,x=>hit(r.c,to||r.dryB,name,v,x,g,rate));}
  function sing(r,t,kind,m,d,g,o,to){r.add(t,x=>r.K.pad(x,kind,m,d,g,Object.assign({to:to||r.wetB},o)));}
  // a low riff on one root, in eighths: the accents of the rack walk up, the note below keeps the engine running, and the last one leans on the next bar
  function bassBar(r,t,root,n,g,busy){const up=root===41?[0,4,7,-1]:root===40?[0,3,5,1]:root===36?[0,4,7,2]:root===38?[0,3,7,2]:root===45?[0,3,7,-2]:[0,5,4,-2],seq=[up[0],0,busy?12:null,0,up[1],0,busy?12:0,up[2],0,up[3]],ac=[1,.55,.6,.6,.92,.55,.6,.88,.55,.85];
    seq.forEach((iv,k)=>{if(iv==null)return;let m=root+iv;if(m>50)m-=12;const z=[28,34,40,46].reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a);put(r,t+k*E,'bassn',z,g*ac[k],Math.pow(2,(m-z)/12),r.dryB);});}
  function drums(r,t,k,s,g,n){k.forEach((e,i)=>put(r,t+e*E,'boom',null,g*(i&&e%1?.55:e===0?1:.86)));s.forEach((e,i)=>put(r,t+e*E,'crackd',n+i&1,g*.8*(e===9?.8:1)));}
  function ticks(r,t,n,g,six){for(let k=0;k<(six?20:10);k++){const e=six?k/2:k,acc=R.includes(e);if(!acc&&hash(n,k)<.12)continue;put(r,t+e*E,'tickd',acc?1:k%2?2:0,g*2.1*(acc?1:e%1?.42:.62)*(.88+.24*hash(k,n)));}}

  function act1(r,t,n,lv){const far=lv===1?1:lv===2?.45:0,q=n%16,H=lv===1?1:.7,odd=(n>>4)%2;
    // the heart: two beats to the bar, slow and a little late on the second knock
    if(lv<3||n%2===0)[[0,1],[5,.9]].forEach(([e,g])=>{if(lv>1&&e)return;put(r,t+e*E,'heart',null,.5*g*H);put(r,t+(e+1.25)*E,'heart',null,.3*g*H,1.12);});
    // the far pins: one knock, then two, three, four: the rack, and the rhythm of everything that follows
    if(far){const seq=q<4?R.slice(0,q+1):q%8===7?RB:R;seq.forEach((e,i)=>{if(q>=4&&q%8!==7&&hash(n,i)<.08)return;put(r,t+e*E,'far',i,far*(.85-.1*i)*(.85+.3*hash(i,n)),1,r.dryB);});}
    if(lv<3&&n%8===2)put(r,t,'rollfar',null,lv===1?.5:.36,1,r.halfB);
    if(lv<3&&n%8===5)put(r,t+4*E,'far',2,.5*far+.15,.62,r.wetB);
    // the bowed drone breathes over two bars, and F leans on it at the end of every phrase
    if(n%2===0){const g=lv===1?.2:lv===2?.13:.09;sing(r,t,'bow',28,BAR*2-.1,g*.85,{a:.9,r:1.1,lp:360,lpts:[[BAR,760],[BAR*2,360]]},r.halfB);sing(r,t,'bow',40,BAR*2-.1,g*.95,{a:.8,r:1.1,lp:500,lpts:[[BAR,1500],[BAR*2,480]]},r.halfB);
      if(lv===1&&q>=2)sing(r,t,'bow',47,BAR*2-.1,g*(q%8===6?.2:.62),{a:1.2,r:1.1,lp:700},r.halfB);if(lv===1&&q%8===6){sing(r,t+4*E,'bow',41,BAR*1.4,g*.7,{a:1,r:.8,lp:900},r.halfB);}}
    if(lv===1&&odd)[[4,76],[4.7,77],[9,72],[9.7,71],[13,76],[13.4,79],[13.7,77]].forEach(([b,k])=>{if(Math.floor(b)===q)put(r,t+(b-q)*BAR,'vibe',null,.13,hz(k-12)/hz(72),r.wetB);});
    if(lv===1&&!odd&&q===8)sing(r,t,'oh',59,BAR*1.7,.1,{a:1.4,r:1.6});if(lv===1&&!odd&&q===10){sing(r,t,'oh',60,BAR*1.2,.11,{a:1.2,r:1});sing(r,t+BAR*1.2,'oh',59,BAR*1.4,.1,{a:.5,r:1.8});}
    if(lv===1&&q===13)sing(r,t,'oh',64,BAR*1.8,.075,{a:1.8,r:1.8});}

  function act2(r,t,m){const ph=(m>>3)%4,b=m%8,root=ROOT2[b],pass=m>>5,brk=ph===2;
    if(!m){put(r,t,'wash',null,.5,1);put(r,t,'clank',null,.5);}
    if(brk&&b<6){drums(r,t,[0],b%2?[7]:[],.8,b);(b%2?RB:R).forEach((e,i)=>put(r,t+e*E,'pipe',null,.4*(1-.1*i),[1,1.189,1.335,1.498][(i+b)%4]));}                   // the breakdown: the ball return calls and answers itself
    else if(b===7)drums(r,t,[0,3,8,9],[1,6,8.5,9.5],.95,m);else drums(r,t,b%4===3?[0,3,7]:b%2?[0,2.5,7]:[0,7],[4,9],.95,m);
    if(b===7)put(r,t+6*E,'tumble',null,.42);if(b===3&&ph)put(r,t+9*E,'clank',null,.3);
    ticks(r,t,m,brk?.2:.3,ph===1||ph===3);
    if(!brk||b>3)bassBar(r,t,root,m,brk?.36:.44,ph===3||ph===1&&b>3);else if(b%2===0)sing(r,t,'horn',28,BAR*1.8,.16,{a:.3,r:.5,lp:500});
    // the horns: short stabs on the rack's accents, two bars asked and two bars left alone; then the long groan of the thing itself
    if((ph===1||ph===3)&&b%4<2)R.forEach((e,i)=>[root+12,root+19,root+24].forEach((k,j)=>sing(r,t+e*E,'horn',(ph===3&&i===2?1:0)*(root===40?1:2)+k,E*.62,.13-.02*j,{a:.012,r:.16,lp:3000,lp2:800},r.halfB)));
    if(b===0&&ph!==1)put(r,t,'toll',null,.34);if(b===4)put(r,t,'groan',null,.3);
    if(ph===1&&b>=4||ph===3){if(b%2===0)sing(r,t,'oh',ph===3&&b>3?60:59,BAR*2-.2,.15,{a:.7,r:.7});if(b%2===0)sing(r,t,'oh',ph===3&&b>5?53:52,BAR*2-.2,.15,{a:.7,r:.7});}
    if(brk&&b%2===0){sing(r,t,'bow',b%4?77:76,BAR*2-.3,.045,{a:1.2,r:.9,lp:3000});}
    if(pass%2&&ph===0&&b%2)RB.forEach((e,i)=>put(r,t+e*E,'pipe',null,.26*(1-.1*i),[1.498,1.335,1.189,1][i]));}

  function act3(r,t,m){const ph=(m>>3)%4,b=m%8,pass=(m>>5)%2,[cn,tune]=FORM[ph][b],[root,notes]=CH[cn],warm=ph===1,top=ph===2||ph===3,soft=pass===1&&ph===1;
    if(b===0)put(r,t,'wash',null,m?.42:.62);if(b===0&&!warm)put(r,t,'toll',null,.3);
    // drums: under the god, the act 2 beat; when both sing, a stroke on every beat of the five
    if(ph===3&&b===7)drums(r,t,[0],[7,8,8.5,9,9.5],.9,m);else if(b===7)drums(r,t,[0,3,8,9],[1,6,8.5,9.5],.92,m);
    else if(soft)drums(r,t,[0],[7],.6,m);else if(top)drums(r,t,[0,2,6,7,...(b%2?[8.5]:[])],[4,9],.88,m);else drums(r,t,b%2?[0,2.5,7]:[0,3,7],[4,9],.88,m);
    if(b===7||b===3&&top)put(r,t+6*E,'tumble',null,.4);ticks(r,t,m,soft?.2:.27,!soft);for(let k=0;k<10;k++)put(r,t+k*E,'brush',k%5===2?1:0,(k%5===2?.5:k%2?.2:.34)*(warm?1:.8),1,r.halfB);
    bassBar(r,t,root,m,soft?.3:.4,top);
    // the choir, wide; the octave under it only for the god
    notes.forEach((k,i)=>sing(r,t,'choir',k,BAR-.05,(warm?.08:top?.125:.095)*(soft?.75:1),{a:.16,r:.32},r.wetB));if(!warm)sing(r,t,'choir',root<40?root+12:root,BAR-.05,top?.12:.09,{a:.2,r:.3});
    // the league's organ: a warm bed when the alley answers and all through the climb, short chords off the beat under the god
    if(warm||top)notes.concat(notes[0]-12).forEach(k=>sing(r,t,'organ',k,BAR-.08,warm?.065:.06,{a:.03,r:.12},r.trem));else if(b%2)[2,5,8].forEach(e=>notes.forEach(k=>sing(r,t+e*E,'organ',k,E*.5,.07,{a:.008,r:.09},r.trem)));
    if(warm||top){[1,3,6,8].forEach((e,i)=>put(r,t+e*E,'vibe',null,(warm?.16:.09)*(i%2?.8:1),hz(notes[(i+b)%notes.length]+12)/hz(72),r.halfB));}
    // the tune: horns and choir for the god and the climb, the organ and the vibes for the alley
    tune.forEach(([e,k,d],i)=>{const x=t+e*E,L=d*E-.03;
      if(warm){sing(r,x,'organ',k,L,soft?.2:.28,{a:.012,r:.1},r.trem);put(r,x,'vibe',null,.5,hz(k)/hz(72),r.halfB);if(!soft)sing(r,x,'horn',k-12,L,.13,{a:.03,r:.18,lp:1500,lp2:2200});}
      else{const lo=ph===0;sing(r,x,'horn',k,L,lo?.2:.23,{a:.022,r:.2,lp:2200,lp2:4200,lslide:Math.min(L,.25)});sing(r,x,'horn',k-12,L,lo?.2:.15,{a:.03,r:.2,lp:1800});sing(r,x,'choir',k,L,lo?.13:.19,{a:.06,r:.28});if(top)put(r,x,'vibe',null,.17,hz(k)/hz(72)*(k<77?2:1),r.halfB);}});
    if(ph===3&&b===7)put(r,t+3*E,'groan',null,.34);if(ph===0&&b===2)put(r,t,'groan',null,.26);}

  function build(){const r=M.run,t=M.t,n=M.n;if(M.want!==M.cur){for(let k=M.cur+1;k<=M.want;k++)M.from[k]=n;M.cur=M.want;}
    act1(r,t,n,M.cur);if(M.cur===2)act2(r,t,n-M.from[2]);if(M.cur===3)act3(r,t,n-M.from[3]);r.sort();M.t+=BAR;M.n++;}
  let want=0,grid=null,timer=null;
  function startMusic(c){let t0=c.currentTime+.1;if(grid&&grid.t<c.currentTime+BAR+.2&&c.currentTime<grid.until)while(grid.t<t0)grid.t+=BAR;if(grid&&c.currentTime<grid.until&&grid.t>=t0)t0=grid.t;grid=null;
    M={run:Run(c),t:t0,n:0,cur:0,want,from:[0,0,0,0]};const p=M.run.fade.gain;p.setValueAtTime(0,c.currentTime);p.linearRampToValueAtTime(1,t0+.25);S().band.stop(.25);
    if(cut){cut.run.q=cut.run.q.filter(x=>x[0]<t0-.02);cut.run.end(.9,t0-c.currentTime);cut=null;}}                                             // the score plays up to the bar line where the fight takes over
  function tick(){const c=ctx();if(!live(c)||!buses())return;prep();if(M&&M.run.c!==c)M=null;if(cut&&cut.run.c!==c)cut=null;const now=c.currentTime,ok=musOk();
    if(want&&ok&&!M)startMusic(c);if(M&&(!want||!ok)){M.run.end(want?.25:.7);M=null;}
    if(M){if(M.t<now-.05){M.run.q=[];M.t=now+.1;M.n=Math.ceil(M.n/8)*8;}while(M.t<now+.45)build();M.run.flush(now);}
    if(cutAt!=null&&ok)startCut(c);
    if(cut){if(!ok){cutAt=cut.leave?null:wall()-(now-cut.t0);cut.run.end(.25);cut=null;}else if(cut.leave&&now>cut.leave&&!want){cut.run.end(.9);cut=null;}else cut.run.flush(now);}
    if(bed){if(bed.run&&bed.run.c!==c)bed=null;else if(!ok||now>bed.till)bedOn('stop');else if(bed.run)bed.run.flush(now);}
    if(!want&&!M&&!cut&&!bed&&cutAt==null&&timer){clearInterval(timer);timer=null;}}
  const go=()=>{if(!timer&&typeof setInterval==='function')timer=setInterval(tick,70);tick();};
  function music(level){level=clampN(level|0,0,3);if(!ctx()&&!level)want=0;const was=want;want=level;prep();if(bed)bedOn('stop');
    if(M&&level){M.want=level;const c=M.run.c,now=c.currentTime,room=M.t-now;if(level>was&&level>M.cur&&room>.45){const L=Math.min(2.2,room-.05);const t=M.t-L;hit(c,M.run.halfB,'lift',null,t,.5,1,2.4-L);}}   // a breath in, up to the bar where the layer enters
    go();}

  // ---------- the cutscene's score ----------
  let cut=null;
  function score(r,t0,C){const at=k=>t0+C[k],P=(t,n,v,g,rate,to)=>put(r,t,n,v,g,rate,to),V=(t,k,m,d,g,o,to)=>sing(r,t,k,m,d,g,o,to),bars=(a,b)=>{const n=Math.max(1,Math.round((C[b]-C[a])/BAR));return{n,e:(C[b]-C[a])/n/10};};
    // 1 the win: the league's band, warm and a bit pleased with itself, playing the tune you will hear again
    {const {n,e}=bars('win','off'),pr=[['C',FORM[1][2][1]],['G',[[0,74,4],[4,71,3],[7,74,2],[9,79,1]]]];for(let b=0;b<n;b++){const t=at('win')+b*e*10,[cn,tn]=pr[(b+pr.length*9-n)%2===0?0:1],[root,ns]=CH[cn],last=b===n-1,D=e*10,
        fallO=last?{bend:[[D,0],[D+C.turn-C.off-.6,-1700]],lpts:[[D,6000],[D+C.turn-C.off-.6,300]],lp:6000,r:.3}:{};
      ns.concat(root).forEach(m=>V(t,'organ',m,last?D+C.turn-C.off-.7:D-.06,.16,Object.assign({a:.04,r:.12},fallO),r.trem));                                               // the last chord is still held when the room goes wrong: it sinks like a stopped record
      tn.forEach(([x,m,d])=>{P(t+x*e,'vibe',null,.62,hz(m)/hz(72),r.halfB);V(t+x*e,'organ',m,d*e-.03,.24,{a:.012,r:.1},r.trem);V(t+x*e,'horn',m-12,d*e-.03,.17,{a:.03,r:.15,lp:2400},r.halfB);});
      [0,2,4,6,8].forEach((x,i)=>{const m=root+[0,4,7,9,7][i];const z=m<37?34:40;P(t+x*e,'bassn',z,.3,Math.pow(2,(m-z)/12));P(t+(x+1)*e,'brush',0,.4);P(t+x*e,'brush',i%2,.4);});[4,9].forEach(x=>P(t+x*e,'crackd',0,.4));}}
    // 2 something's off: the skip of a stuck note, on the same rhythm; the line blinks on a low E
    {const L=C.turn-C.off,e=L/20;[...R.map(x=>x+4),13,14,15].forEach((x,i)=>P(at('off')+x*e,'vibe',null,.26-.02*i,hz(i>3?77:76)/hz(72)*(1-.006*i),r.wetB));P(at('off')+L*.62,'heart',null,.8);P(at('off')+L*.62+.2,'heart',null,.5,1.1);V(at('off')+L*.6,'bow',28,L*.3,.2,{a:.05,r:.8,lp:500});V(at('off')+L*.6,'bow',41,L*.22,.1,{a:.1,r:.8,lp:900});}
    // 3 the pins turn round: one knock, two, three, four, under a thread of high strings a semitone wide
    {const {n,e}=bars('turn','room'),D=C.room-C.turn;V(at('turn'),'bow',28,D,.2,{a:1.2,r:.6,lp:600});V(at('turn'),'bow',40,D,.14,{a:1.6,r:.6,lp:800});V(at('turn')+.4,'bow',76,D-.4,.05,{a:1.4,r:.4,lp:3600,sw:.5});V(at('turn')+D*.45,'bow',77,D*.55,.045,{a:1,r:.4,lp:3600,sw:.4});
      for(let b=0;b<n*2;b++){const k=Math.min(4,Math.floor(b*4/(n*2))+1);R.slice(0,k).forEach((x,i)=>P(at('turn')+(b*5+x/2)*e,'far',i,1+.12*b));P(at('turn')+b*5*e,'heart',null,.45);}}
    // 4 the room goes: the engine starts and gets faster; the choir climbs a step a bar until it can't
    {const D=C.split-C.room,N=4;let t=at('room');const w=[1.25,1.08,.92,.75],s=w.reduce((a,b)=>a+b);w.forEach((x,b)=>{const L=D*x/s,e=L/10,g=.55+.15*b;const root=[40,41,43,45][b];R.forEach((k,i)=>P(t+k*e,i%2?'crackd':'boom',i%2?0:null,g*(i%2?.6:.9)));for(let k=0;k<(b>1?20:10);k++)P(t+k*e*(b>1?.5:1),'tickd',k%3,.16+.05*b);
        [0,1,3,4,5,7,8,9].forEach(k=>P(t+k*e,'bassn',40,(R.includes(k)?.44:.28)*g,Math.pow(2,(root+(k===9?1:0)-40)/12)));[root+12,root+19,root+24].forEach(m=>V(t,'choir',m,L-.05,.07+.035*b,{a:.3,r:.2,sw:.6}));[root,root+12].forEach(m=>R.forEach(k=>V(t+k*e,'horn',m,e*.7,.08+.03*b,{a:.012,r:.12,lp:1600+500*b},r.halfB)));t+=L;});
      const L=Math.min(2.3,D);r.add(at('split')+.4-L,x=>hit(r.c,r.halfB,'lift',null,x,.6,1,2.4-L));}
    // 5 the lane splits: a blow, the floor's low E trembling after it, and the bigger blow when the boards drop out
    {const X=at('split')+Math.min(.42,(C.fall-C.split)*.3),D=at('fall')-X;{const Y=Math.max(X+.2,at('fall')-.9);P(X,'boom',null,.8);P(X,'crackd',1,.5);P(Y,'boom',null,1.5);P(Y,'wash',null,.7);P(Y,'clank',null,.6);[28,40,47,52,59].forEach(m=>V(Y,'horn',m,at('fall')-Y,.17,{a:.012,r:.3,lp:3800,lp2:700}));}[[28,.3],[40,.26],[41,.12]].forEach(([m,g])=>V(X,'bow',m,D-.1,g,{a:.02,r:.4,lp:1600,lp2:400}));[40,47,52,53].forEach(m=>V(X,'horn',m,D*.6,.14,{a:.02,r:.5,lp:3000,lp2:600}));}
    // 6 the fall: A, G, F, E, E, one for each alley (then a breath with no floor under it, up to the water), and over it a choir that never stops falling: as one voice sinks out of hearing another comes in on top
    {const D=C.water-C.fall-.46,n=5,L=D/n,e=L/10,t=at('fall');[[45,[57,60,64]],[43,[55,59,62]],[41,[53,57,60]],[40,[52,59,64]],[40,[53,59,65]]].forEach(([root,ns],b)=>{const x=t+b*L,g=.7+.08*b;R.forEach((k,i)=>P(x+k*e,i%2?'crackd':'boom',i%2?b&1:null,g*(i%2?.62:.9)));for(let k=0;k<20;k++)P(x+k*e/2,'tickd',(k*3)%3,(R.includes(k/2)?.3:.17));
        for(let k=0;k<10;k++)P(x+k*e,'bassn',40,(R.includes(k)?.4:.26),Math.pow(2,(root+(k%3===2?12:0)-40-(root+(k%3===2?12:0)>50?12:0))/12));ns.forEach(m=>V(x,'choir',m,L-.04,.09+.012*b,{a:.08,r:.2}));n4(ns[2]+12,ns[1]+12,ns[0]+12,ns[1]+12).forEach(([k,m,d])=>V(x+k*e,'horn',m,d*e-.03,.15+.015*b,{a:.02,r:.15,lp:2800}));});
      const G=6,step=D/G;for(let i=-2;i<G;i++){const a=Math.max(0,i*step),life=step*3,skip=a-i*step,d=Math.min(D,i*step+life)-a;if(d<.4)continue;const ct=-2400/life;r.add(t+a,x=>r.K.pad(x,'oh',76+ct*skip/100,d-.1,.12*(i===-2?.6:1),{a:skip?.4:step,r:.12,bend:[[d,ct*d]],lp:2600,to:r.wetB}));}
      const Lf=Math.min(2.3,D);r.add(at('water')-Lf,x=>hit(r.c,r.halfB,'lift',null,x,.5,1,2.4-Lf));}
    // 7 the black water: everything stops at the surface, and the score says nothing at all
    {const p=r.out.gain;r.gate=(a,b)=>{p.setValueAtTime(MUS,a);p.linearRampToValueAtTime(0,a+.07);p.setValueAtTime(0,b-.02);p.linearRampToValueAtTime(MUS,b);};r.gate(at('water')+.02,at('water')+1.35);}
    // 8 they move: a heart, quickening, and the barest thread of voices. Then nothing at all
    {const D=C.hush-C.move,t=at('move');[[40,0],[47,.1],[52,.2],[53,.32],[59,.42],[60,.52],[64,.6],[65,.68],[71,.74]].forEach(([m,u],i)=>V(t+u*D,'oh',m>64?64+(m-64):m,D*(1-u)-.02,.045,{a:D*(1-u)*.8,r:.05,sw:.5,lp:900,lp2:4000}));V(t,'bow',28,D-.02,.08,{a:D*.7,r:.05,sw:.6,lp:300,lp2:1400});
      let x=0,g=.62;while(x<D-.1){P(t+x,'heart',null,.2+.25*x/D);if(x+.16<D-.05)P(t+x+.16,'heart',null,.13+.17*x/D,1.12);x+=g;g=Math.max(.24,g*.84);}r.gate(at('hush')-.03,at('open')-.01);r.add(at('hush')-.05,x=>choke(x+.05,.03));}
    // 9 it opens: all of it. The god's own four notes, on the rhythm the pins have been knocking all along
    {const t=at('open'),D=C.lane-C.open,e=Math.min(E*1.25,D/14);P(t,'boom',null,1.3);P(t,'wash',null,.8);P(t,'toll',null,.6);[[28,.4],[40,.36],[47,.26]].forEach(([m,g])=>V(t,'bow',m,D*.8,g,{a:.02,r:D*.25,lp:2200,lp2:600}));[[40,.17],[52,.17],[59,.17],[64,.17],[71,.15],[76,.12]].forEach(([m,g])=>V(t,'choir',m,D*.78,g,{a:.25,r:D*.25}));
      const s=t+Math.max(.9,D*.28);n4(64,67,65,64).forEach(([k,m,d])=>{if(s+k*e>at('lane')-.1)return;[m,m-12,m-24].forEach(q=>V(s+k*e,'horn',q,d*e-.02,.22,{a:.02,r:.4,lp:3400}));P(s+k*e,'boom',null,1);P(s+k*e,'crackd',0,.55);});}
    // 10 the lane arrives: the heart again, and the title on a bar line the fight's music will keep
    {const t=at('lane'),T=at('title'),D=C.title-C.lane;V(t,'bow',28,D+.4,.24,{a:.3,r:.8,lp:700});V(t,'bow',40,D+.4,.18,{a:.3,r:.8,lp:900});V(t,'oh',52,D,.12,{a:.5,r:.6});for(let k=1;T-k*5*E>t+.1;k++){P(T-k*5*E,'heart',null,.6);P(T-k*5*E+1.25*E,'heart',null,.4,1.12);}
      P(T,'boom',null,1.2);P(T,'toll',null,.55);[[40,.2],[47,.18],[52,.2],[59,.16],[64,.14]].forEach(([m,g])=>V(T,'horn',m,BAR*.7,g,{a:.02,r:1,lp:2800,lp2:500}));[52,59,64].forEach(m=>V(T,'choir',m,BAR*.8,.12,{a:.1,r:1.2}));
      for(let b=0;b<5;b++)act1(r,T+b*BAR,b,1);}                                                                                                                         // it holds on act 1's own bars until the fight takes over
    r.sort();}
  // from: seconds into the cutscene to start at (0). If sound is not unlocked yet, or music is switched on half way, the score joins where the picture is
  let cutAt=null;const wall=()=>(typeof performance!=='undefined'?performance.now():Date.now())/1000;
  function cutMusic(on,from){if(!on){cutAt=null;if(cut){const c=cut.run.c,T=cut.t0+cut.C.title;if(c.currentTime>T){grid={t:T,until:c.currentTime+.6};cut.leave=c.currentTime+.4;}else{cut.run.end(.3);cut=null;}}go();return;}
    strN=0;want=0;prep();if(cut){cut.run.end(.1);cut=null;}if(M){M.run.end(.2);M=null;}cutAt=wall()-(from||0);go();}
  function startCut(c){const from=Math.max(0,wall()-cutAt),C=Object.assign({},CUT);cutAt=null;if(from>C.end)return;S().band.stop(.1);cut={C,t0:c.currentTime+.05-(offline(c)||from<.12?0:from),run:Run(c)};score(cut.run,cut.t0,C);cut.run.flush(c.currentTime);}

  // ---------- the ending's bed: 'rise' starts it, 'hush' takes it away, 'burst' (or 'cheer', in the calm version) brings it home to C, and it is gone 6.6 s later ----------
  let bed=null;
  function bedOn(name){const c=ctx();if(name==='hush'||name==='stop'){if(bed){if(bed.run)bed.run.end(name==='hush'?.12:.3);bed.run=null;if(name==='stop'||bed.home)bed=null;}return;}
    if(!musOk()||!buses())return;const t=c.currentTime+.03;
    if(name==='rise'){if(bed&&bed.run)bed.run.end(.2);const r=Run(c),e=.2338;bed={run:r,till:t+e*70+2};
      // the lift goes up: one more voice each bar, on the rack's own rhythm
      [['Am',[69]],['F',[69,72]],['C',[72,76]],['G',[71,74,79]],['Am',[72,76]],['F',[72,77]],['G',[74,79]]].forEach(([cn,top],b)=>{const x=t+b*e*10,[root,ns]=CH[cn],g=Math.min(1,.45+.18*b),D=e*10-.04;ns.forEach(m=>{sing(r,x,'organ',m,D,.1*g,{a:b?.06:1,r:.3},r.trem);if(b)sing(r,x,'oh',m,D,.13*g,{a:.3,r:.4});});
        sing(r,x,'bow',root<40?root+12:root,D,.2*g,{a:.3,r:.4,lp:700},r.halfB);R.forEach((k,i)=>put(r,x+k*e,'vibe',null,.34*g,hz(top[i%top.length])/hz(72),r.wetB));if(b)for(let k=0;k<10;k++)put(r,x+k*e,'brush',k%5===2?1:0,.22*g);if(b>1)[0,5].forEach(k=>put(r,x+k*e,'heart',null,.3*g));});r.sort();}
    else if(bed&&!bed.home){if(bed.run)bed.run.end(.12);const r=Run(c),e=E;bed={run:r,home:true,till:t+6.6};
      [['C',n4(67,72,74,76)],['F',n4(77,76,74,72)],['C',[[0,76,8]]]].forEach(([cn,tn],b)=>{const x=t+b*BAR,[root,ns]=CH[cn],last=b===2,D=last?1.1:BAR-.05,o=last?{r:.85}:{r:.2};ns.concat(root+12).forEach(m=>sing(r,x,'organ',m,D,.1,Object.assign({a:.03},o),r.trem));ns.forEach(m=>sing(r,x,'choir',m+(m<55?12:0),D,.1,Object.assign({a:.12},o)));
        tn.forEach(([k,m,d])=>{put(r,x+k*e,'vibe',null,.55,hz(m)/hz(72),r.halfB);sing(r,x+k*e,'organ',m,last?D:d*e-.03,.22,Object.assign({a:.012},last?o:{r:.1}),r.trem);sing(r,x+k*e,'horn',m-12,last?D:d*e-.03,.15,Object.assign({a:.03,lp:2600},last?o:{r:.15}),r.halfB);});
        [0,2,4,6,8].slice(0,last?1:5).forEach((k,i)=>{const m=root+[0,4,7,9,7][i],z=m<37?34:m<43?40:46;put(r,x+k*e,'bassn',z,.34,Math.pow(2,(m-z)/12));});if(!last){for(let k=0;k<10;k++)put(r,x+k*e,'brush',k%5===2?1:0,.4);[0,7].forEach(k=>put(r,x+k*e,'boom',null,.5));[4,9].forEach(k=>put(r,x+k*e,'crackd',0,.42));}});r.sort();}
    go();}

  const GOD={music,cutMusic,play,prep,CUT,setCut:o=>Object.assign(CUT,o||{}),names:Object.keys(LV),busy:()=>!!(want||cut||bed||cutAt!=null)&&musOk(),
    beat:()=>{const c=ctx();if(!M||!c)return{on:false,bar:0,e:0};const x=(c.currentTime-(M.t-M.n*BAR))/E;return{on:x>=0,bar:Math.max(0,Math.floor(x/10)),e:((x%10)+10)%10};},
    BAR,E,_:{tick,LV,DEF,baked,hit,get M(){return M;},get cut(){return cut;}}};
  return GOD;})();
