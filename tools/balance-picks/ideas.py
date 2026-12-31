# Every rule idea tried for the balance picks page (30 December), as a change to a copy of the game. usage: python3 tools/balance-picks/ideas.py GAME.html OUTDIR
# then PAGE=OUTDIR/<idea>.html ONLY=<piece> node tools/human-bots/balance.js ... The copy must be the game of 30 December (commit bcc18811); a later game may need the matches redone.
import json,sys
G,O=sys.argv[1:3]
S=open(G,encoding='utf8').read();V={}
def v(name,mode,key,*reps):
    s=S
    for a,b in reps:
        assert s.count(a)==1,(name,s.count(a),a[:70]);s=s.replace(a,b)
    open(f'{O}/{name}.html','w',encoding='utf8').write(s);V[name]=[mode,key]
CR=S[S.index("    {const b=bestOf(fell.filter(p=>isT(p.item,'crown')&&p.v>=8)"):];CR=CR[:CR.index('}}   // Crown')+2]
pay="if(b){pts+=b.n;notes.push('Crown +'+b.n);paid.push({k:'crowd',p:b.src,n:b.n,pins:[],rk:'crown'});}}{"
v('crown-best','pins','crown',(CR,"    }{const K=fell.filter(p=>isT(p.item,'crown')&&!p.gfall),B=K.length&&fell.length>=6?bestOf(fell.map(p=>({src:p,n:p.v}))):null,b=B?{src:B.src,n:Math.min(CROWNCAP[Math.max(...K.map(p=>lvOf(p.item,'crown')))],B.n*(1+Math.max(...K.map(p=>lvOf(p.item,'crown')))))}:null;"+pay))
v('crown-top','pins','crown',(CR,"    }{const m=Math.max(0,...fell.map(p=>p.v)),b=fell.length>1?bestOf(fell.filter(p=>isT(p.item,'crown')&&p.v>=m).map(p=>({src:p,n:Math.min(CROWNCAP[lvOf(p.item,'crown')],p.v*(1+lvOf(p.item,'crown')))}))):null;"+pay))
RS="rsp=strike&&rsL>0&&"
v('respot-three','pins','respot',(RS,"rsp=fell.length>=3&&rsL>0&&"))
v('respot-seven','pins','respot',(RS,"rsp=(strike||fell.length>=7)&&rsL>0&&"))
v('turkey-seven','pins','turkey',("if(r.strike)for(const it of run.rack)if(isT(it,'turkey'))","if(r.strike||fell.length>=7)for(const it of run.rack)if(isT(it,'turkey'))"))
RB="if(strike&&gear.rebound&&fellBy.has(p.item))"
v('rebound-seven','gear','rebound',(RB,"if((strike||fell.length>=7)&&gear.rebound&&fellBy.has(p.item))"))
v('rebound-best','gear','rebound',(RB,"if(gear.rebound&&fellBy.has(p.item)&&fellBy.get(p.item).v>=Math.max(...fell.map(q=>q.v)))"))
v('bolted-harder','bosses','bolted',("boltAll:true,boltK:180","boltAll:true,boltK:300"))
v('bolted-ball','bosses','bolted',("boltAll:true,boltK:180","boltAll:true,boltK:1e9"))
v('shuffle-front','bosses','shuffle',("[sp[i],sp[j]]=[sp[j],sp[i]];}\n    kept.forEach((p,i)=>{if(p.c!==sp[i][0]","[sp[i],sp[j]]=[sp[j],sp[i]];}\n    {let a=0,b=0;kept.forEach((p,i)=>{if(p.v>kept[a].v)a=i;});sp.forEach((q,i)=>{if(q[1]>sp[b][1])b=i;});[sp[a],sp[b]]=[sp[b],sp[a]];}\n    kept.forEach((p,i)=>{if(p.c!==sp[i][0]"))
v('shuffle-values','bosses','shuffle',("    kept.forEach((p,i)=>{if(p.c!==sp[i][0]||p.k!==sp[i][1])shuffled=true;p.c=sp[i][0];p.k=sp[i][1];p.x=colX(p.c);p.y=rowY(p.k)+sp[i][2];});}   // Shuffle","    const vs=kept.map(p=>p.v);for(let i=vs.length-1;i>0;i--){const j=Math.floor((rnd||rng)()*(i+1));[vs[i],vs[j]]=[vs[j],vs[i]];}kept.forEach((p,i)=>{if(p.v!==vs[i])shuffled=true;p.v=vs[i];});}   // Shuffle"))
SH="const M=fell.filter(p=>p.byP&&p.byP.item&&isT(p.byP.item,'messenger')&&p.byP.v>p.v).map(p=>({p,n:p.byP.v-p.v,src:p.byP}))"
v('share-beside','pins','messenger',(SH,"const SHR=fell.filter(q=>isT(q.item,'messenger')&&!q.gfall),M=(SHR.length?fell:[]).map(p=>{const s=SHR.filter(q=>q!==p&&q.v>p.v&&(p.byP===q||famReach(q,p,'messenger'))).sort((a,b)=>b.v-a.v)[0];return s&&{p,n:s.v-p.v,src:s};}).filter(Boolean)"))
v('share-all','pins','messenger',(SH,"const SHR=fell.filter(q=>isT(q.item,'messenger')&&!q.gfall).sort((a,b)=>b.v-a.v)[0],M=(SHR?fell:[]).filter(p=>p!==SHR&&SHR.v>p.v).map(p=>({p,n:SHR.v-p.v,src:SHR}))"))
W=S[S.index("    if(left.length===1&&isT(left[0].item,'wreath'))"):];W=W[:W.index('\n')]
for n,k in(('two',2),('three',3)):v(f'wreath-{n}','pins','wreath',(W,W.replace("left.length===1&&isT(left[0].item,'wreath')",f"left.length&&left.length<={k}&&left.some(p=>isT(p.item,'wreath'))").replace("lvOf(left[0].item,'wreath')","Math.max(...left.map(p=>lvOf(p.item,'wreath')||0))").replace("p:left[0]","p:left.find(p=>isT(p.item,'wreath'))")))
v('parachute-full','pins','breakaway',("bkCap=BK.length?4+4*","bkCap=BK.length?8+8*"),("Math.min(bkCap,brokeBy.get(p.item).v>>1)","Math.min(bkCap,brokeBy.get(p.item).v)"))
P1="ctx.prize=Math.min(32*l,8*Math.floor(Math.max(0,run.cash)/5));";P2="ctx.prize=Math.min(32*Math.max(...PF.map(p=>lvOf(p.item,'prize'))),8*Math.floor(Math.max(0,run.cash)/5));"
v('prize-two','pins','prize',(P1,P1.replace('/5','/2')),(P2,P2.replace('/5','/2')))
v('prize-always','pins','prize',(P1,"ctx.prize=32*l;"),(P2,"ctx.prize=32*Math.max(...PF.map(p=>lvOf(p.item,'prize')));"))
v('rake-stays','pins','rake',("const OUTK=['burner','forfeit','rake'];","const OUTK=['burner','forfeit'];"))
v('rake-triple','pins','rake',("lvOf(p.item,'rake')>1?3:2)","lvOf(p.item,'rake')>1?4:3)"))
v('burner-again','pins','burner',("const OUTK=['burner','forfeit','rake'];","const OUTK=['forfeit','rake'];"),("&&!(ctx.burnt0&&ctx.burnt0.has(b.item))",""))
v('runaway-double','pins','runaway',("return -Math.min(16+16*l,p.v*l);","return -Math.min(32+16*l,p.v*(l+1));"))
v('runaway-back','pins','runaway',("    if(bkCap&&brokeBy.has(p.item))","    if(brokeBy.has(p.item)&&isT(p.item,'runaway'))pass=Math.max(pass,Math.min(16,brokeBy.get(p.item).v));\n    if(bkCap&&brokeBy.has(p.item))"))
v('guard-wait','gear','guard',("  let rivaled=[];{const rv=","  if(!fell.length&&gear.guard)ctx=Object.assign({},ctx,{brake:true});\n  let rivaled=[];{const rv="))
v('light-looser','gear','livewood',("if(gearOn('livewood'))t*=.7;","if(gearOn('livewood'))t*=.35;"))
v('light-two','gear','livewood',("  if(fell.length){pts+=famScore(fell,left,ctx,notes,paid);","  if(gear.livewood){const n=2*fell.filter(p=>p.by==='pin'&&!p.gfall).length;if(n){pts+=n;notes.push('Light pins +'+n);}}\n  if(fell.length){pts+=famScore(fell,left,ctx,notes,paid);"))

