#!/usr/bin/env python3
"""Builds labs/five-pin-lane/ from the game (labs/first-run-guide/index.html) with its own saves; the game itself isn't touched. Run it again after the game changes. usage: python3 tools/five-pin-lane/install.py"""
import os,re
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';rd=lambda f:open(f,encoding='utf8',newline='').read()
s=rd(R+'/labs/first-run-guide/index.html')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
r("k.indexOf('advten-')===0&&k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k","k.indexOf('advten-')===0&&k.indexOf('advten-five-')!==0?'advten-five-'+k.slice(7):k")
s=re.sub(r'<title>[^<]*</title>','<title>The five-pin lane · Temperance Lanes</title>',s,count=1)
i=s.index('<div class="sheet" id="champ"');s=s[:i]+rd(H+'/lab.html').rstrip('\n')+'\n'+s[i:]
r("function askRun(back){if(!lenPickOn())return newRun();","function askRun(back){return typeof labOpen==='function'?labOpen():undefined;")
r("if(q==='off'||(!auto&&q!=='on'))return{on:false","if(true)return{on:false")   # nobody's first run
r('!!run&&!run.night&&!run.first&&!BOSS','false&&!!run&&!run.night&&!run.first&&!BOSS')   # no alley arrivals
r("const rlOff=()=>PROGOFF||","const rlOff=()=>true||PROGOFF||")   # nothing goes to the league Sheet
r("function resolve(){if(g.k3)","function resolve(){if(run.five)return fpDone();if(g.k3)")
r("if(force){show();return;}ob=new MutationObserver(show);","if(force){show();return;}return;ob=new MutationObserver(show);")   # no home screen note
r('<div class="stage">\n  <canvas id="lane"','<div id="fpTop" hidden></div>\n<div class="stage">\n  <canvas id="lane"')
i=s.rindex('<script id="arrivals">');s=s[:i]+'<script>\n'+rd(H+'/lab.js').rstrip('\n')+'\n</script>\n'+s[i:]
open(R+'/labs/five-pin-lane/index.html','w',encoding='utf8',newline='').write(s);print('labs/five-pin-lane/index.html',len(s)//1024,'KB')
