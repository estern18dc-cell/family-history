const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const vp of [{width:1440,height:900,tag:'desktop'},{width:1800,height:1150,tag:'big'}]){
 const p=await b.newPage({viewport:{width:vp.width,height:vp.height},deviceScaleFactor:2});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file:///home/user/family-history/index.html',{waitUntil:'networkidle'});
 await p.waitForTimeout(900);
 await p.evaluate(()=>{show('tree')});await p.waitForTimeout(400);
 await p.evaluate(()=>{document.querySelector('[data-vw="fan"]').click()});
 await p.waitForTimeout(1100);
 const m=await p.evaluate(()=>{const b=document.querySelector('.pedbox'),sv=b.querySelector('svg');
  const vb=sv.viewBox.baseVal;const r=sv.getBoundingClientRect();
  const sizes=[...sv.querySelectorAll('text.fnm')].map(t=>parseFloat(t.getAttribute('font-size')||12)*PZ);
  return {PZ:+PZ.toFixed(3),box:[Math.round(b.clientWidth),Math.round(b.clientHeight)],
   drawn:[Math.round(r.width),Math.round(r.height)],vb:[vb.width,vb.height],
   names:sizes.length,minPx:+Math.min(...sizes).toFixed(1),maxPx:+Math.max(...sizes).toFixed(1),
   under8:sizes.filter(x=>x<8).length,
   ledeHidden:getComputedStyle(document.querySelector('.pedlede')).display==='none',
   keyHidden:getComputedStyle(document.querySelector('.key')).display==='none'};});
 console.log(vp.tag,JSON.stringify(m));
 if(errs.length)console.log('  ERRORS',errs.slice(0,3));
 await p.screenshot({path:'/home/user/fan-'+vp.tag+'.png'});
 await p.close();}
await b.close()})().catch(e=>console.log('FATAL',e.message))
