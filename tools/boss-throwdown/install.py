#!/usr/bin/env python3
"""Builds labs/boss-throwdown/ from the game (labs/first-run-guide/index.html) with its own saves; the game itself isn't touched. Run it again after the game changes. usage: python3 tools/boss-throwdown/install.py"""
import os,re
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';rd=lambda f:open(f,encoding='utf8',newline='').read()
s=rd(R+'/labs/first-run-guide/index.html')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
r("k.indexOf('advten-')===0&&k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k","k.indexOf('advten-')===0&&k.indexOf('advten-td-')!==0?'advten-td-'+k.slice(7):k")
s=re.sub(r'<title>[^<]*</title>','<title>Boss throwdown · Temperance Lanes</title>',s,count=1)
i=s.index('<div class="sheet" id="champ"');s=s[:i]+rd(H+'/lab.html').rstrip('\n')+'\n'+s[i:]
r("function askRun(back){if(!lenPickOn())return newRun();","function askRun(back){if(!lenPickOn())return newRun();if(typeof labOpen!=='function'){addEventListener('load',()=>labOpen());return;}return labOpen();")
r("if(q==='off'||(!auto&&q!=='on'))return{on:false","if(true)return{on:false")   # nobody's first run
r('!!run&&!run.night&&!run.first&&!BOSS','false&&!!run&&!run.night&&!run.first&&!BOSS')   # no alley arrivals
r("function visit(gi,then){const V=VISITS[gi];if(!V||","function visit(gi,then){const V=VISITS[gi];if(true||!V||")   # no visits
r("const rlOff=()=>PROGOFF||","const rlOff=()=>true||PROGOFF||")   # nothing goes to the league Sheet
r("function gate(){if(PROGOFF||KIT)return null;","function gate(){return null;")   # the whole shop is open
r("const kindName=gi=>run&&run.god19","const kindName=gi=>run&&run.tdq?'Boss '+((run.td0||0)+Math.floor(gi/3)+1):run&&run.god19")
r("function tgtOf(i){","function tgtOf(i){if(run&&run.tdq)return Math.round(1090*Math.pow(1.1,(run.td0||0)+Math.floor(i/3))*(bossOf(i)&&bossOf(i).climb||1)/5)*5;")
r("final=run.game===TARGETS.length-1;","final=false;")
r("if(won&&BOSS&&!final&&!run.night","if(false&&won&&BOSS&&!final&&!run.night")   # no prize machine
r("function showWin(){const p=run.pay,bo=BOSS,n=run.game+1,","function showWin(){const p=run.pay,bo=BOSS,n=(tdPeek(),run.game+3),")
r("egStop();$('win').hidden=true;const go=()=>","egStop();$('win').hidden=true;tdNext();const go=()=>")
r("if(!PROGOFF&&!KIT&&bossesBeaten()>b0&&b0<6)","if(false)")   # no unlocks on the end card
r("if(force){show();return;}ob=new MutationObserver(show);","if(force){show();return;}return;ob=new MutationObserver(show);")   # no home screen note
r("$('overTitle').textContent=E.won?'Run complete':'Run over';","$('overTitle').textContent=tdEnd();")
i=s.rindex('<script id="arrivals">');s=s[:i]+'<script>\n'+rd(H+'/lab.js').rstrip('\n')+'\n</script>\n'+s[i:]
open(R+'/labs/boss-throwdown/index.html','w',encoding='utf8',newline='').write(s);print('labs/boss-throwdown/index.html',len(s)//1024,'KB')