v('crown-twice','pins','crown',(CR,"    }{const K=fell.filter(p=>isT(p.item,'crown')&&!p.gfall),B=K.length&&fell.length>=6?bestOf(fell.map(p=>({src:p,n:p.v}))):null,l=Math.max(0,...K.map(p=>lvOf(p.item,'crown'))),b=B?{src:B.src,n:Math.min(CROWNCAP[l],B.n*l)}:null;"+pay))
v('shuffle-stall','bosses','shuffle',("  const lit=new Map(left.map(p=>[p,lantern(p,left)","  const v00=new Map(left.map(p=>[p.item,p.v]));const lit=new Map(left.map(p=>[p,lantern(p,left)"),("if(p.c!==sp[i][0]||p.k!==sp[i][1])shuffled=true;p.c=sp[i][0]","if(p.c!==sp[i][0]||p.k!==sp[i][1]){shuffled=true;p.v=Math.min(p.v,v00.get(p.item)||p.v);}p.c=sp[i][0]"))
v('bolted-heavy','bosses','bolted',("mp=p.mass||MP;const j=(1+REST)*vr/(1/mb+1/mp)","mp=(p.mass||MP)*(p.bolt&&BOSS&&!p.down?3:1);const j=(1+REST)*vr/(1/mb+1/mp)"))

