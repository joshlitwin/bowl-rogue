"""Writes the game with the eight pieces' rules (no lab, no art) to the path given, for the bot. usage: python3 tools/backlog-pins/page.py /tmp/x/index.html"""
import os,sys
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
from rules import apply
open(sys.argv[1],'w',encoding='utf8').write(apply(open(H+'/../../labs/first-run-guide/index.html',encoding='utf8').read()))
