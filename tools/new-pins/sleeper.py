# The Sleeper's two looks (24 December; Josh: "I didn't know if it was asleep or awake and it was hard to track"): the same nightcap both times, with a warm
# bright body and open eyes awake, a midnight blue body and shut eyes asleep. Drawn in code; he hasn't picked it yet.
import ideas as I
C=I.C;Pin=I.Pin
SUN=I.ramp('b06a10 e09a20 ffc84a ffe08a fff6cc');NIGHT=I.ramp('0e1030 171a48 232866 343c8c 5a66c0');CAP=I.ramp('2c3a86 3c50ac 5a78d8 86a4f4 c4d4ff')
def body(p,r):return p.fill(lambda x,y,l,u,v:C(I.WHT,l) if .28<v<.36 else C(CAP,l,-2 if r is NIGHT else 0) if v<=.28 else C(r,l))
def awake(p):
    body(p,SUN)
    return p.rows(3,20,['.www....www.','wwwww..wwwww','wwkkw..wwkkw','wwkkw..wwkkw','wwkkw..wwkkw','.www....www.'],k='2a160e',w='ffffff') if p.big else p.rows(1,9,['.kk.kk.','.kk.kk.'],k='2a160e')
def asleep(p):
    body(p,NIGHT)
    return p.rows(3,22,['w...w..w...w','ww.ww..ww.ww','.www....www.'],w='dfe6ff') if p.big else p.rows(1,10,['.ww.ww.'],w='dfe6ff')