v('burner-stays','pins','burner',("const OUTK=['burner','forfeit','rake'];","const OUTK=['forfeit','rake'];"))
v('prize-sixteen','pins','prize',(P1,"ctx.prize=16*(l+(l>1?0:0));"),(P2,"ctx.prize=16*Math.max(...PF.map(p=>lvOf(p.item,'prize')));"))
v('share-more','pins','messenger',(SH,"const SHR=fell.filter(q=>isT(q.item,'messenger')&&!q.gfall).sort((a,b)=>b.v-a.v)[0],M=(SHR?fell:[]).filter(p=>p!==SHR&&SHR.v>p.v).map(p=>({p,n:SHR.v-p.v,src:SHR}))"),("lim=2+","lim=7+"))
v('runaway-lead','pins','runaway',("return -Math.min(16+16*l,p.v*l);","return -Math.min(16+16*l,Math.max(p.v,...kept.map(q=>q.v))*l);"))
v('runaway-both','pins','runaway',("return -Math.min(16+16*l,p.v*l);","return -Math.min(32+16*l,p.v*(l+1));"),("    if(bkCap&&brokeBy.has(p.item))","    if(brokeBy.has(p.item)&&isT(p.item,'runaway'))pass=Math.max(pass,Math.min(16,brokeBy.get(p.item).v));\n    if(bkCap&&brokeBy.has(p.item))"))
TK="v=Math.max(v,1+(item.tk||0));   // Turkey";S7=("if(r.strike)for(const it of run.rack)if(isT(it,'turkey'))","if(r.strike||fell.length>=7)for(const it of run.rack)if(isT(it,'turkey'))")
v('turkey-later-today','pins','turkey',(TK,"v=Math.max(v,1+Math.min(7,2+(item.tk||0)));   // Turkey"))
v('turkey-later-seven','pins','turkey',S7,(TK,"v=Math.max(v,8);   // Turkey"))
v('prize-today','pins','prize')

v('bolted-two','bosses','bolted',("function knockAt(p,by){if(p.bolt&&BOSS)return BOSS.boltK;","window.LOOSE=new WeakSet();const topBolt=(p,P)=>!!(p.bolt&&BOSS&&BOSS.boltAll&&p.v>1&&p.item&&!LOOSE.has(p.item)&&P.find(q=>q.v===Math.max(...P.map(z=>z.v)))===p);\nfunction knockAt(p,by){if(p.bolt&&BOSS)return p.nail?1e9:BOSS.boltK;"),
 ("    if(vr>0){const sp=Math.abs(b.spin),mb=MB*","    if(vr>0&&!p.down&&p.bolt&&(p.nail=topBolt(p,P))){p.hitB=1;b.vx-=1.3*vr*nx;b.vy-=1.3*vr*ny;b.free=true;b.x=p.x-nx*r;b.y=p.y-ny*r;continue;}\n    if(vr>0){const sp=Math.abs(b.spin),mb=MB*"),
 ("const fell=g.pins.filter(p=>p.down),left=g.pins.filter(p=>!p.down);g.fellMk=(null);","for(const p of g.pins)if(p.hitB&&!p.down){LOOSE.add(p.item);window.NAILS=(window.NAILS||0)+1;}const fell=g.pins.filter(p=>p.down),left=g.pins.filter(p=>!p.down);g.fellMk=(null);"))
