# mixes sound.js's pieces onto the picture. usage: python3 mix.py SNDDIR in.mp4 out.mp4
import sys,json,subprocess,numpy as np
D,i,o=sys.argv[1:];sr=48000;R=lambda n:np.fromfile(f'{D}/{n}.f32','<f4')[int(.1*sr):]
J=json.load(open(D+'/mode.json'));N=int(J['secs']*sr);t=np.arange(N)/sr;MUS=1.45
fx=R('fx')[:N];mus=np.zeros(N,'f4');E=J['at'][1:]+[J['hit']]
for k,(a,b) in enumerate(zip(J['at'],E)):   # one arrangement after another, on the beat
    g=((t>=a-.004)&(t<b-.004)).astype('f4');w=int(.008*sr);g=np.convolve(np.pad(g,(w,w),'edge'),np.ones(w)/w,'same')[w:-w];mus+=R(f'm{k}')[:N]*g
mus+=R('hit')[:N]
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);print('effects %.1f dB, band %.1f dB'%(rms(fx),rms(mus*MUS)),'by section',[round(float(rms(mus[int(a*sr):int(b*sr)]*MUS)),1) for a,b in zip(J['at'],E)])
x=fx+MUS*mus;x*=np.clip((J['secs']-t)/.35,0,1)*np.clip(t/.01,0,1);x.astype('<f4').tofile(D+'/mix.f32')
subprocess.run(f'ffmpeg -v error -y -i {i} -f f32le -ar {sr} -ac 1 -i {D}/mix.f32 -map 0:v -map 1:a -c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=9,volume=3.5dB,alimiter=limit=.84:level=disabled -ar 48000 -ac 2 -c:a aac -b:a 192k -movflags +faststart {o}',shell=True,check=True)
