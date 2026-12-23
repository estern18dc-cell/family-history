const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1480,height:940}});
await p.goto('file:///home/user/family-history/index.html');await p.waitForTimeout(1200);
console.log(JSON.stringify(await p.evaluate(()=>{
 const g=[...document.querySelectorAll('.pbx')];
 const first=g.filter(x=>x.dataset.path.split(' ').length===1).map(x=>x.dataset.p);
 const em=document.querySelector('.pbx[data-p=emmett]');
 const r=em&&em.querySelector('rect');
 return {total:g.length,roots:first,emmett:em?{x:r.getAttribute('x'),y:r.getAttribute('y')}:'MISSING',
  col0:g.filter(x=>x.querySelector('rect').getAttribute('x')==='26').map(x=>x.dataset.p)};
}),null,1));
await b.close()})()
