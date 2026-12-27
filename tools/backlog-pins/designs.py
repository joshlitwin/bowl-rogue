#!/usr/bin/env python3
# Looks for the six backlog pins Josh kept and the Overkill gear, round 1 (27 December): three takes each, drawn in code with the pin class every new pin was drawn with
# (tools/new-pins/ideas.py). Builds labs/backlog-pin-designs/ from designs.html.   python3 tools/backlog-pins/designs.py [SHEET.png]
import sys,os,json,math
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../..');sys.path.insert(0,RT+'/tools/new-pins')
import ideas as I
from PIL import Image,ImageDraw
C=I.C;hx=I.hx;ramp=I.ramp;Pin=I.Pin
WHT=ramp('9aa0b0 c4c8d4 e6e8ee f8f8fa ffffff');SKY=ramp('3a7cb8 5a9fd8 86c2ee aedcfa e0f4ff');LEAF=ramp('174a20 226c2c 34903a 58b44c 9ce07c');CED=ramp('6a3416 8e4c22 b46a34 d08a4c ecb478')
SKIN=ramp('9a5a38 b87048 d89468 ecb48c fcd4b0');NAVY=ramp('0c1434 16224e 22346e 3a529a 6a86d0');RED=ramp('6e1218 9a1a20 d0282a ee4a3a ffa088');GOLD=I.GOLD;CRM=I.CRM;TEAL=ramp('06383e 0c545a 14747a 2c9c9c 78d4cc')
BLU=ramp('0c3a86 1456b4 1f7ae0 48a0fa a8d8ff');GRY=ramp('3a302c 54463e 6e5c50 8c7868 b4a08c');ORG=ramp('9a3208 c84a10 f0701c ff9844 ffd09a');YEL=ramp('9a6200 d08c00 f8b81c ffd444 fff0a0');WAL=ramp('7a4c26 9a6636 bc864c d8a86a f0cc94')
CORAL=ramp('8a2438 b83a4c e85c64 ff8a84 ffc8bc')
c0=lambda p:(p.w-1)/2
# ---- Picket fence: its whole row grows
def pickets(p,x,y,l,top,foot):   # white pickets with pointed tops and two rails, dark leaves between them; None above the points
    if p.big:
        q=(x-1)%4
        if q<3 and y>=top+(q!=1):return hx('b4bccc') if y in(top+8,top+15) else C(WHT,max(l,1))
        if y<top+4:return None
        return C(WHT,l,-1) if y in(top+5,top+6,top+7,top+12,top+13,top+14) else LEAF[0]
    if x%2==1:return C(WHT,max(l,2)) if y>=top else None
    return None if y<=top else C(WHT,2) if y in(top+2,top+5) else LEAF[0]
def fence_garden(p):   # blue sky, a white fence across the belly, grass at its foot
    def f(x,y,l,u,v):
        if y>=(37 if p.big else 15):return C(LEAF,l)
        return pickets(p,x,y,l,20 if p.big else 8,0) or C(SKY,l)
    return p.fill(f)
def fence_hedge(p):   # a clipped hedge with roses, a low white fence at its foot
    def f(x,y,l,u,v):
        n=(x*7+y*13+(x*y)%5)%7
        if p.big and y>=29:
            q=x%3
            if y<31 and q!=1:return C(LEAF,l,-1)
            if q!=2 or y in(33,34):return C(WHT,l)
            return LEAF[0]
        if not p.big and y>=13:return C(WHT,max(2,l)) if x%2==1 or y==15 else LEAF[1]
        return C(LEAF,l,1 if n==0 else -1 if n==3 else 0)
    p.fill(f)
    r=dict(r='e8303a',d='9a1620',w='ffb0b0')
    if p.big:return p.rows(6,3,['.wr','rrd'],**r).rows(9,10,['wr','rd'],**r).rows(4,19,['wr.','rrd'],**r).rows(11,22,['wr.','rrd','.d.'],**r).rows(5,25,['wr','rd'],**r)
    return p.rows(4,2,['r'],**r).rows(2,8,['r'],**r).rows(5,10,['rr'],**r).rows(3,11,['r'],**r)
