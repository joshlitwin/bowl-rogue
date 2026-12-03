// Runs inside labs/advancing-ten-pin/index.html (?pins=new): draws every pin type with the game's own code and returns the pixels with a region mask.
// Region codes: 0 empty, 1 outline, 2 body (the type's paint), 3 the type's neck band, 4 a power's band.
// views: lane-<theme> (the 9x18 lane sprite, same in both cameras), big-<H> (bigPin at art height H: shop card, rack map, Your rack, info strips)
module.exports=function gameRender(spec){
  const b64=a=>{let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode.apply(null,a.subarray(i,i+8192));return btoa(s);};
  const grab=cv=>b64(cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data);
  const types=['plain'].concat(Object.keys(PINS).filter(k=>k!=='plain'&&!PINS[k].gone)),gone=Object.keys(PINS).filter(k=>PINS[k].gone);
  const out=[],kindOfT=t=>t==='plain'?'p5':t;
  const laneMask=pw=>{const rows=PIN.slice(),body='owwwwlmdo';if(pw.length){rows[10]=rows[11]=body;}const m=new Uint8Array(9*18);
    rows.forEach((r,y)=>{for(let x=0;x<9;x++){const ch=r[x];m[y*9+x]=ch==='o'?1:'wlmd'.includes(ch)?2:'Rr'.includes(ch)?3:0;}});
    const at=pw.length===1?[[10,11]]:pw.length===2?[[9,10],[12,13]]:pw.length===3?[[9],[11],[13]]:[];at.forEach(rr=>rr.forEach(y=>{for(let x=1;x<8;x++)m[y*9+x]=4;}));return m;};
  for(const th of spec.themes){const o=buildTheme(THEME[th]);
    for(const st of spec.states){const pw=spec.pw[st];const mask=laneMask(pw);
      for(const t of types.concat(spec.withGone?gone:[])){const kind=kindOfT(t),key=pw.length?pinKey(o,kind,{t,pw}):kind,cv=o.pins[key];
        out.push({type:t,view:'lane-'+th,state:st,w:cv.width,h:cv.height,px:grab(cv),mask:b64(mask)});}}}
  PAL.__m={w:'#010101',l:'#020202',m:'#030303',d:'#040404',R:'#f00001',r:'#f00002'};
  for(const H of spec.sizes)for(const st of spec.states){const pw=spec.pw[st];
    const mk_=bigPin(H,'__m',pw,{slots:pw.length>0}),md=mk_.cv.getContext('2d').getImageData(0,0,mk_.w,mk_.h).data,mask=new Uint8Array(mk_.w*mk_.h);
    for(let i=0;i<mask.length;i++){const r=md[i*4],g=md[i*4+1],bb=md[i*4+2],a=md[i*4+3];mask[i]=!a?0:(r===0x3b&&g===0x26&&bb===0x1c)?1:(r<5&&r===g&&g===bb)?2:(r===0xf0&&g===0)?3:4;}
    for(const t of types.concat(spec.withGone?gone:[])){const sp=bigPin(H,kindOfT(t),pw,{slots:pw.length>0});
      out.push({type:t,view:'big-'+H,state:st,w:sp.w,h:sp.h,px:grab(sp.cv),mask:b64(mask)});}}
  delete PAL.__m;
  return{bands:Object.assign(Object.fromEntries(types.filter(t=>t!=='plain').map(t=>[t,[PAL[t].R,PAL[t].r]])),Object.fromEntries(['rec','night','computer','arrival'].map(th=>['plain@'+th,THEME[th].band[5]]))),powers:Object.fromEntries(Object.entries(POWERS).map(([k,v])=>[k,{name:v.name,c:v.c}])),types,gone,names:Object.fromEntries(types.concat(gone).map(t=>[t,PINS[t].name.replace(/ pin$/,'')])),fam:Object.fromEntries(types.map(t=>[t,PINS[t].fam?1:0])),out};
};
