// Colour maths for the pin visibility audit: sRGB to CIELAB, CIEDE2000, and colour-vision simulations.
// CVD: Machado, Oliveira & Fernandes (2009) matrices at full severity, applied in linear RGB. "mono" keeps lightness only.
const lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);};
const unlin=v=>{v=Math.max(0,Math.min(1,v));return Math.round(255*(v<=.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-.055));};
const M={
  protan:[[0.152286,1.052583,-0.204868],[0.114503,0.786281,0.099216],[-0.003882,-0.048116,1.051998]],
  deutan:[[0.367322,0.860646,-0.227968],[0.280085,0.672501,0.047413],[-0.011820,0.042940,0.968881]],
  tritan:[[1.255528,-0.076749,-0.178779],[-0.078411,0.930809,0.147602],[0.004733,0.691367,0.303900]]};
function simulate(rgb,mode){if(!mode||mode==='normal')return rgb;const l=rgb.map(lin);
  if(mode==='mono'){const y=.2126*l[0]+.7152*l[1]+.0722*l[2];const v=unlin(y);return[v,v,v];}
  const m=M[mode];return m.map(r=>unlin(r[0]*l[0]+r[1]*l[1]+r[2]*l[2]));}
function lab(rgb){const [r,g,b]=rgb.map(lin);let X=(r*.4124564+g*.3575761+b*.1804375)/.95047,Y=r*.2126729+g*.7151522+b*.072175,Z=(r*.0193339+g*.119192+b*.9503041)/1.08883;
  const f=t=>t>216/24389?Math.cbrt(t):(24389/27*t+16)/116;X=f(X);Y=f(Y);Z=f(Z);return[116*Y-16,500*(X-Y),200*(Y-Z)];}
function de2000(a,b){const [L1,a1,b1]=a,[L2,a2,b2]=b,rad=Math.PI/180,C1=Math.hypot(a1,b1),C2=Math.hypot(a2,b2),Cb=(C1+C2)/2,G=.5*(1-Math.sqrt(Cb**7/(Cb**7+25**7))),
  a1p=(1+G)*a1,a2p=(1+G)*a2,C1p=Math.hypot(a1p,b1),C2p=Math.hypot(a2p,b2),h=(x,y)=>{if(x===0&&y===0)return 0;const t=Math.atan2(y,x)/rad;return t<0?t+360:t;},h1p=h(a1p,b1),h2p=h(a2p,b2),
  dL=L2-L1,dC=C2p-C1p;let dh=0;if(C1p*C2p!==0){dh=h2p-h1p;if(dh>180)dh-=360;else if(dh<-180)dh+=360;}const dH=2*Math.sqrt(C1p*C2p)*Math.sin(dh/2*rad),
  Lb=(L1+L2)/2,Cbp=(C1p+C2p)/2;let hb=h1p+h2p;if(C1p*C2p!==0){if(Math.abs(h1p-h2p)>180)hb+=h1p+h2p<360?360:-360;hb/=2;}
  const T=1-.17*Math.cos((hb-30)*rad)+.24*Math.cos(2*hb*rad)+.32*Math.cos((3*hb+6)*rad)-.2*Math.cos((4*hb-63)*rad),dth=30*Math.exp(-(((hb-275)/25)**2)),
  RC=2*Math.sqrt(Cbp**7/(Cbp**7+25**7)),SL=1+.015*(Lb-50)**2/Math.sqrt(20+(Lb-50)**2),SC=1+.045*Cbp,SH=1+.015*Cbp*T,RT=-Math.sin(2*dth*rad)*RC;
  return Math.sqrt((dL/SL)**2+(dC/SC)**2+(dH/SH)**2+RT*(dC/SC)*(dH/SH));}
const hexRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
module.exports={simulate,lab,de2000,hexRgb,MODES:['normal','protan','deutan','tritan','mono']};
