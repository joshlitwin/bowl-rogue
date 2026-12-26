// Writes labs/backlog-picks/index.html from data.js and art.json (the shop's own pin and gear pictures). usage: node tools/backlog-picks/build.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..','..'),D=require('./data.js'),ART=JSON.parse(fs.readFileSync(path.join(__dirname,'art.json')));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const board=B=>`<div class="b">${B.map(f=>{const X=c=>100+c*24,Y=r=>20+r*20;let o='<path d="M6 0H194L200 124H0Z" fill="#8a5a34"/>'+[-2,-1,0,1,2].map(i=>`<path d="M${100+i*36} 0L${100+i*38} 124" stroke="#7a4c2a"/>`).join('')+'<path d="M1 112H199" stroke="#e0402c" stroke-width="3"/>';
  for(const [c,r,v,k=''] of [...f.p].sort((a,b)=>a[1]-b[1])){const x=X(c),y=Y(r),pin='M-3.5-15a3.5 3.5 0 0 1 7 0c0 3-1.2 4-1.2 6 0 3 4.2 5 4.2 10 0 4-1.5 6-2.6 7h-7.8c-1.1-1-2.6-3-2.6-7 0-5 4.2-7 4.2-10 0-2-1.2-3-1.2-6z';
    if(k==='o'){o+=`<g transform="translate(${x} ${y})"><path d="${pin}" fill="none" stroke="#f6e8d2" stroke-opacity=".4" stroke-dasharray="2 2"/></g>`;continue;}
    const fill=k==='s'?'#ffd866':k==='n'?'#ffb45a':'#fff6e6';
    o+=`<g transform="translate(${x} ${y})${k==='f'?' rotate(68)':''}"><path d="${pin}" fill="${fill}" stroke="#2a130a" stroke-width="1.6"/>${k==='f'?'':'<path d="M-2.4-9.5h4.8" stroke="#c0392b" stroke-width="1.6"/>'}</g>`;
    if(v)o+=`<text x="${x+(k==='f'?0:10)}" y="${y+7}" class="v${k==='g'?' up':''}" text-anchor="${k==='f'?'middle':'start'}">${v}</text>`;}
  if(f.ball)o+=`<path d="M${X(f.ball[0])} 122L${X(f.ball[1])} 92" stroke="#ffd866" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="${X(f.ball[0])}" cy="119" r="7" fill="#2f6db5" stroke="#10263f" stroke-width="1.5"/>`;
  if(f.s)o+=`<text x="100" y="20" class="s">${esc(f.s)}</text>`;
  return `<figure><svg viewBox="0 0 200 128" role="img" aria-label="${esc(f.c)}">${o}</svg><figcaption>${esc(f.c)}</figcaption></figure>`;}).join('')}</div>`;
let n=0;const flat=D.flatMap((g,gi)=>g.items.map(q=>({...q,g:g.g,gi})));const N=flat.length;
const card=(c,i)=>`<section class="q" aria-label="${esc(c.n)}"><div class="c"><span class="tag">${esc(c.g)} · ${i+1} of ${N}</span>
<div class="head">${(c.art||[]).map(a=>`<img src="${ART[a]}" alt="" class="${['stand','overtime','hothouse'].includes(a)?'gr':'pn'}">`).join('')}<h2>${esc(c.n)}</h2>${c.tag?`<span>${esc(c.tag)}</span>`:''}</div>
${c.num?`<p class="num"><b>${esc(c.num[0])}</b> ${esc(c.num[1])}</p>`:''}
${c.t==='ynm'?`<p class="rule">${esc(c.p)}</p>`:''}${c.b?board(c.b):''}
<p class="now">${c.id==='small'?'':`<b>${c.t==='multi'||c.t==='ynm'?'So far':'Today'}</b> `}${esc(c.now)}</p>${c.t==='ynm'?'':`<p>${esc(c.p)}</p>`}${c.why?`<p>${esc(c.why)}</p>`:''}${c.gain?`<p class="now"><b>Bot</b> ${c.gain==='none measured'?'No gain measured at five falls':esc(c.gain)+' points on a 297-point game'}</p>`:''}
${c.t==='ynm'?`<div class="ynm" role="group" aria-label="${esc(c.n)}">${[['yes','Yes'],['maybe','Maybe'],['no','No']].map(([v,l])=>`<button type="button" data-q="${c.id}" data-v="${v}" aria-pressed="false">${l}</button>`).join('')}</div>`
:`<div class="opts" role="group" aria-label="${esc(c.n)}">${c.o.map(([v,l,s])=>`<button type="button" data-q="${c.id}" data-v="${v}" aria-pressed="false">${esc(l)}${s?`<span>${esc(s)}</span>`:''}</button>`).join('')}${c.t==='multi'?`<button type="button" class="none" data-q="${c.id}" data-v="-" aria-pressed="false">${c.id==='small'?'None of these':'Leave them all out'}</button>`:''}</div>`}
${c.lean?`<p class="lean"><b>I’d pick</b> ${esc(c.lean)}</p>`:''}
<textarea data-n="${c.id}" rows="1" placeholder="A note (optional)" aria-label="Note on ${esc(c.n)}"></textarea></div></section>`;
let at=0;const menu=D.map((g,gi)=>{const s=at;at+=g.items.length;return `<button type="button" data-go="${s+1}" data-g="${gi}"><b>${esc(g.g)}</b><span></span></button>`;}).join('');
const F=(f,w,file)=>`@font-face{font-family:"${f}";font-weight:${w};font-display:swap;src:url(../../play/fonts/${file}-latin-${w}-normal.woff2) format("woff2")}`;
const css=[F('Fugaz One',400,'fugaz-one/fugaz-one'),F('Jost',400,'jost/jost'),F('Jost',500,'jost/jost'),F('Jost',700,'jost/jost')].join('')+fs.readFileSync(path.join(__dirname,'page.css'),'utf8');
const meta=flat.map(c=>({id:c.id,n:c.n,g:c.gi,t:c.t,o:c.o?c.o.map(o=>[o[0],o[1]]):null,none:c.id==='small'?'None of these':'Leave them all out'}));
fs.mkdirSync(path.join(root,'labs/backlog-picks'),{recursive:true});
fs.writeFileSync(path.join(root,'labs/backlog-picks/index.html'),`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Backlog picks · Temperance Lanes</title><style>${css}</style></head><body>
<header><button id="menu" type="button">All sections</button><span id="count" role="status"></span></header><div id="bar"><i></i></div>
<main id="deck"><section class="q" aria-label="Start"><div class="c"><h1>Backlog picks</h1><p>${N} decisions. Answers save on this phone as you go, so you can stop anywhere and come back. Copy picks works at any point.</p><p class="now">The buying numbers are from your v24.2 log. That’s one player, so treat them as a hint. The bot numbers come from 12 games each, so anything under about 40 points is noise.</p><div class="secs">${menu}</div></div></section>
${flat.map(card).join('\n')}
<section class="q" aria-label="Your picks"><div class="c sum"><h2>Your picks</h2><ol id="list"></ol><p class="now"><b>Not on this page</b> Sleeper, Messenger, Pledge, Handicap, Rotten pins, Ice and High stakes. You’ve already said no to those.</p><textarea data-n="all" rows="2" placeholder="Anything else" aria-label="Anything else"></textarea></div></section></main>
<footer><button class="btn" id="prev" type="button">Back</button><button class="btn" id="copy" type="button">Copy picks</button><button class="btn main" id="next" type="button">Next</button></footer>
<script>const C=${JSON.stringify(meta)},G=${JSON.stringify(D.map(g=>g.g))};${fs.readFileSync(path.join(__dirname,'page.js'),'utf8')}</script></body></html>
`);console.log('labs/backlog-picks/index.html',N,'decisions');
