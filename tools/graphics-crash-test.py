# The phone restarting the browser's graphics process (22 December, a friend's screenshot): crashes it in a real Chrome and checks that the pictures come
# back and the run carries on. Two moments: while aiming (after moving the ball), and while a ball rolls (it must finish and count before the reload).
# usage: python3 tools/graphics-crash-test.py [PAGE]      needs playwright; PAGE defaults to the game
import sys, os, http.server, threading, functools
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PAGE = sys.argv[1] if len(sys.argv) > 1 else 'labs/first-run-guide/index.html'
OUT = os.environ.get('SHOTS')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
ARGS = ['--headless=new', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
        '--enable-gpu-rasterization', '--enable-accelerated-2d-canvas', '--disable-gpu-process-crash-limit']
STATE = '''()=>{const n=k=>{const t=document.createElement('canvas');t.width=k.width;t.height=k.height;const q=t.getContext('2d');q.drawImage(k,0,0);
  const d=q.getImageData(0,0,t.width,t.height).data;let c=0;for(let i=3;i<d.length;i+=4)if(d[i])c++;return c;};
  const o=THEME[stage];return{mode:g.mode,frame:g.frame,sx:Math.round(g.sx),tot:g.frames.length,pins:g.pins.map(p=>[p.c,p.k,p.v]).join(' '),pin:n(o.pins.p5),bg:Object.values(o.bg).map(b=>n(b.cv))}}'''
bad = 0
def check(ok, what):
    global bad
    print(('ok   ' if ok else 'FAIL ') + what); bad += not ok
with sync_playwright() as p:
    for moment in ('aim', 'roll'):
        b = p.chromium.launch(args=ARGS); loads = []
        pg = b.new_page(viewport={'width': 390, 'height': 700}, has_touch=True, is_mobile=True)
        pg.on('load', lambda *_: loads.append(1)); pg.on('pageerror', lambda e: check(False, 'page error: ' + str(e)))
        pg.goto(f'http://127.0.0.1:{srv.server_port}/{PAGE}?mute=1'); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{g.sx=startRange()[0]+8;fixBend();}")
        if moment == 'roll': pg.evaluate("()=>{g.ready=true;g.phase=.25;throwBall();}"); pg.wait_for_timeout(300)
        a = pg.evaluate(STATE)
        cdp = b.new_browser_cdp_session()
        try: cdp.send('Browser.crashGpuProcess')
        except Exception: pass
        pg.wait_for_timeout(1200 if moment == 'roll' else 9000)
        if moment == 'roll':
            if OUT: pg.screenshot(path=f'{OUT}/roll-during.png')
            pg.wait_for_timeout(12000)
        z = pg.evaluate(STATE)
        if OUT: pg.screenshot(path=f'{OUT}/{moment}-after.png')
        print(moment, a, z, 'loads', len(loads), sep='\n  ')
        check(len(loads) == 2, f'{moment}: loaded again once')
        check(z['pin'] > 0 and all(z['bg']), f'{moment}: the pins and backdrop are drawn')
        if moment == 'aim': check((a['pins'], a['frame'], a['sx']) == (z['pins'], z['frame'], z['sx']), 'aim: same pins, ball and aim')
        else: check(a['mode'] == 'roll' and z['frame'] == a['frame'] + 1, 'roll: the rolling ball counted')
        b.close()
sys.exit(1 if bad else 0)
