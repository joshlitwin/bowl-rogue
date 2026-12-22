# Puts Josh's picks (22 December) into the game: Edge four tubes, Rake waves, Quick growth bright lime, Kickback spring neck.
# Rewrites those four in assets/pixellab/pin-facelift/ship.json and in the game's PINART line, nothing else. usage: python3 ship.py, then node tools/version-stamp.js
import json,re,types,sys,os
import polish as P
from PIL import Image
G=P.S.ROOT if hasattr(P.S,'ROOT') else os.path.abspath(P.H+'/../..')
PICK={'edge':'00','rake':'05','quick':'09','kick':'15'}
# the drawings' own colours, read from the PixelLab files: the crops in polish/raw came through a screenshot, so each pixel is put back to its true colour
PAL={'00':'240d03 341a0a 3a1b03 feea07 edc12f fefebd fffea7 e9b409 2c1206 e0ac0f 2a160e 492607 061c5a 0d1c40 031b62 05216d 2657c4 183f9e 1546b4 376ede 031146 b3d3fc 0d1e50 7daafe 6e9ff9 171428 523d21 35261d f2d21e d9a417 383c42 2c2c2c 1d3b87 24386f bddbfe a7ccff fef85f',
'05':'240d03 2a160e 4c3418 f5e9c2 e2cda4 422f15 341a0a 2c1a0b 362113 38150b fdf4d3 6f5b3f 645337 b8a683 d9c59e fdf1c5 d2bc95 fae7b3 907d5f 5b4c35 ebdcb5 9c8b6c cbb38b 1b0501',
'09':'241e03 2c1b03 240d03 bbf323 8cc609 f6ffb5 f2ffa4 8ebe15 2a160e 2c1a0b 9dca26 9ed419 332302 023c05 1c2b02 1e2302 0b3310 52932b 338128 0b3b13 023502 094c09 064408 76b137 216e1c 2f2c01 e9ff7a 362113 caf276 1c1302 2b2402 ecff8e 3a8c28 579b2b 5ba52b 34220b 241b0b',
'15':'360c05 38150b 2c1206 540f05 e75c0e e76912 f4680d d44704 441304 fee2c3 f9d59d fd6601 240d03 0b0201 020102 2c2c2c a3a3a4 97a2aa 120605 a3adb4 ffffff dadfe2 f3f5f9 e9eef0 b6bdc2 544e4d 230301 c8cbd0 65625d 778188 828a92 f5e9c2 3b1502 c85216'}
rgb=lambda h:tuple(int(h[i:i+2],16) for i in(0,2,4))
CH='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
def pack(im):
    pal=[''];d=[]
    for r,g,b,a in im.convert('RGBA').getdata():
        if a<40:d.append('0');continue
        c='%02x%02x%02x'%(r,g,b)
        if c not in pal:pal.append(c)
        d.append(CH[pal.index(c)])
    return{'w':im.width,'h':im.height,'p':pal[1:],'d':''.join(d)}
def grooves(im):   # Rake on the lane: shrunk, the waves were cream speckle and it passed for a Plain pin; three bold grooves instead
    px=im.load();ins=lambda x,y:0<=x<9 and 0<=y<18 and px[x,y][3]>0;edge=lambda x,y:not all(ins(x+a,y+b) for a,b in((1,0),(-1,0),(0,1),(0,-1)))
    E={(x,y) for y in range(18) for x in range(9) if ins(x,y) and edge(x,y)}
    for y in range(6,17):
        xs=[x for x in range(9) if ins(x,y) and (x,y) not in E]
        for x in xs:
            g=any(y==c+(0 if x<3 else 1 if x<6 else 2) for c in(6,9,12,15))
            px[x,y]=(110,74,40,255) if g else (217,197,158,255) if x==xs[-1] and len(xs)>2 else (253,241,204,255)
    return im
if __name__=='__main__':
    sp=G+'/assets/pixellab/pin-facelift/ship.json';ship=json.load(open(sp));gp=G+'/labs/first-run-guide/index.html';s=open(gp).read()
    m=re.search(r'window\.PINART=(\{.*?\});?\s*(?=</script>|\n)',s);game=json.loads(m.group(1));assert set(game)==set(ship)
    for k,n in PICK.items():
        f=f'{G}/assets/pixellab/pin-facelift/polish/raw/{n}.png';im=Image.open(f).convert('RGBA');px=im.load();ps=[rgb(h) for h in PAL[n].split()];off=0
        for y in range(48):
            for x in range(48):
                if px[x,y][3]:
                    c=min(ps,key=lambda q:sum((a-b)**2 for a,b in zip(q,px[x,y])));off=max(off,max(abs(a-b) for a,b in zip(c,px[x,y])));px[x,y]=c+(255,)
        if n=='00':   # the widest tubes touched the crop's right edge and lost their outline column
            for y in range(48):
                if px[33,y][3] and sum(px[33,y][:3])>150 and not px[34,y][3]:px[34,y]=(42,22,14,255)
        im.save(f);e=P.R.make(n,'ship-'+k);o=f'{P.S.OUT}/r2/ship-{k}-';l9=Image.open(o+'l9.png').convert('RGBA');l9=grooves(l9) if k=='rake' else l9;l9.save(o+'l9.png');ship[k]=game[k]={'shop':pack(Image.open(o+'shop.png')),'l9':pack(l9),'bhw':e['bhw']}
        print(k,'colours were off by at most',off,'shop',ship[k]['shop']['w'],'x',ship[k]['shop']['h'],'bhw',e['bhw'])
    json.dump(ship,open(sp,'w'),separators=(',',':'));s=s[:m.start(1)]+json.dumps(game,separators=(',',':'),ensure_ascii=False)+s[m.end(1):];open(gp,'w').write(s)
