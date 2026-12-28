// Pictures for labs/gear-and-shots-picks/: the real lane with each piece's move drawn on. usage: node tools/gear-and-shots-picks/shots.js   then build.js
const pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer'),path=require('path'),w=ms=>new Promise(r=>setTimeout(r,ms)),ROOT=path.join(__dirname,'../..'),OUT=path.join(ROOT,'labs/gear-and-shots-picks/img/');
(async()=>{const b=await pp.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files']}),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.setViewport({width:390,height:700,deviceScaleFactor:2,isMobile:true,hasTouch:true});
const DRAW={
 swap:(X,a,z)=>[X.ring(a),X.ring(z),X.arrow(a[0]+10,a[1]+16,z[0]-14,z[1]-2),X.arrow(z[0]-4,z[1]-24,a[0]+14,a[1]-4)],
 rerack:(X,a,z,P,cx)=>P.filter(q=>Math.abs(q[0]-cx)>14).map(q=>X.arrow(q[0]+(q[0]<cx?10:-10),q[1],q[0]+(q[0]<cx?30:-30),q[1])),
 twine:(X,a,z,P)=>{const o=P.reduce((m,q)=>q[0]>m[0]?q:m);return [X.ring(z),X.ring(o),'<path d="M'+(z[0]+12)+' '+z[1]+'Q'+((z[0]+o[0])/2)+' '+(z[1]+26)+' '+(o[0]-8)+' '+(o[1]+10)+'" stroke="#f3e2b8" stroke-width="3" stroke-dasharray="5 3"/>'];},
 insure:(X,a)=>[X.ring(a),'<text x="'+a[0]+'" y="'+(a[1]-28)+'" text-anchor="middle" font-family="Jost" font-weight="700" font-size="20" fill="#ffd34d" stroke="#1b0f0a" stroke-width="5" paint-order="stroke">+32</text>'],
 wedge:(X,a,z)=>[X.ring(z),'<path d="M'+(z[0]-16)+' '+(z[1]+24)+'h32l-32 -9z" fill="#ffd34d" stroke="#1b0f0a" stroke-width="2"/>']};
for(const k in DRAW){await p.goto('file://'+ROOT+'/labs/first-run-guide/index.html?mute=1&fr=off&guide=off&tips=off&frame=off&god=off&looks=league');await w(1300);
 await p.evaluate((k)=>{const hide=()=>{for(const s of document.querySelectorAll('.sheet'))s.hidden=true;for(const id of ['intro','shop','win','over','champ','claw'])$(id).hidden=true;const a=$('arrive');if(a)a.remove();};window.hide=hide;hide();newRun(6);hide();run.gear={};[['quick',1],['tall',1],['lantern',2],['foul',1],['slow',1]].forEach(([k,l],i)=>{const it=newItem(k);it.lv=l;run.rack[i]=it;});run.game=1;startGame();hide();
  if(k==='rerack'){const C=[-3,3,-2,2,-3,3,-1,1,-2,2];g.pins.forEach((q,i)=>{const n=[[3,0],[-3,1],[2,1],[-3,2],[0,2],[3,2],[-2,3],[-3,0],[1,3],[3,3]][i];q.c=n[0];q.k=n[1];q.x=colX(q.c);});}},k);
 await w(3800);await p.evaluate(()=>hide());await w(200);
 await p.evaluate(src=>{const f=(0,eval)('('+src+')'),r=cv.getBoundingClientRect(),s=r.width/180,pt=q=>{const a=CAM.lane.proj(q.x,q.y);return [r.left+a.X*s,r.top+a.Y*s-14*s/2];},P=g.pins.map(pt),front=g.pins.find(q=>q.item&&q.item.t==='quick'),foul=g.pins.find(q=>q.item&&q.item.t==='foul');
  const X={ring:q=>'<ellipse cx="'+q[0]+'" cy="'+q[1]+'" rx="15" ry="22" stroke="#ffd34d" stroke-width="3"/>',arrow:(x,y,u,v)=>{const a=Math.atan2(v-y,u-x),h=9,t=d=>(u-h*Math.cos(a+d)).toFixed(1)+' '+(v-h*Math.sin(a+d)).toFixed(1);return '<path d="M'+x+' '+y+'L'+u+' '+v+'M'+t(.6)+'L'+u+' '+v+'L'+t(-.6)+'" stroke="#ffd34d" stroke-width="3.5" stroke-linecap="square"/>';}};
  const o=document.createElement('div');o.innerHTML='<svg style="position:fixed;inset:0;z-index:99" width="390" height="700" fill="none">'+[].concat(f(X,pt(foul),pt(front),P,r.left+r.width/2)).join('')+'</svg>';document.body.appendChild(o);},DRAW[k].toString());
 await p.screenshot({path:OUT+k+'.jpg',type:'jpeg',quality:86});}
await b.close();})();
