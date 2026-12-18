// Trailer v2: the one text card, "Standing pins advance and double." (the game's own hint line), in the game's toast look as round 3 drew it
// (../round-3/cards.js), with the type at 62 px instead of 57 so its capitals clear the brief’s 43 px floor (57 px: the S measured 42 px, 60 px: 44 with its overshoot).
// The crest cards are round 3's (/tmp/trailer-r3/cards/crest-*.png, made by ../round-3/cards.js).
// usage: RAW=/tmp/trailer-v2 node marketing/trailer/v2/cards.js   -> <RAW>/cards/card-advance.png (1080x360, transparent around the card)
const fs=require('fs'),path=require('path');
process.env.RAW=process.env.RAW||'/tmp/trailer-v2';
const L=require('../v1/lib.js');
const OUT=path.join(L.RAW,'cards');fs.mkdirSync(OUT,{recursive:true});
const PF=path.join(__dirname,'../../picks/fonts'),FONT=f=>'data:font/woff2;base64,'+fs.readFileSync(path.join(PF,f)).toString('base64');
(async()=>{const b=await L.browser();const pg=await b.newPage();await pg.setViewport({width:1080,height:360,deviceScaleFactor:1});
  await pg.setContent(`<style>@font-face{font-family:J;font-weight:600;src:url(${FONT('jost-latin-600-normal.woff2')})}html,body{margin:0;background:transparent}</style>
    <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:900px;box-sizing:border-box;padding:21px 36px;background:rgba(29,16,10,.94);border:9px solid #ff6a3d;border-radius:12px;color:#f6e7cf;font:600 62px/1.18 J,sans-serif;text-align:center;text-wrap:balance">Standing pins advance and double.</div>`);
  await pg.evaluate(()=>document.fonts.ready);await L.wait(150);await pg.screenshot({path:path.join(OUT,'card-advance.png'),omitBackground:true});console.log('card-advance.png');await b.close();})();