def fence_sun(p):   # a sunflower looking over the fence: the bloom is the head, its stem the neck
    def f(x,y,l,u,v):
        if y>=(37 if p.big else 15):return C(LEAF,l)
        q=pickets(p,x,y,l,22 if p.big else 9,0)
        if q:return q
        if p.big:
            if y<10:
                d=math.hypot(x-8.5,(y-4.5)*.95)
                return C(ramp('2e160a 44220e 5e3216 7a4824 9a6638'),l) if d<2.7 else YEL[1] if (x+y)%3==0 else C(YEL,l,1)
            return C(LEAF,l,1) if 7<=x<=10 or 13<y<18 and x>8 else C(SKY,l)
        if y<4:return hx('5e3216') if (x,y)==(4,2) else C(YEL,3)
        return C(LEAF,3) if x==4 else C(SKY,l)
    p.fill(f)
    return p.rows(3,18,['..LL........','.LLLL..LLL..','..LL..LLLLL.'],L='34903a') if p.big else p.rows(5,7,['L'],L='34903a')
# ---- Captain: plain pins follow it
def cap_sea(p):   # a ship's captain: white cap, white beard, navy coat, two rows of gold buttons
    def f(x,y,l,u,v):
        if p.big:
            if y<5:return C(WHT,l)
            if y<7:return C(GOLD,l)
            if y<8:return hx('14131a')
            if y<12:return C(SKIN,l)
            if y<20 and abs(x-c0(p))<=4.6-(max(0,y-15)*.8):return C(WHT,l)
            return C(NAVY,l)
        if y<2:return C(WHT,l)
        if y==2:return hx('f8cc4c')
        if y==3:return hx('14131a')
        if y==4:return C(SKIN,3)
        if y<8 and abs(x-4)<=(1 if y<7 else 0):return C(WHT,3)
        return C(NAVY,l)
    p.fill(f)
    if p.big:return p.rows(6,9,['k....k'],k='1c1a24').rows(8,10,['nn'],n='c07850').rows(8,14,['dd'],d='a0a4b4').rows(8,2,['gg','gg'],g='e0a42a').rows(4,23,['gg......gg','gg......gg','..........','..........','gg......gg','gg......gg','..........','..........','gg......gg','gg......gg'],g='f8cc4c')
    return p.rows(2,9,['g...g','.....','g...g','.....','g...g'],g='f8cc4c')
def cap_arm(p):   # one of the plain pins, wearing the captain's armband
    def f(x,y,l,u,v):
        if (24<=y<=32) if p.big else (9<=y<=13):return C(YEL,l,-1) if y in((24,32) if p.big else ()) else C(YEL,l)
        if (y in(11,12,15,16)) if p.big else y==5:return C(RED,l)
        return C(CRM,l,1)
    p.fill(f)
    if p.big:return p.rows(6,25,['.kkkk.','kkkkkk','kk..kk','kk....','kk..kk','kkkkkk','.kkkk.'],k='16224e')
    return p.rows(3,9,['kkk','k..','k..','k..','kkk'],k='16224e')
def cap_jersey(p):   # a hockey sweater with the C on its chest
    def f(x,y,l,u,v):
        if v<.27:return C(SKIN,l) if v>.12 else C(TEAL,l)
        if v<.36:return C(WHT,l)
        if p.big and y in(33,34,37,38) or not p.big and y==14:return C(WHT,l)
        if p.big and y in(35,36) or not p.big and y==15:return C(ORG,l)
        return C(TEAL,l)
    p.fill(f)
    if p.big:return p.rows(6,6,['k....k'],k='1c1a24').rows(6,20,['.wwww.','wwwwww','ww..ww','ww....','ww....','ww..ww','wwwwww','.wwww.'],w='ffffff')
    return p.rows(3,8,['www','w..','w..','www'],w='ffffff')
# ---- Leadoff: the first pin the ball touches
def lead_batter(p):   # first at bat: red helmet, pinstripes, a belt
    def f(x,y,l,u,v):
        if p.big:
            if y<7:return C(RED,l)
            if y==7:return RED[0]
            if y<14:return C(SKIN,l)
            if y<17:return C(RED,l)
            if y in(31,32):return hx('1c1a24')
            return C(ramp('2a3c78 34488c 3c54a0 4a64b8 6a86d0'),l) if x%4==2 else C(WHT,l)
        if y<3:return C(RED,l)
        if y==3:return C(SKIN,3)
        if y in(4,5):return C(SKIN,2) if y==4 else C(RED,2)
        if y==13:return hx('1c1a24')
        return hx('4a64b8') if x%2==0 and y>6 else C(WHT,max(l,2))
    p.fill(f)
    if p.big:return p.rows(5,3,['w'],w='ffa088').rows(6,10,['k....k'],k='1c1a24').rows(8,31,['gg','gg'],g='f8cc4c')
    return p.rows(4,13,['g'],g='f8cc4c')
