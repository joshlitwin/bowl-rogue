// ================= the losing film (24 December): it looks you over, shuts, and nobody noticed. Except her =================
// GODLOSE.start(o), GODLOSE.LEN, GODLOSE.draw(c,t,o), GODLOSE.stop(), GODLOSE.step(o). The same contract as GODEND. It draws with cut.js's own hand (GODCUT.kit), so cut.js must be on the page before it.
// draw() paints any moment by itself. It ends on a blank page of her notebook with one red stroke on it. GODLOSE.PAGE says where that page is in the picture:
// 168x240 at x 6, y 30 of the middle 180x300, the size of GODNOTE.page, whose title is underlined where the stroke is.
const GODLOSE=(()=>{const LEN=10.7,W=180,PAGE={x:6,y:30,w:168,h:240},DARK=3,LIT=3.3,HERS=4.4,PAPER=7.6;
  const K=GODCUT.kit,{cl,lerp,sg,eo,ei,eio,smooth,back,R1,R2}=K.num,{WO,WA,RE,CR,HO,BLACK,WHITE}=K.ramps,{sin,cos,round,floor,abs,exp,PI}=Math;let O={},LOW=0;   // LOW: rows a taller phone shows below the middle 300
  // the guide's own pictures of her (assets/pixellab/host): arms crossed, and writing a note
  const HER=[()=>K.unpack(64,64,'2a160e 62301c 9f671c 241205 d29c33 7e4a08 ae7e38 753d2b 9b6146 251f1d 754433 472516 88523a 381705 a56542 ffffff ce9979 486247 223826 5f825f 111103 2e4630 3a593e 1a2716','0XI1B0CD1C23A41A0BY143B5C3B4A10BT1A5A35G35B10BR165B35H35B10BP165B35I35C40BO15C35I35C40BO15C65J35B40BN435B35K35B340BM15C35K35B340BM45C35F6H340BM45C35C6B35E3A4A0BM45C3A6B5L7410BK48A6C5R10BJ4E63A5F94F27A40BI4aC4D7C4B8bC4A2A740BH4aE4A2BcBb8Bb4D1C0BH4a4bd4a4edA4BbA8B4AbA4A0BK4Aa492f4A9dD4A8fbD4A0BK4a4A92f4Afd4EfAde4C0BL4a4A98A94fA2gA4hdfA8hg4h10BL4aA4AfF28bAfB89bAd10BL4aB4AdAfJ8dfB10BL4aB4BbfKbfB10BM4aA4CfGd8bA4fAb10BM4a4aA4A2fHe49fA40BM4BaB4A2fH9A4fA10BL4AaA4aA4A8efFe4A8f10BM4AaA4C8BefDe89f8f10BM4AaB4a48Ad849fG10BO4AaC48fA8248fE40BP4CaA42fB8A4Bb8be0BQ4Aa4a4AibfA8D4Ajkl40BK4EaA4CmfB98C4nB4A10BG14ikC4aB4a4k4fC8BbmkAjnA41A0BClmkF4aA4a4kAabdfA8AbakBokC4A0ZlkAmAkDm4Ba4kAabBfA8bakojomkD40X4kDmAkC4aA4BkAjkofBbakjmkmkE10W4kFmkB4aA4aA4kAmkcfAeakAmnjkE10WlkFnAkB4BaA4kBnicf9okJi10U1kHnAkAm4Ba4kCnmf9okFmkCl0U4kInkB4Aa4a4kCm4AmkFmkD40T4kInAkAj4a4a4kDjokGmnkC40T4kJnkB4AaA4kEokGmnkCn40S4kG4B1kBj4AckEnAkGonikC40S4nkDm49C1kB4CkEnkCmAnAiokE40R1nkDmae4cd91kA4aA4kEnkCmkComnkC10SlkDl49C2f4BaA4kEmjkBj4CnokDl0S1kE14e8AfB4AaA4kEij4BdfAdA4AoDnl0R1nkDi19f92AfA4BkD4A1bfEdB4nkD40S4kDmn149BfB4CeA49BfFdB4mnkD10R4kCmAkAn14A9feA48fKdBb4DkC40R4ikAjmkBniA4eAfMdbeB49DeAkA4A0RlijkBmA4BfNbAeAbAfH4k4A0R1jkBmA19AfM8A4AdbfI9bli40F'),
    ()=>K.unpack(64,64,'2a160e 622919 a7701f 9b6146 875114 d29c33 7b3e2b 633d2c ad6d44 3f170b 242426 8d4d34 f4f4e0 436646 223826 3a593e 5f825f 988c79 ff5a3a 2e4630 5b534b c0caba 15241a','0XI1B0CD1C2341B0BY1A5356C3B1B0BT1A6A36G36B10BR156B36H36B10BP156B36I36C10BO16C36I36C10BO16C56J36B10BN136B36K36B310BM16C36K36B310BM16C36F5H310BM16C36C5B36E3A1A0BM16C3A5B6L31A0BK1785C6R10BJ1E53A6F9aF83A10BI1bC1C83CaB7D1A8A310BH1bA1bB1A81D7E1G0BH1b1871b1Ac7A2A1Aa7B18A1A0BK1Ab19241AcE7Ac9418781A0BK1b1A4241A9c1E9A41D0BL1b1A47A419A7dA1749A74d1c10BL1bA1A49E7c49C7cB410BL1bB1acA9J7c9B10BL1bB1B79K79B10BM1bA1C49Fc7cAa9A710BM1b1bA1A29GcaA49A10BM1BbB1A29H49C10BL1AbA1bA1A729D2aCc910BM1AbA1C87c29Dc7B9A10BM1AbB1b17Ac7249G10BO1AbC179A72a79E10BP1CbA189B7AaB7A210BQ1Ab1b1Ae89A7D1Afe1A0BK1Cb1bA1Cg9CacA71gB1B0BG1AehC1bB1b1hf9A1ia7A8fehfgA1A0BD1ghF1bA1b1hAf81j17BbhBfhB10BB1hBghDg1Bb1hAk8l1j17AbhfkfkheA10Z1hDghD1bA1BhAfi1Aj17bhfkhkhghA10Y1hEghC1bA1bA1hAkm1DhAgefhghA10Y1hEehD1BbA1hB14D1hDghAg10W1hGghCg1Bb1hA19Ac274A1hCghAg10W1hGghD1Ab1b1A9C4ca4A1hCg1g1A01D010N1hGgehCk1b1b19C72941791hk1O0K1ehHghD1Ab149E291Bbh1mdldlidldldldid10K1hIghDkb129C7A971AjA1h1mdM10K1hInghD1A9F2c1h1jA1didL10K1khHenghD19Dc797A1hA1j1mimL10K1hHgenghC19E2a7A1ghBl1imdK10L1hHeAnehA1A9E218A1hkhB1mimL10L1hHgngeg149Ec1k1AhBkhAniAdDmdDm10L1ehGeAne819E7A1AhEkhg1idG12A71A0L1hFeAhA1A89Dc7a1hGfh1mimG1cA9B10K1hBgfAeBh1A9E781AhEghAfg1midF142A7c910J1hBkAhAeA1A9Fc71gCeAgCfA1midGa24A72710J1hAghAgk1A9GcA1gJfk1mimHa2B4910E')];
  // ---- it looks you over: up from your shoes, off to one side, and then the lid comes down ----
  const look=(E,t)=>{const G=[[0,.1,.2],[.3,0,.95],[.95,0,.75],[1.2,-.05,-.35],[1.75,-.05,-.35],[1.95,.95,.15],[9,.95,.15]];let lx=0,ly=0;for(let i=0;i<G.length-1;i++)if(t>=G[i][0]&&t<G[i+1][0]){const u=eio(sg(t,G[i][0],G[i+1][0]));lx=lerp(G[i][1],G[i+1][1],u);ly=lerp(G[i][2],G[i+1][2],u);}
    const open=t<2.15?lerp(.92,.5,smooth(sg(t,1.35,1.8))):.5*(1-smooth(sg(t,2.15,2.9))),r=124,o=open<.012?0:open;K.rays(.12+t*.012,.7,r,-99,t);K.eyeFast(90,150,r,o,lx,ly,21+t*.6);K.lashes(r,o,.95,t,1);if(!o)K.lite(90,150,130,14,1.6,.4,1,K.redder);
    E.fade=t<.3&&!O.still?1-t/.3:0;if(t>2.8){K.dim(-10,-55,200,410,round(sg(t,2.8,3)*8));ember(t);}};
  // the shut lid is the last light: it draws in to a point, and the hall comes on
  const ember=t=>{const u=sg(t,2.95,LIT),w=round(lerp(100,2,u*u));K.rc(90-w,150,w*2,1,HO+6);if(u<.8){K.rc(90-w,149,w*2,1,RE+5);K.rc(90-w,151,w*2,1,RE+4);}};
  // ---- the hall, as it was ----
  const party=(E,t)=>{const q=t-LIT,y=24+round(LOW*.32+6*(1-eo(sg(q,0,1))));room(1,-6,y,{t,crowd:1.15,flip:9,rack:1});if(!O.still)for(const s of [-1,1])shaft(s,t,y);K.flashes(t,8,1,-6,y);K.confetti(t,190,11,1,0,0,-60);K.confetti(t,46,15,2,0,0,-60);E.fade=O.still?0:q<.07?.75:q<.14?.35:0;};
  const hx=v=>{v=parseInt(v,16);return K.col(v>>16,v>>8&255,v&255);};
  // cut.js's hall, with a hot core down each beam and people you can make out along both rails
  const room=(z,X,Y,o)=>{K.hall(z,X,Y,Object.assign({},o,{cup:0}));for(const s of [-1,1])for(let y=44;y<106;y+=1/z){const x=96+s*(58-(y-42)*1.04),w=1.2+(y-42)*.085;K.each(X+(x-w)*z,Y+y*z,w*2*z,1,(a,b,c)=>{const i=(a-X)/z,j=(b-Y)/z;return c===K.ramps.NONE||K.lum(c)<105||K.lum(c)>212||i>61&&i<132&&j>32&&j<71?K.ramps.NONE:K.mp(CORE,c);});}
    const body=hx('64282c'),dark=hx('1c070b'),lit=hx('d87a5c'),t=o.t;for(const s of [-1,1])for(let i=5;i>=0;i--){const m=5+i*11+R1(i*2+s+31)*3,k=(1.75-m*.013)*z,rail=a=>Y+(171-(s<0?(a-X)/z:191-(a-X)/z)*.735)*z,x=X+(s<0?m:191-m)*z,y=rail(x)-abs(sin(t*(5+R1(i+50)*2)+R1(i+60)*6))*1.8*k-1*k,arm=floor(R1(i*3+s+80)*3),W=4.6*k,sh=y-7*k,face=-s;
      const col=(a,b,y0,c)=>{for(let e=round(a);e<=b;e++){const y1=rail(e);if(y1>y0)K.rc(e,y0,1,y1-y0,c);}};const up=(u,h)=>{const ax=x+u*W*.85,wv=sin(t*6+i+u)*1.6*k;K.thick(ax,sh+1.5*k,ax+u*1.6*k+wv,sh-h*k,2.6*k,dark);K.thick(ax,sh+1.5*k,ax+u*1.6*k+wv,sh-h*k,1.6*k,body);K.disc(ax+u*1.6*k+wv,sh-(h+1)*k,1.3*k,lit);};
      if(arm!==1)up(face,8.5);if(arm===2)up(-face,8);col(x-W-1,x+W+1,sh+1*k,dark);col(x-W,x+W,sh+1*k,body);col(x-W+1.5*k,x+W-1.5*k,sh,body);   // shoulders, rounded off
      K.disc(x,sh-3*k,2.7*k+1,dark);K.disc(x,sh-3*k,2.7*k,body);for(let a=-1.1;a<1.2;a+=.18)K.px(x+face*cos(a)*2.6*k,sh-3*k+sin(a)*2.6*k,lit);for(let e=0;e<W;e++)K.px(x+face*e,sh+(e>W-1.6*k?1*k:0),lit);}
    K.bl(z>1?K.big('hu',K.HALL().cup):K.HALL().cup,X,Y);};
  const CORE=K.levels(1);
  const shaft=(s,t,y)=>{const x=90+s*62+sin(t*2.1+s)*26;for(let j=0;j<150;j+=1){const u=j/150,X=lerp(90+s*34,x,u),w=lerp(3,15,u);K.each(X-w,y-40+j,w*2,1,(a,b,c)=>c===K.ramps.NONE||K.bay(a,b)>.55?K.ramps.NONE:K.mp(K.levels(1),c));}};
  // ---- she is the only one not looking at you ----
  // her eyes start on nothing much, then slide after it
  const eyes=(x,y,q)=>{const k=O.still?2:q<1.02?0:q<1.1?1:2,d=hx('241205'),f=(i,c)=>K.rc(x+i*2,y+58,2,2,c);for(const i of [31,32,33])f(i,WHITE);f(31+k,d);f(40,k<2?d:WHITE);f(41,k<2?WHITE:d);};
  const hers=(E,t)=>{const q=t-HERS,write=q>1.75,X=-126+round(3*smooth(sg(q,0,3.2))),Y=-168+LOW;room(2,X,Y,{t,crowd:1.5,flip:9,rack:1});K.flashes(t,7,2,X,Y);
    const ly=Y+202*2+1,run=O.still?.86:sg(q,.45,1.35),gx=lerp(-40,190,run),hm=run>0&&run<1?sin(run*PI):0;   // something runs along inside the line, once, and only she sees it
    if(hm>.05){K.lite(gx,ly,54,15,3.2,.4,1,K.redder);K.lens(gx,ly,44,4.5,t,1);}
    K.confetti(t,130,31,1.5,0,0,-60);const w=write?q-1.75:9,M=K.big('her'+(write?1:0),K.keep('her1x'+(write?1:0),HER[write?1:0])),hop=w<.16?round(-3*sin(w/.16*PI)):0,scr=write&&w>.45&&!O.still?floor(t*9)%2:0,x=-14,y=172+LOW+hop;
    if(hm>.3)K.blrim(M,x,y,null,1,RE+(hm>.7?6:5));else K.bl(M,x,y);
    if(!write)eyes(x,y,q);
    if(write)K.blx(M,x+scr,y+(scr?-1:0),70,128,58,128);   // the pencil works
    // paper has settled on her cap; she hasn't noticed
    for(const[a,b,c]of [[46,19,RE+5],[62,15,K.ramps.TE+5],[78,22,CR+7]])K.rc(x+a,y+b,3,2,c);K.confetti(t,26,35,2.6,0,0,-60);};
  // ---- a clean page, and one red stroke ----
  const sheet=()=>K.keep('losepage',()=>{const k=GODNOTE.blank(),I=document.createElement('canvas');I.width=k.width;I.height=k.height;const q=I.getContext('2d',{willReadFrequently:true});q.drawImage(k,0,0);const D=q.getImageData(0,0,k.width,k.height).data,L=K.mk(k.width,k.height);for(let i=0;i<L.d.length;i++)if(D[i*4+3]>127)L.d[i]=K.col(round(D[i*4]*.76),round(D[i*4+1]*.72),round(D[i*4+2]*.66));return L;});
  // her hand and the red pencil, drawn with its point at 0,0
  const hand=()=>K.keep('losehand',()=>{const L=K.mk(230,330,14,14),c=s=>{const v=parseInt(s,16);return K.col(v>>16,v>>8&255,v&255);},S=['4a2016','6e3420','8c4a2c','a8623c','c07c50'].map(c),k=c('2a160e');K.on(L,()=>{
      const blob=(p,w,q,w1)=>{for(let i=0;i<p.length-1;i++)K.thick(p[i][0],p[i][1],p[i+1][0],p[i+1][1],w,q,w1||w);};
      // a bare forearm, thicker towards the elbow, lit along the top like the hand
      K.poly([[52,50],[79,38],[128,84],[232,196],[232,330],[178,306],[96,140],[70,80]],k);K.poly([[55,52],[78,41],[126,86],[232,200],[232,330],[181,304],[99,139],[73,79]],S[2]);K.poly([[70,45],[78,41],[126,86],[232,200],[232,236],[118,106]],S[3]);K.poly([[76,43],[78,41],[126,86],[232,200],[232,212],[122,92]],S[4]);K.poly([[62,66],[73,79],[99,139],[181,304],[150,250],[104,136],[78,80]],S[1]);K.poly([[73,79],[99,139],[181,304],[200,314],[112,142],[80,80]],S[1]);
      // palm, then the fingers folded under
      K.ell(57,45,25,19,k);K.ell(57,45,23,17,S[2]);K.ell(61,40,18,11,S[3]);K.ell(64,37,11,5,S[4]);
      blob([[62,62],[44,64],[34,56]],13,k,11);blob([[62,61],[44,62],[35,55]],10,S[1],8);blob([[60,55],[40,56],[29,47]],14,k,11);blob([[60,54],[40,55],[30,46]],11,S[2],8);
      // the pencil: red paint, a pared cone, the lead
      const up=(u,v)=>[u*.80+v*.60,u*.60-v*.80],R=(u0,u1,w0,w1,q)=>K.poly([up(u0,-w0),up(u1,-w1),up(u1,w1),up(u0,w0)],q);   // it leans up out of the page, past the knuckles
      R(0,13,.6,4.6,k);R(12,58,5,5,k);R(1,12,.6,3.4,c('e8c088'));R(0,5,.6,1.7,RE+4);R(13,57,3.8,3.8,RE+4);K.poly([up(13,1),up(57,1),up(57,3.4),up(13,3.4)],RE+5);K.poly([up(13,-3.6),up(57,-3.6),up(57,-1.8),up(13,-1.8)],RE+3);
      // first finger along the top of it, thumb across
      blob([[60,34],[42,24],[26,21]],14,k,11);blob([[60,34],[42,24],[27,21]],11,S[3],8);blob([[56,30],[42,22],[29,19]],4,S[4],3);K.disc(24,20,2.6,c('d89a78'));
      blob([[52,58],[38,46],[29,34]],13,k,11);blob([[52,57],[38,45],[30,34]],10,S[3],8);blob([[46,50],[38,42],[31,34]],3,S[4],3);K.disc(29,32,2.4,c('d89a78'));});return L;});
  const drawn=t=>eo(sg(t,PAPER+1.22,PAPER+1.75));
  // the page slides up over the floor's red line, and she draws it back in, from edge to edge at the same height
  const page=(E,t)=>{const q=t-PAPER,X0=-60,Y0=-346,X=PAGE.x,Y=PAGE.y+(O.still?0:round(330*(1-eo(sg(q,.1,.4))))),ly=PAGE.y+28,x0=X+2,x1=X+161,u=O.still?1:drawn(t),L=K.big('hl',K.HALL().L);K.bl(L,X0,Y0,K.levels(-1));
    for(let y=268;y<356;y++){const k=438/(y+170);K.each(-10,y,200,1,x=>K.mp(K.levels(-1),L.d[(268-Y0+L.oy)*L.w+cl(round(138+(x-138)*k-X0+L.ox),0,L.w-1)]));}
    K.rc(X+7,Y+18,164,232,WA+0);K.bl(sheet(),X,Y);
    if(u>0)for(let x=x0;x<=lerp(x0,x1,u);x++){K.px(x,ly,R2(x,1)<.1?RE+6:RE+5);K.px(x,ly+1,R2(x,2)<.12?RE+3:RE+4);}
    if(u>=1){K.rc(-10,ly,x0+10,1,RE+5);K.rc(-10,ly+1,x0+10,1,RE+4);K.rc(x1+1,ly,200-x1,1,RE+5);K.rc(x1+1,ly+1,200-x1,1,RE+4);}   // now it is one line
    // a scrap of paper lands right where she means to draw; the pencil flicks it off
    const f=q-.95,land=sg(q,.36,.8),sx=x0+13;if(q>.36&&f<.5&&!O.still)K.rc(f<0?sx+sin(q*9)*6*(1-land):sx+f*330,f<0?lerp(-50,ly-1,land):ly-1-f*150+f*f*260,f<0&&land<1&&sin(q*22)>0?2:5,3,K.ramps.TE+5);
    if(!O.still&&q>.38){const T=[[.38,200,330],[.74,x0-2,ly+5],[.88,x0-2,ly+5],[.98,x0+17,ly-6],[1.12,x0,ly],[1.22,x0,ly],[1.75,x1,ly],[2.03,x1+70,ly+150]];let i=0;while(i<T.length-1&&q>=T[i+1][0])i++;const a=T[i],b=T[Math.min(T.length-1,i+1)],k=i===5?u:smooth(sg(q,a[0],b[0]));if(i<T.length-1){const hx_=lerp(a[1],b[1],k),hy=lerp(a[2],b[2],k);K.bl(hand(),hx_+5,hy+7,K.levels(-4));K.bl(hand(),hx_,hy);}}};
  const shot=(E,t)=>{if(t<DARK)look(E,t);else if(t<LIT)ember(t);else if(t<HERS)party(E,t);else if(t<PAPER)hers(E,t);else page(E,t);};
  const CUE=[[1.95,'blink'],[3,'hush'],[LIT-.02,'lamp',{n:0}],[LIT+.12,'cheer'],[HERS+.5,'seam',{g:.4}],[HERS+1.75,'notebook',{g:.6}],[PAPER+1.2,'reverse',{n:0,g:.5}]];
  // the calm version: four held pictures with slow fades
  const HOLD=[[1.7,'blink'],[LIT+.8,'cheer'],[HERS+1,'seam',{g:.4}],[LEN,'notebook',{g:.6}]],HL=LEN/HOLD.length;
  const draw=(c,t,o)=>{if(o)O=o;t=cl(t,0,LEN);LOW=(c.canvas.height-300)>>1;K.frame(c,O,E=>{if(!O.still)return shot(E,t);const i=Math.min(3,floor(t/HL)),u=(t-i*HL)/HL;shot(E,HOLD[i][0]);E.fade=cl(Math.max(1-u/.2,i<3?(u-.8)/.2:0));E.flash=E.sx=E.sy=0;});};
  // ---- getting ready, playing, stopping ----
  const JOBS=[()=>K.HALL(),()=>K.big('hl',K.HALL().L),()=>{const H=K.HALL();K.big('hc',H.crowd);K.big('ht',H.trim);K.big('hu',H.cup);},()=>{for(const i of [0,1])K.big('her'+i,K.keep('her1x'+i,HER[i]));},sheet,hand];let LEFT=null,RUN=null;
  const paint=o=>{O=o||O;K.ready(O);},step=o=>{if(RUN)return false;if(!LEFT){paint(o);LEFT=JOBS.slice();}const f=LEFT.shift();if(f)try{f();}catch(e){}return!LEFT.length;};
  const stop=()=>{const r=RUN;RUN=null;if(!r)return;cancelAnimationFrame(r.raf);removeEventListener('resize',r.fit);r.cv.remove();r.sk.remove();};
  const start=o=>{stop();O=o||{};paint(O);if(!LEFT)LEFT=JOBS.slice();const host=O.host||document.body,cv=document.createElement('canvas'),sk=document.createElement('button'),r=RUN={cv,sk,raf:0};cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated;display:block;background:#020103';
    sk.type='button';sk.textContent='Skip';sk.hidden=true;sk.style.cssText="position:absolute;right:max(8px,env(safe-area-inset-right));bottom:max(8px,env(safe-area-inset-bottom));min-width:64px;min-height:44px;padding:0 16px;margin:0;border:0;background:none;color:#b8a48c;font:500 15px/44px Jost,sans-serif;text-shadow:0 1px 0 #000,1px 0 0 #000,-1px 0 0 #000,0 -1px 0 #000;cursor:pointer;z-index:2";
    r.fit=()=>{const w=host.clientWidth||innerWidth,h=host.clientHeight||innerHeight,H=Math.max(300,Math.min(390,round(W*h/Math.max(1,w))));if(cv.height!==H||cv.width!==W){cv.width=W;cv.height=H;}};r.fit();addEventListener('resize',r.fit);host.append(cv,sk);const c=cv.getContext('2d'),S=O.still?HOLD.map((h,i)=>[i*HL+.1,h[1],h[2]]):CUE,end=()=>{if(RUN!==r)return;const d=O.done;stop();if(d)d();};sk.onclick=end;
    let t=0,last=null,k=0;const tick=now=>{if(RUN!==r)return;if(last!==null)t+=Math.min(.4,Math.max(0,(now-last)/1000));last=now;while(k<S.length&&S[k][0]<=t){const q=S[k++];try{O.snd&&O.snd(q[1],q[2]);}catch(e){}}if(t>1&&sk.hidden)sk.hidden=false;if(t>=LEN){draw(c,LEN);end();return;}
      const a=performance.now();draw(c,t);if(LEFT.length&&performance.now()-a<9)try{LEFT.shift()();}catch(e){}r.raf=requestAnimationFrame(tick);};r.raf=requestAnimationFrame(tick);};
  return{LEN,PAGE,CUE,start,draw,stop,step};})();
