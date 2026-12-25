// ================= the mechanic's notes (24 December): one page of her spiral notebook for each of the four god fights =================
// GODNOTE.page(mode,when) gives a canvas 168x240 (its own pixels: show it at whole multiples). mode: charge, last, lid, rally.
// when: 'before' is how she thinks you can beat it, 'after' is what she saw when you lost. The drawings do the teaching; the words only name them.
// Three pencils: grey for what is there, red for the line and everything the god does, yellow for your charge and the pins worth hitting.
const GODNOTE=(()=>{
const W=168,H=240,TAU=Math.PI*2,{min,max,abs,round,floor,sin,cos,hypot,atan2,sqrt,pow}=Math;
const PAPER='#fff8e6',LINE='#cfe0f2',MARG='#ffb0c8',PEN='#33333f',SOFT='#72727c',PALE='#b4b0a8',RED='#d0301e',ROSE='#f08a78',YEL='#e8a020',GLOW='#ffd866',INK='#20202a';
const hs=(a,b=0)=>{let h=Math.imul(a+17,374761393)^Math.imul(b+71,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;};
const no=(x,s)=>{const i=floor(x),f=x-i,k=f*f*(3-2*f);return hs(i,s)*(1-k)+hs(i+1,s)*k;};
let c=null,seed=0;
const px=(x,y,q,w=1,h=1)=>{c.fillStyle=q;c.fillRect(round(x),round(y),w,h);};
// a pencil stroke: it wanders a little, and a pixel here and there is lighter
const ln=(x0,y0,x1,y1,q=PEN,wob=.7,w=1)=>{const n=max(1,round(max(abs(x1-x0),abs(y1-y0)))),d=hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/d,ny=(x1-x0)/d,s=++seed;for(let i=0;i<=n;i++){const u=i/n,o=(no(i*.13,s)-.5)*2*wob*min(1,n/14)*sin(min(1,u*1.2)*3.1);px(x0+(x1-x0)*u+nx*o,y0+(y1-y0)*u+ny*o,q,w,w);}};
const path=(p,q,wob=.3,shut)=>{for(let i=0;i<p.length-(shut?0:1);i++){const a=p[i],b=p[(i+1)%p.length];ln(a[0],a[1],b[0],b[1],q,wob);}};
const fill=(p,q)=>{let a=1e9,b=-1e9;for(const v of p){a=min(a,v[1]);b=max(b,v[1]);}for(let y=floor(a);y<=b;y++){const X=[];for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length],v=y+.5;if((m[1]<=v)!==(n[1]<=v))X.push(m[0]+(v-m[1])/(n[1]-m[1])*(n[0]-m[0]));}X.sort((m,n)=>m-n);for(let i=0;i+1<X.length;i+=2)for(let x=round(X[i]);x<X[i+1];x++){const k=typeof q==='function'?q(x,y):q;if(k)px(x,y,k);}}};
const circ=(x,y,r,q,ry=r,a0=0,a1=TAU,w=1)=>{const n=max(8,round((r+ry)*3.4*abs(a1-a0)/TAU));for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;px(x+cos(a)*r,y+sin(a)*ry,q,w,w);}};
const disc=(x,y,r,q)=>{for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++)if(i*i+j*j<=r*r+.3){const k=typeof q==='function'?q(round(x+i),round(y+j)):q;if(k)px(x+i,y+j,k);}};
const hatch=(q,k=3,b)=>(x,y)=>(((x+y)%k)+k)%k===0?q:b;
const dash=(p,q,on=3,off=3)=>{let k=0;for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[d,e]=p[i+1],n=max(abs(d-a),abs(e-b))||1;for(let j=0;j<n;j++,k++)if(k%(on+off)<on)px(a+(d-a)*j/n,b+(e-b)*j/n,q);}};
const head=(x,y,a,q,s=5)=>{for(const m of [-1,1])for(let i=0;i<=s;i++){px(x-cos(a+m*.62)*i,y-sin(a+m*.62)*i,q);px(x-cos(a+m*.62)*i+(abs(cos(a))<.5?1:0),y-sin(a+m*.62)*i+(abs(cos(a))<.5?0:1),q);}};
const arrow=(p,q=PEN,s=5,d)=>{if(d)dash(p,q);else for(let i=0;i<p.length-1;i++){ln(p[i][0],p[i][1],p[i+1][0],p[i+1][1],q,.4);}const m=p[p.length-2],n=p[p.length-1];head(n[0],n[1],atan2(n[1]-m[1],n[0]-m[0]),q,s);};
const bend=(x0,y0,cx,cy,x1,y1,n=12)=>{const o=[];for(let i=0;i<=n;i++){const u=i/n,v=1-u;o.push([v*v*x0+2*u*v*cx+u*u*x1,v*v*y0+2*u*v*cy+u*u*y1]);}return o;};
// ---- her lettering: a mechanic's block capitals, 5x7 ----
const F={A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101311110f',H:'1111111f111111',I:'0e04040404040e',J:'0702020202120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191915131311',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'1111111115150a',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',
 0:'0e11131519110e',1:'040c040404040e',2:'0e11010204081f',3:'1e01010e01011e',4:'02060a121f0202',5:'1f10101e01011e',6:'0608101e11110e',7:'1f010204040808',8:'0e11110e11110e',9:'0e11110f01020c','.':'0000000000000c',',':'00000000000408',"'":'04040800000000','?':'0e110102040004','+':'0004041f040400','=':'00001f001f0000'};
