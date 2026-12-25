// ================= the sound of the alley arrivals (24 December): sixteen miniatures of four or five seconds =================
// ARRSND.play(id,{brief,scene}) the whole piece, from the film's time 0 or from scene.brief. ARRSND.stop() lets go. ARRSND.cue(name,args) one sound now, for a scene's own cues
// Everything is synthesized here, nothing is loaded. It plays through the game's own buses: effects follow Sound, music follows Music, and volume, mute and the limiter all hold.
// Two clocks. Effects sit on the film's marks (scene.marks, in seconds); a mark that isn't there is simply not heard. Music sits on the beat of the alley's own song, counted
// back from the end of the film: the lane arrives on the song's first beat, and the band starts under it on that same beat, so there is no join to hear.
const ARRSND=(()=>{
  const SONG={lounge:'hall',sunset:'hall',league:'hall',lot:'cool',rain:'cool',machine:'cool',crt:'chip',tank:'chip',field:'chip',town:'orbit',eclipse:'orbit',orbit:'orbit',beacon:'beacon',palm:'palm',sinkhole:'deep',lake:'bright'};
  const FX=1.2,MU=1.75;   // the two master levels
  const hz=m=>440*Math.pow(2,(m-69)/12),hash=(a,b)=>{let h=Math.imul(a|0,374761393)^Math.imul((b|0)+7,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;};
  const S=()=>typeof SND!=='undefined'?SND:null,ctx=()=>{const s=S();return s&&s.ctx||null;},offline=c=>typeof c.startRendering==='function';
  const musOk=()=>!(typeof SNDSET!=='undefined'&&SNDSET&&SNDSET.music===false);

  // ---------- the game's buses: SND.bus() if it has it; if not, both are found by asking the game to play something and seeing where it goes (as the last game's sound does) ----------
  let wrapped=null,pass=false;
  function hold(s){if(wrapped===s||!s.band)return;wrapped=s;const st=s.band.start;s.band.start=function(){return R&&!pass?false:st.apply(this,arguments);};}   // the game starts its band at every touch: not while this plays
  function musBus(s){if(s.bus)return s.bus().mus;let d=null;s.music.loops.__arr={bpm:600,swing:.5,bars:1,bar(b,t,x){d=x;}};try{s.music.render(0,1,'__arr');}finally{delete s.music.loops.__arr;}return d;}
  function fxBus(s){if(s.fxOff)return null;if(s.bus)return s.bus().fx;const P=AudioNode.prototype,own=Object.prototype.hasOwnProperty.call(P,'connect'),was=P.connect;let last=null;P.connect=function(d){last=d;return d;};
    try{s.bar({at:s.ctx.currentTime+.01});}catch(e){last=null;}finally{if(own)P.connect=was;else delete P.connect;}return last;}

  // ---------- the synth ----------
  let nb=null;function noise(ac){if(nb&&nb.sampleRate===ac.sampleRate)return nb;const n=ac.sampleRate*3;nb=ac.createBuffer(1,n,ac.sampleRate);const d=nb.getChannelData(0);let s=0x1F123BB5;for(let i=0;i<n;i++){s^=s<<13;s^=s>>>17;s^=s<<5;d[i]=(s>>>0)/2147483648-1;}return nb;}
  const rooms={};   // a room: its length in seconds, how bright (0 to 1), and the slap of its far wall in seconds
  function room(ac,L,br,slap){const k=L+'/'+br+'/'+slap;if(rooms[k]&&rooms[k].sampleRate===ac.sampleRate)return rooms[k];const sr=ac.sampleRate,n=Math.floor(sr*L),b=ac.createBuffer(2,n,sr);
    for(let ch=0;ch<2;ch++){const o=b.getChannelData(ch);let s=(ch+3)*2654435761>>>0,l=0,dc=0,e=0;const q=1-Math.exp(-6.283*(700+6000*br)/sr),hp=1-Math.exp(-6.283*180/sr);
      for(let i=0;i<n;i++){s^=s<<13;s^=s>>>17;s^=s<<5;const t=i/sr,x=(s>>>0)/2147483648-1;l+=q*(x-l);const v=l*Math.exp(-6.2*t/L)*Math.min(1,t/.008);dc+=hp*(v-dc);o[i]=v-dc;}
      if(slap)for(let j=1;j<4;j++){const at=Math.floor((slap*j+ch*.004)*sr);for(let i=0;i<90&&at+i<n;i++){s^=s<<13;s^=s>>>17;s^=s<<5;o[at+i]+=((s>>>0)/2147483648-1)*.3*Math.pow(.55,j)*(1-i/90);}}
      const f=Math.floor(sr*.02);for(let i=0;i<f;i++)o[n-1-i]*=i/f;for(let i=0;i<n;i++)e+=o[i]*o[i];e=1/Math.sqrt(e);for(let i=0;i<n;i++)o[i]*=e;}
    return rooms[k]=b;}
  function kit(ac,out,rm){
    const K={ac,o:out};let w=null;
    Object.defineProperty(K,'w',{get(){if(!w){w=ac.createGain();w.connect(out);if(rm){const cv=ac.createConvolver(),g=ac.createGain();cv.normalize=false;cv.buffer=room(ac,rm[0],rm[1],rm[2]);g.gain.value=rm[3];w.connect(cv);cv.connect(g);g.connect(out);}}return w;}});
    const env=(g,t,a,h,d,pk)=>{if(K.lim&&t+a+h+d>K.lim-.015){const m=Math.max(.03,K.lim-.015-t);a=Math.min(a,m*.4);h=Math.min(h,Math.max(0,m*.6-a));d=m-a-h;}const p=g.gain;p.value=0;p.setValueAtTime(0,t);p.linearRampToValueAtTime(pk,t+a);if(h)p.setValueAtTime(pk,t+a+h);p.exponentialRampToValueAtTime(pk*.001,t+a+h+d);p.linearRampToValueAtTime(0,t+a+h+d+.012);return t+a+h+d+.012;};
    const move=(p,t,o,end)=>{p.value=o.f;if(o.f2||o.pts){p.setValueAtTime(o.f,t);for(const [dt,f] of o.pts||[[o.slide||end-t,o.f2]])p.exponentialRampToValueAtTime(f,t+dt);}};
    const to=o=>{const d=o.to||K.w;if(!o.p||!ac.createStereoPanner)return d;const s=ac.createStereoPanner();s.pan.value=o.p;s.connect(d);return s;};
    K.gain=(v,d)=>{const g=ac.createGain();g.gain.value=v;g.connect(d||K.w);return g;};
    K.filt=(type,f,q,d)=>{const b=ac.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q==null?.7:q;b.connect(d||K.w);return b;};
    // tone: f to f2 (in slide), or pts [[seconds,f]..]; a attack, hold, d decay, g level; lp to lp2 a lowpass; vib [rate,cents]; trem [rate,depth]; p pan
    K.tone=(t,o)=>{t=Math.max(t,ac.currentTime+.002);const os=ac.createOscillator(),g=ac.createGain(),end=env(g,t,o.a||.003,o.hold||0,o.d||.1,o.g||.1);os.type=o.type||'sine';move(os.frequency,t,o,end);if(o.det)os.detune.value=o.det;
      if(o.vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=o.vib[0];lg.gain.value=o.vib[1];l.connect(lg);lg.connect(os.detune);l.start(t);l.stop(end);}
      let n=os;if(o.lp){const f=ac.createBiquadFilter();f.type='lowpass';f.Q.value=.7;move(f.frequency,t,{f:o.lp,f2:o.lp2},end);n.connect(f);n=f;}
      if(o.trem){const tg=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();tg.gain.value=1-o.trem[1]/2;l.frequency.value=o.trem[0];lg.gain.value=o.trem[1]/2;l.connect(lg);lg.connect(tg.gain);l.start(t);l.stop(end);n.connect(tg);n=tg;}
      n.connect(g);g.connect(to(o));os.start(t);os.stop(end+.01);return end;};
    K.nz=(t,o)=>{t=Math.max(t,ac.currentTime+.002);const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),end=env(g,t,o.a||.002,o.hold||0,o.d||.05,o.g||.1);src.buffer=noise(ac);src.loop=true;f.type=o.ft||'bandpass';f.Q.value=o.q||.7;move(f.frequency,t,{f:o.f||1000,f2:o.f2,pts:o.pts,slide:o.slide},end);
      let n=f;src.connect(f);if(o.trem){const tg=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();tg.gain.value=1-o.trem[1]/2;l.frequency.setValueAtTime(o.trem[0],t);if(o.trem[2])l.frequency.linearRampToValueAtTime(o.trem[2],end);lg.gain.value=o.trem[1]/2;l.connect(lg);lg.connect(tg.gain);l.start(t);l.stop(end);n.connect(tg);n=tg;}
      n.connect(g);g.connect(to(o));src.start(t,hash(Math.round(t*991),Math.round(o.f||9))*2.9);src.stop(end+.01);return end;};
    // two-operator bell: r 3.5 a small bell, 4 a vibraphone, 1.41 struck metal, 1 an electric piano, 2 glass
    K.bell=(t,o)=>{t=Math.max(t,ac.currentTime+.002);const d=o.d||.3,c=ac.createOscillator(),m=ac.createOscillator(),mg=ac.createGain(),g=ac.createGain(),ix=(o.i==null?1:o.i)*o.f,end=env(g,t,o.a||.002,0,d,o.g||.1);move(c.frequency,t,o,end);m.frequency.value=o.f*(o.r||3.5);
      mg.gain.setValueAtTime(ix,t);mg.gain.exponentialRampToValueAtTime(ix*.02+.01,t+d*.7);m.connect(mg);mg.connect(c.frequency);c.connect(g);g.connect(to(o));c.start(t);m.start(t);c.stop(end+.01);m.stop(end+.01);return end;};
    K.mal=(t,m,d,g,o)=>{o=o||{};const f=hz(m);K.tone(t,Object.assign({f,a:.002,d,g},o));K.tone(t,Object.assign({f:f*4,a:.001,d:Math.min(.09,d*.3),g:g*.3},o));K.nz(t,Object.assign({f:Math.min(6000,f*3),q:2,d:.012,g:g*.4},o));};
    K.ep=(t,m,d,g,o)=>{K.bell(t,Object.assign({f:hz(m),r:1,i:.7,a:.006,d,g},o));};
    K.vib=(t,m,d,g,o)=>{K.bell(t,Object.assign({f:hz(m),r:4,i:.45,a:.003,d,g},o));};
    // a held chord: two soft voices a note, a little apart. a attack, then held to dur, r release
    K.pad=(t,ns,dur,g,o)=>{o=o||{};const a=Math.min(o.a==null?.4:o.a,dur*.9),r=o.r==null?.6:o.r;ns.forEach((m,i)=>[-6,6].forEach(det=>K.tone(t,{type:o.type||'triangle',f:hz(m),det:det*(o.wide||1),a,hold:Math.max(.01,dur-a),d:r,g:g/2,lp:o.lp||1600,lp2:o.lp2,p:(i%2?1:-1)*.12*i*(det>0?1:.6),to:o.to,trem:o.trem})));};
    // ---- things ----
    K.thump=(t,f,d,g,o)=>K.tone(t,Object.assign({f,f2:f*.5,slide:Math.min(d,.14),a:.002,d,g},o));
    K.wood=(t,k,g,o)=>{K.tone(t,Object.assign({f:330*k,a:.001,d:.08,g:g*.8},o));K.tone(t,Object.assign({f:784*k,a:.001,d:.045,g:g*.8},o));K.tone(t,Object.assign({f:1760*k,a:.001,d:.025,g:g*.4},o));K.nz(t,Object.assign({f:1150*k,q:.8,d:.022,g},o));};   // a pin, or a board, knocked
    K.iron=(t,f,d,g,o)=>{[[1,1,1],[1.51,.7,.8],[2.63,.6,.6],[3.97,.4,.45]].forEach(([r,a,l])=>K.tone(t,Object.assign({f:f*r,a:.001,d:d*l,g:g*a*.5},o)));K.nz(t,Object.assign({f:Math.min(7000,f*4),q:1.2,d:.018,g:g*.7},o));};
    K.click=(t,g,o)=>{K.nz(t,Object.assign({f:2600,q:1.6,d:.012,g:g*1.2},o));K.tone(t,Object.assign({f:1150,f2:700,a:.001,d:.02,g:g*.6},o));K.nz(t+.028,Object.assign({f:1500,q:1.4,d:.018,g:g*.7},o));K.tone(t+.028,Object.assign({f:310,a:.001,d:.04,g:g*.5},o));};   // a switch: over, and home
    K.drip=(t,f,g,o)=>{K.tone(t,Object.assign({f,f2:f*2.1,slide:.045,a:.002,d:.09,g},o));K.tone(t+.055,Object.assign({f:f*1.5,f2:f*2.6,slide:.03,a:.002,d:.05,g:g*.4},o));};
    K.creak=(t,f,d,g,o)=>{const n=Math.round(d*46);for(let i=0;i<n;i++){const u=i/n,x=t+d*(u+.012*hash(i,Math.round(f)));K.nz(x,Object.assign({f:f*(1+.5*Math.sin(u*3)),q:9,d:.022,g:g*2*(.35+Math.sin(u*3.14))},o));}};        // wood or rope, stick and slip
    K.hiss=(t,d,g,o)=>K.nz(t,Object.assign({ft:'highpass',f:3200,f2:1600,a:.015,hold:d*.25,d:d*.75,g},o));
    K.buzz=(t,d,g,o)=>{K.tone(t,Object.assign({type:'sawtooth',f:120,a:.004,hold:d,d:.03,g,lp:1900},o));K.tone(t,Object.assign({type:'square',f:240.8,a:.004,hold:d,d:.03,g:g*.4,lp:2600},o));};
    K.motor=(t,f,f2,d,g,o)=>{K.tone(t,Object.assign({type:'sawtooth',f,f2,slide:d*.5,a:.08,hold:Math.max(.02,d-.2),d:.12,g,lp:900},o));K.nz(t,Object.assign({f:f*7,q:2,a:.08,hold:Math.max(.02,d-.2),d:.12,g:g*.9,trem:[f/6,.6]},o));};
    return K;}

  // ---------- one piece being played ----------
  let R=null,timer=null,tok=0;
  const wait=(f,s)=>typeof setTimeout==='function'?setTimeout(f,Math.max(0,s*1000)):0;
  function begin(id,sc,from){const s=S(),c=ctx();if(!s||!c||!PIECE[id])return;const mu=musOk()?musBus(s):null,fx=fxBus(s);if(!mu&&!fx)return;
    const L=s.music.loops[SONG[id]],B=60/L.bpm,D=sc.len,t0=c.currentTime+.01-from,mk=sc.marks||{},rm=PIECE[id].room||[.9,.5,.03,.3];
    const r=R={id,c,t0,D,from,q:[],B,cut:false};r.fx=c.createGain();r.fx.gain.value=FX;if(fx)r.fx.connect(fx);r.mu=c.createGain();r.mu.gain.value=MU;if(mu)r.mu.connect(mu);
    r.ld=c.createGain();r.ld.gain.value=MU;if(mu)r.ld.connect(mu);const F=kit(c,r.fx,rm),M=kit(c,r.mu,rm),Z=kit(c,r.ld,rm);F.lim=M.lim=t0+D;
    [[r.fx.gain,FX],[r.mu.gain,MU]].forEach(([p,v])=>{p.setValueAtTime(v,t0+D-.1);p.linearRampToValueAtTime(0,t0+D);});   // nothing of the arrival hangs over its end, the room's echo neither. Only the lane's own chord does (X.ring), and the band comes up under it
    const put=(K,on,t,f,dur)=>{if(!on||typeof t!=='number'||!(t<1e3))return;if(t<from-.02){if(!(t+(dur||0)>from+.25))return;const late=from-t;r.q.push([from,()=>f(K,t0+from,dur-late,late)]);}else r.q.push([t,()=>f(K,t0+t,dur||0,0)]);};
    const pos=p=>{const w=Math.floor(p);return(w+(p-w>=.5?L.swing+(p-w-.5):p-w))*B;},end=D-4*B;
    const X={D,B,len:D,from,hz,
      // the first of these marks the scene has. A scene may spell one its own way: a RegExp takes the first that fits
      m:(...n)=>{for(const k of n){if(k instanceof RegExp){const f=Object.keys(mk).filter(x=>k.test(x)).map(x=>mk[x]).filter(v=>typeof v==='number').sort((a,b)=>a-b);if(f.length)return f[0];}else if(typeof mk[k]==='number')return mk[k];}},
      all:re=>Object.keys(mk).filter(x=>re.test(x)).map(x=>mk[x]).filter(v=>typeof v==='number').sort((a,b)=>a-b),
      fx:(t,f,dur)=>put(F,fx,t,f,dur),mu:(t,f,dur)=>put(M,mu,t,f,dur),                // f(kit, audio time, how long is left, how much was missed). With dur, a sound already under way is joined
      P:p=>end+pos(p),                                                               // the song's beat p of the last bar before the lane (0 to 4; 4 is the lane; below 0 is the bar before)
      at:(p,f,dur)=>put(M,mu,end+pos(p),f,dur),ring:f=>put(Z,mu,D,f,0),
      // a bar of the song itself, by the band's own players: n bars before the lane, bar b of the song, parts, level, and where it goes
      bar:(n,b,parts,g,o)=>{o=o||{};const t=D-n*4*B,on=Math.max(t,o.from||0,from);if(!mu)return;r.q.push([Math.max(from,t),()=>{if(t0+t<.01)return;const v=c.createGain(),p=v.gain;p.value=0;p.setValueAtTime(0,t0+on);p.linearRampToValueAtTime((L.gain||1)*g,t0+on+(o.a||.02));v.connect(o.to?o.to(M,t0):r.mu);
        const pq=x=>{const w=Math.floor(x);return(w+(x-w>=.5?L.swing:0))*B;};L.bar(b,t0+t,v,parts,B,pq);}]);}};
    try{PIECE[id].f(X);}catch(e){if(typeof console!=='undefined')console.error('arrival sound',id,e);}
    r.q.sort((a,b)=>a[0]-b[0]);
    // the lane: the song's own first beat, and the band under it
    if(mu&&!offline(c)){const go=()=>{if(R===r&&!r.cut)band(r);};r.bt=wait(go,t0+D-.1-c.currentTime);}
    flush();if(!offline(c))timer=setInterval(flush,90);}
  function flush(all){const r=R;if(!r)return;const now=r.c.currentTime-r.t0;while(r.q.length&&(offline(r.c)||r.q[0][0]<now+.6)){const f=r.q.shift()[1];try{f();}catch(e){if(typeof console!=='undefined')console.error('arrival sound',r.id,e);}}if(!r.q.length&&timer){clearInterval(timer);timer=null;}}
  function band(r){if(r.led)return;r.led=true;pass=true;try{if(typeof sndMusic==='function')sndMusic();}catch(e){}finally{pass=false;}}
  function drop(r,s){wait(()=>{try{r.fx.disconnect();r.mu.disconnect();r.ld.disconnect();}catch(e){}},s);}
  function end(r,quick){if(timer){clearInterval(timer);timer=null;}clearTimeout(r.bt);r.q=[];r.cut=true;const t=r.c.currentTime,q=(p,tc)=>{if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t);else p.cancelScheduledValues(t);p.setTargetAtTime(0,t,tc);};q(r.fx.gain,.06);q(r.mu.gain,.06);q(r.ld.gain,quick?.06:.75);drop(r,quick?.6:4);}

  const API={
    play(id,o){try{o=o||{};const sc=o.scene;tok++;if(R){end(R,true);R=null;}const c=ctx(),s=S();if(!c||!s||!sc||!sc.len||!PIECE[id])return;const from=o.brief?sc.brief||Math.max(0,sc.len-2.2):0;hold(s);
        if(offline(c)){begin(id,sc,from);return;}
        if(s.band&&s.band.on)s.band.stop(.1);R={c,wait:true};                                                             // the band waits from this moment
        // the film's clock starts on its second frame (the first one paints whatever is painted once, and may be slow), so the sound starts there too. A context that isn't awake yet gets half a second
        const k=tok,t1=performance.now();let n=0,a=0;const go=x=>{if(tok!==k)return;n++;if(n===1){a=x;requestAnimationFrame(go);return;}if(n===2)a=x-Math.min(100,x-a);
          if(c.state!=='running'){if(performance.now()-t1>600){R=null;return;}requestAnimationFrame(go);return;}
          try{begin(id,sc,from+(x-a)/1000);}catch(e){}if(R&&R.wait)R=null;};requestAnimationFrame(go);}catch(e){R=null;}},
    cue(name,a){try{const s=S(),c=ctx();if(!s||!c||c.state!=='running'&&!offline(c)||!CUE[name])return;const b=fxBus(s);if(!b)return;const g=c.createGain();g.gain.value=FX;g.connect(b);CUE[name](kit(c,g,[.8,.5,.03,.25]),c.currentTime+.015,a||{});wait(()=>{try{g.disconnect();}catch(e){}},4);}catch(e){}},
    stop(){try{tok++;const r=R;R=null;if(!r)return;if(r.wait){band(r);return;}const over=r.c.currentTime-r.t0>=r.D-.08;end(r,!over);if(!offline(r.c)&&musOk())band(r);}catch(e){R=null;}},
    has:id=>!!PIECE[id],get on(){return!!R;},_:{flush,SONG,get r(){return R;}}};
  // sounds a scene can ask for by name in its own cues
  const CUE={click:(K,t)=>K.click(t,.2),drip:(K,t)=>K.drip(t,620,.12),knock:(K,t)=>K.wood(t,1,.2),bell:(K,t)=>K.bell(t,{f:hz(84),d:.7,g:.08}),hiss:(K,t)=>K.hiss(t,.4,.1),creak:(K,t)=>K.creak(t,500,.4,.12)};

  // ---------- the pieces. room: [length, brightness, slap, how much] of the place ----------
  // the lane arrives: the song's first chord, left to ring while the band comes in under it
  const land=(X,bass,ns,v,g)=>X.ring((K,t)=>{g*=1.2;K.tone(t,{type:'triangle',f:hz(bass),a:.012,hold:.4,d:2.4,g:.085*g,lp:900});K.tone(t,{f:hz(bass+12),a:.012,hold:.2,d:2.2,g:.08*g});
    ns.forEach((m,i)=>{const x=t+i*.022;if(v==='ep')K.ep(x,m,3.4,.05*g,{p:.1*(i-1.5)});else if(v==='mal')K.mal(x,m,2.2,.07*g,{p:.1*(i-1.5)});else if(v==='sq')K.tone(x,{type:'square',f:hz(m),a:.004,hold:.15,d:2.2,g:.03*g,lp:2600,lp2:900,p:.1*(i-1.5)});else if(v==='glass')K.bell(x,{f:hz(m),r:2,i:.35,a:.004,d:3.2,g:.055*g,p:.1*(i-1.5)});else{K.tone(x,{type:'triangle',f:hz(m),a:.012,hold:.35,d:2.2,g:.05*g,lp:1300});K.vib(x,m+12,2.4,.035*g);}});});
  const line=(X,ns,f)=>ns.forEach(([p,m,d],i)=>X.at(p,(K,t)=>f(K,t,m,d||1,i)));
  const PIECE={
    // Harbord: two pull cords, two notes of a chord; then the room's own tune comes out of a jukebox, small, and turns into the room
    lounge:{room:[.8,.55,.028,.3],f(X){const pull=X.all(/^pull/),cl=X.all(/^click/);
      X.fx(0,(K,t,d)=>K.nz(t,{ft:'lowpass',f:240,a:.5,hold:d-1,d:.5,g:.035}),2.4);
      pull.forEach((x,i)=>X.fx(x,(K,t)=>{for(let k=0;k<4;k++)K.nz(t+k*.017,{f:3400,q:3,d:.008,g:.05+.02*k});}));
      cl.forEach((x,i)=>{X.fx(x,(K,t)=>{K.click(t,.3,{p:i?.2:-.2});K.nz(t+.05,{ft:'highpass',f:5200,d:.09,g:.03});});X.mu(x+.05,(K,t)=>{K.vib(t,[67,76][i%2],1.3,.075);K.tone(t,{type:'triangle',f:hz([48,55][i%2]),a:.05,hold:.3,d:.9,g:.07,lp:800});});});
      X.fx(X.m('tubes'),(K,t)=>{K.tone(t,{type:'triangle',f:123.5,a:.25,hold:.5,d:.7,g:.05,lp:900,trem:[8,.25]});K.click(t,.12);for(let k=0;k<5;k++)K.nz(t+.02+k*.07,{f:4200+k*300,q:4,d:.02,g:.05});});
      X.fx(X.m('bubbles'),(K,t)=>{for(let k=0;k<9;k++){const f=420+hash(k,1)*500;K.tone(t+k*.085+hash(k,2)*.04,{f,f2:f*1.8,slide:.04,a:.004,d:.045,g:.05});}});
      X.fx(X.m('arm'),(K,t)=>{K.motor(t,92,104,.24,.03);});X.fx(X.m('record_drop'),(K,t)=>{K.wood(t,.62,.16);K.nz(t+.03,{ft:'lowpass',f:700,d:.06,g:.16});});
      X.fx(X.m('room'),(K,t)=>K.thump(t,90,.12,.08));const nd=X.m('needle');X.fx(nd,(K,t)=>{K.thump(t,130,.07,.26);K.nz(t,{f:1500,q:.8,d:.05,g:.16});});
      if(nd!=null)X.fx(nd+.05,(K,t,d)=>{K.nz(t,{ft:'highpass',f:4600,a:.05,hold:d*.4,d:d*.6,g:.014});for(let k=0;k<d*13;k++){const x=k/13+hash(k,4)*.07;if(x<d)K.nz(t+x,{f:2200+2600*hash(k,5),q:2,d:.004,g:(.03+.07*hash(k,6))*(1-.8*x/d)});}},X.D-nd-.1);
      // the song's last bar before the first, joined where the needle lands: tinny, then as wide as the room
      const go=X.m('music','needle')||X.P(0),open=X.m('room','lamp1')||X.P(1.5);const spk=(M,t0)=>{const hp=M.filt('highpass',420,.7,M.o),lp=M.filt('lowpass',1900,1.1,hp),q=[hp,lp];[[hp,420,55],[lp,1900,9000]].forEach(([f,a,b])=>{f.frequency.setValueAtTime(a,t0+open);f.frequency.exponentialRampToValueAtTime(b,t0+Math.max(open+.4,X.D-.5));});return lp;};
      X.bar(1,11,{bass:true,keys:true,drums:true},1.05,{from:go,a:.03,to:spk});
      line(X,[[1,74],[1.5,76],[2,79],[2.5,81],[3,83,1.4],[3.5,79]],(K,t,m,d)=>K.vib(t,m,d,.062));
      X.all(/^lamp\d/).forEach((x,i)=>X.fx(x,(K,t)=>K.click(t,.13,{p:i%2?.35:-.35})));X.all(/^lane\d/).forEach((x,i)=>X.fx(x,(K,t)=>K.click(t,.1-.012*i,{p:i%2?-.25:.25})));
      land(X,36,[52,55,59],'keys',1.1);}},
    // Riverdale: one long breath of a chord going down with the sun; windows light as single notes; pigeons, a streetcar far below
    sunset:{room:[.7,.45,0,.22],f(X){const sun=X.m('sun_sinks',/sun/)||.3,down=X.m('sun_down')||X.D*.6,win=X.m('windows'),back=X.m('draw_back')||X.D*.6;
      X.fx(0,(K,t,d)=>{K.nz(t,{f:420,q:.6,pts:[[d*.4,640],[d,360]],a:.7,hold:Math.max(.1,d-1.6),d:.9,g:.05});K.nz(t,{ft:'lowpass',f:170,a:.6,hold:Math.max(.1,d-1.4),d:.8,g:.07});},back+.5);
      const flap=(K,t,n,g,p)=>{for(let k=0;k<n;k++)K.nz(t+k*.062*(1+.02*k),{f:900+200*(k%2),q:.9,a:.008,d:.034,g:g*(1-k/(n+3)),p:p+.05*k});};
      const coo=(K,t,p,g)=>{[[0,.13,390,430],[.2,.36,452,392]].forEach(([dt,L,a,b])=>K.tone(t+dt,{f:a,f2:b,slide:L,a:.05,hold:L-.05,d:.07,g,vib:[24,55],p}));};
      X.fx(X.m('birds'),(K,t)=>flap(K,t,9,.12,-.5));X.fx(X.m('pigeons'),(K,t)=>{flap(K,t,10,.12,.1);flap(K,t+.05,8,.08,.4);coo(K,t+.62,.45,.03);});
      X.fx(Math.max(0,sun+.35),(K,t)=>{[0,.2].forEach((dt,i)=>K.bell(t+dt,{f:1480,r:2.76,i:.7,d:.6,g:.028,p:-.6}));K.tone(t+.1,{type:'triangle',f:98,f2:147,slide:1.1,a:.5,hold:.5,d:.7,g:.045,lp:600,p:-.5});K.nz(t+.1,{f:620,f2:900,q:3,a:.6,hold:.3,d:.8,g:.04,p:-.45});});
      X.mu(sun,(K,t,d)=>{K.pad(t,[53,57,60,64],d,.05,{a:1.1,r:.7,lp:2200,lp2:700});K.tone(t,{type:'triangle',f:hz(41),a:.8,hold:Math.max(.05,d-.9),d:.7,g:.07,lp:600});},Math.max(1,X.P(0)-sun));
      X.mu(sun+.3,(K,t,d)=>K.tone(t,{type:'triangle',f:hz(81),pts:[[d*.35,hz(81)],[d*.42,hz(79)],[d*.72,hz(79)],[d*.8,hz(76)]],a:.5,hold:Math.max(.05,d-1),d:.6,g:.028,lp:2400,vib:[4.6,9]}),Math.max(1,down-sun-.3));   // it goes down as long as the sun does
      if(win!=null)[76,72,79,74,81,76,84,79,72,83].forEach((m,i)=>X.mu(win+.05+i*.15+.05*hash(i,2),(K,t)=>K.vib(t,m,.9,.026+.01*hash(i,3),{p:hash(i,4)*1.4-.7})));
      X.fx(X.m('lamps_on'),(K,t)=>[0,.05,.1].forEach((dt,i)=>K.click(t+dt,.12-.02*i,{p:.25*(i-1)})));X.fx(X.m('window_frame'),(K,t)=>{K.wood(t,.55,.1);K.wood(t+.09,.62,.06);});X.fx(X.m('settle'),(K,t)=>K.wood(t,.8,.07));
      X.at(0,(K,t)=>{K.pad(t,[53,57,59,62],X.B*3.7,.05,{a:.3,r:.5,lp:1500});},4*X.B);X.bar(1,11,{bass:true,drums:true},.85,{a:.6});
      line(X,[[1,74],[2,71],[2.5,74],[3,79,1.5]],(K,t,m,d)=>K.vib(t,m,d+.3,.06));land(X,36,[52,55,59],'keys',1.1);}},
    // College: a full night. Six balls away one after another, a scale in canon, and the pins answer in the same order. Then your lamp
    league:{room:[1.2,.6,.045,.36],f(X){const N=[60,62,64,67,69,72],hit=X.all(/^strike\d/),rl=hit.map(x=>x-.72),qu=X.m('quiet')||X.D*.46,pc=X.m('past_crowd');
      X.fx(0,(K,t,d)=>{K.nz(t,{f:480,q:.8,a:.3,hold:Math.max(.1,d-1),d:.7,g:.06,trem:[3.1,.4]});K.nz(t,{f:1100,q:1.2,a:.4,hold:Math.max(.1,d-1.1),d:.7,g:.022,trem:[4.7,.6]});},qu+.4);
      X.fx(pc,(K,t)=>{K.nz(t-.3,{f:520,q:.8,a:.35,hold:.1,d:.6,g:.09,trem:[3.4,.5]});K.nz(t-.3,{f:1250,q:1.4,a:.35,d:.6,g:.03,trem:[5.1,.6]});});X.fx(X.m('wall_lights'),(K,t)=>[0,.07,.14].forEach((dt,i)=>K.click(t+dt,.09-.02*i,{p:.3*(i-1)})));
      rl.forEach((x,i)=>{const h=hit[i]!=null?hit[i]:x+1,p=(i-2.5)*.24;X.fx(x,(K,t)=>{K.thump(t,115,.1,.16,{p});K.nz(t,{ft:'lowpass',f:700,f2:300,a:.05,hold:Math.max(.02,(h-x)*.5),d:Math.max(.1,(h-x)*.5),g:.12,trem:[13,.5],p});});X.mu(x,(K,t)=>{K.tone(t,{type:'triangle',f:hz(N[i%6]-12),a:.012,d:.6,g:.1,lp:900,p});K.vib(t,N[i%6]+12,.7,.05,{p});});});
      hit.forEach((x,i)=>{const p=(i-2.5)*.24;X.fx(x,(K,t)=>{for(let k=0;k<6;k++)K.wood(t+k*.028+hash(k,i)*.02,.8+.5*hash(i,k),(.17-.02*k)*(k?.7:1),{p});K.nz(t,{f:900,q:.7,d:.14,g:.12,p});});X.mu(x,(K,t)=>K.vib(t,N[i%6]+12,1.1,.05,{p}));});
      const yay=(K,t,g,p)=>[[620,.9],[1150,1.3],[2300,1.2]].forEach(([f,q],i)=>K.nz(t,{f,f2:f*1.12,q,a:.09,hold:.08,d:.34,g:g*[1,.7,.25][i],trem:[9+i,.35],p}));
      hit.forEach((x,i)=>X.fx(x+.07,(K,t)=>yay(K,t,.05+.008*i,(i-2.5)*.2)));const lo=X.m('lamp_on');X.fx(lo,(K,t)=>{K.click(t,.3);K.creak(t+.12,900,.3,.03);yay(K,t+.1,.085,0);});X.fx(X.m('settle'),(K,t)=>K.wood(t,.7,.07));
      X.bar(1,11,{bass:true,keys:true,drums:true},1,{a:.3,from:lo||0});line(X,[[2.5,79],[3,81],[3.5,83]],(K,t,m)=>K.vib(t,m,.8,.06));land(X,36,[52,55,59],'keys',1.2);}},
    // Sherbourne: neon finding its letters in a puddle; four notes going down, a drop, and the same four the right way up
    lot:{room:[1.1,.6,.07,.34],f(X){const l0=X.m('letter_first','buzz'),l1=X.m('letter_last')||(l0||0)+1.1,neon=l0==null?[]:[0,1,2,3,4,5,6,7,8].map(i=>l0+(l1-l0)*i/8),dr=X.m('drop'),tip=X.m('look_up')||(dr!=null?dr+.3:X.D*.55),on=neon.length?neon[0]:null;
      X.fx(0,(K,t,d)=>{K.nz(t,{ft:'lowpass',f:300,a:.3,hold:Math.max(.1,d-1),d:.7,g:.06});},X.D-.4);
      neon.forEach((x,i)=>X.fx(x,(K,t)=>{[[0,.03],[.05,.02],[.09,.07]].forEach(([dt,L])=>K.buzz(t+dt,L,.035,{p:-.4+.16*(i%6)}));K.nz(t,{ft:'highpass',f:5000,d:.015,g:.07});}));
      if(on!=null)X.fx(on+.2,(K,t,d)=>K.buzz(t,d,.012),Math.max(.3,X.D-on-.7));
      ['drip','drop'].map(k=>X.m(k)).forEach((x,i)=>X.fx(x,(K,t)=>{K.drip(t,560+90*i,.2);K.drip(t+.16,820,.05,{p:.4});}));
      const w=X.B*.42;[76,74,71,67].forEach((m,i)=>X.mu(Math.max(.25,on||.25)+i*w,(K,t)=>K.ep(t,m,1.6,.07,{p:.2-.13*i,to:K.filt('lowpass',900+100*i,.8)})));X.mu(.15,(K,t,d)=>K.pad(t,[53,57,60,64],d,.035,{a:.6,r:.5,lp:900}),Math.max(.5,tip-.15));
      X.fx(X.m('frame_on'),(K,t)=>{K.buzz(t,.12,.04);K.click(t,.12);});X.fx(X.m('up'),(K,t)=>K.nz(t-.15,{f:420,f2:900,q:.8,a:.2,d:.4,g:.06}));X.fx(X.m('door'),(K,t)=>{K.click(t,.16);K.creak(t+.03,620,.35,.06);});X.fx(X.m('settle'),(K,t)=>K.wood(t,.65,.08));X.fx(X.m('light_out'),(K,t)=>K.nz(t,{f:500,f2:1500,q:.8,a:.3,d:.35,g:.045}));
      const dl=X.m('drop_lane');X.fx(dl,(K,t)=>{K.drip(t,470,.18);K.drip(t+.13,700,.08,{p:-.35});K.drip(t+.22,940,.05,{p:.35});K.thump(t,120,.16,.12);K.nz(t,{f:900,pts:[[.12,1700],[.5,500]],q:.8,a:.03,d:.5,g:.07});});X.mu(dl,(K,t)=>[79,83,86].forEach((m,i)=>K.bell(t+.05*i,{f:hz(m),r:2,i:.3,a:.004,d:1,g:.035,p:.3*(i-1)})));X.fx(X.m('go_in'),(K,t)=>K.nz(t,{f:380,f2:760,q:.8,a:.25,d:.3,g:.06}));   // the last drop: it breaks the puddle, and the lane is in it
      X.bar(1,7,{bass:true,keys:true,drums:true},1.05,{a:.3,from:tip});line(X,[[2,67],[2.5,71],[3,74],[3.5,76]],(K,t,m,d)=>K.bell(t,{f:hz(m+12),r:2,i:.35,a:.004,d:1.4,g:.055}));land(X,36,[55,59,62,64],'ep',1.3);}},
    // Street: rail joints keep the time and slow with the train; its two-note door chime is the tune
    rain:{room:[.7,.5,.02,.28],f(X){const br=X.m('brake')||X.D*.27,st=X.m('stop')||X.D*.5,op=X.m('doorsOpen'),ch=X.m('chime'),go=X.m('stepOff')||(op||st)+.5;
      X.fx(0,(K,t,d,late)=>{K.nz(t,{ft:'highpass',f:3600,a:.2,hold:Math.max(.1,d-1),d:.8,g:.03});for(let k=0;k<d*16;k++)K.nz(t+k/16+hash(k,1)*.05,{f:2600+3000*hash(k,2),q:3,d:.012,g:.02+.05*hash(k,3)*(1-.6*k/(d*16)),p:hash(k,4)*1.6-.8});},X.D-.3);
      X.fx(0,(K,t,d)=>{K.nz(t,{ft:'lowpass',f:330,f2:110,a:.25,hold:Math.max(.05,d*.55),d:d*.4,g:.15,trem:[11,.35,3]});K.tone(t,{type:'sawtooth',f:88,f2:41,slide:d,a:.3,hold:Math.max(.05,d*.6),d:d*.35,g:.035,lp:420});},st);
      let x=.1,g=.36;for(let k=0;k<14&&x<st-.08;k++){const y=x,v=1-.45*x/st;X.fx(y,(K,t)=>[0,.075+.05*y/st].forEach((dt,i)=>{K.wood(t+dt,.5,.12*v*(i?.7:1),{p:.2*(i?1:-1)});K.thump(t+dt,128,.07,.3*v*(i?.7:1),{p:.2*(i?1:-1)});K.nz(t+dt,{f:1300,q:1.4,d:.018,g:.13*v});}));if(x>br)g=Math.min(.85,g*1.22);x+=g;}
      X.fx(br,(K,t,d)=>{K.tone(t,{f:1720,f2:1290,slide:d,a:d*.35,hold:d*.3,d:d*.33,g:.018,vib:[17,14]});K.tone(t,{f:2590,f2:1960,slide:d,a:d*.4,hold:d*.3,d:d*.28,g:.008,vib:[13,18]});K.nz(t,{f:2400,f2:1300,q:3,a:d*.4,hold:d*.2,d:d*.38,g:.05});},Math.max(.3,st-br));
      X.fx(st,(K,t)=>{K.hiss(t,.42,.09);K.thump(t,85,.16,.22);});X.fx(op,(K,t)=>{K.nz(t,{f:520,f2:900,q:1.2,a:.06,hold:.16,d:.16,g:.12});K.wood(t+.36,.5,.16);K.hiss(t,.2,.05);});
      if(ch!=null){X.mu(ch,(K,t)=>{K.ep(t,76,1.3,.11);K.ep(t+.24,72,1.6,.11);});}X.fx(X.m('signBuzz'),(K,t)=>{K.buzz(t,.05,.03);K.buzz(t+.09,.5,.014);});
      X.mu(.05,(K,t,d)=>K.pad(t,[45,52,60,64,67],d,.03,{a:.5,r:.6,lp:1100}),Math.max(.5,st-.2));
      X.all(/^neon/).forEach(x=>X.fx(x,(K,t)=>{K.nz(t,{f:1500,f2:600,q:1.2,a:.1,d:.25,g:.07,p:.3});K.tone(t,{type:'sawtooth',f:252,f2:226,a:.08,hold:.04,d:.2,g:.03,lp:1700});}));
      X.fx(X.m('passengerOff'),(K,t)=>{for(let k=0;k<5;k++){const x=t+.03+k*.267,g=.17*Math.pow(.72,k),p=-.16*k;K.wood(x,.62+.05*(k%2),g,{p});K.nz(x+.012,{f:2600,q:.9,a:.004,d:.05,g:g*.5,p});}});   // wet shoes on the platform
      X.fx(X.m('land'),(K,t)=>K.wood(t,.7,.09));X.bar(1,7,{bass:true,keys:true,drums:true},1.05,{a:.4,from:go-.3});line(X,[[2,76],[2.5,72],[3,79],[3.5,76]],(K,t,m)=>K.bell(t,{f:hz(m),r:2,i:.35,a:.004,d:1.3,g:.06}));land(X,36,[55,59,62,64],'ep',1.3);}},
    // Junction: the conveyor is the band. A mallet scale goes up with the pins, over the top, and down into the cup
    machine:{room:[.9,.55,.035,.3],f(X){const top=X.m('overTheTop')||X.D*.32,lg=X.m('letGo'),cup=X.m('cup')||X.D*.49,part=X.m('doorsPart'),low=X.m('lower'),set=X.m('setDown'),e=X.B/4;
      X.fx(0,(K,t,d)=>{K.motor(t,58,62,d,.022);K.nz(t,{ft:'lowpass',f:260,a:.2,hold:Math.max(.1,d-.7),d:.5,g:.08});},Math.max(1,(part||X.P(1))));
      for(let k=0;k*e<Math.min(lg||cup,X.D-1.2);k++)X.fx(k*e+.04,(K,t)=>{K.iron(t,k%4?620:410,.06,k%4?.035:.07,{p:k%2?.15:-.15});K.nz(t,{f:k%2?2400:1700,q:3,d:.014,g:.08});});
      const up=[55,57,60,62,64,67,69,72,74,76,79,81,84];const n=Math.max(4,Math.min(13,Math.floor(top/e)));for(let i=0;i<n;i++)X.mu(.04+top*i/n,(K,t)=>K.mal(t,up[Math.round(i*12/n)],.4,.11+.002*i,{p:-.4+.8*i/n}));X.mu(top,(K,t)=>{K.mal(t,84,.8,.12);K.mal(t,79,.8,.07);});
      const dn=[81,79,76,72,69,67,64,60];dn.forEach((m,i)=>X.mu(top+(cup-top)*(.25+.72*i/8),(K,t)=>K.mal(t,m,.35,.1,{p:.4-.1*i})));
      X.fx(cup,(K,t)=>{K.iron(t,196,.3,.14);K.wood(t,.8,.26);for(let k=0;k<4;k++)K.wood(t+.06+k*.045,1+.12*k,.09);});X.all(/^clack/).forEach(x=>X.fx(x,(K,t)=>{K.wood(t,.9,.13);K.iron(t,330,.08,.05);}));X.fx(X.m('wheel'),(K,t)=>{K.iron(t,247,.3,.1);K.thump(t,100,.12,.2);});X.fx(lg,(K,t)=>{K.iron(t,494,.08,.07);K.nz(t+.05,{f:1500,f2:500,q:1,a:.1,d:.3,g:.06});});X.fx(X.m('rackFull'),(K,t)=>{K.iron(t,392,.16,.08);K.wood(t+.02,1.1,.1);});
      X.fx(part,(K,t)=>{K.hiss(t,.35,.09);K.motor(t,110,150,.5,.05);K.iron(t+.5,220,.2,.07);});
      X.fx(low,(K,t,d)=>{K.motor(t,130,78,d,.05);K.hiss(t+d-.15,.3,.04);},set?Math.max(.3,set-low):.6);X.fx(set,(K,t)=>{for(let k=0;k<10;k++)K.wood(t+k*.011+hash(k,3)*.02,.85+.4*hash(k,7),.1,{p:(k%4-1.5)*.2});K.thump(t,92,.16,.3);});X.fx(X.m('liftAway'),(K,t)=>{K.motor(t,84,132,.5,.035);});X.fx(X.m('land'),(K,t)=>K.wood(t,.6,.08));
      X.bar(1,7,{bass:true,keys:true,drums:true},1.05,{a:.3,from:Math.max(cup+.1,X.P(0))});line(X,[[2,67],[2.5,69],[3,71],[3.5,74]],(K,t,m)=>K.mal(t,m+12,.5,.07));land(X,36,[55,59,62,64],'ep',1.3);}},
    // Liberty: a tube warms, keys click, and the song is drawn a voice at a time, as the picture is
    crt:{room:[.45,.6,0,.16],f(X){const on=X.m('knob','dot')||.1,ln=X.m('line')||on+.4,warm=X.m('opens','hillsDraw')||on+.5,wire=X.m('fly')||X.D*.25,real=X.m('scan')||X.D*.83,e=X.B/2;
      X.fx(on,(K,t)=>{K.click(t,.26);K.thump(t+.02,96,.16,.26);K.nz(t+.03,{ft:'highpass',f:4000,a:.02,d:.3,g:.05});});X.fx(on+.05,(K,t,d)=>{K.tone(t,{f:2400,f2:7400,slide:.7,a:.3,hold:Math.max(.1,d-1),d:.6,g:.006});K.tone(t,{type:'sawtooth',f:60,a:.2,hold:Math.max(.1,d-.7),d:.5,g:.03,lp:500});},Math.max(1,real-on));
      X.fx(ln,(K,t)=>{K.tone(t,{type:'square',f:330,f2:1320,slide:.16,a:.01,hold:.08,d:.12,g:.025,lp:3200});});X.fx(warm,(K,t)=>K.nz(t,{f:900,f2:3800,q:1,a:.2,d:.3,g:.05}));
      X.all(/^nameDraws/).forEach(x=>{for(let k=0;k<9;k++)X.fx(x+k*.075+.02*hash(k,2),(K,t)=>{K.wood(t,1.9+.3*hash(k,5),.09);K.nz(t+.03,{f:3300,q:2,d:.008,g:.05});});});
      const CH=[[57,60,64],[57,60,65],[55,60,64],[55,59,62]],AR=[[57,60,64],[53,57,60],[55,59,62]];
      for(let k=1;X.D-k*e/2>Math.max(X.from,ln+.1)&&k<44;k++){const x=X.D-k*e/2,b=Math.floor((k-1)/16),c=AR[2-b]||AR[0],u=x/X.D,q=(16-((k-1)%16))-1;X.mu(x,(K,t)=>K.tone(t,{type:'square',f:hz(c[q%3]+12+(q%6>2?12:0)),a:.003,hold:.02,d:.1,g:.014+.018*u,lp:700+3800*u*u,p:q%2?.25:-.25}));}
      for(let k=1;X.D-k*e>wire&&k<17;k++)X.mu(X.D-k*e,(K,t)=>{const b=Math.floor((k-1)/8),r=[43,41,45][b];K.tone(t,{type:'triangle',f:hz(r+(k%2?12:0)),a:.004,d:.26,g:k%2?.09:.15,lp:1100});});
      line(X,[[0,74],[1,76],[2,79],[2.5,83],[3,86],[3.5,83]],(K,t,m)=>K.tone(t,{type:'square',f:hz(m),a:.004,hold:.12,d:.22,g:.034,lp:3400,vib:[6,8]}));
      X.all(/^(scan|hillsDraw|lookDown)$/).forEach(x=>X.fx(x,(K,t)=>K.nz(t,{f:3200,f2:700,q:2,a:.02,d:.35,g:.07})));X.fx(X.m('ballDraw'),(K,t)=>[0,1,2,3].forEach(k=>K.tone(t+k*.05,{type:'square',f:hz([57,64,69,72][k]),d:.05,g:.03,lp:2600})));X.fx(X.m('pyramidHit'),(K,t)=>{K.thump(t,140,.1,.16);[81,76,72,69,64].forEach((m,k)=>K.tone(t+[0,.05,.1,.2,.34][k],{type:'square',f:hz(m),f2:hz(m-3),a:.002,d:.08,g:.042-.004*k,lp:3200,p:-.08*k}));K.wood(t+.34,1.3,.06,{p:-.3});K.wood(t+.54,1.5,.04,{p:-.35});});X.fx(X.m('underName'),(K,t)=>K.nz(t-.12,{f:700,pts:[[.14,1700],[.4,450]],q:.9,a:.13,d:.28,g:.07}));X.fx(X.m('ballSettles'),(K,t)=>{K.tone(t,{type:'square',f:220,f2:110,slide:.08,a:.003,d:.12,g:.05,lp:1500});});X.fx(X.m('rackInWire'),(K,t)=>{for(let k=0;k<5;k++)K.tone(t+k*.03,{type:'square',f:hz(72+[0,4,7,12,16][k]),d:.05,g:.035,lp:4000});});X.fx(X.m('land'),(K,t)=>{K.wood(t,.7,.1);K.thump(t,110,.1,.14);});
      land(X,45,[57,60,64],'sq',1.3);}},
    // Bremner: the song heard under water, bubbles over it, until the glass is behind you
    tank:{room:[1.6,.35,.06,.42],f(X){const out=X.m('dry')||X.D*.65,sh=X.m('shoalTurns'),ray=X.m('rayRises'),rl=Math.max(.6,(X.m('tailPasses')||out+.15)-(ray||out-.8)),wide=(M,t0)=>{const f=M.filt('lowpass',330,1.4,M.w);f.frequency.setValueAtTime(330,t0+Math.max(X.from,out-.35));f.frequency.exponentialRampToValueAtTime(9000,t0+Math.max(X.from,out-.35)+.8);return f;};
      X.fx(0,(K,t,d)=>{K.nz(t,{ft:'lowpass',f:900,pts:[[.7,240],[d,300]],a:.05,hold:Math.max(.1,d-.7),d:.6,g:.11});K.tone(t,{f:98,f2:82,a:.4,hold:Math.max(.1,d-1),d:.6,g:.03});},out+.2);
      const bub=(K,t,n,L,g)=>{for(let k=0;k<n;k++){const f=230+hash(k,n)*430,u=k/n;K.tone(t+L*Math.pow(u,1.2)+.05*hash(k,3),{f,f2:f*1.9,slide:.06,a:.007,d:.06,g:g*(1-.6*u),p:hash(k,5)*1.4-.7});}};
      X.fx(.03,(K,t)=>bub(K,t,20,1.1,.09));X.all(/bubbl/).forEach(x=>X.fx(x,(K,t)=>bub(K,t,12,.7,.08)));X.fx(sh,(K,t)=>K.nz(t,{f:500,pts:[[.18,1500],[.5,380]],q:1.1,a:.14,d:.4,g:.16,p:.2}));X.fx(ray,(K,t,d)=>{const o={a:d*.45,hold:d*.1,d:d*.65};K.tone(t,Object.assign({f:62,pts:[[d*.5,96],[d*1.1,54]],g:.1},o));K.tone(t,Object.assign({type:'triangle',f:124,pts:[[d*.5,188],[d*1.1,108]],g:.06},o));K.nz(t,Object.assign({ft:'lowpass',f:200,pts:[[d*.5,440],[d*1.1,170]],g:.11},o));},rl);
      X.bar(2,6,{bass:true,keys:true},.6,{to:wide,a:.6});X.bar(1,7,{bass:true,keys:true,drums:true},.9,{to:wide});X.mu(.2,(K,t,d)=>K.pad(t,[45,52,57,60,64],d,.03,{a:.9,r:.9,lp:600}),Math.max(1,out-.2));
      line(X,[[-4,69],[-2.5,72],[-1,76],[.5,74],[2,71],[3,76],[3.5,79]],(K,t,m,d,i)=>K.mal(t,m,1,i<5?.15:.085,{to:i<5?K.filt('lowpass',800,.8):null}));X.fx(out,(K,t)=>{K.nz(t,{ft:'lowpass',f:500,f2:2600,a:.18,d:.3,g:.08});});X.fx(out+.35,(K,t)=>K.drip(t,900,.09));X.fx(out+.75,(K,t)=>K.drip(t,700,.05,{p:.4}));X.fx(X.m('tailPasses'),(K,t)=>K.nz(t-.1,{f:600,pts:[[.15,1600],[.45,400]],q:1,a:.12,d:.35,g:.12,p:.3}));X.fx(X.m('plateSwings'),(K,t)=>{K.iron(t,392,.5,.05);K.creak(t+.1,760,.3,.035);});X.fx(X.m('hoist'),(K,t,d)=>{K.motor(t,92,110,d,.03);for(let k=0;k<d*9;k++)K.iron(t+k*.11,700+60*(k%2),.04,.025);},Math.max(.3,(X.m('plateGone')||X.D-.2)-(X.m('hoist')||0)));X.fx(X.m('land'),(K,t)=>K.wood(t,.65,.08));land(X,45,[57,60,64],'sq',1.1);}},
    // Leslie Spit: wind over a field, one thin whistle, and the pins come up as knocks climbing away from you
    field:{room:[.6,.35,0,.16],f(X){const up=X.m('pins_up'),wi=X.m('wind'),bo=X.m('boards'),wl=X.m('window_lands');
      X.fx(0,(K,t,d)=>{K.nz(t,{f:480,q:.8,pts:[[.6,760],[1.3,420],[Math.max(1.5,(wi||2.4)+.4),1150],[d,420]],a:.4,hold:Math.max(.1,d-1.1),d:.7,g:.11});K.nz(t,{ft:'highpass',f:4500,a:.5,hold:Math.max(.1,d-1.4),d:.8,g:.012,trem:[2.1,.8]});},(wl||X.D)-.1);
      if(up!=null)[52,55,57,60,62,64,67,69,72,74,76,79].forEach((m,i)=>X.fx(up+1.15*(1-Math.pow(1-i/12,1.5)),(K,t)=>{K.wood(t,.75+.07*i,.24*(1-.062*i),{p:(i%3-1)*.4*(1-i/14)});K.nz(t-.03<0?t:t-.02,{ft:'lowpass',f:700,a:.012,d:.03,g:.12*(1-.07*i)});}));if(up!=null)[57,64,69,72,76].forEach((m,i)=>X.mu(up+.04+i*.24,(K,t)=>K.mal(t,m,.4,.05-.005*i)));
      X.fx(X.m('crow'),(K,t)=>{[0,.27].forEach((dt,i)=>[[560,.05],[1130,.045],[1690,.03]].forEach(([f,g])=>K.tone(t+dt,{type:'sawtooth',f:f*.9,pts:[[.05,f*1.06],[.18,f*.8]],a:.02,hold:.09,d:.08,g:g*.6*(i?.7:1),lp:2300,trem:[62,.8],p:.55})));});
      X.fx(X.m('gate_opens'),(K,t)=>{K.creak(t,720,.55,.06,{p:-.2});K.iron(t,900,.07,.05);});X.fx(wi,(K,t)=>{K.nz(t,{f:500,pts:[[.45,1900],[1.1,520]],q:.7,a:.4,d:.8,g:.15,p:-.1});for(let k=0;k<11;k++)K.wood(t+.2+k*.06+.03*hash(k,1),1.1+.5*hash(k,2),.022,{p:-.7+.13*k});});
      X.fx(bo,(K,t)=>{for(let k=0;k<6;k++)K.wood(t+k*.085,.62+.03*k,.13-.008*k,{p:k%2?.12:-.12});});X.fx(X.m('window_falls'),(K,t,d)=>{K.nz(t,{f:420,f2:1300,q:1,a:d*.8,d:d*.22,g:.08});for(let k=0;k<6;k++)K.nz(t+d*Math.sqrt((k+1)/7),{f:1500+90*k,q:3,d:.012,g:.035+.006*k});},Math.max(.2,(wl||X.D-.2)-(X.m('window_falls')||0)));X.fx(wl,(K,t)=>{K.wood(t,.45,.2);K.thump(t,105,.12,.2);});X.fx(X.m('back_row'),(K,t)=>{for(let k=0;k<4;k++)K.wood(t+k*.05,1.15+.12*k,.07,{p:.12*(k-1.5)});});
      // a whistle, alone, in the song's own minor
      const w=(K,t,m,d,g)=>{K.tone(t,{f:hz(m)*.97,pts:[[.07,hz(m)]],a:.06,hold:Math.max(.02,d-.1),d:.16,g,vib:[5.4,16]});K.nz(t,{f:hz(m),q:14,a:.05,hold:Math.max(.02,d-.1),d:.12,g:g*.8});};
      line(X,[[-3,76,1],[-2,81,1.4],[-.5,79,.45],[0,76,1.6]],(K,t,m,d)=>w(K,t,m,d*X.B,.06));line(X,[[2,74,.45],[2.5,76,.45],[3,79,.9]],(K,t,m,d)=>w(K,t,m,d*X.B,.045));X.bar(1,7,{bass:true,keys:true,drums:true},.95,{a:1.1,from:X.P(.9)});land(X,45,[57,60,64],'sq',1.2);}},
    // Bluffs: lights out, one note lower each time, under a ship that hums an open chord; then notes going up with the pins
    town:{room:[2,.5,0,.42],f(X){const l0=X.m('lights_out'),l1=X.m('last_light')||(l0||0)+1,off=l0==null?[]:[0,1,2,3,4,5,6].map(i=>l0+(l1-l0)*Math.pow(i/6,.85)),op=X.m('hatch_opens','ship_opens'),be=X.m('beam_down')||X.D*.32,dr=X.m('pins_rise')||be+.35,rd=X.m('ride_down');X.fx(X.m('ship_opens'),(K,t)=>{K.hiss(t,.4,.03);K.iron(t,165,.5,.05);});X.fx(X.m('roof'),(K,t)=>{K.wood(t,.42,.18);K.thump(t,96,.12,.2);K.nz(t,{f:1300,f2:500,q:.8,a:.03,d:.25,g:.08});});X.fx(X.m('attic'),(K,t)=>{K.creak(t,600,.22,.05);K.wood(t+.2,.5,.1);});
      X.fx(0,(K,t,d)=>{for(let k=0;k<d*2.3;k++)for(let j=0;j<4;j++)K.tone(t+k*.44+j*.045,{f:4300+90*(k%2),a:.006,d:.026,g:.013*(1-k/(d*2.6)),p:k%2?.6:-.55});K.nz(t,{ft:'lowpass',f:280,a:.4,hold:Math.max(.1,d-1),d:.6,g:.05});},Math.max(1,be));
      off.slice(0,9).forEach((x,i)=>{X.fx(x,(K,t)=>K.click(t,.11,{p:hash(i,3)*1.2-.6}));X.mu(x,(K,t)=>K.bell(t,{f:hz([84,81,79,76,72,71,69,67,65][i]),r:2,i:.3,a:.004,d:.9,g:.045,p:hash(i,3)*1.2-.6}));});
      X.mu(.1,(K,t,d)=>{K.pad(t,[41,48,53,57],d,.075,{a:1.2,r:.8,lp:700,lp2:1500,trem:[1.7,.3]});},Math.max(1,X.P(0)-.1));
      X.fx(op,(K,t)=>{K.motor(t,74,98,.6,.03);K.hiss(t,.5,.035);});X.mu(be,(K,t)=>{[72,76,83].forEach((m,i)=>K.tone(t+.03*i,{type:'triangle',f:hz(m),a:.35,hold:.5,d:1.2,g:.026,vib:[5,7],p:.3*(i-1)}));});X.fx(be,(K,t)=>K.nz(t,{f:1500,f2:4200,q:1.2,a:.4,hold:.4,d:.8,g:.03}));
      [65,69,71,76,77,81,83,88].forEach((m,i)=>X.mu(dr+.03+i*.16,(K,t)=>K.bell(t,{f:hz(m),r:2,i:.3,a:.01,d:1.3,g:.05-.002*i,p:i%2?.3:-.3})));
      X.fx(rd,(K,t)=>K.nz(t,{f:900,f2:380,q:.9,a:.3,hold:.2,d:.7,g:.04}));
      if(rd!=null)X.fx(rd+.1,(K,t,d)=>{K.nz(t,{ft:'lowpass',f:170,pts:[[d*.55,430],[d*1.3,140]],a:d*.55,d:d*.8,g:.2});K.tone(t,{f:88,pts:[[d*.55,104],[d*1.3,62]],a:d*.55,d:d*.8,g:.1});K.nz(t,{f:500,pts:[[d*.55,900],[d*1.3,300]],q:1,a:d*.55,d:d*.6,g:.045});},Math.max(.3,(X.m('roof')||rd+.5)-rd-.1));   // one pin goes by close, big and slow
      X.fx(X.m('lane'),(K,t)=>K.wood(t,.7,.06));X.bar(1,7,{bass:true,keys:true,drums:true},1,{a:1});line(X,[[2,79],[3,83]],(K,t,m)=>K.bell(t,{f:hz(m),r:2,i:.3,a:.006,d:1.6,g:.045}));land(X,41,[69,71,76,81],'glass',1.2);}},
    // Downsview: one chord held across a desert, the heat going out of it; the stars come out on top of it
    eclipse:{room:[2.3,.55,0,.5],f(X){const sh=X.m('shadow_runs')||X.D*.25,st=X.m('stars')||X.D*.38,ri=X.m('ring_flares')||st+.4,bo=X.m('light_runs_down')||X.D*.75;
      X.fx(0,(K,t,d)=>{K.nz(t,{f:700,q:1.1,pts:[[Math.max(.2,sh),900],[Math.max(.3,st),300],[d,420]],a:.3,hold:Math.max(.1,d-1.1),d:.7,g:.08});},X.D-.4);
      X.fx(0,(K,t,d)=>{K.tone(t,{f:5200,a:.2,hold:Math.max(.1,d-.6),d:.4,g:.009,trem:[31,.9]});},Math.max(.5,sh+.2));
      X.fx(sh,(K,t)=>{K.nz(t,{ft:'lowpass',f:240,pts:[[Math.max(.25,st-sh),1000],[Math.max(.4,st-sh)+.7,200]],a:Math.max(.2,(st-sh)*.9),d:.9,g:.22});});
      X.mu(.1,(K,t,d)=>{K.pad(t,[41,48,53,60],d,.07,{a:.8,r:1,lp:2600,lp2:800});K.pad(t+.2,[69,76],d-.2,.022,{a:1,r:.8,lp:3000,lp2:1000});},Math.max(1,X.P(1)-.1));
      [88,83,93,81,86,95,89,84,91,76,88,83].forEach((m,i)=>X.mu(st+.6*Math.pow(i/12,1.6),(K,t)=>K.bell(t,{f:hz(m),r:2.76,i:.25,a:.004,d:1.4,g:.03,p:hash(i,8)*1.6-.8})));
      X.mu(ri,(K,t)=>{[64,71,76,83].forEach((m,i)=>K.tone(t,{type:'triangle',f:hz(m),a:.18,hold:.35,d:1.5,g:.04,lp:3200,p:.25*(i-1.5),vib:[4.4,6]}));K.bell(t,{f:hz(76),r:2,i:.5,d:2,g:.07});});
      X.fx(X.m('through_the_arch'),(K,t)=>{K.nz(t-.2,{f:420,pts:[[.35,900],[.9,300]],q:.8,a:.3,d:.6,g:.1});K.thump(t,70,.3,.12);});X.fx(bo,(K,t,d)=>{for(let k=0;k<6;k++){const x=t+d*k/6;K.tone(x,{f:250-12*k,a:.001,d:.07,g:.17-.014*k});K.nz(x,{f:700,q:2,d:.03,g:.18-.015*k});}},Math.max(.4,(X.m('lane')||bo+.7)-bo));
      X.bar(1,7,{bass:true,keys:true,drums:true},.95,{a:1});line(X,[[2,81],[3,79]],(K,t,m)=>K.bell(t,{f:hz(m),r:2,i:.3,a:.006,d:1.6,g:.045}));land(X,41,[69,71,76,81],'glass',1.25);}},
    // Tower: nearly nothing. A slow bell for the pin that turns; then a door you hear, a breath, a door you hear better
    orbit:{room:[1.9,.45,0,.4],f(X){const pn=X.m('pin_passes'),wr=X.m('wrench_passes'),d1=X.m('outer_door'),d2=X.m('inner_door'),br=X.m('breath'),gv=X.m('gravity'),bl=X.m('ball_lands'),la=X.m('lamps');X.fx(X.m('lock_light'),(K,t)=>{K.click(t,.1);K.bell(t+.02,{f:hz(76),r:2,i:.3,d:.5,g:.04});});
      X.mu(0,(K,t,d)=>{K.pad(t,[41,48,57,64],d,.045,{a:1.4,r:.9,lp:900});},Math.max(1,X.P(0)));X.mu(.4,(K,t,d)=>K.pad(t,[71,76],d,.02,{a:1.2,r:.9,lp:2400}),Math.max(1,X.P(0)-.4));
      if(pn!=null)[76,83,81,88,83,76].forEach((m,i)=>X.mu(pn+i*.33,(K,t)=>K.bell(t,{f:hz(m),r:2,i:.3,a:.006,d:1.5,g:.055-.005*i,p:-.6+.24*i})));X.fx(wr,(K,t)=>{K.bell(t,{f:1480,r:1.41,i:.8,d:.9,g:.03,p:.4});K.bell(t+.3,{f:1390,r:1.41,i:.6,d:.7,g:.016,p:.1});});
      X.fx(0,(K,t,d)=>{K.nz(t,{ft:'lowpass',f:210,a:.6,hold:Math.max(.1,d-1.1),d:.5,g:.06});},d1||X.D*.5);
      X.fx(d1,(K,t)=>{const o={to:K.filt('lowpass',420,.8)};K.iron(t,130,.4,.24,o);K.thump(t,88,.2,.25);K.motor(t+.03,66,74,.45,.05,o);});
      X.fx(br,(K,t)=>{K.nz(t,{ft:'highpass',f:900,f2:4200,a:.08,hold:.06,d:.26,g:.06});K.nz(t,{f:1800,q:.8,a:.08,hold:.05,d:.26,g:.07});});
// the inner door is an iris: eight leaves of steel sliding over each other, a rising ring of ticks
      X.fx(d2,(K,t)=>{K.iron(t,196,.16,.08);K.nz(t,{f:900,f2:2600,q:1.1,a:.12,hold:.12,d:.22,g:.09});K.motor(t,96,150,.42,.03);for(let k=0;k<8;k++)K.iron(t+.03+k*.05,520+55*k,.05,.035,{p:.35*Math.cos(k*.8)});});
      if(d2!=null&&gv!=null)X.mu(d2+.1,(K,t,d)=>{K.tone(t,{f:hz(76),a:.2,hold:Math.max(.02,d-.25),d:.1,g:.03,vib:[4,14]});},gv-d2-.1);   // the ball, floating: one held note
      X.fx(gv,(K,t,d)=>{K.tone(t,{f:220,f2:82,slide:d,a:.03,hold:d*.6,d:d*.4,g:.1});K.nz(t,{f:900,f2:260,q:1,a:d*.7,d:d*.35,g:.06});},Math.max(.12,(bl||0)-(gv||0)));                          // and then it has weight
      X.fx(bl,(K,t)=>{K.thump(t,104,.18,.24);K.wood(t,.5,.15);K.nz(t,{ft:'lowpass',f:420,d:.12,g:.2});K.wood(t+.13,.56,.05);});if(la!=null)[0,.13,.26].forEach((dt,i)=>X.fx(la+dt,(K,t)=>K.click(t,.14-.03*i,{p:i%2?.2:-.2})));
      X.bar(1,7,{bass:true,keys:true,drums:true},1,{a:1.2});line(X,[[2,83],[3,79]],(K,t,m)=>K.bell(t,{f:hz(m),r:2,i:.3,a:.006,d:1.6,g:.04}));land(X,41,[69,71,76,81],'glass',1.2);}},
    // Beacon: a winch and the song's arpeggio, both climbing, past a party behind glass and a cat; then the light: one note green, one amber
    beacon:{room:[.8,.5,.05,.26],f(X){const pa=X.m('party'),cat=X.m('cat'),ci=X.m('cloudIn')||X.D*.35,co=X.m('cloudOut')||ci+.6,gr=X.m('green'),am=X.m('amber'),dr=X.m('intoLamp'),sh=X.m('shaft'),sp=X.m('stop');
      X.fx(X.m('cradleJerk'),(K,t)=>{K.iron(t,185,.18,.1);K.creak(t+.03,480,.3,.08);K.thump(t,100,.1,.2);});X.fx(.12,(K,t,d)=>{K.motor(t,72,84,d,.02);for(let k=0;k<d*5.5;k++)K.nz(t+k*.18,{f:1500+200*(k%2),q:4,d:.012,g:.05});},Math.max(.5,ci-.1));
      const thru=(M,t0)=>M.filt('lowpass',420,2,M.w);
      if(pa!=null){X.fx(pa,(K,t)=>{for(let k=0;k<4;k++)K.nz(t+k*.1,{f:560+90*(k%3),q:3,a:.03,d:.09,g:.09});});[0,.24].forEach((dt,i)=>X.mu(pa+dt,(K,t)=>{const f=K.filt('lowpass',520,1.5);K.thump(t,120,.12,.3,{to:f});[62,65,69].forEach(m=>K.tone(t+.15,{type:'square',f:hz(m),a:.005,d:.12,g:.06,to:f}));}));}
      X.fx(cat,(K,t)=>{K.nz(t,{ft:'lowpass',f:260,a:.12,hold:.18,d:.2,g:.28,trem:[24,.95]});K.tone(t+.05,{f:52,a:.1,hold:.2,d:.2,g:.08,trem:[24,.9]});});
      // up the outside: Dm, a step higher each time
      const e=.15,up=[50,53,57,62,65,69,74,77,81,86];for(let k=0;.2+k*e<ci;k++){const m=up[Math.min(9,Math.floor(k*.5)+[0,1,2,1][k%4])];X.mu(.2+k*e,(K,t)=>{K.tone(t,{type:'triangle',f:hz(m),a:.01,d:.5,g:.075,lp:1800,p:k%2?.2:-.2});});}
      X.fx(ci,(K,t,d)=>{K.nz(t,{f:600,pts:[[d*.5,1500],[d+.4,500]],q:.6,a:d*.5,hold:.05,d:d*.6+.3,g:.12});},Math.max(.4,co-ci));X.mu(ci,(K,t,d)=>K.pad(t,[62,69,76],d,.045,{a:.35,r:1,lp:1500}),Math.max(.5,(gr||co)-ci));
      X.fx(co,(K,t,d)=>K.nz(t,{f:380,q:.8,a:.3,hold:Math.max(.1,d-.7),d:.4,g:.055}),Math.max(.6,(dr||X.D-1.4)-co));
      const bl=(x,m,g)=>{X.mu(x,(K,t)=>{K.bell(t,{f:hz(m),r:2.76,i:.5,a:.003,d:1.1,g});});X.fx(x,(K,t)=>K.click(t,.08));};if(gr!=null)bl(gr,86,.085);if(am!=null)bl(am,81,.085);
      X.all(/cityAnswers/).forEach((x,i)=>[0,.05,.1,.15].forEach((dt,k)=>X.mu(x+dt,(K,t)=>K.bell(t,{f:hz([74,77,81,74][k]+(i?-5:0)),r:2.76,i:.3,a:.004,d:.5,g:.02,p:-.6+.4*k}))));
      // the lift: its bell, two doors, a folding gate; then down past two landings, and it stops
      X.fx(dr,(K,t)=>{K.bell(t-.02,{f:hz(81),r:3.5,i:.8,d:.7,g:.06});K.nz(t,{f:600,f2:1100,q:1,a:.08,hold:.08,d:.14,g:.08});K.wood(t+.27,.55,.09);});
      if(sh!=null){X.fx(sh-.13,(K,t)=>{for(let k=0;k<7;k++)K.iron(t+k*.028,760+45*(k%3),.035,.03,{p:.4-.12*k});K.iron(t+.21,430,.08,.06);});
        X.fx(sh+.07,(K,t,d)=>{K.motor(t,98,72,d,.03);K.nz(t,{ft:'lowpass',f:300,a:.15,hold:Math.max(.05,d-.35),d:.2,g:.09});[.27,.62].forEach((u,i)=>{K.nz(t+d*u,{f:800-160*i,q:1,a:.05,d:.1,g:.08});K.iron(t+d*u+.03,320-40*i,.06,.035,{p:i?.3:-.3});});},Math.max(.3,(sp||X.D-.15)-sh-.07));}
      X.fx(sp,(K,t)=>{K.thump(t,92,.12,.2);K.iron(t,220,.1,.05);});
      X.bar(1,7,{bass:true,keys:true,drums:true},1,{a:.7,from:Math.max(gr||0,X.P(0))});line(X,[[2,71],[2.5,74],[3,79]],(K,t,m)=>K.mal(t,m,.6,.055));land(X,38,[62,65,69,74],'mal',1);}},
    // Allan Gardens: crickets and wet leaves in time with a bossa; the glasshouse lights a pane a note, up to the finial
    palm:{room:[1.3,.6,.03,.34],f(X){const lv=X.all(/^leaf/),fin=X.m('finial')||X.D*.5,p0=X.m('firstPane')||X.D*.31,wps=X.all(/^wipe/),wp=wps[0],dq=X.m('doorsOpen');
      X.fx(0,(K,t,d)=>{for(let k=0;k<d/.3125;k++)for(let j=0;j<3;j++)K.tone(t+k*.3125+j*.038,{f:3900+180*(k%2),a:.005,d:.024,g:.016*(1-.6*k*.3125/d),p:k%2?.65:-.65});K.nz(t,{f:2600,q:.5,a:.4,hold:Math.max(.1,d-1),d:.6,g:.012});},Math.max(1,(wp||X.D-1)));
      (lv.length?lv:[]).forEach((x,i)=>X.fx(x,(K,t)=>{K.nz(t,{f:1500+300*(i%3),pts:[[.13,3400],[.4,1500]],q:.7,a:.1,d:.3,g:.15,p:i%2?.45:-.45});K.drip(t+.2,900+140*(i%3),.06,{p:i%2?-.3:.3});}));
      X.mu(.1,(K,t,d)=>K.pad(t,[53,60,64,69],d,.035,{a:.9,r:.7,lp:1200}),Math.max(1,X.P(0)-.1));
      const N=[65,69,71,72,76,77,81,83,84,88];N.forEach((m,i)=>{const x=p0+(fin-p0)*i/9;X.mu(x,(K,t)=>K.vib(t,m,1.1,.05,{p:i%2?.35:-.35}));X.fx(x,(K,t)=>K.bell(t,{f:2600+190*i,r:2.76,i:.3,d:.08,g:.022,p:i%2?.35:-.35}));});
      // three strokes of a hand on wet glass, each easing in and out, one way and back; then two doors swing in
      wps.forEach((x,i)=>X.fx(x,(K,t,d)=>{const a=i%2?1010:760,b=i%2?740:1040,p=i%2?-.25:.25;K.tone(t,{f:a,pts:[[d*.5,Math.sqrt(a*b)*1.04],[d,b]],a:d*.4,hold:d*.15,d:d*.45,g:.03,vib:[27,42],p});K.nz(t,{f:1300,pts:[[d*.5,2300],[d,1300]],q:1.1,a:d*.45,hold:d*.05,d:d*.5,g:.08,p});},[.34,.24,.24][i]||.25));
      X.fx(X.m('home'),(K,t)=>{K.wood(t,.6,.06,{p:-.4});K.wood(t+.02,.64,.05,{p:.4});});X.fx(dq,(K,t,d)=>{K.click(t,.1);K.creak(t+.04,640,d*.55,.045,{p:-.35});K.creak(t+.09,730,d*.5,.04,{p:.35});K.nz(t,{f:420,pts:[[d*.5,1000],[d,360]],q:.8,a:d*.5,d:d*.5,g:.09});},Math.max(.3,(X.m('home')||X.D-.15)-(dq||0)));
      [-4,-2.5,-1,1,2].forEach(k=>X.at(k,(K,t)=>{K.tone(t,{f:1650,a:.001,d:.02,g:.06});K.nz(t,{f:2300,q:2,d:.02,g:.06});}));
      X.bar(1,7,{bass:true,keys:true,drums:true},.95,{a:.5});line(X,[[1,74],[2,79],[3,76],[3.5,79]],(K,t,m)=>K.vib(t,m,.9,.055));land(X,41,[57,60,64,65],'ep',1.3);}},
    // Lower Bay: chairs up, a cup rattles, and the road says something apologetic and goes down like a lift
    sinkhole:{room:[1.5,.35,.09,.4],f(X){const cu=X.m('rattle'),sg=X.m('sag')||X.D*.42,dn=X.m('descend')||sg+.5,ps=['pipes','oldStreet'].map(k=>X.m(k)),bt=X.m('lane')||X.D-.35;
      X.fx(0,(K,t,d)=>K.nz(t,{ft:'lowpass',f:320,a:.3,hold:Math.max(.1,d-.8),d:.5,g:.06}),sg);X.all(/chair/).forEach((x,i)=>X.fx(x,(K,t)=>{K.wood(t,.7+.08*(i%3),.17,{p:-.3+.2*(i%4)});K.wood(t+.07,.86,.08,{p:-.3+.2*(i%4)});}));
      X.fx(cu,(K,t)=>{let x=0,g=.085;for(let k=0;k<15;k++){K.bell(t+x,{f:2350+(k%2)*260,r:2.76,i:.7,d:.05,g:.02+.0035*k,p:.25});K.nz(t+x,{f:5200,q:3,d:.006,g:.05});x+=g;g=Math.max(.034,g*.9);}K.bell(t+x+.05,{f:2350,r:2.76,i:.8,d:.35,g:.06,p:.25});});
      X.fx(X.m('lampSwings'),(K,t)=>{K.creak(t,980,.28,.04,{p:-.3});K.creak(t+.45,880,.28,.03,{p:-.3});});
      // the asphalt: a low voice clearing its throat, down a third and up a little at the end, as if asking
      X.fx(sg,(K,t)=>{const f=K.filt('bandpass',430,1.6,K.gain(1.5));f.frequency.setValueAtTime(330,t);f.frequency.linearRampToValueAtTime(560,t+.35);f.frequency.linearRampToValueAtTime(300,t+.95);K.tone(t,{type:'sawtooth',f:123,pts:[[.3,131],[.75,98],[1,110]],a:.16,hold:.5,d:.35,g:.15,vib:[6,22],to:f});K.tone(t,{type:'triangle',f:123,pts:[[.3,131],[.75,98],[1,110]],a:.16,hold:.5,d:.35,g:.06,lp:500});K.nz(t,{ft:'lowpass',f:420,a:.2,hold:.3,d:.5,g:.13,trem:[17,.6]});for(let k=0;k<9;k++)K.nz(t+.1+k*.09+.04*hash(k,1),{f:900+700*hash(k,2),q:2,d:.02,g:.08});});
      X.fx(dn,(K,t,d)=>{K.motor(t,74,58,d,.03);K.nz(t,{ft:'lowpass',f:240,a:.25,hold:Math.max(.05,d-.6),d:.35,g:.1});},Math.max(.5,bt-dn));(ps.length?ps:[]).forEach((x,i)=>X.fx(x,(K,t)=>{K.iron(t,[294,247,330,196][i%4],.4,.075,{p:i%2?.45:-.45});K.nz(t,{f:700,q:.8,a:.06,d:.12,g:.08});}));X.fx(X.m('letGo'),(K,t)=>{K.iron(t,147,.25,.12);K.thump(t,92,.16,.22);});X.fx(X.m('station'),(K,t)=>{K.nz(t-.15,{ft:'lowpass',f:260,pts:[[.5,480],[1.2,200]],a:.4,hold:.1,d:.7,g:.12,trem:[9,.4]});K.drip(t+.25,760,.09,{p:-.4});});X.fx(X.m('onward'),(K,t)=>{K.iron(t,165,.2,.05);K.nz(t,{f:700,f2:420,q:.9,a:.15,d:.35,g:.05});});X.fx(X.m('home'),(K,t)=>K.wood(t,.6,.08));X.fx(bt,(K,t)=>{K.thump(t,88,.2,.26);K.wood(t,.6,.12);K.hiss(t,.3,.03);});
      X.mu(.1,(K,t,d)=>{K.pad(t,[52,59,67],d,.035,{a:.8,r:.8,lp:900});},Math.max(1,sg));line(X,[[-4,79],[-2.5,76],[-1,74],[.5,71]],(K,t,m)=>{K.mal(t,m,1.1,.11);K.mal(t+X.B*.75,m,.7,.04,{p:.4});});
      X.bar(1,7,{bass:true,keys:true,lead:true,drums:true},1.1,{a:.8});land(X,40,[52,59,64,71],'mal',1);}},
    // Cherry Beach: a buoy's bell, the whole lake drawing one breath in, and a light that brings a chord round three times
    lake:{room:[1.4,.5,0,.3],f(X){const be=X.m('bell'),to=X.m('tideOut')||.6,tf=X.m('tideFar')||to+1.2,sw=X.all(/sweep/),bo=X.m('boards'),hm=X.m('home');
      const bell=(K,t,g)=>{K.bell(t,{f:hz(67),r:1.41,i:1.3,d:1.7,g});K.bell(t,{f:hz(67)*2.4,r:1.41,i:.6,d:.8,g:g*.3});K.nz(t,{f:2400,d:.012,g:g*.8});};X.fx(be,(K,t)=>{bell(K,t,.11);});X.fx(X.m('buoySettles'),(K,t)=>{bell(K,t,.075);bell(K,t+.2,.035);K.nz(t,{ft:'lowpass',f:500,d:.12,g:.16});});
      X.fx(0,(K,t,d)=>{K.nz(t,{f:700,pts:[[.35,1100],[Math.max(.5,to),600]],q:.6,a:.25,hold:.1,d:Math.max(.2,d-.4),g:.09});},to+.3);
      X.fx(to,(K,t,d)=>{K.nz(t,{f:1500,pts:[[d*.4,2300],[d+.3,320]],q:.6,a:d*.35,hold:d*.2,d:d*.6,g:.15});K.nz(t,{ft:'highpass',f:5000,a:d*.3,d:d*.8,g:.03});for(let k=0;k<22;k++)K.tone(t+d*.45+d*.75*k/22+.03*hash(k,1),{f:700+900*hash(k,2),f2:1500+1500*hash(k,3),slide:.02,a:.003,d:.02,g:.022,p:hash(k,4)*1.6-.8});},Math.max(.6,tf-to));
      const bs=X.m('boatSettles');if(bs!=null)X.fx(bs-.34,(K,t)=>{K.creak(t,430,.36,.1,{p:-.3});K.nz(t+.3,{ft:'lowpass',f:600,f2:250,a:.05,d:.4,g:.13,p:-.3});K.wood(t+.34,.45,.13,{p:-.3});K.wood(t+.5,.5,.04,{p:-.3});});   // it leans, goes, and sits
      X.mu(.15,(K,t,d)=>K.pad(t,[48,55,60,64],d,.05,{a:.5,r:.8,lp:2600,lp2:380}),Math.max(1,(sw[0]||2)-.15));
      const C=[[53,60,65,69],[55,59,62,67],[60,64,67,72]];sw.forEach((x,i)=>{X.mu(x,(K,t)=>{const L=i===sw.length-1?.5:.35;K.pad(t,C[Math.min(2,3-sw.length+i)]||C[2],L,.05+.006*i,{a:.25,r:.65,lp:900,lp2:2800+500*i});K.bell(t+.2,{f:hz([81,79,84][i%3]),r:2,i:.35,d:1.1,g:.04});});X.fx(x,(K,t)=>K.nz(t,{f:500,pts:[[.25,1100],[.7,450]],q:1,a:.22,d:.45,g:.045}));});
      X.fx(bo,(K,t)=>{for(let k=0;k<5;k++)K.wood(t+k*.075,.66+.05*k,.14-.015*k,{p:k%2?.15:-.15});});X.fx(hm,(K,t)=>K.wood(t,.55,.1));
      X.bar(1,11,{bass:true,drums:true},.9,{a:.5});line(X,[[2,74],[2.5,79],[3,83],[3.5,79]],(K,t,m)=>K.mal(t,m,.4,.08));land(X,36,[60,64,67,72],'mal',1.1);}}
  };
  return API;})();
