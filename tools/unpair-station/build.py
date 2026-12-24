#!/usr/bin/env python3
# Builds labs/unpair-station/ from the sketches and their shop shots:
#   python3 tools/unpair-station/sketch.py /tmp/us && node tools/unpair-station/shop-shots.js /tmp/us && python3 tools/unpair-station/build.py /tmp/us
import base64,json,os,sys
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1];P=json.load(open(D+'/sketches.json'));BEST='Broken chain'
u=lambda f:'data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()
J=[dict(n=n,b=n==BEST,p=p,s=u(f"{D}/390-{n.lower().replace(' ','-')}-station.png")) for n,p in P.items()]
O=H+'/../../labs/unpair-station';os.makedirs(O,exist_ok=True);open(O+'/index.html','w').write(open(H+'/page.html').read().replace('__DATA__',json.dumps(J)))
