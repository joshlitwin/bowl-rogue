// Designer B, direction 2 (bold): Pins become their objects. No shared white body: each pin type is the object it is
// named for, standing at full pin height (a bell, an anchor, a stove, a rocket, a ladder), so the whole outline says
// which pin it is. Every object is symmetric left to right, drawn as a left half and mirrored, lit from the top left.
// Because each object is symmetric, half an object is the whole object: a pair splits down the middle, the first
// rule's left half against the second rule's right half. Top/bottom puts the first object's top over the second's base.
(window.PINLOOKS=window.PINLOOKS||[]).push((()=>{
  // material ramps: highlight, base, shade (a lowercase letter is lit automatically; its uppercase is the fixed shade)
  const RAMP={w:['#fff8e8','#f3e2b8','#c8a878'],y:['#ffe9a0','#e8b040','#a8702a'],r:['#f47a5a','#d83a2a','#8a2018'],
    k:['#6a6a78','#34343e','#1c1c24'],s:['#f2f6fa','#b4bcc8','#6e7480'],c:['#d6f8fc','#68d4e4','#2a8898'],
    v:['#b0e47a','#5cb04a','#2e6a2a'],b:['#a0bcf2','#4a7ad8','#283e7a'],n:['#d89a5a','#9a6234','#5a3418'],
    e:['#ffc070','#ec8a2a','#a8501a'],p:['#cca4f2','#9a68d8','#5a3a8a'],z:['#ffc4de','#f08ab8','#a8406a'],
    f:['#fffbe0','#ffe680','#f0a830'],t:['#f2d6a8','#d8b07a','#a07848'],h:['#f6ff98','#d4ec1c','#8a9a10'],
    g:['#b4b8c0','#80868f','#4c5058']};
  const FIX={o:'#2a160e','*':'#ffffff'};for(const k in RAMP)FIX[k.toUpperCase()]=RAMP[k][2];
  // left halves: six columns, the last is the middle column; rows from the top, bottom-aligned at the foot
  const L={
    plain:   ['....oo','...oww','...oww','...oww','....ow','...orr','...oww','...orr','..owww','..owww','.owwww','.owwww','.owwww','.owwww','..owww','..owww','...oww','...ooo'],
    runner:  ['.o...o','oro.or','orroRr','.orrrr','..orrr','....or','....or','....or','....or','....or','.ooooo','.orrrr','..orrr','..orrr','...orr','...orr','....or','.....o'],
    anchor:  ['...ooo','...os.','...ooo','.ooooo','.ossss','.ooooo','....os','....os','....os','....os','....os','oo..os','oso.os','osooos','.ossss','..osss','...ooo'],
    glass:   ['oooooo','o*cccc','occccc','occccc','.occcc','..occc','...occ','....oc','....oc','....oc','....oc','....oc','...occ','..occc','.ooooo'],
    huddle:  ['....oo','...oww','...oww','.oo.ow','owwoow','owwoow','.owoow','ozzzzz','oZzZzZ','ozzzzz','owwwow','owwwow','.owwow','..oooo'],
    crown:   ['o...oo','oo.oyo','oyooyy','oyyyyy','oyryyy','oyyyyy','oYYYYY','oooooo','.oppp','.opppp','oPPPPP','.ooooo'].map(r=>r.padStart(6,'.')),
    king:    ['....oo','...oyy','..oyyy','...oyy','...ooo','..okkk','..okkk','...okk','..oooo','..oyyy','...okk','...okk','..okkk','..okkk','.okkkk','.okkkk','oooooo','oyyyyy','oooooo'].slice(1),
    mirror:  ['..oooo','.ossss','oscc*c','osc*cc','osc*cc','osccc','osccc','.oscc','..osss','...ooo','....os','....os','...oss','...ooo'],
    twin:    ['..oo..','.owwo.','.owwo.','..oo..','..oo..','.oro..','.owwo.','owwwwo','owwwwo','owwwwo','owwwwo','.owwo.','oooooo','onnnnn','oooooo'],
    echo:    ['oo..oo','os.os.','os.os.','os.os.','os.os.','os.os.','os..os','.os.os','..osss','...oss','....os','....os','....os','....os','...oss','...ooo'],
    encore:  ['.....o','....oz','....oz','...ozz','oooozz','ozzzz*','.ozzzz','..ozzz','..ozzz','.ozzoo','.ozo..','oo....','..oooo','...ozz','...ozz','..oooo'],
    ringer:  ['....oo','...oyy','....oo','...oyy','..oyyy','..oyyy','.oyyyy','.oyyyy','.oyyyy','oyyyyy','oyyyyy','oYYYYY','oooooo','....oy','....oo'],
    sleeper: ['oo....','ofo...','ofo...','offo..','offfoo','.offff','.offff','..oooo','....on','....on','..oooo'],
    runaway: ['....oo','...oee','...oee','...oww','...oww','..oeee','..oeee','..owww','..owww','.oeeee','.oeeee','oooooo','oEEEEE','oooooo'],
    tall:    ['....oo','...ovv','...ovv','...oVV','...ovv','...ovv','...oVV','...ovv','...ovv','...oVV','...ovv','...ovv','...oVV','...ovv','...ovv','..oVVV','..oooo'],
    veteran: ['.oooo.','.obbo.','..obbo','..obbo','...obo','...ooo','..oooo','.oyyyy','oyyyyy','oyyYyy','oyyYyy','oyyyyy','.oyyyy','..oooo'],
    pennant: ['oooooo','onnnnn','oooooo','.opppp','.opppp','.oyyyy','.opppp','.opppp','.opppp','.opppp','.oppoo','.opo..','.oo...'],
    fuse:    ['.....f','....fe','....oo','.....o','.....o','..oooo','..orrr','..orrr','..oRRR','..orrr','..orrr','..oRRR','..orrr','..orrr','..oooo'],
    burner:  ['.....o','....oe','....oe','...oef','...oef','..oeff','..oeff','..oeef','...oee','oooooo','oggggg','.ogggg','..oggg','...ogg','...ogg','..oooo'],
    gutter:  ['......','...ooo','..okkk','..ok*k','..okkk','oo.okk','oso.oo','ossooo','.ossss','..oooo'],
    target:  ['...ooo','..owww','.owrrr','owrwww','owrwrr','owrwry','owrwrr','owrwww','.owrrr','..owww','...ooo','..on.o','.on..o','.on...','oo....'],
    landslide:['....oo','...ogg','..oggg','..ogoo','.ooggg','ogggog','ogggog','ogggog','.ooooo'].map(r=>r),
    fading:  ['....oo','...ooo','.ooooo','.owwww','.owwww','.owwww','.owwww','.owwww','.owwww','.oooo.','.ovvvv','.ovvvv','.ooooo'],
    furnace: ['....oo','....ok','....ok','....ok','..oooo','.okkkk','okkkkk','okkooo','okkoee','okkoef','okkoef','okkooo','.okkkk','..oooo','..ok..','..oo..'],
    breakaway:['..oooo','.orrww','orrwww','oooooo','o..o.o','.o..o.','..o.o.','...o.o','....oo','...ott','...ott','...ooo'],
    prize:   ['..o..o','...o.o','....oo','...ovv','..oooo','..ottt','.otttt','ottttt','ottttt','otttyy','ottttt','ottttt','.otttt','..oooo'],
    forfeit: ['oooo..','owwwo.','owwwwo','owwwwo','oooooo','..o..o','...o.o','....oo','....oo','...o.o','..o..o','.o...o','oo....'],
    doubles: ['..oooo','..owww','..okww','..owww','..owwk','..owww','..oooo','..owww','..okww','..owww','..owwk','..owww','..oooo'].map(r=>r),
    channel: ['.o...o','..o..o','...o.o','....oo','oooooo','okkkkk','okcccc','okc*cc','okcccc','okcccc','okkkkk','oooooo','.ok..o','.oo...'],
    dwood:   ['o..o..','.o.o..','.ono.o','..on.o','..onoo','...ono','...onn','....on','....on','....on','....on','...onn','..oooo'],
    respot:  ['oooooo','okkkkk','.okyky','.okkkk','..okyk','..okkk','...oky','...okk','....ok','.....o','....on','....on','....on','...ooo'],
    legacy:  ['..oooo','.oyyyy','oyyooo','oyyo..','oyyo..','.oyyoo','..oyyy','...ooo','....oy','....oy','..ooyy','..oyyy','....oy','..ooyy','..oyyy','....oo'],
    messenger:['oooooo','ottttt','oNtttt','otNttt','ottNtt','otttNt','ottttr','ottttr','ottttt','oooooo'],
    foul:    ['..oooo','.orrrr','orrwww','orrrrr','orrwww','orrrrr','.orrrr','..oooo','....os','....os','....os','....os','....os','...ooo'],
    openf:   ['oooooo','onnnnn','onoooo','ono...','ono...','ono...','ono...','ono...','onoooo','onnnnn','oooooo','..on..','.oo...'],
    rake:    ['o.o.o.','v.v.v.','vovovo','oooooo','ovvvvv','oooooo','....on','....on','....on','....on','....on','....on','....on','....on','....on','....on','...ooo'],
    bench:   ['.ooooo','.onnnn','.ooooo','.onnnn','.ooooo','oooooo','onnnnn','oNNNNN','oooooo','.on...','.on...','.oo...'],
    rookie:  ['.oo...','.on...','.ooooo','.onnnn','.ooooo','.on...','.ooooo','.onnnn','.ooooo','.on...','.ooooo','.onnnn','.ooooo','.on...','.ooooo','.onnnn','.ooooo','.oo...'],
    edge:    ['.....o','....os','....os','...oss','...oss','...oss','...oss','...oss','.ooooo','.oyyyy','.ooooo','....on','....on','....on','...ooo'],
    kick:    ['..oooo','.oeeee','..oooo','..oooo','.oeeee','..oooo','..oooo','.oeeee','..oooo','..oooo','.oeeee','..oooo','.ooooo','.ossss','.ooooo'],
    quick:   ['oo...o','ovvo.o','ovvvoo','.ovvvo','..ovvv','...ovv','....ov','....ov','....ov','.ooooo','.orrrr','..orrr','..orrr','...oRR','...ooo'],
    head:    ['.....o','....or','...orr','...oww','...owc','...oww','...oww','...oww','...oww','..orww','.orrww','orrrww','oro.or','oo..oe','.....o'],
    lantern: ['...ooo','..o...','...ooo','..okkk','.ooooo','.ofyyf','.offyy','.offyy','.offyy','.ofyyf','.ooooo','..okkk','.ooooo'],
    slow:    ['oooooo','onnnnn','oooooo','.otttt','..ottt','...ott','....ot','...oyt','..oyyy','.oyyyy','oooooo','onnnnn','oooooo'],
    shield:  ['oooooo','obbbww','obbbww','obbbww','owwwww','owwwww','obbbww','obbbww','.obbbw','.obbbw','..obbw','...obw','....oo'],
    bomb:    ['.....f','....fe','.....o','....oo','...okk','..okkk','.ok*kk','.okkkk','okkkkk','okkkkk','okkkkk','.okkkk','.okkkk','..okkk','...ooo'],
    rent:    ['....oo','...orr','..orrr','.orrrr','orrrrr','oooooo','.owwww','.owwww','.owwoo','.owwon','.owwon','.owwon','.ooooo'],
    toll:    ['...ooo','..oyyy','.oyyyy','oyyYYY','oyyYoo','oyyYo.','oyyYoo','oyyYYY','.oyyyy','..oyyy','...ooo','...ott','..oooo'],
    tap:     ['...ooo','..occc','.oc...','oc....','oc..oo','oc.oww','oc.oww','oc..ow','oc.oww','oc.oww','oooooo','oggggg','oooooo'],
    pull:    ['.ooooo','orrrrr','orrrrr','orrooo','orro..','orro..','orro..','orro..','orro..','osso..','osso..','oooo..'],
  };
  const LANE={};
  // mirror a left half into the whole object, then light it from the top left: the first lit pixel of each row gets the
  // highlight, the last two of a wide row get the shade
  function whole(id){if(LANE[id])return LANE[id];const half=(L[id]||L.plain).map(r=>r.padStart(6,'.').slice(0,6));
    const rows=half.map(r=>r+r.slice(0,5).split('').reverse().join(''));
    const g=rows.map(r=>r.split('').map(ch=>ch==='.'?null:(RAMP[ch]?ch:ch)));
    LANE[id]=g;return g;}
  function colourAt(g,y,x){const ch=g[y][x];if(!ch)return null;if(FIX[ch])return FIX[ch];const R=RAMP[ch];if(!R)return null;
    const row=g[y];let first=-1,last=-1;for(let i=0;i<row.length;i++)if(row[i]&&RAMP[row[i]]){if(first<0)first=i;last=i;}
    // a run of lit pixels: count it
    let a=x,b=x;while(a>0&&row[a-1]&&RAMP[row[a-1]])a--;while(b<row.length-1&&row[b+1]&&RAMP[row[b+1]])b++;const n=b-a+1;
    const above=y>0&&g[y-1][x]&&RAMP[g[y-1][x]];
    if(n>=3&&x===a)return R[0];if(n>=4&&x>=b-1)return R[2];if(n>=2&&x>=b&&n<4)return R[2];if(!above&&n>=3&&x<=a+2)return R[0];return R[1];}
  // a pair: left/right takes the first object's left half and the second's right half; top/bottom stacks the first's top on the second's base
  function grid(kind,split){if(kind.indexOf('+')<0)return whole(kind);const [a,b]=kind.split('+'),A=whole(a),B=whole(b),H=Math.max(A.length,B.length);
    const pad=(G)=>{const out=[];for(let i=0;i<H-G.length;i++)out.push(new Array(11).fill(null));return out.concat(G);};const PA=pad(A),PB=pad(B);
    if(split==='lr')return PA.map((r,y)=>r.slice(0,6).concat(PB[y].slice(6)).map((c,x)=>x===5&&c&&(PA[y][5]||PB[y][5])?c:c));
    return A.slice(0,Math.ceil(A.length/2)).concat(B.slice(Math.ceil(B.length/2)));}   // each object cut at its own middle
  function paint(q,g,x0,y0,s,seam){for(let y=0;y<g.length;y++)for(let x=0;x<g[y].length;x++){const c=colourAt(g,y,x);if(!c)continue;q.fillStyle=c;q.fillRect(x0+x*s,y0+y*s,s,s);}}
  return {id:'b-objects',name:'Pins become their objects',by:'B',
    pitch:'Each pin type is the object it is named for, at full pin height: a brass bell, an anchor, a pot-bellied stove, a rocket, a ladder. You read the outline first; every object is symmetric, so a pair is simply the first object’s left half joined to the second’s right half.',
    draw(q,X,Y,kind,o){const big=o&&o.size==='big',s=big?4:1,g=grid(kind,o&&o.split||'lr');
      paint(q,g,X-5*s-(big?1:0),Y-(g.length-1)*s-(big?s-1:0),s);}};
})());
