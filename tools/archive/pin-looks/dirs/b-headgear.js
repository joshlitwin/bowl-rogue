// Designer B, direction 1: Named headgear. The white pin stays; its head becomes the thing the pin is named for
// (Crown wears a crown, Anchor an anchor, Lantern a lantern), and the neck band takes the colour of what the pin does.
// Pairs: top/bottom puts the first rule on the head and the second as a badge on the belly; left/right splits the
// whole pin down the middle, the first pin's left half against the second pin's right half.
(window.PINLOOKS=window.PINLOOKS||[]).push((()=>{
  const PAL={o:'#2a160e',w:'#f6ead0',l:'#d8c49c',m:'#a88c64',k:'#2c2c34',g:'#6e7480',s:'#b4bcc8',S:'#e6ecf4',
    y:'#f2c232',Y:'#a8781a',r:'#d83a2a',R:'#8a2018',e:'#ec8a2a',f:'#ffe680',v:'#5cb04a',V:'#2e6a2a',b:'#4a7ad8',B:'#283e7a',
    c:'#68d4e4',C:'#2a8898',p:'#a070dc',P:'#5a3a8a',n:'#9a6234',N:'#5a3418',t:'#d8b07a',z:'#f08ab8',Z:'#a8406a',h:'#d8f020',x:'#ffffff'};
  // what a pin does: the neck band's colour (first role listed in pins.json)
  const ROLE={plain:'',runner:'v',anchor:'b',glass:'v',huddle:'e',crown:'y',king:'y',mirror:'c',twin:'e',echo:'y',encore:'y',ringer:'y',
    sleeper:'v',runaway:'r',tall:'p',veteran:'e',pennant:'c',fuse:'v',burner:'v',gutter:'y',target:'v',landslide:'e',fading:'v',furnace:'e',
    breakaway:'r',prize:'p',forfeit:'v',doubles:'y',channel:'v',dwood:'p',respot:'y',legacy:'e',messenger:'y',foul:'r',openf:'v',rake:'b',
    bench:'b',rookie:'e',edge:'y',quick:'v',head:'e',lantern:'c',slow:'b',shield:'r',bomb:'y',rent:'r',toll:'y',tap:'g',kick:'y',pull:'b'};
  const DARK={v:'V',b:'B',p:'P',e:'n',y:'Y',r:'R',c:'C',g:'k'};
  // each head is 7 wide by 7 tall; '.' is clear
  const H={
    plain:   ['.......','.......','..ooo..','.owwlo.','.owwlo.','.owwlo.','..owo..'],
    runner:  ['..ooo..','..oro..','ooorooo','orrrrRo','.orrRo.','..oRo..','...o...'],
    anchor:  ['..sss..','..s.s..','.sssss.','...s...','s..s..s','ss.s.ss','.sssss.'],
    glass:   ['oxccccо','occccCo','.occCo.','..oCo..','..oco..','.occCo.','.ooooo.'],
    huddle:  ['..ooo..','.ozzzo.','.ozZzo.','ooooooo','ozZozZo','ozzozzo','ooooooo'],
    crown:   ['y..y..y','yo.y.oy','yyyyyyy','yryyyry','yyyyyyy','YYYYYYY','ooooooo'],
    king:    ['...y...','..yyy..','...y...','.okkko.','..oko..','.okSko.','ooooooo'],
    mirror:  ['.ooooo.','osxcSso','oscxcso','osccxso','.osSso.','..oso..','..ooo..'],
    twin:    ['.......','.oo.oo.','owwokko','owwokko','owwokko','.oo.oo.','.......'],
    echo:    ['..ccc..','.c...c.','c..c..c','c.cxc.c','c..c..c','.c...c.','..ccc..'],
    encore:  ['...z...','..ozo..','ozzxzzo','.ozzzo.','.ozozo.','oz...zo','o.....o'],
    ringer:  ['...o...','..oyo..','.oyyyo.','.oyfyo.','.oyyfo.','oyyyyyo','oooYooo'],
    sleeper: ['..ooo..','.offo..','offo...','offo...','offo...','.offo..','..ooo..'],
    runaway: ['...o...','..oeo..','..owo..','.oeeeo.','.owwwo.','oeeeeeo','ooooooo'],
    tall:    ['...o...','..ovo..','..oVo..','..ovo..','..oVo..','..ovo..','..oVo..'],
    veteran: ['.ob.ro.','.ob.ro.','..oyo..','.oyyyo.','.oyYyo.','.oyyyo.','..ooo..'],
    pennant: ['onoo...','onrro..','onrrrro','onrro..','onoo...','on.....','on.....'],
    fuse:    ['...f...','..fe...','...o...','.oror.','.oRRRo.','.orrro.','.oRRRo.'],
    burner:  ['...e...','..oeo..','.oeeo..','.oefeo.','oefffeo','oeffeeo','.ooooo.'],
    gutter:  ['.......','..ooo..','.okkko.','oskSkso','oskkkso','.osssso','..oooo.'],
    target:  ['.ooooo.','orwwwro','owrrrwo','owrxrwo','owrrrwo','orwwwro','.ooooo.'],
    landslide:['...o...','..ogo..','.ogsgo.','ooogooo','ognognо','ognngno','ooooooo'],
    fading:  ['..ooo..','.ooooo.','.owwlo.','.owwlo.','.owwlo.','.ovvVo.','.ooooo.'],
    furnace: ['....oo.','....on.','oooooNo','onRnRno','onoeono','onfffno','ooooooo'],
    breakaway:['.ooooo.','orwrwro','ooooooo','o..o..o','.o.o.o.','..ooo..','..oko..'],
    prize:   ['..ooo..','...o...','.ovvvo.','ovvyvvo','ovyyyvo','ovvyvvo','.ooooo.'],
    forfeit: ['onooooo','onwwwlo','onwwwwo','onlwwwo','onooooo','on.....','on.....'],
    doubles: ['ooooooo','okwwwko','owwwwwo','owwkwwo','owwwwwo','okwwwko','ooooooo'],
    channel: ['.o...o.','..o.o..','ooooooo','obbbbBo','obcccBo','obbbbBo','ooooooo'],
    dwood:   ['o.o.o..','.ono.o.','..onoo.','..ono..','...no..','...no..','..oNo..'],
    respot:  ['kkkkkkk','ykykyky','kykykyk','kkykykk','kkkykkk','kkkkkkk','.......'],
    legacy:  ['.......','.ooo...','oyyyooo','oy.yyyy','oyyyoyo','.ooo.o.','.......'],
    messenger:['ooooooo','ottttlo','oNtttNo','otNtNto','ottNttо','ottttlo','ooooooo'],
    foul:    ['.ooooo.','.orrRo.','.orrRo.','.orrRo.','.orrRo.','.orrRo.','.ooooo.'],
    openf:   ['ooooooo','okkkkko','ok...ko','ok...ko','ok...ko','okkkkko','ooooooo'],
    rake:    ['...o...','...n...','...n...','...n...','ooooooo','ovvvvvo','v.v.v.v'],
    bench:   ['.......','.......','ooooooo','otttttn','ooooooo','.on.on.','.oo.oo.'],
    rookie:  ['....ooo','....oeo','..oooeo','..oeeeo','oooeeeo','oeeeeeo','ooooooo'],
    edge:    ['o......','oso....','osSo...','osSSo..','osSSSo.','osSSSSo','ooooooo'],
    quick:   ['.oo.oo.','ovvovvo','oVvoVvo','.oovoo.','...v...','..oVo..','...o...'],
    head:    ['.y.y.y.','..yyy..','yyyyyyy','.oyyyo.','ooooooo','.......','.......'],
    lantern: ['..ooo..','..o.o..','.ooooo.','.ofyfo.','.oyyyo.','.ofyfo.','.ooooo.'],
    slow:    ['ooooooo','.ottto.','..oto..','...o...','..oto..','.ottto.','ooooooo'],
    shield:  ['ooooooo','obbwbbo','obbwbbo','owwwwwo','.obwbo.','.obwbo.','..ooo..'],
    bomb:    ['....fe.','...o...','..okko.','.okSkko','.okkkko','.okkkko','..ooo..'],
    rent:    ['...o...','..oro..','.orrro.','orrrrro','.owwwo.','.owowo.','.ooooo.'],
    toll:    ['..ooo..','.oyyyo.','oyYYYyo','oyY.Yyo','oyYYYyo','.oyyyo.','..ooo..'],
    tap:     ['.yyyyy.','y.....y','.yyyyy.','..ooo..','.owwlo.','.owwlo.','..owo..'],
    kick:    ['.ooo...','.oko...','.oko...','.okkoo.','.okkkko','oskkkko','ooooooo'],
    pull:    ['.ooooo.','orrrrro','orrorro','oro.oro','oro.oro','oSo.oSo','ooo.ooo'],
  };
  // the body under the head: neck, band (Q, q), belly, foot
  const BODY=['...owo...','..oQQQo..','..oqqqo..','..owwlo..','.owwwwlo.','.owwwwlo.','owwwwwlmo','owwwwwlmo','.owwwwlo.','.owwwlmo.','..ooooo..'];
  // Tall: a long neck instead of a head and a short body (its band sits lower)
  const TALLBODY=['...owo...','..oQQQo..','.owqqqwo.','owwwwwlmo','owwwwwlmo','owwwwwlmo','.owwwwlo.','.owwwlmo.','..ooooo..'];
  const head=id=>id==='tall'?['...o...','..ovo..','..oVo..','..ovo..','..oVo..','..ovo..','..oVo..']:(H[id]||H.plain).map(r=>(r+'.......').slice(0,7).replace(/[^.a-zA-Z]/g,'o'));
  function single(id){const h=head(id);
    const Q=ROLE[id]||'',q=DARK[Q]||'';let rows=h.map(r=>'.'+r+'.');
    if(id==='tall'){rows=['...ooo...','..ovvVo..','..ovvVo..','...ovo...','...oVo...','...ovo...','...oVo...','...ovo...','...oVo...'];
      return rows.concat(TALLBODY.map(r=>r.replace(/Q/g,Q||'w').replace(/q/g,q||'w')));}
    return rows.concat(BODY.map(r=>r.replace(/Q/g,Q||'w').replace(/q/g,q||'w')));}
  const cache={};
  function grid(kind,split){const key=kind+'|'+split;if(cache[key])return cache[key];let g;
    if(kind.indexOf('+')<0)g=single(kind);
    else{const [a,b]=kind.split('+'),A=single(a),B=single(b);
      if(split==='lr'){   // side by side: both heads in full on a forked neck, each half of the band in its own pin's colour
        const ha=head(a),hb=head(b),qa=ROLE[a]||'w',qb=ROLE[b]||'w';g=[];
        for(let y=0;y<7;y++){const row='.............'.split('');for(let x=0;x<7;x++){if(ha[y][x]!=='.')row[x]=ha[y][x];}for(let x=0;x<7;x++){if(hb[y][x]!=='.')row[x+6]=hb[y][x];}g.push(row.join(''));}
        g=g.concat(['..owo...owo..','...oAAoBBo...','....oAoBo....','....owwlo....','...owwwwlo...','...owwwwlo...','..owwwwwlmo..','..owwwwwlmo..','...owwwwlo...','...owwwlmo...','....ooooo....'].map(r=>r.replace(/A/g,qa).replace(/B/g,qb)));}
      else{g=A.slice();  // first rule on the head, second as a badge on the belly
        const hb=head(b);
        const by=g.length-9;   // badge rows: inside the belly
        for(let y=0;y<7;y++){const row=g[by+y].split('');for(let x=0;x<7;x++){const ch=hb[y][x];if(ch!=='.')row[x+1]=ch;}g[by+y]=row.join('');}}}
    return cache[key]=g;}
  function paint(q,g,x0,y0,s){for(let y=0;y<g.length;y++)for(let x=0;x<g[y].length;x++){const ch=g[y][x];if(ch==='.'||!PAL[ch])continue;q.fillStyle=PAL[ch];q.fillRect(x0+x*s,y0+y*s,s,s);}}
  return {id:'b-headgear',name:'Named headgear on white pins',by:'B',
    pitch:'Every pin keeps the white bowling-pin body but wears the thing it is named for as its head: a crown, an anchor, a lantern, a bomb. You read the head first (which pin), then the neck band colour (what kind of job it does).',
    draw(q,X,Y,kind,o){const g=grid(kind,o&&o.split||'tb'),w=g[0].length,s=o&&o.size==='big'?4:1;
      paint(q,g,X-Math.floor(w/2)*s-(w%2?0:0),Y-(g.length-1)*s-(s>1?s-1:0),s);}};
})());
