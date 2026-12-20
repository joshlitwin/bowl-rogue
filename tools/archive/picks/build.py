# Rebuilds labs/archive/picks/index.html's questions from SPEC: each question's looks are PNG captures in the repo, inlined as data URLs.
# Run: python3 tools/picks/build.py   (from the repo root). Each round gets its own storage key, so old answers don't show.
import base64,json,re,os
ROUND='round 3 (3 December, evening)'
KEY='advten-picks-r3'
SPEC=[
 ('pins','Pin materials','every pin made of something that matches what it does, each wearing one power. The lab shows them bare, on every floor and up close',
  [('Its own material','labs/archive/pin-looks-3/pick-named.png'),('Its own material + build','labs/archive/pin-looks-3/pick-namedb.png'),
   ('Family body, own head','labs/archive/pin-looks-3/pick-headown.png'),('Round 2 Materials','labs/archive/pin-looks-3/pick-materials.png')]),
]
u=lambda f:'data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()
q=',\n'.join("{k:%s,name:%s,what:%s,opts:[%s]}"%(json.dumps(k),json.dumps(n),json.dumps(w),','.join("{name:%s,img:'%s'}"%(json.dumps(a),u(f)) for a,f in o)) for k,n,w,o in SPEC)
p='labs/archive/picks/index.html';s=open(p).read()
s=re.sub(r"const Q=\[\n.*?\];\n",lambda m:"const Q=[\n"+q+"];\n",s,count=1,flags=re.S)
s=re.sub(r"const KEY='[^']*'","const KEY='"+KEY+"'",s,count=1)
s=re.sub(r"const t='Picks \([^)]*\)\. '","const t='Picks "+ROUND+". '",s,count=1)
s=re.sub(r"const t='Picks [^']*\. '","const t='Picks "+ROUND+". '",s,count=1)
open(p,'w').write(s);print(len(SPEC),'questions',len(s))
