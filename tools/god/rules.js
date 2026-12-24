// ================= the ancient god (24 December): three ways a final boss could mess with the board. It only changes at the end of a frame, on frames known from the start =================
const GTAKE=[3,6,9];   // Tribute: the frames after which it takes a pin
const GFACES=[['shuffle','quota','fine'],['pick','cold','flat'],['steep','single','short']],GSPAN=['1 to 3','4 to 6','7 to 10'];   // Three faces: rules that keep no state of their own, gentlest first; in the game they would be bosses you beat this run
const GFLAGS=['lastk','halfCross','quota','flat','cold','fine','pick','steep','single','shuffle'];
const godFaces=()=>run.gf||(run.gf=GFACES.map((a,i)=>a[((run.rs||0)>>>(i*5+3))%a.length]))/* kept with the run: its seed moves on as you play */,godPart=f=>f<4?0:f<7?1:2,godLine=f=>f>7?2:f>4?3:0;
// the god's rule for frame f (1 for the first)
function godAct(f){if(!BOSS||!BOSS.god)return;if(BOSS.god==='line'){const l=godLine(f);if(l)BOSS.lastk=l;else delete BOSS.lastk;}
  else if(BOSS.god==='faces'){for(const k of GFLAGS)delete BOSS[k];const b=BOSSES[godFaces()[godPart(f)]];for(const k of GFLAGS)if(b[k]!==undefined)BOSS[k]=b[k];}}
const godUp=()=>BOSS&&BOSS.god==='take'&&run&&run.god||0;   // Tribute: one step faster for each pin it has taken
const godNow=()=>BOSS&&BOSS.god&&g?g.frame+1:0;
// the red line has already moved when the pins advance, so whatever would stand past its new place crosses on that ball
function advance(left,fell,rnd,ballNo,ctx){if(!BOSS||BOSS.god!=='line')return advance0(left,fell,rnd,ballNo,ctx);const l0=BOSS.lastk;godAct(ballNo+1+(ctx&&ctx.burn?1:0));try{return advance0(left,fell,rnd,ballNo,ctx);}finally{if(l0)BOSS.lastk=l0;else delete BOSS.lastk;}}
let GODSAID='';
const godTakes=f=>GTAKE.includes(f);
// what it did as this frame ended, in one sentence for the score card
function godSays(n0,n1,st){if(!BOSS||!BOSS.god||!st)return'';if(BOSS.god==='line'){if(godLine(n0)!==godLine(n1))return'The red line moved up a row.';}
  else if(BOSS.god==='faces'){if(godPart(n0)!==godPart(n1)){const k=godFaces()[godPart(n1)];return'The rule is now '+BOSSES[k].name+'.';}}
  else if(st.taken)return'It took your '+(PINS[st.taken.item.t]||{name:'pin'}).name.replace(/^P/,'p')+'. Every pin grows faster.';return'';}