def lead_bib(p):   # the front runner: a white race bib with a big red 1, pinned at the corners
    def f(x,y,l,u,v):
        if v<.12:return C(YEL,l)
        if v<.20:return C(SKIN,l)
        return C(ramp('3a0f5e 5a1c8a 7a2cb8 a050e0 d4a0ff'),l)
    p.fill(f)
    if p.big:return p.rows(3,20,['wwwwwwwwwwww']+['wwwwwwwwwwww']*13+['hhhhhhhhhhhh'],w='ffffff',h='c4c8d4').rows(4,21,['k........k'],k='6e7488').rows(4,33,['k........k'],k='6e7488').rows(6,22,['...rr.','..rrr.','.rrrr.','...rr.','...rr.','...rr.','...rr.','...rr.','...rr.','.rrrrr','.rrrrr'],r='e0202a')
    return p.rows(2,8,['wwwww','wwrww','wrrww','wwrww','wwrww','wwrww','wrrrw'],w='ffffff',r='e0202a')
def lead_finger(p):   # a foam finger: the neck is the finger, the fist below it
    def f(x,y,l,u,v):
        return C(BLU,l)
    p.fill(f)
    if p.big:return p.rows(1,22,['...............d','...............d'],d='0c3a86').rows(11,19,['dd..','..dd','...dd'],d='0c3a86').rows(1,24,['........dddddddd'],d='0c3a86').rows(9,27,['dddddddd'],d='0c3a86').rows(9,30,['dddddddd'],d='0c3a86').rows(2,24,['...yy.','..yyy.','.yyyy.','...yy.','...yy.','...yy.','...yy.','.yyyyy','.yyyyy'],y='ffe04c').rows(2,36,['wwwwwwwwwwwwww','wwwwwwwwwwwwww'],w='f8f8fa')
    return p.rows(5,9,['ddd','...','ddd','...','ddd'],d='0c3a86').rows(2,9,['.y','yy','.y','.y','.y'],y='ffe04c').rows(2,15,['wwwww'],w='f8f8fa')
# ---- Early bird: quick wins make it start higher
def bird_robin(p):   # a robin: brown cap and wings, orange face and breast, pale belly
    B=ramp('2c1c14 3e2a1e 58402e 765a42 a08464')
    def f(x,y,l,u,v):
        a=abs(u)
        if p.big:
            if y<4 or y<16 and a>.5:return C(B,l)
            if y>=16 and a>.68 and y<35:return C(B,l) if (y+(x>8))%4 else B[0]
            if y<30-(a>.4)*2:return C(ORG,l)
            return C(WHT,l)
        if y<1 or y<2 and a>.4 or y>=7 and a>.8 and y<14:return C(B,l)
        return C(ORG,l) if y<12 else C(WHT,max(l,2))
    p.fill(f)
    if p.big:return p.rows(5,5,['wk....kw','kk....kk'],w='ffffff',k='14100e').rows(7,7,['yyyy','.yo.','.oo.'],y='ffe04c',o='c07800').rows(6,39,['oo..oo'],o='c07800')
    return p.rows(3,2,['kyk'],k='14100e',y='ffe04c').rows(4,3,['y'],y='ffe04c')
