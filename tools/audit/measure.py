# Idle and frame-rate measurements for the 26 December 2026 audit (docs/design/audit-2026-12-26/FIX-LIST.md).
# Plays the game in headless Chrome as a 390x700 phone at triple pixel density and prints, for each screen, per second:
# script time, layout time, main-thread task time, layout and style passes, and frames a second.
# usage: python3 -m http.server 8765 (from the repo root, in another shell), then
#        python3 tools/audit/measure.py 4 [PAGE_URL]      4 = processor slowed four times, 1 = full speed
# needs: pip install playwright, and Chrome (set CHROME to its path if it is not /usr/bin/google-chrome)
import os
import asyncio, json, sys
from playwright.async_api import async_playwright
URL=(sys.argv[2] if len(sys.argv)>2 else "http://localhost:8765/labs/first-run-guide/index.html")+"?new=1"
THROW="""(function(){const sr=startRange();let best=null;for(let sx=90;sx<=270;sx+=30)for(let ex=100;ex<=260;ex+=16)for(const b of [-60,0,60]){if(sx<sr[0]||sx>sr[1])continue;
  const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(sx,ex,b),1,b/90);let k=0;while(!s.done&&k++<3000)tick(s);
  const r=scoreAdv(pins.filter(p=>p.down),pins.filter(p=>!p.down),run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()});if(!best||r.score>best.u)best={u:r.score,L:[sx,ex,b]};}
  const L=best.L;g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;g.phase=.25;throwBall();})()"""
async def metrics(cdp):
    m=await cdp.send('Performance.getMetrics'); return {x['name']:x['value'] for x in m['metrics']}
async def window(cdp,page,label,secs=3):
    a=await metrics(cdp); await page.wait_for_timeout(secs*1000); b=await metrics(cdp)
    d={k:round((b[k]-a[k])/secs,3) for k in ['ScriptDuration','LayoutDuration','RecalcStyleDuration','TaskDuration','LayoutCount','RecalcStyleCount']}
    fr=await page.evaluate("()=>new Promise(r=>{let n=0,t0=performance.now();(function f(){n++;if(performance.now()-t0<1500)requestAnimationFrame(f);else r(Math.round(n/1.5))})()})")
    print(label,'PER SECOND', json.dumps(d), 'fps',fr, 'nodes',int(b['Nodes']),'heapMB',round(b['JSHeapUsedSize']/1e6,1),flush=True)
async def main():
    rate=int(sys.argv[1])
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':390,'height':700},device_scale_factor=3,is_mobile=True,has_touch=True)
        page=await ctx.new_page(); cdp=await ctx.new_cdp_session(page)
        await page.route("**/*",lambda r: r.continue_() if 'localhost' in r.request.url else r.abort())
        await cdp.send('Performance.enable'); await cdp.send('Emulation.setCPUThrottlingRate',{'rate':rate})
        await page.goto(URL,wait_until='load'); await page.wait_for_timeout(2000)
        vis=lambda i: page.evaluate("i=>{const e=document.getElementById(i);return !!e&&!e.hidden}",i)
        seen=set()
        async def once(name,secs=3,shot=True):
            if name in seen: return
            seen.add(name)
            if shot: await page.screenshot(path='p_%s.png'%name)
            await window(cdp,page,name,secs)
        await once('aim')
        await page.locator('#zoomBtn').tap(); await page.wait_for_timeout(1200); await once('zoom_on'); await page.locator('#zoomBtn').tap(); await page.wait_for_timeout(800)
        for i in range(120):
            if await vis('godcut') : await once('film')
            ids=await page.evaluate("()=>[...document.querySelectorAll('body>*:not([hidden]),.sheet:not([hidden])')].map(e=>e.id).filter(Boolean).join(',')")
            if await vis('win'):
                await once('wincard'); await page.evaluate("document.getElementById('winNext').click()"); await page.wait_for_timeout(700); continue
            if await vis('claw'):
                await once('claw'); await page.evaluate("clawDone()"); await page.wait_for_timeout(600); continue
            if await vis('shop'):
                await once('shop')
                if 'shop2' in seen and 'aim_game3' in seen: break
                await page.evaluate("run.bought=true;skipAsk=true;document.getElementById('shopNext').click()"); 
                await page.wait_for_timeout(300); await once('after_shop_next_'+str(len(seen)),4); continue
            if await vis('intro'):
                await once('bossintro'); await page.evaluate("document.getElementById('introGo').click()"); await page.wait_for_timeout(500); continue
            if await vis('over'): print('run over'); break
            mode=await page.evaluate("typeof g!=='undefined'&&g?g.mode:''")
            if mode=='aim':
                gm=await page.evaluate("run.game")
                if gm>=2: await once('aim_game%d'%gm)
                if gm>=4: break
                await page.evaluate(THROW); await page.wait_for_timeout(300); await once('rolling',2,False); await page.wait_for_timeout(2500); continue
            await page.wait_for_timeout(500)
        print('visible ids',ids); await b.close()
asyncio.run(main())
