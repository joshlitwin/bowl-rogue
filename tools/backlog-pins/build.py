#!/usr/bin/env python3
"""Builds labs/backlog-pins/index.html: the game with the eight backlog pieces in it (rules.py, art.json), the lab's own saves, a sheet to start from, and three of the pieces in
every shop. usage: python3 tools/backlog-pins/art.py && python3 tools/backlog-pins/pixellab_picked.py && python3 tools/backlog-pins/build.py"""
import os,re,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';sys.path.insert(0,H)
from rules import apply,look,KEYS
rd=lambda f:open(f,encoding='utf8').read()
s=look(apply(rd(R+'/labs/first-run-guide/index.html')))
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
def before(a,b):r(a,b+a)
r("k.indexOf('advten-')===0&&k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k","k.indexOf('advten-')===0&&k.indexOf('advten-bp-')!==0?'advten-bp-'+k.slice(7):k")
s=re.sub(r'<title>[^<]*</title>','<title>Seven new pieces · Temperance Lanes</title>',s,count=1)
i=s.index('<head>')+6;s=s[:i]+"""<script>/* the lab: no guide, no tips, the whole shop open */(function(){var q=new URLSearchParams(location.search);['fr','guide','progress','tips'].forEach(function(k){if(!q.has(k))q.set(k,'off');});try{history.replaceState(null,'',location.pathname+'?'+q+location.hash);}catch(e){}})();</script>"""+s[i:]
i=s.index('<div class="sheet" id="champ"');s=s[:i]+rd(H+'/lab.html').rstrip('\n')+'\n'+s[i:]
r("function askRun(back){if(!lenPickOn())return newRun();","function askRun(back){if(!lenPickOn())return newRun();if(typeof labOpen!=='function'){addEventListener('load',()=>labOpen());return;}return labOpen();")
r("if(q==='off'||(!auto&&q!=='on'))return{on:false","if(true)return{on:false")
r('!!run&&!run.night&&!run.first&&!BOSS','false&&!!run&&!run.night&&!run.first&&!BOSS')
before("const PINS={\n","const NBK="+str(KEYS)+";\n")
r("     // pin batch 1: two of the five are new pins\n","""  // the lab: up to three of a shop's pins are backlog pins, the ones this run has shown least first
  {const N=k=>NBK.includes(k),seen=run.npSeen=run.npSeen||[];let have=out.filter(N).length;const op=shuffle(NBK.filter(k=>!out.includes(k)),rng).sort((a,b)=>seen.filter(x=>x===a).length-seen.filter(x=>x===b).length);
    for(let i=out.length-1;i>=0&&have<3&&op.length;i--)if(!N(out[i])){out[i]=op.shift();have++;}out.filter(N).forEach(k=>seen.push(k));}
""")
i=s.rindex('<script id="arrivals">');s=s[:i]+'<script>\n'+rd(H+'/lab.js').rstrip('\n')+'\n</script>\n'+s[i:]
os.makedirs(R+'/labs/backlog-pins',exist_ok=True);open(R+'/labs/backlog-pins/index.html','w',encoding='utf8').write(s);print('labs/backlog-pins/index.html',len(s)//1024,'KB')
