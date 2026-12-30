#!/usr/bin/env python3
"""Three rules for the Polar Bears in Cold lane's place (Josh, 29 December), put over a copy of the game: snap, freeze and slide. BEAR picks one.
patch(s) returns the page with them; the lab (build.py) and the bot (bot.sh) both use it. The game itself isn't touched."""
import sys
NAMES=dict(snap='Cold snap',freeze='Deep freeze',slide='Black ice')
def patch(s):
    def r(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:100]);s=s.replace(a,b)
    r("  cold:{name:'Cold lane',cold:true,kills:'growth'},","  cold:{get name(){return BEARN[BEAR];},get bear(){return BEAR;},get cold(){return BEAR==='old';},kills:'growth'},")
    r("var CLIMBX=1.25;","""var BEAR=new URLSearchParams(location.search).get('bear')||'snap';const BEARN={old:'Cold lane',snap:'Cold snap',freeze:'Deep freeze',slide:'Black ice'};
// Deep freeze: the two standing pins worth most (2 or more; of a tie, the one nearest the red line)
const bearTop=L=>new Set(L.filter(p=>p.v>1).sort((a,b)=>b.v-a.v||b.k-a.k||a.c-b.c).slice(0,2).map(p=>p.item));
var CLIMBX=1.25;""")
    r("  const pulled=new Set();for(const f of fell){const n=pc(f,'pull')","  const BR=BOSS&&BOSS.bear,BT=(ballNo%3===0||ctx.burn&&(ballNo+1)%3===0),FZ=BR==='freeze'?bearTop(left.concat(fell)):null,ICE=p=>BR==='snap'&&BT||!!FZ&&FZ.has(p.item);\n  const pulled=new Set();for(const f of fell){const n=pc(f,'pull')")
    r("+(pushed.has(p)&&base>0&&sl<3?1:0);let k=p.k+st;","+(pushed.has(p)&&base>0&&sl<3?1:0);let k=p.k+(ICE(p)?0:st+(BR==='slide'&&BT&&st>0?1:0));")
    r("kept.push(mkPin(p.c,k,noGrow||isT(p.item,'anchor')","kept.push(mkPin(p.c,k,noGrow||ICE(p)||isT(p.item,'anchor')")
    r("const q=mkPin(p.c,put,noGrow?p.v:gv(","const q=mkPin(p.c,put,noGrow||ICE(p)?p.v:gv(")
    r("  cold:{rule:gi=>'No pin grows faster than ×'+coldOf(gi)+'.',hard:'fast growers'},","""  cold:{rule:gi=>({old:'No pin grows faster than ×'+coldOf(gi)+'.',snap:'After frames 3, 6 and 9 the whole rack freezes. No pin grows or advances.',freeze:'Your two most valuable standing pins are frozen. They don’t grow or advance until another pin is worth more.',slide:'After frames 3, 6 and 9 the lane ices over and pins slide one row further than usual.'})[BEAR],get hard(){return{old:'fast growers',snap:'plans that need every frame',freeze:'one or two big pins',slide:'letting pins wait near the line'}[BEAR];}},""")
    # the card's picture
    r("    else if(k==='flat'||k==='cold'){","""    else if(k==='cold'&&BEAR!=='old'){
      const F=BEAR==='freeze',adv=ease(seg(.9,1.4))*(BEAR==='slide'?18:9),ice=t>.5&&t<2.6;
      if(!F&&ice)for(let y=5;y<LY;y+=2)for(let x=C-D+((y>>1)&3);x<C+D;x+=5)R(x,y,1,1,'#bfe6ff');
      if(BEAR==='slide')line(LY,'#d83a2a');
      for(const [c,r] of [[-3,0],[-1,0],[1,0],[3,0],[-2,1],[0,1],[2,1]]){const z=F?(c===0||c===-2)&&r===1:BEAR==='snap',x=CX(c),y=RY(r)+(z?0:adv);pinAt(x,y,1,z&&ice?'#6ab8f0':null,z&&ice?'#e8f8ff':null);if(z&&F){R(x-5,y-13,1,14,'#bfe6ff');R(x+5,y-13,1,14,'#bfe6ff');R(x-5,y-14,11,1,'#ffffff');R(x-5,y+1,11,1,'#8ccaf4');}}
      if(!F)for(let i=0;i<9;i++){const hot=i%3===2;R(C-23+i*5,H-7,4,5,'#2a160e');R(C-22+i*5,H-6,2,3,hot?'#8ccaf4':'#c9a878');}}
    else if(k==='flat'||k==='cold'){""")
    # the lane: frost on the frame it happens after, a block of ice round each frozen pin
    r("  if(!GS){drawClosed(o,cm);drawRival(o,cm);}","  if(!GS){drawClosed(o,cm);drawRival(o,cm);bearFrost(o,cm);}")
    r("  if(p.bolt&&!p.down)drawBolt(o,cm,p);","  if(p.bolt&&!p.down)drawBolt(o,cm,p);bearIce(o,cm,p);")
    r("function drawRivalBall(o,cm){","""function bearFrost(o,cm){if(!BOSS||BEAR==='freeze'||BEAR==='old'||g.mode==='over'||(g.mode==='step'?g.frame:g.frame+1)%3)return;
  c.globalAlpha=.75;for(let y=G.BACK+6;y<=LINEY();y+=4){const a=cm.proj(G.L,y),b=cm.proj(G.R,y),Y=Math.round(a.Y),A=Math.round(a.X),B=Math.round(b.X),w=B-A;for(let X=A;X<=B;X++){const e=Math.min(X-A,B-X)/w,h=(X*7+Y*13)%17;if(h<(e<.12?9:e<.25?4:1))px(c,X,Y,1,1,h&1?'#ffffff':'#a8dcff');}}c.globalAlpha=1;}
function bearIce(o,cm,p){if(!BOSS||BEAR!=='freeze'||!BOSS.bear||g.mode==='over'||p.down||p.gone||!g.pins||!bearTop(g.pins.filter(q=>!q.down&&!q.gone)).has(p.item))return;const q=cm.proj(p.x,p.y),X=Math.round(q.X),Y=Math.round(q.Y),L=cm.id==='lane',h=L?20:9,w=L?6:8,b=L?3:9;
  c.globalAlpha=.55;px(c,X-w,Y-h,w*2+1,h+b,'#6ab8f0');c.globalAlpha=1;px(c,X-w,Y-h-1,w*2+1,1,'#ffffff');px(c,X-w-1,Y-h,1,h+b,'#e8f8ff');px(c,X+w+1,Y-h,1,h+b,'#3f86c0');px(c,X-w,Y+b,w*2+1,1,'#3f86c0');}
function drawRivalBall(o,cm){""")
    return s
if __name__=='__main__':
    import os;R=os.path.dirname(os.path.abspath(__file__))+'/../..'
    open(sys.argv[1],'w',encoding='utf8').write(patch(open(R+'/labs/first-run-guide/index.html',encoding='utf8').read()))
