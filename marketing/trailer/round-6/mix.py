# mixes sound.js's pieces onto the picture. usage: python3 mix.py SNDDIR in.mp4 out.mp4
import sys,json,subprocess,numpy as np
D,i,o=sys.argv[1:];sr=48000;R=lambda n:np.fromfile(f'{D}/{n}.f32','<f4')[int(.1*sr):]
J=json.load(open(D+'/mode.json'));N=int(J['secs']*sr);M={k:R(k)[:N] for k in('lane','shop','boss')};x=R('fx')[:N].copy()
t=np.arange(N)/sr
for k in M:
    g=np.zeros(N)
    for (a,m),nx in zip(J['mode'],[q[0] for q in J['mode'][1:]]+[1e9]):
        if m==k:g[(t>=a)&(t<nx)]=1
    w=int(.12*sr);g=np.convolve(np.pad(g,(w,w),'edge'),np.ones(w)/w,'same')[w:-w];x+=M[k][:N]*g
x*=np.clip((J['secs']-t)/1.4,0,1);x*=np.clip(t/.03,0,1);x.astype('<f4').tofile(D+'/mix.f32')
subprocess.run(f'ffmpeg -v error -y -i {i} -f f32le -ar {sr} -ac 1 -i {D}/mix.f32 -map 0:v -map 1:a -c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=9,volume=3dB,alimiter=limit=.84:level=disabled -ar 48000 -ac 2 -c:a aac -b:a 160k -movflags +faststart {o}',shell=True,check=True)
