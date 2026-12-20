// Throwaway test file (skipped by build.js unless --test): proves a bad direction can't break the page.
// "Broken on purpose" throws for pairs and for Glass, and leaves the context dirty (alpha, transform, an unmatched save).
// The second entry has no draw function. The file then throws while loading.
(window.PINLOOKS=window.PINLOOKS||[]).push({id:'_test-broken',name:'Test: broken on purpose',by:'test',
  pitch:'Harness test only. Pairs and Glass throw; every draw leaves the canvas state dirty.',
  draw:function(q,X,Y,kind,o){if(kind.indexOf('+')>=0||kind==='glass')throw new Error('test throw for '+kind);
    q.save();q.globalAlpha=.5;q.translate(1,0);q.fillStyle='#fff8e8';var s=o.size==='big'?4:1;q.fillRect(X-2*s,Y-17*s,5*s,17*s);}},
  {id:'_test-nodraw',name:'Test: no draw function',by:'test',pitch:'Harness test only. It forgot its draw function.'});
throw new Error('test: this file throws after pushing');
