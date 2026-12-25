#!/usr/bin/env python3
"""Builds labs/arrivals/index.html: the game with a short arrival before the first game at each alley, and a sheet to watch any of the sixteen. The game file is not changed.
usage: python3 tools/arrivals/build.py [OUT]   (OUT: build somewhere else, for an artist's own copy; SCENES=dir puts that directory's scenes over the repo's)"""
import base64,glob,json,os,re,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';OUT=sys.argv[1] if len(sys.argv)>1 else R+'/labs/arrivals/index.html'
rd=lambda f:open(f,encoding='utf8').read()
s=rd(R+'/labs/first-run-guide/index.html')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
F={os.path.basename(f):f for f in glob.glob(H+'/scenes/*.js')}
if os.environ.get('SCENES'):F.update({os.path.basename(f):f for f in glob.glob(os.environ['SCENES']+'/*.js')})
snd=H+'/sound.js'
P=[H+'/engine.js']+[F[k] for k in sorted(F)]+([snd] if os.path.exists(snd) else [])+[H+'/visits.js',H+'/hook.js',H+'/setup.js']
for f in P:
    if subprocess.run(['node','--check',f]).returncode:sys.exit('does not parse: '+f)
# its own saves
r("k.indexOf('advten-')===0&&k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k","k.indexOf('advten-')===0&&k.indexOf('advten-arr-')!==0?'advten-arr-'+k.slice(7):k")
i=s.index('<head>')+6;s=s[:i]+"<script>/* the arrivals lab: no first run, guide or tips */(function(){var q=new URLSearchParams(location.search);['fr','guide','progress','tips'].forEach(function(k){if(!q.has(k))q.set(k,'off');});try{history.replaceState(null,'',location.pathname+'?'+q+location.hash);}catch(e){}})();</script>"+s[i:]
s=re.sub(r'<title>[^<]*</title>','<title>Alley arrivals lab · Temperance Lanes</title>',s,1)
# where it plays: a new alley in a run, in place of the quick change of look
r("if(run.game%3===0&&run.game>0)startFx(stageOf(run.game));if(BOSS)showIntro();});","if(run.game%3===0&&run.game>0){if(typeof ARR!=='undefined'&&!(BOTPAGE&&!window.ARRTEST)&&!BOSS){stage=stageOf(run.game);fx=null;setChrome(stage);arrive();}else startFx(stageOf(run.game));}if(BOSS)showIntro();});")
i=s.rindex('</body>');s=s[:i]+rd(H+'/visits.html')+rd(H+'/setup.html')+'\n<script>\n'+'\n'.join(rd(f) for f in P).replace('__POSES__',json.dumps({k:'data:image/png;base64,'+base64.b64encode(open(R+'/assets/pixellab/host/poses/reduced/pose-'+k+'.png','rb').read()).decode() for k in ('00','02','05','06','08','10')}))+"\n</script>\n"+s[i:]
os.makedirs(os.path.dirname(OUT),exist_ok=True);open(OUT,'w',encoding='utf8').write(s);print(OUT,len(s)//1024,'KB',' '.join(k[:-3] for k in sorted(F)))