const wide=s=>s.length*6-1;
const say=(s,x,y,q=PEN,mid)=>{if(mid)x-=wide(s)/2;x=round(x);let w=0;for(let i=0;i<s.length;i++){const ch=s[i];if(ch===' '){w++;continue;}const g=F[ch],o=y+(hs(s.length*7+w,i)>.86?1:0);if(!g)continue;for(let r=0;r<7;r++){const b=parseInt(g.substr(r*2,2),16);for(let k=0;k<5;k++)if(b>>(4-k)&1)px(x+i*6+k,o+r,q);}}return x+s.length*6;};
const under=(x0,x1,y,q=RED)=>{ln(x0,y,x1,y-1,q,.6);ln(x0+3,y+2,x1-2,y+1,q,.6);};
// ---- the things she draws ----
const PR=[[0,-1],[.08,-.99],[.135,-.9],[.13,-.82],[.08,-.7],[.085,-.62],[.17,-.45],[.225,-.29],[.205,-.13],[.13,0]];
const pinP=(x,y,h,a=0)=>{const S=sin(a),C=cos(a),m=([u,v])=>[x+(u*C-(v+.45)*S)*h,y-.45*h+(u*S+(v+.45)*C)*h];return PR.map(p=>m([p[0]*1.08,p[1]])).concat(PR.slice(1).reverse().map(p=>m([-p[0]*1.08,p[1]])));};
// a pin on its foot at x,y. o: a turned, black, dim, half (its lower half only), mark (worth hitting)
const pin=(x,y,h=20,o={})=>{const p=pinP(x,y,h,o.a||0),q=o.q||(o.dim?PALE:PEN);fill(p,o.black?INK:PAPER);if(o.half){fill(p,(i,j)=>j<y-h*.5?0:null);}
  path(p,o.black?INK:q,0,true);const S=sin(o.a||0),C=cos(o.a||0),nk=[x+.22*h*S*1,y-.45*h-.22*h*C];for(let i=-1;i<=1;i++)px(nk[0]+i*C,nk[1]+i*S,o.black?ROSE:o.dim?PALE:RED);
  if(o.mark){const r=round(h*.34),t=y-h-3,b=y+2;for(const[X,Y,u,v]of [[x-r,t,1,1],[x+r,t,-1,1],[x-r,b,1,-1],[x+r,b,-1,-1]])for(let i=0;i<4;i++){px(X+u*i,Y,YEL);px(X+u*i,Y+v,YEL);px(X,Y+v*i,YEL);px(X+u,Y+v*i,YEL);}}
  if(o.zing)for(const[a,b]of [[-1,-.9],[1,-.9]])ln(x+a*h*.34,y+b*h,x+a*h*.52,y+b*h-h*.16,q,0);};
const ball=(x,y,r,o={})=>{const q=o.red?RED:PEN;disc(x,y,r,PAPER);if(o.red)disc(x,y,r,hatch(ROSE,3));if(o.full){const t=y+r-o.full*2*r;disc(x,y,r-1,(i,j)=>j>=t?((i+j)%4===0?YEL:GLOW):0);if(o.full<1){const k=sqrt(max(0,r*r-(t-y)*(t-y)));for(let i=-k+1;i<k;i++)px(x+i,t+(floor(i/2)&1),YEL);}}
  circ(x,y,r,q);if(r>8)circ(x+.4,y+.3,r-.6,q,r-.6,.2,1.9);const h=max(1,r*.13);for(const[a,b]of [[.06,-.52],[.44,-.36],[.1,-.06]])disc(x+a*r,y+b*r,h,q);if(o.go)for(let i=0;i<3;i++){const a=o.go+Math.PI,d=r+3,s=(i-1)*r*.7;ln(x+cos(a)*d-sin(a)*s,y+sin(a)*d+cos(a)*s,x+cos(a)*(d+4)-sin(a)*s,y+sin(a)*(d+4)+cos(a)*s,o.red?ROSE:PALE,0);}};