v('bolted-two-soft','bosses','bolted',("function knockAt(p,by){if(p.bolt&&BOSS)return BOSS.boltK;","window.LOOSE=new WeakSet();const topBolt=(p,P)=>!!(p.bolt&&BOSS&&BOSS.boltAll&&p.v>1&&p.item&&!LOOSE.has(p.item)&&P.find(q=>q.v===Math.max(...P.map(z=>z.v)))===p);\nfunction knockAt(p,by){if(p.bolt&&BOSS)return BOSS.boltK;"),
 ("    if(vr>0){const sp=Math.abs(b.spin),mb=MB*","    if(vr>0&&!p.down&&p.bolt&&(p.nail=topBolt(p,P))){p.hitB=1;b.vx-=1.3*vr*nx;b.vy-=1.3*vr*ny;b.free=true;b.x=p.x-nx*r;b.y=p.y-ny*r;continue;}\n    if(vr>0){const sp=Math.abs(b.spin),mb=MB*"),
 ("const fell=g.pins.filter(p=>p.down),left=g.pins.filter(p=>!p.down);g.fellMk=(null);","for(const p of g.pins)if(p.hitB&&!p.down){LOOSE.add(p.item);window.NAILS=(window.NAILS||0)+1;}const fell=g.pins.filter(p=>p.down),left=g.pins.filter(p=>!p.down);g.fellMk=(null);"))
v('bolted-glance','bosses','bolted',("function knockAt(p,by){if(p.bolt&&BOSS)return BOSS.boltK;","window.LOOSE=new WeakSet();const topBolt=(p,P)=>!!(p.bolt&&BOSS&&BOSS.boltAll&&p.v>1&&p.item&&!LOOSE.has(p.item)&&P.find(q=>q.v===Math.max(...P.map(z=>z.v)))===p);\nfunction knockAt(p,by){if(p.bolt&&BOSS)return p.nail?1e9:BOSS.boltK;"),
 ("    if(vr>0){const sp=Math.abs(b.spin),mb=MB*","    if(vr>0&&!p.down&&p.bolt&&(p.nail=topBolt(p,P))){p.hitB=1;const jg=(1+REST)*vr/(1/MB+1/MP);b.vx-=jg/MB*nx;b.vy-=jg/MB*ny;b.free=true;b.x=p.x-nx*r;b.y=p.y-ny*r;continue;}\n    if(vr>0){const sp=Math.abs(b.spin),mb=MB*"),
 ("const fell=g.pins.filter(p=>p.down),left=g.pins.filter(p=>!p.down);g.fellMk=(null);","for(const p of g.pins)if(p.hitB&&!p.down){LOOSE.add(p.item);window.NAILS=(window.NAILS||0)+1;}const fell=g.pins.filter(p=>p.down),left=g.pins.filter(p=>!p.down);g.fellMk=(null);"))
v('burner-once','pins','burner',("const OUTK=['burner','forfeit','rake'];","const OUTK=['forfeit','rake'];"),("!(ctx.burnt0&&ctx.burnt0.has(b.item))","!((window.B0||(typeof g!=='undefined'&&g&&g.burnt)||new Set()).has(b.item))"),("const burnt0=new Set(g.burnt||[]),","const burnt0=window.B0=new Set(g.burnt||[]);for(const p of fell)if(isT(p.item,'burner')&&!p.gfall){g.burnt=g.burnt||new Set();g.burnt.add(p.item);}setTimeout(()=>{window.B0=null},0);const "))

json.dump(V,open(O+'/list.json','w'));print(len(V),'variants')