def bird_rooster(p):   # a rooster: red comb and wattle, a gold neck, dark green tail feathers
    def f(x,y,l,u,v):
        if v<.10:return C(RED,l,1)
        if v<.24:return C(WHT,l)
        if v<.50:return C(YEL,l,-1 if (x+y//2)%3==0 else 0)
        if abs(u)>.55:return C(ramp('06281e 0e4030 165c44 24805e 5cb890'),l)
        return C(ramp('6a2410 8e3416 b44a1e d86a30 f0a060'),l,-1 if (x*2+y)%5==0 else 0)
    p.fill(f)
    if p.big:return p.rows(5,4,['.r.rr.r.'],r='d0282a').rows(5,6,['wk....kw'],w='ffffff',k='14100e').rows(7,7,['yyyy','.yy.'],y='f8b81c').rows(8,9,['rr','rr','rr'],r='d0282a').rows(6,39,['oo..oo'],o='f8b81c')
    return p.rows(3,2,['k.k'],k='14100e').rows(4,3,['y','r'],y='f8b81c',r='d0282a')
def bird_dawn(p):   # first light: night at the top, the sun coming up over the hill
    B=[ramp('101a48 18245c 222f74 303f8e 5a6cc0'),ramp('4a2468 62307e 7e3e92 9c54a4 c888cc'),ramp('9a3458 b84660 d85e64 f07c70 ffb4a0'),ramp('c85a20 e07424 f49434 ffb450 ffdc98')]
    def f(x,y,l,u,v):
        if v>.80:return C(ramp('0c2418 143420 1c462a 2a5c38 4a8456'),l)
        cx,cy,r=(8.5,33.5,6.4) if p.big else (4,14,2.7)
        if math.hypot(x-cx,y-cy)<=r:return hx('fff6c0') if math.hypot(x-cx,y-cy)<=r*.62 else hx('ffdc50')
        return C(B[0 if v<.24 else 1 if v<.40 else 2 if v<.54 else 3],l)
    p.fill(f)
    return p.rows(7,3,['w...','...w','....','w...'],w='ffffff').rows(5,22,['kk..kk','..kk..'],k='4a1a3a') if p.big else p.rows(3,2,['w'],w='ffffff')
# ---- Banner: every boss beaten hangs another
def ban_wall(p):   # a champions' banner on a pale wood wall: crimson, gold rod, gold fringe
    def f(x,y,l,u,v):
        return C(WAL,l,-1 if (y%6==0 if p.big else False) else 0)
    p.fill(f)
    if p.big:
        p.rows(3,18,['gGGGGGGGGGGg'],g='f8cc4c',G='e0a42a');E='grrrrrrrrg'
        return p.rows(4,19,[E]*12+['gGrrrrrrGg','.gGrrrrGg.','..gGrrGg..','...gGGg...','....gg....'],g='f8cc4c',G='b0741a',r='d0282a').rows(6,22,['..yy..','..yy..','yyyyyy','.yyyy.','.yyyy.','yy..yy'],y='ffe88c')
    return p.rows(2,7,['ggggg','rrrrr','rryrr','ryyyr','rryrr','rrrrr','.rrr.','..r..'],g='f8cc4c',r='d8303a',y='ffe04c')
def ban_bunting(p):   # strings of flags, one row after another
    def f(x,y,l,u,v):return C(CRM,l,1)
    p.fill(f);K=dict(r='e0303a',b='2a6ad8',y='f8b81c',g='2c9c4c',k='4a3428')
    if p.big:return p.rows(5,4,['kkkkkkkk','rr.bb.yy','.r..b..y'],**K).rows(1,17,['kkkkkkkkkkkkkkkk','.gg.rrr.bbb.yy..','.gg..r...b..yy..','..g.........y...'],**K).rows(1,24,['kkkkkkkkkkkkkkkk','bbb.yyy.ggg.rrr.','bbb.yyy.ggg.rrr.','.b...y...g...r..'],**K).rows(1,31,['kkkkkkkkkkkkkkkk','.rrr.bbb.yyy.ggg','.rrr.bbb.yyy.ggg','..r...b...y...g.'],**K)
    return p.rows(3,2,['rby'],**K).rows(1,8,['kkkkkkk','rrbbyyg','r.b.y..'],**K).rows(1,12,['kkkkkkk','bbyyggr','b.y.g..'],**K)
def ban_shield(p):   # a knight's colours: quartered red and gold, a gold crown band
    def f(x,y,l,u,v):
        if v<.22:return C(GOLD,l)
        if v<.27:return RED[0]
        top=v<.60;left=x<c0(p) if p.big else x<=3
        if not p.big and x==4 and v>.34 or p.big and x in(8,9) and v>.36 or (24<=y<=25 if p.big else y==10):return hx('fff6d8')
        return C(RED,l) if top==left else C(ramp('0c1c5c 142a80 2040a8 3c62d0 7c9cf0'),l)
    return p.fill(f)
# ---- Last call: the last ball falls short, the whole lane scores
def call_bell(p):   # a brass hand bell: a turned wooden handle, the bell, its dark mouth and the clapper
    def f(x,y,l,u,v):
        if v<.37:return C(CED,l,1 if (y in(3,4,10,11) if p.big else y in(2,)) else 0)
        if v<.42:return GOLD[0]
        if v>.86:return hx('2a1608')
        if (y in(33,34) if p.big else y==14):return C(GOLD,l,-2)
        return C(GOLD,l)
    p.fill(f)
    return p.rows(7,37,['oooo','oooo','.oo.'],o='e0a42a') if p.big else p.rows(4,16,['o'],o='e0a42a')
def call_booth(p):   # a red telephone box: the lit sign, a grid of windows, a gold handle
    def f(x,y,l,u,v):return C(RED,l)
    p.fill(f);W=dict(w='fff2c0',h='ffdc88',k='6e1218')
    if p.big:
        p.rows(6,10,['wwwwww','wkkkkw','wwwwww'],**W)
        for y in(19,24,29):p.rows(4,y,['www.ww.www','whh.hh.hhw','hhh.hh.hhh','hhh.hh.hhh'],**W)
        return p.rows(2,34,['kkkkkkkkkkkkkk'],**W).rows(13,33,['g'],g='ffe04c')
    return p.rows(3,5,['.w.'],**W).rows(3,2,['www'],**W).rows(2,7,['ww.ww','hh.hh','.....','ww.ww','hh.hh','.....','hh.hh'],**W)
def call_horn(p):   # a cheer megaphone, mouthpiece up: white cone, coral bands, the dark mouth at the bottom
    def f(x,y,l,u,v):
        if v<.10:return hx('3a3440') if v<.05 else C(ramp('2a2630 3a3440 524a5a 6e6678 9c94a8'),l)
        if v>.90:return hx('2a1c28')
        if v>.82 or .30<v<.42 or .55<v<.70:return C(CORAL,l)
        return C(WHT,l)
    return p.fill(f)
# ---- Overkill, 26 by 26, as the shop counter draws gear
def gear():return Image.new('RGBA',(26,26),(0,0,0,0))
K='#1c0e08'
def coin(d,x,y):d.ellipse((x,y,x+8,y+8),fill=K);d.ellipse((x+1,y+1,x+7,y+7),fill='#e8a020');d.ellipse((x+1,y+1,x+6,y+6),fill='#ffd866');d.rectangle((x+3,y+3,x+4,y+5),fill='#a86a10')
def ov_target():   # the ball has gone clean through the target's corner and is still going
    g=gear();d=ImageDraw.Draw(g)
    for r,c in((11,K),(10,'#d8302a'),(7,'#f4ead8'),(4,'#d8302a'),(1,'#f4ead8')):d.ellipse((11-r,14-r,11+r,14+r),fill=c)
    d.polygon([(12,13),(12,1),(25,1),(25,15),(18,14),(19,11),(15,11),(16,8),(13,9)],fill=(0,0,0,0));d.line([(12,3),(13,9),(16,8),(15,11),(19,11),(18,14),(22,14)],fill=K)
    d.line((13,13,16,10),fill='#ffd866');d.ellipse((15,1,24,10),fill=K);d.ellipse((16,2,23,9),fill='#2a5ac8');d.ellipse((17,3,20,6),fill='#7aa4f4');d.point([(20,5),(21,7),(19,7)],fill=K)
    coin(d,17,17);return g
def ov_gauge():   # the game's own score bar, burst open past its notch
    g=gear();d=ImageDraw.Draw(g);d.rectangle((0,11,19,20),fill=K);d.rectangle((1,12,18,19),fill='#5a3420')
    for x in range(2,18,3):d.rectangle((x,13,x+1,18),fill='#f0843a' if x<11 else '#ffd866')
    d.rectangle((11,8,12,22),fill=K);d.rectangle((11,9,11,21),fill='#fff6e0');d.polygon([(17,10),(25,7),(21,13),(25,15),(21,17),(25,23),(17,21)],fill=K);d.polygon([(17,12),(23,9),(19,14),(23,15),(19,17),(23,21),(17,19)],fill='#fff0a0')
    coin(d,14,0);coin(d,3,1);q=gear();q.paste(g,(0,2));return q
def ov_dial():   # a pressure dial with its needle past the red, glass cracked, steam coming off
    g=gear();d=ImageDraw.Draw(g);d.ellipse((1,4,20,23),fill=K);d.ellipse((2,5,19,22),fill='#e0a42a');d.ellipse((4,7,17,20),fill=K);d.ellipse((5,8,16,19),fill='#f8f0dc')
    d.arc((5,8,16,19),180,290,fill='#3aa04c',width=2);d.arc((5,8,16,19),290,30,fill='#d8302a',width=2);d.line((10,14,15,16),fill=K,width=2);d.rectangle((9,13,11,15),fill=K)
    d.line([(6,17),(8,16),(8,18)],fill='#9a8a78')
    for x,y in((17,2),(21,4),(22,9)):d.ellipse((x-1,y-1,x+2,y+2),fill='#e8ecf4')
    coin(d,16,17);return g
SET=[('picket','Picket fence','While two or more other pins stand in its row, the whole row grows one extra time.',[('White garden fence',fence_garden),('Hedge and roses',fence_hedge),('Sunflower at the fence',fence_sun)]),
 ('captain','Captain','While it stands, your plain pins grow faster.',[('Ship’s captain',cap_sea),('Captain’s armband',cap_arm),('Hockey sweater',cap_jersey)]),
 ('leadoff','Leadoff','While it stands, the first pin your ball touches scores three times.',[('First at bat',lead_batter),('Race bib',lead_bib),('Foam finger',lead_finger)]),
 ('early','Early bird','Each quick win makes it start, and come back, worth more.',[('Robin',bird_robin),('Rooster',bird_rooster),('Sunrise',bird_dawn)]),
 ('banner','Banner','Each boss you’ve beaten makes it start, and come back, worth more.',[('Champions’ banner',ban_wall),('Strings of flags',ban_bunting),('Knight’s colours',ban_shield)]),
 ('lastcall','Last call','If your last ball falls short, every standing pin scores three times. Then it turns plain.',[('Brass hand bell',call_bell),('Telephone box',call_booth),('Megaphone',call_horn)]),
 ('overkill','Overkill, gear','Every 10 points past the target pays $1, up to $3.',[('Target blown through',ov_target),('Score bar bursting',ov_gauge),('Dial past the red',ov_dial)])]
BEST={'Sunflower at the fence','Ship’s captain','First at bat','Robin','Champions’ banner','Telephone box','Score bar bursting'}
def both(f):return (f(),)*2 if f.__name__.startswith('ov_') else (f(Pin(1)).im,f(Pin(0)).im)
if __name__=='__main__':
    sh=Image.new('RGB',(3*150*2+20,4*260),'#b98042');d=ImageDraw.Draw(sh);D=[]
    for n,(k,nm,r,L) in enumerate(SET):
        o=[]
        for j,(t,f) in enumerate(L):
            a,b=both(f);g=f.__name__.startswith('ov_');x=(n%2)*460+j*150;y=n//2*260
            if not g:print(f'{t:24}',' '.join(f'{q} {z:.0f}' for z,q in I.near(b)))
            z=a.resize((a.width*(5 if g else 5),a.height*5),0);sh.paste(z,(x+4,y+20),z)
            if not g:
                z=b.resize((36,72),0);sh.paste(z,(x+100,y+20),z)
                for i,c in enumerate(('#6b4a5e','#3f3868')):d.rectangle((x+98+i*24,y+110,x+121+i*24,y+154),fill=c);z=b.resize((18,36),0);sh.paste(z,(x+101+i*24,y+114),z)
            d.text((x+4,y+4),t.replace('’',"'"),fill='#000');o.append(dict(n=t,b=t in BEST,s=I.url(a),w=a.width,h=a.height,l=I.url(b),g=g))
        D.append(dict(k=k,n=nm,r=r,o=o))
    if len(sys.argv)>1:sh.save(sys.argv[1])
    os.makedirs(RT+'/labs/backlog-pin-designs',exist_ok=True)
    open(RT+'/labs/backlog-pin-designs/index.html','w').write(open(H+'/designs.html').read().replace('__DATA__',json.dumps(D,ensure_ascii=False)))