const lidY=(u,r,open)=>open*r*.62*pow(max(0,1-u*u),.72);
const eye=(x,y,r,open,o={})=>{const n=o.lash||7;for(let i=0;i<n;i++){const u=-.8+1.6*i/(n-1),a=u*1.05,l=lidY(u,r,open),s=r*.2+2;ln(x+u*r,y-l-2,x+u*r+sin(a)*s,y-l-2-cos(a)*s,SOFT,0);}
  if(open>.02){const lx=(o.look||0)*r*.3,ir=r*.44,pr=r*.25;for(let i=-r;i<=r;i++){const l=lidY(i/r,r,open);for(let j=-round(l);j<=l;j++){const d=hypot(i-lx,j);let q=PAPER;if(d<pr)q=o.hit?YEL:INK;else if(d<ir&&d>ir-1.2)q=PEN;else if(d<ir)q=floor((atan2(j,i-lx)/TAU+.5)*18)%2?'#e8d0a0':PAPER;px(x+i,y+j,q);}}
    const h=max(1,r*.045);if(lidY(0,r,open)>pr*.7&&r>20)for(const[a,b]of [[.02,-.46],[.46,-.3],[.04,.02]])disc(x+lx+a*pr,y+b*pr,h,PAPER);}
  for(let i=-r;i<=r;i++){const l=lidY(i/r,r,open),b=lidY((i+(i<0?1:-1))/r,r,open),k=max(1,round(b)-round(l));px(x+i,y-l-(k-1),RED,1,k);if(open>.02)px(x+i,y+l,RED,1,k);else px(x+i,y+1,RED);}};
const jag=(x,y,r,q=YEL,n=9)=>{const p=[];for(let i=0;i<n*2;i++){const a=i/n/2*TAU,k=i%2?r*.52:r*(1+.2*hs(i,n));p.push([x+cos(a)*k,y+sin(a)*k]);}fill(p,q===YEL?GLOW:PAPER);path(p,q,0,true);};
// the red strip its ball will take, seen down the lane: x middle at the top and the foot, half widths
const strip=(xt,yt,wt,xb,yb,wb)=>{fill([[xt-wt,yt],[xt+wt,yt],[xb+wb,yb],[xb-wb,yb]],hatch('#f4b4a4',4));ln(xt-wt,yt,xb-wb,yb,RED,.3);ln(xt+wt,yt,xb+wb,yb,RED,.3);};
const loop=(x,y,rx,ry,q=RED)=>{const s=++seed;for(let k=0;k<2;k++)for(let i=0;i<=120;i++){const a=-1.9+i/120*TAU*1.04,w=1+(no(i*.06,s+k)-.5)*.09+k*.035;px(x+cos(a)*rx*w,y+sin(a)*ry*w,q);}};
const rule=y=>dash([[18,y],[160,y]],PALE,2,4);
// ---- the paper ----
const paper=when=>{c.clearRect(0,0,W,H);for(let k=4;k>0;k--){px(2+k,9+k,k&1?'#d4b88c':'#f0dcb4',160,226);}px(2,9,PAPER,160,226);for(let y=24;y<234;y+=11)px(2,y,LINE,160);px(13,9,MARG,1,226);for(let i=0;i<11;i++)px(2+i*15+hs(i)*9,234,'#f0dcb4',4);
  for(let k=0;k<18;k++){const x=7+k*9;px(x-1,12,'#4a3a30',4,3);px(x,3,'#20202a',3,11);px(x,3,'#9c9c9e',2,10);px(x,3,'#e8e4dc',1,8);}
  if(when==='after'){// her mug stood here
    circ(140,216,17,'#ecd3a6',16);circ(140,216,16,'#e2c08a',15,.4,4.4);circ(140,216,18,'#f3e2c2',17,1,3);disc(118,229,1,'#ecd3a6');}
  for(const[a,b,n]of [[34,120,5],[150,60,4]])for(let i=0;i<n;i++)px(a+hs(i,a)*14,b+hs(i,b)*9,'#ded6c6');};   // graphite she has rubbed with her hand
