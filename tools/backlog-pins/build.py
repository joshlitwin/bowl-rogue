#!/usr/bin/env python3
"""Builds labs/backlog-pins/index.html: the game with the eight backlog pieces in it (rules.py, art.json), the lab's own saves, a sheet to start from, and three of the pieces in
every shop. usage: python3 tools/backlog-pins/art.py && python3 tools/backlog-pins/pixellab_picked.py && python3 tools/backlog-pins/build.py"""
import os,re,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';sys.path.insert(0,H)
from rules import apply,KEYS
rd=lambda f:open(f,encoding='utf8').read()
s=apply(rd(R+'/labs/first-run-guide/index.html'))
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
# Overkill on the pay card: its gauge, the needle swinging past the red, then the coins (fx.js has the pins')
i=s.index('<span class="tl"><span>Overkill</span></span>');j=s.index("</div>`",i);OV=s[i:j];assert OV.count('t+100+i*60')==1
s=s[:i]+OV.replace('<span class="tl"><span>Overkill','<span class="tl"><i class="ogz" aria-hidden="true"><i></i></i><span>Overkill').replace('t+100+i*60','t+850+i*110')+s[j:]
r("t+=200+p.over*60;","t+=950+p.over*110;")
import json;D=json.load(open(H+'/art.json'))['dial']
i=s.index('</head>');s=s[:i]+"""<style>/* Overkill's gauge on the pay card */
.ogz{position:relative;flex:none;width:32px;height:32px;margin:-2px 0;background:url("""+D+""") 0 0/32px 32px;image-rendering:pixelated}.ogz>i{position:absolute;left:14px;top:5px;width:3px;height:13px;background:#0c0201;transform-origin:1.5px 10px;transform:rotate(-125deg)}
.trow.in .ogz>i{transform:rotate(152deg)}.trow.in .ogz>i{animation:ogn .8s cubic-bezier(.45,.05,.3,1) both}.trow.in .ogz{animation:ogs .34s .46s steps(6) both}
@keyframes ogn{0%{transform:rotate(-125deg)}62%{transform:rotate(166deg)}74%{transform:rotate(144deg)}86%{transform:rotate(157deg)}100%{transform:rotate(152deg)}}@keyframes ogs{0%,100%{transform:none}20%{transform:translate(-2px,1px)}40%{transform:translate(2px,-1px)}60%{transform:translate(-1px,-1px)}80%{transform:translate(1px,1px)}}
.still .ogz,.still .ogz>i{animation:none!important}@media(prefers-reduced-motion:reduce){.ogz,.ogz>i{animation:none!important}}</style>
"""+s[i:]
i=s.rindex('<script id="arrivals">');s=s[:i]+'<script>\n'+rd(H+'/fx.js')+rd(H+'/lab.js').rstrip('\n')+'\n</script>\n'+s[i:]
os.makedirs(R+'/labs/backlog-pins',exist_ok=True);open(R+'/labs/backlog-pins/index.html','w',encoding='utf8').write(s);print('labs/backlog-pins/index.html',len(s)//1024,'KB')
