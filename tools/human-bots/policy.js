window.PREV=null;const _os=setup;setup=function(){PREV=null;return _os.apply(this,arguments)};
pickLine=function(){const wt=__w[__r.who],need=run.target-total(),bv=Math.max(4,g.pins.reduce((a,p)=>a+p.v,0)),np=g.pins.length,sv=PLAN.NR;PLAN.NR=70;let C=lines();PLAN.NR=sv;C=C.filter((x,j)=>x[1]<0||x[1]>400||j%2===0);
 const F=C.map(L=>feats(L)),mx=Math.max(1,...F.map(f=>f[1])),um=Math.max(1,...F.map(f=>f[9]));
 const Z=F.map((f,i)=>{const L=C[i],[n,s,c,w,la,vl,hot,nl,st,u]=f,d=PREV?(Math.abs(L[0]-PREV[0])+Math.abs(L[1]-PREV[1])+Math.abs(L[2]-PREV[2])/2)/100:0;
  const x=[Math.max(0,s)/mx,n/np,Math.max(-1,Math.min(2,c/bv)),w,n===0?1:0,Math.min(3,hot/bv),w||um>9e5?0:u/um,w||la?0:Math.min(4,vl/bv),st,-d,Math.abs(L[2])<10?1:0,Math.abs(L[0]-180)>110?1:0];return x.reduce((a,v,k)=>a+v*wt[k],0)*(window.SHARP||1)});
 const m=Math.max(...Z),P=Z.map(z=>Math.exp(z-m)),t=P.reduce((a,b)=>a+b,0);let q=rr()*t,i=0;while(i<P.length-1&&(q-=P[i])>0)i++;PREV=C[i];return{L:C[i],o:simLine(C[i],0),u:0}};