const title=(s)=>{const e=say(s,18,18);under(17,min(161,e),28);};
// three throws, each filling the ball a little more
const fills=(y,cap)=>{for(let i=0;i<3;i++){const x=36+i*50;say(String(i+1),x-16,y+21,SOFT);const F_=[[1,0,0],[1,1,0],[0,1,1]][i];[-11,0,11].forEach((d,k)=>pin(x+d+2,y-(k===1?1:0),17,F_[k]?{a:(k===0?-1:k===2?1:.8)*1.05,dim:1}:{}));dash([[x+2,y+13],[x+2+(i-1)*3,y+3]],PEN,2,2);ball(x+2,y+24,10,{full:[.3,.64,1][i]});if(i<2)arrow([[x+16,y+24],[x+29,y+24]],PEN,3);}if(cap)say(cap,89,y+39,PEN,1);};
const PAGES={
charge:{before(){title('HOW TO PUT IT TO SLEEP');fills(53,'3 THROWS FILL YOUR BALL');rule(104);
   eye(50,128,25,0);arrow([[79,128],[91,128]],PEN,4);eye(128,127,29,.95,{hit:0});arrow(bend(66,151,90,152,113,136),YEL,5);ball(55,151,9,{full:1,go:-.1});say('HIT ITS OPEN EYE',18,163);say('3 TIMES',118,154,RED);rule(175);
   strip(40,180,12,40,216,19);say('16',40,181,PEN,1);pin(40,211,20);ball(68,196,9,{red:1,go:-.9});arrow([[60,203],[51,207]],RED,3);arrow([[84,200],[99,200]],PEN,4);say('8',114,181,RED,1);pin(114,211,20);say('HALF',126,197,RED);say('KNOCK THOSE DOWN FIRST',22,221);},
  after(){title('IT IS STILL AWAKE');eye(86,78,58,1,{lash:11});loop(86,78,18,18,RED);ball(30,142,9,{full:1});ball(86,142,9,{full:.5});ball(142,142,9,{full:.25});arrow(bend(32,130,50,112,78,82),YEL,5);arrow(bend(88,130,102,122,106,95),SOFT,4);arrow([[142,130],[132,93]],SOFT,4);say('ALL',30,156,PEN,1);say('HALF',87,156,PEN,1);say('A QUARTER',133,156,SOFT,1);loop(30,150,20,20,RED);rule(176);say('HIT THE BLACK PART',18,183,RED);say('OR IT HARDLY FEELS IT.',18,195);say('I WAS WATCHING.',18,212);say('GO AGAIN.',18,223);}},
last:{before(){title('IT IS A THIEF');strip(40,37,14,40,84,24);pin(30,56,17);pin(48,56,17);pin(39,76,19);ball(40,88,9,{red:1,go:1.57});arrow([[69,64],[86,64]],PEN,4);[-13,1,15].forEach((d,i)=>pin(108+d,72-(i===1?0:0),22,{black:1}));say('ITS BALL KEEPS THEM',24,100);rule(112);
   pin(62,138,22,{black:1});ball(26,134,9,{go:0});arrow([[38,134],[50,132]],PEN,4);arrow([[76,130],[92,130]],PEN,4);pin(108,140,24,{zing:1});say('YOURS',122,124,PEN);say('AGAIN',122,134,PEN);say('KNOCK IT DOWN AND',18,149);say('IT COMES BACK',18,160);rule(171);
   [0,1,2].forEach(i=>{ball(28+i*21,186,7,{full:(i+1)/3});});arrow([[81,186],[96,186]],PEN,4);eye(129,187,22,.9,{});say('3 THROWS, THEN THE EYE',22,203);for(let i=0;i<10;i++)pin(23+i*8,232,16,{black:1});say('= OVER',108,221,RED);},
  after(){title('IT TOOK ALL 10');const X=[[30,0],[52,1],[74,0],[96,1],[118,0],[140,1],[41,1],[85,1],[129,0]];ball(86,142,11,{});dash([[86,128],[60,92]],PEN);dash([[60,92],[104,66]],PEN);for(const[x,y,b]of [[34,62,0],[60,88,1],[86,62,0],[112,62,1],[138,62,0],[126,90,0]])pin(x,y,24,{black:b});loop(60,77,15,19);loop(112,51,15,19);arrow(bend(70,96,90,104,104,72),RED,4);
    say('2 IN',124,110);say('1 THROW',117,121);rule(160);say('GO FOR THE BLACK ONES',18,168,RED);say('EVEN IF THEY SCORE LESS.',18,180);say('I COUNTED THEM.',18,204);say('TWICE.',18,216);}},
lid:{before(){title('HOW TO OPEN ITS EYE');[[34,0],[56,1],[78,0]].forEach(([x,m])=>pin(x,61,22,{mark:1}));pin(105,59,18,{dim:1});pin(122,59,18,{dim:1});pin(139,59,18,{dim:1});ball(56,84,8,{});arrow([[56,74],[56,66]],PEN,3);say('14 THROWS',102,76,RED);say('HIT THE GLOWING PINS',18,92);rule(103);
   [0,.25,.5,.75,1].forEach((o,i)=>{const x=29+i*30;eye(x,120,11,o,{lash:5});if(i<4){arrow([[x+13,120],[x+17,120]],PEN,2);pin(x+13,144,15,{a:1.2});for(let k=0;k<3;k++)px(x+8+k*6,130-(k===1?2:0),YEL,1,3);}});say('EACH ONE LIFTS THE LID',22,151);rule(162);
   eye(52,184,25,1,{});ball(22,205,7,{full:1});ball(82,205,7,{full:1});arrow([[28,199],[42,190]],YEL,4);arrow([[76,199],[62,190]],YEL,4);say('2 HITS',34,213);say('THEN IT SHUTS',14,224);
   for(let y=168;y<232;y+=5)px(97,y,PALE,1,2);strip(116,168,9,116,197,13);pin(116,190,17,{mark:1});ball(116,205,7,{red:1,go:1.57});eye(147,188,12,.25,{lash:5});arrow([[147,164],[147,178]],RED,3);say('ITS BALL',104,215,RED);say('LOWERS IT',104,224,RED);},
  after(){title('YOU RAN OUT OF THROWS');strip(66,38,20,66,140,38);pin(66,72,28,{mark:1});pin(112,66,24,{mark:1});pin(140,66,24,{mark:1});ball(66,130,11,{red:1,go:1.57});loop(66,58,20,26);say('1',35,55,RED);say('2',108,74,PEN);say('3',137,74,PEN);ball(124,132,10,{});dash([[116,124],[82,74]],PEN);head(80,71,-2.2,PEN,5);rule(160);say('TAKE THE ONE IN THE RED',18,168,RED);say('BEFORE ITS BALL DOES.',18,180);say('I BROKE A PENCIL.',18,204);say('GO AGAIN.',18,216);}},
rally:{before(){title('SEND IT BACK');eye(62,54,24,.9,{lash:9});strip(62,70,10,62,152,34);arrow([[62,71],[62,82]],RED,4);ball(62,94,10,{red:1,go:-1.57+3.14159*0});jag(62,113,11);ball(62,133,11,{});arrow([[62,147],[62,146]],PEN,0);head(62,121,-1.57,PEN,4);
   say('IT THROWS',104,70,RED);say('AT YOU',104,81,RED);say('THROW',104,112);say('INTO IT',104,123);arrow([[101,75],[78,88]],ROSE,3);arrow([[101,119],[78,115]],SOFT,3);rule(157);
   eye(32,176,15,1,{lash:5,hit:1});dash([[132,178],[104,178]],YEL);arrow([[68,178],[52,178]],YEL,5);pin(80,187,18,{a:-.9});pin(98,187,18,{a:-.5});ball(140,178,9,{red:1,go:Math.PI});say('PINS IN THE WAY',18,197);say('MAKE IT HURT MORE',18,208);
   for(let i=0;i<3;i++)ball(26+i*15,225,6,{red:1});say('MISS 3 = OVER',68,222,RED);},
  after(){title('3 GOT PAST YOU');strip(64,56,12,64,164,44);eye(64,50,22,.9,{lash:7});jag(64,90,15);ball(64,90,7,{red:1});jag(64,142,8);ball(64,142,6,{red:1});loop(64,90,23,20);say('EARLY',102,80,RED);say('HITS HARD',102,91,RED);say('LATE',114,135,SOFT);say('HITS SOFT',107,146,SOFT);arrow([[52,82],[52,66]],YEL,4);arrow([[76,82],[76,66]],YEL,4);rule(168);say("DON'T WAIT FOR IT.",18,176,RED);say('MEET IT FAR UP THE LANE.',18,188);say('IT BLINKED.',18,207);say('I SAW IT.',18,219);}}};
const page=(mode,when)=>{const k=document.createElement('canvas');k.width=W;k.height=H;c=k.getContext('2d');c.imageSmoothingEnabled=false;seed=mode.length*31+(when==='after'?7:0);paper(when);const P=PAGES[mode]||PAGES.charge;(P[when]||P.before)();c=null;return k;};
// the paper with nothing on it, for the last picture of GODLOSE
const blank=()=>{const k=document.createElement('canvas');k.width=W;k.height=H;c=k.getContext('2d');paper('before');c=null;return k;};
return{page,blank,W,H};})();
