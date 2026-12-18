#!/usr/bin/env python3
"""Trailer v2: the comfort checks on the three videos, as reported to Josh (run after edit.py video).

usage: RAW=/tmp/trailer-v2 python3 marketing/trailer/v2/checks.py [work dir, default /tmp/v2-comfort]
1. tools/trailer/motion.py and flash.py (the comfort reviewer's, unedited; they read <work>/out/ and take the takes as pins, fun, loop, so the
   long cut runs as 'pins', the short as 'fun'; motion.py finds the videos relative to v1/video/).
2. From motion.py's flow: whole-frame motion per shot (% of frame height a second) and the share of the frame moving under each card.
3. Saturated-red flashes (flash.py measures luminance only): WCAG's red test, R/(R+G+B) >= 0.8 and (R-G-B)*320 > 20, on the same 8x6 grid.
"""
import os, sys, json, shutil, subprocess
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
WORK = sys.argv[1] if len(sys.argv) > 1 else '/tmp/v2-comfort'
os.makedirs(os.path.join(WORK, 'out'), exist_ok=True)
for t in ('motion.py', 'flash.py'): shutil.copy(os.path.join(REPO, 'tools', 'trailer', t), WORK)
TAKES = (('long', 'pins', 'same-long-9x16.mp4'), ('short', 'fun', 'same-short-9x16.mp4'), ('loop', 'loop', 'same-loop-9x16.mp4'))
for take, name, f in TAKES: subprocess.run([sys.executable, 'motion.py', name, '../../v2/video/' + f], cwd=WORK, check=True)
subprocess.run([sys.executable, 'flash.py'], cwd=WORK, check=True)
sys.path.insert(0, HERE)
import edit
os.chdir(WORK)
FPS = 60; B = 60 / 92
for take,name in (('long','pins'),('short','fun'),('loop','loop')):
    m=json.load(open('out/%s-motion.json'%name));res=m['res']
    shots,total=edit.resolve(take);cutf=set(sh['f0'] for sh in shots)
    gt=np.array([r['gtrans'] for r in res]);gs=np.array([r['gscale'] for r in res]);fr=np.array([r['frac'] for r in res])
    idx=np.array([r['i'] for r in res])
    keep=np.array([not any(abs(i-c)<=1 for c in cutf) for i in idx])
    pct=gt*FPS/240*100   # whole-frame translation, % of frame height a second
    # per shot: median and 95th percentile of the whole-frame fit
    worst=[]
    for sh in shots:
        sel=keep&(idx>sh['f0']+1)&(idx<sh['f0']+sh['n']-1)
        if sel.any(): worst.append((sh['id'],float(np.median(pct[sel])),float(np.percentile(pct[sel],95)),float(np.max(np.abs(gs[sel]-1))*100)))
    print('==',take,'(%d frames)'%len(res))
    print(' whole-frame motion, % of frame height a second, per shot (median / 95th pct) and largest whole-frame scale fit (%):')
    print('  ',' | '.join('%s %.2f/%.2f sc%.2f'%w for w in worst))
    # under cards: share of the frame moving
    cards=[]
    for sh in shots:
        if sh['k']=='card': cards.append((sh['id'],sh['f0']+2,sh['f0']+sh['n']-2))
        if sh.get('card'): f,b0,b1=sh['card'];cards.append((sh['id']+' card',sh['f0']+int(b0*B*FPS)+2,sh['f0']+int(b1*B*FPS)-2))
        if sh.get('last'):   # the game's Last frame card: 2.2 s from the shot's first frame; the boss-beaten stamp once it has landed
            cards.append((sh['id']+' Last frame card',sh['f0']+2,sh['f0']+156))
            mm=edit.meta(sh['src']);bd0=next(i for i,f in enumerate(mm['frames']) if f.get('bd'))-sh['in']
            cards.append((sh['id']+' BEATEN stamp (after its 1.5 s entrance)',sh['f0']+bd0+90,sh['f0']+sh['n']-2))
    for nm,a,b in cards:
        sel=(idx>=a)&(idx<=b)
        if sel.any(): print('  under %-34s %.2f-%.2f s: moving share max %.1f%%, mean %.1f%%'%(nm,a/FPS,b/FPS,100*fr[sel].max(),100*fr[sel].mean()))

# saturated-red flashes
import cv2
W,H=135,240
for f in [os.path.join(HERE, 'video', x[2]) for x in TAKES]:
    p=subprocess.Popen(['ffmpeg','-v','error','-i',f,'-vf','scale=%d:%d:flags=area,format=rgb24'%(W,H),'-f','rawvideo','-'],stdout=subprocess.PIPE)
    S=[]
    while True:
        b=p.stdout.read(W*H*3)
        if len(b)<W*H*3:break
        x=np.frombuffer(b,np.uint8).reshape(H,W,3).astype(np.float32)/255
        s=x.sum(2)+1e-6;red=(x[...,0]/s>=.8)&((x[...,0]-x[...,1]-x[...,2])*320>20)
        S.append(red[:240,:132].reshape(8,30,6,22).mean((1,3)))
    S=np.array(S);n=len(S);share=S.reshape(n,-1)
    worst=0;tot=0
    for k in range(share.shape[1]):
        s=share[:,k];tr=[];ref=s[0];d=0;ext=s[0]
        for i in range(1,n):
            v=s[i]
            if d>=0 and v>ext:ext=v
            if d<=0 and v<ext:ext=v
            if d==0 and abs(v-ref)>=.1:d=1 if v>ref else -1;tr.append(i);ext=v
            elif d==1 and ext-v>=.1:tr.append(i);d=-1;ext=v
            elif d==-1 and v-ext>=.1:tr.append(i);d=1;ext=v
        tr=np.array(tr);m=max([((tr>=t)&(tr<t+60)).sum() for t in tr] or [0]);worst=max(worst,m);tot+=m>6
    print(f.split('/')[-1],'frames',n,'| most saturated-red swings in any block in any 1 s:',worst,'| blocks over 6 swings (>3 red flashes):',tot,'of 48 | max red share of the frame in any frame: %.1f%%'%(100*share.mean(1).max()))
