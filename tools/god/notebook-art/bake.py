from book import *;import zlib,base64
P=[f() for f in ALL];cols=np.unique(np.vstack([a.reshape(-1,3) for p in P for a in p[:2]]),axis=0);print(len(cols),'colours')
cols=cols[np.argsort(cols@[3,6,1])];key={tuple(c):i for i,c in enumerate(cols)};ix=lambda a:np.array([key[tuple(c)] for c in a.reshape(-1,3)],np.uint8).reshape(H,W)
raw=np.stack([ix(p[0]) for p in P],1).tobytes();ext=b''
for o,b,r in P:
    ys,xs=np.where(r>=0);bi=ix(b);ext+=len(ys).to_bytes(2,'big')+b''.join(int(y*W+x).to_bytes(2,'big')+bytes([bi[y,x],int(round(np.clip(r[y,x],0,1)*255))]) for y,x in zip(ys,xs));print(len(ys))
c=zlib.compressobj(9,zlib.DEFLATED,-15,9);d=c.compress(raw+ext)+c.flush();b=base64.b64encode(d).decode();print(len(raw+ext),len(b))
pal=''.join('%02x%02x%02x'%tuple(c) for c in cols)
js='''// ================= the mechanic's notebook for the god (24 December): her pocket book lying open on the lane boards, one drawing to a spread =================
// GODNOTE2.page(kind,when,t) gives a fresh opaque canvas 180x300, the whole view: boards, book, hand, pencil. Show it at whole multiples.
//   kind: 'last' (save pins for the last ball) or 'glimpse' (hit the eye when it opens). when: 'before' the fight or 'after' a loss.
//   t: seconds since the page came up. The red pencil draws itself from .5 to 1.3, all else is still. Leave t out for the finished page.
// The pictures were sculpted and inked by a script and are kept here as one packed string: colour numbers into PAL, a row of each page in turn,
// then for each page the red pencil's pixels (place, the colour under it, when it gets there). The words are part of the pictures.
const GODNOTE2=(()=>{
const W=180,H=300,PAGES=['last-before','glimpse-before','last-after','glimpse-after'],T0=.5,T1=1.3;
const PAL='%s';
const DATA='%s';
// a small inflate (raw deflate), so the pages are ready the moment they are asked for
const unpack=(a,size)=>{const out=new Uint8Array(size);let at=0,bit=0,buf=0,n=0;
  const take=k=>{while(n<k){buf|=a[at++]<<n;n+=8;}const v=buf&(1<<k)-1;buf>>>=k;n-=k;return v;};
  const tree=L=>{const count=new Uint16Array(16),first=new Uint16Array(16),sym=[];for(const l of L)count[l]++;count[0]=0;for(let i=1;i<16;i++)first[i]=first[i-1]+count[i-1];const o=first.slice();L.forEach((l,i)=>{if(l)sym[o[l]++]=i;});return{count,sym};};
  const read=h=>{let code=0,first=0,i=0;for(let l=1;l<16;l++){code|=take(1);const k=h.count[l];if(code-k<first)return h.sym[i+code-first];i+=k;first=first+k<<1;code<<=1;}throw Error('notebook');};
  const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
  const DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  for(let end=0;!end;){end=take(1);const type=take(2);let lit,dist;
    if(type===0){n=0;buf=0;const l=a[at]|a[at+1]<<8;at+=4;out.set(a.subarray(at,at+l),bit);bit+=l;at+=l;continue;}
    if(type===1){lit=tree(Array.from({length:288},(_,i)=>i<144?8:i<256?9:i<280?7:8));dist=tree(Array(30).fill(5));}
    else{const nl=take(5)+257,nd=take(5)+1,nc=take(4)+4,C=Array(19).fill(0),L=[];for(let i=0;i<nc;i++)C[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][i]]=take(3);const h=tree(C);
      while(L.length<nl+nd){const s=read(h);if(s<16)L.push(s);else{const v=s===16?L[L.length-1]:0;let k=s===16?3+take(2):s===17?3+take(3):11+take(7);while(k--)L.push(v);}}
      lit=tree(L.slice(0,nl));dist=tree(L.slice(nl));}
    for(let s;(s=read(lit))!==256;){if(s<256){out[bit++]=s;continue;}s-=257;let l=LB[s]+take(LE[s]);const d=read(dist),b=DB[d]+take(DE[d]);while(l--){out[bit]=out[bit-b];bit++;}}}
  return out;};
let art=null;
const load=()=>{if(art)return art;const s=atob(DATA),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);const d=unpack(a,%d),n=PAGES.length;
  const rgb=PAL.match(/../g).map(h=>parseInt(h,16));let p=W*H*n;
  art={rgb,page:PAGES.map((_,k)=>{const px=new Uint8Array(W*H);for(let y=0;y<H;y++)px.set(d.subarray((y*n+k)*W,(y*n+k+1)*W),y*W);const m=d[p]<<8|d[p+1];p+=2;const red=d.subarray(p,p+m*4);p+=m*4;return{px,red};})};return art;};
const page=(kind,when,t)=>{const{rgb,page:all}=load(),k=Math.max(0,PAGES.indexOf((kind==='glimpse'?'glimpse':'last')+(when==='after'?'-after':'-before'))),{px,red}=all[k];
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),im=c.createImageData(W,H),D=im.data;
  const put=(i,q)=>{q*=3;i*=4;D[i]=rgb[q];D[i+1]=rgb[q+1];D[i+2]=rgb[q+2];D[i+3]=255;};
  for(let i=0;i<px.length;i++)put(i,px[i]);
  if(t!=null&&t<T1){let u=Math.max(0,(t-T0)/(T1-T0));u=u*u*(3-2*u)*255;for(let i=0;i<red.length;i+=4)if(red[i+3]>=u)put(red[i]<<8|red[i+1],red[i+2]);}
  c.putImageData(im,0,0);return cv;};
return{page,W,H};})();
'''%(pal,b,len(raw+ext))
open('/home/claude/bowl-rogue/tools/god/notebook.js','w').write(js)
np.save('truth.npy',np.stack([p[0] for p in P]).astype('uint8'))
