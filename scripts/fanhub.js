const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const vp of [{width:1440,height:900,tag:'desktop'},{width:390,height:844,tag:'iphone'}]){
 const p=await b.newPage({viewport:{width:vp.width,height:vp.height},deviceScaleFactor:2});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file:///home/user/family-history/index.html',{waitUntil:'networkidle'});
 await p.waitForTimeout(900);
 await p.evaluate(()=>{show('tree')});await p.waitForTimeout(300);
 await p.evaluate(()=>{document.querySelector('[data-vw="fan"]').click()});
 await p.waitForTimeout(1100);
 const m=await p.evaluate(()=>{
  const box=document.querySelector('.pedbox'),sv=box.querySelector('svg');
  const br=box.getBoundingClientRect(),sr=sv.getBoundingClientRect();
  const hub=sv.querySelector('.pbx.rt .bx'),hb=hub.getBoundingClientRect();
  const line=sv.querySelector('line'),lb=line.getBoundingClientRect();
  const cap=sv.querySelector('.fcap'),cb=cap.getBoundingClientRect();
  // does anything spill outside the scroll box?
  return {PZ:+PZ.toFixed(2),
   svgInsideBox: sr.top>=br.top-1 && sr.bottom<=br.bottom+1,
   hubBottomVsBaseline:+(hb.bottom-lb.top).toFixed(1),
   hubAboveBaseline: hb.bottom<=lb.top+2,
   capBelowBaseline: cb.top>lb.bottom,
   capInsideBox: cb.bottom<=br.bottom+1,
   scrollsX: box.scrollWidth>box.clientWidth+2, scrollsY: box.scrollHeight>box.clientHeight+2,
   minName:+Math.min(...[...sv.querySelectorAll('text.fnm')].map(t=>parseFloat(t.getAttribute('font-size')||12)*PZ)).toFixed(1)};});
 console.log(vp.tag,JSON.stringify(m));
 if(errs.length)console.log('  ERRORS',errs.slice(0,3));
 await p.screenshot({path:'/home/user/fan-'+vp.tag+'.png'});
 await p.close();}
await b.close()})().catch(e=>console.log('FATAL',e.message))
